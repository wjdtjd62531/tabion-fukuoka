import assert from 'node:assert/strict'
import {engine,matrix} from './engine.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const run=engine()
const start=performance.now(),cases=matrix(run)
assert.equal(cases.length,240)
// Exact output of all 240 cases. Update only when a change to recommendations or their data is intended.
assert.equal(createHash('sha256').update(JSON.stringify(cases)).digest('hex'),'6c34e7c21d5e76136f0033ae901cc777c695bd619a2fe9f100a3cc873db3b912')
const visits=cases.flatMap(c=>c.rows)
const alts=cases.flatMap(c=>c.options)
for(const c of cases){
 assert.ok(c.rows.length,c.date)
 for(const r of [c,...c.options]){
  assert.equal(r.issues.length,0)
  for(const v of r.rows){
   const {id,arrival:a,leave:b}=v,d=c.date
   assert.ok(!v.closed&&(!v.hours||a>=v.hours[0]&&b<=v.hours[1]))
   if(['hakata','canal','lalaport','mitsukoshi','marine','markis','praliva','bayside','aeonk','itoaeon'].includes(id))assert.ok(a>=600)
   if(id==='anpan')assert.ok(!['2026-12-31','2027-01-01'].includes(d)&&a>=(['2026-12-29','2026-12-30'].includes(d)?570:600)&&a<=960&&b<=1020)
   if(['hakata','mitsukoshi'].includes(id))assert.notEqual(d,'2027-01-01')
   if(id==='aikuru')assert.ok(d<'2026-12-28'||d>'2027-01-04')
   if(['art','museum','zoo'].includes(id))assert.notEqual(d,'2027-01-12')
   if(id==='science')assert.ok(d<'2026-12-28'||d>'2027-01-01')
  }
 }
}
for(const [id,d,a,b,status] of [
 ['hakata','2026-12-31',1020,1080,'scheduled'],['hakata','2026-12-31',1020,1081,'late'],
 ['hakata','2027-01-01',630,690,'partial'],['canal','2027-01-01',600,660,'scheduled'],
 ['canal','2026-12-31',1130,1141,'late'],['lalaport','2027-01-01',1130,1141,'late'],
 ['anpan','2026-12-29',570,620,'scheduled'],['anpan','2026-12-28',570,630,'early'],
 ['anpan','2027-02-17',620,680,'closed'],['anpan','2027-01-02',960,980,'scheduled'],
 ['anpan','2027-01-02',961,990,'last'],['marine','2027-01-18',600,720,'closed'],
 ['science','2027-01-05',1090,1160,'scheduled'],['aikuru','2027-01-04',720,740,'closed'],
 ['art','2027-01-11',570,640,'scheduled'],['art','2027-01-12',570,640,'closed'],
 ['museum','2027-01-12',600,660,'closed'],['zoo','2027-01-11',600,660,'scheduled'],
 ['tower','2027-01-01',1291,1300,'last'],['umi','2027-04-01',600,700,'stale']
])assert.equal(run(`resolveAvailability(db.${id},'${d}',${a},${b}).status`),status,id+' '+d)
assert.ok(run("!closed(db.hakata,'2028-01-01') && db.zoo.facilities.r.s==='yes' && level(db.canal,'s')===0"))
assert.ok(run("lodgings.every(h=>withPlan({...defaults,base:h.id},()=>homePoint()===h&&baseOf()===h))"))
assert.ok(run("withPlan({...defaults,base:'pin:33.58980,130.42060'},()=>homePoint().type==='pin')"))
assert.ok(run("withPlan({...defaults,date:'2026-12-31',start:'23:55',manual:['ohori','hakata']},()=>{const d=schedule(recommend().stops);return d.rows[1].date==='2027-01-01'&&constraints(d).length})"))
for(let age=0;age<4;age++)assert.ok(run(`withPlan({...defaults,age:${age},date:'2027-01-01',area:1,rain:true},()=>!recommend().stops.length&&nextChoices().includes('data-laterstart="10:00"')&&plan.start==='09:30')`))
const more=run(`(()=>{
 let n=0,empty=0
 for(const date of ['2026-12-16','2027-01-18','2027-02-17','2027-02-28','2027-03-31','2027-04-01'])for(const h of lodgings)for(const rain of [true,false])for(const age of [0,1,2,3]){
  withPlan({...defaults,date,base:h.id,age,sibling:age===3?0:-1,rain,mustN:age===0,mustR:age===2,buggy:true,walkOnly:age===1,until:'16:30',short:age===0,pause:true},()=>{
   const x=recommend()
   if(!x.stops.length){
    empty++
    if(!/data-(laterstart|nextdate|widearea)/.test(nextChoices()))throw Error(JSON.stringify(plan))
   }
   for(const r of x.options)if(constraints(schedule(r.stops)).length||r.stops.some(p=>rain&&!rainReady(p)))throw Error(JSON.stringify(plan))
   n++
  })
 }
 return {n,empty}
})()`)
console.log({base:cases.length,alternatives:alts.length,visits:visits.length,timed:visits.filter(v=>v.hours).length,extended:more,elapsedMS:Math.round(performance.now()-start)})
if(process.env.MATRIX_FILE)fs.writeFileSync(process.env.MATRIX_FILE,JSON.stringify(cases))
