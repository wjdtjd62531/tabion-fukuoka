// Plain local calendar dates, with minutes measured from midnight in Fukuoka.
const calendarData=evidence.calendar||{policies:{},exceptions:[],holidays:{dates:[]}}
const jpDays=new Set(calendarData.holidays.dates)
const dayOf=d=>new Date(d+'T00:00:00Z').getUTCDay()
const rulesByPlace=new Map()
for(const rule of calendarData.exceptions){
 if(!rulesByPlace.has(rule.id))rulesByPlace.set(rule.id,[])
 rulesByPlace.get(rule.id).push(rule)
}
function ruleFor(p,d,scope='visit'){
 if(scope==='visit'&&p.id==='hakata')return ruleFor(p,d,'amu')||ruleFor(p,d,'main')
 return rulesByPlace.get(p.id)?.find(r=>(r.scope||'visit')===(scope==='main'?'visit':scope)&&r.from<=d&&d<=r.to)
}
function weeklyOff(p,date){
 // Weekly days come from the guide entry, or from the public record once a place has a holiday rule.
 const shift=calendarData.policies[p.id]?.shift,listed=p.extra?.closed?.value
 const days=p.closed?[p.closed]:shift&&listed?.startsWith('weekly:')?listed.slice(7).split(',').map(Number):[]
 if(!days.length)return false
 const on=d=>days.includes(dayOf(d))
 if(!shift)return on(date)
 if(on(date)&&!jpDays.has(date))return true
 if(shift==='weekday'&&jpDays.has(date))return false
 for(let i=1;i<=7;i++){
  const prev=addDays(date,-i)
  if(!jpDays.has(prev))break
  if(on(prev))return true
  if(shift==='tomorrow')break
 }
 return false
}
const reasons={
 closed:'休館|휴관|Closed|休馆',
 partial:'一部休業・主要売場休業|주요 매장 휴업 · 일부 구역만 운영|Main shops closed, limited access|主要商铺停业，部分开放',
 early:'営業開始前|개점 전|Not open yet|尚未开放',
 late:'営業時間外|영업시간 초과|Outside hours|超出营业时间',
 last:'最終入場後|최종 입장 마감|Past last admission|已过最晚入场时间',
 unknown:'時間未確認|운영시간 미확인|Hours unknown|时间未确认',
 off:'この日の受付はありません|이날은 접수가 없어요|No intake this day|当天不接诊',
 stale:'営業時間は要再確認|운영시간 재확인 필요|Hours need rechecking|开放时间需重新确认'
}
const scheduleCache=new WeakMap()
function dayInfo(p,date,scope='visit'){
 const clinic=scope==='visit'&&calendarData.clinics?.places[p.id]
 if(clinic)return clinicDay(clinic,date)
 let cache=scheduleCache.get(p)
 if(!cache){cache=new Map();scheduleCache.set(p,cache)}
 const key=date+scope
 if(cache.has(key))return cache.get(key)
 const policy=calendarData.policies[p.id]||{},rule=ruleFor(p,date,scope)
 const normal=usualWindow(p,date),parse=w=>w.split('-').map(mins)
 const visit=scope==='visit'
 const windows=rule?.windows?.map(parse)??(visit?(policy.winter&&[12,1,2].includes(+date.slice(5,7))?[parse(policy.winter)]:policy.holiday&&(dayOf(date)===0||jpDays.has(date))?[parse(policy.holiday)]:normal?[normal]:[]):policy[scope]?[parse(policy[scope])]:[])
 const holidayGap=['solaria','stage','aeonk','itoaeon','markis','praliva','daimyo','bayside'].includes(p.id)&&['12-31','01-01','01-02'].includes(date.slice(5))
 const stale=!rule&&(policy.through&&date>policy.through||holidayGap||policy.shift&&date>calendarData.holidays.to||p.extra?.hours?.at&&!missing(p.extra.hours)&&date>addDays(p.extra.hours.at,rules.fresh.official))
 const blocked=rule?.status==='partial'?'partial':rule?.status==='closed'||(!rule&&closed(p,date))?'closed':''
 const status=blocked||(stale?'stale':windows.length?'scheduled':'unknown')
 const info={status,blocked:!!blocked,windows,last:visit?policy.last:0,source:rule||(!visit?policy:p.extra?.hours)||policy}
 if(cache.size>=128)cache.clear()
 cache.set(key,info)
 return info
}
// Urgent care, from the city page: one window per kind of day. One that runs past midnight carries into the next date.
function clinicWindow(clinic,date){
 const r=plan.kids?clinic:{...clinic,...clinic.adult},md=date.slice(5),dow=dayOf(date)
 const w=md>='12-31'||md<='01-03'?r.newyear:dow===0||jpDays.has(date)?r.holiday:dow===6&&r.sat||md>='08-13'&&md<='08-15'&&r.obon||dow!==6&&r.weekday
 if(!w)return null
 const [a,b]=w.split('-').map(mins)
 return [a,b>a?b:b+1440]
}
function clinicDay(clinic,date){
 const c=calendarData.clinics,own=clinicWindow(clinic,date),eve=clinicWindow(clinic,addDays(date,-1))
 const windows=[...eve?.[1]>1440?[[0,eve[1]-1440]]:[],...own?[own]:[]]
 const stale=date>addDays(c.at,rules.fresh.official)||date>calendarData.holidays.to
 return {status:!windows.length?'off':stale?'stale':'scheduled',blocked:!windows.length,windows,last:0,source:c}
}
// Minutes until p takes people in: 0 while it does. Infinity when nothing within a week.
function nextOpening(p,date=today,at=nowJST()){
 for(let i=0;i<8;i++){
  const x=dayInfo(p,addDays(date,i)),w=x.blocked?null:x.windows.find(([a,b])=>i?a>0:b>at)
  if(w)return i*1440+Math.max(i?w[0]:w[0]-at,0)-(i?at:0)
 }
 return Infinity
}
// For a child: places with paediatrics first, then whichever takes people in soonest. The dentist is for teeth.
function clinicOrder(a,b){
 const rank=p=>{const c=calendarData.clinics.places[p.id];return [+!!c?.dental,+(plan.kids&&!c?.pediatric),c?nextOpening(p):Infinity]}
 const x=rank(a),y=rank(b)
 return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]||0
}
function resolveAvailability(p,date,arrival,departure,scope='visit'){
 const info=dayInfo(p,date,scope)
 if(info.blocked||!info.windows.length)return info
 const start=arrival%1440,end=departure-arrival+start
 for(const [a,b] of info.windows){
  if(start<a)return {...info,status:'early',blocked:true,next:a}
  if(start>=b)continue
  if(info.last&&start>b-info.last)return {...info,status:'last',blocked:true}
  if(end<=b)return info
 }
 return {...info,status:'late',blocked:true}
}
function windowOf(p,date){return dayInfo(p,date).windows[0]||null}
function outside(r){return resolveAvailability(r.p,r.date,r.arrive,r.leave).blocked}
// short: a list row leaves out the word "hours" when the times are there.
function hoursLabel(p,date=plan.date,short=false){
 const info=dayInfo(p,date)
 if(info.blocked)return tr(reasons[info.status])
 const list=info.windows.map(([a,b])=>clock(a)+'–'+clock(b)+(info.last?' · '+tr('最終入場|최종 입장|Last entry|最晚入场')+' '+clock(b-info.last):''))
 const title=calendarData.clinics?.places[p.id]?'診療時間|진료 시간|Clinic hours|诊疗时间':'利用時間|이용시간|Hours|开放时间'
 return [info.status!=='scheduled'?tr(reasons[info.status]):short&&list.length?'':tr(title),...list].filter(Boolean).join(' · ')
}
function hoursPanel(p){
 const info=dayInfo(p,plan.date)
 const source=info.source
 const label=f=>f?.source?.startsWith('https:')?`<a target="_blank" rel="noopener" href="${f.source}">${tr('出典|출처|Source|来源')} · ${f.at}</a>`:''
 return `<div class="dayHours"><strong>${md(plan.date)} · ${hoursLabel(p)}</strong> ${label(source)}
 ${['food','loan','kuten'].filter(k=>plan.kids||k!=='loan').map(k=>{
  const x=dayInfo(p,plan.date,k)
  if(!x.windows.length&&!ruleFor(p,plan.date,k))return ''
  return '<p>'+tr({food:'飲食店|식당|Dining|餐饮',loan:'ベビーカー貸出|유모차 대여|Stroller loan|婴儿车租借',kuten:'くうてん|쿠텐|Kuten|餐厅街'}[k])+' · '+(x.blocked?tr(reasons[x.status]):x.windows.map(w=>w.map(clock).join('–')).join(', '))+' '+label(x.source)+'</p>'
 }).join('')}
 ${p.id==='canal'&&plan.kids?'<p>'+tr('3歳・20kgの境界、在庫、年末の貸出時間は要確認|만 3세·20kg 경계, 재고 및 연말 대여시간은 현장 확인|Confirm age 3, weight of 20 kg, stock and holiday loan hours|满3岁、20公斤、库存与节日租借时间请现场确认')+'</p>':''}
 </div>`
}
function visitAlerts(rows){
 return rows.map(r=>{
  const x=resolveAvailability(r.p,r.date,r.arrive,r.leave)
  if(x.status==='scheduled')return ''
  return '<p class="warn">'+name(r.p)+' · '+tr(reasons[x.status])+(x.blocked?' · '+hoursLabel(r.p,r.date):'')+'</p>'
 }).join('')
}
function nextChoices(){
 if(moving())return `<p class="lead"><span class="badge cond">${tr(movingLabel)}</span></p><p>${tr('使える時間が2時間より短いため、行き先は入れていません。|쓸 수 있는 시간이 2시간보다 짧아 방문지를 넣지 않았어요.|Less than two hours are free, so no stops are planned.|可用时间不足2小时，因此没有安排地点。')}</p>`+(plan.date===today?restOfToday(false,true):'')
 const options=[],now=plan.date===today
 const check=update=>withPlan({...plan,pick:'',...update},()=>{
  const trip=recommend()
  return trip.stops.length&&(!plan.focus||trip.usingFocus)?trip.stops[0]:null
 })
 const waitLimit=90
 for(let delta=15;delta<=waitLimit&&mins(startOf())+delta<1440;delta+=15){
  const start=clock(mins(startOf())+delta),p=check(setStart(start))
  if(p){options.push(`<button data-laterstart="${start}">${start} ${tr('出発|출발|start|出发')} · ${name(p)}</button>`);break}
 }
 if(plan.area){
  const p=check({area:0})
  if(p)options.push(`<button data-widearea>${tr('全エリア|전체 권역|All areas|全部区域')} · ${name(p)}</button>`)
 }
 // Today the way on is tomorrow's own day, below.
 if(!options.length&&!now){
  for(let i=1;i<=7;i++){
   const date=addDays(plan.date,i)
   if(days[date])continue
   const start=clock(Math.min(mins(plan.start)+30,1439))
   const p=check({date})||check({date,start})
   const departure=p&&check({date})?plan.start:start
   if(p){options.push(`<button data-nextdate="${date}" data-depart="${departure}">${md(date)} ${departure} ${tr('新しい日程|새 일정|New day|新行程')} · ${name(p)}</button>`);break}
  }
 }
 const s=mins(startOf()),dusk=rules.breaks.dusk[+![11,12,1,2].includes(+plan.date.slice(5,7))]
 const why=!now?'':plan.until&&mins(plan.until)-s<rules.flight.minDay?tr('帰着期限まで時間が足りません。|귀가 마감까지 시간이 부족해요.|Too little time before you have to be back.|距离返回时间不足。'):
  s>=dusk?tr('遅い時間のため、今から行ける場所がありません。|늦은 시간이라 지금 갈 수 있는 곳이 없어요.|It is late, and no place fits from now.|时间已晚，现在没有合适的地点。'):''
 // One line of reason: why it is empty today, else the settings nothing matched.
 return (why?`<p class="lead">${why}</p>`:'<p class="warn">'+[md(plan.date),plan.walkOnly?tr('徒歩のみ|도보만|Walking only|仅步行'):'' ,startOf(),tr(areas[plan.area]),plan.rain?tr('屋内|실내|Indoors|室内'):'',plan.mustN?tr(tags.n):'',plan.mustR?tr(tags.r):'',plan.until,plan.focus&&db[plan.focus]?hoursLabel(db[plan.focus]):'',tr('条件を満たすコースがありません|조건과 운영시간을 충족하는 코스가 없어요|No matching route at this time|当前条件下无可用路线')].filter(Boolean).join(' · ')+'</p>')+options.join(' ')+(now?restOfToday(false,true):'')
}
// Confidence in one fact on a visit date. A: seen on site, B: venue publication,
// C: out of date or conditions unclear (shown as 확인 필요), D: no source or conflicting (never used automatically).
function grade(p,key,date){
 const facility=p.facilities?.[key],f=facility||p.extra?.[key]
 if(!f)return 'D'
 const source=facility?f.u||p.urls?.[0]:f.source
 if(!source||!f.at||f.conflict||f.by==='conflict'||evidence.conflicts.includes(p.id+'.'+key))return 'D'
 const field=['field','observation','interview'].includes(facility?f.by:f.kind)
 if(date>addDays(f.at,rules.fresh[field?'field':'official'])||f.s==='unknown'||f.s==='cond'&&!f.note)return 'C'
 return field?'A':'B'
}
const factKeys=['hours','n','d','meal']
const doubtful=(p,date)=>factKeys.filter(k=>{const f=p.facilities?.[k]||p.extra?.[k];return f&&!missing(f)&&['C','D'].includes(grade(p,k,date))})
// Recommended group: each core fact is known, or was looked for and is missing from the official pages.
// Everything else is found by search only. A place the family chose is never filtered out.
const coreFacts=['hours','closed','n','d','meal','age']
const notStated='公式案内に記載なし'
// Looked for and not published: recorded, but no more doubtful than a fact nobody wrote down.
const missing=f=>f.s==='unknown'&&!!f.note?.startsWith(notStated)
function recorded(p,k){
 if(k==='hours'&&calendarData.policies[p.id]||k==='closed'&&p.closed!==undefined)return true
 const f=p.facilities?.[k]||p.extra?.[k]
 return !!f&&(f.s!=='unknown'||missing(f))
}
const recommendable=p=>coreFacts.every(k=>recorded(p,k))
function zoneOff(p){
 const z=evidence.zones
 if(!z?.off.length)return false
 const inside=Object.entries(z.zones).filter(([,c])=>distance(p,{point:c})<=z.radius).map(([id])=>id)
 return inside.length>0&&inside.every(id=>z.off.includes(id))
}
function autoVisit(p,date){
 if(p.id!==plan.focus&&(!recommendable(p)||zoneOff(p)))return false
 const x=dayInfo(p,date)
 if(p.extra?.hours&&grade(p,'hours',date)==='D')return false
 if(x.blocked||x.status==='stale'&&['science','umi'].includes(p.id))return false
 if(['12-31','01-01','01-02'].includes(date.slice(5))&&x.status==='stale')return false
 // Unknown exhibition or shop hours cannot justify a timed booking.
 return x.windows.length>0||(!indoor.has(p.id)&&!['stage','noko','abura','rakusui','library','castle','tocho'].includes(p.id))||p.kind==='observation'
}
// A place as the family would find it, arriving in some minutes: open, hours nobody has confirmed, or closed.
function visitNow(p,minutes,scope='visit'){
 const at=(plan.date===today?nowJST():mins(plan.start))+minutes,date=addDays(plan.date,Math.floor(at/1440))
 let x=resolveAvailability(p,date,at,at+10)
 if(scope!=='visit'&&!x.blocked)x=resolveAvailability(p,date,at,at+10,scope)
 return {state:x.blocked?'closed':x.status==='scheduled'?'open':'check',status:x.status,date,at:at%1440}
}
// When a closed place opens next. Left out where the hours of that day are not confirmed.
function opensAt(p,{date,at}){
 for(let i=0;i<=7;i++){
  const d=addDays(date,i),x=dayInfo(p,d),w=x.blocked?null:x.windows.find(([a])=>i||a>at)
  if(!w)continue
  if(x.status!=='scheduled')return ''
  const day=d===today?tr('今日|오늘|today|今天'):d===addDays(today,1)?tr('明日|내일|tomorrow|明天'):md(d),t=clock(w[0])
  return tr(`${day} ${t} に開きます|${day} ${t}에 열어요|Opens ${day} at ${t}|${day} ${t} 开放`)
 }
 return ''
}
const openWords={open:['ok','営業中|열림|Open|开放中'],check:['cond','時間は要確認|시간 확인 필요|Check hours|时间待确认'],closed:['off','時間外|닫힘|Closed now|未开放']}
const openBadge=s=>`<span class="badge ${openWords[s][0]}">${tr(openWords[s][1])}</span>`
function breakAvailable(p,leg){
 const at=(leg.start??(plan.date===today?nowJST():mins(plan.start)))+Math.ceil(leg.min/2)
 return !resolveAvailability(p,addDays(plan.date,Math.floor(at/1440)),at,at+10).blocked
}
// A ?hotel= link never overwrites a saved trip. It asks first.
function hotelBanner(){
 const stay=pendingHotel||pendingZone
 return carryBanner()+(stay?`<div class="notice"><p>${tr('出発地|출발 기준|Starting point|出发地')} · <b>${name(stay)}</b></p>
 <div class="tools"><button data-usehotel>${tr('変更する|출발지 변경|Change start|修改出发地')}</button><button data-stayput>${tr('今のまま|기존 일정 유지|Keep mine|保留原行程')}</button></div></div>`:'')
}
// No inbox exists yet, so both buttons promise only what they do: copy text.
const copyReport='訂正文をコピー|신고 문구 복사|Copy report|复制反馈'
function reportButton(p){return `<button data-report="${p.id}">${tr(copyReport)}</button>`}
