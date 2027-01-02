(() => {
 'use strict';
 // A dedicated public shell; no Supabase, English Lab account, XP tracking, or service worker is loaded.
 const root=document.getElementById('app');
 const header=document.querySelector('.vact-site-header');
 function headerHeight(){if(header)document.documentElement.style.setProperty('--hdr',header.offsetHeight+'px')}
 headerHeight();if(header&&window.ResizeObserver)new ResizeObserver(headerHeight).observe(header);else window.addEventListener('resize',headerHeight);
 const links={english:document.getElementById('tab-english'),maths:document.getElementById('tab-maths'),maths11:document.getElementById('tab-maths11'),maths12:document.getElementById('tab-maths12'),full:document.getElementById('tab-full')};
 const labs={english:window.VACT_LAB,maths:window.VACT_MATHS_LAB,maths11:window.VACT_MATHS11_LAB,maths12:window.VACT_MATHS12_LAB,full:window.VACT_FULL_LAB};
 let active=null;
 function route(){
   const routes=Object.freeze({'#vact':'english','#vact-maths':'maths','#vact-maths11':'maths11','#vact-maths12':'maths12','#vact-2027':'full'});
   const next=routes[location.hash]||'english';
   for(const k of Object.keys(links)){
     if(k===next)links[k].setAttribute('aria-current','page');
     else links[k].removeAttribute('aria-current');
   }
   if(active!==next){
     if(active)labs[active]?.unmount();
     root.replaceChildren();
     active=next;
   }
   if(labs[next])labs[next].mount(root);
   else root.textContent='Chưa tải được V-ACT. Vui lòng tải lại trang.';
 }
 window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});
 route();
})();
