self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());

// Mantener SW vivo con fetch (no hace caching, solo dummy)
self.addEventListener('fetch', ()=>{});
