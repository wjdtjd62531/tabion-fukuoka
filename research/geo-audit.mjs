// Lists added places whose coordinates came from a commercial map or directory. It changes nothing.
import {readFileSync as read} from 'node:fs'
const hosts=['rosenzu.net','navitime.co.jp','mapfan.com','hilo-ba.com']
const host=r=>new URL(r.geo).hostname
const rows=JSON.parse(read('research/public.json')).filter(r=>r.geo&&hosts.some(h=>host(r)===h||host(r).endsWith('.'+h)))
console.log('# 좌표 재확인 목록\n')
console.log('좌표 근거가 상업 지도·안내 사이트인 장소 '+rows.length+'곳입니다. 국토지리원 또는 OpenStreetMap에서 소유자가 확인하기 전까지 좌표를 바꾸지 않습니다.\n')
console.log('|상태|ID|이름|주소|현재 좌표|현재 근거|\n|---|---|---|---|---|---|')
for(const r of rows)console.log('|needs_geo_review|'+[r.id,r.names[0]+' / '+r.names[1],r.address,r.point.join(', '),'['+host(r)+']('+r.geo+')'].join('|')+'|')
