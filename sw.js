const version='tabion-fukuoka-17-venues-1';
// Core: without these the app can't open offline. If one fails, this version doesn't install and the previous one keeps serving.
const core=['./','index.html','pc.html','pc.css','style.css','app.js','family.js','data.js','evidence.js','leaflet.css','leaflet.js','logo.png','TabionSans.woff2','TabionJP.woff2','manifest.webmanifest','manifest-pc.webmanifest'];
// Extras: maps, photos and icons. A failed one doesn't block the version; the previous copy is reused if there is one,
// and the page asks again later ('check'), so it is reported as missing rather than ready.
const extras=['venues.webp','menus.webp','ocean.webp','stay.webp','dining.webp','harbor.png','fukuoka-city.webp','fukuoka-map.webp','bay.webp','place-hakata.webp','place-tower.webp','place-art.webp','place-momochi.webp','place-kushida.webp','place-umi.webp','place-noko.webp','place-bayside.webp','place-shika.webp','place-zoo.webp','place-odo.webp','place-island.webp','place-abura.webp','place-faam.webp','place-science.webp','place-marine.webp','place-canal.webp','place-ohori.webp','place-museum.webp','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon-32.png'];
const fresh=path=>new Request(path,{cache:'reload'});
async function addExtra(c,path){
 try{await c.add(fresh(path))}
 catch{const old=await caches.match(path);if(old)await c.put(path,old)}
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(version);
 try{await c.addAll(core.map(fresh))}
 catch(e){await caches.delete(version);throw e} // leave no half-filled cache behind; the old version keeps serving
 await Promise.all(extras.map(path=>addExtra(c,path)));
})()));
// No skipWaiting on install: an update waits until the page asks ('skipWaiting' after the family chooses "update now").
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('tabion-fukuoka-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data==='skipWaiting')return self.skipWaiting();
 if(event.data==='check')event.waitUntil((async()=>{
  const c=await caches.open(version),has=async p=>!!await c.match(p);
  const gaps=[];for(const p of [...core,...extras])if(!await has(p))gaps.push(p);
  await Promise.all(gaps.map(p=>addExtra(c,p)));
  const missing=[];for(const p of gaps)if(!await has(p))missing.push(p);
  event.source?.postMessage({type:'offline',version,missing,core:missing.filter(p=>core.includes(p)).length});
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(caches.open(version).then(async c=>(await c.match(event.request,{ignoreSearch:true}))||fetch(event.request)));
});
