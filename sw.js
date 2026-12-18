// Speichert die ganze App auf dem Gerät, damit sie ohne Netz startet.
const V = 'adonis-3e8978b198', FILES = ["./app.js","./firebase-config.js","./firebase.js","./fonts/bc600.woff2","./fonts/bc700.woff2","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./styles.css"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('adonis-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') e.waitUntil(self.skipWaiting()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request.mode === 'navigate' ? './index.html' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
