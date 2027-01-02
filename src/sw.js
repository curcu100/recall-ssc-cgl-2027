// Recall SSC CGL 2027 — Offline-First Service Worker
const CACHE_NAME = 'recall-cgl27-v7.10.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './fonts/manrope.woff2',
  './fonts/lora.woff2',
  './art.js',
  './diagrams.js',
  './guide.js',
  './path.js',
  './roadmap.js',
  './papers.js',
  './notes.js',
  './theory.js',
  './vmind.js',
  './sheets.js',
  './map-labs.js',
  './maps.js',
  './vault.css',
  './vault-art.js',
  './vault-graph.js',
  './vault-data.js',
  './vault.js',
  './pictures.js',
  './polity.js',
  './economics.js',
  './flashcards.js',
  './app.js',
  './data/core.js',
  './data/books.js',
  './data/sci-figs.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  /* sheet figures */
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
