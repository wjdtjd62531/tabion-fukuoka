// Afternoons: assumed stays, trips of several days, empty afternoons and the science museum's usual hours.
// Run from repo root: node tests/afternoon.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {engine,parallel} from './engine.mjs'

// The same path the three questions take. base '' means no stay yet.
const trips=(base,age,len,starts,{rain=false}={})=>`(()=>{
 persist=goToTrip=()=>{}
 const solo=${age==='solo'},age=${age==='solo'?3:age}
 const out={after:Array(${len}).fill(0),bad:[],empty:0}
 for(const date of ${JSON.stringify(starts)}){
  days={};progress={};entered=false
  plan=solo?{...soloStart(defaults),base:'${base}',date}:{...defaults,base:'${base}',age,date,napAt:'13:00',napMin:age<2?90:0}
   Object.assign(ask,{step:3,end:addDays(date,${len-1}),land:'',takeoff:'',age:solo?-1:age,feed:null})
  finishQuestions()
  // Rain is set day by day, so the trip is planned again in date order.
  if(${rain}){const list=Object.keys(days).sort();for(const d of list)days[d]={...days[d],rain:true,kept:null}
   for(const d of list)withPlan(restore(days[d]),()=>{const ids=recommend().stops.map(p=>p.id);days[d].kept=ids.length?ids:null})}
  const used=new Set()
  for(let i=0;i<${len};i++)withPlan(restore(days[addDays(date,i)]),()=>{
   const {stops,noAfternoon}=recommend(),d=schedule(stops),bad=why=>out.bad.push(plan.date+' '+why+' '+stops.map(p=>p.id))
   if(d.rest&&!d.rest.closing&&stops.length>d.rest.after)out.after[i]++
   if(stops.some(p=>used.has(p.id)))bad('repeat');stops.forEach(p=>used.add(p.id))
   if(d.rows.some(outside))bad('outside hours')
   if(constraints(d).length)bad('constraint')
   if(stops.some(ageBlocked))bad('age')
   if(plan.rain!==${rain}||plan.rain&&!stops.every(rainReady))bad('rain')
   if(emptyAfternoon(d)){
    out.empty++
    const card=afternoonCard(stops,d,noAfternoon)
    if(!/<p class="aside">[^<]+<\\/p>/.test(card))bad('no reason')
    if((card.match(/<a class="button"|<button data-/g)||[]).length<2)bad('fewer than two choices')
   }
  })
 }
 return JSON.stringify(out)})()`
const dates=(first,n,step)=>Array.from({length:n},(_,i)=>new Date(Date.parse(first)+i*step*864e5).toISOString().slice(0,10))
const zones=['zone:hakata','zone:tenjin','zone:momochi']
const single=zones.flatMap(base=>[0,1].map(age=>({base,age,expr:trips(base,age,1,dates('2027-01-14',14,1))})))
const three=[...zones,'hakatagreen'].map(base=>({base,expr:trips(base,1,3,dates('2027-01-05',14,2))}))
 // The trip limit is for dry days: on rainy ones it once left 2 of 14 second afternoons with a visit.
 .concat({base:'zone:hakata',expr:trips('zone:hakata',1,3,dates('2027-01-05',14,2),{rain:true})})
// Other ages, no stay, rain and March: only the rules that hold everywhere.
const other=['',...zones].flatMap(base=>[0,1,2,3,'solo'].map(age=>({expr:trips(base,age,3,dates('2027-01-05',3,4))})))
 .concat([0,1].flatMap(age=>[false,true].map(rain=>({expr:trips('zone:tenjin',age,3,dates('2027-03-05',5,4),{rain})}))))
const all=[...single,...three,...other]
const results=[]
for(let i=0;i<all.length;i+=8)results.push(...(await parallel(all.slice(i,i+8).map(c=>c.expr))).map(JSON.parse))
results.forEach((r,i)=>assert.deepEqual(r.bad,[],all[i].expr.slice(0,400)))
single.forEach((c,i)=>assert.ok(results[i].after[0]>=12,c.base+' age '+c.age+' visits after the nap: '+results[i].after[0]+' of 14'))
three.forEach((c,i)=>{const r=results[single.length+i];assert.ok(r.after[1]>=12,c.base+' second day: '+r.after[1]+' of 14')})

const run=engine()
run("goToTrip=()=>{};globalThis.localStorage={getItem:()=>null,setItem:()=>{},removeItem:()=>{}};location.href='https://example.test/'")

// Science museum: usual hours from the ordinance, Tuesdays closed (a holiday moves it), year end closed, 180-day recheck.
const science=(d,a=600,b=660)=>run(`withPlan({...defaults,date:'${d}'},()=>closed(db.science,'${d}')?'closed':resolveAvailability(db.science,'${d}',${a},${b}).status)`)
for(const [d,want] of [['2027-01-11','scheduled'],['2027-01-12','closed'],['2027-01-13','scheduled'],['2027-02-23','scheduled'],['2027-02-24','closed'],['2026-12-28','closed'],['2027-01-01','closed'],['2027-01-02','scheduled'],['2027-06-21','scheduled'],['2027-06-23','stale']])assert.equal(science(d),want,d)
assert.equal(science('2027-01-13',1050,1080),'scheduled','last admission 17:30')
assert.equal(science('2027-01-13',1051,1080),'last')
assert.equal(science('2027-01-13',1020,1081),'late')
// Weekly closing days move past a public holiday, and places keep their own year-end closure.
for(const [id,d,off] of [['brick','2027-01-11',false],['brick','2027-01-12',true],['kihin','2027-05-03',false],['prefart','2027-01-02',true],['mamor','2027-02-23',false],['mamor','2027-02-24',true],
 ['disaster','2027-01-11',false],['disaster','2027-01-12',true],['disaster','2027-01-26',true],['disaster','2027-08-02',false],['porttower','2027-01-02',true],['porttower','2027-05-05',false],
 ['acros','2026-12-29',true],['machiya','2026-12-31',true],['machiya','2027-01-02',false]])assert.equal(run(`closed(db['${id}'],'${d}')`),off,id+' '+d)
// The year-end notice keeps the usual 18:00 close; it once stood here as 19:30.
for(const d of ['2026-12-24','2027-01-05'])assert.equal(science(d,1050,1111),'late',d)

// An assumed stay is public: it is shared and backed up. A private pin is not shared. It is never navigated to.
const zonePlan="{...defaults,date:'2027-01-14',base:'zone:tenjin',age:1}"
assert.equal(run(`restore(snapshot(${zonePlan})).base`),'zone:tenjin')
assert.equal(run(`restore({base:'zone:nowhere'}).base`),'')
const shared=run(`withPlan(${zonePlan},()=>shareUrl())`)
assert.equal(run(`location.hash=${JSON.stringify(shared.slice(shared.indexOf('#')))};readShared().plan.base`),'zone:tenjin')
assert.ok(!run("withPlan({...defaults,base:'pin:33.58980,130.42060'},()=>shareUrl())").includes('33.58980'))
const page=run(`withPlan(${zonePlan},tripView)`)
assert.match(page,/텐진 근처 숙소로 가정/)
assert.match(page,/<p class="leg">/)
assert.ok(!decodeURIComponent(page).includes(run("String(zoneStays.get('zone:tenjin').point)")),'no directions to or from the assumed point')
assert.equal(run(`withPlan(${zonePlan},()=>realBase())`),null)
for(const lang of [0,1,2,3])assert.ok(run(`lang=${lang};name(zoneStays.get('zone:hakata'))`).length>4)
run('lang=1')
run('globalThis.Blob=class{constructor(a){this.size=a[0].length}}')
run(fs.readFileSync('pilot.js','utf8'))
const stored=JSON.stringify({plan:JSON.parse(run(`JSON.stringify(snapshot(${zonePlan}))`)),days:{},saved:[],progress:{},mode:'plan',lang:'ko',undo:[]})
const backup=JSON.stringify({app:'tabion-fukuoka',version:1,created:'2027-01-01T00:00:00Z',personal:false,data:{'tabion.v1':stored}})
assert.equal(JSON.parse(run(`parseBackup(${JSON.stringify(backup)})['tabion.v1']`)).plan.base,'zone:tenjin')

// A morning-only day offers the areas; picking one reaches the other days without a stay, and can be taken back.
// A real stay ends the assumption on every coming day.
run("today='2027-01-01';days={};progress={};entered=true")
const bases=()=>run("JSON.stringify(Object.keys(days).sort().map(d=>days[d].base||''))")
run("for(let i=0;i<3;i++){const date=addDays('2027-01-14',i);days[date]=snapshot({...defaults,date,age:1})}plan=restore(days['2027-01-14'])")
assert.match(run('tripView()'),/data-zone="zone:hakata"/)
run("chooseStay('zone:hakata')")
assert.equal(bases(),'["zone:hakata","zone:hakata","zone:hakata"]')
assert.match(run('tripView()'),/data-zone=""/)
run("chooseStay('')")
assert.equal(bases(),'["","",""]')
run("chooseStay('zone:hakata');revise({base:'miyako'})")
assert.equal(bases(),'["miyako","miyako","miyako"]')

// A single day is not held to the trip limit, and a saved day keeps its places when a date is added beside it.
run("days={};progress={};plan={...defaults,date:'2027-01-14',base:'zone:momochi',age:1,needs:['s','r'],feed:0}")
const alone=run('recommend().stops.map(p=>p.id).join()')
assert.ok(alone.split(',').length>3,alone)
run("days['2027-01-14']=snapshot({...plan,kept:recommend().stops.map(p=>p.id)});days['2027-01-15']=snapshot({...plan,date:'2027-01-15'});plan=restore(days['2027-01-14'])")
assert.equal(run('recommend().stops.map(p=>p.id).join()'),alone)
assert.ok(run("withPlan({...plan,kept:null},()=>recommend().stops.length)")<=3)

// The departure day is not an empty afternoon.
assert.equal(run("withPlan({...defaults,date:'2027-01-16',flight:'out',until:'13:00',age:1},()=>emptyAfternoon(schedule(recommend().stops)))"),false)
// Without a nap, a day with nothing in it still gets a reason and choices.
assert.ok(run("withPlan({...defaults,date:'2027-03-10',age:2,napMin:0},()=>afternoonCard([],schedule([]),'').match(/<button data-/g).length)")>=2)

// Starting today at any time, nothing already past is planned.
run("days={};progress={};today='2027-01-14'")
for(const base of zones)for(const age of [0,1])for(const from of ['11:30','15:30','18:30','21:30']){
 assert.ok(run(`withPlan({...defaults,date:today,base:'${base}',age:${age},from:'${from}'},()=>schedule(recommend().stops).rows.every(r=>r.arrive>=mins('${from}')))`),base+' '+age+' '+from)
}
// On the day every screen agrees on where the family is. An assumed stay is not a place anyone has reached.
run("render=sosView=()=>{};globalThis.Real=Date;entered=true;today='2027-01-14';sos=null")
const clockAt=t=>run(`Date=class extends Real{constructor(...a){super(...(a.length?a:['2027-01-14T${t}:00+09:00']))}}`)
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
const skipped=[]
for(const base of [...zones,''])for(const time of ['11:30','15:30','18:30','21:30'])for(const age of [0,1,2,3]){
 const where=[base,time,age].join(' ')
 clockAt(time)
 run(`days={};progress={};plan={...defaults,date:today,age:${age},base:'${base}',play:true};Object.assign(plan,napDefaults(),{from:'${time}'})`)
 const [first,rows]=JSON.parse(run(`(()=>{const x=tripNow(),near=nearStop(x.stops);return JSON.stringify([!x.stops.length||!x.at&&x.next===x.stops[0]&&near.p===nearPoint(),x.day.rows.map(r=>r.leave)])})()`))
 if(!first)skipped.push(where)
 rows.forEach((leave,j)=>{if(leave>=1440)return;clockAt(hm(leave));assert.ok(run(`(()=>{const x=tripNow(),near=nearStop(x.stops);return (x.n<0||x.n>${j})&&near.p===(x.at||nearPoint())})()`),where+' after visit '+j)})
}
assert.deepEqual(skipped,[],'the first visit of a day just planned is still ahead')
// A place the family named comes before the clock.
clockAt('11:30');run("plan={...defaults,date:today,from:'11:30',age:1,base:'zone:tenjin',manual:['bayside','canal']};progress={[today]:{done:[],here:'canal'}}")
assert.equal(run('nearStop(recommend().stops).p.id'),'canal')
// Rain drops what is not confirmed indoors and not yet reached, says what happened, and can be taken back.
const rain=(manual,here='')=>{run(`days={};progress={[today]:{done:[],here:'${here}'}};undoStack=[];plan={...defaults,date:today,from:'11:30',age:1,base:'zone:tenjin',manual:${JSON.stringify(manual)}};sos={need:'',message:''}`)
 const dry=run('JSON.stringify(snapshot(plan))');run("sosAction({need:'rain'})")
 const out={ids:run('recommend().stops.map(p=>p.id).join()'),message:run('sos.message')};run('undo()');assert.equal(run('JSON.stringify(snapshot(plan))'),dry);return out}
let wet=rain(['bayside','canal']);assert.equal(wet.ids,'canal');assert.match(wet.message,/1곳을 뺐어요/)
wet=rain(['canal','aikuru']);assert.equal(wet.ids,'canal,aikuru');assert.match(wet.message,/뺄 곳이 없어/);assert.doesNotMatch(wet.message,/뺐어요/)
assert.equal(rain(['bayside','canal'],'bayside').ids,'bayside,canal')
run('Date=Real;sos=null')
console.log('afternoon: ok',{single:single.map((c,i)=>results[i].after[0]).join(' '),secondDay:three.map((c,i)=>results[single.length+i].after[1]).join(' '),emptyAfternoons:results.reduce((n,r)=>n+r.empty,0)})
