(() => {
 'use strict';
 // A dedicated public shell; no Supabase, English Lab account, XP tracking, or service worker is loaded.
 const root=document.getElementById('app');
 const links={english:document.getElementById('tab-english'),maths:document.getElementById('tab-maths')};
 const labs={english:window.VACT_LAB,maths:window.VACT_MATHS_LAB};
 let active=null;
 function route(){
   const next=location.hash==='#vact-maths'?'maths':'english';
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
