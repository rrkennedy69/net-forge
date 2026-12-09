const V = 'netforge-dd46e9e0f09a';
const PRE = ['assets/index-D720o8K4.js','assets/index-DLNDrE1U.css','favicon-32.png','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','index.html','manifest.webmanifest','samples/dome.stl','samples/lampshade-cone.stl','samples/rounded-box.stl'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(['./', ...PRE])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { if (res.ok && new URL(e.request.url).origin === location.origin) { const cl = res.clone(); caches.open(V).then(c => c.put(e.request, cl)); } return res; }).catch(() => caches.match('./index.html'))));
});
