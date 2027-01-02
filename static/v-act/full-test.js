/* Public full-length V-ACT 2027 practice. No account, external ranking, official IRT or proctoring. */
(() => {
 'use strict';
 const BASE=new URL('full-bank/',document.currentScript.src);
 const LIMIT=150*60, TOTAL=120, LETTERS='ABCD';
 const IRT_BANDS=Object.freeze({easy:{a:.85,b:-1.15},medium:{a:1.2,b:0},hard:{a:1.5,b:1.15}});
 const sigmoid=z=>1/(1+Math.exp(-z));
 function simulatedIRT(questions,keys,responses){
   // Fixed expert assumptions, dichotomous 3PL likelihood, EAP standard-normal prior.
   // Score scale uses an identical equally weighted fixed reference curve across forms.
   const logWeights=[],grid=[];
   for(let j=0;j<=160;j++){
     const theta=-4+j*.05;
     let log=-theta*theta/2;
     for(let i=0;i<questions.length;i++){
       const band=IRT_BANDS[questions[i].difficulty];
       const p=.25+.75*sigmoid(band.a*(theta-band.b));
       log+=responses[i]===keys[i].answer?Math.log(p):Math.log1p(-p);
     }
     logWeights.push(log);grid.push(theta);
   }
   const max=Math.max(...logWeights);let sum=0,weighted=0;
   for(let i=0;i<grid.length;i++){const w=Math.exp(logWeights[i]-max);sum+=w;weighted+=w*grid[i]}
   const theta=weighted/sum;
   const normalized=Object.values(IRT_BANDS).reduce((n,b)=>n+sigmoid(b.a*(theta-b.b)),0)/3;
   return {theta,score:Math.max(0,Math.min(1200,Math.round(1200*normalized)))};
 }

 const SECTIONS=[
  {id:'vi',label:'Tiếng Việt',lo:1,hi:30,icon:'📘'},
  {id:'en',label:'Tiếng Anh',lo:31,hi:60,icon:'🌍'},
  {id:'math',label:'Toán học',lo:61,hi:90,icon:'📐'},
  {id:'logic',label:'Tư duy logic & phân tích số liệu',lo:91,hi:102,icon:'🧩'},
  {id:'science',label:'Suy luận khoa học',lo:103,hi:120,icon:'🔬'}
 ];
 const PREFIX='vact_full_2027_v1_', POINTER=PREFIX+'active';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const str=(v,max=50000)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
 const validId=id=>typeof id==='string'&&/^(00[1-9]|0[1-9][0-9]|100)$/.test(id);
 const validRev=r=>typeof r==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(r);
 const sec=n=>SECTIONS.find(s=>n>=s.lo&&n<=s.hi);
 const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 const scoreFmt=(a,b)=>a+'/'+b+' · '+Math.round(a/b*100)+'%';
 const storage={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v);return true}catch{return false}},remove(k){try{sessionStorage.removeItem(k)}catch{}}};
 const keyFor=t=>PREFIX+t.id+'_'+t.revision;
 let root=null,bank=null,loadingIndex=false,indexError=false,screen='list',test=null,data=null,attempt=null,answerKey=null,keyLoading=false,keyError=false,review=false,wrongOnly=false,confirming=false,error='',timer=null,op=0,storageOk=true,previewAlias='';
 const Q=s=>root?.querySelector(s);
 const bind=(s,event,fn)=>Q(s)?.addEventListener(event,fn);
 function show(html){if(root)root.innerHTML='<div class="vf wrap">'+html+'</div>'}
 function focusTop(){const h=Q('[data-vf-focus]');if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:'auto'})}}
 function readAlias(){try{let a=window.VACT_RANKING?.getAlias();if(/^[^0-9]+ [0-9]{6}$/.test(a||''))return a}catch{}return gameAlias()}
 function gameAlias(){let n;try{n=crypto.getRandomValues(new Uint32Array(1))[0]%1000000}catch{n=Math.floor(Math.random()*1000000)}return 'Sao Xanh '+String(n).padStart(6,'0')}
 function regenerate(){try{return window.VACT_RANKING?.regenerateAlias()||gameAlias()}catch{return gameAlias()}}
 function navPath(t,kind){
   const value=kind==='q'?t.questionsUrl:t.answersUrl;
   const re=new RegExp('^(?:[A-Za-z0-9_-]{1,80}/)?'+kind+t.id+'\\.json$');
   if(typeof value!=='string'||!re.test(value))throw Error('invalid asset');
   const u=new URL(value,BASE);if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))throw Error('asset scope');
   return u;
 }
 async function fetchJson(url,fresh=false){const r=await fetch(url,{credentials:'omit',cache:fresh?'no-store':'default'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()}
 function validateIndex(v){
   if(!v||v.version!=='1'||!Array.isArray(v.tests)||v.tests.length>100)return false;
   let ids=new Set();
   for(const t of v.tests){
     if(!t||!validId(t.id)||ids.has(t.id)||!str(t.title,180)||t.questionCount!==TOTAL||!validRev(t.revision))return false;
     try{navPath(t,'q');navPath(t,'a')}catch{return false}
     ids.add(t.id);
   }
   return true;
 }
 function validTable(t){
   return t&&Array.isArray(t.headers)&&t.headers.length>=1&&t.headers.length<=16&&t.headers.every(c=>str(c,500))&&Array.isArray(t.rows)&&t.rows.length<=120&&t.rows.every(r=>Array.isArray(r)&&r.length===t.headers.length&&r.every(c=>(typeof c==='string'&&c.length<=1500)||(typeof c==='number'&&Number.isFinite(c))));
 }
 function validQuestions(v,t){
   if(!v||v.id!==t.id||v.revision!==t.revision||!Array.isArray(v.questions)||v.questions.length!==TOTAL||!Array.isArray(v.passages)||v.passages.length>100)return false;
   let ids=new Set();
   for(const p of v.passages){
     if(!p||typeof p.id!=='string'||!/^[A-Za-z0-9_-]{1,80}$/.test(p.id)||ids.has(p.id)||!str(p.title,300)||typeof p.text!=='string'||p.text.length>60000||(!p.text.trim()&&!p.table)||(p.table!=null&&!validTable(p.table)))return false;
     ids.add(p.id);
   }
   return v.questions.every((q,i)=>q&&q.number===i+1&&q.section===sec(i+1).id&&str(q.stem,15000)&&Array.isArray(q.options)&&q.options.length===4&&q.options.every(o=>str(o,8000))&&new Set(q.options.map(o=>o.trim())).size===4&&(q.passageId===null||ids.has(q.passageId))&&str(q.topic,300)&&Object.hasOwn(IRT_BANDS,q.difficulty)&&!Object.hasOwn(q,'answer')&&!Object.hasOwn(q,'explanation'));
 }
 function validAnswers(v,t){return v&&v.id===t.id&&v.revision===t.revision&&Array.isArray(v.answers)&&v.answers.length===TOTAL&&v.answers.every((a,i)=>a&&a.number===i+1&&Number.isInteger(a.answer)&&a.answer>=0&&a.answer<4&&str(a.explanation,30000))}
 function readSaved(t){
   try{
    const a=JSON.parse(storage.get(keyFor(t))||'null');
    if(!a||a.id!==t.id||a.revision!==t.revision||!Array.isArray(a.answers)||a.answers.length!==TOTAL||a.answers.some(v=>v!==null&&(!Number.isInteger(v)||v<0||v>3))||!Number.isInteger(a.current)||a.current<0||a.current>=TOTAL||!Number.isSafeInteger(a.startedAt)||!Number.isSafeInteger(a.deadline)||a.deadline-a.startedAt!==LIMIT*1000||typeof a.alias!=='string'||!/^[^0-9]{2,30} [0-9]{6}$/.test(a.alias))return null;
    if(a.submittedAt!==null&&(!Number.isSafeInteger(a.submittedAt)||a.submittedAt<a.startedAt||a.submittedAt>a.deadline))return null;
    return a;
   }catch{return null}
 }
 function persist(){if(attempt&&test){storageOk=storage.set(keyFor(test),JSON.stringify(attempt));storage.set(POINTER,test.id)}}
 function left(a=attempt){return Math.max(0,Math.min(LIMIT,Math.ceil((a.deadline-Date.now())/1000)))}
 function answered(){return attempt.answers.filter(v=>v!==null).length}
 function clearTimer(){if(timer!==null){clearInterval(timer);timer=null}}
 function crumb(label){return '<div class="vf-crumb"><a href="#vact-2027">Đề thi V-ACT 2027</a>'+(label?' <span aria-hidden="true">/</span> '+esc(label):'')+'</div>'}
 function panel(title,body){return '<section class="vf-panel"><h1 tabindex="-1" data-vf-focus>'+esc(title)+'</h1>'+body+'</section>'}
 function listLabel(t){const a=readSaved(t);return a?(a.submittedAt!==null?'Xem kết quả':left(a)?'Tiếp tục':'Xem bài hết giờ'):'Làm đề'}
 function drawList(){
   let content;
   if(!bank)content=indexError?'<div class="vf-panel" role="status"><p>Chưa tải được ngân hàng đề đã duyệt. Vui lòng thử lại.</p><button class="pri" id="vf-retry-list" type="button">Thử lại</button></div>':'<div class="vf-panel" role="status">Đang tải ngân hàng đề đã duyệt…</div>';
   else if(!bank.tests.length)content='<div class="vf-panel" role="status"><p>Chưa có đề luyện đã được duyệt để phát hành.</p></div>';
   else{
    let groups=[];
    for(let i=0;i<100;i+=10){
      const ts=bank.tests.filter(t=>Number(t.id)>i&&Number(t.id)<=i+10);
      if(ts.length)groups.push('<section class="vf-test-group"><h3>Đề '+String(i+1).padStart(3,'0')+'–'+String(i+10).padStart(3,'0')+'</h3><div class="vf-test-grid">'+ts.map(t=>'<button type="button" data-vf-test="'+esc(t.id)+'" title="'+esc(t.title)+'"><b>'+esc(t.id)+'</b><small>'+esc(listLabel(t))+'</small></button>').join('')+'</div></section>');
    }
    content=groups.join('');
   }
   show(crumb('')+'<section class="vf-hero"><div><div class="vf-kicker">ĐÁNH GIÁ NĂNG LỰC · ĐỀ THI TỔNG HỢP</div><h1 tabindex="-1" data-vf-focus>Đề thi V-ACT 2027</h1><p>Đề luyện tổng hợp đủ 120 câu, 150 phút; nội dung tự soạn bám dạng thức đề mẫu. Chọn đề, nhận biệt danh trò chơi và làm bài miễn phí, không đăng nhập.</p><p class="vf-disclaimer">Không phải đề thi chính thức. Kết quả hiển thị số câu đúng, điểm tuyến tính /1.200 và IRT giả lập 3PL /1.200 với tham số giả định chưa hiệu chuẩn. Không dùng để dự đoán điểm tuyển sinh.</p></div><div class="vf-facts"><div><b>'+(bank?bank.tests.length:'—')+'</b><small>đề đã phát hành</small></div><div><b>120</b><small>câu mỗi đề</small></div><div><b>150′</b><small>thời gian</small></div></div></section><section class="vf-structure" aria-label="Cấu trúc đề">'+SECTIONS.map(s=>'<div class="vf-sec-'+s.id+'"><strong>'+s.icon+' '+esc(s.label)+'</strong><span>Câu '+s.lo+'–'+s.hi+' · '+(s.hi-s.lo+1)+' câu</span></div>').join('')+'</section><h2>Chọn đề luyện tổng hợp</h2>'+content+'<p class="vf-note">Bài đang làm lưu theo phiên trình duyệt này khi tải lại trang; đồng hồ vẫn tiếp tục đếm. Không công khai bảng điểm, không cần email hoặc tài khoản.</p>');
   root?.querySelectorAll('[data-vf-test]').forEach(b=>b.addEventListener('click',()=>choose(bank.tests.find(t=>t.id===b.dataset.vfTest))));
   bind('#vf-retry-list','click',()=>loadIndex());
 }
 async function loadIndex(){
   if(loadingIndex||bank)return;loadingIndex=true;indexError=false;if(screen==='list')drawList();
   try{const v=await fetchJson(new URL('index.json',BASE),true);if(!validateIndex(v))throw Error('invalid bank');bank={...v,tests:[...v.tests].sort((a,b)=>Number(a.id)-Number(b.id))};}
   catch{indexError=true}
   finally{
    loadingIndex=false;
    if(screen==='list'){
     const active=storage.get(POINTER),t=bank?.tests.find(x=>x.id===active);
     if(t&&readSaved(t))choose(t);else{storage.remove(POINTER);drawList()}
    }
   }
 }
 function toList(){op++;clearTimer();screen='list';test=null;data=null;attempt=null;answerKey=null;keyLoading=false;keyError=false;error='';review=false;wrongOnly=false;confirming=false;storage.remove(POINTER);drawList();focusTop()}
 function choose(t){
   if(!t)return;
   clearTimer();test=t;data=null;attempt=null;answerKey=null;keyLoading=false;keyError=false;review=false;wrongOnly=false;error='';confirming=false;previewAlias=readAlias();
   const saved=readSaved(t);if(saved){loadAttempt(t,saved);return}
   screen='start';drawStart();focusTop();
 }
 function drawStart(){
   show(crumb(test.title)+panel(test.title,'<p>120 câu trắc nghiệm · 150 phút · mỗi câu có một đáp án đúng.</p><ol><li>Đồng hồ bắt đầu sau khi tải đủ đề.</li><li>Chuyển câu tự do, quay lại hoặc bỏ trống trước khi nộp.</li><li>Tải lại trang vẫn giữ lựa chọn và thời hạn trong phiên trình duyệt này.</li><li>Hết giờ tự chốt bài. Kết quả và giải thích xuất hiện sau khi nộp.</li></ol><form id="vf-start-form"><label for="vf-alias"><b>Biệt danh trò chơi của bạn</b></label><input id="vf-alias" type="text" readonly value="'+esc(previewAlias)+'" aria-describedby="vf-alias-help"><button class="ghost" id="vf-regen" type="button">↻ Đổi biệt danh</button><p class="vf-note" id="vf-alias-help">Biệt danh tự tạo, không nhập tên thật. Điểm chỉ hiển thị trên máy này; không có bảng xếp hạng công khai cho đề tổng hợp.</p><div class="vf-actions"><button class="ghost" id="vf-back" type="button">Chọn đề khác</button><button class="pri" id="vf-start" type="submit">Bắt đầu thi</button></div><p role="status" class="vf-error">'+esc(error)+'</p></form>'));
   bind('#vf-regen','click',()=>{previewAlias=regenerate();Q('#vf-alias').value=previewAlias});
   bind('#vf-back','click',toList);
   bind('#vf-start-form','submit',e=>{e.preventDefault();loadAttempt(test,null)});
 }
 async function loadAttempt(t,saved){
   const serial=++op;screen='loading';error='';show(crumb(t.title)+panel(t.title,'<p role="status">Đang tải 120 câu hỏi…</p><button class="ghost" type="button" id="vf-cancel-load">Quay lại</button>'));bind('#vf-cancel-load','click',toList);
   try{
    const q=await fetchJson(navPath(t,'q'));if(!validQuestions(q,t))throw Error('invalid full form');if(serial!==op)return;
    test=t;data=q;const now=Date.now();
    attempt=saved||{id:t.id,revision:t.revision,alias:previewAlias,startedAt:now,deadline:now+LIMIT*1000,answers:Array(TOTAL).fill(null),current:0,submittedAt:null,endedBy:null};
    persist();if(attempt.submittedAt!==null){screen='result';drawResult();loadKey();focusTop()}
    else if(!left()){finish('timeout')}
    else{screen='exam';drawExam();focusTop();ensureTimer()}
   }catch{
    if(serial!==op)return;
    if(saved){screen='load-error';show(crumb(t.title)+panel(t.title,'<p role="alert">Chưa tải được bài đã lưu. Vui lòng thử lại; đồng hồ vẫn tiếp tục theo thời hạn cũ.</p><div class="vf-actions"><button class="pri" type="button" id="vf-retry-load">Thử lại</button><button class="ghost" type="button" id="vf-cancel-load">Danh sách đề</button></div>'));bind('#vf-retry-load','click',()=>loadAttempt(t,saved));bind('#vf-cancel-load','click',toList)}
    else{screen='start';error='Không tải được đề đầy đủ; đồng hồ chưa bắt đầu. Vui lòng thử lại.';drawStart()}
   }
 }
 function passageHtml(p){
   if(!p)return '';
   let table='';
   if(p.table){table='<div class="vf-table-scroll" tabindex="0" role="region" aria-label="Bảng dữ liệu cuộn ngang"><table><thead><tr>'+p.table.headers.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+p.table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
   return '<aside class="vf-passage"><h3>'+esc(p.title)+'</h3><div class="vf-passage-text">'+esc(p.text)+'</div>'+table+'</aside>';
 }
 function qButton(i){const v=attempt.answers[i],n=i+1;return '<button type="button" data-vf-jump="'+i+'" class="'+(i===attempt.current?'current ':'')+(v!==null?'answered':'')+'" aria-label="Câu '+n+(v!==null?', đã chọn':', chưa chọn')+'"'+(i===attempt.current?' aria-current="true"':'')+'>'+n+'</button>'}
 function navigator(){
   return '<details class="vf-jump"'+(window.matchMedia('(min-width: 700px)').matches?' open':'')+'><summary>Đi đến câu hỏi 1–120 <span>✓ Đã chọn · ○ Chưa chọn</span></summary>'+SECTIONS.map(s=>'<div class="vf-jump-section"><h4>'+esc(s.label)+'</h4><div class="vf-qgrid">'+Array.from({length:s.hi-s.lo+1},(_,i)=>qButton(s.lo-1+i)).join('')+'</div></div>').join('')+'</details>';
 }
 function sectionNav(){return '<nav class="vf-section-nav" aria-label="Chọn phần">'+SECTIONS.map(s=>'<button type="button" data-vf-jump="'+(s.lo-1)+'" class="vf-sec-'+s.id+'"'+(sec(attempt.current+1).id===s.id?' aria-current="true"':'')+'>'+esc(s.label)+'<small>'+s.lo+'–'+s.hi+'</small></button>').join('')+'</nav>'}
 function drawExam(){
   if(!root||!attempt||attempt.submittedAt!==null)return;
   if(!left()){finish('timeout');return}
   const i=attempt.current,q=data.questions[i],s=sec(q.number),p=q.passageId?data.passages.find(x=>x.id===q.passageId):null;
   show(crumb(test.title)+'<section class="vf-exam-head"><div><h1 tabindex="-1" data-vf-focus>'+esc(test.title)+'</h1><p>Biệt danh: <b>'+esc(attempt.alias)+'</b> · Đã làm <strong id="vf-progress">'+answered()+'/120</strong></p><div class="vf-meter" role="progressbar" aria-label="Tiến độ làm bài" aria-valuemin="0" aria-valuemax="120" aria-valuenow="'+answered()+'"><i style="width:'+(answered()/120*100)+'%"></i></div></div><div class="vf-clock"><small>Thời gian còn lại</small><strong id="vf-clock" role="timer">'+fmt(left())+'</strong></div><button class="pri" id="vf-ask-submit" type="button">Nộp bài</button></section>'+sectionNav()+navigator()+'<section class="vf-work '+(p?'has-passage':'')+'">'+passageHtml(p)+'<article class="vf-question"><div class="vf-kicker">'+esc(s.label)+' · Câu '+q.number+'</div><fieldset><legend id="vf-question-title" tabindex="-1">'+esc(q.stem)+'</legend><div class="vf-options">'+q.options.map((o,j)=>'<label><input type="radio" name="vf-choice" value="'+j+'"'+(attempt.answers[i]===j?' checked':'')+'><b>'+LETTERS[j]+'</b><span>'+esc(o)+'</span></label>').join('')+'</div></fieldset><div class="vf-actions"><button class="ghost" id="vf-prev" type="button"'+(i===0?' disabled':'')+'>← Câu trước</button><button class="ghost" id="vf-clear" type="button"'+(attempt.answers[i]===null?' disabled':'')+'>Bỏ lựa chọn</button><button class="pri" id="vf-next" type="button">'+(i===TOTAL-1?'Nộp bài':'Câu tiếp →')+'</button></div></article></section><p class="vf-note">'+(storageOk?'Bài được lưu trong phiên trình duyệt; đồng hồ vẫn chạy khi quay lại danh sách.':'Trình duyệt đang chặn lưu phiên; tải lại trang có thể mất bài.')+' <button class="ghost" id="vf-list" type="button">Về danh sách đề</button></p>'+(confirming?'<section class="vf-panel vf-confirm" role="group" aria-labelledby="vf-confirm-title" id="vf-confirm"><h2 id="vf-confirm-title">Xác nhận nộp bài</h2><p>Đã chọn '+answered()+' câu; còn '+(TOTAL-answered())+' câu trống. Sau khi nộp, không thể sửa lựa chọn.</p><div class="vf-actions"><button class="ghost" type="button" id="vf-continue">Tiếp tục làm</button><button class="pri" type="button" id="vf-submit">Xác nhận nộp</button></div></section>':''));
   root.querySelectorAll('input[name=vf-choice]').forEach(r=>r.addEventListener('change',()=>setAnswer(+r.value)));
   root.querySelectorAll('[data-vf-jump]').forEach(b=>b.addEventListener('click',()=>jump(+b.dataset.vfJump)));
   bind('#vf-prev','click',()=>jump(i-1));bind('#vf-next','click',()=>i===TOTAL-1?askSubmit():jump(i+1));
   bind('#vf-clear','click',()=>{if(setAnswer(null))root.querySelectorAll('input[name=vf-choice]').forEach(r=>r.checked=false)});
   bind('#vf-ask-submit','click',askSubmit);bind('#vf-list','click',()=>{persist();toList()});
   bind('#vf-continue','click',()=>{confirming=false;drawExam();Q('#vf-ask-submit')?.focus()});bind('#vf-submit','click',()=>finish('manual'));
 }
 function setAnswer(v){
   if(!left()){finish('timeout');return false}
   attempt.answers[attempt.current]=v;persist();
   const progress=Q('#vf-progress');if(progress)progress.textContent=answered()+'/120';
   const meter=Q('.vf-meter');if(meter){meter.setAttribute('aria-valuenow',String(answered()));meter.querySelector('i').style.width=(answered()/120*100)+'%'}
   const b=Q('.vf-qgrid [data-vf-jump="'+attempt.current+'"]');if(b){b.classList.toggle('answered',v!==null);b.setAttribute('aria-label','Câu '+(attempt.current+1)+(v!==null?', đã chọn':', chưa chọn'))}
   const clear=Q('#vf-clear');if(clear)clear.disabled=v===null;
   if(confirming){confirming=false;Q('#vf-confirm')?.remove()}
   return true
 }
 function jump(i){if(!left()){finish('timeout');return}if(i<0||i>=TOTAL)return;attempt.current=i;confirming=false;persist();drawExam();const q=Q('#vf-question-title');q?.focus({preventScroll:true});q?.scrollIntoView({block:'nearest',behavior:'auto'})}
 function askSubmit(){if(!left()){finish('timeout');return}confirming=true;drawExam();Q('#vf-continue')?.focus({preventScroll:true});Q('#vf-confirm')?.scrollIntoView({block:'nearest'})}
 function tick(){if(!attempt||screen!=='exam')return;if(!left()){finish('timeout');return}const e=Q('#vf-clock');if(e)e.textContent=fmt(left())}
 function ensureTimer(){clearTimer();if(root&&screen==='exam'){tick();if(screen==='exam')timer=setInterval(tick,1000)}}
 function finish(reason){
   if(!attempt||attempt.submittedAt!==null)return;
   attempt.endedBy=reason==='timeout'||left()===0?'timeout':'manual';attempt.submittedAt=Math.min(attempt.deadline,Math.max(attempt.startedAt,Date.now()));
   confirming=false;screen='result';clearTimer();persist();drawResult();focusTop();loadKey();
 }
 async function loadKey(){
   if(!attempt||attempt.submittedAt===null||answerKey||keyLoading)return;const serial=op,t=test;
   keyLoading=true;keyError=false;drawResult();
   try{const a=await fetchJson(navPath(t,'a'));if(!validAnswers(a,t))throw Error('invalid key');if(serial!==op)return;answerKey=a.answers}
   catch{if(serial===op)keyError=true}
   finally{if(serial===op){keyLoading=false;if(screen==='result')drawResult()}}
 }
 function sectionScores(){
   return SECTIONS.map(s=>({s,correct:answerKey.slice(s.lo-1,s.hi).reduce((n,a,i)=>n+Number(attempt.answers[s.lo-1+i]===a.answer),0),count:s.hi-s.lo+1}))
 }
 function drawReview(){
   const rows=data.questions.map((q,i)=>({q,i,a:answerKey[i]})).filter(x=>!wrongOnly||attempt.answers[x.i]!==x.a.answer);
   return '<div class="vf-review-top"><h2>Giải thích đáp án</h2><button class="ghost" type="button" id="vf-toggle-wrong">'+(wrongOnly?'Xem tất cả':'Chỉ câu sai / bỏ trống')+'</button></div>'+rows.map(({q,i,a})=>{const given=attempt.answers[i],ok=given===a.answer,p=q.passageId?data.passages.find(x=>x.id===q.passageId):null;return '<article class="vf-review '+(ok?'correct':'incorrect')+'"><div class="vf-review-meta"><b>Câu '+q.number+' · '+esc(sec(q.number).label)+'</b><span>'+(ok?'✓ Đúng':given===null?'Bỏ trống':'✗ Sai')+'</span></div><p class="vf-review-stem">'+esc(q.stem)+'</p>'+(p?'<details><summary>Xem ngữ liệu / dữ liệu</summary>'+passageHtml(p)+'</details>':'')+'<ol type="A">'+q.options.map((o,j)=>'<li class="'+(j===a.answer?'correct-choice':j===given?'wrong-choice':'')+'">'+esc(o)+(j===a.answer?' ✓':j===given?' ✗':'')+'</li>').join('')+'</ol><p><b>Bạn chọn:</b> '+(given===null?'Bỏ trống':LETTERS[given])+' · <b>Đáp án:</b> '+LETTERS[a.answer]+'</p><p class="vf-explanation"><b>Giải thích:</b> '+esc(a.explanation)+'</p></article>'}).join('');
 }
 function drawResult(){
   if(!root||!attempt)return;
   const time=fmt(Math.floor((attempt.submittedAt-attempt.startedAt)/1000));
   let body;
   if(!answerKey)body='<div class="vf-panel" role="status"><p>'+(keyError?'Bài đã được lưu, nhưng chưa tải được đáp án. Hãy thử lại.':'Đang chấm bài và tải đáp án…')+'</p>'+(keyError?'<button class="pri" id="vf-retry-key" type="button">Thử tải đáp án</button>':'')+'</div>';
   else{
    const rows=sectionScores(),raw=rows.reduce((n,r)=>n+r.correct,0),irt=simulatedIRT(data.questions,answerKey,attempt.answers);
    body='<section class="vf-result"><div class="vf-result-score"><b>'+raw+'/120</b><span>'+Math.round(raw/TOTAL*100)+'% · Số câu đúng</span></div><div class="vf-result-score vf-linear"><b>'+(raw*10)+'/1200</b><span>Điểm tuyến tính · số câu đúng × 10</span></div><div class="vf-result-score vf-irt"><b>'+irt.score+'/1200</b><span>IRT giả lập 3PL</span></div><div class="vf-result-context"><p>Đã trả lời: '+answered()+'/120 · Bỏ trống: '+(TOTAL-answered())+'</p><p><strong>Không phải điểm thi chính thức.</strong> IRT giả lập 3PL dùng tham số giả định, chưa hiệu chuẩn trên dữ liệu thí sinh. Không dùng để dự đoán điểm tuyển sinh.</p><details class="vf-model"><summary>Cách tính điểm mô phỏng</summary><p>Điểm tuyến tính = số câu đúng × 10. IRT giả lập dùng mức dễ / trung bình / khó do chuyên gia giả định, khả năng đoán đúng 25%, ước lượng năng lực EAP (θ = '+irt.theta.toFixed(2)+') với phân phối chuẩn N(0,1); câu sai và bỏ trống được tính sai. Thang 1.200 sử dụng cùng đường cong tham chiếu cố định cho mọi đề, đã loại bỏ mức đoán nền. Hai điểm chỉ dùng tự luyện, không phải IRT chính thức của ĐHQG-HCM và không có bảng xếp hạng.</p></details></div></section><section class="vf-scores"><h2>Kết quả từng phần</h2>'+rows.map(r=>'<div class="vf-score-row vf-sec-'+r.s.id+'"><strong>'+esc(r.s.label)+'</strong><span>'+scoreFmt(r.correct,r.count)+'</span><div class="vf-mini-meter"><i style="width:'+(r.correct/r.count*100)+'%"></i></div></div>').join('')+'</section><div class="vf-actions"><button class="pri" id="vf-review" type="button">'+(review?'Ẩn giải thích':'Xem đáp án và giải thích đầy đủ')+'</button></div>'+(review?drawReview():'');
   }
   show(crumb(test.title)+'<section class="vf-result-head"><h1 tabindex="-1" data-vf-focus>Kết quả '+esc(test.title)+'</h1><p>'+esc(attempt.alias)+' · '+(attempt.endedBy==='timeout'?'Tự nộp khi hết giờ':'Đã nộp bài')+' · Thời gian làm '+time+'</p></section>'+body+'<div class="vf-actions vf-end"><button class="ghost" id="vf-result-list" type="button">Chọn đề khác</button><button class="pri" id="vf-retake" type="button">Làm lại đề</button></div>');
   bind('#vf-retry-key','click',loadKey);bind('#vf-result-list','click',toList);
   bind('#vf-review','click',()=>{review=!review;drawResult();Q('#vf-review')?.focus()});
   bind('#vf-toggle-wrong','click',()=>{wrongOnly=!wrongOnly;drawResult();Q('#vf-toggle-wrong')?.focus()});
   bind('#vf-retake','click',()=>{if(!window.confirm('Làm lại sẽ thay kết quả luyện tập đã lưu của đề này. Tiếp tục?'))return;storage.remove(keyFor(test));storage.remove(POINTER);op++;attempt=null;answerKey=null;keyLoading=false;keyError=false;review=false;wrongOnly=false;previewAlias=readAlias();screen='start';drawStart();focusTop()});
 }
 function draw(){
   if(screen==='list')drawList();else if(screen==='start')drawStart();else if(screen==='exam')drawExam();else if(screen==='result')drawResult();
   else if(screen==='loading')show(crumb(test?.title||'')+panel(test?.title||'Đề thi','<p role="status">Đang tải câu hỏi…</p>'));
   else if(screen==='load-error'&&test){const saved=readSaved(test);if(saved)loadAttempt(test,saved);else choose(test)}
 }
 function mount(el){root=el;if(screen==='list'&&bank&&storage.get(POINTER)){const t=bank.tests.find(t=>t.id===storage.get(POINTER));if(t&&readSaved(t)){choose(t);return}}draw();if(!bank&&!loadingIndex&&!indexError)loadIndex();if(screen==='exam')ensureTimer();if(screen==='result'&&!answerKey&&!keyLoading&&!keyError)loadKey()}
 function unmount(){clearTimer();root=null}
 document.addEventListener('visibilitychange',()=>{if(root&&!document.hidden&&screen==='exam')tick()});
 window.VACT_FULL_LAB=Object.freeze({mount,unmount});
})();
