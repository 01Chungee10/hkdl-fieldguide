// Cache public, same-origin field resources. PDFs remain explicit downloads.
const cacheName='hkdl-guide-20261204-r1';
const core=['./','./index.html','./guide.css','./guide.js','./common.js','./assets/castle.webp','./media/manifest.json','./data/catalog.json','./data/topics.json','./data/videos.json','./data/routes.json','./data/audit.json','./data/checklist.json','./data/qr.json','./data/channels.json','./maps/index.html','./maps/map.js','./maps/map.css','./maps/viewer.js','./maps/basemap.svg','./maps/airport-base.svg','./maps/themes.svg','./maps/airport.geojson','./maps/base.geojson','./maps/places.geojson','./maps/routes.geojson','./maps/routes.json','./maps/park.svg','./maps/resort.svg','./maps/routes.svg','./maps/collect.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(cacheName);await Promise.allSettled(core.map(path=>cache.add(path)));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith('hkdl-guide-')&&k!==cacheName).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||u.pathname.endsWith('.pdf')||!u.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{const cache=await caches.open(cacheName);try{const res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res}catch{const previous=await cache.match(req,{ignoreSearch:req.mode==='navigate'});if(previous)return previous;return new Response('인터넷에 연결한 뒤 다시 열어주세요.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());
});
