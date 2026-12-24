// Public playgrounds, seats and toilets near listed places, from OpenStreetMap (ODbL).
// Refresh: node research/nearby.mjs && node research/build.mjs
// Playgrounds and seats inside schools, nurseries and other closed grounds, or tagged private, are left out.
import fs from 'node:fs'
import {engine} from '../tests/engine.mjs'
const shut='["access"!~"^(private|no|customers|permit)$"]',grounds='"^(kindergarten|school|childcare|social_facility|college|university)$"'
const query=`[out:json][timeout:120][bbox:33.48,130.22,33.70,130.48];
(way["leisure"~"^(park|garden)$"];relation["leisure"~"^(park|garden)$"];);map_to_area->.parks;
(way["amenity"~${grounds}];relation["amenity"~${grounds}];);map_to_area->.closed;
nwr["leisure"="playground"]${shut}->.all;
(nwr.all(area.parks);nwr.all["access"~"^(yes|permissive|public)$"];nwr.all["name"~"公園|広場"];)->.open;
nwr.all(area.closed)->.x;
(.open; - .x;);
out center tags;
(node["amenity"="bench"]${shut};nwr["amenity"="shelter"]["shelter_type"~"^(picnic_shelter|gazebo|weather_shelter|pavilion|sun_shelter)$"]${shut};)->.seats;
nwr.seats(area.closed)->.y;
(.seats; - .y;);
out center tags;
nwr["amenity"="toilets"]${shut}->.wc;
nwr.wc(area.closed)->.z;
(.wc; - .z;);
out center tags;`
const res=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:query}),headers:{'User-Agent':'park-amenity-lookup/1.0',Accept:'application/json'}})
if(!res.ok)throw Error('Overpass '+res.status)
const raw=await res.json()
if(raw.remark||raw.elements.length<100)throw Error('Incomplete answer: '+(raw.remark||raw.elements.length))
const run=engine()
const places=JSON.parse(run('JSON.stringify([...Object.values(db),...lodgings].map(p=>p.point))'))
const km=(a,b)=>Math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*92.6)
const plain=s=>typeof s==='string'&&s.trim()&&s.length<=60&&!/[<>&"\x00-\x1f]/.test(s)?s.trim():''
const out={at:new Date(Date.now()+9*36e5).toISOString().slice(0,10),source:'https://www.openstreetmap.org/copyright',play:[],seats:[],toilets:[]}
for(const e of raw.elements){
 const point=[e.lat??e.center.lat,e.lon??e.center.lon].map(x=>+x.toFixed(5)),t=e.tags,osm=e.type+'/'+e.id
 if(!places.some(p=>km(p,point)<=1))continue
 if(t.leisure==='playground'){
  const ja=plain(t.name)
  out.play.push(ja?[...point,osm,[ja,plain(t['name:ko'])||ja,plain(t['name:en'])||ja]]:[...point,osm])
 }else out[t.amenity==='toilets'?'toilets':'seats'].push([...point,osm])
}
for(const k of ['play','seats','toilets'])out[k].sort((a,b)=>a[2]<b[2]?-1:1)
fs.writeFileSync('research/nearby.json',JSON.stringify(out).replace(/\],\[/g,'],\n[')+'\n')
console.log(out.at,'playgrounds',out.play.length,'seats',out.seats.length,'toilets',out.toilets.length)
