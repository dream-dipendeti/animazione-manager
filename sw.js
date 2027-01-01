/* Cambiare la versione quando si pubblica un aggiornamento dell'app. Nessun dato utente in cache. */
const CACHE='animazione-manager-v1.0.1';
const FILES=['./','./index.html','./style.css','./model.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('animazione-manager-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;const root=new URL('./',self.registration.scope);const file=FILES.find(p=>new URL(p,root).href===u.href);if(req.mode==='navigate'){event.respondWith(caches.match(new URL('./index.html',root).href,{cacheName:CACHE}).then(c=>c||fetch(req)));}else if(file){event.respondWith(caches.match(req,{cacheName:CACHE}).then(c=>c||fetch(req)));}});
