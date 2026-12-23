import fs from 'node:fs'
import vm from 'node:vm'
import {join} from 'node:path'
// Load the shipped scripts up to first paint without touching a user's storage.
export function engine(root='.',data){
 const noop=()=>{},document={querySelector:s=>s==='dialog'?{addEventListener:noop}:null,addEventListener:noop}
 const c=vm.createContext({matchMedia:()=>({matches:false,addEventListener:noop}),document,window:document,console,URLSearchParams,location:{search:'?lang=ko',protocol:'file:',hash:''},navigator:{language:'ko'}})
 for(const f of ['data.js','evidence.js','family.js','availability.js','app.js']){
  if(!fs.existsSync(join(root,f))&&f==='availability.js')continue
  const src=f==='evidence.js'&&data?data:fs.readFileSync(join(root,f),'utf8')
  vm.runInContext(src.split("\ndocument.addEventListener('DOMContentLoaded'")[0],c,{filename:f})
 }
 return expr=>vm.runInContext(expr,c)
}
export function matrix(run){
 return run(`(()=>{
 const cases=[]
 for(let i=0;i<30;i++)for(let age=0;age<4;age++)for(const rain of [false,true]){
  const date=addDays('2026-12-16',i)
  withPlan({...defaults,date,age,rain},()=>{
   const x=recommend()
   const route=stops=>{
    const d=schedule(stops)
    return {end:d.end,travel:d.rows.reduce((s,r)=>s+(r.leg?.min||0),d.home?.min||0),issues:constraints(d),rows:d.rows.map(r=>({id:r.p.id,arrival:r.arrive,leave:r.leave,hours:windowOf(r.p,r.date),closed:closed(r.p,r.date)}))}
   }
   cases.push({date,age,rain,...route(x.stops),options:x.options.slice(1).map(o=>route(o.stops))})
  })
 }
 return cases
})()`)
}
