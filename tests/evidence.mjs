import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import vm from 'node:vm'
import {compile,digest,loadField} from '../research/build.mjs'
const pub=JSON.parse(read('research/public.json'))
const food=JSON.parse(read('research/food.json'))
const run=(field,review)=>compile(pub,field,food,review)
const base=run([])
assert.equal(base.rejected.length,0)
assert.deepEqual(base,run(loadField('tests/missing.json')))
assert.deepEqual(run(null).records,base.records)
assert.equal(run(null).rejected.length,1)
const field={approved:true,kind:'observation',at:'2026-12-14',survey:'2026-12-13',source:'TEST-01',id:'ohori',key:'n',s:'yes',note:'確認|확인|Verified'}
const one=run([field])
assert.equal(one.effective['ohori.n'].s,'yes')
const bad=[null,{},field,{key:{toString:null}},{key:'closed',value:'2027-02-30'},{survey:'2026-02-30'},{approved:false},{kind:'survey'},{note:'a|b|<img>'},{key:'invalid'},{id:'fake'},{respondent:'private'},{source:'http://x'},{s:'ok'},{access:'men_only'},{key:'d',access:'shared'}]
const mixed=run([field,...bad.map(r=>r===null||r===bad[1]?r:{...field,...r})])
assert.equal(mixed.rejected.length,bad.length)
assert.deepEqual(one.records,mixed.records)
const withAccess=run([{...field,access:'women_only'}])
assert.equal(withAccess.effective['ohori.n'].access,'women_only')
// Same note, different access: never pick one silently.
assert.equal(run([field,{...field,source:'TEST-02',access:'women_only'}]).effective['ohori.n'].s,'unknown')
const disagree={...field,id:'hakata',s:'no',kind:'interview'}
const conflict=run([disagree])
assert.equal(conflict.effective['hakata.n'].s,'unknown')
assert.equal(conflict.history['hakata.n'].length,2)
const dec={'hakata.n':{index:1,reason:'test',at:field.at,digest:digest(conflict.history['hakata.n'])}}
assert.equal(run([disagree],dec).effective['hakata.n'].s,'no')
assert.equal(run([{...disagree,source:'TEST-02'}],dec).effective['hakata.n'].s,'unknown')
const hotel={...field,id:'testhotel',key:'place',type:'hotel',names:['仮','가상','Test'],point:[33.58,130.41],address:'test',geo:'https://example.org/'}
const extra=[hotel,{...hotel,type:'spot',id:'testspot',names:['仮2','가상2','Test2']},
 {...field,key:'crib',id:hotel.id,s:'cond',kind:'interview'},
 {...field,key:'route',id:hotel.id,to:'hakata',value:18},
 {...field,key:'x_gate',id:'testspot',title:'入口|입구|Entry',photo:'PH-1'},
 {...field,key:'n',id:'testspot'},field,disagree]
extra.push({...field,id:'testspot',key:'closed',value:'weekly:1,2'})
const complete=run(extra)
if(process.argv.includes('--fixture')){
 complete.calendar=JSON.parse(read('research/calendar.json'));
 (await import('node:fs')).writeFileSync(1,'const evidence='+JSON.stringify(complete)+';'+read('research/apply.txt','utf8'))
 process.exit(0)
}
assert.deepEqual(complete.rejected,[])
const apply=out=>vm.runInNewContext(read('data.js','utf8')+'\n'+read('research/apply.txt','utf8')+'\n;({db,lodgings})',{evidence:structuredClone(out)})
const {db,lodgings}=apply(complete)
assert.equal(lodgings.at(-1).extra['route:hakata'].value,18)
assert.equal(lodgings.at(-1).extra.crib.kind,'interview')
assert.equal(db.testspot.extra.x_gate.photo,'PH-1')
assert.ok(db.testspot.tags.includes('n')&&!db.hakata.tags.includes('n'))
assert.equal(apply(run([])).db.hakata.facilities.n.s,'yes')
assert.equal(apply(compile([],[])).lodgings.length,0)
console.log('PASS missing, empty, malformed, partial, duplicate, conflict, review invalidation, full synthetic, removal, no hotels')
const original=apply(base),all=[...Object.values(original.db),...original.lodgings]
const count=fn=>all.filter(fn).length
console.log({total:all.length,hotels:original.lodgings.length,transport:count(p=>p.type==='transport'),tour:count(p=>!p.type||['spot','park'].includes(p.type)),parks:count(p=>p.type==='park')+10,baby:count(p=>/[nds]/.test(p.tags)),nursing:count(p=>p.tags.includes('n')),changing:count(p=>p.tags.includes('d')),medical:count(p=>p.type==='medical'),info:count(p=>p.extra?.guide),dining:count(p=>p.type==='restaurant')+food.length,windows:count(p=>p.extra?.hours?.value)})
