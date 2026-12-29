const ver='anatomy-practice-shell-4aec92d10824';
const shell=['./','./index.html','./qr.js','./app.js','./model.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(ver).then(c=>c.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('anatomy-practice-shell-')&&k!==ver)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);
 if(url.origin!==location.origin||!shell.some(file=>new URL(file,self.registration.scope).pathname===url.pathname))return;
 e.respondWith(caches.open(ver).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))
});
