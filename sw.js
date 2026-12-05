const CACHE='elevor360d-bookings-v13-advertising';
const ASSETS=['./','./index.html','./app.js?v=13.1','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./advertising.js','./ad-config.json','./advertising/adverts.json','./advertising/images/elevor360d-advert.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('elevor360d-bookings-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
const u=new URL(e.request.url);if(e.request.mode==='navigate'||u.pathname.endsWith('/app.js')||u.pathname.endsWith('/advertising.js')||u.pathname.endsWith('/ad-config.json')||u.pathname.includes('/advertising/')){
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
}else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}});
