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
  // Original immersive illustrations. No camera, sensors or WebXR runtime.
  const sections=[...story.querySelectorAll('[data-ms-chapter]')],nav=[...story.querySelectorAll('[data-ms-nav]')];
  const stage=story.querySelector('.ms-stage'),frame=story.querySelector('.ms-frame');
  const number=story.querySelector('[data-ms-number]'),label=story.querySelector('[data-ms-stage-label]');
  const track=story.querySelector('[data-ms-track]'),desc=story.querySelector('[data-ms-description]');
  if(sections.length!==3||!stage||!frame||!number||!label||!track||!desc)return;
  const labels=['AR / LEARN','VR / CONNECT','XR / DISCOVER'];
  const descriptions=[
    ['Thực tế tăng cường: đưa đối tượng 3D vào không gian học thật.','Augmented reality: bring 3D objects into the real learning environment.'],
    ['Thực tế ảo: kết nối và luyện tập trong lớp học mô phỏng.','Virtual reality: connect and practise within a simulated classroom.'],
    ['Thực tế mở rộng: kết hợp không gian 3D, AI và dữ liệu để nghiên cứu.','Extended reality: combine spatial learning, AI and data to explore new ideas.']
  ];
  let active=-1,manualChapter=null,manualScroll=0,scrollPending=false,onScreen=false;
  function setChapter(i){
    if(i===active)return; active=i;frame.dataset.scene=String(i);
    sections.forEach((el,j)=>el.classList.toggle('is-active',j===i));
    nav.forEach((el,j)=>{if(j===i)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
    number.textContent='0'+(i+1);label.textContent=labels[i];
    desc.querySelector('.v').textContent=descriptions[i][0];desc.querySelector('.e').textContent=descriptions[i][1];
    track.style.transform='scaleX('+((i+1)/3)+')';
  }
  function measure(){
    scrollPending=false;
    if(manualChapter!==null&&Math.abs(window.scrollY-manualScroll)<30)return;
    manualChapter=null;
    const readingLine=innerHeight*.52;
    const distances=sections.map(x=>{const b=x.getBoundingClientRect();return Math.abs(b.top+b.height/2-readingLine);});
    setChapter(distances.indexOf(Math.min(...distances)));
  }
  nav.forEach((el,i)=>el.addEventListener('click',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();manualChapter=i;manualScroll=window.scrollY;setChapter(i);
  }));
  function scheduleMeasure(){if(!scrollPending){scrollPending=true;requestAnimationFrame(measure);}}
  function resetTilt(){frame.style.setProperty('--ms-tilt-x','0deg');frame.style.setProperty('--ms-tilt-y','0deg');}
  frame.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||media.matches||!backgroundEnabled||!onScreen)return;
    const r=frame.getBoundingClientRect();
    frame.style.setProperty('--ms-tilt-y',(((e.clientX-r.left)/r.width-.5)*6).toFixed(2)+'deg');
    frame.style.setProperty('--ms-tilt-x',(-((e.clientY-r.top)/r.height-.5)*5).toFixed(2)+'deg');
  },{passive:true});
  frame.addEventListener('pointerleave',resetTilt,{passive:true});
  if(ambient)ambient.addEventListener('click',resetTilt);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    onScreen=entries[0].isIntersecting;frame.classList.toggle('ms-xr-visible',onScreen);if(!onScreen)resetTilt();else measure();
  },{threshold:.1}).observe(stage);
  else {onScreen=true;frame.classList.add('ms-xr-visible');}
  window.addEventListener('scroll',scheduleMeasure,{passive:true});
  window.addEventListener('resize',scheduleMeasure,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTilt();});
  function applyMotion(){if(media.matches){hero.classList.remove('ms-enter');resetTilt();}else if(window.scrollY<80)hero.classList.add('ms-enter');}
  if(media.addEventListener)media.addEventListener('change',applyMotion);else if(media.addListener)media.addListener(applyMotion);
  applyMotion();
  if('IntersectionObserver' in window&&!media.matches){
    const headings=[...document.querySelectorAll('#gioi-thieu h2,#sinh-vien h2,#doi-tac h2,#nghien-cuu h2,#tin-tuc h2')];
    const reveal=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('ms-revealed');reveal.unobserve(entry.target);}}},{threshold:.15});
    headings.forEach(el=>{el.classList.add('ms-reveal');reveal.observe(el);});
    document.body.classList.add('ms-ready');
  }
  setChapter(0);measure();
})();
