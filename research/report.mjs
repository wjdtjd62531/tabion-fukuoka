import {compile,loadField} from './build.mjs'
import {readFileSync as read} from 'node:fs'
import vm from 'node:vm'
const json=p=>JSON.parse(read('research/'+p+'.json'))
const publicRows=json('public'),food=json('food')
function summary(field){
 const evidence=compile(publicRows,field,food,json('reviews'))
 if(evidence.rejected.length)throw Error(evidence.rejected.join(','))
 const {db,lodgings}=vm.runInNewContext(read('data.js','utf8')+'\n'+read('research/apply.txt','utf8')+'\n;({db,lodgings})',{evidence})
 const list=[...Object.values(db),...lodgings]
 const known=Object.entries(evidence.history).filter(([path,rows])=>!evidence.conflicts.includes(path)&&rows.some(f=>f.s!=='unknown')).map(([path])=>path)
 return {list,known,db,evidence}
}
const base=summary([]), current=summary(loadField('research/field.json'))
console.log('# 공개 자료와 현장 반영 비교\n')
console.log('공개층 추가 장소',base.evidence.added.length,'곳, 속성',base.evidence.records.length,'건, 건물 내 식당',food.length,'곳. 기존 자료 포함.\n')
console.log('|기준|전체 장소|상태 확인 항목|미해결 충돌|수유실 yes|\n|---|---:|---:|---:|---:|')
for(const [label,s] of [['공개까지',base],['현장 포함',current]])
 console.log('|',[label,s.list.length,s.known.length,s.evidence.conflicts.length,s.list.filter(p=>p.facilities.n?.s==='yes').length].join('|'),'|')
console.log('\n상태 확인 항목은 장소·항목별로 중복을 제거하고 미확인과 미해결 충돌을 뺀 수입니다. 불가와 해당 없음도 포함합니다.\n')
console.log('신규 확인 항목',current.known.filter(k=>!base.known.includes(k)).join(', ')||'없음')
console.log('\n검토 결정 적용',current.evidence.resolved.join(', ')||'없음')
console.log('\n재검토 필요',current.evidence.conflicts.join(', ')||'없음')
console.log('\n## 주요 기준점 직선 2km 내 등록 범위\n')
console.log('|기준점|숙소|관광·공원|식당|수유·교환·대여|\n|---|---:|---:|---:|---:|')
for(const id of ['hakata','solaria','ohori','tower','marine']){
 const center=current.db[id]
 if(!center)continue
 const list=current.list.filter(p=>Math.hypot((p.point[0]-center.point[0])*111,(p.point[1]-center.point[1])*92.7)<=2)
 const count=f=>list.filter(f).length
 console.log('|',[center.names[1],count(p=>p.type==='hotel'),count(p=>!p.type||['spot','park'].includes(p.type)),count(p=>p.type==='restaurant')+list.flatMap(p=>p.food).length,count(p=>/[nds]/.test(p.tags))].join('|'),'|')
}
console.log('\n건물 내 식당은 매장별로 집계합니다. 권역은 중첩되며 입장 조건과 실제 보행 거리는 다를 수 있습니다.')
