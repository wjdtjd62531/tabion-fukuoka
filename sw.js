const version='tabion-fukuoka-9';
const assets=['./','index.html','pc.html','pc.css','style.css','app.js','data.js','bay.webp','logo.png','place-hakata.webp','place-tower.webp','place-art.webp','place-momochi.webp','place-kushida.webp','place-umi.webp','place-noko.webp','place-bayside.webp','place-shika.webp','place-zoo.webp','place-odo.webp','place-island.webp','place-abura.webp','place-faam.webp','place-science.webp','place-marine.webp','place-canal.webp','place-ohori.webp','place-museum.webp','leaflet.css','leaflet.js','fukuoka-city.webp','fukuoka-map.webp'];
assets.push('PretendardVariable.woff2','TabionJP.ttf');
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('tabion-fukuoka-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(version).then(async c=>(await c.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
