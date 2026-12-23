// Flight times: limits of the first and last day, travel days, form errors and the chat summary.
import assert from 'node:assert/strict'
import {engine,parallel} from './engine.mjs'
const run=engine()
const day=(land,takeoff)=>({...run(`flightDay('${land}','${takeoff}')`)})
assert.deepEqual(day('11:30',''),{flight:'in',start:'13:00'})
assert.deepEqual(day('','17:30'),{flight:'out',until:'14:30'})
assert.deepEqual(day('08:00','20:00'),{flight:'both',start:'09:30',until:'17:00'})
assert.deepEqual(day('',''),{flight:''})
assert.equal(day('','01:00').until,'00:00')
// Every registered stay, age and weather, on three dates.
const sweep=age=>`(()=>{
 location.href='https://example.test/';let n=0,naps=0
 for(const base of ['',...lodgings.map(h=>h.id)])for(const rain of [false,true])for(const date of ['2027-01-14','2027-01-18','2027-03-11'])for(const [land,takeoff] of [['11:30',''],['','17:30'],['15:00',''],['','14:00'],['11:30','17:30']]){
  const p={...defaults,base,rain,date,age:${age},napMin:${age}<2?90:0,buggy:${age}<2,play:true,...flightDay(land,takeoff)}
  withPlan(p,()=>{
   const bad=why=>{throw Error(why+' '+JSON.stringify(plan))}
   const s=recommend().stops,d=schedule(s)
   n++
   if(land==='15:00'||takeoff==='14:00'||land&&takeoff){if(s.length||!moving())bad('stops on a travel day')}
   else if(moving())bad('travel day')
   if(land&&d.rows.some(r=>r.arrive<780))bad('before the stay')
   if(takeoff&&s.length&&d.end>870)bad('back too late')
   if(takeoff&&d.rest?.end>870)bad('nap after leaving for the airport')
   if(land==='11:30'&&!takeoff&&base&&${age}<2&&s.length){if(d.rest?.at!==780||d.nap!=='ok')bad('no nap on arrival');naps++}
   const text=daySummary().split('\\n')
   if(text.length>12||!text.at(-1).startsWith('https://example.test/?lang=ko#p='))bad('summary '+text.length)
   if(plan.flight&&!text.join().includes(tr(airportNote)))bad('summary without the airport note')
  })
 }
 return {n,naps}
})()`
const counts=await parallel([0,1,2,3].map(sweep))
assert.ok(counts.every(c=>c.n===counts[0].n)&&counts[0].naps&&counts[1].naps)
// The two-hour limit itself, on both ends.
for(const [land,takeoff,travel] of [['14:30','',false],['14:31','',true],['','14:30',false],['','14:29',true]])
 assert.equal(run(`withPlan({...defaults,...flightDay('${land}','${takeoff}')},moving)`),travel,land+takeoff)
// Without a flight nothing is a travel day. A family's own stops and longer times win over it.
assert.equal(run("withPlan({...defaults,start:'17:30'},moving)"),false)
assert.equal(run("withPlan({...defaults,...flightDay('15:00',''),manual:['hakata']},()=>moving()||recommend().stops.length!==1)"),false)
assert.equal(run("withPlan({...defaults,...flightDay('15:00',''),until:'20:00'},moving)"),false)
// Form errors.
const error=(land,takeoff,one)=>run(`flightError('${land}','${takeoff}',${one})?.[0]`)
for(const t of ['00:20','04:59','22:30','23:50'])assert.equal(error(t,'',false),'askLand',t)
for(const t of ['','05:00','22:29'])assert.equal(error(t,'',false),undefined,t)
assert.equal(error('13:00','12:00',true),'askTakeoff');assert.equal(error('13:00','13:00',true),'askTakeoff')
assert.equal(error('13:00','12:00',false),undefined);assert.equal(error('12:00','13:00',true),undefined)
// Flight times stay on their own day and survive storage; unknown values are dropped.
assert.deepEqual({...run("(({flight,start,until})=>({flight,start,until}))(familyOf({...defaults,...flightDay('11:30','17:30')}))")},{flight:'',start:'09:30',until:''})
assert.equal(run("restore({...defaults,...flightDay('11:30','17:30')}).flight"),'both')
assert.equal(run("'flight'in sanitize({flight:'up'})"),false)
// Eight stops chosen by hand still fit, with every name and state.
const long=run(`(()=>{location.href='https://example.test/';return withPlan({...defaults,age:0,napMin:90,play:true,base:'hilton',date:'2027-01-15',assist:false,omit:[],manual:['hakata','canal','kushida','faam','ohori','art','science','museum']},()=>({text:daySummary(),names:recommend().stops.map(name)}))})()`)
assert.ok(long.text.split('\n').length<=12&&long.names.length===8&&long.names.every(n=>long.text.split(n).length>3))
console.log('PASS flight limits, travel days, form errors and summary length',counts[0].n*4)
