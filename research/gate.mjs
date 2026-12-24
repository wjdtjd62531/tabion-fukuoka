// Coverage gate per zone and trip gate over whole trips. Minimums and zones: research/zones.json.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {engine,parallel} from '../tests/engine.mjs'
const cfg=JSON.parse(fs.readFileSync('research/zones.json','utf8'))
const coverage=JSON.parse(engine()(`(()=>{const c=${JSON.stringify(cfg)},out={}
 for(const [zone,point] of Object.entries(c.zones)){
  const near=p=>distance(p,{point})<=c.radius
  const places=Object.values(db).filter(p=>!['hotel','transport','medical'].includes(p.type)&&near(p))
  const meals=evidence.restaurants.filter(f=>db[f.parent]&&near(db[f.parent]))
  out[zone]={
   indoor:places.filter(p=>p.id!=='noko'&&indoor.has(p.id)&&(p.extra?.hours?.s==='yes'||evidence.calendar.policies[p.id])).length,
   nursing:places.filter(p=>level(p,'n')>0).length,changing:places.filter(p=>level(p,'d')>0).length,
   meals:meals.length,buildings:new Set(meals.map(f=>f.parent)).size,
   shops:evidence.shops.checked.filter(near).length,water:places.filter(p=>['yes','cond'].includes(p.extra?.water?.s)).length}
 }
 return JSON.stringify(out)})()`))
const failed=[]
const table={}
for(const [zone,row] of Object.entries(coverage)){
 const miss=Object.entries(cfg.min).filter(([k,v])=>row[k]<v).map(([k])=>k)
 if(miss.length)failed.push(zone)
 table[zone]={...row,result:miss.length?'miss: '+miss.join(' '):'pass',plans:cfg.off.includes(zone)?'off':'on'}
}
console.table(table)

// Every stay x 4 ages x sunny/rain x 3 days x 4 start months. A trip keeps earlier days, so repeats count.
const trips=month=>`(()=>{persist=goToTrip=()=>{};const o={days:0,empty:0,repeats:0,unflagged:0,hours:0,rows:{}}
 const zone=p=>Object.entries(${JSON.stringify(cfg.zones)}).filter(([,c])=>distance(p,{point:c})<=${cfg.radius}).map(([z])=>z)[0]||'other'
 const none=tr('近くの食事場所は未確認|가까운 식당 미확인|No nearby place to eat confirmed|附近用餐地点未确认')
 for(const h of lodgings)for(const age of [0,1,2,3])for(const rain of [false,true]){
  days={};progress={}
  for(let i=0;i<3;i++){const day={...defaults,base:h.id,age,rain,date:addDays('2027-${month}-14',i),napMin:age<2?90:0};withPlan(day,()=>{const s=recommend().stops.map(p=>p.id);if(s.length)day.kept=s});days[day.date]=snapshot(day)}
  const used=new Set()
  for(const date of Object.keys(days).sort())withPlan(restore(days[date]),()=>{
   const r=recommend(),d=schedule(r.stops),again=r.stops.filter(p=>used.has(p.id))
   o.days++;if(!r.stops.length)o.empty++;r.stops.forEach(p=>used.add(p.id))
   o.repeats+=again.length;if(again.length&&!r.repeated.length)o.unflagged++
   o.hours+=d.rows.filter(outside).length
   for(const e of d.events)if(e.type==='feed'){
    const z=e.place?zone(e.place):'other',x=o.rows[z]??={n:0,unknown:0}
    x.n++;if(e.end?mealNear(e.place)===none:!e.ok)x.unknown++
   }
  })
 }
 return JSON.stringify(o)})()`
const began=performance.now()
const results=(await parallel(['01','04','08','10'].map(trips))).map(JSON.parse)
const total={days:0,empty:0,repeats:0,unflagged:0,hours:0},rows={}
for(const r of results){
 for(const k in total)total[k]+=r[k]
 for(const [z,x] of Object.entries(r.rows)){rows[z]??={n:0,unknown:0};rows[z].n+=x.n;rows[z].unknown+=x.unknown}
}
console.table(Object.fromEntries(Object.entries(rows).map(([z,x])=>[z,{'meal/feed rows':x.n,'미확인':x.unknown,share:Math.round(x.unknown/x.n*100)+'%'}])))
console.log(total,'failed zones:',failed.join(' ')||'none','elapsedMS',Math.round(performance.now()-began))
// An empty day is allowed: the app states its conditions on that screen. The count is printed above.
assert.equal(total.unflagged,0,'repeat without a flag')
assert.equal(total.hours,0,'visit outside opening hours')
assert.deepEqual(cfg.pilot.filter(z=>!coverage[z]||failed.includes(z)),[],'pilot zones below the minimum')
