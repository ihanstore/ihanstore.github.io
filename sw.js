// Hanya agar aplikasi bisa diinstal. Tidak menyimpan cache, jadi cara memuat tidak berubah.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
