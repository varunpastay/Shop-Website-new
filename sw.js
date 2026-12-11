/* Lets the site open fast and work like an app.
   When you update the website, change v7 to v8 (and so on). */
const CACHE = 'svt-v7';
const CORE = ['./', 'index.html', 'css/style.css', 'css/fonts.css', 'js/main.js', 'js/i18n.js', 'img/logo-mark.webp', 'img/icon-192.png', 'media/hero-1.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('.mp4')) return;               // videos always from the internet
  const fresh = req.mode === 'navigate' || /\.(html|css|js|webmanifest)$/.test(url.pathname);
  if (fresh) {                                              // pages: newest first, saved copy if offline
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {             // photos and fonts: saved copy, refresh in background
    const net = fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
