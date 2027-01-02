/* Six authenticated, private COB1 summary videos only. No public media links or downloads.
 * Private same-origin virtual media requests are forwarded by an exact-scope SW with bearer authentication.
 */
(() => {
  'use strict';
  const EDGE='https://cob1-private-media-edge.pages.dev/api/lesson-media/summary/stream/';
  const VIRTUAL='/english/cob1-media/v/';
  const SW_URL=new URL('/english/cob1-media-sw.js',location.origin).href;
  const SCOPE=new URL('/english/',location.origin).href;
  const lessons=[
    {id:29,unit:1,title:'The Business of Business',vi:'Bản chất hoạt động kinh doanh'},
    {id:30,unit:2,title:'The Organization of Work',vi:'Tổ chức công việc'},
    {id:31,unit:3,title:'Getting the Work Done',vi:'Hoàn thành công việc'},
    {id:32,unit:4,title:'The World of Technology',vi:'Thế giới công nghệ'},
    {id:33,unit:5,title:'People and Markets',vi:'Con người và thị trường'},
    {id:34,unit:6,title:'Products and Strategies',vi:'Sản phẩm và chiến lược'}
  ];
  const thumbs=new URL('cob1-thumbnails/',document.currentScript.src);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let root=null, tokenProvider=null, current=null, opQueue=Promise.resolve(), sequence=0, observer=null, intersection=null, visible=true, timer=null;
  const Q=x=>root?.querySelector(x);
  function accessToken(){try{const t=tokenProvider?.();return typeof t==='string'&&t?t:null;}catch(_){return null;}}
  function note(s){const e=Q('.cob1-video-status');if(e)e.textContent=s;}
  function toggleBusy(b){root?.querySelectorAll('[data-cob1-media]').forEach(x=>{x.disabled=b;});}
  function enqueue(fn){
    const pending=opQueue.then(fn,fn);
    opQueue=pending.catch(()=>{});
    return pending;
  }
  function responseError(r){
    const e=new Error('HTTP '+r.status);e.status=r.status;return e;
  }
  function expectedController(){const c=navigator.serviceWorker?.controller;return c&&c.scriptURL===SW_URL?c:null;}
  async function controller(){
    if(!window.isSecureContext||!('serviceWorker' in navigator)||typeof MessageChannel==='undefined')throw new Error('Private playback requires a secure service worker');
    // Never replace another existing site/service-worker scope.
    const prior=await navigator.serviceWorker.getRegistration(SCOPE);
    if(prior){
      const workers=[prior.active,prior.waiting,prior.installing].filter(Boolean);
      if(prior.scope!==SCOPE||workers.some(w=>w.scriptURL!==SW_URL))throw new Error('Conflicting service worker');
    }
    const reg=await navigator.serviceWorker.register(SW_URL,{scope:'/english/',updateViaCache:'none'});
    if(reg.scope!==SCOPE)throw new Error('Unexpected worker scope');
    const ready=expectedController();if(ready)return ready;
    return await new Promise((resolve,reject)=>{
      let timeout;
      const cleanup=()=>{clearTimeout(timeout);navigator.serviceWorker.removeEventListener('controllerchange',check);};
      const check=()=>{const c=expectedController();if(c){cleanup();resolve(c);}};
      navigator.serviceWorker.addEventListener('controllerchange',check);
      timeout=setTimeout(()=>{cleanup();reject(new Error('Private player did not become ready'));},10000);
      check();
    });
  }
  function notifyWorker(worker,message){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timeout=setTimeout(()=>{channel.port1.close();reject(new Error('Service worker response timed out'));},5000);
      channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data);};
      try{worker.postMessage(message,[channel.port2]);}catch(e){clearTimeout(timeout);channel.port1.close();reject(e);}
    });
  }
  async function session(id,token){
    if(!token)throw Object.assign(new Error('No session'),{status:401});
    // Authenticated HEAD check; the backend, not the browser, proves current membership.
    const probe=await fetch(EDGE+id,{method:'HEAD',headers:{Authorization:'Bearer '+token},mode:'cors',credentials:'omit',cache:'no-store',redirect:'error'});
    if(!probe.ok)throw responseError(probe);
    if(!/^video\/mp4(?:;|$)/i.test(probe.headers.get('Content-Type')||''))throw new Error('Invalid private media response');
    const worker=await controller();
    const ack=await notifyWorker(worker,{type:'COB1_MEDIA_SET',id,token});
    if(!ack?.ok||ack.id!==id||ack.expiresIn!==180)throw new Error('Private playback lease refused');
    return {path:VIRTUAL+id,expiresAt:Date.now()+ack.expiresIn*1000};
  }
  async function closeSession(s,keepalive=false){
    if(!s?.leaseOpened)return;
    s.leaseOpened=false;
    try{
      const worker=expectedController();if(!worker)return;
      const msg={type:'COB1_MEDIA_CLOSE',id:s.lesson.id};
      if(keepalive)worker.postMessage(msg);else await notifyWorker(worker,msg);
    }catch(_){/* RAM-only lease expires in at most 180 seconds. */}
  }
  function detachVideo(s){
    if(!s?.video)return;
    const v=s.video;s.video=null;
    v.pause();v.removeAttribute('src');
    try{v.load();}catch(_){}
  }
  function stopState(keepalive=false){
    const s=current;
    current=null;sequence++;
    if(timer!==null){clearInterval(timer);timer=null;}
    if(intersection){intersection.disconnect();intersection=null;}
    if(s){
      detachVideo(s);
      // Queue close after any pending open/renew, so old operations cannot overwrite a later lease.
      // During pagehide initiate best-effort close immediately; the short RAM-only expiry is a fallback.
      if(keepalive)void closeSession(s,true);else void enqueue(()=>closeSession(s));
    }
  }
  function fail(s,error){
    if(current!==s)return;
    stopState();
    const player=Q('.cob1-video-player');if(player){player.hidden=true;player.innerHTML='';}
    toggleBusy(false);
    note(error?.status===401||error?.status===403?'Phiên đăng nhập hết hạn hoặc không được phép xem. Hãy đăng nhập lại.':error?.status===429?'Đã đạt hạn mức phát video. Vui lòng thử lại sau.':'Chưa thể phát video. Vui lòng chọn lại bài giảng hoặc thử lại sau.');
  }
  function monitor(s){
    if(timer!==null)clearInterval(timer);
    timer=setInterval(()=>{
      if(current!==s||!s.video)return;
      if(!accessToken()){fail(s,{status:401});return;}
      if(!s.video.paused&&!s.video.ended&&visible&&!document.hidden&&Date.now()>=s.expiresAt-60000)void renew(s,false);
    },2500);
  }
  async function renew(s,resume){
    if(current!==s||s.pending)return;
    const token=accessToken();
    if(!token){fail(s,{status:401});return;}
    s.pending=true;
    try{
      await enqueue(async()=>{
        if(current!==s)return;
        const auth=await session(s.lesson.id,token);
        s.leaseOpened=true;
        if(current!==s){await closeSession(s,true);return;}
        s.expiresAt=auth.expiresAt;
        if(resume && s.video){
          const v=s.video,pos=s.resumeAt||0;
          s.resumeAt=0;
          v.src=auth.path;
          if(pos>0)v.addEventListener('loadedmetadata',()=>{if(current===s&&s.video===v){try{v.currentTime=pos;}catch(_){}}},{once:true});
          try{await v.play();}catch(_){note('Phiên xem đã làm mới. Bấm nút phát trên video để tiếp tục.');}
        }
      });
    }catch(e){fail(s,e);}
    finally{s.pending=false;}
  }
  function createPlayer(s,auth){
    const holder=Q('.cob1-video-player');
    if(!holder||current!==s)return;
    holder.hidden=false;
    holder.innerHTML='<div class="cob1-video-player-head"><div><small>UNIT '+s.lesson.unit+' · BẢN TÓM TẮT</small><h3>'+esc(s.lesson.title)+'</h3></div><button type="button" class="ghost" id="cob1-video-close">Đóng video</button></div><video controls playsinline preload="metadata" controlslist="nodownload" disablepictureinpicture aria-label="'+esc('Video Unit '+s.lesson.unit+': '+s.lesson.title)+'"></video><p class="small muted">Khoảng 15 phút · Xem trực tiếp trong English Lab bằng tài khoản đang đăng nhập.</p>';
    const v=holder.querySelector('video');s.video=v;
    v.addEventListener('play',()=>{
      if(current!==s)return;
      if(!accessToken()){v.pause();fail(s,{status:401});return;}
      if(document.hidden||!visible){v.pause();return;}
      if(Date.now()>=s.expiresAt-15000 && !s.pending){
        s.resumeAt=v.currentTime||0;v.pause();void renew(s,true);
      }else note('Đang phát Unit '+s.lesson.unit+'.');
    });
    v.addEventListener('ended',()=>note('Đã xem xong Unit '+s.lesson.unit+'. Chọn bài khác để tiếp tục.'));
    v.addEventListener('error',()=>{
      if(current!==s||s.pending)return;
      // Try a single reauthorization only after expiry, never loop nor fall back to a public URL.
      if(Date.now()>=s.expiresAt-15000&&!s.retried){s.retried=true;s.resumeAt=v.currentTime||0;void renew(s,true);}
      else fail(s,new Error('Video playback error'));
    });
    holder.querySelector('#cob1-video-close').onclick=()=>{stopState();holder.hidden=true;holder.innerHTML='';toggleBusy(false);note('Chọn video khác để xem.');};
    visible=true; // First play is permitted only after an explicit click on a card.
    if('IntersectionObserver' in window){
      intersection=new IntersectionObserver(entries=>{
        visible=entries.some(e=>e.isIntersecting);
        if(!visible&&s.video&&!s.video.paused)s.video.pause();
      },{threshold:.05});
      intersection.observe(v);
    }
    v.src=auth.path;
    monitor(s);
    holder.scrollIntoView({block:'nearest',behavior:'auto'});
    v.play().catch(()=>{if(current===s)note('Bấm nút phát trên video để bắt đầu.');});
  }
  async function open(id){
    const lesson=lessons.find(x=>x.id===id), token=accessToken();
    if(!lesson||!token){note('Bạn cần đăng nhập English Lab để xem video bài giảng.');return;}
    stopState();
    const marker=sequence, s={lesson,video:null,expiresAt:0,leaseOpened:false,pending:true,retried:false,resumeAt:0};
    current=s;
    toggleBusy(true);note('Đang xác thực phiên xem…');
    const holder=Q('.cob1-video-player');if(holder){holder.hidden=true;holder.innerHTML='';}
    try{
      await enqueue(async()=>{
        if(current!==s||sequence!==marker)return;
        const auth=await session(id,token);
        s.leaseOpened=true;
        if(current!==s||sequence!==marker){await closeSession(s,true);return;}
        s.expiresAt=auth.expiresAt;
        createPlayer(s,auth);
      });
    }catch(e){fail(s,e);}
    finally{if(current===s){s.pending=false;toggleBusy(false);}}
  }
  function mount(el,getToken){
    if(root===el&&el.querySelector('.cob1-summary')){tokenProvider=getToken;return;}
    unmount();root=el;tokenProvider=getToken;
    if(!accessToken()){root.innerHTML='';return;}
    root.innerHTML='<section class="cob1-summary"><header><div><div class="cob1-summary-kicker">COB1 · VIDEO BÀI GIẢNG</div><h2>6 video ôn tập theo Unit</h2><p>Bản tóm tắt khoảng 15 phút mỗi bài, có thể xem trực tiếp trước khi luyện từ vựng.</p></div><span>Truy cập với tài khoản English Lab</span></header><div class="cob1-summary-grid">'+lessons.map(l=>'<button type="button" data-cob1-media="'+l.id+'" class="cob1-video-card"><img src="'+esc(new URL('unit'+l.unit+'.svg',thumbs).href)+'" alt="" loading="lazy" width="480" height="270"><span class="cob1-video-card-text"><small>UNIT '+l.unit+' · 15 PHÚT</small><strong>'+esc(l.title)+'</strong><span>'+esc(l.vi)+'</span><b>▶ Xem bài giảng</b></span></button>').join('')+'</div><p class="cob1-video-status" role="status" aria-live="polite">Chọn một video để xem. Mỗi lần chỉ phát một bài.</p><div class="cob1-video-player" hidden></div></section>';
    root.querySelectorAll('[data-cob1-media]').forEach(b=>b.addEventListener('click',()=>open(+b.dataset.cob1Media)));
    observer=new MutationObserver(()=>{if(root&&!root.isConnected)unmount();});
    observer.observe(document.body,{childList:true,subtree:true});
  }
  function unmount(){
    stopState();
    if(observer){observer.disconnect();observer=null;}
    root=null;tokenProvider=null;
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&current?.video&&!current.video.paused)current.video.pause();});
  addEventListener('pagehide',()=>stopState(true));
  window.COB1_SUMMARY=Object.freeze({mount,unmount});
})();
