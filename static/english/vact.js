/* Public V-ACT English practice, independent of English Lab account, progress and AI services.
 * A practice attempt lives in tab memory; the public Top 5 is disclosed before starting.
 * Answer keys are loaded only after submit/deadline. This is open self-practice, not proctoring.
 */
(() => {
  'use strict';
  const base = new URL('vact-bank/', document.currentScript.src);
  const thumbnails = new URL('vact-thumbnails/', document.currentScript.src);
  const duration = 38 * 60;
  const letters = 'ABCD';
  const groups = [
    {lo:31,hi:35,label:'Hoàn thành câu',en:'Choose a suitable word or phrase (A, B, C, or D) to fill in each blank.'},
    {lo:36,hi:40,label:'Tìm lỗi sai',en:'Each of the following sentences has one error (A, B, C or D). Choose the erroneous part.'},
    {lo:41,hi:45,label:'Diễn đạt tương đương',en:'Which of the following best restates the given sentence?'},
    {lo:46,hi:52,label:'Đọc hiểu 1',en:'Read Passage 1 carefully. Choose the option that best answers the question.'},
    {lo:53,hi:60,label:'Đọc hiểu 2',en:'Read Passage 2 carefully. Choose the option that best answers the question.'}
  ];
  const ids = Array.from({length:30},(_,i)=>String(i+1).padStart(2,'0'));
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const str = v => typeof v === 'string' && !!v.trim();
  const groupFor = n => groups.find(g=>g.lo<=n&&n<=g.hi);
  function stemHtml(q){
    if(q.number<36||q.number>40)return esc(q.stem);
    const source=q.stem, markers=[...source.matchAll(/\[([ABCD])\]\s*/g)];
    if(markers.length!==4)return esc(source);
    let cursor=0, html='';
    for(const mark of markers){
      const start=mark.index, after=start+mark[0].length, option=q.options[letters.indexOf(mark[1])];
      if(!source.startsWith(option,after))return esc(source); // invalid alignment never guessed
      html+=esc(source.slice(cursor,start))+'<span class="vact-marked"><b>['+mark[1]+']</b> <u>'+esc(option)+'</u></span>';
      cursor=after+option.length;
    }
    return html+esc(source.slice(cursor));
  }

  const expectedPassage = n => n<46 ? null : n<53 ? 'p1' : 'p2';
  const format = s => String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  let root=null, bank=null, bankLoading=null, bankError=false, screen='list', selected=null, attempt=null, previewName='', startToken=0, startError='', timer=null;

  function path(name){ return new URL(name,base); }
  async function get(name, fresh=false){
    const r=await fetch(path(name),{credentials:'omit',cache:fresh?'no-store':'default'});
    if(!r.ok) throw new Error('HTTP '+r.status);
    return r.json();
  }
  function validIndex(v){
    return v && v.version==='1' && /^[a-f0-9]{16}$/.test(v.revision) &&
      Array.isArray(v.tests) && v.tests.length===30 &&
      v.tests.every((x,i)=>x && x.id===ids[i] && str(x.title));
  }
  function validQuestions(v,id){
    return v && v.id===id && v.revision===bank.revision && str(v.title) &&
      Array.isArray(v.passages) && v.passages.length===2 &&
      v.passages.every((p,i)=>p && p.id===('p'+(i+1)) && str(p.text)) &&
      Array.isArray(v.questions) && v.questions.length===30 &&
      v.questions.every((q,i)=>q && q.number===31+i && str(q.stem) &&
        q.passageId===expectedPassage(q.number) &&
        Array.isArray(q.options) && q.options.length===4 && q.options.every(str) &&
        new Set(q.options.map(o=>o.trim())).size===4 &&
        !Object.hasOwn(q,'answer') && !Object.hasOwn(q,'explanation'));
  }
  function validKey(v,a){
    return v && v.id===a.data.id && v.revision===a.data.revision &&
      Array.isArray(v.answers) && v.answers.length===30 &&
      v.answers.every((k,i)=>k && k.number===31+i && Number.isInteger(k.answer) &&
        k.answer>=0 && k.answer<4 && str(k.explanation));
  }
  function loadBank(){
    if(bank || bankLoading) return;
    bankError=false;
    bankLoading=get('index.json',true).then(v=>{
      if(!validIndex(v)) throw new Error('Incomplete bank');
      bank=v;
    }).catch(()=>{bankError=true;}).finally(()=>{bankLoading=null;if(screen==='list') draw();});
  }
  function bind(sel,event,fn){const e=root?.querySelector(sel);if(e)e.addEventListener(event,fn);}
  function show(html){if(root)root.innerHTML='<div class="vact-lab wrap">'+html+'</div>';}
  function header(label){
    return '<div class="vact-breadcrumb"><a href="#home">English Lab</a><span aria-hidden="true">/</span><span>V-ACT English</span>'+(label?' <span aria-hidden="true">/</span><b>'+esc(label)+'</b>':'')+'</div>';
  }
  function focusTop(){const e=root?.querySelector('[data-vact-focus]');if(e){e.focus({preventScroll:true});e.scrollIntoView({behavior:'auto',block:'start'});}}
  function renderList(){
    let status='';
    if(!bank) status=bankError ?
      '<div class="vact-panel" role="status"><h2>Ngân hàng đề đang cập nhật</h2><p>Bộ 30 đề chưa tải được. Vui lòng thử lại.</p><button id="vact-reload" class="pri" type="button">Thử lại</button></div>' :
      '<div class="vact-panel" role="status">Đang tải danh sách đề…</div>';
    else status='<div class="vact-grid">'+bank.tests.map(t=>'<button type="button" class="vact-card" data-vact-test="'+t.id+'"><span class="vact-card-art"><img src="'+esc(new URL('test-'+t.id+'.svg',thumbnails).href)+'" alt="" width="360" height="170" loading="lazy" decoding="async"><span class="vact-number">Đề '+t.id+'</span></span><span class="vact-card-copy"><strong>'+esc(t.title)+'</strong><small>30 câu · 38 phút</small><span class="vact-card-link">Làm đề <span aria-hidden="true">→</span></span></span></button>').join('')+'</div>';
    show(header('')+'<section class="vact-hero"><div><div class="vact-kicker">ĐÁNH GIÁ NĂNG LỰC · TIẾNG ANH</div><h1 tabindex="-1" data-vact-focus>V-ACT English</h1><p>30 đề luyện tập mô phỏng phần Tiếng Anh của kỳ thi Đánh giá năng lực ĐHQG-HCM. Chọn đề, nhận biệt danh trò chơi và bắt đầu.</p><p class="vact-disclaimer">Bài tự soạn theo dạng thức đề mẫu, không phải đề chính thức. Mốc 38 phút là thời gian luyện gợi ý cho riêng phần Tiếng Anh (không phải giới hạn riêng trong kỳ thi thật).</p></div><div class="vact-facts"><div><b>30</b><span>đề luyện tập</span></div><div><b>30</b><span>câu mỗi đề</span></div><div><b>38′</b><span>thời gian gợi ý</span></div></div></section><section class="vact-info"><div><strong>5 dạng câu hỏi</strong><p>Hoàn thành câu (5), tìm lỗi sai (5), diễn đạt tương đương (5), đọc hiểu (2 bài: 7 + 8 câu).</p></div><div><strong>Luyện miễn phí · không đăng nhập</strong><p>Điểm số, đáp án và giải thích chỉ xuất hiện khi nộp bài hoặc hết giờ. Bảng Top 5 chung ghi thành tích theo biệt danh ngẫu nhiên sau khi nộp bài.</p></div></section><div data-vact-ranking-list></div><h2>Chọn đề luyện tập</h2>'+status);
    window.VACT_RANKING?.mountList(root.querySelector('[data-vact-ranking-list]'),'english');
    if(bank){root.querySelectorAll('[data-vact-test]').forEach(b=>b.addEventListener('click',()=>{selected=bank.tests.find(t=>t.id===b.dataset.vactTest);screen='start';startError='';draw();focusTop();}));}
    else bind('#vact-reload','click',()=>{loadBank();draw();});
  }
  function renderStart(){
    try{previewName=window.VACT_RANKING.getAlias();}catch(e){previewName='Khách';}
    show(header(selected.title)+'<section class="vact-panel vact-start"><h1 tabindex="-1" data-vact-focus>'+esc(selected.title)+'</h1><p>30 câu trắc nghiệm · 38 phút · 1 đáp án đúng/câu.</p><ol><li>Đồng hồ đếm ngược bắt đầu khi câu hỏi đã tải xong.</li><li>Bạn có thể chuyển câu và thay đổi lựa chọn trước khi nộp.</li><li>Hết giờ, hệ thống tự nộp phần đã làm. Đừng tải lại trang: bài chỉ giữ trong phiên này.</li></ol><form id="vact-name-form"><label for="vact-name"><b>Biệt danh trò chơi của bạn</b></label><input type="text" id="vact-name" name="displayName" maxlength="40" readonly autocomplete="off" aria-describedby="vact-alias-notice" value="'+esc(previewName)+'"><button type="button" id="vact-regenerate-alias" class="ghost vact-alias-regenerate">↻ Đổi biệt danh</button><p class="vact-muted" id="vact-alias-notice">Biệt danh do hệ thống tạo, không dùng tên thật và được lưu trên trình duyệt này để luyện các bài tiếp theo. Khi nộp bài, biệt danh, điểm và thời gian có thể xuất hiện công khai trong Top 5 mọi thời gian; lựa chọn được gửi để máy chủ kiểm tra điểm. Không cần email hay tài khoản.</p><div class="vact-actions"><button type="button" class="ghost" id="vact-cancel-start">Chọn đề khác</button><button type="submit" class="pri" id="vact-start">Bắt đầu thi</button></div><p id="vact-start-status" role="status" class="vact-error">'+esc(startError)+'</p></form></section>');
    bind('#vact-regenerate-alias','click',()=>{try{previewName=window.VACT_RANKING.regenerateAlias();root.querySelector('#vact-name').value=previewName;}catch(e){}});
    bind('#vact-cancel-start','click',()=>{startToken++;screen='list';draw();focusTop();});
    bind('#vact-name-form','submit',e=>{
      e.preventDefault();
      let name;try{name=window.VACT_RANKING.getAlias();}catch(e){name='Khách';}
      begin(name);
    });
  }
  async function begin(name){
    const token=++startToken, test=selected;
    const btn=root?.querySelector('#vact-start'), status=root?.querySelector('#vact-start-status');
    if(btn)btn.disabled=true;const regen=root?.querySelector('#vact-regenerate-alias');if(regen)regen.disabled=true;if(status)status.textContent='Đang chuẩn bị câu hỏi…';
    try{
      const data=await get(bank.revision+'/q'+test.id+'.json');
      if(!validQuestions(data,test.id))throw new Error('Invalid exam');
      if(token!==startToken||screen!=='start')return;
      const now=Date.now();
      attempt={data,displayTitle:test.title,name,answers:Array(30).fill(null),current:0,deadline:now+duration*1000,startedAt:now,
        submittedAt:null,endedBy:null,key:null,keyLoading:false,keyError:false,confirming:false,wrongOnly:false};
      window.VACT_RANKING?.prepare(attempt,'english');
      screen='exam';draw();focusTop();
    }catch(e){
      if(token!==startToken||screen!=='start')return;
      startError='Chưa tải được đề. Kiểm tra kết nối và bấm Bắt đầu thi lại.';
      draw();
    }
  }
  const answered = a=>a.answers.filter(v=>v!==null).length;
  const left = a=>Math.max(0,Math.min(duration,Math.ceil((a.deadline-Date.now())/1000)));
  function clearTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
  function tick(){
    if(screen!=='exam'||!attempt||attempt.submittedAt!==null)return;
    const secs=left(attempt);
    const e=root?.querySelector('#vact-clock');
    if(e){e.textContent=format(secs);e.classList.toggle('vact-clock-low',secs<=60);}
    if(!secs)submit('timeout');
  }
  function startTimer(){clearTimer();tick();if(screen==='exam'&&root)timer=setInterval(tick,250);}
  function questionNav(a){
    return '<div class="vact-question-grid" aria-label="Đi đến câu hỏi">'+a.data.questions.map((q,i)=>'<button type="button" data-vact-jump="'+i+'" class="'+(i===a.current?'current ':'')+(a.answers[i]!==null?'answered':'')+'" aria-label="Câu '+q.number+(a.answers[i]!==null?', đã trả lời':', chưa trả lời')+'"'+(i===a.current?' aria-current="true"':'')+'>'+q.number+'</button>').join('')+'</div>';
  }
  function passageHtml(p){
    return '<details class="vact-passage" open><summary>'+ (p.id==='p1'?'Passage 1 · Questions 46–52':'Passage 2 · Questions 53–60') +'</summary><div class="vact-passage-scroll" lang="en" tabindex="0">'+p.text.split(/\n\s*\n/).map(s=>'<p>'+esc(s)+'</p>').join('')+'</div></details>';
  }
  function renderExam(){
    const a=attempt;
    if(!a||a.submittedAt!==null)return;
    if(!left(a)){submit('timeout');return;}
    if(!root)return;
    const q=a.data.questions[a.current], group=groupFor(q.number), passage=a.data.passages.find(p=>p.id===q.passageId);
    show(header(a.displayTitle||a.data.title)+'<section class="vact-exam-top"><div><h1 tabindex="-1" data-vact-focus>'+esc(a.displayTitle||a.data.title)+' · V-ACT English</h1><div class="vact-muted">Biệt danh: <b>'+esc(a.name)+'</b> · Đã làm <b id="vact-progress-count">'+answered(a)+'/30</b></div><div class="vact-meter" role="progressbar" aria-label="Số câu đã chọn" aria-valuenow="'+answered(a)+'" aria-valuemin="0" aria-valuemax="30"><i style="width:'+(answered(a)/30*100)+'%"></i></div></div><div class="vact-time"><small>Thời gian còn lại</small><strong id="vact-clock" role="timer">'+format(left(a))+'</strong></div><button type="button" class="pri" id="vact-ask-submit">Nộp bài</button></section><div class="vact-legend"><span class="vact-dot answered"></span> Đã chọn <span class="vact-dot"></span> Chưa chọn <span class="vact-dot current"></span> Đang xem</div>'+questionNav(a)+'<section class="vact-work '+(passage?'has-passage':'')+'">'+(passage?passageHtml(passage):'')+'<div class="vact-question"><div class="vact-tag">'+esc(group.label)+' · Câu '+group.lo+'–'+group.hi+'</div><p class="vact-instruction" lang="en">'+esc(group.en)+'</p><fieldset><legend tabindex="-1" id="vact-question-title"><span>Câu '+q.number+'</span><span lang="en">'+stemHtml(q)+'</span></legend><div class="vact-options">'+q.options.map((o,i)=>'<label class="vact-option"><input type="radio" name="vact-choice" value="'+i+'"'+(a.answers[a.current]===i?' checked':'')+'><b>'+letters[i]+'</b><span lang="en">'+esc(o)+'</span></label>').join('')+'</div></fieldset><div class="vact-actions"><button type="button" class="ghost" id="vact-prev"'+(a.current===0?' disabled':'')+'>← Câu trước</button><button type="button" class="ghost" id="vact-clear"'+(a.answers[a.current]===null?' disabled':'')+'>Bỏ lựa chọn</button><button type="button" class="pri" id="vact-next">'+(a.current===29?'Nộp bài':'Câu tiếp →')+'</button></div></div></section><p class="vact-muted vact-bottom">Khi hết 38 phút, bài sẽ được nộp tự động. Bạn có thể quay lại tab này trong cùng trang, nhưng tải lại trang sẽ mất phiên thi.</p>' + (a.confirming ? '<section id="vact-confirm" class="vact-panel vact-confirm" role="group" aria-labelledby="vact-confirm-label"><h2 id="vact-confirm-label">Xác nhận nộp bài</h2><p>Bạn đã chọn '+answered(a)+' câu; còn '+(30-answered(a))+' câu trống. Sau khi nộp, không thể sửa lựa chọn; biệt danh, điểm và thời gian có thể xuất hiện công khai trong Top 5.</p><div class="vact-actions"><button type="button" class="ghost" id="vact-continue">Tiếp tục làm</button><button type="button" class="pri" id="vact-submit">Xác nhận nộp</button></div></section>':''));
    root.querySelectorAll('input[name="vact-choice"]').forEach(r=>r.addEventListener('change',()=>{if(!left(a)){submit('timeout');return;}a.answers[a.current]=+r.value;updateAnswerState();}));
    root.querySelectorAll('[data-vact-jump]').forEach(b=>b.addEventListener('click',()=>jump(+b.dataset.vactJump)));
    bind('#vact-prev','click',()=>jump(a.current-1));
    bind('#vact-next','click',()=>a.current===29?askSubmit():jump(a.current+1));
    bind('#vact-clear','click',()=>{if(!left(a)){submit('timeout');return;}a.answers[a.current]=null;root.querySelectorAll('input[name="vact-choice"]').forEach(r=>r.checked=false);updateAnswerState();});
    bind('#vact-ask-submit','click',askSubmit);
    bind('#vact-continue','click',()=>{a.confirming=false;renderExam();root?.querySelector('#vact-question-title')?.focus();});
    bind('#vact-submit','click',()=>submit('manual'));
    startTimer();
  }
  function updateAnswerState(){
    if(!root||screen!=='exam')return;
    const a=attempt, n=answered(a);
    root.querySelector('#vact-progress-count').textContent=n+'/30';
    const m=root.querySelector('.vact-meter');m.setAttribute('aria-valuenow',n);m.firstElementChild.style.width=(n/30*100)+'%';
    const b=root.querySelector('[data-vact-jump="'+a.current+'"]');b.classList.toggle('answered',a.answers[a.current]!==null);b.setAttribute('aria-label','Câu '+(a.current+31)+(a.answers[a.current]!==null?', đã trả lời':', chưa trả lời'));
    root.querySelector('#vact-clear').disabled=a.answers[a.current]===null;
    if(a.confirming){a.confirming=false;root.querySelector('#vact-confirm')?.remove();}
  }
  function jump(i){
    if(!left(attempt)){submit('timeout');return;}
    if(i<0||i>29)return;
    const p=root?.querySelector('.vact-passage-scroll'), old=attempt.data.questions[attempt.current].passageId, pos=p?.scrollTop||0;
    attempt.current=i;attempt.confirming=false;renderExam();
    if(old&&old===attempt.data.questions[i].passageId){const np=root?.querySelector('.vact-passage-scroll');if(np)np.scrollTop=pos;}
    const q=root?.querySelector('#vact-question-title');if(q){q.focus({preventScroll:true});q.scrollIntoView({block:'nearest',behavior:'auto'});}
  }
  function askSubmit(){
    if(!left(attempt)){submit('timeout');return;}
    attempt.confirming=true;renderExam();
    root?.querySelector('#vact-continue')?.focus({preventScroll:true});
    root?.querySelector('#vact-confirm')?.scrollIntoView({block:'nearest'});
  }
  function submit(reason){
    const a=attempt;
    if(!a||a.submittedAt!==null)return;
    a.endedBy=reason==='timeout'||!left(a)?'timeout':'manual';
    a.submittedAt=Math.min(Date.now(),a.deadline);
    screen='result';clearTimer();draw();fetchKey(a);focusTop();
  }
  async function fetchKey(a){
    if(a.submittedAt===null||a.keyLoading||a.key)return;
    a.keyLoading=true;a.keyError=false;draw();
    try{
      const key=await get(a.data.revision+'/a'+a.data.id+'.json');
      if(!validKey(key,a))throw new Error('Invalid answer key');
      a.key=key.answers;
    }catch(e){a.keyError=true;}
    finally{a.keyLoading=false;if(attempt===a&&screen==='result')draw();}
  }
  function score(a){
    return a.key.reduce((sum,k,i)=>sum+Number(a.answers[i]===k.answer),0);
  }
  function renderResult(){
    const a=attempt;if(!a)return;
    let result= '<div class="vact-panel" role="status"><p>'+ (a.keyError?'Bài đã nộp và khóa lựa chọn. Chưa tải được đáp án, hãy thử lại.':'Bài đã nộp. Đang tải đáp án và giải thích…') +'</p>'+(a.keyError?'<button type="button" class="pri" id="vact-retry-key">Tải lại kết quả</button>':'')+'</div>';
    if(a.key){
      const raw=score(a), n=answered(a), pct=Math.round(raw/30*100);
      const review=a.data.questions.map((q,i)=>({q,i,k:a.key[i]})).filter(({i,k})=>!a.wrongOnly||a.answers[i]!==k.answer);
      result='<section class="vact-score-panel"><div class="vact-score"><span>Điểm luyện tập</span><strong>'+raw+'<small>/30</small></strong><span>'+pct+'%</span></div><div><h2>'+ (raw>=25?'Rất tốt!':raw>=18?'Tiếp tục phát huy!':'Cùng ôn lại nhé!') +'</h2><p>Đúng <b>'+raw+'</b> · Sai <b>'+(n-raw)+'</b> · Bỏ trống <b>'+(30-n)+'</b></p><p class="vact-muted">Điểm thô và tỷ lệ đúng của bài luyện; không quy đổi sang điểm V-ACT chính thức (thang điểm 1.200/IRT).</p></div></section><section class="vact-breakdown" aria-label="Kết quả theo nhóm câu">'+groups.map(g=>{
        const ks=a.key.filter(k=>g.lo<=k.number&&k.number<=g.hi);
        const n=ks.filter(k=>a.answers[k.number-31]===k.answer).length;
        return '<div><span>'+esc(g.label)+'</span><b>'+n+'/'+ks.length+'</b><div class="vact-meter"><i style="width:'+(n/ks.length*100)+'%"></i></div></div>';
      }).join('')+'</section><h2>Đáp án và giải thích</h2><label class="vact-filter"><input type="checkbox" id="vact-wrong-only"'+(a.wrongOnly?' checked':'')+'> Chỉ xem câu sai hoặc bỏ trống</label><div class="vact-review">'+(review.length?review.map(({q,i,k})=>{
        const given=a.answers[i],ok=given===k.answer;
        return '<article class="vact-review-item '+(ok?'correct':'incorrect')+'"><div class="vact-review-top"><b>Câu '+q.number+' · '+esc(groupFor(q.number).label)+'</b><span>'+(ok?'✓ Đúng':given===null?'Bỏ trống':'✗ Sai')+'</span></div><p lang="en">'+stemHtml(q)+'</p>'+(q.passageId?'<details class="vact-review-reading"><summary>Xem lại đoạn đọc</summary><p lang="en">'+esc(a.data.passages.find(p=>p.id===q.passageId).text)+'</p></details>':'')+'<ol type="A">'+q.options.map((o,j)=>'<li class="'+(j===k.answer?'correct-option':j===given?'incorrect-option':'')+'" lang="en">'+esc(o)+(j===k.answer?' <strong>✓</strong>':j===given?' <strong>✗</strong>':'')+'</li>').join('')+'</ol><p><b>Bạn chọn:</b> '+(given===null?'(bỏ trống)':letters[given])+' · <b>Đáp án:</b> '+letters[k.answer]+'</p><p class="vact-explanation"><b>Giải thích:</b> '+esc(k.explanation)+'</p></article>';
      }).join(''):'<p class="vact-panel">Không có câu sai hoặc bỏ trống. Xuất sắc!</p>')+'</div>';
    }
    show(header(a.displayTitle||a.data.title)+'<section class="vact-result-head"><h1 tabindex="-1" data-vact-focus>Kết quả '+esc(a.displayTitle||a.data.title)+'</h1><p>'+esc(a.name)+' · '+(a.endedBy==='timeout'?'Tự nộp khi hết giờ':'Đã nộp bài')+' · Thời gian làm '+format(Math.max(0,Math.min(duration,Math.round((a.submittedAt-a.startedAt)/1000))))+'</p></section><div data-vact-ranking-result></div>'+result+'<div class="vact-actions vact-final-actions"><button type="button" class="ghost" id="vact-back-list">Chọn đề khác</button><button type="button" class="pri" id="vact-retake">Làm lại đề</button></div>');
    window.VACT_RANKING?.mountResult(root.querySelector('[data-vact-ranking-result]'),'english',a);
    bind('#vact-retry-key','click',()=>fetchKey(a));
    bind('#vact-wrong-only','change',ev=>{a.wrongOnly=ev.target.checked;renderResult();root?.querySelector('#vact-wrong-only')?.focus({preventScroll:true});});
    bind('#vact-back-list','click',()=>{attempt=null;screen='list';draw();focusTop();});
    bind('#vact-retake','click',()=>{selected=bank.tests.find(t=>t.id===a.data.id);attempt=null;screen='start';startError='';draw();focusTop();});
  }
  function draw(){
    if(!root)return;
    clearTimer();
    if(screen==='start')renderStart();else if(screen==='exam')renderExam();else if(screen==='result')renderResult();else renderList();
  }
  function mount(el){
    if(root===el&&el.querySelector('.vact-lab')){if(screen==='exam')tick();return;}
    root=el;
    draw();
    if(!bank&&!bankLoading&&!bankError)loadBank();
    if(screen==='result'&&attempt&&!attempt.key&&!attempt.keyLoading&&!attempt.keyError)fetchKey(attempt);
  }
  function unmount(){clearTimer();root=null;}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&root&&screen==='exam')tick();});
  window.VACT_LAB=Object.freeze({mount,unmount});
})();
