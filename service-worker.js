const C="ys-v1",FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ys-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* network first, cached app when offline; audio is left to the browser */
self.addEventListener("fetch",e=>{const r=e.request;
if(r.method!=="GET"||r.headers.has("range")||r.destination==="audio"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
