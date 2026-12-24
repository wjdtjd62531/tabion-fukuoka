import {engine,matrix} from '../tests/engine.mjs'
const run=engine()
const {today,db,seasons,lodgings,evidence}=run('({today,db,seasons,lodgings,evidence})')
const {fresh}=run('rules'),soon=run('addDays(today,rules.fresh.warn)')
const count=new Map()
for(const c of matrix(run))for(const v of c.rows)count.set(v.id,(count.get(v.id)||0)+1)
console.log('# TABION 점검 · '+today+' JST')
// First, because a place drops out of the suggestions the day its hours end.
console.log('\n## 먼저 볼 것: 끝났거나 '+fresh.warn+'일 안에 끝나는 자료 ('+soon+'까지)')
const {calendar}=evidence,ends=[]
for(const [id,from,to] of seasons)ends.push([to,'행사',id])
for(const [id,r] of Object.entries(calendar.policies)){
 if(r.through)ends.push([r.through,'운영 규칙',id])
 ends.push([run(`addDays('${r.at}',rules.fresh.official)`),'운영 규칙 확인 기한',id])
}
// A past exception is only history; one still to end is news.
for(const r of calendar.exceptions)if(r.to>=today)ends.push([r.to,'특별 운영',r.id+(r.scope?'('+r.scope+')':'')])
ends.push([calendar.holidays.to,'공휴일 목록','전체'])
for(const p of [...Object.values(db),...lodgings])for(const [k,f] of [...Object.entries(p.facilities),...Object.entries(p.extra||{})])
 if(f?.at)ends.push([run(`addDays('${f.at}',${['field','observation','interview'].includes(f.by||f.kind)?fresh.field:fresh.official})`),'시설 정보',p.id+'.'+k])
const due=ends.filter(([to])=>to<=soon).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0)
for(const [to,kind,id] of due)console.log('-',to,to<today?'만료':'임박',kind,id)
if(!due.length)console.log('없음')
console.log()
console.log('전체 장소 '+(Object.keys(db).length+lodgings.length)+' · 숙소 '+lodgings.length+' · 시간 등록 '+Object.values(db).filter(p=>p.extra?.hours?.value).length)
console.log('충돌',evidence.conflicts.join(', ')||'없음')
console.log('\n## 기본 240개 회귀 사례의 방문 빈도와 점검 대상')
for(const [id,n] of [...count].sort((a,b)=>b[1]-a[1])){
 const h=db[id].extra?.hours
 console.log('-',id,n,h?.value||'시간 미등록',h?.at||'',h?.at&&Date.parse(today)-Date.parse(h.at)>180*86400000?'갱신 필요':'')
}
console.log('\n## 이번 주 재확인 목록 (추천이 잦은 장소부터)')
console.log('등급: A 현장 확인 90일 이내 · B 공식 안내 180일 이내 · C 기한 초과/조건 불명확 · D 출처 없음/상충')
console.log('장소마다 먼저 볼 항목부터: 상충·출처 없음 → 미등록 → 기한 초과·조건 불명확 → 확인한 지 오래된 순')
const facts=[['hours','운영시간'],['n','수유실'],['d','기저귀 교환'],['meal','식사']]
let rank=0
for(const [id,n] of [...count].sort((a,b)=>b[1]-a[1])){
 console.log(++rank+'. '+id+' (추천 '+n+'회)')
 const rows=facts.map(([k,label])=>{
  const f=db[id].facilities[k]||db[id].extra?.[k],g=run(`grade(db['${id}'],'${k}',today)`)
  return {label,g,at:f?.at||'',order:f?{D:0,C:2}[g]??3:1}
 }).sort((a,b)=>a.order-b.order||(a.at<b.at?-1:a.at>b.at?1:0))
 for(const r of rows)console.log('   '+(r.order<3?'[먼저] ':'')+r.label+': '+(r.order===1?'미등록':r.g+(r.at?' · 마지막 확인 '+r.at:'')))
}
console.log('날짜별 특별 운영',evidence.calendar.exceptions.length,'건 중 종료',evidence.calendar.exceptions.filter(r=>r.to<today).length,'건')
console.log('공식 링크의 내용과 특례 연장은 담당자가 별도 확인합니다.')
