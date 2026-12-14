import fs from 'node:fs'
import vm from 'node:vm'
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
const validHours=v=>typeof v==='string'&&/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/.test(v)&&v.slice(0,5)<v.slice(6)
export function compile(pub,field=[],food=[],reviews={}){
 const places=JSON.parse(base),added=[],records=[],rejected=[],history={},seen=new Set()
 for(const [id,p] of Object.entries(places))for(const [key,f] of Object.entries(p.facilities)){
  history[id+'.'+key]=[{id,key,...f,source:f.u||p.urls[0],kind:'legacy'}]
 }
 for(const [local,rows] of [[false,pub],[true,field]]){
  if(!Array.isArray(rows)){rejected.push('format');continue}
  for(const [i,r] of rows.entries()){
   const fail=()=>rejected.push((local?'field':'public')+'#'+(i+1))
   if(!r||typeof r!=='object'){fail();continue}
   const {id,key,s,kind,source,at,survey,note,value,names,point,address,geo,type}=r
   const allowed='id key kind source at survey approved s note value names point address geo type to title photo'.split(' ')
   if(Object.keys(r).some(k=>!allowed.includes(k))||typeof id!=='string'||!/^[a-z][a-z0-9_-]{1,35}$/.test(id)||id in Object.prototype||!date(at)||
      !(local?r.approved===true&&date(survey)&&survey<=at&&['observation','interview'].includes(kind)&&typeof source==='string'&&/^[A-Z0-9-]{3,32}$/.test(source):['official','public','estimate'].includes(kind)&&url(source))){fail();continue}
   if(typeof key!=='string'||(r.to!==undefined&&typeof r.to!=='string')){fail();continue}
   const route=key==='route'&&s==='yes'
   const extra=typeof key==='string'&&/^x_[a-z0-9_]{1,32}$/.test(key)
   const path=id+'.'+key+(route?':'+r.to:'')
   const token=[path,kind,source,at,survey].join('/')
   if(seen.has(token)){fail();continue}
   if(key==='place'){
    if(kind==='estimate'||places[id]||!['hotel','spot','transport','restaurant','park','medical'].includes(type)||!Array.isArray(names)||names.length!==3||!names.every(clean)||!clean(address)||!url(geo)||!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite)||point[0]<33.428||point[0]>33.738||point[1]<130.12||point[1]>130.576||Object.values(places).some(p=>p.names[0]===names[0])){fail();continue}
    added.push(places[id]={id,names,point,address,geo,type,at,source,kind,survey,urls:local?[]:[source],facilities:{},closures:{},tags:''})
   }else{
    if(!Object.hasOwn(places,id)||(!fields.includes(key)&&!extra)||
       (extra&&!multi(r.title))||(r.photo!==undefined&&(!local||typeof r.photo!=='string'||!/^PH-[0-9A-Z-]{1,25}$/.test(r.photo)))||!['yes','no','cond','unknown','na'].includes(s)||!multi(note)||
       (key==='age'&&s==='cond'&&value!==undefined?value!=='preschool':
        key==='closed'&&s==='yes'&&value!==undefined?!(calendar(value)||typeof value==='string'&&/^weekly:[0-6](,[0-6])*$/.test(value)):
        key==='hours'&&s==='yes'?!validHours(value):route?!(kind==='observation'&&typeof r.to==='string'&&Object.hasOwn(places,r.to)&&r.to!==id&&Number.isInteger(value)&&value>0&&value<=240):value!==undefined)||
       (kind==='estimate'&&s!=='unknown')){fail();continue}
    const f={id,key,s,kind,source,at,survey,note,value,title:extra?r.title:undefined,to:route?r.to:undefined,photo:r.photo}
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
  const conflict=facts.some(x=>x.s!==f.s||x.value!==f.value||x.note!==f.note)
  const decision=reviews[path]
  if(conflict&&decision&&Number.isInteger(decision.index)&&date(decision.at)&&clean(decision.reason)&&decision.digest===digest(list)&&facts[decision.index]){
   effective[path]=facts[decision.index];resolved.push(path);continue
  }
  if(conflict)conflicts.push(path)
  if(list.length>1||f.kind!=='legacy')effective[path]=conflict?{s:'unknown',conflict:true}:f
 }
 return {added,records,history,effective,conflicts,rejected,resolved,restaurants}
}
export function loadField(path){
 if(!fs.existsSync(path))return []
 try{return JSON.parse(read(path))}catch{return null}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const out=compile(JSON.parse(read('research/public.json')),loadField('research/field.json'),JSON.parse(read('research/food.json')),JSON.parse(read('research/reviews.json')))
 console.log({places:out.added.length,facts:out.records.length,conflicts:out.conflicts,rejected:out.rejected})
 fs.writeFileSync('evidence.js','// Generated by node research/build.mjs\nconst evidence='+JSON.stringify(out)+';\n'+read('research/apply.txt'))
 for(const path of out.conflicts)console.log(path,digest(out.history[path]))
 if(out.rejected.length)process.exitCode=1
 else{
  // Ensure even a data-only release triggers the existing update prompt.
  const sw=read('sw.js').replace(/^const version='[^']+';/,"const version='tabion-fukuoka-12';")
  const files=fs.readdirSync('.').filter(x=>/\.(html|css|js|webmanifest|png|webp|woff2)$/.test(x)&&x!=='sw.js').sort()
  const hash=createHash('sha256').update(sw)
  for(const name of files)hash.update(name).update(fs.readFileSync(name))
  fs.writeFileSync('sw.js',sw.replace('tabion-fukuoka-12', 'tabion-fukuoka-12-'+hash.digest('hex').slice(0,12)))
 }
}
