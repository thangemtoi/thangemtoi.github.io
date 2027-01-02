/* Cinematic storytelling for Dr Thang Ho; independently implemented.
   Design reference (ideas only): MotionSites "Energy Fibres" (MIT)
   https://github.com/Motionsites-AI/claude-skill/blob/main/plugins/motionsites-web-builder/skills/cinematic-scroll-websites/references/prompts/energy-fibres.md
   No library, CDN, third-party assets, tracking or request. */
(() => {
  'use strict';
  const hero=document.querySelector('[data-ms-hero]'), story=document.querySelector('[data-ms-story]');
  if(!hero || !story)return;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 860px)');
  const topbar=document.querySelector('body>header');
  const headerSize=()=>{if(topbar)document.documentElement.style.setProperty('--ms-header-height',Math.ceil(topbar.getBoundingClientRect().height)+'px');};
  headerSize();
  if(topbar&&'ResizeObserver' in window)new ResizeObserver(headerSize).observe(topbar);
  else window.addEventListener('resize',headerSize,{passive:true});

  const ambient=hero.querySelector('[data-ms-ambient]');
  const surfaces=[...document.querySelectorAll('main>section.band:not(.ms-journey)')];
  let backgroundEnabled=true;
  try{backgroundEnabled=localStorage.getItem('hmt-background-motion')!=='off';}catch(_){}
  function applyAmbient(){
    const running=backgroundEnabled&&!media.matches;
    document.body.classList.toggle('ms-ambient-enabled',running);
    if(ambient){ambient.hidden=media.matches;ambient.setAttribute('aria-pressed',String(running));}
  }
  if(ambient)ambient.addEventListener('click',()=>{backgroundEnabled=!backgroundEnabled;try{localStorage.setItem('hmt-background-motion',backgroundEnabled?'on':'off');}catch(_){}applyAmbient();});
  if('IntersectionObserver' in window){
    const bgObserver=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('ms-bg-visible',e.isIntersecting);},{threshold:.01});
    surfaces.forEach(el=>bgObserver.observe(el));
  }
  document.addEventListener('visibilitychange',()=>document.body.classList.toggle('ms-page-hidden',document.hidden));
  applyAmbient();
  if(media.addEventListener)media.addEventListener('change',applyAmbient);else if(media.addListener)media.addListener(applyAmbient);
  const sections=[...story.querySelectorAll('[data-ms-chapter]')];
  const nav=[...story.querySelectorAll('[data-ms-nav]')];
  const stage=story.querySelector('.ms-stage'), frame=story.querySelector('.ms-frame');
  const number=story.querySelector('[data-ms-number]'), label=story.querySelector('[data-ms-stage-label]');
  const track=story.querySelector('[data-ms-track]'), canvas=story.querySelector('.ms-canvas');
  const labels=['LEARN','CONNECT','DISCOVER'];
  if(sections.length!==3||!stage||!frame||!canvas||!number||!label||!track)return;
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
  const TAU=Math.PI*2;
  const colors=[[255,213,118],[111,248,233],[169,169,255]];
  const ctx=canvas.getContext&&canvas.getContext('2d');
  let width=0,height=0,dpr=1,particles=[],storyNow=0,target=0,active=-1;
  let onScreen=false,raf=0,changed=true,last=0,lastPaint=0,resizePending=true;
  let scrollPending=false;
  // Static deterministic stars avoid the flicker of frame-wise random values.
  let seed=3901;
  const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const stars=Array.from({length:38},()=>({x:random(),y:random(),r:.35+random()*.8,alpha:.10+random()*.3}));
  function buildField(){
    seed=9211;
    const count=compact.matches?37:66;
    particles=Array.from({length:count},(_,i)=>({f:i/(count-1),phase:random()*TAU,w:.6+random()*.8,strength:.29+random()*.57}));
  }
  function setChapter(i){
    i=clamp(i,0,2);if(i===active)return;
    active=i;
    sections.forEach((el,j)=>el.classList.toggle('is-active',j===i));
    nav.forEach((el,j)=>{if(j===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    number.textContent='0'+(i+1); label.textContent=labels[i];
    frame.dataset.scene=String(i);
  }
  function resize(){
    if(!ctx)return;
    const rect=canvas.parentElement.getBoundingClientRect();
    width=Math.max(1,Math.round(rect.width));height=Math.max(1,Math.round(rect.height));dpr=Math.min(window.devicePixelRatio||1,1.75);
    canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);
    canvas.hidden=false;frame.classList.add('has-canvas');
    resizePending=false;changed=true;
  }
  // Three original sculptures: opening light-book, global globe, and a river
  // of discovery. A common normalized fibre parameter enables smooth morphs.
  function shape(scene,u,k,t){
    const s=k.f*2-1, a=k.phase;
    if(scene===0){
      const v=u-.5;
      return [(v*1.75), s*(.10+.59*Math.pow(Math.abs(v)*2,1.2)) + .09*Math.sin(u*TAU+a*.3), .20*Math.cos(v*Math.PI*2+s*2.6)+s*.09];
    }
    if(scene===1){
      const lon=k.f*TAU, lat=-Math.PI/2+u*Math.PI, r=.68;
      return [r*Math.cos(lat)*Math.cos(lon),r*Math.sin(lat),r*Math.cos(lat)*Math.sin(lon)];
    }
    const angle=u*TAU*1.32 + k.f*TAU*.78 + t*.14;
    const r=.35+.08*Math.sin(u*TAU+a);
    return [(u-.5)*1.70,Math.cos(angle)*r,Math.sin(angle)*r];
  }
  function project(v,p){
    let [x,y,z]=v;
    const ry=-.25+p*.44, rz= -.14 + Math.sin(p*Math.PI*.50)*.14;
    let vx=x*Math.cos(ry)+z*Math.sin(ry), vz=-x*Math.sin(ry)+z*Math.cos(ry);
    const xx=vx*Math.cos(rz)-y*Math.sin(rz), yy=vx*Math.sin(rz)+y*Math.cos(rz);
    const zoom=1.0+vz*.20;
    const scale=Math.min(width*.45,height*.64);
    return {x:width/2+xx*scale*zoom,y:height/2+yy*scale*zoom,z:vz};
  }
  function paint(p){
    if(!ctx||width<2||height<2)return;
    const lo=Math.min(1,Math.floor(p)),hi=lo+1,f=smooth(p-lo);
    const rgb=colors[lo].map((v,i)=>Math.round(mix(v,colors[hi][i],f)));
    ctx.clearRect(0,0,width,height);
    ctx.globalCompositeOperation='source-over';
    // Fine grid and starlight appear only inside the artwork.
    for(const st of stars){
      ctx.beginPath();ctx.fillStyle='rgba(179,222,255,'+st.alpha+')';ctx.arc(st.x*width,st.y*height,st.r,0,TAU);ctx.fill();
    }
    const halo=ctx.createRadialGradient(width*.5,height*.5,0,width*.5,height*.5,Math.min(width,height)*.47);
    halo.addColorStop(0,'rgba('+rgb.join(',')+',.11)');halo.addColorStop(1,'rgba('+rgb.join(',')+',0)');
    ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation='screen';
    const steps=compact.matches?25:43;
    for(const k of particles){
      ctx.beginPath();
      let depth=0,tip;
      for(let j=0;j<=steps;j++){
        const u=j/steps,A=shape(lo,u,k,p),B=shape(hi,u,k,p);
        const v=A.map((val,i)=>mix(val,B[i],f));
        const pt=project(v,p);
        if(j===0)ctx.moveTo(pt.x,pt.y);else ctx.lineTo(pt.x,pt.y);
        depth+=pt.z;tip=pt;
      }
      const depthAlpha=clamp(.80+depth/(steps+1)*.40,.45,1);
      ctx.strokeStyle='rgba('+rgb.join(',')+','+(k.strength*.12*depthAlpha)+')';ctx.lineWidth=4.2*k.w;ctx.stroke();
      ctx.strokeStyle='rgba('+rgb.join(',')+','+(k.strength*.66*depthAlpha)+')';ctx.lineWidth=k.w;ctx.stroke();
      if(k.f*100%4<1.4 && tip){
        ctx.beginPath();ctx.fillStyle='rgba(235,253,255,.70)';ctx.arc(tip.x,tip.y,1.3*k.w,0,TAU);ctx.fill();
      }
    }
    ctx.globalCompositeOperation='source-over';
  }
  // Position along story is defined by the viewport's reading line and the
  // center of each chapter. It reverses naturally on upward scrolling.
  function measure(){
    const readingLine=innerHeight*.53;
    const centers=sections.map(x=>{const b=x.getBoundingClientRect();return b.top+b.height/2;});
    if(readingLine<=centers[0])target=0;
    else if(readingLine>=centers[2])target=2;
    else if(readingLine<=centers[1])target=clamp((readingLine-centers[0])/(centers[1]-centers[0]),0,1);
    else target=1+clamp((readingLine-centers[1])/(centers[2]-centers[1]),0,1);
    setChapter(Math.round(target));
    track.style.transform='scaleX('+(.035+.965*target/2).toFixed(3)+')';
    scrollPending=false;changed=true;
    if(media.matches){storyNow=target;paint(storyNow);}
    else wake();
  }
  function draw(now){
    raf=0;if(document.hidden||!onScreen)return;
    const dt=clamp(now-last,0,90);last=now;
    if(resizePending)resize();
    const delta=target-storyNow;
    if(!media.matches)storyNow+=delta*(1-Math.exp(-dt/105));
    else storyNow=target;
    if(Math.abs(target-storyNow)<.003)storyNow=target;
    if(changed||now-lastPaint>=33){paint(storyNow);lastPaint=now;changed=false;}
    if(Math.abs(target-storyNow)>.003 && !media.matches)raf=requestAnimationFrame(draw);
  }
  function wake(){if(raf||!onScreen||document.hidden||!ctx)return;last=performance.now();raf=requestAnimationFrame(draw);}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function scheduleMeasure(){if(scrollPending)return;scrollPending=true;requestAnimationFrame(measure);}
  function applyMotion(){stop();if(media.matches)hero.classList.remove('ms-enter');else if(window.scrollY<80)hero.classList.add('ms-enter');storyNow=target;paint(storyNow);measure();}
  if(!media.matches&&window.scrollY<80)hero.classList.add('ms-enter');
  // A few original section headings receive a short, never-hidden reveal.
  if('IntersectionObserver' in window&&!media.matches){
    const headings=[...document.querySelectorAll('#gioi-thieu h2,#sinh-vien h2,#doi-tac h2,#nghien-cuu h2,#tin-tuc h2')];
    const reveal=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('ms-revealed');reveal.unobserve(entry.target);}}},{threshold:.15});
    headings.forEach(el=>{el.classList.add('ms-reveal');reveal.observe(el);});
    document.body.classList.add('ms-ready');
  }
  buildField();if(ctx){resize();paint(0);}
  setChapter(0);
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{
      onScreen=entries[0].isIntersecting;
      if(onScreen){measure();wake();}else stop();
    },{threshold:.04}).observe(stage);
  } else {onScreen=true;wake();}
  window.addEventListener('scroll',scheduleMeasure,{passive:true});
  if('ResizeObserver' in window)new ResizeObserver(()=>{resizePending=true;if(onScreen){resize();measure();}}).observe(canvas.parentElement);
  else window.addEventListener('resize',()=>{resizePending=true;scheduleMeasure();},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else{measure();wake();}});
  if(media.addEventListener)media.addEventListener('change',applyMotion);else if(media.addListener)media.addListener(applyMotion);
  const sizeChanged=()=>{buildField();resizePending=true;scheduleMeasure();};
  if(compact.addEventListener)compact.addEventListener('change',sizeChanged);else if(compact.addListener)compact.addListener(sizeChanged);
  measure();
})();
