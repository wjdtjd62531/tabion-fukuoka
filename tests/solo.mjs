// Travelling without children: planning, storage and sharing. Run from repo root: node tests/solo.mjs
import assert from 'node:assert/strict'
import {engine} from './engine.mjs'
const run=engine(),json=s=>JSON.parse(run(`JSON.stringify(${s})`))

// Trips stored or shared before this setting existed stay trips with children.
assert.equal(run("restore({age:1,sibling:0,buggy:true,needs:['n','d']}).kids"),true)
assert.deepEqual(json("(({kids,age,sibling,buggy,needs})=>({kids,age,sibling,buggy,needs}))(restore({age:1,sibling:0,buggy:true,needs:['n','d']}))"),{kids:true,age:1,sibling:0,buggy:true,needs:['n','d']})
assert.equal(run("restore({kids:'no'}).kids"),true)
assert.equal(run('sanitize({kids:true}).kids'),true)
// Child settings cannot come in with an adult trip, from storage or from a link.
assert.deepEqual(json("(({kids,age,sibling,buggy,mustN,needs})=>({kids,age,sibling,buggy,mustN,needs}))(restore({kids:false,age:0,sibling:1,buggy:true,mustN:true,needs:['n','d','r']}))"),{kids:false,age:3,sibling:-1,buggy:false,mustN:false,needs:['r']})
assert.equal(run("restore(snapshot(restore({kids:false}))).kids"),false)
assert.equal(run("familyOf(restore({kids:false})).kids"),false)

const days=json(`(()=>{const out=[];
 for(const base of ['','miyako','hilton','okura'])for(let i=0;i<7;i++)for(const rain of [false,true])for(const napMin of base?[0,90]:[0]){
  const p={...soloStart(defaults),play:true,base,rain,napMin,date:addDays('2027-01-14',i)}
  withPlan(p,()=>{const {stops}=recommend(),d=schedule(stops);out.push({napMin,ids:stops.map(s=>s.id),child:stops.filter(kidsOnly).length,shut:stops.filter(s=>closed(s)).length,play:d.events.filter(e=>e.type==='play').length,issues:constraints(d),rest:d.events.find(e=>e.type==='nap')?.status})})
 }return out})()`)
assert.equal(days.length,98)
assert.ok(days.every(d=>d.ids.length),'every day has a plan')
assert.ok(days.every(d=>!d.child&&!d.play&&!d.shut&&!d.issues.length))
const rested=days.filter(d=>d.napMin)
assert.ok(rested.every(d=>d.rest!=='clash'),JSON.stringify(rested.filter(d=>d.rest==='clash').map(d=>d.ids)))
// A place for children is still used when someone asks for it.
assert.equal(run("withPlan({...soloStart(defaults),focus:'anpan',date:'2027-01-14'},()=>recommend().stops.includes(db.anpan))"),true)
// No facts change with the setting.
assert.equal(run("withPlan(soloStart(defaults),()=>JSON.stringify(db.canal.facilities))"),run("JSON.stringify(db.canal.facilities)"))
console.log('solo: ok',{days:days.length,rested:rested.length,mostUsed:Object.entries(days.flatMap(d=>d.ids).reduce((n,id)=>(n[id]=(n[id]||0)+1,n),{})).sort((a,b)=>b[1]-a[1]).slice(0,6).join(' ')})
