/* Narrow private streaming bridge; no cache, IndexedDB, logs or persistent credentials.
 * It is registered only when an admitted English Lab user explicitly opens a COB1 video.
 * Every request is authenticated again at the dedicated Pages endpoint.
 */
'use strict';
const VM='/english/cob1-media/v/';
const UPSTREAM='https://cob1-private-media-edge.pages.dev/api/lesson-media/summary/stream/';
const ALLOWED=new Set([29,30,31,32,33,34]);
const TTL=180000;
const sessions=new Map(); // per-window client ID; volatile RAM only
const validID=id=>Number.isInteger(id)&&ALLOWED.has(id);
const validJWT=token=>typeof token==='string'&&token.length<=8192&&/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token);
const validURL=url=>{
  try{const u=new URL(url);return u.origin===self.location.origin&&(u.pathname==='/english/'||u.pathname==='/english/index.html');}catch(_){return false;}
};
function removeExpired(){
  const now=Date.now();
  for(const [id,value] of sessions)if(value.until<=now)sessions.delete(id);
}
function fail(status,text,extra={}){
  return new Response(text,{status,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}});
}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  const msg=event.data, port=event.ports?.[0];
  if(!msg||!['COB1_MEDIA_SET','COB1_MEDIA_CLOSE'].includes(msg.type))return;
  event.waitUntil((async()=>{
    const reply=(obj)=>{try{port?.postMessage(obj);}catch(_){}};
    const sourceID=event.source?.id;
    // Resolve the actual window client via SW Clients, not caller-provided URL/id.
    const client=typeof sourceID==='string'&&sourceID?await self.clients.get(sourceID).catch(()=>null):null;
    if(!client||client.type!=='window'||!validURL(client.url)||!validID(msg.id)){reply({ok:false});return;}
    if(msg.type==='COB1_MEDIA_CLOSE'){
      const old=sessions.get(sourceID);
      if(old?.id===msg.id)sessions.delete(sourceID);
      reply({ok:true});return;
    }
    if(!port||!validJWT(msg.token)){reply({ok:false});return;}
    removeExpired();
    if(sessions.size>=64&&!sessions.has(sourceID)){reply({ok:false});return;}
    sessions.set(sourceID,{id:msg.id,token:msg.token,until:Date.now()+TTL});
    reply({ok:true,id:msg.id,expiresIn:TTL/1000});
  })().catch(()=>{try{port?.postMessage({ok:false});}catch(_){}}));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||url.search||url.hash)return;
  const match=url.pathname.match(/^\/english\/cob1-media\/v\/(29|30|31|32|33|34)$/);
  if(!match)return; // Never intercept the rest of the personal site or English Lab.
  event.respondWith(stream(event,Number(match[1])));
});
async function stream(event,id){
  const r=event.request;
  if(!['GET','HEAD'].includes(r.method))return fail(405,'Method not allowed',{'Allow':'GET, HEAD'});
  const clientID=event.clientId;
  const client=clientID?await self.clients.get(clientID).catch(()=>null):null;
  if(!client||client.type!=='window'||!validURL(client.url))return fail(401,'No authorized English Lab window');
  removeExpired();
  const lease=sessions.get(clientID);
  if(!lease||lease.id!==id||lease.until<=Date.now())return fail(401,'Playback session unavailable');
  const range=r.headers.get('Range');
  // Single byte range only. No arbitrary outgoing headers or caller-provided destinations.
  if(range&&!/^bytes=(?:\d+-\d*|-\d+)$/.test(range))return fail(416,'Invalid byte range');
  const headers=new Headers({Authorization:'Bearer '+lease.token});
  if(range)headers.set('Range',range);
  try{
    const upstream=await fetch(UPSTREAM+id,{method:r.method,headers,mode:'cors',credentials:'omit',cache:'no-store',redirect:'error'});
    if([401,403].includes(upstream.status)){sessions.delete(clientID);return fail(upstream.status,'Playback not authorized');}
    if(upstream.status===429)return fail(429,'Playback limit reached');
    if(upstream.status===416){
      const cr=upstream.headers.get('Content-Range');
      return fail(416,'Range not available',cr&&/^bytes \*\/\d+$/.test(cr)?{'Content-Range':cr}:{});
    }
    if(![200,206].includes(upstream.status))return fail(502,'Private media unavailable');
    const type=upstream.headers.get('Content-Type');
    if(!type||!/^video\/mp4(?:;|$)/i.test(type))return fail(502,'Invalid media response');
    const out=new Headers({'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    for(const name of ['Content-Range','Content-Length','Accept-Ranges']){
      const value=upstream.headers.get(name);if(value!==null)out.set(name,value);
    }
    if(upstream.status===206&&!/^bytes \d+-\d+\/\d+$/.test(out.get('Content-Range')||''))return fail(502,'Invalid partial media response');
    // The explicitly constructed same-origin Response has a readable stream, not an opaque
    // cross-origin Response. Browser's normal video Range handling can continue.
    return new Response(r.method==='HEAD'?null:upstream.body,{status:upstream.status,headers:out});
  }catch(_){return fail(502,'Private media connection failed');}
}
