/* Shared all-time Top 5 for open V-ACT practice. No login, no local leaderboard. */
(() => {
  'use strict';
  const state = new Map();
  const SUBJECT_LABELS=Object.freeze({english:'English',maths:'Maths · Toán lớp 10',maths11:'Maths · Toán lớp 11',maths12:'Maths · Toán lớp 12'});
  const validSubject=s=>typeof s==='string'&&Object.hasOwn(SUBJECT_LABELS,s);
  const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ALIASES=['Sao Xanh','Tên Lửa','Mèo Thông Thái','Cú Đêm','Cá Heo','Gấu Trúc','Thỏ Bạc','Rồng Nhỏ','Hổ Vàng','Ong Mật','Mây Trắng','Phượng Hoàng'];
  const ALIAS_KEY='vact-game-alias-v1';
  let activeAlias='';
  const normalize = input => {
    if(typeof input!=='string'||input.length>120)return '';
    const match=input.normalize('NFC').trim().replace(/\s+/gu,' ').match(/^(.+) ([0-9]{6})$/u);
    if(!match)return '';
    const prefix=ALIASES.find(a=>a.toLocaleLowerCase('vi')===match[1].toLocaleLowerCase('vi'));
    return prefix?prefix+' '+match[2]:'';
  };
  const validName = input => !!normalize(input);
  function randomBelow(n){
    const buf=new Uint32Array(1),limit=Math.floor(0x100000000/n)*n;
    do {crypto.getRandomValues(buf);}while(buf[0]>=limit);
    return buf[0]%n;
  }
  function regenerateAlias(){
    let next;
    do {next=ALIASES[randomBelow(ALIASES.length)]+' '+String(randomBelow(1000000)).padStart(6,'0');}while(next===activeAlias);
    activeAlias=next;
    try{localStorage.setItem(ALIAS_KEY,next);}catch(e){}
    return next;
  }
  function getAlias(){
    if(validName(activeAlias))return activeAlias;
    try{activeAlias=normalize(localStorage.getItem(ALIAS_KEY));}catch(e){}
    return activeAlias||regenerateAlias();
  }
  const time = n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  const getState = subject => {
    if(!state.has(subject))state.set(subject,{entries:null,status:'idle',checkedAt:0,hosts:new Set(),request:null});
    return state.get(subject);
  };
  function endpoint(path) {
    const base=window.EL_CONFIG?.vactRankingUrl||'https://vact-ranking.thangemtoi.workers.dev';
    const url=new URL(base);
    if(url.protocol!=='https:'||url.origin!==base.replace(/\/+$/,''))throw new Error('Invalid ranking service');
    return url.origin+'/api/vact-ranking'+path;
  }
  async function api(path, opts={}) {
    const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),12000);
    try{
      const r=await fetch(endpoint(path),{credentials:'omit',cache:'no-store',signal:controller.signal,...opts});
      if(!r.ok)throw new Error('HTTP '+r.status);
      return r.json();
    }finally{clearTimeout(timer);}
  }
  const validEntry=e=>e&&Number.isInteger(e.rank)&&e.rank>=1&&e.rank<=5&&typeof e.displayName==='string'&&validName(e.displayName)&&Number.isInteger(e.score)&&e.score>=0&&e.score<=30&&e.total===30&&Number.isInteger(e.elapsedSeconds)&&e.elapsedSeconds>=0&&e.elapsedSeconds<=2280;
  function row(e,top=false){
    const awards=['','🥇','🥈','🥉'];
    return '<li class="vact-rank-row'+(top?' vact-rank-podium rank-'+e.rank:'')+'"><span class="vact-rank-number" aria-label="Hạng '+e.rank+'">'+(top?'<span aria-hidden="true">'+awards[e.rank]+'</span> ':'')+e.rank+'</span><strong>'+esc(e.displayName)+'</strong><span class="vact-rank-score">'+e.score+'<small>/30</small></span><span class="vact-rank-time"><span aria-hidden="true">◷ </span>'+time(e.elapsedSeconds)+'</span></li>';
  }
  function updateList(subject) {
    const st=getState(subject);
    for(const host of st.hosts) {
      if(!host.isConnected){st.hosts.delete(host);continue;}
      const body=host.querySelector('[data-ranking-body]');
      const b=host.querySelector('[data-ranking-refresh]');
      b.disabled=st.status==='loading';
      if(st.status==='loading'||st.status==='idle')body.innerHTML='<p role="status">Đang tải bảng xếp hạng…</p>';
      else if(st.status==='error')body.innerHTML='<p role="status" class="vact-error">Chưa kết nối được bảng xếp hạng chung. Bấm Cập nhật để thử lại. Bạn vẫn có thể luyện tập bình thường.</p>';
      else if(!st.entries?.length)body.innerHTML='<p role="status">Chưa có kết quả. Hãy là người đầu tiên ghi danh!</p>';
      else body.innerHTML='<ol class="vact-rank-top" aria-label="Ba hạng dẫn đầu">'+st.entries.slice(0,3).map(e=>row(e,true)).join('')+'</ol>'+(st.entries.length>3?'<ol start="4" class="vact-rank-next" aria-label="Hạng bốn và năm">'+st.entries.slice(3,5).map(e=>row(e)).join('')+'</ol>':'');
    }
  }
  async function refresh(subject,force=false) {
    const st=getState(subject);
    if(st.request){if(force)await st.request;else return st.request;}
    if(st.request)return st.request;
    st.status='loading';updateList(subject);
    st.request=(async()=>{
      try{
        const v=await api('?subject='+subject+'&limit=5');
        if(!v||!Array.isArray(v.entries)||v.entries.length>5||!v.entries.every(validEntry)||new Set(v.entries.map(e=>e.rank)).size!==v.entries.length)throw new Error('Invalid response');
        st.entries=v.entries.slice().sort((a,b)=>a.rank-b.rank);st.status='ready';st.checkedAt=Date.now();
      }catch(e){st.status='error';}
      finally{st.request=null;updateList(subject);}
    })();
    return st.request;
  }
  function mountList(host,subject) {
    if(!host||!validSubject(subject))return;
    const st=getState(subject);
    for(const old of st.hosts)if(!old.isConnected)st.hosts.delete(old);
    st.hosts.add(host);
    host.innerHTML='<section class="vact-panel vact-ranking" aria-labelledby="vact-ranking-title"><div class="vact-ranking-heading"><div><span class="vact-kicker">🏆 TOP 5 · TẤT CẢ THỜI GIAN</span><h2 id="vact-ranking-title">Bảng xếp hạng V-ACT '+SUBJECT_LABELS[subject]+'</h2></div><button type="button" class="ghost" data-ranking-refresh>Cập nhật</button></div><p class="vact-muted">Thành tích cao nhất theo mỗi biệt danh ngẫu nhiên; ưu tiên điểm cao, sau đó thời gian ngắn hơn. Đây là bảng luyện tập mở, không phải kết quả kỳ thi chính thức hay xác minh danh tính. Không dùng tên thật.</p><div data-ranking-body></div></section>';
    host.querySelector('[data-ranking-refresh]').addEventListener('click',()=>refresh(subject,true));
    updateList(subject);
    if(st.status==='idle'||st.status==='error'||Date.now()-st.checkedAt>30000)refresh(subject);
  }
  function newId(){
    if(typeof crypto.randomUUID==='function')return crypto.randomUUID();
    const x=crypto.getRandomValues(new Uint8Array(16));x[6]=(x[6]&15)|64;x[8]=(x[8]&63)|128;
    return [...x].map((b,i)=>([4,6,8,10].includes(i)?'-':'')+b.toString(16).padStart(2,'0')).join('');
  }
  function prepare(a,subject){
    if(!a||!validSubject(subject)||a.ranking)return;
    const s=a.ranking={id:null,token:null,status:'starting',rank:null,payload:null,host:null,submitPromise:null,deletionToken:null,deleteConfirm:false,deleteError:false};
    s.ready=(async()=>{
      try{
        if(!validName(a.name))throw new Error('No game alias');
        s.id=newId();
        const v=await api('/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject,testId:a.data.id,revision:a.data.revision,attemptId:s.id})});
        if(!v||v.ok!==true||typeof v.attemptToken!=='string'||!v.attemptToken)throw new Error('Invalid start response');
        s.token=v.attemptToken;s.status='ready';
      }catch(e){s.status='unavailable';}
    })();
  }
  function results(a,subject){
    const s=a.ranking,host=s?.host;
    if(!host?.isConnected)return;
    const busy=s.status==='starting'||s.status==='ready'||s.status==='saving';
    const status=s.status==='deleted'?'<p class="vact-rank-success" role="status">✓ Đã xóa thành tích công khai của lượt làm này.</p>':s.status==='deleting'?'<p role="status">Đang yêu cầu xóa thành tích…</p>':s.status==='saved'?'<p class="vact-rank-success" role="status">✓ Đã lưu kết quả'+(Number.isInteger(s.rank)&&s.rank<=5?' · Hạng '+s.rank+' trong Top 5!':' · Bảng xếp hạng hiển thị 5 thành tích dẫn đầu.')+'</p>':
      s.status==='error'?'<p class="vact-error" role="status">Chưa xác nhận lưu kết quả. Điểm và lời giải bên dưới vẫn có đầy đủ.</p><button type="button" class="pri" data-ranking-retry>Thử lưu lại</button>':
      s.status==='unavailable'?'<p class="vact-error" role="status">Dịch vụ xếp hạng không kết nối được khi bắt đầu bài. Kết quả luyện tập vẫn có đầy đủ, nhưng lượt này không thể vào bảng xếp hạng.</p>':
      busy?'<p role="status">Đang kiểm tra và lưu kết quả…</p>':'';
    const erase=s.status==='saved'&&s.deletionToken?(s.deleteConfirm?'<div class="vact-rank-remove" role="group" aria-label="Xác nhận xóa thành tích"><p>Xóa thành tích công khai của lượt này? Điểm và lời giải vẫn có thể xem trong phiên hiện tại.</p><button type="button" class="ghost" data-rank-delete-cancel>Giữ thành tích</button> <button type="button" class="ghost" data-rank-delete-confirm>Xác nhận xóa</button></div>':'<p class="vact-rank-remove"><button type="button" class="vact-rank-text-button" data-rank-delete>Xóa thành tích công khai</button> <small>(trong phiên này)</small></p>'):'';
    const deleteError=s.deleteError?'<p class="vact-error" role="status">Chưa xác nhận được việc xóa. Vui lòng thử lại hoặc cập nhật bảng xếp hạng.</p>':'';
    host.innerHTML='<section class="vact-panel vact-ranking vact-ranking-save"><h2>Thành tích luyện tập</h2>'+status+erase+deleteError+'<div data-rank-view></div></section>';
    host.querySelector('[data-ranking-retry]')?.addEventListener('click',()=>submit(a,subject));
    host.querySelector('[data-rank-delete]')?.addEventListener('click',()=>{s.deleteConfirm=true;s.deleteError=false;results(a,subject);s.host?.querySelector('[data-rank-delete-cancel]')?.focus();});
    host.querySelector('[data-rank-delete-cancel]')?.addEventListener('click',()=>{s.deleteConfirm=false;results(a,subject);s.host?.querySelector('[data-rank-delete]')?.focus();});
    host.querySelector('[data-rank-delete-confirm]')?.addEventListener('click',()=>removeResult(a,subject));
    // Show current shared top five even on failed save, never synthesize a local rank.
    mountList(host.querySelector('[data-rank-view]'),subject);
  }
  function submit(a,subject){
    const s=a.ranking;if(!s||s.submitPromise||s.status==='saved'||s.status==='unavailable')return;
    s.submitPromise=(async()=>{
      await s.ready;
      if(!s.token){s.status='unavailable';return;}
      if(!s.payload)s.payload={subject,testId:a.data.id,revision:a.data.revision,displayName:normalize(a.name),answers:a.answers.slice(),elapsedSeconds:Math.max(0,Math.min(2280,Math.round((a.submittedAt-a.startedAt)/1000))),consent:true,noticeVersion:'vact-ranking-v1',attemptId:s.id,attemptToken:s.token};
      s.status='saving';results(a,subject);
      try{
        const v=await api('/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(s.payload)});
        if(!v||v.ok!==true||v.total!==30||!Number.isInteger(v.score)||v.score<0||v.score>30)throw new Error('Unexpected response');
        s.status='saved';s.rank=Number.isInteger(v.rank)&&v.rank>0?v.rank:null;
        s.deletionToken=typeof v.deletionToken==='string'&&/^[-\w]{43}$/.test(v.deletionToken)?v.deletionToken:null;
        await refresh(subject,true);
      }catch(e){s.status='error';}
    })().finally(()=>{s.submitPromise=null;results(a,subject);});
  }
  async function removeResult(a,subject){
    const s=a.ranking;
    if(s.status!=='saved'||!s.deletionToken||!s.deleteConfirm)return;
    s.status='deleting';s.deleteConfirm=false;s.deleteError=false;results(a,subject);
    try{
      const v=await api('/entry',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({attemptId:s.id,deletionToken:s.deletionToken})});
      if(v?.ok!==true)throw new Error('Deletion not confirmed');
      s.status='deleted';s.deletionToken=null;s.rank=null;s.payload=null;
      await refresh(subject,true);
    }catch(e){s.status='saved';s.deleteError=true;}
    results(a,subject);
  }
  function mountResult(host,subject,a){
    if(!host||!validSubject(subject)||!a||a.submittedAt===null)return;
    if(!a.ranking){host.textContent='Lượt luyện tập này không có phiên xếp hạng.';return;}
    a.ranking.host=host;results(a,subject);
    if(a.ranking.status==='ready'||a.ranking.status==='starting')submit(a,subject);
  }
  window.VACT_RANKING=Object.freeze({mountList,mountResult,prepare,validName,normalize,getAlias,regenerateAlias});
})();
