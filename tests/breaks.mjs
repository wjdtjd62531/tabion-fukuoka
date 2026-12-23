// Stroller naps, meal time and playground time inside the day.
import assert from 'node:assert/strict'
import {engine,parallel} from './engine.mjs'
const run=engine(),start=performance.now()
// With a stroller the way back counts as nap time; the day still needs a nap row or the morning label.
const strollersFor=dates=>`(()=>{
 const out=[]
 for(const date of ${JSON.stringify(dates)})for(const age of [0,1,2,3])for(const base of ['','okura','hilton','oriental','miyako','luigans'])for(const rain of [false,true])
  withPlan({...defaults,base,age,rain,date,buggy:true},()=>{
   const x=recommend(),d=schedule(x.stops),e=d.events.find(e=>e.type==='nap')
   out.push({age,base,rain,date,any:!!x.stops.length,row:!!d.rest,half:d.half,nap:d.nap,ok:!e||e.ok,mode:e?.mode,first:d.rows[0]?.arrive<780,through:d.end>=870})
  })
 return out
})()`
// Meal and play breaks never change the places and never make the day worse.
const breaksFor=ages=>`(()=>{
 const out=[]
 for(let i=0;i<14;i++)for(const age of ${JSON.stringify(ages)})for(const base of ['','okura','hilton','solariahotel'])for(const rain of [false,true])for(const until of ['','15:00']){
  const p={...defaults,base,age,rain,until,date:addDays('2027-01-14',i),napMin:age<2?90:0,buggy:age<2}
  const off=withPlan(p,()=>{const s=recommend().stops;return {ids:s.map(x=>x.id).join(),day:schedule(s),issues:constraints(schedule(s)).length}})
  withPlan({...p,play:true},()=>{
   const s=recommend().stops,day=schedule(s),extra=day.events.filter(isBreak),bad=d=>d.events.filter(e=>!e.ok).length
   out.push({p,same:s.map(x=>x.id).join()===off.ids,worse:day.nap!==off.day.nap||day.rest?.at!==off.day.rest?.at||bad(day)>bad(off.day)||constraints(day).length>off.issues,
    meal:extra.filter(e=>e.type==='feed').length,play:extra.filter(e=>e.type==='play').length,
    wet:rain&&extra.some(e=>e.type==='play'),dark:extra.some(e=>e.type==='play'&&e.end>1020),
    during:extra.some(e=>e.during),
    overlap:extra.some(e=>e.type==='play'&&!e.during&&day.rows.some(r=>e.at<r.leave&&e.end>r.arrive)||day.rest&&e.at<day.rest.end&&e.end>day.rest.at)})
  })
 }
 return out
})()`
const [s1,s2,...b4]=await parallel([['2027-01-14','2027-01-20'],['2027-03-11','2027-03-13']].map(strollersFor).concat([0,1,2,3].map(a=>breaksFor([a]))))
const strollers=[...s1,...s2],breaks=b4.flat()
assert.equal(strollers.length,192)
assert.equal(breaks.length,896)
for(const r of strollers){
 assert.ok(r.any&&(r.row||r.half||r.mode==='stroller'&&r.ok),JSON.stringify(r))
 if(r.rain||r.date<'2027-03')assert.ok(r.mode!=='stroller'||r.row||r.half,JSON.stringify(r))
}
// No stay, stroller, dry March: a stroller nap comes before cutting the day short.
for(const r of strollers.filter(r=>!r.base&&!r.rain&&r.date>'2027-03'))assert.ok(r.ok&&r.mode==='stroller'&&r.first&&r.through,JSON.stringify(r))
for(const b of breaks)assert.ok(b.same&&!b.worse&&!b.wet&&!b.dark&&!b.overlap&&b.meal<2&&b.play<2&&(b.p.age||!b.play),JSON.stringify(b))
const dryDays=breaks.filter(b=>!b.p.rain)
assert.ok(dryDays.some(b=>b.play)&&breaks.some(b=>b.meal))
assert.ok(run("playgrounds.length>20&&seats.length>100&&!playgrounds.some(q=>Object.hasOwn(db,q.id))"))
console.log({strollers:strollers.length,breaks:breaks.length,dry:dryDays.length,play:dryDays.filter(b=>b.play).length,meal:breaks.filter(b=>b.meal).length,elapsedMS:Math.round(performance.now()-start)})
