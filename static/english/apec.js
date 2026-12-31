/* APEC English • original role-play practice; Google Cloud Standard audio sprites. */
(() => {
  'use strict';
  const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const locale={en:'en-US',vi:'vi-VN',ja:'ja-JP',ko:'ko-KR',zh:'zh-CN'};
  const label={en:'English',vi:'Tiếng Việt',ja:'日本語 · Nhật',ko:'한국어 · Hàn',zh:'中文 · Trung'};
  function tokenize(value,lang='en'){
    let s=String(value ?? '').normalize('NFKC').toLocaleLowerCase(locale[lang]||'en-US').replace(/[’‘]/g,"'");
    if (lang==='en') s=s.replace(/\b(i|you|we|they)'re\b/g,'$1 are').replace(/\b(i|you|we|they)'ve\b/g,'$1 have').replace(/\b(i|you|we|they|he|she|it)'ll\b/g,'$1 will').replace(/\bi'm\b/g,'i am').replace(/\bcan't\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n\x27t\b/g,' not').replace(/\b(it|he|she|that|what|here|there)'s\b/g,'$1 is');
    if (['ja','zh'].includes(lang)){
      if (typeof Intl.Segmenter==='function') return [...new Intl.Segmenter(locale[lang],{granularity:'word'}).segment(s)].filter(x=>x.isWordLike).map(x=>x.segment);
      return Array.from(s).filter(x=>/[\p{L}\p{N}]/u.test(x));
    }
    return s.match(/[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}\p{N}]+)*/gu)||[];
  }
  function compare(expected,actual,lang='en'){
    const a=tokenize(expected,lang), b=tokenize(actual,lang);
    if(!a.length||!b.length) return {score:0,missing:a,extra:b};
    const d=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
    for(let i=0;i<=a.length;i++) d[i][0]=i;
    for(let j=0;j<=b.length;j++) d[0][j]=j;
    for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    let i=a.length,j=b.length,missing=[],extra=[];
    while(i||j){
      if(i&&j&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){
        if(a[i-1]!==b[j-1]){missing.unshift(a[i-1]);extra.unshift(b[j-1]);} i--;j--;
      }else if(i&&d[i][j]===d[i-1][j]+1){missing.unshift(a[--i]);}
      else {extra.unshift(b[--j]);}
    }
    return {score:Math.max(0,Math.round((1-d[a.length][b.length]/Math.max(a.length,b.length))*100)),missing,extra};
  }
  const state={lang:'en',unit:'01',lesson:'01A',mode:'staff',turn:0,slow:false};
  let root=null,rec=null,active=false,interval=null,deadline=0,origin='typed',audio=null,audioPoll=null,audioToken=0,run=0,storageKey='apec-default',best={};
  const Q = x=>root?.querySelector(x);
  const D = ()=>window.APEC_DATA;
  const lesson=()=>D().lessons.find(x=>x.id===state.lesson);
  const turnIndices=()=>lesson().turns.map((t,i)=>({t,i})).filter(({t})=>state.mode==='all'||t.role==='S').map(({i})=>i);
  const current=()=>lesson().turns[state.turn];
  const getCue=(mode)=>D().audio[state.lang].dialogues[state.lesson][mode];
  const timeFor=()=>{const [s,e]=getCue('dialogue').turns[state.turn];return Math.max(8,Math.min(24,Math.ceil((e-s)*1.6+4)));};
  const keyFor=()=>state.lang+':'+state.lesson+':'+state.turn;
  const setText=(q,t)=>{const e=Q(q);if(e)e.textContent=t;};
  function saveBest(score){
    if(origin!=='speech') return;
    const k=keyFor();best[k]=Math.max(score,best[k]||0);
    try{localStorage.setItem(storageKey,JSON.stringify(best));}catch(_){}
  }
  function readBest(){try{best=JSON.parse(localStorage.getItem(storageKey)||'{}')||{};}catch(_){best={};}}
  function stopAudio(){
    audioToken++; clearInterval(audioPoll); audioPoll=null;
    if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=null;}
    setText('#apec-audio-status','');
  }
  function stopPractice(cancel=false){
    if(cancel) run++;
    clearInterval(interval);interval=null;active=false;
    if(rec){try{cancel?rec.abort():rec.stop();}catch(_){} if(cancel)rec=null;}
    if(Q('#apec-start'))Q('#apec-start').disabled=false;
    if(Q('#apec-stop'))Q('#apec-stop').disabled=true;
  }
  function cleanup(){stopPractice(true);stopAudio();root=null;}
  function play(cue,from=cue.start,to=cue.end){
    stopPractice(true);stopAudio();
    const token=++audioToken; const a=new Audio();
    audio=a;a.preload='metadata';a.src=cue.file+'#t='+from.toFixed(3)+','+to.toFixed(3);
    setText('#apec-audio-status','Đang tải audio mẫu…');
    a.addEventListener('loadedmetadata',()=>{if(token!==audioToken)return;try{if(Math.abs(a.currentTime-from)>.08)a.currentTime=from;}catch(_){}});
    a.addEventListener('playing',()=>{if(token===audioToken)setText('#apec-audio-status','Đang phát audio mẫu…');});
    const finish=()=>{if(token===audioToken){stopAudio();setText('#apec-audio-status','Đã nghe xong. Bấm Luyện nói khi sẵn sàng.');}};
    a.addEventListener('ended',finish);
    a.addEventListener('error',()=>{if(token===audioToken){stopAudio();setText('#apec-audio-status','Audio chưa tải được. Hãy thử lại hoặc kiểm tra kết nối.');}});
    audioPoll=setInterval(()=>{if(token===audioToken&&a.currentTime>=to-.03)finish();},60);
    a.play().catch(()=>{if(token===audioToken){stopAudio();setText('#apec-audio-status','Trình duyệt chưa phát được audio. Hãy bấm Nghe lại.');}});
  }
  function score(){
    const typed=Q('#apec-transcript')?.value.trim()||'';
    if(!typed){setText('#apec-status','Chưa nhận được lời nói. Thử lại hoặc nhập văn bản để đối chiếu.');return;}
    const res=compare(current()[state.lang],typed,state.lang);
    const box=Q('#apec-result');box.hidden=false;
    setText('#apec-score',res.score+'%');
    setText('#apec-result-kind',origin==='speech'?'Tương đồng lời nói được nhận dạng':'Tương đồng văn bản nhập tay');
    Q('#apec-meter').style.width=res.score+'%';
    setText('#apec-feedback',res.score===100?'Khớp toàn bộ nội dung. Hãy luyện thêm nhịp điệu và ngữ điệu.':res.score>=80?'Rất tốt! Nghe lại những từ chưa khớp.':res.score>=50?'Gần đúng. Nghe bản chậm và nói từng cụm.':'Hãy nghe mẫu, đọc theo từng cụm, rồi thử lại.');
    setText('#apec-missing',res.missing.length?'Cần luyện lại: '+res.missing.join(' · '):'Không thiếu từ.');
    setText('#apec-extra',res.extra.length?'Từ thừa / khác mẫu: '+res.extra.join(' · '):'Không có từ thừa.');
    saveBest(res.score);setText('#apec-best',best[keyFor()]===undefined?'Chưa có điểm nói':'Tốt nhất: '+best[keyFor()]+'%');
  }
  function countdown(seconds,onEnd){
    clearInterval(interval);deadline=Date.now()+seconds*1000;
    const tick=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));setText('#apec-clock',left+'s');if(!left){clearInterval(interval);interval=null;onEnd();}};
    tick();interval=setInterval(tick,150);
  }
  function startPractice(withMic){
    stopPractice(true);stopAudio();const id=++run;
    const ta=Q('#apec-transcript');ta.value='';Q('#apec-result').hidden=true;origin=withMic?'speech':'typed';
    const seconds=timeFor();setText('#apec-clock',seconds+'s');
    if(!withMic){
      active=true;Q('#apec-start').disabled=true;Q('#apec-stop').disabled=false;
      setText('#apec-status','Đang luyện nói tự do. Nhập câu đã nói nếu muốn đối chiếu văn bản.');
      countdown(seconds,()=>{stopPractice(false);setText('#apec-status','Hết thời gian. Đối chiếu văn bản hoặc thử lại.');});return;
    }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){setText('#apec-status','Trình duyệt chưa hỗ trợ nhận dạng giọng nói. Dùng Chrome/Edge hoặc luyện không mic.');origin='typed';return;}
    try{
      const r=new SR();rec=r;r.lang=locale[state.lang];r.interimResults=true;r.continuous=true;r.maxAlternatives=1;
      Q('#apec-start').disabled=true;Q('#apec-stop').disabled=false;setText('#apec-status','Đang chờ quyền micro…');
      r.onstart=()=>{if(id!==run)return;active=true;setText('#apec-status','Bắt đầu nói!');countdown(seconds,()=>{setText('#apec-status','Hết thời gian, đang nhận kết quả…');stopPractice(false);});};
      r.onresult=e=>{if(id!==run||!Q('#apec-transcript'))return;ta.value=Array.from(e.results).map(x=>x[0].transcript).join(' ').trim();};
      r.onerror=e=>{if(id!==run)return;stopPractice(true);origin='typed';setText('#apec-status',e.error==='not-allowed'?'Micro chưa được phép. Bật quyền mic hoặc luyện không mic.':e.error==='no-speech'?'Chưa nghe được tiếng nói. Hãy thử lại.':'Không nhận dạng được giọng nói ('+e.error+'). Hãy thử lại hoặc luyện không mic.');};
      r.onend=()=>{if(id!==run)return;rec=null;stopPractice(false);setText('#apec-status','Đã kết thúc lượt nói.');score();};
      r.start();
    }catch(e){stopPractice(true);origin='typed';setText('#apec-status','Không mở được micro. Hãy kiểm tra quyền của trình duyệt.');}
  }
  function next(delta){const ix=turnIndices();const pos=ix.indexOf(state.turn)+delta;if(pos>=0&&pos<ix.length){state.turn=ix[pos];render(root,storageKey,true);}}
  function render(el,accountKey,retain=false){
    if(!el||!D())return;
    stopPractice(true);stopAudio();root=el;
    if(!retain){storageKey='el_apec_best_'+String(accountKey||'guest');readBest();}
    origin='typed';
    const module=D().modules.find(m=>m.id===state.unit),ls=D().lessons.filter(l=>l.unit===state.unit);
    if(!ls.some(l=>l.id===state.lesson))state.lesson=ls[0].id;
    const indices=turnIndices();if(!indices.includes(state.turn))state.turn=indices[0];
    const l=lesson(),t=current(),pos=indices.indexOf(state.turn);
    const drills=Object.entries(D().audio[state.lang].phrases).filter(([id])=>id.startsWith(state.unit+'-'));
    const b=best[keyFor()];
    root.innerHTML=`<section class="apec-hero"><div class="wrap"><div class="apec-kicker">APEC 2027 · LANGUAGE LAB</div><h1>APEC English</h1><p>Luyện giao tiếp và nghi thức đón tiếp đoàn quốc tế. Nghe mẫu, nói lại, nhận phản hồi ngay.</p><div class="apec-pills"><span>10 chủ đề</span><span>24 hội thoại</span><span>72 mẫu câu nhân viên</span><span>5 ngôn ngữ</span></div></div></section>
    <div class="wrap apec-lab"><div class="apec-notice">Tình huống mô phỏng để học tập, không phải quy trình chính thức của APEC. <strong>Điểm % là độ khớp văn bản từ nhận dạng giọng nói, không phải điểm phát âm hay band score.</strong> Khi bấm micro, trình duyệt có thể gửi giọng nói tới dịch vụ nhận dạng của trình duyệt. English Lab không lưu bản ghi âm hoặc bản chép lời; điểm nói tốt nhất lưu trên thiết bị này.</div>
    <div class="apec-grid"><aside class="apec-panel apec-sidebar"><h2>Chọn bài luyện</h2><label for="apec-lang">Ngôn ngữ luyện tập</label><select id="apec-lang">${Object.keys(label).map(k=>`<option value="${k}" ${k===state.lang?'selected':''}>${label[k]}</option>`).join('')}</select>
    <label for="apec-unit">Chủ đề</label><select id="apec-unit">${D().modules.map(m=>`<option value="${m.id}" ${m.id===state.unit?'selected':''}>${m.id}. ${escape(m.vi)}</option>`).join('')}</select>
    <label for="apec-lesson">Hội thoại</label><select id="apec-lesson">${ls.map(m=>`<option value="${m.id}" ${m.id===state.lesson?'selected':''}>${escape(m.id+' · '+m.title)}</option>`).join('')}</select>
    <div class="apec-guide"><b>Mục tiêu</b><p>${escape(module.goal)}</p><b>Lưu ý lễ nghi</b><p>${escape(module.protocol)}</p></div>
    <label for="apec-mode">Luyện theo vai</label><select id="apec-mode"><option value="staff" ${state.mode==='staff'?'selected':''}>Nhân viên / tình nguyện viên (3 câu)</option><option value="all" ${state.mode==='all'?'selected':''}>Cả hai vai (6 câu)</option></select>
    <h3>Chọn câu</h3><div class="apec-turns">${indices.map((i,j)=>`<button type="button" data-turn="${i}" class="${i===state.turn?'apec-selected':''}"><span>${j+1}. ${l.turns[i].role==='S'?'Nhân viên':'Khách'}</span><small>${escape(l.turns[i][state.lang])}</small></button>`).join('')}</div></aside>
    <section class="apec-main"><div class="apec-panel"><div class="apec-topline"><span class="apec-badge">${escape(l.id)} · ${t.role==='S'?'Nhân viên':'Khách'}</span><span id="apec-best">${b===undefined?'Chưa có điểm nói':'Tốt nhất: '+b+'%'}</span></div><h2>${escape(l.title)}</h2><div class="apec-progress"><div style="width:${(pos+1)/indices.length*100}%"></div></div><p class="small muted">Câu ${pos+1}/${indices.length}</p>
    <div class="apec-target" lang="${locale[state.lang]}">${escape(t[state.lang])}</div><div class="apec-meaning"><b>Nghĩa tiếng Việt</b><p>${escape(t.vi)}</p></div>
    <div class="apec-controls"><button class="pri" id="apec-listen" type="button">▶ Nghe câu mẫu</button><button class="ghost" id="apec-slow" type="button">🐢 Nghe chậm</button><button class="ghost" id="apec-audio-stop" type="button">■ Dừng audio</button></div><p id="apec-audio-status" class="small muted" role="status"></p>
    <div class="apec-speaking"><div class="apec-time"><span>Thời gian luyện câu</span><strong id="apec-clock">${timeFor()}s</strong></div><div class="apec-controls"><button class="acc" id="apec-start" type="button">🎙 Luyện nói</button><button class="ghost" id="apec-stop" type="button" disabled>■ Kết thúc</button><button class="ghost" id="apec-manual" type="button">Luyện không mic</button></div><p class="small muted" id="apec-status" role="status">Nghe mẫu trước, sau đó nói trong thời gian quy định.</p>
    <label for="apec-transcript">Lời nói được nhận dạng hoặc văn bản nhập tay</label><textarea id="apec-transcript" rows="3" maxlength="500" placeholder="Kết quả nhận dạng hiển thị ở đây…"></textarea><div class="apec-controls"><button class="pri" id="apec-check" type="button">Đối chiếu câu</button><button class="ghost" id="apec-retry" type="button">Làm lại</button></div></div>
    <div id="apec-result" class="apec-result" hidden aria-live="polite"><div class="apec-score-row"><strong id="apec-score"></strong><span id="apec-result-kind"></span></div><div class="apec-meter"><div id="apec-meter"></div></div><p id="apec-feedback"></p><p id="apec-missing"></p><p id="apec-extra"></p></div>
    <div class="apec-controls apec-next"><button class="ghost" id="apec-prev" ${pos===0?'disabled':''} type="button">← Câu trước</button><button class="pri" id="apec-next" ${pos===indices.length-1?'disabled':''} type="button">Câu tiếp →</button></div></div>
    <div class="apec-panel"><h2>Nghe cả hội thoại</h2><div class="apec-controls"><button class="pri" id="apec-full" type="button">▶ Hội thoại</button><button class="ghost" id="apec-full-slow" type="button">🐢 Hội thoại chậm</button></div><details><summary>Xem toàn bộ script và nghĩa</summary><div class="apec-script">${l.turns.map((r,i)=>`<div><strong>${i+1}. ${r.role==='S'?'Nhân viên':'Khách'}</strong><p>${escape(r[state.lang])}</p><small>${escape(r.vi)}</small></div>`).join('')}</div></details><h3>Nghe – nhắc lại theo chủ đề</h3><p class="small muted">Mỗi bộ: 6 mẫu câu nhân viên, đọc 2 lần có khoảng lặng luyện tập.</p><div class="apec-controls">${drills.map(([id],i)=>`<button type="button" class="ghost" data-drill="${id}">▶ Bộ ${i+1}</button>`).join('')}</div></div>
    </section></div></div>`;
    Q('#apec-lang').onchange=e=>{state.lang=e.target.value;render(root,storageKey,true);};
    Q('#apec-unit').onchange=e=>{state.unit=e.target.value;state.lesson=D().lessons.find(x=>x.unit===state.unit).id;state.turn=0;render(root,storageKey,true);};
    Q('#apec-lesson').onchange=e=>{state.lesson=e.target.value;state.turn=0;render(root,storageKey,true);};
    Q('#apec-mode').onchange=e=>{state.mode=e.target.value;state.turn=0;render(root,storageKey,true);};
    root.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{state.turn=Number(b.dataset.turn);render(root,storageKey,true);});
    Q('#apec-listen').onclick=()=>{const c=getCue('dialogue');play(c,...c.turns[state.turn]);};
    Q('#apec-slow').onclick=()=>{const c=getCue('slow');play(c,...c.turns[state.turn]);};
    Q('#apec-audio-stop').onclick=stopAudio;
    Q('#apec-full').onclick=()=>play(getCue('dialogue'));
    Q('#apec-full-slow').onclick=()=>play(getCue('slow'));
    root.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>play(D().audio[state.lang].phrases[b.dataset.drill]));
    Q('#apec-start').onclick=()=>startPractice(true);
    Q('#apec-manual').onclick=()=>startPractice(false);
    Q('#apec-stop').onclick=()=>{const has=!!rec;stopPractice(false);if(!has)score();};
    Q('#apec-check').onclick=()=>{stopPractice(false);score();};
    Q('#apec-retry').onclick=()=>render(root,storageKey,true);
    Q('#apec-transcript').oninput=()=>{origin='typed';Q('#apec-result').hidden=true;};
    Q('#apec-prev').onclick=()=>next(-1);
    Q('#apec-next').onclick=()=>next(1);
  }
  window.APEC_LAB={render,cleanup,compare,tokenize};
})();
