importScripts('./db.js');
const CACHE = 'sala-ia-v1';
const ASSETS = ['./', './index.html', './db.js', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method === 'POST' && u.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      const go = q => Response.redirect(new URL('./?' + q, self.registration.scope).href, 303);
      try {
        const f = await req.formData();
        const r = await saveShared({ title: f.get('title') || '', text: f.get('text') || '', url: f.get('url') || '' });
        return go((r.duplicate ? 'dup=' : 'new=') + r.id);
      } catch (err) { return go('error=1'); }
    })());
    return;
  }
  if (req.method === 'GET' && u.origin === location.origin) {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true })));
  }
});
