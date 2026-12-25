import assert from 'node:assert/strict'
import {engine,matrix,parallel} from './engine.mjs'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const run=engine()
const start=performance.now()
// The two largest sweeps run in workers while the rest runs here.
const moreFor=dates=>`(()=>{
 let n=0,empty=0
 for(const date of ${JSON.stringify(dates)})for(const h of lodgings)for(const rain of [true,false])for(const age of [0,1,2,3]){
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
})()`
// Every hotel × 14 days × dry/rain × age, nap 13:00 for 90 minutes.
const napsFor=age=>`(()=>{
 const out=[]
 for(const age of [${age}])for(const base of ['okura','hilton','oriental','miyako'])for(let i=0;i<14;i++)for(const rain of [false,true])
  withPlan({...defaults,base,age,rain,date:addDays('2027-01-14',i),napAt:'13:00',napMin:90},()=>{
   const x=recommend(),d=schedule(x.stops),first=x.options[0]
   out.push({age,base,any:!!x.stops.length,early:d.end<840,row:!!d.rest,half:d.half,full:!!d.rest&&!d.rest.closing,nap:d.nap,
    stroller:d.events.some(e=>e.type==='nap'&&e.mode==='stroller'&&e.ok),dirty:x.clean&&!!(first.tier[0]||first.tier[1]),
    after:d.rest?x.stops.length-d.rest.after:0,why:!!x.noAfternoon})
  })
 return out
})()`
const sweeps=parallel([...[['2026-12-16','2027-01-18','2027-02-17'],['2027-02-28','2027-03-31','2027-04-01']].map(moreFor),...[0,1,2,3].map(napsFor)])
const cases=matrix(run)
assert.equal(cases.length,240)
// Exact output of all 240 cases. Update only when a change to recommendations or their data is intended.
assert.equal(createHash('sha256').update(JSON.stringify(cases)).digest('hex'),'d4099e03e53d1ac108dbb39c21b8bf1dc57ecd3234dad87f7b7bbff26fa4d12b')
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
 ['science','2027-01-05',600,660,'scheduled'],['science','2027-01-05',1090,1160,'late'],['aikuru','2027-01-04',720,740,'closed'],
 ['art','2027-01-11',570,640,'scheduled'],['art','2027-01-12',570,640,'closed'],
 ['museum','2027-01-12',600,660,'closed'],['zoo','2027-01-11',600,660,'scheduled'],
 ['tower','2027-01-01',1291,1300,'last'],['umi','2027-04-01',600,700,'stale']
])assert.equal(run(`resolveAvailability(db.${id},'${d}',${a},${b}).status`),status,id+' '+d)
// Urgent care, from the city page: intake runs past midnight, and the kind of day decides it.
for(const [id,d,time,want,kids=true] of [
 ['urgent','2027-01-14','11:30','early'],['urgent','2027-01-14','19:30','scheduled'],['urgent','2027-01-15','02:00','scheduled'],
 ['urgent','2027-01-14','07:00','early'],['urgent','2027-01-16','18:30','scheduled'],['urgent','2027-01-16','18:30','early',false],
 ['urgent','2027-01-17','02:00','scheduled'],['urgent','2027-01-18','07:00','scheduled'],['urgent','2027-01-12','07:00','scheduled'],
 ['urgente','2027-01-14','11:30','off'],['urgente','2027-01-17','10:00','scheduled'],['urgente','2027-01-17','17:00','late'],
 ['urgenth','2027-01-11','10:00','scheduled'],['urgenth','2026-12-31','10:00','off'],['urgentj','2027-01-02','10:00','off'],
 ['urgente','2026-12-31','22:00','scheduled'],['urgents','2027-01-03','22:00','scheduled'],['urgentw','2027-01-01','22:00','scheduled'],
 ['urgent','2027-01-04','02:00','scheduled'],['dental','2027-01-17','10:00','scheduled'],['dental','2027-01-16','10:00','off'],
 ['urgent','2027-09-01','20:00','stale']
])assert.equal(run(`withPlan({...defaults,kids:${kids}},()=>{const t=mins('${time}');return resolveAvailability(db.${id},'${d}',t,t+10).status})`),want,id+' '+d+' '+time)
const clinics=(d,time)=>run(`(()=>{const Real=Date;Date=class extends Real{constructor(...a){super(...(a.length?a:['${d}T${time}:00+09:00']))}}
 const was=[today,plan,entered,category,filter,searchTerm];today='${d}';plan={...defaults,date:today};entered=true;category='medical';filter='all';searchTerm=''
 globalThis.localStorage??={getItem:()=>null,setItem:()=>{}};const html=clinicInfo()+'~'+explore();[today,plan,entered,category,filter,searchTerm]=was;Date=Real;return html})()`)
let [info,list]=clinics('2027-01-14','11:30').split('~')
assert.match(info,/지금 아이를 받는 급환진료소가 없어요/);assert.match(info,/오늘 19:30/);assert.match(info,/href="tel:%237119"/);assert.match(info,/href="tel:0924710099"/)
assert.equal(list.match(/data-place="(\w+)"/)[1],'urgent')
;[info,list]=clinics('2027-01-16','18:30').split('~')
assert.doesNotMatch(info,/없어요/);assert.equal(list.match(/data-place="(\w+)"/)[1],'urgent')
// The children's line is not a 24-hour one, so it carries its own hours; a trip without children leaves it out.
;[info]=clinics('2027-01-14','11:30').split('~')
assert.match(info,/href="tel:%238000"/);assert.match(info,/href="tel:0927314119"/);assert.match(info,/평일 19:00–다음 날 07:00/)
assert.doesNotMatch(run(`withPlan({...defaults,kids:false},clinicInfo)`),/8000/)
// Over the year end the line answers all day; the note goes away once that period is over.
assert.doesNotMatch(info,/24시간 상담/);assert.match(clinics('2026-12-31','11:30').split('~')[0],/12\/31–1\/3은 24시간 상담/)
;[info,list]=clinics('2027-01-16','18:30').split('~')
// Children: the three with paediatrics come first, the dentist last.
assert.deepEqual([...clinics('2027-01-17','10:00').split('~')[1].matchAll(/<article class="place"><button class="open" data-place="(\w+)"/g)].map(m=>m[1]).filter((_,i)=>i<3).sort(),['urgent','urgente','urgents'])
assert.ok(run("!closed(db.hakata,'2028-01-01') && db.zoo.facilities.r.s==='yes' && level(db.canal,'s')===0"))
assert.ok(run("lodgings.every(h=>withPlan({...defaults,base:h.id},()=>homePoint()===h&&baseOf()===h))"))
assert.ok(run("withPlan({...defaults,base:'pin:33.58980,130.42060'},()=>homePoint().type==='pin')"))
assert.ok(run("withPlan({...defaults,date:'2026-12-31',start:'23:55',manual:['ohori','hakata']},()=>{const d=schedule(recommend().stops);return d.rows[1].date==='2027-01-01'&&constraints(d).length})"))
for(let age=0;age<4;age++){
 // Canal City opens at 10:00: a 09:30 start waits for it, and a start more than an hour early is offered a later one.
 assert.ok(run(`withPlan({...defaults,age:${age},date:'2027-01-01',area:1,rain:true},()=>schedule(recommend().stops).start===600&&plan.start==='09:30')`))
 assert.ok(run(`withPlan({...defaults,age:${age},date:'2027-01-01',area:1,rain:true,start:'08:45'},()=>!recommend().stops.length&&nextChoices().includes('data-laterstart="09:00"')&&plan.start==='08:45')`))
}
const [m1,m2,...napLists]=await sweeps,more={n:m1.n+m2.n,empty:m1.empty+m2.empty},naps=napLists.flat()
assert.equal(more.n,816) // 17 stays since Hakata Green Hotel
assert.equal(naps.length,448)
// The nap-centred day. "before" is the same measurement at b0e79e1.
const distinct=list=>new Set(list).size
const report={'240 distinct routes':[15,distinct(cases.map(c=>c.rows.map(r=>r.id).join()))],'240 places':[11,distinct(visits.map(v=>v.id))]}
// 3-day trips through the real finishQuestions(); storage and screen are stubbed out.
const trips=run(`(()=>{
 persist=goToTrip=()=>{}
 const out=[]
 for(const base of ['okura','hilton','oriental','miyako'])for(const age of [0,1,2,3]){
  days={};progress={}
  plan={...defaults,base,age,date:'2027-01-14'};Object.assign(plan,napDefaults());ask.feed=null;ask.end='2027-01-16'
  finishQuestions()
  const used=new Set();let repeats=0,flagged=true
  for(const date of Object.keys(days).sort())withPlan(restore(days[date]),()=>{
   const x=recommend(),again=x.stops.filter(p=>used.has(p.id))
   if(x.stops.map(p=>p.id).join()!==(plan.kept||[]).join())throw Error('stored day changed '+base+age+date)
   if(again.length&&!x.repeated.length)flagged=false
   repeats+=again.length;x.stops.forEach(p=>used.add(p.id))
  })
  out.push({base,age,repeats,flagged})
 }
 days={};progress={}
 return out
})()`)
for(const t of trips)assert.ok(!t.repeats||t.flagged,JSON.stringify(t))
report['3-day trips with repeats (of 16)']=[16,trips.filter(t=>t.repeats).length]
report['3-day repeated places (min-max)']=['1-5',Math.min(...trips.map(t=>t.repeats))+'-'+Math.max(...trips.map(t=>t.repeats))]
for(const r of naps){
 assert.ok(r.any&&(r.row||r.half),JSON.stringify(r))
 assert.ok(!r.dirty,'a clean option exists but is not first '+JSON.stringify(r))
 assert.ok(!r.stroller,'January, no stroller: '+JSON.stringify(r))
 assert.ok(r.after<=(r.age?2:1))
 assert.ok(r.full||r.why,'no afternoon and no reason '+JSON.stringify(r))
}
for(const age of [0,1]){
 const list=naps.filter(r=>r.age===age)
 report['age '+['0-1','2-3'][age]+' ends before 14:00 (of '+list.length+')']=[112,list.filter(r=>r.early).length]
 report['age '+['0-1','2-3'][age]+' nap ok']=['0',list.filter(r=>r.nap==='ok').length]
 report['age '+['0-1','2-3'][age]+' with an afternoon after the hotel nap']=['0',list.filter(r=>r.full).length]
}
// Outdoor stay over the nap: fine only with a stroller outside December to February and without rain.
const outdoor=(date,extra)=>run(`withPlan({...defaults,date:'${date}',start:'13:00',napMin:60,...${JSON.stringify(extra)}},()=>schedule([db.ohori]).nap)`)
assert.notEqual(outdoor('2027-01-14',{}),'ok')
assert.notEqual(outdoor('2027-01-14',{buggy:true}),'ok')
assert.notEqual(outdoor('2027-03-11',{buggy:true,rain:true}),'ok')
assert.notEqual(outdoor('2027-03-11',{}),'ok')
assert.equal(outdoor('2027-03-11',{buggy:true}),'ok')
assert.equal(run("grade(db.canal,'s','2026-12-20')"),'D')
assert.equal(run("grade(db.art,'hours','2026-12-20')"),'B')
assert.equal(run("grade(db.art,'hours','2027-09-01')"),'C')
console.table(Object.fromEntries(Object.entries(report).map(([k,[before,after]])=>[k,{before,after}])))
// Editing day 1 marks a day that now shares a place; it never changes that day's stops by itself.
const edit=engine()(`(()=>{
 goToTrip=()=>{}
 plan={...defaults,base:'okura',age:2,date:'2027-01-14'};Object.assign(plan,napDefaults());ask.end='2027-01-15'
 finishQuestions()
 const second=days['2027-01-15'].kept.join()
 revise({manual:days['2027-01-15'].kept.slice(0,1),assist:false})
 const marked=days['2027-01-15'].again===true,same=days['2027-01-15'].kept.join()===second
 plan=restore(days['2027-01-15']);const shown=recommend().stops.map(p=>p.id).join()===second
 revise({pick:''})
 return {marked,same,shown,fresh:!days['2027-01-15'].again&&!recommend().stops.some(p=>days['2027-01-14'].manual.includes(p.id))}
})()`)
assert.deepEqual({...edit},{marked:true,same:true,shown:true,fresh:true})
// Every place a driver may be shown has a Japanese address with its source, and the two sets of published hours hold.
assert.deepEqual([...engine()("Object.values(db).filter(p=>!p.address||p.addressFrom&&!(p.addressFrom.source.startsWith('https://')&&p.addressFrom.at)).map(p=>p.id)")],[])
const hours=(id,d)=>engine()(`(i=>i.status+' '+i.windows.map(w=>w.map(clock).join('-')))(dayInfo(db.${id},'${d}'))`)
assert.equal(hours('library','2027-01-05'),'scheduled 10:00-20:00')
assert.equal(hours('library','2027-01-10'),'scheduled 10:00-19:00')
for(const d of ['2027-01-02','2027-01-12','2027-02-02'])assert.match(hours('library',d),/^closed/,d)
assert.equal(hours('tenchika','2027-01-14'),'scheduled 10:00-20:00')
assert.equal(hours('tenchika','2026-12-31'),'scheduled 10:00-17:00')
assert.match(hours('tenchika','2027-01-01'),/^closed/)
// In Korean a restaurant card reads the name and floor first and keeps the Japanese beside them.
const card=engine()("lang=1;bookLine(evidence.restaurants.find(f=>f.id==='hakata-kurokatsutei'))")
for(const t of ['구로카츠테이','鹿児島 黒かつ亭','쿠텐(くうてん) 9F'])assert.ok(card.includes(t),t)
console.log({base:cases.length,alternatives:alts.length,visits:visits.length,timed:visits.filter(v=>v.hours).length,extended:more,elapsedMS:Math.round(performance.now()-start)})
if(process.env.MATRIX_FILE)fs.writeFileSync(process.env.MATRIX_FILE,JSON.stringify(cases))
