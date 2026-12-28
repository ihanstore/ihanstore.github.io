const CACHE = 'gadget-store-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Ambil dari jaringan dulu; cache hanya dipakai saat offline. Data server tidak disimpan.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) {
        const salinan = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(req, salinan)));
      }
      return res;
    }).catch(() => caches.match(req))
  );
});
