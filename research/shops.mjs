// Shops that may sell diapers or formula within 1 km of a listed place, from OpenStreetMap (ODbL).
// OSM does not say what a shop sells. shops-checked.json holds the ones confirmed on an official store page.
// Refresh: node research/shops.mjs && node research/build.mjs
import fs from 'node:fs'
import {engine} from '../tests/engine.mjs'
const query=`[out:json][timeout:120][bbox:33.48,130.22,33.70,130.48];
(nwr["shop"~"^(chemist|baby_goods|supermarket)$"]["access"!~"^(private|no)$"];nwr["amenity"="pharmacy"]["access"!~"^(private|no)$"];);
out center tags;`
const res=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),headers:{'User-Agent':'park-amenity-lookup/1.0',Accept:'application/json'}})
if(!res.ok)throw Error('Overpass '+res.status)
const raw=await res.json()
if(raw.remark||raw.elements.length<100)throw Error('Incomplete answer: '+(raw.remark||raw.elements.length))
const places=JSON.parse(engine()('JSON.stringify([...Object.values(db),...lodgings].map(p=>p.point))'))
const km=(a,b)=>Math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*92.6)
const plain=s=>typeof s==='string'&&s.trim()&&s.length<=60&&!/[<>&"\x00-\x1f]/.test(s)?s.trim():''
const out={at:new Date(Date.now()+9*36e5).toISOString().slice(0,10),source:'https://www.openstreetmap.org/copyright',shops:[]}
for(const e of raw.elements){
 const point=[e.lat??e.center.lat,e.lon??e.center.lon].map(x=>+x.toFixed(5)),t=e.tags
 const ja=plain([t.name,t.branch].filter(Boolean).join(' '))
 if(!ja||!places.some(p=>km(p,point)<=1))continue
 out.shops.push([...point,e.type+'/'+e.id,[ja,plain(t['name:ko'])||ja,plain(t['name:en'])||ja],t.shop||'pharmacy'])
}
out.shops.sort((a,b)=>a[2]<b[2]?-1:1)
fs.writeFileSync('research/shops.json',JSON.stringify(out).replace(/\],\[/g,'],\n[')+'\n')
console.log(out.at,'shops',out.shops.length)
