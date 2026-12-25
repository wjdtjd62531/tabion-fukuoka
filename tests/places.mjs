// Main places are not dropped without a reason: opening time, family fit, one main place per trip, expired hours.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {engine,parallel} from './engine.mjs'
import {validateFit} from '../research/build.mjs'
const run=engine(),began=performance.now()
const draft=JSON.parse(fs.readFileSync('research/fit.json','utf8'))
const table=JSON.stringify(Object.fromEntries(Object.entries(draft.places).map(([id,r])=>[id,r.fit])))
const nap='napMin:age<2?90:0'
const five=['anpan','solaria','mitsukoshi','prefart','porttower']
// A place opening after arrival, chosen by the family.
const focusFor=start=>`(()=>{const o={};for(const id of ${JSON.stringify(five)})for(const base of ['','hilton','okura','miyako'])for(const age of [0,1,2,3])
 withPlan({...defaults,start:'${start}',date:'2027-01-16',base,age,${nap},focus:id},()=>{o[id]=(o[id]||0)+recommend().stops.includes(db[id])})
 return o})()`
// 16 stays (without Hakata Green Hotel, as in the baseline) x 4 ages x 3 days, each day alone. Counted once per trip.
const aloneFor=start=>`(()=>{const o={};for(const h of lodgings.filter(h=>h.id!=='hakatagreen'))for(const age of [0,1,2,3]){
 const seen=new Set()
 for(let i=0;i<3;i++)withPlan({...defaults,date:addDays('${start}',i),base:h.id,age,${nap}},()=>recommend().stops.forEach(p=>seen.add(p.id)))
 for(const id of seen)o[id]=(o[id]||0)+1}
 return o})()`
// Every single day of the baseline, with the guarantees checked on each option.
const singlesFor=k=>`(()=>{const o={};let n=0,swap=0,bareFirst=0
 for(let i=${k};i<14;i+=7)for(const h of lodgings)for(const age of [0,1,2,3])for(const rain of [false,true])withPlan({...defaults,date:addDays('2027-01-10',i*2),base:h.id,age,rain},()=>{
  n++
  const r=recommend(),d=schedule(r.stops),fail=why=>{throw Error(why+' '+JSON.stringify(plan))}
  for(const p of r.stops)o[p.id]=(o[p.id]||0)+1
  for(const x of r.options){
   const day=schedule(x.stops)
   if(constraints(day).length)fail('hours or conditions')
   if(day.start<mins(plan.start)||day.start>mins(plan.start)+rules.opening.first||day.rows.some(v=>v.wait>rules.opening.next))fail('waits too long')
   if(day.rows.some(v=>v.wait&&windowOf(v.p,v.date)[0]!==v.arrive))fail('wait does not end at opening')
   if(x.stops.some(p=>['transport','medical'].includes(p.type)))fail('a station is not an outing')
  }
  if(age<2&&r.stops.some(bare)){
   bareFirst++
   if(r.options.some(x=>!x.stops.some(bare)&&!x.tier[0]&&!x.tier[1]))fail('unconfirmed care before a confirmed option')
  }
  if(plan.start!=='09:30')fail('the saved start changed')
 })
 return {o,n,bareFirst}})()`
// Every place chosen in turn: it is in the plan, or the plan says why not.
const chosenFor=k=>`(()=>{let n=0,out=0;const list=Object.values(db).filter(p=>!['medical','transport'].includes(p.type))
 for(const [i,p] of list.entries())if(i%2===${k})for(const date of ['2027-01-16','2027-01-18','2027-04-13'])for(const age of [0,3])for(const rain of [false,true])for(const area of [0,4])
  withPlan({...defaults,date,age,rain,area,base:'okura',${nap},focus:p.id},()=>{
   n++
   const r=recommend()
   if(r.stops.includes(p))return
   out++
   if(r.usingFocus||!leftOut(p).trim()||!tripView().includes(leftOut(p)))throw Error('no reason for '+p.id+' '+JSON.stringify(plan))
  })
 return {n,out}})()`
// Real 3-day trips with the draft table switched on, here only. fit:{} is what ships until it is approved.
const tripsFor=(fit,start,rain)=>`(()=>{evidence.fit=${fit};persist=goToTrip=()=>{};const out=[]
 for(const base of ['okura','hilton','oriental','miyako'])for(const age of [0,1,2,3]){
  days={};progress={};plan={...defaults,base,age,rain:${rain},date:'${start}'};Object.assign(plan,napDefaults());ask.feed=null;ask.end=addDays('${start}',2)
  const again=rain=>{for(const d in days)days[d].rain=rain}
  finishQuestions()
  if(${rain}){days={};for(let i=0;i<3;i++){const day={...defaults,base,age,rain:true,date:addDays('${start}',i),napMin:age<2?90:0};withPlan(day,()=>{const s=recommend().stops.map(p=>p.id);if(s.length)day.kept=s});days[day.date]=snapshot(day)}}
  const used=new Set();let main=0,repeats=0,flagged=true,issues=0,hidden=0,reason='';const ids=[]
  for(const date of Object.keys(days).sort())withPlan(restore(days[date]),()=>{
   const r=recommend(),d=schedule(r.stops),again=r.stops.filter(p=>used.has(p.id))
   main+=r.stops.some(p=>fitOf(p)===2);repeats+=again.length;if(again.length&&!r.repeated.length)flagged=false
   issues+=constraints(d).length;ids.push(r.stops.map(p=>p.id).join('+'));r.stops.forEach(p=>used.add(p.id))
   if(r.stops.some(p=>fitOf(p)===0))throw Error('fit 0 suggested')
   const e=d.events.find(e=>e.type==='nap');if(e&&!e.ok&&!tripView().includes(napHead(e)))hidden++
   reason||=withPlan({...plan,kept:null},recommend).noMain||''
  })
  out.push({base,age,main,repeats,flagged,issues,hidden,reason,ids})
 }
 days={};progress={};return out})()`
const area=`[0,1,2,3].flatMap(age=>['2027-01-14','2027-01-16','2027-01-19'].map(date=>withPlan({...defaults,date,age,area:4,rain:true,${nap}},()=>{const r=recommend();return {date,ids:r.stops.map(p=>p.id),why:r.stops.length?'':nextChoices()}})))`
const starts=['2027-01-14','2027-04-08','2027-08-05','2027-10-07']
const [early,late,wet,...rest]=await parallel([focusFor('09:30'),focusFor('10:00'),area,...starts.map(aloneFor),...[0,1,2,3,4,5,6].map(singlesFor),...[0,1].map(chosenFor),
 tripsFor('{}','2027-01-14',false),tripsFor(table,'2027-01-14',false),tripsFor(table,'2027-04-08',false),tripsFor(table,'2027-01-14',true)])
const alone=rest.slice(0,4),singles=rest.slice(4,11),chosen=rest.slice(11,13),trips=rest.slice(13)
const total=list=>{const t={};for(const o of list)for(const k in o)t[k]=(t[k]||0)+o[k];return t}
for(const id of five){assert.equal(early[id],16,id);assert.equal(late[id],16,id)}
for(const w of wet)assert.ok(w.date==='2027-01-19'?!w.ids.length&&w.why:w.ids.includes('marine'),JSON.stringify(w)) // closed 18-21 January
assert.equal(singles.reduce((n,s)=>n+s.n,0),1904)
for(const t of trips.flat())assert.ok(!t.issues&&!t.hidden&&(!t.repeats||t.flagged),JSON.stringify(t))
for(const t of trips.slice(1).flat())assert.ok(t.main||t.reason,'no main place and no reason '+JSON.stringify(t))
for(const t of trips[0])assert.ok(!t.main&&!t.reason,'an unapproved table must change nothing')
// The waits themselves.
const day=(p,stops)=>run(`withPlan({...defaults,date:'2027-01-16',napMin:0,feed:0,${p}},()=>{const d=schedule([${stops}]);return {start:d.start,rows:d.rows.map(r=>[r.arrive,r.wait]),blocked:constraints(d).length}})`)
const plain=x=>JSON.parse(JSON.stringify(x))
assert.deepEqual(plain(day("start:'09:30'",'db.canal')),{start:600,rows:[[600,0]],blocked:0})
assert.equal(day("start:'09:00'",'db.canal').start,600)
assert.equal(day("start:'08:59'",'db.canal').blocked,1) // 61 minutes
assert.equal(day("start:'08:30',delays:{kushida:20}",'db.kushida,db.canal').blocked,1) // 31 minutes at the door
assert.deepEqual(plain(day("start:'08:30',delays:{kushida:35}",'db.kushida,db.canal').rows[1]),[600,16])
assert.match(run("withPlan({...defaults,date:'2027-01-16',napMin:0,manual:['kushida','canal'],assist:false,start:'08:30',delays:{kushida:35}},tripView)"),/개관까지 16분/)
// Expired hours stay in 찾기, in words.
assert.match(run("withPlan({...defaults,date:'2027-06-23'},()=>placeRow(db.science))"),/운영시간 재확인 필요/)
assert.match(run("withPlan({...defaults,date:'2027-06-23',focus:'science'},tripView)"),/후쿠오카시 과학관 · 운영시간 재확인 필요/)
// The table: nothing ships before approval, and nobody else can write in it.
const out={added:run('evidence.added')},copy=f=>{const t=structuredClone(draft);f(t);return ()=>validateFit(t,out)}
if(draft.approved===null)assert.equal(run("Object.values(db).every(p=>[0,1,2,3].every(age=>withPlan({...defaults,age},()=>fitOf(p)===1)))"),true)
assert.deepEqual(copy(t=>{t.approved=null})(),{})
assert.deepEqual(copy(t=>{t.approved='2026-12-23'})().aikuru,draft.places.aikuru.fit)
for(const f of [t=>{t.places.art.partner='x'},t=>{t.places.art.fit=[1,1,1,3]},t=>{t.places.okura=t.places.art},t=>{delete t.places.art},t=>{t.places.art.source=''},t=>{t.sponsor=1}])assert.throws(copy(f),/fit:/)
assert.equal(run(`(()=>{evidence.fit=${table};const f=()=>JSON.stringify(Object.values(db).map(fitOf));const all=['',...lodgings.map(h=>h.id)].map(base=>withPlan({...defaults,base},f));evidence.fit={};return new Set(all).size})()`),1)
// A main place lifts a day, so ages 4-6 and 7+ are not handed the same plans, and it never costs a nap or a meal.
// Sampled over 56 days: in the first 14 the whole difference came from 2027-01-12, now a shifted closing day.
const lift=(points,fit)=>JSON.parse(run(`(()=>{evidence.fit=${fit};rules.main=${points};recommendCache.clear();const out=[]
 for(let i=0;i<56;i++)for(const rain of [false,true])for(const age of [0,1,2,3])withPlan({...defaults,base:'okura',age,rain,date:addDays('2027-01-05',i),${nap}},()=>{const r=recommend();out.push({age,main:r.stops.some(p=>fitOf(p)===2),ids:r.stops.map(p=>p.id).join(),worse:r.tier[0]+r.tier[1]})})
 evidence.fit={};return JSON.stringify(out)})()`))
const points=run('rules.main'),flat=lift(0,table),lifted=lift(points,table),mains=l=>l.filter(x=>x.main).length
const shared=l=>l.filter(x=>x.age===2).filter((x,i)=>x.ids===l.filter(y=>y.age===3)[i].ids).length
assert.ok(mains(lifted)>mains(flat)&&shared(lifted)<shared(flat),'a main place must count')
assert.ok(lifted.every((x,i)=>x.worse<=flat[i].worse),'a main place must not cost a nap or a meal')
assert.deepEqual(lift(points,'{}').map(x=>x.ids),lift(0,'{}').map(x=>x.ids),'no table, no effect')
const a=total(alone),s=total(singles.map(x=>x.o)),row=(before,after)=>({before,after:after||0})
console.table({'chosen, start 09:30 (of 80)':row(0,five.reduce((n,id)=>n+early[id],0)),
 'trips with 아시아미술관 (of 256)':row(157,a.faam),'시 미술관':row(107,a.art),'마린월드':row(6,a.marine),'동식물원':row(6,a.zoo),'과학관':row(0,a.science),'노코노시마':row(0,a.noko),'라라포트':row(0,a.lalaport),
 'rain, 우미노나카미치: 마린월드 (of 8 open)':row(0,wet.filter(w=>w.ids.length).length),
 '1,904 days with 귀빈관':row(685,s.kihin),
 'draft table: trips with a main place (of 16), January':row(trips[0].filter(t=>t.ids.join().match(/anpan|aikuru|science|marine|zoo|umi/)).length,trips[1].filter(t=>t.main).length)})
console.log({chosen:total(chosen),bareFirst:singles.reduce((n,x)=>n+x.bareFirst,0),top:Object.entries(s).sort((x,y)=>y[1]-x[1]).slice(0,10).map(x=>x.join(' ')).join(', '),noMain:trips.slice(1).map(l=>l.filter(t=>!t.main).length),elapsedMS:Math.round(performance.now()-began)})
// The mall and the hotel moved these pages; the old addresses no longer answer.
assert.doesNotMatch(run("JSON.stringify([venueSites,evidence])"),/index_cd-|solaria-h\.jp/)
if(process.env.TRIPS)console.log(JSON.stringify(trips))
