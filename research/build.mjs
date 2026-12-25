import fs from 'node:fs'
import vm from 'node:vm'
import {check} from './assets.mjs'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
export const digest=list=>createHash('sha256').update(JSON.stringify(list)).digest('hex')
const read=p=>fs.readFileSync(p,'utf8')
const base=vm.runInNewContext(read('data.js')+';JSON.stringify(db)')
const clean=s=>typeof s==='string'&&s.trim()&&s.length<=480&&!/[<>&"\x00-\x1f]/.test(s)
const calendar=s=>typeof s==='string'&&/^20\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s)
const date=s=>calendar(s)&&s<=new Date(Date.now()+9*3600000).toISOString().slice(0,10)
const url=s=>clean(s)&&/^https:\/\/[\w.-]+\.[a-z]+\/[\w./?=#%_-]*$/i.test(s)
const multi=s=>clean(s)&&s.split('|').length===3&&s.split('|').every(clean)
const fields='n s f r d crib bath rail toilet lift steps stairs stroller heat chair family booking fees hours crowd age meal water indoor rain route guide closed care amenities extension'.split(' ')
const accesses=['private','shared','women_only','ask_staff','unknown']
const validAccess=(key,v)=>v===undefined||key==='n'&&accesses.includes(v)
const validHours=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(v)&&v.slice(0,5)<v.slice(6)
export function compile(pub,field=[],food=[],reviews={}){
 const places=JSON.parse(base),addresses={},added=[],records=[],rejected=[],history={},seen=new Set()
 for(const [id,p] of Object.entries(places))for(const [key,f] of Object.entries(p.facilities)){
  if(!validAccess(key,f.access))rejected.push('data:'+id+'.'+key)
  history[id+'.'+key]=[{id,key,...f,source:f.u||p.urls[0],kind:'legacy'}]
 }
 for(const [local,rows] of [[false,pub],[true,field]]){
  if(!Array.isArray(rows)){rejected.push('format');continue}
  for(const [i,r] of rows.entries()){
   const fail=()=>rejected.push((local?'field':'public')+'#'+(i+1))
   if(!r||typeof r!=='object'){fail();continue}
   const {id,key,s,kind,source,at,survey,note,value,names,point,address,geo,type}=r
   const allowed='id key kind source at survey approved s note value names point address geo type to title photo access'.split(' ')
   if(Object.keys(r).some(k=>!allowed.includes(k))||typeof id!=='string'||!/^[a-z][a-z0-9_-]{1,35}$/.test(id)||id in Object.prototype||!date(at)||
      !(local?r.approved===true&&date(survey)&&survey<=at&&['observation','interview'].includes(kind)&&typeof source==='string'&&/^[A-Z0-9-]{3,32}$/.test(source):['official','public','estimate'].includes(kind)&&url(source))){fail();continue}
   if(typeof key!=='string'||(r.to!==undefined&&typeof r.to!=='string')){fail();continue}
   const route=key==='route'&&s==='yes'
   const extra=typeof key==='string'&&/^x_[a-z0-9_]{1,32}$/.test(key)
   const path=id+'.'+key+(route?':'+r.to:'')
   const token=[path,kind,source,at,survey].join('/')
   if(seen.has(token)){fail();continue}
   if(key==='address'){
    // Where to take a taxi, for a place the data already has.
    if(!Object.hasOwn(places,id)||places[id].address||addresses[id]||!clean(value)||!['official','public'].includes(kind)||s!==undefined){fail();continue}
    addresses[id]={address:value,kind,source,at}
   }else if(key==='place'){
    if(kind==='estimate'||places[id]||!['hotel','spot','transport','restaurant','park','medical'].includes(type)||!Array.isArray(names)||names.length!==3||!names.every(clean)||!clean(address)||!url(geo)||!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||point[0]<33.428||point[0]>33.738||point[1]<130.12||point[1]>130.576||Object.values(places).some(p=>p.names[0]===names[0])){fail();continue}
    added.push(places[id]={id,names,point,address,geo,type,at,source,kind,survey,urls:local?[]:[source],facilities:{},closures:{},tags:''})
   }else{
    if(!Object.hasOwn(places,id)||(!fields.includes(key)&&!extra)||
       (extra&&!multi(r.title))||(r.photo!==undefined&&(!local||typeof r.photo!=='string'||!/^PH-[0-9A-Z-]{1,25}$/.test(r.photo)))||!['yes','no','cond','unknown','na'].includes(s)||!multi(note)||!validAccess(key,r.access)||
       (key==='age'&&s==='cond'&&value!==undefined?value!=='preschool':
        key==='closed'&&s==='yes'&&value!==undefined?!(calendar(value)||typeof value==='string'&&/^weekly:[0-6](,[0-6])*$/.test(value)):
        key==='hours'&&s==='yes'?!validHours(value):route?!(kind==='observation'&&typeof r.to==='string'&&Object.hasOwn(places,r.to)&&r.to!==id&&Number.isInteger(value)&&value>0&&value<=240):value!==undefined)||
       (kind==='estimate'&&s!=='unknown')){fail();continue}
    const f={id,key,s,kind,source,at,survey,note,value,title:extra?r.title:undefined,to:route?r.to:undefined,photo:r.photo,access:r.access}
    records.push(f)
    ;(history[path]??=[]).push(f)
   }
   seen.add(token)
  }
 }
 const conflicts=[],effective={},resolved=[],restaurants=[]
 for(const [i,f] of food.entries()){
  if(!f||typeof f.id!=='string'||!/^[a-z][a-z0-9-]+$/.test(f.id)||!Object.hasOwn(places,f.parent)||!Array.isArray(f.names)||f.names.length!==3||!f.names.every(clean)||!multi(f.note)||!date(f.at)||!url(f.source)||!(f.floor===''||clean(f.floor))||restaurants.some(x=>x.id===f.id)){
   rejected.push('food#'+(i+1));continue
  }
  restaurants.push(f)
 }
 for(const [path,list] of Object.entries(history)){
  const facts=list.filter(f=>f.s!=='unknown')
  const f=facts[0]||list[0]
  const conflict=facts.some(x=>x.s!==f.s||x.value!==f.value||x.note!==f.note||x.access!==f.access)
  const decision=reviews[path]
  if(conflict&&decision&&Number.isInteger(decision.index)&&date(decision.at)&&clean(decision.reason)&&decision.digest===digest(list)&&facts[decision.index]){
   effective[path]=facts[decision.index];resolved.push(path);continue
  }
  if(conflict)conflicts.push(path)
  if(list.length>1||f.kind!=='legacy')effective[path]=conflict?{s:'unknown',conflict:true}:f
 }
 return {added,addresses,records,history,effective,conflicts,rejected,resolved,restaurants}
}
export function loadField(path){
 if(!fs.existsSync(path))return []
 try{return JSON.parse(read(path))}catch{return null}
}
export function validateCalendar(c,out){
 const ids=new Set([...Object.keys(JSON.parse(base)),...out.added.map(x=>x.id)])
 const check=(ok,why)=>{if(!ok)throw Error('calendar: '+why)}
 const official=r=>date(r.at)&&url(r.source)
 const span=r=>calendar(r.from)&&calendar(r.to)&&r.from<=r.to
 const h=c.holidays
 check(official(h)&&span(h)&&h.dates.every(d=>calendar(d)&&d>=h.from&&d<=h.to)&&new Set(h.dates).size===h.dates.length,'holidays')
 for(const [id,r] of Object.entries(c.policies)){
  check(ids.has(id)&&official(r)&&Object.keys(r).every(k=>'source at food loan winter holiday last through shift'.split(' ').includes(k)),id)
  for(const k of ['food','loan','winter','holiday'])if(k in r)check(validHours(r[k]),id)
  if('last'in r)check(Number.isInteger(r.last)&&r.last>=0&&r.last<720,id)
  if('through'in r)check(calendar(r.through),id)
  if('shift'in r)check(['tomorrow','weekday'].includes(r.shift),id)
 }
 // Urgent care hours may run past midnight.
 const k=c.clinics,times=v=>/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(v)
 const numbers=r=>official(r)&&r.phones.every(n=>/^#?[\d-]+$/.test(n))
 check(numbers(k)&&(!k.child||numbers(k.child)&&k.child.hours.split('|').length===4&&(y=>!y||official(y)&&calendar(y.to)&&y.hours.split('|').length===4)(k.child.yearend)),'clinics')
 for(const [id,r] of Object.entries(k.places))check(ids.has(id)&&Object.entries(r).every(([key,v])=>['pediatric','dental'].includes(key)?v===true:key==='adult'?Object.values(v).every(times):['weekday','sat','obon','holiday','newyear'].includes(key)&&times(v)),id)
 check(Array.isArray(c.exceptions),'exceptions')
 const seen=[]
 for(const r of c.exceptions){
  check(Object.keys(r).every(k=>'id status scope from to windows source at'.split(' ').includes(k))&&ids.has(r.id)&&span(r)&&official(r)&&['closed','open','hours','partial'].includes(r.status)&&['visit','gallery','amu','food','loan','kuten'].includes(r.scope??'visit'),r.id)
  if(r.status==='hours')check(Array.isArray(r.windows)&&r.windows.length&&r.windows.every((v,i)=>validHours(v)&&(!i||r.windows[i-1].slice(6)<=v.slice(0,5))),r.id)
  else check(!('windows'in r),r.id)
  check(!seen.some(a=>a.id===r.id&&(a.scope??'visit')===(r.scope??'visit')&&a.from<=r.to&&r.from<=a.to),'overlap '+r.id)
  seen.push(r)
 }
 return c
}
// Playgrounds, seats and toilets from research/nearby.mjs: [lat, lon, OSM id, optional names].
export function validateNearby(n){
 const ids=new Set()
 if(!date(n.at)||!url(n.source))throw Error('nearby: source')
 for(const k of ['play','seats','toilets'])for(const [lat,lon,osm,names,...rest] of n[k]){
  if(!(lat>33.428&&lat<33.738&&lon>130.12&&lon<130.576)||!/^(node|way|relation)\/\d+$/.test(osm)||ids.has(osm)||rest.length||names!==undefined&&!(k==='play'&&names.length===3&&names.every(clean)))throw Error('nearby: '+osm)
  ids.add(osm)
 }
 return n
}
// Shops from research/shops.mjs, and the ones confirmed by hand on an official store page.
export function validateShops(osm,checked){
 const inCity=([lat,lon])=>lat>33.428&&lat<33.738&&lon>130.12&&lon<130.576
 const names=n=>Array.isArray(n)&&n.length===3&&n.every(clean)
 if(!date(osm.at)||!url(osm.source))throw Error('shops: source')
 for(const [lat,lon,id,n,kind,...rest] of osm.shops)if(!inCity([lat,lon])||!/^(node|way|relation)\/\d+$/.test(id)||!names(n)||!clean(kind)||rest.length)throw Error('shops: '+id)
 for(const s of checked)if(!/^[a-z][a-z0-9-]+$/.test(s.id)||!names(s.names)||!inCity(s.point)||!validHours(s.weekday)||!validHours(s.weekend)||!s.closed.every(calendar)||!url(s.source)||!date(s.at))throw Error('shops: '+s.id)
 const near=(a,b)=>Math.hypot((a[0]-b[0])*111.2,(a[1]-b[1])*92.6)<.06
 return {at:osm.at,source:osm.source,checked,other:osm.shops.filter(([lat,lon])=>!checked.some(s=>near(s.point,[lat,lon])))}
}
// How well each place suits a child, by age group. Only this table sets it: a stay, partner or advertiser field is refused.
// Nothing ships until the owner approves the table by dating it, and until then every place counts as 1.
export function validateFit(t,out){
 const ids=[...Object.keys(JSON.parse(base)),...out.added.filter(p=>!['hotel','transport','medical'].includes(p.type)).map(p=>p.id)]
 const bad=why=>{throw Error('fit: '+why)}
 if(Object.keys(t).join()!=='approved,places'||t.approved!==null&&!date(t.approved))bad('approved')
 if(ids.some(id=>!Object.hasOwn(t.places,id))||Object.keys(t.places).some(id=>!ids.includes(id)))bad('places')
 for(const [id,r] of Object.entries(t.places))if(Object.keys(r).sort().join()!=='basis,fit,reason,source'||!Array.isArray(r.fit)||r.fit.length!==4||!r.fit.every(v=>[0,1,2].includes(v))||!['official','research','assumption'].includes(r.basis)||!clean(r.reason)||!url(r.source))bad(id)
 return t.approved?Object.fromEntries(Object.entries(t.places).map(([id,r])=>[id,r.fit])):{}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const rights=check().errors
 if(rights.length)throw Error('Asset rights\n'+rights.join('\n'))
 const json=f=>JSON.parse(read('research/'+f+'.json'))
 const reviews=json('reviews'),out=compile(json('public'),loadField('research/field.json'),json('food'),reviews)
 console.log({places:out.added.length,facts:out.records.length,conflicts:out.conflicts,rejected:out.rejected})
 for(const path of out.conflicts)console.log(path,digest(out.history[path]))
 if(out.rejected.length||Object.keys(reviews).some(k=>!out.resolved.includes(k)))throw Error('Invalid input or stale review')
 out.calendar=validateCalendar(json('calendar'),out)
 out.nearby=validateNearby(json('nearby'))
 out.fit=validateFit(json('fit'),out)
 out.shops=validateShops(json('shops'),json('shops-checked'))
 const {off,radius,zones,stays}=json('zones')
 if(!off.every(z=>Object.hasOwn(zones,z)))throw Error('zones: off')
 if(!Object.entries(stays).every(([z,n])=>Object.hasOwn(zones,z)&&n.split('|').length===4))throw Error('zones: stays')
 out.zones={off,radius,zones,stays}
 const data='// Generated by node research/build.mjs\nconst evidence='+JSON.stringify(out)+';\n'+read('research/apply.txt')
 new vm.Script(data)
 const original=read('sw.js'),sw=original.replace(/^const version='[^']+';/,"const version='tabion-fukuoka-20';")
 if(!sw.startsWith("const version='tabion-fukuoka-20';"))throw Error('Missing cache version')
 const files=vm.runInNewContext(sw.split('const fresh=')[0]+';[...core,...extras]').filter(x=>x!=='./').sort()
 const hash=createHash('sha256').update(sw)
 for(const file of files)hash.update(file).update(file==='evidence.js'?data:fs.readFileSync(file))
 const worker=sw.replace('tabion-fukuoka-20','tabion-fukuoka-20-'+hash.digest('hex').slice(0,12))
 new vm.Script(worker)
 const jobs=[['evidence.js',data],['sw.js',worker]].map(([name,body])=>({name,body,old:fs.existsSync(name)?read(name):null,tmp:name+'.'+process.pid+'.tmp'}))
 const written=[]
 try{
  for(const j of jobs)fs.writeFileSync(j.tmp,j.body)
  for(const j of jobs){fs.renameSync(j.tmp,j.name);written.push(j)}
 }catch(error){
  for(const j of written)if(j.old===null)fs.unlinkSync(j.name);else fs.writeFileSync(j.name,j.old)
  throw error
 }finally{for(const j of jobs)fs.rmSync(j.tmp,{force:true})}
}
