const V='hamza-9';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const keep=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x};
if(new URL(r.url).origin===location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true})));
else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)))});
