/* Portrait Galaxy: an original, tiny SVG 3D projection. No library, CDN, cookies or requests. */
(() => {
  'use strict';
  const stage = document.querySelector('[data-portrait-motion]');
  if (!stage) return;
  const svg = stage.querySelector('.portrait-art');
  const back = stage.querySelector('[data-orbit-back]');
  const front = stage.querySelector('[data-orbit-front]');
  const button = stage.querySelector('.portrait-trigger');
  if (!svg || !back || !front || !button) return;
  const NS = 'http://www.w3.org/2000/svg';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const TAU = Math.PI * 2;
  const cx = 262, cy = 240;
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  let live = false, visible = true, raf = 0, deadline = 0, last = 0;
  let phase = 0, lastPaint = 0, pulseStart = -1, mix = 0, target = 0;
  let ptrX = 0, ptrY = 0, scrollTilt = 0, lastScroll = 0;
  // A seeded field stays visually consistent across reloads.
  let seed = 4197;
  const rand = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const make = (tag, parent, attrs = {}) => {
    const n = document.createElementNS(NS, tag);
    for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
    parent.appendChild(n);
    return n;
  };
  const write = (el, attrs) => {
    for (const [k,v] of Object.entries(attrs)) el.setAttribute(k, typeof v === 'number' ? v.toFixed(2) : v);
  };
  // Three angled orbital planes act like a small neural-network / satellite model.
  const planes = [
    { a: -.53, b: .92, r: 205, color: '#70f5e9' },
    { a: .54, b: 1.04, r: 222, color: '#bcd7ff' },
    { a: -1.15, b: .66, r: 212, color: '#ffd96d' }
  ];
  const routes = planes.map(p => ({
    plane:p, el:make('path', back, {fill:'none',stroke:p.color,'stroke-width':1.25,'stroke-linecap':'round'})
  }));
  const nodes = [];
  const palette = ['#c2ffff','#67f5e8','#a7caff','#ffe77c','#ff8fc8'];
  const mobile = matchMedia('(max-width: 700px)').matches;
  const number = mobile ? 30 : 48;
  for (let i=0;i<number;i++) {
    const plane = planes[i % planes.length];
    const n = { plane, theta:rand()*TAU, offset:(rand()-.5)*12, color:palette[i%palette.length], r: .8 + rand()*1.55 };
    n.el = make('circle', back, {fill:n.color});
    nodes.push(n);
  }
  const links = [];
  for (let j=0;j<(mobile?7:12);j++) {
    const a = nodes[j * 2], b = nodes[j * 2 + 1];
    links.push({a,b,el:make('line',back,{'stroke':'#a7fff3','stroke-width':.8})});
  }
  const shimmer = make('circle',front,{cx,cy,r:173,fill:'none',stroke:'#84fff0','stroke-width':2,opacity:0});
  // No points are rendered across the lecturer's face; the white rim masks rear orbits.
  const halo = make('circle',back,{cx,cy,r:201,fill:'none',stroke:'#b8ffee','stroke-width':1.4,opacity:0});
  function project(p, theta, off=0) {
    const radius = p.r + off;
    const u = radius * Math.cos(theta);
    const v = radius * Math.sin(theta);
    const tilt = p.b + ptrY*.14 + scrollTilt*.22;
    const xx = u;
    const yy = v * Math.cos(tilt);
    const z = v * Math.sin(tilt);
    const angle = p.a + ptrX*.16;
    const persp = 1 + z/990;
    return { x:cx + (xx*Math.cos(angle)-yy*Math.sin(angle))*persp,
      y:cy + (xx*Math.sin(angle)+yy*Math.cos(angle))*persp,
      z };
  }
  function paint(now, snap=false) {
    if (snap) mix=target;
    else mix += (target-mix)*.15;
    if (Math.abs(target-mix)<.005) mix=target;
    const pulse = (pulseStart<0||motion.matches) ? 0 : clamp((now-pulseStart)/1250,0,1);
    const kick = pulse && pulse<1 ? Math.sin(Math.PI*pulse)*17 : 0;
    routes.forEach(({plane,el},i)=>{
      let d='';
      for(let c=0;c<=45;c++){
        const p=project(plane,c*TAU/45,kick*.24);
        d+=(c===0?'M':'L')+p.x.toFixed(1)+' '+p.y.toFixed(1)+' ';
      }
      write(el,{d:d+'Z',opacity:.21 + .38*mix,'stroke-width':(i==0?1.75:1.15)+mix*.35});
    });
    nodes.forEach((n,i)=>{
      const p=project(n.plane,n.theta+phase*(i%3===1?-.76:1),n.offset + kick);
      n.x=p.x;n.y=p.y;
      let dist=Math.hypot(p.x-cx,p.y-cy);
      const outer=dist>175;
      // Put only foreground particles that sit outside the portrait in front.
      const group=outer && p.z>30 ? front : back;
      if(n.el.parentNode!==group) group.appendChild(n.el);
      const depth=(p.z+235)/470;
      write(n.el,{cx:p.x,cy:p.y,r:n.r*(.72+depth*.58)*(1 + mix*.29),opacity:(.25+depth*.45)*(outer?1:.72)+mix*.2});
    });
    links.forEach(l=>{
      const d=Math.hypot(l.a.x-l.b.x,l.a.y-l.b.y);
      const opacity=d<100 ? (.11+mix*.27)*(1-d/110) : 0;
      write(l.el,{x1:l.a.x,y1:l.a.y,x2:l.b.x,y2:l.b.y,opacity});
    });
    write(halo,{r:201+kick*.3,opacity:.22 + mix*.43});
    write(shimmer,{r:173+kick*.06,opacity:mix*.8});
    lastPaint=now;
  }
  function frame(now) {
    raf=0;
    if (!visible || document.hidden || motion.matches) return;
    const dt=clamp(now-last,0,80); last=now;
    phase+=dt*(.00016 + mix*.00026);
    if(now-lastPaint>=30 || now>=deadline) paint(now);
    if(now<deadline) raf=requestAnimationFrame(frame);
    else { phase%=TAU; paint(now,true); }
  }
  function wake(ms=700) {
    if (!visible || document.hidden) return;
    const now=performance.now();
    if (motion.matches) { paint(now,true); return; }
    deadline=Math.max(deadline,now+ms);
    if (!raf) { last=now; raf=requestAnimationFrame(frame); }
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf=0; deadline=0;
  }
  // Match the actual SVG viewBox, including mobile letterboxing caused by max-height.
  function placeButton() {
    const r=svg.getBoundingClientRect(), s=stage.getBoundingClientRect();
    const scale=Math.min(r.width/600,r.height/560);
    if (!Number.isFinite(scale) || scale<=0) {button.hidden=true;return;}
    const ox=(r.width-600*scale)/2 + r.left-s.left;
    const oy=(r.height-560*scale)/2 + r.top-s.top;
    const radius=166;
    Object.assign(button.style,{left:(ox+(cx-radius)*scale)+'px',top:(oy+(cy-radius)*scale)+'px',width:(radius*2*scale)+'px',height:(radius*2*scale)+'px'});
    button.hidden=false;
  }
  function toggle() {
    live=!live;target=live?1:0;
    button.setAttribute('aria-pressed', String(live));
    stage.classList.toggle('is-cosmic',live);
    pulseStart=live?performance.now():-1;
    wake(live?3600:900);
  }
  button.addEventListener('click',toggle);
  stage.addEventListener('pointermove',e=>{
    if(!fine.matches||motion.matches) return;
    const b=svg.getBoundingClientRect();
    ptrX=clamp((e.clientX-b.left)/b.width*2-1,-1,1);
    ptrY=clamp((e.clientY-b.top)/b.height*2-1,-1,1);
    // Never run continuous idle animation; input only extends a short response.
    wake(520);
  },{passive:true});
  stage.addEventListener('pointerleave',()=>{ptrX=ptrY=0;wake(450);},{passive:true});
  window.addEventListener('scroll',()=>{
    if(!visible||motion.matches) return;
    const now=performance.now();
    if(now-lastScroll<80) return;
    lastScroll=now;
    const b=stage.getBoundingClientRect();
    scrollTilt=clamp((b.top+b.height/2-window.innerHeight/2)/window.innerHeight,-1,1);
    wake(550);
  },{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(placeButton).observe(svg);
  else window.addEventListener('resize',placeButton,{passive:true});
  if ('IntersectionObserver' in window) new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(!visible) stop(); else {paint(performance.now(),true);wake(1200);}
  },{threshold:.05}).observe(stage);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else wake(600);});
  const changed=()=>{stop();paint(performance.now(),true);if(!motion.matches)wake(700);};
  if (motion.addEventListener) motion.addEventListener('change',changed); else if(motion.addListener)motion.addListener(changed);
  placeButton();
  paint(performance.now(),true);
  wake(2600);
})();
