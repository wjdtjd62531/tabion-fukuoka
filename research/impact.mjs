import {engine,matrix} from '../tests/engine.mjs'
import {compile,loadField} from './build.mjs'
import {readFileSync} from 'node:fs'
const json=f=>JSON.parse(readFileSync('research/'+f+'.json'))
const field=loadField('research/field.json')
const before=compile(json('public'),[],json('food'),json('reviews'))
before.calendar=json('calendar')
const fit=json('fit')
before.fit=fit.approved?Object.fromEntries(Object.entries(fit.places).map(([id,x])=>[id,x.fit])):{}
const a=matrix(engine('.','const evidence='+JSON.stringify(before)+';\n'+readFileSync('research/apply.txt','utf8')))
const b=matrix(engine())
const summary=c=>c.rows.map(v=>v.id+'@'+v.arrival).join(', ')+' / '+c.end
console.log('# 승인된 현장 자료의 효과\n')
console.log('2026-12-16부터 30일 × 4연령 × 맑음·비. 시각은 자정부터의 분입니다. 같은 코드에서 현장 자료만 제외한 결과와 비교합니다.\n')
console.log('승인 입력',field.length,'건 · 방문지, 도착 또는 종료 변경',b.filter((c,i)=>summary(c)!==summary(a[i])).length,'건 /',b.length)
if(!field.length)console.log('\n공개 승인을 받은 입력이 없어 현장 효과는 평가할 수 없습니다.')
for(const [i,c] of b.entries())if(summary(c)!==summary(a[i]))console.log('-',c.date,c.age,c.rain?'비':'맑음',summary(a[i]),'→',summary(c))
