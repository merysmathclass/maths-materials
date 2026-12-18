// Çevrimdışı çalışma: site dosyalarını bilgisayarda saklar.
// Yeni materyal eklendiğinde SURUM değerini bir artırın ve DOSYALAR listesine yeni dosyaları ekleyin.
const SURUM = 'materyaller-v3';
const DOSYALAR = [
  './',
  './index.html',
  './materyaller.js',
  './manifest.json',
  './uygulama/simge-192.png',
  './uygulama/simge-512.png',
  './materyaller/prizma-atolyesi/index.html',
  './materyaller/prizma-atolyesi/three.min.js',
  './materyaller/prizma-atolyesi/kapak.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SURUM).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

// Önce internetten en güncel hâli dener; internet yoksa saklanan kopyayı açar.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const kopya = r.clone(); caches.open(SURUM).then(c => c.put(e.request, kopya)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
