'use strict';
// Preserve old bookmarks without loading exam modules or authenticating into English Lab.
function redirectVactLegacy(){
  if(location.hash==='#vact'||location.hash==='#vact-maths') location.replace('/v-act/'+location.hash);
}
redirectVactLegacy();
window.addEventListener('hashchange',redirectVactLegacy);
