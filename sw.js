const C="panel-red-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","manifest.webmanifest","icon.svg"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.pathname.endsWith("status.json")){e.respondWith(fetch(e.request));return}e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
