const version='tabion-fukuoka-1';
const assets=['./','index.html','style.css','app.js','data.js','bay.webp','places.webp','leaflet.css','leaflet.js','fukuoka-city.webp','fukuoka-map.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('tabion-fukuoka-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(version).then(async c=>(await c.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
