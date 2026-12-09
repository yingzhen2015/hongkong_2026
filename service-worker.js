const cacheName = 'xz-travel-pages-v1';
const index = './index.html';
self.addEventListener('install', event => event.waitUntil(
  caches.open(cacheName).then(cache => cache.addAll([index, './manifest.webmanifest', './xz-logo.png'])).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('xz-travel-pages-') && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin ||
      ![new URL('./', self.location.href).pathname, new URL(index, self.location.href).pathname].includes(url.pathname)) return;
  event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then(cache => cache.match(index))));
});
