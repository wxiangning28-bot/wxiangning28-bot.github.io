const CACHE='qianxi-business-shell-v1';
const PATHS=['/','/quote/','/assets/manifest-v20261212.webmanifest','/assets/qian-apple-touch-icon-v20261212.png','/assets/qian-icon-192-v20261212.png','/assets/qian-icon-512-v20261212.png','/assets/qian-icon-maskable-512-v20261212.png'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PATHS)));self.skipWaiting()});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('qianxi-business-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==self.location.origin||!PATHS.includes(u.pathname))return;
event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(u.pathname,copy)));}return response}).catch(()=>caches.match(u.pathname).then(res=>res||Response.error())));});
