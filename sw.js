// red primero: la app siempre muestra la última versión publicada
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open('pc').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
