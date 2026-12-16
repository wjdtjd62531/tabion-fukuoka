const icons = {
  care: '<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 4v6m-3-3h6"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  rain: '<path d="M6 16a4 4 0 0 1 0-8h1a5 5 0 1 1 9.5 2H18a3 3 0 1 1 0 6h-1m-8 2-1 3m5-4-1 3m5-2-1 3"/>',
  sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4"/>',
  reset: '<path d="M3 12a9 9 0 1 1 2.65 6.36M3 12V6m0 6h6"/>',
  stroller: '<path d="M2 4h2a2 2 0 0 1 2 2l1 6h14a6 6 0 0 1-6 6h-4a4 4 0 0 1-4-4v-2m6 0V5a8 8 0 0 1 8 7"/><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/>',
  bottle: '<path d="m13 7 1.2-1.2.5-2.2a1.5 1.5 0 0 1 2.5-.7l3.9 3.9a1.5 1.5 0 0 1-.7 2.5l-2.2.5L17 11m-6-3 5 5m-4-7 6 6M9.8 9.1l-6.9 6.8a2.6 2.6 0 0 0 0 3.7l1.5 1.5a2.6 2.6 0 0 0 3.7 0l6.8-6.9M7 12l2 2m-4 0 1.5 1.5"/>',
  food: '<path d="M3 13h18a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7ZM8 4l1 5m7-5-1 5M12 3v5m-5 14h10"/>',
  bench: '<path d="M4 6h16v7H4zM2 16h20M5 16v5m14-5v5M6 13v3m12-3v3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  route: '<circle cx="6" cy="18" r="2"/><path d="M9 18h8a4 4 0 0 0 0-8H7a3 3 0 0 1 0-6h4"/><circle cx="15" cy="4" r="2"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M13 5h6v6m0-6-8 8m6 0v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5"/>',
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}
icons.calendar='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18"/>';
icons.globe='<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>';
Object.assign(icons,{
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
 share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4m-7.6 6.8 7.6 4.4"/>',
 sos:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6m5.6 5.6 3.6 3.6m0-12.8-3.6 3.6m-5.6 5.6-3.6 3.6"/>',
 home:'<path d="M3 11 12 3l9 8M5 9.5V21h14V9.5"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4m6 4-2-4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 planner:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13 7 4 4"/>',
 trash:'<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
 bag:'<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
});
const $=s=>document.querySelector(s), langs=['ja','ko','en','zh'];
const jstDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
let today=jstDate()
function refreshDay(){
 const date=jstDate()
 if(date===today||document.hidden)return
 today=date
 defaults.date=date
 if(entered)render()
}
document.addEventListener('visibilitychange',refreshDay)
window.addEventListener('pageshow',refreshDay)
const defaults={interest:'any',mustR:false,mealId:'',until:'',mustN:false,buggy:false,walkOnly:false,pause:false,sibling:-1,delays:{},age:2,needs:['n','s','r'],area:0,date:today,rain:false,short:false,start:'09:30',napAt:'13:00',napMin:90,feed:180,base:''};
let storage=true, state={}, view=entered?3:4, filter='course', map, current, timer;
try{state=JSON.parse(localStorage.getItem('tabion.v1'))||{}}catch{storage=false}
if(!state||typeof state!=='object')state={};
const hint=new URLSearchParams(location.search).get('lang')||(typeof state.lang==='string'&&state.lang)||navigator.language.slice(0,2);
let lang=Math.max(0,langs.indexOf(hint.toLowerCase().split('-')[0]));
const tr=s=>{const parts=s.split('|');return lang===3?(parts[3]??zh[parts[0]]??parts[2]??parts[0]):parts[lang]??parts[0]}
const name=p=>lang===3?(p.type==='pin'?'我的起点':zhNames[p.id]||p.names[2]||p.names[0]):p.names[lang];
const clone=o=>JSON.parse(JSON.stringify(o));
// Real calendar dates only (rejects 2026-02-31), within the date input's range.
const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&d<='2099-12-31'&&!isNaN(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
const addDays=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
// Settings that belong to the family rather than to one day's route; a new day starts from these.
const familyOf=p=>({...defaults,interest:p.interest,mustR:p.mustR,until:p.until,mustN:p.mustN,buggy:p.buggy,walkOnly:p.walkOnly,pause:p.pause,sibling:p.sibling,age:p.age,needs:p.needs,start:p.start,napAt:p.napAt,napMin:p.napMin,feed:p.feed,base:p.base,short:p.short});
// Stored data comes from this browser, but old versions or edits can leave odd values: sanitize like a shared link.
const restore=o=>{try{return {...defaults,...sanitize(o||{})}}catch{return {...defaults}}};
let plan, days={}, progress={}, undoStack=[], mode=state.mode==='today'?'today':'plan';
let saved=new Set((Array.isArray(state.saved)?state.saved:[]).filter(id=>Object.hasOwn(db,id)));
const tags={n:'授乳室|수유실|Nursing',s:'ベビーカー貸出|유모차 대여|Stroller loan',f:'持ち込み食|지참 식사|Packed food',r:'休憩スペース|휴식 공간|Rest space',d:'おむつ替え|기저귀 교환|Changing table'};
const glyph={n:'bottle',s:'stroller',f:'food',r:'bench',d:'care'};
const areas=['おまかせ|자동 추천|Suggested','博多周辺|하카타 주변|Hakata','大濠・六本松|오호리·롯폰마쓰|Ohori & Ropponmatsu','百道浜|모모치하마|Momochi','海の中道|우미노나카미치|Uminonakamichi','天神|텐진|Tenjin'];
const ages=['0–1','2–3','4–6','7+'];
const ageLabel=()=>plan.age===3?tr('7歳〜|7세 이상|7+ yr'):ages[plan.age]+tr('歳|세| yr');
// Usual closure on a date: weekly day, official yearly or dated closures, nth weekday, month end.
// Holiday shifts are not computed; their notes show in the place detail.
function closed(p,date){
 // Callers like stops.some(closed) pass an index as the second argument: only a date string counts.
 if(typeof date!=='string')date=plan.date;
 const d=new Date(date+'T12:00:00Z'),wd=d.getUTCDay(),md=date.slice(5),c=p.closures||{};
 const override=ruleFor(p,date)
 if(override)return ['partial','closed'].includes(override.status)
 const off=p.extra?.closed?.value
 if(off===date||off?.startsWith('weekly:')&&off.slice(7).split(',').includes(String(wd)))return true
 if(!eligibleDay(p,date))return true;
 if(weeklyOff(p,date))return true;
 if(c.off?.some(r=>{const [a,b=a]=r.split('~'),v=a.length>5?date:md;return a<=b?v>=a&&v<=b:v>=a||v<=b}))return true;
 if(c.nth&&wd===c.nth[0]&&c.nth[1].includes(Math.ceil(d.getUTCDate()/7)))return true;
 if(c.monthEnd){const last=addDays(date,1).endsWith('-01');if(last&&wd!==0||d.getUTCDate()===1&&wd===1)return true}
 return false;
}
const closedText='通常は休館日です。例外は公式サイトでご確認ください。|통상 휴관일입니다. 예외 개관은 공식 안내를 확인하세요.|Usually closed on this day. Check exceptions with the venue.';
const tip='開館日・貸出条件は公式サイトでご確認ください。|운영일과 대여 조건은 공식 사이트에서 확인하세요.|Check opening dates and loan terms with the venue.';
const unknown='子育て設備は未確認です。|육아 편의시설 정보는 미확인입니다.|Family facilities have not been verified.';
// tabion.v1 keeps lang, plan and saved as before; days, progress, undo and mode are added alongside.
// The active day is always kept in days under its own date.
function persist(){
 days[plan.date]=snapshot(plan);
 try{localStorage.setItem('tabion.v1',JSON.stringify({lang:langs[lang],plan,saved:[...saved],days,progress,undo:undoStack,mode}))}
 catch{storage=false;statusMessage(tr('この端末では保存できません|이 기기에서 저장할 수 없어요|Storage unavailable'))}
}
// Short notice at the bottom. With undo it stays longer; the undo button also stays in the itinerary toolbar.
function statusMessage(msg,withUndo=false){
 const el=$('#status');
 if(!el?.append)return; // headless check (check.mjs) has no live DOM
 clearTimeout(timer);
 el.innerHTML='';el.append(msg);
 if(withUndo&&undoStack.length){const b=document.createElement('button');b.dataset.undo='';b.textContent=tr(undoLabel);el.append(b)}
 timer=setTimeout(()=>el.textContent='',withUndo?7000:2800);
}
const undoLabel='元に戻す|되돌리기|Undo';
const snapshot=p=>Object.fromEntries(shareKeys.map(k=>[k,p[k]??null]));
function pushUndo(extra={}){
 undoStack.push({plan:snapshot(plan),days:clone(days),...extra});
 if(undoStack.length>10)undoStack.shift();
}
function undo(){
 const u=undoStack.pop();
 if(!u)return;
 remember();
 plan=restore(u.plan);days=u.days||{};
 for(const [d,p] of Object.entries(u.progress||{}))progress[d]??=p;
 persist();view=0;render();
 statusMessage(tr('元に戻しました|되돌렸어요|Undone')+' · '+md(plan.date)+' · '+changeText());
}
// Keep island trips separate. Each group follows a plausible visiting order.
const districts=[[],['hakata','canal','kushida','faam','aikuru'],['ohori','art','science'],['museum','tower','momochi'],['marine','umi']];
districts.push(['solaria','mitsukoshi','central','brick','daimyo'].filter(id=>db[id]));
const corridors=[...districts.slice(1),['hakata','canal','faam','ohori','art','science'],['science','art','ohori','museum','tower','momochi'],['hakata','canal','museum','tower'],['hakata','lalaport'],['faam','bayside'],['zoo','science','art']];
const distance=(a,b)=>Math.hypot((a.point[0]-b.point[0])*111,(a.point[1]-b.point[1])*92.7);
const rainReady=p=>indoor.has(p.id)&&!['no','na'].includes(p.extra?.rain?.s)&&!p.extra?.rain?.conflict
const ageBlocked=p=>p.extra?.age?.value==='preschool'&&(plan.age===3||plan.sibling===3)
const strollerBlocked=p=>plan.buggy&&['no','na'].includes(p.extra?.stroller?.s)
const condition='条件付き|조건부|Conditional';
const unmatched='未確認|미확인|Unknown';
const confirmed='設備あり|시설 확인|Listed';
const restricted='対象外|대상 아님|Ineligible';
const absent='なし|없음|Not available';
// 2 listed, 1 conditional, 0 none or unknown, -1 not for this age.
function level(p,k){
 const f=p.facilities[k];
 if(f?.s!=='yes'&&f?.s!=='cond')return 0;
 if(f.ages&&!f.ages.includes(youngest()))return -1;
 return f.s==='cond'?1:2;
}

// One window per venue, deliberately conservative on seasonal opening days.
function usualWindow(p,date){
 const v=p.extra?.hours?.value
 if(!v)return null
 let [a,b]=v.split('-')
 const d=new Date(date+'T12:00:00Z'),weekend=[5,6].includes(d.getUTCDay())
 if(p.extra.hours.kind==='official'&&weekend&&(p.id==='faam'||p.id==='art'&&d.getUTCMonth()>=6&&d.getUTCMonth()<=9))b='20:00'
 if(p.extra.hours.kind==='official'&&p.id==='umi'&&d.getUTCMonth()>=2&&d.getUTCMonth()<=9)b='17:30'
 if(p.extra.hours.kind==='official'&&p.id==='solaria'&&([0,6].includes(d.getUTCDay())||jpDays.has(date)))a='10:00'
 if(p.id==='machiya'&&p.extra.hours.kind==='official'&&d.getUTCMonth()>=6&&d.getUTCMonth()<=8){a='09:30';b='17:30'}
 return [mins(a),mins(b)]
}
const labels={
 care:'診療科|진료과|Departments',amenities:'子供用品|아동 용품|Kids amenities',extension:'追加情報|추가 정보|Additional details',
 guide:'観光案内|관광 안내|Tourist information',
 crib:'ベビーベッド|아기 침대|Crib',rail:'ベッドガード|침대 가드|Bed rail',bath:'ベビーバス|아기 욕조|Baby bath',
 toilet:'共用トイレ|공용 화장실|Shared toilet',lift:'エレベーター|엘리베이터|Lift',steps:'段差|단차|Steps',stairs:'階段|계단|Stairs',
 stroller:'ベビーカー通行|유모차 접근|Stroller access',heat:'離乳食の温め|이유식 가열|Baby food heating',chair:'子供椅子|아동 의자|High chair',
 family:'家族室|가족 객실|Family room',booking:'予約|예약|Booking',fees:'料金|요금|Fees',hours:'営業時間|운영시간|Hours',
 crowd:'混雑|혼잡|Crowding',age:'年齢制限|연령 제한|Age limits',meal:'食事|식사|Dining',water:'調乳|분유 준비|Formula prep',
 indoor:'屋内|실내|Indoors',rain:'雨天|우천|Rain',route:'経路|이동 동선|Route',closed:'休館|휴관|Closures'
}
const originLabels={official:'公式|공식|Official',legacy:'既存資料|기존 자료|Existing source',public:'公開資料|공개 자료|Public',estimate:'推定|추정|Estimate',interview:'聞き取り|인터뷰|Interview',observation:'現地観察|현장 관찰|Observation',conflict:'情報不一致|정보 불일치|Conflict'}
const stateLabels={yes:confirmed,no:absent,cond:condition,unknown:unmatched,na:'該当なし|해당 없음|N/A'}
function cite(f){
 const link=f.source?.startsWith('https:')?`<a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels[f.kind])} ↗</a>`:tr(originLabels[f.kind])+' '+f.source
 return link+' · '+f.at+(f.survey?' · '+tr('調査|조사|Field date')+' '+f.survey:'')
}
function evidencePanel(p){
 let html=p.address?`<p lang="ja">${p.names[0]} · ${p.address}</p><small>${cite(p)} · <a href="${p.geo}" target="_blank" rel="noopener">${p.geo.includes('gsi.go.jp')?'国土地理院 · ':''}${tr('概略位置|대략적 위치|Approx. location')} ↗</a></small>`:''
 for(const [key,label] of Object.entries({...tags,...labels})){
  const list=evidence.history[p.id+'.'+key]
  if(!list||Object.hasOwn(tags,key)&&list.length===1)continue
  html+=`<div class="ev"><b>${tr(label)}</b> ${evidence.conflicts.includes(p.id+'.'+key)?tr(originLabels.conflict):''}${list.map(f=>`<p>${tr(stateLabels[f.s]||unmatched)} · ${['age','closed'].includes(key)?'':f.value||''} ${f.note?tr(f.note):''}</p><small>${cite(f)}</small>`).join('')}</div>`
 }
 for(const [key,f] of Object.entries(p.extra||{})){
  if(!key.startsWith('x_')&&!key.startsWith('route:'))continue
  const list=evidence.history[p.id+'.'+key]
  html+=`<div class="ev">${f.conflict?tr(originLabels.conflict):''}${list.map(x=>`<p><b>${x.title?tr(x.title):name(byId(x.to))+' · '+x.value+tr(perMin)}</b> · ${tr(stateLabels[x.s])} · ${tr(x.note)}</p><small>${cite(x)}</small>`).join('')}</div>`
 }
 const missing=['stroller','heat','steps','lift','chair','hours','fees','booking'].filter(k=>!p.extra?.[k])
 return html+(missing.length?`<small>${tr(unmatched)} · ${missing.map(k=>tr(labels[k])).join(', ')}</small>`:'')
}
function stayPanel(){
 const b=baseOf()
 if(!b)return ''
 const near=Object.values(db).filter(p=>p!==b&&distance(b,p)<=2&&!closed(p)).sort((p,q)=>distance(b,p)-distance(b,q))
 const close=near.filter(p=>['spot','park'].includes(categoryOf(p))).slice(0,2)
 const dining=near.find(isFood)
 if(dining&&!close.includes(dining))close.push(dining)
 for(const k of ['n','d','r']){
  const p=near.find(x=>level(x,k)===2)
  if(p&&!close.includes(p))close.push(p)
 }
 return `<details class="stay"><summary>${icon('home')} ${name(b)} · ${tr('設備と周辺|시설과 주변 장소|Amenities and nearby')}</summary>
 ${b.type==='hotel'?'<ul class="facts">'+facts(b)+'</ul>'+evidencePanel(b)+foodPanel(b):''}
 <p>${tr('直線2km以内・営業時間を確認|직선 2km 이내 · 운영시간 확인 필요|Within 2 km straight line · verify hours')}</p>
 ${close.map(p=>`<button data-place="${p.id}">${name(p)} · ${distance(b,p).toFixed(1)} km ${badges(p)}</button>`).join('')||tr(unmatched)}</details>`
}
function helpLinks(){
 return `<div class="help"><a href="tel:119">${tr('救急・消防|구급·소방|Ambulance / fire')} 119</a>
 <a href="tel:05038162787">${tr('旅行相談|관광 문의|Visitor help')} 050-3816-2787</a>
 <small><a target="_blank" rel="noopener" href="https://www.japan.travel/en/plan/hotline/">JNTO ↗</a> · 2026-12-14 · EN/KO/ZH · 24h</small></div>`
}
function moreSettings(){
 return `<details class="more"><summary>${tr('帰着時刻・移動・きょうだい|귀가 시각·이동·여러 자녀|Return time, mobility and siblings')}</summary>
 <label class="field">${tr('帰着期限（当日）|귀가 마감 (당일)|Return by (same day)')}<input type="time" name="until" value="${plan.until}"></label>
 <label class="field">${tr('もう一人の年齢（下の子を基準）|다른 자녀 연령 (어린 쪽 기준)|Sibling age (pace of youngest)')}<select name="sibling"><option value="-1">—</option>${ages.map((a,i)=>`<option value="${i}" ${plan.sibling===i?'selected':''}>${a}</option>`).join('')}</select></label>
 ${Object.entries({buggy:'ベビーカー持参（移動に余裕）|유모차 지참 (이동 여유 추가)|Bringing stroller (extra travel time)',walkOnly:'徒歩のみ（各区間1.5km以内）|도보만 (구간별 1.5km 이내)|Walk only (max 1.5 km per leg)',pause:'2か所ごとに30分休憩|두 곳마다 30분 식사·휴식|30 min meal / rest after every two stops'}).map(([k,v])=>`<label><input type="checkbox" name="${k}" ${plan[k]?'checked':''}>${tr(v)}</label>`).join('')}</details>`
}
const youngest=()=>plan.sibling>=0?Math.min(plan.age,plan.sibling):plan.age
const emptyReason='条件に合うコースがありません。時間・エリア・必須条件を確認してください。|조건에 맞는 일정이 없습니다. 시간·지역·필수 조건을 확인하세요.|No matching trip. Check times, area and requirements.'
function constraints(day){
 const issues=[]
 if(plan.until&&day.end>mins(plan.until))issues.push(tr('帰着期限超過|귀가 마감 초과|Late return'))
 if(plan.walkOnly&&[...day.rows.map(r=>r.leg),day.home].some(l=>l&&!l.walking))issues.push(tr('徒歩範囲外|도보 범위 초과|Beyond walking range'))
 for(const r of day.rows){
  if(r.meal?.id==='marine-reilly'){
   const last=[12,1,2].includes(Number(r.date.slice(5,7)))?945:975
   if(r.arrive>last||r.leave<675)issues.push(name(r.meal)+' · '+tr(r.meal.note))
  }
  const visit=resolveAvailability(r.p,r.date,r.arrive,r.leave)
  if(visit.blocked)issues.push(name(r.p)+' · '+tr(reasons[visit.status])+(visit.windows.length&&!['partial','closed'].includes(visit.status)?' · '+hoursLabel(r.p,r.date):''))
  if(plan.rain&&!rainReady(r.p))issues.push(name(r.p)+' · '+tr('屋内要確認|실내 여부 확인 필요|Indoor access unverified|室内待确认'))
  if(r.meal){
   const dining=resolveAvailability(r.p,r.date,r.leave-45,r.leave,r.meal.floor?.includes('くうてん')?'kuten':'food')
   if(dining.blocked)issues.push(name(r.meal)+' · '+tr(reasons[dining.status]))
  }
  if(ageBlocked(r.p))issues.push(name(r.p)+' · '+tr(r.p.extra.age.note))
  if(strollerBlocked(r.p))issues.push(name(r.p)+' · '+tr('ベビーカー不可|유모차 이용 불가|No stroller access'))
  if(plan.mustR&&level(r.p,'r')!==2)issues.push(name(r.p)+' · '+tr('休憩場所要確認|휴식 공간 확인 필요|Check rest space'))
  if(plan.mustN&&level(r.p,'n')!==2)issues.push(name(r.p)+' · '+tr('授乳室要確認|수유실 확인 필요|Check nursing room'))
 }
 return issues
}


const appealPoints=(p,i)=>{
 const now=new Set([plan.rain?'rain':'dry','age'+youngest(),...plan.needs]);
 if(!i&&!plan.base)now.add('first');
 return (appeal[p.id]||[]).reduce((n,[when,v])=>when.split(' ').every(w=>now.has(w))?n+v:n,0);
};
const mins=s=>+s.slice(0,2)*60+ +s.slice(3);
// Times past midnight carry a next-day mark.
const clock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+(m>=1440?tr('（翌日）| (다음 날)| (+1 day)'):'');
// A private point is stored locally as a bounded numeric pair. Strip it when sharing.
function privatePoint(id){
 if(typeof id!=='string'||!/^pin:33[.]\d{5},130[.]\d{5}$/.test(id))return null
 const [lat,lng]=id.slice(4).split(',').map(Number)
 if(lat<33.428||lat>33.738||lng<130.12||lng>130.576)return null
 return {point:[lat,lng],id,names:['指定地点','내 출발지','My start point'],type:'pin'}
}
let picker=null
function pickBase(){
 dialog.innerHTML=`<div class="top"><h2>${tr('地図で出発地を指定|지도에서 출발지 선택|Pick a start point')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr('地図を動かし、中央を出発地にします。この地点は共有リンクに含まれません。経路検索時にはGoogleに送信されます。|지도를 움직여 가운데에 출발지를 맞추세요. 이 좌표는 공유 링크에서 제외됩니다. 길찾기를 열면 Google에 전달됩니다.|Move the map to center your start. Coordinates are omitted from shared links and sent to Google when you open directions.')}</p>
 <div id="pickMap"></div><p id="coords"></p>
 <button class="wide primary" data-setpoint>${tr('中央を出発・帰着地に|가운데를 출발·귀가 지점으로|Start and end here')}</button>`
 openDialog()
 const bounds=[[33.428,130.12],[33.738,130.576]]
 picker=L.map('pickMap',{minZoom:11,maxZoom:16,maxBounds:bounds,attributionControl:false}).setView(baseOf()?.point||db.hakata.point,14)
 const tile=L.imageOverlay('fukuoka-city.webp',bounds)
 tile.on('error',()=>{if(picker){$('[data-setpoint]').disabled=true;$('#coords').textContent=tr('地図を読み込めません。登録場所を選択してください|지도 로딩 실패. 등록 장소를 선택하세요|Map unavailable. Choose a listed place.')}}).addTo(picker)
 L.imageOverlay('fukuoka-map.webp',[[33.548,130.305],[33.647,130.467]]).addTo(picker)
 L.control.attribution({prefix:false}).addTo(picker).addAttribution('OpenFreeMap · OpenMapTiles · © OpenStreetMap')
 const coordinates=()=>{const c=picker.getCenter();$('#coords').textContent=c.lat.toFixed(5)+','+c.lng.toFixed(5)}
 picker.on('move',coordinates);coordinates()
}
const baseOf=()=>privatePoint(plan.base)||db[plan.base]||lodgings.find(h=>h.id===plan.base)||null;
// Walking metres from the OSRM table, or straight line × 1.3 where the table has no entry.
const metres=(a,b)=>a===b?0:Number.isFinite(walk(a.id,b.id))?walk(a.id,b.id):Math.round(distance(a,b)*1300);
// Design values until timed on site: stroller walk 50 m/min; transit 15 min access + 2.5 min/km.
// line: no road-network distance for this pair, so m is straight line × 1.3.
function legInfo(a,b){
 const m=metres(a,b), known=legs.find(l=>l.a===a.id&&l.b===b.id||l.a===b.id&&l.b===a.id);
 const timed=a.extra?.['route:'+b.id]
 if(timed?.value)return {m,walking:m<=1500&&!known,line:!Number.isFinite(walk(a.id,b.id)),known,min:timed.value,estimate:false,timed}
 const walking=m<=1500&&!known, line=!Number.isFinite(walk(a.id,b.id));
 return {m,walking,line,known,min:(known?.min??(walking?Math.ceil(m/50):Math.round(15+m/400)))+(plan.buggy?(walking?5:10):0),estimate:true};
}
// Clock times for a route from the start time, plus feeding and nap checks.
// pos is the stop an event is listed after (-1 before the first stop).
function schedule(stops){
 const base=baseOf(), rows=[];
 let t=mins(plan.start), prev=base;
 for(const p of stops){
  const leg=prev&&prev!==p?legInfo(prev,p):null;
  if(leg){leg.start=t;t+=leg.min}
  // date: the calendar day of arrival, so stops after midnight are checked against the next day's closures.
  const arrive=t;
  const meal=p.food?.find(f=>f.id===plan.mealId)
  const pause=meal?45:plan.pause&&rows.length%2===1?30:0,delay=plan.delays[p.id]||0
  rows.push({p,leg,meal,pause,delay,arrive,leave:t+=(stay[p.id]||60)+pause+delay,date:addDays(plan.date,Math.floor(arrive/1440))});
  prev=p;
 }
 const home=base&&stops.length&&base!==stops.at(-1)?legInfo(stops.at(-1),base):null;
 if(home)home.start=t;
 const end=t+(home?home.min:0), events=[];
 const after=at=>rows.findLastIndex(r=>r.arrive<=at);
 const fits=p=>youngest()<2?level(p,'n')===2:level(p,'f')===2||isFood(p);
 if(plan.feed&&rows.length)for(let at=mins(plan.start)+plan.feed;at<rows.at(-1).leave;at+=plan.feed){
  const near=rows.find(r=>r.arrive<=at&&at<=r.leave&&fits(r.p));
  events.push({type:'feed',at,ok:!!near,place:near?.p,pos:near?rows.indexOf(near):after(at)});
 }
 // Only the part of the nap inside the trip (start → back) is judged. Transfers and stroller walks count as nap time;
 // other visits overlapping it are listed. A nap wholly before the start or after the end is left out.
 let nap='off';
 if(plan.napMin&&rows.length){
  const a=mins(plan.napAt),b=a+plan.napMin,s=mins(plan.start),inTrip=Math.max(0,Math.min(b,end)-Math.max(a,s));
  const overlap=r=>Math.max(0,Math.min(b,r.leave)-Math.max(a,r.arrive));
  if(!inTrip)nap='outside';
  else{
   const clash=rows.filter(r=>!napOk.has(r.p.id)&&overlap(r)>0),busy=clash.reduce((n,r)=>n+overlap(r),0);
   nap=busy>inTrip/2?'clash':inTrip<plan.napMin?'partial':'ok';
   const at=Math.max(a,s);
   events.push({type:'nap',at,end:Math.min(b,end),ok:nap!=='clash',status:nap,inTrip,busy,clash:clash.map(r=>r.p),
    feeds:events.filter(e=>e.type==='feed'&&e.at>=a&&e.at<b).map(e=>e.at),pos:after(at)});
  }
 }
 return {rows,home,end,events,nap};
}
function coverage(stops){
 return plan.needs.map(k=>{
  const best=Math.max(...stops.map(p=>level(p,k)));
  return {k,best,places:stops.filter(p=>level(p,k)===best&&best!==0)};
 });
}
let previous=[], choices=[], settingsOpen=null;
const pcPage=!!document.querySelector('link[href="pc.css"]');
document.addEventListener('toggle',e=>{if(e.target.matches?.('details.box'))settingsOpen=e.target.open},true);
const routeTitle='コース編集|일정 편집|Edit route';
const backToAuto='自動提案に戻す|자동 추천으로 돌아가기|Use suggested trip';
const noDistance='一部区間の徒歩距離を確認できません。手動で並べ替えてください。|일부 구간의 도보 거리 자료가 없어 직접 순서를 정해야 해요.|Walking distance unavailable for some stops. Reorder manually.';
const walk=(a,b)=>walkingMetres[walkingIds.indexOf(a)]?.[walkingIds.indexOf(b)]??Infinity;
const km=m=>Number.isFinite(m)?(m/1000).toFixed(1)+' km':'—';
const totalWalk=ids=>ids.slice(1).reduce((sum,id,i)=>sum+walk(ids[i],id),0);
const custom=()=>Array.isArray(plan.manual)&&plan.manual.length&&plan.manual.every(id=>Object.hasOwn(db,id));
const maxManual=8;
function fillGaps(ids,allow,excluded=[]){
 const route=ids.slice();
 if(!allow||ids.length<2||plan.short)return route;
 const cap=Math.min(maxManual,ids.length+2);
 while(route.length<cap){
  const gaps=coverage(route.map(id=>db[id])).filter(c=>c.best<2);
  let best=null;
  for(const id of walkingIds){
   const p=db[id];
   if(!autoVisit(p,plan.date)||ageBlocked(p)||strollerBlocked(p)||plan.mustR&&level(p,'r')!==2||plan.mustN&&level(p,'n')!==2||route.includes(id)||excluded.includes(id)||closed(p)||(plan.rain&&!rainReady(p)))continue;
   const benefit=gaps.reduce((n,c)=>{
    const value=level(p,c.k);
    return n+(value>0&&value>c.best?(c.best<=0?5:1):0);
   },0);
   if(!benefit)continue;
   for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i],left=walk(a,id),right=walk(id,b);
    const detour=left+right-walk(a,b);
    if(constraints(schedule([...route.slice(0,i),id,...route.slice(i)].map(x=>db[x]))).length)continue;
    if(!Number.isFinite(detour)||detour>2000||Math.min(left,right)>1500)continue;
    const score=benefit*3000-detour;
    if(!best||score>best.score)best={score,id,i};
   }
  }
  if(!best)break;
  route.splice(best.i,0,best.id);
 }
 return route;
}
// At most six intermediate stops. Compare complete routes, including suggested breaks.
function shortest(ids,allow,excluded){
 if(!Number.isFinite(totalWalk(ids))||ids.length<3)return ids.slice();
 const original=fillGaps(ids,allow,excluded);
 const baseline=coverage(original.map(id=>db[id]));
 let best=ids.slice(),cost=constraints(schedule(original.map(id=>db[id]))).length?Infinity:totalWalk(original);
 function visit(order,remaining){
  if(!remaining.length){
   const path=[ids[0],...order,ids.at(-1)];
   const complete=fillGaps(path,allow,excluded);
   if(baseline.some(({k,best})=>best>0&&!complete.some(id=>level(db[id],k)>=best)))return;
   const candidate=schedule(complete.map(id=>db[id]))
   if(candidate.end>=1440||constraints(candidate).length)return
   const m=totalWalk(complete);
   if(m<cost){cost=m;best=path}
   return;
  }
  for(const id of remaining)visit([...order,id],remaining.filter(x=>x!==id));
 }
 visit([],ids.slice(1,-1));
 return best;
}
function manualTrip(){
 const ids=fillGaps(plan.manual,plan.assist,plan.omit);
 const stops=ids.map(id=>db[id]),checks=coverage(stops);
 const missing=checks.filter(c=>c.best<=0).map(c=>c.k);
 const links=stops.map(p=>{
  const m=new Map();
  for(const {k} of checks){
   if(level(p,k)>0)continue;
   const q=stops.filter(x=>level(x,k)>0&&walk(p.id,x.id)<=1500).sort((a,b)=>walk(p.id,a.id)-walk(p.id,b.id))[0];
   if(q)m.set(q,[...(m.get(q)||[]),k]);
  }
  return m;
 });
 const added=ids.filter(id=>!plan.manual.includes(id));
 const why=added.length?tr('設備を補う立ち寄り先：|가족 조건에 맞춰 추가한 곳 · |Added for your family · ')+added.map(id=>name(db[id])).join(' · '):
 tr('指定した順番で巡ります。|직접 정한 순서대로 방문해요.|Your chosen visiting order.');
 return {stops,checks,missing,links,why,options:[],key:ids.join(',')};
}
function routeNotes(stops,day){
 const ids=stops.map(p=>p.id);
 const issues=constraints(day);
 const shut=day.rows.filter(r=>closed(r.p,r.date)).map(r=>r.p);
 if(custom()||day.end>=1440){
  const wet=stops.filter(p=>plan.rain&&!rainReady(p));
  if(shut.length)issues.push(tr('通常休館日：|정기 휴관일 · |Usually closed · ')+shut.map(name).join(' · '));
  if(wet.length)issues.push(tr('雨天のため要確認：|우천 시 방문 확인 · |Check rainy-day access · ')+wet.map(name).join(' · '));
  if(custom()&&ids.length>(plan.short?2:[2,3,4,4][youngest()]))issues.push(tr('指定した場所を優先し、推奨件数を超えています。|직접 지정한 장소가 권장 방문 수보다 많아요.|Your selection exceeds the suggested stop count.'));
 }
 if(day.end>=1440)issues.push(tr('日付をまたぐ日程です。翌日の訪問先は翌日の休館日で判定しています。|자정을 넘는 일정이에요. 다음 날 방문지는 다음 날 휴관일로 표시했어요.|This trip runs past midnight. Next-day stops are checked against next-day closures.'));
 // Unknown windows remain advisory.
 for(const r of day.rows){
  const info=dayInfo(r.p,r.date)
  if(['stale','unknown'].includes(info.status))issues.push(name(r.p)+' · '+tr(reasons[info.status]))
  if(r.meal)issues.push(name(r.meal)+' · '+tr('店舗の注文時間は要確認|매장 주문 마감시간은 별도 확인|Check individual last orders|请确认点餐时间'))
 }
 if(day.rows.some(r=>!windowOf(r.p,r.date)&&r.leave>17*60))issues.push(tr('17時以降の滞在があります。営業時間は未登録のため、各施設でご確認ください。|17시 이후 체류가 있어요. 영업시간은 등록돼 있지 않으니 시설에 확인하세요.|Some visits run past 17:00. Opening hours aren’t stored; check with each venue.'));
 // Walking total counts only legs shown as walks; transit legs are listed apart, without station or transfer walking.
 const all=[...day.rows.map(r=>r.leg),day.home].filter(Boolean),walks=all.filter(l=>l.walking),rides=all.filter(l=>!l.walking);
 const sum=a=>a.reduce((n,l)=>n+l.m,0),lined=all.some(l=>l.line);
 return `${issues.map(s=>`<p class="warn">${s}</p>`).join('')}
 ${all.length?`<div class="distance">${walks.length?tr('徒歩区間 |도보 구간 |Walking legs ')+walks.length+' · '+tr('合計 約 |합계 약 |total ≈ ')+km(sum(walks)):tr('徒歩区間なし|도보 구간 없음|No walking legs')}
 ${rides.length?`<br>${tr('公共交通・タクシー推奨 |대중교통·택시 권장 |Transit or taxi ')}${rides.length}${tr('区間 · 推定距離 約 |구간 · 추정 거리 약 | legs · estimated distance ≈ |段 · 估计距离 ')}${km(sum(rides))} <span class="aside">${tr('（徒歩合計に含めません）|(도보 합계에 포함 안 함)|(not counted as walking)')}</span>`:''}
 <small>${tr('距離はOSRM徒歩ネットワークによる推定。駅までの歩き・乗り換え・段差は含みません|걷는 거리는 OSRM 도보 경로로 추정했어요. 역까지의 거리, 환승과 단차는 반영되지 않아요|Distances are OSRM walking-network estimates, without station access, transfers or steps')}${lined?tr('。一部区間は直線距離×1.3の推定です|. 일부 구간은 직선거리×1.3 추정이에요|. Some legs are straight line × 1.3'):''} · <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">OSRM</a> / <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">${tr('地図の修正|지도 수정|Fix map')}</a></small></div>`:''}`;
}
// Small local pools keep the subset search bounded as the directory grows.
const groupsByArea=[[],[],[],[],[],[]]
for(const p of Object.values(db).filter(p=>['park','spot'].includes(p.type))){
 const centers=['hakata','ohori','tower','marine','solaria'].map(id=>db[id]).filter(Boolean)
 const zone=centers.map(c=>distance(c,p)),nearest=Math.min(...zone)
 const close=Object.values(db).filter(q=>q!==p&&(!q.type||['spot','park'].includes(q.type))&&distance(q,p)<1.8)
   .sort((a,b)=>distance(a,p)-distance(b,p)).slice(0,2)
 const group=[p.id,...close.map(q=>q.id)]
 groupsByArea[0].push(group)
 if(nearest<2.4)groupsByArea[zone.indexOf(nearest)+1].push(group)
}
function recommend(){
 if(custom())return manualTrip();
 const {short,area,rain,needs}=plan,age=youngest();
 const themed=destinations.some(([key])=>key===plan.interest);
 const limit=short?2:Math.min([2,3,4,4][age],themed?3:4);
 const focus=Object.hasOwn(db,plan.focus)?db[plan.focus]:null;
 const eligible=p=>autoVisit(p,plan.date)&&p.type!=='medical'&&(!plan.mustR||level(p,'r')===2)&&(!plan.mustN||level(p,'n')===2)&&!ageBlocked(p)&&!strollerBlocked(p)&&!closed(p)&&(!rain||rainReady(p));
 const nearbyGroups=groupsByArea[area]
 const usingFocus=focus&&eligible(focus)&&(!area||nearbyGroups.some(g=>g.includes(focus.id))||districts[area].includes(focus.id));
 const groups=area?[districts[area],...nearbyGroups]:[...corridors,...nearbyGroups];
 if(usingFocus&&!area&&!groups.some(g=>g.includes(focus.id)))groups.push([focus.id]);
 const unique=new Map();
 // Compare the whole trip first, then local support, age, walking burden and variety.
 function rate(stops){
  if(usingFocus&&!stops.includes(focus))return;
  const key=stops.map(p=>p.id).join(',');
  if(unique.has(key))return;
  const checks=coverage(stops);
  const missing=checks.filter(c=>c.best<=0).map(c=>c.k);
  let score=-1000*missing.length-60*checks.filter(c=>c.best===1).length;
  if(stops.some(likes))score+=90
  // Anchor a theme in the first activity and leave room for nearby family facilities.
  if(themed)score+=(likes(stops[0])?38:0)+stops.filter(likes).length*30
  if(age===1&&stops.includes(db.anpan))score+=35
  const links=[];
  stops.forEach((p,i)=>{
   const near=stops.filter(q=>q!==p&&distance(p,q)<=1.5).sort((a,b)=>distance(p,a)-distance(p,b));
   const nearby=new Map();
   for(const {k,best} of checks){
    if(best<1)continue;
    if(level(p,k)>0){score+=2;continue}
    const support=near.find(q=>level(q,k)>0);
    if(!support){score-=age===0?6:3;continue}
    if(!nearby.has(support))nearby.set(support,[]);
    nearby.get(support).push(k);
   }
   links.push(nearby);
   if(i)score-=distance(stops[i-1],p)*(short||age===0?5:1.6);
   score+=(!rain&&!indoor.has(p.id)?7:0)+appealPoints(p,i)+(likes(p)?18:0);
  });
  score+=stops.length*9-16*Math.max(0,stops.filter(p=>!indoor.has(p.id)).length-1);
  const base=baseOf();
  if(base)score-=(distance(base,stops[0])+distance(stops.at(-1),base))*(short||age===0?5:1.6);
  const day=schedule(stops)
  if(constraints(day).length||day.end>=1440)return
  score-=day.rows.filter(r=>dayInfo(r.p,r.date).status!=='scheduled').length*22
  if(plan.buggy)score-=stops.filter(p=>p.extra?.stroller?.s!=='yes').length*4
  score-=30*day.events.filter(e=>!e.ok).length;
  if(missing.includes('f'))score-=26;
  unique.set(key,{stops,score,checks,missing,links,key});
 }
 for(const group of groups){
  const pool=group.map(id=>db[id]).filter(Boolean).filter(eligible);
  for(let mask=1;mask<2**pool.length;mask++){
   const stops=pool.filter((p,i)=>mask&(1<<i));
   if(stops.length>limit)continue;
   if(stops.length>1&&stops.some((p,i)=>i&&distance(p,stops[i-1])>6))continue;
   rate(stops);
  }
 }
 const ranked=[...unique.values()].sort((a,b)=>Number(b.stops.some(likes))-Number(a.stops.some(likes))||b.score-a.score);
 const top=ranked[0];
 if(!top)return {stops:[],options:[],focus,usingFocus:false,missing:[],checks:[],links:[],why:tr(emptyReason),key:''}
 const options=[top];
 for(const r of ranked){
  if(options.length>=3||r.missing.length>top.missing.length)break;
  if(options.every(o=>r.stops.some(p=>!o.stops.includes(p))))options.push(r);
 }
 const winner=options.find(o=>o.key===plan.pick)||top;
 const featured=winner.stops.find(p=>!indoor.has(p.id));
 const meal=needs.includes('f')&&winner.stops.find(p=>level(p,'f')>0);
 const why=rain?tr('雨の日は屋内を中心に。移動中の雨にご注意ください。|실내 위주로 골랐어요. 장소 사이에서는 비에 대비하세요.|Indoor stops first. Transfers may be exposed to rain.'):
 featured?name(featured)+tr('で外の時間も楽しめます。|에서 야외 활동을 즐겨보세요.| · Enjoy some time outdoors.'):
 tr('お子さんのペースで巡りましょう。|아이의 속도에 맞춰 둘러보세요.|Explore at your child’s pace.');
 const reason=meal?tr('持参した食事は||Packed food at ')+name(meal)+tr('で。利用条件をご確認ください。|에서 지참 식사가 가능해요. 이용 조건을 확인하세요.|. Check restrictions.') :why;
 return {...winner,why:reason,options,focus,usingFocus};
}
const heartTitle=id=>saved.has(id)?tr('保存を解除|저장 해제|Unsave'):tr('保存する|저장하기|Save');
function photoCredit(id){
 const source=commons[id]
 return photos[id]?'写真提供：福岡市'+(id==='abura'?' · 撮影者：Fumio Hashimoto':id==='umi'?' · lehualehua':''):source[1]+' · CC BY-SA '+source[2]
}
function photoSource(id){
 const city=photos[id], source=commons[id]
 const url=city?'https://showcase.city.fukuoka.lg.jp/photo/img'+city+'.html':'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source[0])
 const link=(href,text)=>`<a href="${href}" target="_blank" rel="noopener">${text}</a>`
 if(city)return link(url,photoCredit(id))
 return `${link(url,source[1])} · ${link('https://creativecommons.org/licenses/by-sa/'+source[2]+'/','CC BY-SA '+source[2])}`
}
function picture(p,full=false){
 const id=p.id, city=photos[id], source=commons[id];
 if(!city&&!source)return '';
 const label=photoCredit(id);

 const credit=full?photoSource(id):label;
 return `<span class="photo${city?' cityPhoto':''}"><img src="place-${id}.webp" alt=""${full?'':' loading="lazy" decoding="async"'}><span>${credit}</span></span>`;
}
const onSite='現地確認|현장 확인|Checked on site';
const badges=p=>[...p.tags].map(k=>`<span class="badge ${level(p,k)<2?'caution':''}">${icon(glyph[k])}${tr(tags[k])}${level(p,k)<2?' · '+tr(level(p,k)<0?restricted:condition):''}${['observation','interview','field'].includes(p.facilities[k].by)?' · '+icon('check')+tr(originLabels[p.facilities[k].by]||onSite):''}</span>`).join('');
// Each facility with its status, who confirmed it and when. Older than 180 days fades as "recheck".
function facts(p){
 const status=stateLabels;
 return Object.entries(p.facilities).map(([k,f])=>{
  const old=f.at&&(Date.parse(today)-Date.parse(f.at))/864e5>180;
  const source=originLabels[f.by]|| (f.by==='field'?onSite:f.by==='report'?'利用者からの情報|이용자 제보|Visitor report':'公式案内による|공식 안내 기준|From official info');
  const url=f.u||p.urls[0];
  return `<li class="${old?'stale':''}">${icon(glyph[k])}<span>${tr(tags[k])}</span><b>${tr(status[f.s]||unmatched)}${level(p,k)<0?' · '+tr(restricted):''}</b>
  ${f.note?`<small class="note">${tr(f.note)}</small>`:''}
  <small>${f.survey?cite(f):tr(source)}${f.at&&!f.survey?' · '+tr('確認 |확인 |Checked ')+f.at:''}${(f.u||!f.by)&&url?` · <a href="${url}" target="_blank" rel="noopener">${tr('出典|출처|Source')}</a>`:''}${old?' · '+tr('再確認が必要|재확인 필요|Needs rechecking'):''}</small></li>`;
 }).join('')+Object.keys(tags).filter(k=>!p.facilities[k]).map(k=>`<li class="unknown">${icon(glyph[k])}<span>${tr(tags[k])}</span><b>${tr(unmatched)}</b><small>${tr('未確認です。現地でご確認ください。|미확인 정보예요. 현장에서 확인하세요.|Not verified. Check on site.')}</small></li>`).join('');
}
const highlights={
 shika:'海沿いの島歩き|해안 따라 섬 산책|Island coastline',noko:'季節の花と博多湾|계절 꽃과 하카타만|Seasonal flowers and bay views',
 umi:'広い園内で外遊び|넓은 공원에서 야외 놀이|Outdoor play in a spacious park',
 island:'池のまわりを散策|연못 주변 산책|A pond-side walk',odo:'海辺でひと休み|바닷가 산책|Seaside stroll',
 imazu:'家族で体を動かす公園|가족 야외 활동|Outdoor recreation',seinan:'湖畔の遊び場|호숫가 놀이 공간|Lakeside play area',
 hibaru:'子ども広場で遊ぶ|어린이 광장|Children’s play area',abura:'山の自然に触れる|산속 자연 체험|Explore the mountainside',
 zoo:'動物や植物の観察|동물과 식물 관찰|Discover wildlife and plants',bayside:'港の風景を楽しむ|항구 풍경 감상|Harbour views',
 kushida:'博多の伝統に触れる|하카타 전통 문화|Hakata heritage',momochi:'海辺の散歩|해변 산책|Beach walk'
};
const detailText=p=>p.info?tr(p.info):[highlights[p.id]&&tr(highlights[p.id]),p.extra?.care?.note&&tr(p.extra.care.note),p.tags?tr('設備は詳細へ|시설 조건은 상세에서 확인|Open for facility terms'):tr(unknown)].filter(Boolean).join(' · ');
const mapLabel='地図で見る|지도에서 보기|View map';
function card(p,i,when,date=plan.date){
 return `<article>${i?`<b class="number">${i}</b>`:''}
 <button class="open" data-place="${p.id}">${picture(p)}<span class="text">${when?`<span class="clock">${when}</span>`:''}<strong>${name(p)}</strong>
 ${closed(p,date)?`<small class="warn">${tr(closedText)}</small>`:''}
 <small>${hoursLabel(p,date)}</small><small>${detailText(p)}</small><span class="badges">${badges(p)}</span></span></button>
 <button class="heart" data-save="${p.id}" aria-label="${heartTitle(p.id)} · ${name(p)}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button></article>`;
}
function settings(){
 // Phones start folded. The PC page folds so the itinerary shows first;
 // the regular wide layout keeps settings and itinerary side by side. A manual toggle is kept until reload.
 const open=settingsOpen??(innerWidth>760&&!pcPage);
 return `<details class="box" ${open?'open':''}><summary>${icon('sliders')}${tr('家族の設定|가족 설정|Family settings')}<span><b id="familyInfo">${summary()}</b> ${icon('chevron')}</span></summary>
 <form><p>${tr('選択すると自動で更新します。|선택할 때마다 일정을 다시 계산해요.|Your plan updates as you choose.')}</p>
 <fieldset><legend>${tr('お子さんの年齢|아이 나이|Child’s age')}</legend><div class="segments">${ages.map((a,i)=>`<label><input type="radio" name="age" value="${i}" ${plan.age===i?'checked':''}><span>${i===3?tr('7歳〜|7세 이상|7+'):a+tr('歳|세|')}</span></label>`).join('')}</div></fieldset>
 ${interestField()}
 <label class="field">${tr('お出かけ日|방문일|Visit date')}<input type="date" required name="date" value="${plan.date}" min="${plan.date<today?plan.date:today}" max="2099-12-31"></label>
 <small>${tr('日付ごとに保存されます。別の日を選んでも今の日程は消えません。|날짜별로 저장돼요. 다른 날짜를 골라도 지금 일정은 지워지지 않아요.|Each date is saved. Picking another date keeps this one.')}</small>
 <label class="field">${lodgings.length?tr('宿・出発地|숙소·출발지|Stay or start'):tr('出発・帰着地点|출발·귀가 지점|Start and end point')}<select name="base"><option value="">${tr('指定しない|지정 안 함|Not set')}</option>
 ${privatePoint(plan.base)?`<option selected value="${plan.base}">${name(baseOf())} · ${plan.base.slice(4)}</option>`:''}
 ${lodgings.length?`<optgroup label="${tr('宿|숙소|Stays')}">${lodgings.map(h=>`<option value="${h.id}" ${plan.base===h.id?'selected':''}>${name(h)}</option>`).join('')}</optgroup>`:''}
 <optgroup label="${tr('登録スポット（宿ではありません）|등록 장소 (숙소 아님)|Listed places (not stays)')}">${Object.values(db).map(p=>`<option value="${p.id}" ${plan.base===p.id?'selected':''}>${name(p)}</option>`).join('')}</optgroup></select></label>
 <button type="button" data-pickbase>${icon('pin')}${tr('地図で出発地を指定|지도에서 직접 지정|Pick on map')}</button>
 <small>${lodgings.length?tr('宿を選ぶと、出発と帰りの移動も時間に入ります。|숙소를 고르면 출발·귀가 이동도 시간에 넣어요.|With a stay set, travel to and from it is included.'):
  tr('宿のデータはまだありません。近くの登録スポットを出発・帰着地点にすると、往復の移動も時間に入ります。|숙소 데이터는 아직 없어요. 가까운 등록 장소를 출발·귀가 지점으로 정하면 오가는 이동도 시간에 넣어요.|No stays are listed yet. Pick a nearby listed place as your start and end point to include travel to and from it.')}</small>
 ${custom()?`<small>${tr('エリアを変えると自動提案に戻ります。|지역을 변경하면 자동 추천으로 돌아가요.|Changing area replaces your custom route.')}</small>`:''}
 <label class="field">${tr('エリア|지역|Area')}<select name="area">${areas.map((s,i)=>`<option value="${i}" ${plan.area===i?'selected':''}>${tr(s)}</option>`).join('')}</select></label>
 <label><input type="checkbox" name="short" ${plan.short?'checked':''}>${tr('移動を少なく（最大2か所）|짧은 일정 (최대 2곳)|Short trip (up to 2 stops)')}</label>
 ${moreSettings()}
 <details class="more"><summary>${tr('授乳・昼寝・出発時刻|수유·낮잠·출발 시각|Feeds, naps and start time')}</summary>
 <fieldset><legend>${tr('一日のリズム|하루 리듬|Daily rhythm')}</legend>
 <label class="field">${tr('出発時刻|출발 시각|Start time')}<input type="time" required name="start" value="${plan.start}"></label>
 <label class="field">${tr('お昼寝の開始|낮잠 시작|Nap starts')}<input type="time" required name="napAt" value="${plan.napAt}"></label>
 <label class="field">${tr('お昼寝の長さ|낮잠 길이|Nap length')}<select name="napMin">${napLengths.map(v=>`<option value="${v}" ${plan.napMin===v?'selected':''}>${v?v+tr(perMin):tr(noneLabel)}</option>`).join('')}</select></label>
 <label class="field">${tr('授乳・食事の間隔|수유·식사 간격|Feeding interval')}<select name="feed">${feedGaps.map(v=>`<option value="${v}" ${plan.feed===v?'selected':''}>${v?v/60+tr('時間|시간| h'):tr(noneLabel)}</option>`).join('')}</select></label>
 </fieldset></details>
 <details class="more" ${plan.mustN||plan.mustR?'open':''}><summary>${tr('必須・優先設備|필수·선호 시설|Facility requirements')}</summary>
 <label><input type="checkbox" name="mustN" ${plan.mustN?'checked':''}>${tr('全訪問先で授乳室必須|모든 방문지에 수유실 필수|Require nursing at every stop')}</label>
 <label><input type="checkbox" name="mustR" ${plan.mustR?'checked':''}>${tr('各施設に休憩場所必須（空席は未確認）|모든 방문지에 휴식 공간 필수 (빈자리 미확인)|Rest space at every stop (seats may be full)')}</label>

 <fieldset><legend>${tr('優先したい設備・サービス|우선하는 편의시설|Facility preferences')}</legend>
 ${Object.keys(tags).map(k=>`<label><input type="checkbox" value="${k}" name="need" ${plan.needs.includes(k)?'checked':''}>${icon(glyph[k])}${k==='f'?tr('離乳食などの持ち込み|이유식 등 지참 식사|Packed meals / baby food'):tr(tags[k])}</label>`).join('')}</fieldset>
 </details>
 <button class="primary">${icon('route')}${tr('コースを見る|추천 일정 보기|View my itinerary')}</button>
 <button type="button" data-reset>${icon('reset')}${tr('初期設定に戻す|조건 초기화|Reset preferences')}</button></form></details>`;
}
function directions(a,b){
 const place=p=>encodeURIComponent(p.type==='pin'?p.point.join(','):p.names[0]+' '+(p.address||'福岡'));
 return 'https://www.google.com/maps/dir/?api=1&origin='+place(a)+'&destination='+place(b);
}
function routeBox(){
 return `<div id="map"></div><div class="credits"><a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></div>`;
}
const schematic='点線は訪問順の目安です。実際の道順は各区間のリンクでご確認ください。|점선은 방문 순서만 표시해요. 실제 경로는 구간별 길찾기에서 확인하세요.|Dashes show visiting order only. Use each leg’s link for directions.';
function changes(stops){
 if(!previous.length)return '';
 const removed=previous.filter(p=>!stops.includes(p)),added=stops.filter(p=>!previous.includes(p));
 const row=(arr,title)=>arr.length?`<div><b>${tr(title)}</b> ${arr.map(name).join(' · ')}</div>`:'';
 return `<div class="delta">${row(removed,'外した場所|제외|Removed')}${row(added,'追加した場所|추가|Added')}${!added.length&&!removed.length?tr(previous.every((p,i)=>p===stops[i])?'訪問先は変わりません。|방문지는 그대로예요.|Same stops.':'訪問順を変更しました。|방문 순서가 바뀌었어요.|Visit order changed.') :''}</div>`;
}
const perMin='分|분| min', about='約|약 |≈ ', estimated='（推定）| (추정)| (est.)';
const napLengths=[0,60,90,120], feedGaps=[0,120,180,240], noneLabel='なし|없음|None';
const sosTitle='いま必要|지금 필요해요|Need it now';
function legRow(a,b,leg,label){
 if(!leg)return '';
 const how=leg.walking?tr('徒歩|도보|Walk')+' '+km(leg.m):leg.known?tr(leg.known.via):tr('公共交通・タクシー推奨|대중교통·택시 권장|Transit or taxi advised');
 return `<a class="leg" target="_blank" rel="noopener" href="${directions(a,b)}">${icon(leg.walking?'route':'train')}<span>${label} · ${how} · ${tr(about)}${leg.min}${tr(perMin)}${leg.estimate?tr(estimated):''} ↗
 <small>${legSource(leg)}${leg.walking?'':' · '+tr('エレベーター・出口は未確認です。経路はリンク先で確認してください。|엘리베이터·출구는 미확인이에요. 링크에서 경로를 확인하세요.|Lifts and exits unverified. Check the route via the link.')}</small></span></a>${walkBreak(a,b,leg)}`;
}
// Says which distance a leg uses: road network or straight line, and that the time is an estimate.
const legSource=leg=>(leg.timed?tr(leg.timed.note)+' · '+leg.timed.survey+' · ':'')+(leg.walking?'':tr(leg.line?'推定距離 |추정 거리 |Estimated distance |估计距离 ':'道路距離 |도로 거리 |Road distance ')+km(leg.m)+' · ')+
 tr(leg.line?'直線×1.3の推定|직선×1.3 추정|Straight line × 1.3':'徒歩ネットワーク推定|보행 도로망 추정|Walking-network estimate')+
 (leg.estimate?' · '+tr('時間は目安|시간은 추정|Time estimated'):' · '+tr('時間は実測|시간 실측|Timed on site'));
function eventRows(day,pos){
 return day.events.filter(e=>e.pos===pos).map(e=>{
  const infant=youngest()<2;
  const text=e.type==='nap'?napText(e):
   e.ok?tr(infant?'授乳・ミルク|수유·분유|Feed':'食事・おやつ|식사·간식|Meal or snack')+' · '+name(e.place):
   tr(infant?'この時間の授乳室は未確認です。前後の場所で済ませましょう。|이 시간에 이용할 수유실은 미확인이에요. 앞뒤 장소에서 미리 해 두세요.|No confirmed nursing room at this time. Feed before or after.':
   'この時間の近くに座って食べられる場所が未確認です。|이 시간 근처에 앉아서 먹을 곳이 미확인이에요.|No confirmed place to sit and eat around this time.');
  return `<p class="event ${e.ok?'':'warn'}">${icon(e.type==='nap'?'moon':infant?'bottle':'food')}<span><b>${clock(e.at)}</b> ${text}</span></p>`;
 }).join('');
}
// Nap note: which visits it clashes with, a feed inside the nap, or the part outside the trip.
function napText(e){
 const span=`${clock(mins(plan.napAt))}–${clock(mins(plan.napAt)+plan.napMin)}`;
 const feed=e.feeds.length?' '+tr('授乳・食事（|수유·식사(|A feed or meal (')+e.feeds.map(clock).join(', ')+tr('）もお昼寝の時間に入ります。|)도 낮잠 시간에 들어가요.|) also falls in the nap.'):'';
 if(e.status==='clash')return tr('お昼寝|낮잠|Nap')+` ${span} · `+e.clash.map(name).join('・')+tr('の見学と|의 관람과 | overlaps by ')+e.busy+tr('分重なります。短い日程や順番の変更を検討してください。|분 겹쳐요. 짧은 일정이나 순서 변경을 고려하세요.| min. Consider a shorter trip or a new order.')+feed;
 if(e.status==='partial')return tr('お昼寝|낮잠|Nap')+` ${span} · `+tr('お出かけ中は|외출 중에는 |Only ')+e.inTrip+tr('分だけです。残りは出発前か帰宅後に。|분만 해당해요. 나머지는 출발 전이나 귀가 후에 재워 주세요.| min fall in the trip; plan the rest before you leave or after you return.')+(e.busy?` (${tr('重なる見学|겹치는 관람|Overlapping visit')}: ${e.clash.map(name).join('・')} ${e.busy}${tr(perMin)})`:'')+feed;
 const minor=e.busy?` (${tr('重なる見学|겹치는 관람|Overlapping visit')}: ${e.clash.map(name).join('・')} ${e.busy}${tr(perMin)})`:'';
 return tr('お昼寝|낮잠|Nap')+` ${span} · `+tr('移動中や散歩で寝かせられます|이동이나 산책 중에 재울 수 있어요|fits a transfer or a stroll')+minor+feed;
}
function rhythm(day){
 const feeds=day.events.filter(e=>e.type==='feed');
 const napState={ok:'✓',partial:tr('一部|일부|partly'),clash:tr('要調整|조정 필요|adjust'),outside:tr('日程外|일정 밖|outside trip')}[day.nap];
 return `<div class="rhythm">${icon('clock')}<span><b>${clock(mins(plan.start))} → ${clock(day.end)}</b>
 ${feeds.length?` · ${tr(youngest()<2?'授乳|수유|Feeds':'食事・おやつ|식사·간식|Meals')} ${feeds.filter(e=>e.ok).length}/${feeds.length}`:''}
 ${napState?` · ${tr('お昼寝|낮잠|Nap')} ${napState}`:''}
 ${day.nap==='outside'?`<small>${tr('お昼寝は出発前か帰宅後の時間帯です。|낮잠 시간은 외출 전이나 귀가 후예요.|Nap time falls before you leave or after you return.')}</small>`:''}
 <small>${tr('滞在・移動時間は目安です。混雑や乗り換えに余裕を持ってください。|이동·체류 시간은 예상치예요. 혼잡과 환승을 고려해 여유를 두세요.|Allow extra time for queues and transfers. Visit and travel times are estimates.')}</small></div>`;
}
function results(){
 const {stops,why,missing,checks,links,options,focus,usingFocus,key}=recommend();
 const day=schedule(stops), base=baseOf(), span=r=>clock(r.arrive)+'–'+clock(r.leave);
 choices=options;
 const excluded=Object.values(db).filter(p=>closed(p));
 const conditional=checks.filter(c=>c.best===1);
 return `${stayPanel()}<div class="top"><h2>${icon('route')}${custom()?tr('自分のコース|내 일정|My route'):tr('おすすめコース|추천 일정|Your itinerary')}</h2><div class="segments">
 ${['晴れ|맑음|Dry','雨|비|Rain'].map((s,i)=>`<button data-weather="${i}" aria-pressed="${+plan.rain===i}">${icon(i?'rain':'sun')}${tr(s)}</button>`).join('')}</div></div>
 ${plan.interest==='any'?'':`<p class="intent">${icon('heart')}${tr(interests[plan.interest][0])} · ${stops.filter(likes).map(name).join(' · ')||tr('条件に合う体験がありません。日付やエリアを変えてみてください。|조건에 맞는 체험이 없어요. 날짜나 지역을 바꿔 보세요.|No matching activities. Try another date or area.')}</p>`}
 ${focus?`<button class="anchor" data-unpin>${icon('pin')}${name(focus)} · ${tr('指定を解除|지정 해제|Unpin')} ${icon('close')}</button>${!usingFocus?`<p class="warn">${tr('現在の条件では、指定の場所を日程に含められません。|현재 조건에 맞지 않아 지정한 장소를 제외했어요.|The selected stop does not fit your current settings.')}</p>`:''}`:''}
 ${plan.mustN&&!custom()?'<small>'+tr('自動提案は各施設に授乳室あり|수유실이 확인된 곳만 추천해요.|Every suggested stop has a nursing room.')+'</small>':''}
 ${plan.buggy?'<small>'+tr('徒歩に5分、乗車区間に10分追加。段差は要確認|도보 5분·승차 구간 10분씩 추가. 단차 확인 필요|Added 5 min per walk and 10 per ride. Check steps.')+'</small>':''}
 ${stops.length?rhythm(day):`${nextChoices()}<button data-reset>${tr('条件をリセット|조건 초기화|Reset settings')}</button>${helpLinks()}`}
 <div class="sequence">${stops.map((p,i)=>`<button data-place="${p.id}"><b>${i+1}</b>${name(p)}</button>`).join('')}</div>
 <div class="routeTools"><button data-filter="course">${icon('map')}${tr('地図|지도 보기|Map')} · ${stops.length}${tr('か所|곳| stops')}</button>
 <button data-edit>${icon('sliders')}${tr(routeTitle)}</button>
 <button data-sos>${icon('sos')}${tr(sosTitle)}</button>
 <button data-share ${stops.length?'':'disabled'}>${icon('share')}${tr('コースを共有|일정 공유|Share trip')}</button>
 ${custom()?`<button data-auto>${tr(backToAuto)}</button>`:''}
 ${undoStack.length?`<button data-undo>${icon('reset')}${tr(undoLabel)}</button>`:''}
 ${options.length>1?`<button data-next>${icon('reset')}${tr('別のコース|다른 코스|Other trip')} ${options.findIndex(o=>o.key===key)+1}/${options.length}</button>`:''}</div>
 <details class="more support"><summary>${tr('周辺・イベント・ホテルの相談|주변 정보와 행사 · 일본어 요청 카드|Nearby places, events and Japanese phrases')}</summary>
 ${shortcut()}${familyTools(stops)}</details>
 <p class="why">${why}</p>
 ${routeNotes(stops,day)}
 ${changes(stops)}
 <div class="preview">${routeBox()}<p>${tr(schematic)}</p></div>
 ${checks.length?`<details class="coverage" ${innerWidth>760||missing.length?'open':''}><summary>${tr('コース内の設備|방문지별 편의시설|Trip facilities')}<span>${missing.length?tr('要確認 |미확인 |Check ')+missing.length:conditional.length?tr('条件付き |조건부 |Conditional ')+conditional.length:tr('設備あり|시설 확인|Listed')} ${icon('chevron')}</span></summary>
 ${checks.map(({k,best,places})=>`<div class="checkrow">${icon(glyph[k])}<span>${tr(tags[k])}</span><span class="${best<2?'limited':''}">${tr(!best&&stops.every(p=>p.facilities[k]?.s==='no')?absent:[restricted,unmatched,condition,confirmed][best+1])}</span><span>${places.length?places.map(p=>`<button data-place="${p.id}">${stops.indexOf(p)+1}. ${name(p)}</button>`).join(''):`<button data-filter="${k}">${tr('地図で探す|지도에서 찾기|Find on map')} ›</button>`}</span></div>`).join('')}
 ${conditional.length?`<small>${tr('条件付きの設備は場所名を押して利用条件をご確認ください。|조건부 시설은 장소명을 눌러 이용 조건을 확인하세요.|Tap a venue to check restrictions.')}</small>`:''}
 ${missing.length?`<p class="warn">${tr('すべての条件を確認できません。エリアや訪問日を変えてみてください。|일부 조건이 맞지 않거나 미확인이에요. 지역이나 날짜를 바꿔 보세요.|Some needs are unmet or unverified. Try another area or date.')}</p>`:''}</details>`:''}
 <div class="timeline">${base&&stops.length?`<p class="event">${icon('home')}<span><b>${clock(mins(plan.start))}</b> ${tr('出発|출발|Start')} · ${name(base)}</span></p>`+legRow(base,stops[0],day.rows[0].leg,'→ 1'):''}
 ${eventRows(day,-1)}
 ${stops.map((p,i)=>`${i?legRow(stops[i-1],p,day.rows[i].leg,`${i} → ${i+1}`):''}${card(p,i+1,span(day.rows[i]),day.rows[i].date)}
 ${activity(p,true)}
 ${(plan.mustR||day.rows[i].pause||i<stops.length-1)&&level(p,'r')===2&&p.facilities.r.note?'<p class="kidnote">'+tr(tags.r)+' · '+tr(p.facilities.r.note)+'</p>':''}
 ${day.rows[i].pause&&!day.rows[i].meal&&level(p,'r')!==2?`<p class="kidnote">${tr('休憩場所は要確認|휴식 장소 확인 필요|Check seating')} <button data-desk="3">${tr('席を聞く|앉을 곳 문의|Ask for a seat')}</button></p>`:''}
 ${day.rows[i].delay?`<small>+${day.rows[i].delay}${tr(perMin)}</small>`:''}
 ${day.rows[i].meal?`<p class="event">${tr('食事・営業時間を確認|식사 · 매장 영업시간 확인|Meal · verify restaurant hours')} · ${name(day.rows[i].meal)} · ${day.rows[i].meal.floor} +45${tr(perMin)} <button data-clearmeal>${tr('外す|제거|Remove')}</button></p>`:day.rows[i].pause?'<small>'+tr('食事・休憩30分込み（場所は要確認）|식사·휴식 30분 포함 (장소 확인 필요)|Includes 30 min meal / rest, verify facilities')+'</small>':''}
 ${[...links[i]].map(([q,ks])=>`<button class="near" data-place="${q.id}">${icon('pin')}<span>${ks.map(k=>tr(tags[k])).join(' · ')} → ${stops.indexOf(q)+1}. ${name(q)} <small>${tr('直線で約|직선 약 |Approx. ')}${Math.round(distance(p,q)*100)*10} m${tr('（徒歩距離ではありません）| · 도보 거리 아님| straight line')}</small></span></button>`).join('')}${eventRows(day,i)}`).join('')}
 ${day.home?legRow(stops.at(-1),base,day.home,`${stops.length} → ${name(base)}`)+`<p class="event">${icon('home')}<span><b>${clock(day.end)}</b> ${tr('到着|도착|Back')} · ${name(base)}</span></p>`:''}</div>
 <button class="primary" data-filter="course">${icon('map')}${tr(mapLabel)}</button>
 <p>${plan.date} · ${tr(tip)}</p>
 ${!custom()&&excluded.length?`<p>${tr('通常の休館日のため候補から除外：|정기 휴관일로 추천 제외 · |Excluded for usual closure · ')}${excluded.map(name).join(' · ')}</p>`:''}
 <p>${tr('天気は手動選択です。番号は訪問順の目安です。|날씨를 직접 선택하세요. 번호는 추천 방문 순서예요.|Select weather manually. Numbers suggest a visiting order.')}</p>`;
}
const parks=new Set(['ohori','umi','island','odo','imazu','seinan','hibaru','abura','momochi','noko'])
const categories={
 all:'全分野|전체 분류|All categories',spot:'観光・体験|관광·체험|Attractions',park:'公園・休憩|공원·휴식|Parks and rest',hotel:'宿|숙소|Hotels',
 food:'子連れの食事|가족 식사|Family dining',transport:'交通|교통|Transport',guide:'観光案内|관광 안내|Visitor information',medical:'急患診療|응급 진료|Urgent care',indoor:'屋内|실내|Indoor'
}
const categoryOf=p=>p.type||(parks.has(p.id)?'park':'spot')
const isFood=p=>p.food?.length||p.type==='restaurant'||p.extra?.meal?.s==='yes'
const matchesCategory=(p,k)=>k==='all'||(k==='food'?isFood(p):k==='guide'?p.extra?.guide?.s==='yes':k==='indoor'?indoor.has(p.id):categoryOf(p)===k)
const byId=id=>db[id]||lodgings.find(h=>h.id===id)
let category='all',pageNo=0
function directory(k){
 if(dialog.open)dialog.close()
 category=k;filter='all';searchTerm='';pageNo=0;view=1;render();window.scrollTo(0,0);$('main').scrollTop=0
}
function foodPanel(p){
 if(!p.food?.length)return ''
 return `<details class="food"><summary>${tr(categories.food)} · ${p.food.length}</summary>
 <p>${tr('営業日・年齢・アレルギーは店舗へ確認|영업일·대상 연령·알레르기는 매장에 확인하세요|Check opening dates, ages and allergens directly')}</p>
 ${p.food.map(f=>`<div class="ev">${bookLine(f,false)}<br><small>${lang?f.names[0]+' · ':''}${tr(f.note)}</small>
 <a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels.official)} · ${f.at} ↗</a>
 ${p.type==='hotel'?'':`<button data-meal="${f.id}">${tr('食事を追加（45分）|식사 추가 (45분)|Add meal (45 min)')}</button>`}</div>`).join('')}</details>`
}
function showHotel(h){
 current=h;sos=null
 dialog.innerHTML=`<div class="top"><h2>${name(h)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <button data-return="hotel">← ${tr('ホテル一覧|숙소 목록|Hotels')}</button>${venueHead(h)}<div class="bookline"><button data-desk>${tr("お願いカード|프런트 요청 카드|Ask staff")}</button>${keepButton(h)}</div><button data-desk="9">${tr(deskCards[9][0])} · 日本語</button>${foodPanel(h)}<details open><summary>${tr("宿泊条件・設備|숙박 조건과 편의시설|Policies & amenities")}</summary>${evidencePanel(h)}</details>
 <ul class="facts">${facts(h)}</ul>${reportButton(h)}
 <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.names[0]+' '+h.address)}">Google Maps ↗</a>
 <button class="primary wide" data-base="${h.id}">${tr('この宿から往復|이 숙소에서 출발하고 돌아오기|Start and end here')}</button>`
 openDialog();dialog.scrollTop=0
}
function shortcut(){
 return `<div class="quick">${['hotel','food','guide','medical'].map(k=>`<button data-directory="${k}">${tr(categories[k])}</button>`).join('')}</div>`
}
const clinicNote='小児科・受入時間を市の案内で確認。救急は119。|소아과 여부와 접수 시간을 시 안내에서 확인하세요. 긴급 시 119.|Check pediatric coverage and intake hours with the city. For emergencies call 119.'
function clinicInfo(){
 return `<p class="warn">${tr(clinicNote)} <a href="https://www.city.fukuoka.lg.jp/hofuku/chiikiiryo/kyukyuiryo-syobo/6820_2.html" target="_blank" rel="noopener">${tr('福岡市|후쿠오카시|Fukuoka City')} ↗</a></p>`
}
function catalogCard(p,i,base){
 const dist=base?`<small>${distance(base,p).toFixed(1)} km</small>`:''
 const listing=p.extra?.care||p.extra?.guide||p.extra?.crib||p.extra?.age||p.extra?.amenities
 return `<article><b class="number">${i}</b><button class="open" data-place="${p.id}">
 ${picture(p)||venueImage(p)}<span class="text"><small>${tr(categories[categoryOf(p)]||categories.food)} ${dist}</small><strong>${name(p)}</strong>
 ${lang?`<small lang="ja">${p.names[0]}</small>`:''}
 ${listing?.note?`<small>${tr(listing.note)}</small>`:''}
 ${closed(p)?`<small class="warn">${tr(closedText)}</small>`:''}
 ${p.food?.length?`<small>${tr(categories.food)} · ${p.food.length}</small>`:''}
 <span class="badges">${badges(p)}</span></span></button></article>`
}
function eligibleDay(p,date){
 const dow=new Date(date+'T12:00:00Z').getUTCDay(),md=date.slice(5)
 const nth=Math.ceil(Number(date.slice(-2))/7),last=addDays(date,7).slice(5,7)!==md.slice(0,2)
 if(p.id==='machiya'&&dow===1&&nth===4)return false
 if(['higashiplay','sannoplay','meinoplay','seinanplay'].includes(p.id)){
  if(md>='12-29'||md<='01-03')return false
  if(p.id==='higashiplay')return dow!==5||nth!==3
  if(p.id==='meinoplay')return dow!==2||!last
  if(md==='12-28')return false
  if(p.id==='sannoplay')return dow!==1||!last
  return !(dow===1&&nth===1||md>='08-13'&&md<='08-15'||md==='12-25')
 }
 if(['brick','mamor','disaster','kihin','prefart'].includes(p.id)){
  if(p.id==='disaster'&&md>='07-21'&&md<='08-31')return true
  if(dow===1||p.id==='mamor'&&dow===2||p.id==='disaster'&&dow===2&&addDays(date,7).slice(5,7)!==md.slice(0,2))return false
  if(p.id==='kihin')return md>'01-03'&&md<'12-29'
  return p.id==='prefart'||md>'01-04'&&md<'12-28'
 }
 if(p.id==='rakusui')return dow!==2||md==='05-03'||md==='05-04'
 return true
}


let searchTerm=''
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
document.addEventListener('input',e=>{
 if(e.target.id!=='findPlace'||e.isComposing)return
 const pos=e.target.selectionStart
 pageNo=0;searchTerm=e.target.value
 if(filter==='course')filter='all'
 render()
 $('#findPlace').focus({preventScroll:true})
 $('#findPlace').setSelectionRange(pos,pos)
})
document.addEventListener('compositionend',e=>{
 if(e.target.id==='findPlace')e.target.dispatchEvent(new Event('input',{bubbles:true}))
})
function explore(){
 const course=filter==='course', keys=course||filter==='all'?[]:[...filter];
 const stops=course?recommend().stops:[];
const query=searchTerm.trim().toLowerCase()
 const matches=course?stops:[...Object.values(db),...lodgings].filter(p=>matchesCategory(p,category)&&keys.every(k=>level(p,k)>0)&&[name(p),...p.names,p.address||'',...p.food.flatMap(f=>[name(f),...f.names])].join(' ').toLowerCase().includes(query))
 const base=db[dayProgress().here]||baseOf()
 if(!course&&base)matches.sort((a,b)=>distance(base,a)-distance(base,b))
 const size=12,pageCount=Math.ceil(matches.length/size)
 pageNo=Math.max(0,Math.min(pageNo,pageCount-1))
 const items=matches.slice(pageNo*size,pageNo*size+size)
 const pager=pageCount<=1?'':`<div class="pager"><button data-page="-1" ${pageNo?'':'disabled'}>← ${tr('前|이전|Previous')}</button> ${pageNo+1} / ${pageCount} <button data-page="1" ${pageNo+1<pageCount?'':'disabled'}>${tr('次|다음|Next')} →</button></div>`
 return `<section class="box"><h2>${icon('map')}${tr('地図・施設|지도·시설|Map & facilities')} · ${matches.length}</h2>
 <label class="lookup">${tr('分類|분류|Category')}<select id="category">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${category===k?'selected':''}>${tr(v)}</option>`).join('')}</select></label>
 ${category==='medical'?helpLinks()+clinicInfo():''}
 ${category==='food'?`<small>${tr('建物ごとに表示。お店は詳細へ|건물 단위로 표시합니다. 상세에서 매장을 확인하세요.|Grouped by building. Open details for restaurants.')}</small>`:''}
 <label class="lookup">${tr('施設名で検索|장소명 검색|Search places')}<input type="search" maxlength="60" id="findPlace" value="${escapeText(searchTerm)}"></label>
 ${category==='hotel'&&!lodgings.length?`<p>${tr('宿の登録なし。家族の設定で地図から選べます。|등록 숙소가 없어도 가족 설정에서 지도로 지정할 수 있어요.|No listed stays. Pick your start on the map in Family settings.')}</p>`:''}
 ${!course&&base?`<small>${name(base)} · ${tr('直線距離順|직선거리 순|By straight-line distance')}</small>`:''}
 ${course?`<button class="anchor" data-edit>${icon('sliders')}${tr(routeTitle)}</button>`:''}
 <div class="filters">${Object.entries({course:'コース|추천 일정|Itinerary',all:'すべて|전체|All',...tags}).map(([k,s])=>`<button data-filter="${k}" aria-pressed="${k===filter||keys.includes(k)}">${tr(s)}</button>`).join('')}</div>
 <p>${tr('設備を複数選ぶと、すべて揃う施設に絞り込めます。条件付き・休館日も表示します。|시설을 여러 개 고르면 모두 갖춘 장소만 남아요. 조건부·정기 휴관 장소도 표시합니다.|Choose multiple needs to match all at one venue. Includes conditional access and usual closures.')}</p>
 ${pager}${!items.length&&(course||searchTerm||category!=='all')?`<p class="warn">${tr('該当なし|검색 결과가 없어요|No results')}</p><button data-filter="all">${tr('すべて|전체 보기|Show all')}</button>`:items.length?`<div class="split"><div>${routeBox()}
 <p>${course?tr(schematic):tr('ピンはおおよその位置です。番号はリストに対応しています。|핀은 대략적인 위치이며 번호는 목록과 일치합니다.|Pins are approximate. Numbers match the list.')}</p></div>
 <div class="list">${items.map((p,i)=>(course&&i?`<a class="leg" target="_blank" rel="noopener" href="${directions(items[i-1],p)}">${icon('route')}${i} → ${i+1} · ${tr('経路検索|구간 길찾기|Directions')} ${Number.isFinite(walk(stops[i-1].id,p.id))?'· '+tr('徒歩ネットワーク|보행 도로망|Walking network')+' ≈ '+km(walk(stops[i-1].id,p.id)):''} ↗</a>`:'')+(course?card(p,i+1):catalogCard(p,i+1,base))).join('')}${pager}</div></div>`:`<p class="warn">${tr('すべての設備が揃う施設は確認できません。条件を減らすか、コース全体で探しましょう。|한곳에서 모든 조건을 확인할 수 없어요. 조건을 줄이거나 코스 전체로 찾아보세요.|No single venue matches. Remove a filter or combine stops.')}</p><button class="primary" data-combine>${tr('この条件でコースを探す|이 조건으로 코스 찾기|Plan with these needs')}</button>`}</section>`;
}
function drawMap(){
 if(!$('#map'))return;
 const course=view===0||filter==='course';
 const bounds=[[33.428,130.12],[33.738,130.576]];
 map=L.map('map',{zoomSnap:0,maxZoom:15,minZoom:9,maxBounds:bounds,scrollWheelZoom:false,attributionControl:false});
 // While the base map loads, say so instead of a blank grey box; the sharper city-centre layer waits for it
 // so the two large images don't compete for bandwidth.
 const box=$('#map');let baseReady=false;
 box.dataset.loading=tr('地図を読み込み中…|지도를 불러오는 중…|Loading map…');box.classList.add('loading');
 const own=map,done=()=>{baseReady=true;box.classList.remove('loading');if(map===own)layers()};
 L.imageOverlay('fukuoka-city.webp',bounds).on('load error',done).addTo(map);
 const detail=L.imageOverlay('fukuoka-map.webp',[[33.548,130.305],[33.647,130.467]]);
 const layers=()=>map.getZoom()>13&&baseReady?detail.addTo(map):detail.remove();
 const places=[...document.querySelectorAll(view===0?'.timeline .open':'.list .open')].map(el=>byId(el.dataset.place));
 const points=places.map(p=>p.point);
 if(!points.length){map.remove();map=null;box.hidden=true;return}
 map.fitBounds(points,{padding:[36,36],maxZoom:14});
 if(course&&points.length>1){
  L.polyline(points,{interactive:false,color:'white',weight:6}).addTo(map);
  L.polyline(points,{interactive:false,color:plan.rain?'#6344ac':'#135bb4',dashArray:'6 7',weight:4}).addTo(map);
 }
 const pins=L.layerGroup().addTo(map);
 function layoutPins(){
  layers();pins.clearLayers();
  const occupied=[],size=map.getSize();
  function blocked(point){
   const {x,y}=map.layerPointToContainerPoint(point);
   return x<17||y<17||x>size.x-17||y>size.y-17||(x<60&&y<98)||
    occupied.some(q=>Math.abs(q.x-point.x)<32&&Math.abs(q.y-point.y)<32);
  }
  places.forEach((p,i)=>{
   const origin=map.latLngToLayerPoint(p.point);
   let point=origin;
   const pos=map.layerPointToContainerPoint(origin);
   const visible=pos.x>=0&&pos.y>=0&&pos.x<=size.x&&pos.y<=size.y;
   for(let j=0;visible&&j<160&&blocked(point);j++){
    const angle=j*Math.PI/8,r=34*(1+Math.floor(j/16));
    point=origin.add([Math.cos(angle)*r,Math.sin(angle)*r]);
   }
   occupied.push(point);
   const end=map.layerPointToLatLng(point);
   if(point!==origin){
    L.polyline([p.point,end],{color:'#264d5c',weight:1.5,interactive:false}).addTo(pins);
    L.circleMarker(p.point,{radius:3,color:'#264d5c',interactive:false}).addTo(pins);
   }
   L.marker(end,{title:name(p),alt:name(p),icon:L.divIcon({html:String(i+1),className:'marker',iconSize:[30,30]})})
    .bindTooltip(name(p)).addTo(pins).on('click',()=>show(p));
  });
 }
 map.on('zoomend moveend',layoutPins);layoutPins();
}
const tabs=['旅のプラン|여행 일정|My trip','地図・施設|지도·시설|Map & facilities','保存済み|저장한 장소|Saved'];
function render(){
 if(map){map.remove();map=null}
 document.documentElement.lang=langs[lang];
 document.title='TABION · '+tr('子どもと楽しむ福岡|아이와 함께 후쿠오카|Fukuoka with kids');
 document.body.classList.toggle('guest',entered)
 document.body.classList.toggle('entry',!entered)
 $('header').innerHTML=`<div class="bar"><button class="logo" data-tab="3" ${entered?'':'disabled'}><img src="logo.png" alt="TABION"></button>
 ${entered?`<nav>${[3,0,1,2].map(i=>`<button data-tab="${i}" aria-pressed="${view===i}">${icon(['calendar','map','heart','home'][i])}${tr(['日程|일정|Trip','地図・施設|지도·시설|Map','保存|저장|Saved','ホーム|홈|Home'][i])}</button>`).join('')}</nav>`:''}
 <button id="net" class="net" hidden></button><label class="language">${icon('globe')}<select aria-label="Language" id="lang">${['日本語','한국어','English','简体中文'].map((l,i)=>`<option value="${i}" ${lang===i?'selected':''}>${l}</option>`).join('')}</select></label>${entered?`<button class="menubtn" data-menu aria-haspopup="dialog" aria-label="${tr('メニュー|전체 메뉴|Menu|菜单')}">${icon('menu')}</button>`:''}</div>${entered?guestBar():''}`;
 if(!entered){$('main').innerHTML=welcome();$('footer').innerHTML='<span id="network"></span>';network();return}
 const modes=`<div class="modes segments" role="group" aria-label="${tr('表示|보기|View')}">${[['plan','route','旅の計画|여행 계획|Plan'],['today','check','旅の当日|여행 당일|Trip day']].map(([k,ic,t])=>`<button data-mode="${k}" aria-pressed="${mode===k}">${icon(ic)}${tr(t)}</button>`).join('')}</div>`;
 const head=view===0?modes+dayBar():''
 $('main').innerHTML=view===5?plannerView():view===3?homeScreen():view===0&&mode==='today'?`${head}<section class="box today" id="result">${todayView()}</section>`:view===0?`${head}
 <div class="layout">${settings()}<section class="box" id="result">${results()}</section></div>`:
 view===1?explore():collection()
 mountFeature()
 const selectedDay=$('.daystrip [aria-pressed=true]')
 if(selectedDay){
  const rail=selectedDay.parentElement
  rail.scrollLeft=selectedDay.offsetLeft-(rail.clientWidth-selectedDay.clientWidth)/2
 }
 if(view===1||view===0&&innerWidth>760)drawMap();
 $('footer').innerHTML=`<span>${storage?tr('日程とメモはこのブラウザにのみ保存されます。|일정과 메모는 이 브라우저에만 저장돼요|Trips and notes are saved only in this browser.'):tr('保存不可|저장 불가|Storage unavailable')}</span><span id="network"></span>`;
 network();
}
const dialog=$('dialog');
dialog.addEventListener('cancel',e=>{if(lesson>=0){e.preventDefault();homeGuide(tourSteps.length)}})
document.addEventListener('keydown',e=>{if(e.target.id==='guestName'&&e.key==='Enter'&&!e.isComposing)beginGuest()})
dialog.addEventListener('close',()=>{if(kidVoice){window.speechSynthesis?.cancel();kidVoice=''}});
let draft=null,drag=null;
// Dialog content is rebuilt on every change. Keep keyboard focus on the same control (else the heading),
// re-announce the dialog's own status line, and hand focus back to the opening button on close.
let dialogFocus='',opener='';
const keyOf=el=>{const n=el?.getAttributeNames?.().find(a=>a.startsWith('data-'));return n?`[${n}="${CSS.escape(el.getAttribute(n))}"]`:el?.id?'#'+el.id:''};
function openDialog(){
 const h=dialog.querySelector('h2');
 h?.setAttribute('id','dialogTitle');h?.setAttribute('tabindex','-1');
 dialog.setAttribute('aria-labelledby','dialogTitle');
 if(!dialog.open){opener=keyOf(document.activeElement);dialog.showModal()}
 else if(!document.activeElement||document.activeElement===document.body||!dialog.contains(document.activeElement)){
  const el=dialogFocus&&dialog.querySelector(dialogFocus);
  (el&&!el.disabled?el:h)?.focus({preventScroll:true});
 }
 const live=dialog.querySelector('[role=status]'),text=live?.textContent;
 if(text){live.textContent='';setTimeout(()=>live.textContent=text,80)}
}
dialog.addEventListener('focusin',e=>dialogFocus=keyOf(e.target));
dialog.addEventListener('close',()=>setTimeout(()=>{
 const a=document.activeElement;
 if(a&&a!==document.body&&a.isConnected)return;
 const el=opener&&document.querySelector(opener),t=$('main h2');
 if(el)el.focus();else if(t){t.tabIndex=-1;t.focus()}
},0));
function editRoute(add,append=false){
 const ids=custom()?plan.manual.slice():recommend().stops.map(p=>p.id);
 draft={ids,assist:custom()?plan.assist:true,omit:custom()?[...(plan.omit||[])]:[],message:''};
 if(add&&(!custom()||!ids.includes(add))){
  if(append){if(!ids.includes(add)&&ids.length<maxManual)ids.push(add);draft.assist=false}
  else if(!custom())draft.ids=[add];
  else if(ids.length<maxManual)ids.splice(Math.max(1,ids.length-1),0,add);
  else draft.message=tr('上限は8か所です。|최대 8곳까지 지정할 수 있어요.|Select up to eight places.');
 }
 editor();
}
function editor(){
 const {ids,assist,omit,message}=draft;
 const route=fillGaps(ids,assist,omit);
 const start=tr('出発|출발|Start'),finish=tr('到着|도착|End');
 const add=tr('場所を追加|장소 추가|Add stop');
 const options=selected=>Object.values(db).filter(p=>!ids.includes(p.id)||p.id===selected)
  .sort((a,b)=>Number(saved.has(b.id))-Number(saved.has(a.id))).map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${saved.has(p.id)?'♥ ':''}${name(p)}${closed(p)?tr('（通常休館）| (정기 휴관)| (usually closed)'):''}</option>`).join('');
 const oldTop=dialog.classList.contains('editor')?dialog.scrollTop:0;
 dialog.classList.add('editor');
 dialog.innerHTML=`<div class="top"><h2>${icon('route')}${tr(routeTitle)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr('上下にドラッグして並べ替えます。場所名を押すと変更できます。|손잡이를 끌어 순서를 바꾸고, 장소명을 눌러 교체하세요.|Drag the handles to reorder. Select a name to replace a stop.')}</p>
 <div class="editList">${ids.map((id,i)=>`<div class="editRow" data-row="${i}">
 <span class="handle" data-handle="${i}">⠿</span>
 <label><b>${!i?start:i===ids.length-1?finish:tr('立ち寄り |경유 |Stop ')+i}</b><select data-replace="${i}">${options(id)}</select></label>
 <div><button data-up="${i}" ${!i?'disabled':''} aria-label="${tr('上へ|위로|Up')}">↑</button><button data-down="${i}" ${i===ids.length-1?'disabled':''} aria-label="${tr('下へ|아래로|Down')}">↓</button></div>
 <button data-remove="${i}" aria-label="${tr('削除|삭제|Remove')}">${icon('close')}</button></div>`).join('')}</div>
 ${ids.length<maxManual?`<label class="addStop">${icon('plus')}<select data-add aria-label="${add}"><option value="">${add}</option>${options()}</select></label>`:''}
 <div class="editTools"><button data-empty>${tr('最初から選ぶ|처음부터 선택|Clear list')}</button>
 <button data-locate ${ids.length<2||draft.pending?'disabled':''}>${icon('locate')}${tr('現在地から|현재 위치 기준|From here')}</button></div>
 <small>${tr('位置情報は端末内でのみ使用。選んだ場所のうち直線距離で最も近い場所を出発点にします。|위치는 기기에서만 사용해요. 선택한 곳 중 직선거리로 가장 가까운 곳부터 방문해요.|Your location stays on this device. Start with the closest selected stop by straight line.')}</small>
 <label class="assist"><input type="checkbox" data-assist ${assist?'checked':''} ${plan.short?'disabled':''}>${tr('不足する設備を途中で補う|부족한 편의시설 자동 추가|Add stops for missing facilities')}</label>
 <small>${plan.short?tr('短いコースでは自動追加はありません。|짧은 일정에서는 자동 추가하지 않아요.|Short trip mode disables extra stops.'):tr('追加は最大2か所。1か所につき徒歩の迂回は約2 kmまで。|최대 2곳, 한 곳당 도보 우회 약 2km 이내에서 찾아요.|Up to two stops, each adding at most about 2 km on foot.')}</small>
 ${route.filter(id=>!ids.includes(id)).map(id=>`<button class="suggest" data-omit="${id}">+ ${name(db[id])} · ${plan.needs.filter(k=>level(db[id],k)>0).map(k=>tr(tags[k])).join(' · ')} ${icon('close')}</button>`).join('')}
 ${omit.length?`<button data-restore>${tr('除外を取り消す|제외한 후보 복원|Restore excluded stops')}</button>`:''}
 <div class="editTools"><button data-optimize ${ids.length<3||!Number.isFinite(totalWalk(ids))?'disabled':''}>${icon('route')}${tr('経由地を最適化|경유지 순서 최적화|Optimize order')}</button>
 <b>${route.length>1?tr('全区間の徒歩ネットワーク距離 ≈ |전 구간 보행 도로망 거리 ≈ |Total walking distance ≈ ')+km(totalWalk(route)):''}</b></div>
 <small>${Number.isFinite(totalWalk(route))?tr('出発・到着を固定し、全区間をOSRM徒歩ネットワーク距離の合計で比べます。公共交通の時間・乗り換えは考慮しません。|출발·도착을 고정하고 모든 구간의 OSRM 보행 도로망 거리 합계로 비교해요. 대중교통 시간·환승은 반영하지 않아요.|With both ends fixed, compares the total OSRM walking-network distance of all legs. Transit time and transfers are not considered.'):tr(noDistance)}</small>
 <div role="status">${message}</div>
 <div class="editFoot"><button data-close>${tr('キャンセル|취소|Cancel')}</button><button class="primary" data-apply ${ids.length?'':'disabled'}>${tr('変更を適用|일정 적용|Apply route')} · ${route.length}</button></div>`;
 openDialog();
 dialog.scrollTop=oldTop;
}
function moveStop(from,to){
 if(!draft||from===to||to<0||to>=draft.ids.length)return;
 draft.ids.splice(to,0,draft.ids.splice(from,1)[0]);draft.message='';editor();
}
function locateTrip(){
 const pending=draft;
 const fail=()=>{
  if(!draft||draft!==pending||!draft.pending)return;
  draft.pending=false;draft.message=tr('現在地を取得できません。手動で出発地を選んでください。|위치를 확인할 수 없어요. 출발지를 직접 골라 주세요.|Location unavailable. Choose your start manually.');editor();
 };
 draft.pending=true;
 if(!navigator.geolocation)return fail();
 draft.pending=true;draft.message=tr('位置を確認中…|위치 확인 중…|Locating…');editor();
 navigator.geolocation.getCurrentPosition(({coords})=>{
  if(draft!==pending||!draft.pending)return;
  const here={point:[coords.latitude,coords.longitude]};
  const near=draft.ids.slice().sort((a,b)=>distance(here,db[a])-distance(here,db[b]))[0];
  if(!near||distance(here,db[near])>60)return fail();
  const order=[near,...draft.ids.filter(id=>id!==near)];
  draft.ids=shortest(order,draft.assist,draft.omit);
  draft.pending=false;
  draft.message=tr('最寄りの出発地：|가장 가까운 출발지 · |Closest start · ')+name(db[near])+tr('（直線 約 | (직선 약 | (straight line ≈ ')+km(distance(here,db[near])*1000)+')';
  editor();
 },fail,{timeout:10000,maximumAge:60000});
}
dialog.addEventListener('close',e=>{if(picker){picker.remove();picker=null}finishDrag(e);draft=null;sos=null;dayPanel=null;dialog.classList.remove('editor');if(incoming){incoming=null;clearHash()}});
// Prevent a fast handle drag from suppressing the next tap as a fling.
dialog.addEventListener('touchstart',e=>{
 if(e.cancelable&&e.target.closest('.handle'))e.preventDefault();
},{passive:false});
dialog.addEventListener('pointerdown',e=>{
 const handle=e.target.closest('[data-handle]');
 if(!handle||!draft||drag||e.button!==0||!e.isPrimary)return;
 e.preventDefault();
 handle.setPointerCapture(e.pointerId);
 const rows=[...dialog.querySelectorAll('.editRow')];
 const boxes=rows.map(row=>row.getBoundingClientRect());
 const from=+handle.dataset.handle;
 drag={rows,boxes,from,to:from,pointer:e.pointerId,start:e.clientY,y:e.clientY,scroll:dialog.scrollTop,frame:0};
 rows[from].classList.add('moving');
 dialog.classList.add('sorting');
});
function positionDrag(){
 const d=drag;
 if(!d)return;
 const {rows,boxes,from}=d;
 const offset=d.y-d.start+dialog.scrollTop-d.scroll;
 const top=boxes[from].top+offset;
 let to=0;
 while(to<rows.length-1&&top>=(boxes[to].top+boxes[to+1].top)/2)to++;
 rows[from].style.transform='translateY('+offset+'px)';
 if(to===d.to)return;
 d.to=to;
 rows.forEach((row,i)=>{
  if(i===from)return;
  const target=i>from&&i<=to?i-1:i<from&&i>=to?i+1:i;
  row.style.transform='translateY('+(boxes[target].top-boxes[i].top)+'px)';
 });
}
function scrollDrag(){
 if(!drag)return;
 drag.frame=0;
 const top=dialog.querySelector('.top').getBoundingClientRect().bottom;
 const bottom=dialog.querySelector('.editFoot').getBoundingClientRect().top;
 const before=dialog.scrollTop;
 const speed=(drag.to>0?Math.min(0,drag.y-top-36):0)+
  (drag.to<drag.rows.length-1?Math.max(0,drag.y-bottom+36):0);
 if(speed)dialog.scrollTop+=Math.max(-12,Math.min(12,speed/4));
 positionDrag();
 if(dialog.scrollTop!==before)drag.frame=requestAnimationFrame(scrollDrag);
}
dialog.addEventListener('pointermove',e=>{
 if(!drag||drag.pointer!==e.pointerId)return;
 drag.y=e.clientY;
 positionDrag();
 if(!drag.frame)drag.frame=requestAnimationFrame(scrollDrag);
});
function finishDrag(e){
 if(!drag||e.pointerId!=null&&drag.pointer!==e.pointerId)return;
 if(e.type==='pointerup'){drag.y=e.clientY;positionDrag()}
 const {from,to,rows,frame}=drag;drag=null;
 cancelAnimationFrame(frame);
 dialog.classList.remove('sorting');
 rows.forEach(row=>{row.classList.remove('moving');row.style.transform=''});
 if(e.type==='pointerup')moveStop(from,to);
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])dialog.addEventListener(event,finishDrag);
window.addEventListener('blur',finishDrag);
function editAction(d){
 const {ids}=draft;
 draft.pending=false;
 draft.message='';
 if('up'in d)return moveStop(+d.up,+d.up-1);
 if('down'in d)return moveStop(+d.down,+d.down+1);
 if('remove'in d)draft.omit.push(...ids.splice(+d.remove,1));
 if('empty'in d){draft.ids=[];draft.omit=[]}
 if('omit'in d)draft.omit.push(d.omit);
 if('restore'in d)draft.omit=[];
 if('locate'in d)return locateTrip();
 if('optimize'in d){
  const before=totalWalk(fillGaps(ids,draft.assist,draft.omit));
  draft.ids=shortest(ids,draft.assist,draft.omit);
  const after=totalWalk(fillGaps(draft.ids,draft.assist,draft.omit));
  draft.message=before===after?tr('条件を保てる範囲で最短です。|조건을 유지하는 순서 중 가장 짧아요.|Shortest while keeping these needs covered.'):km(before)+' → '+km(after);
 }
 if('apply'in d&&ids.length){
  revise({manual:ids.slice(),assist:draft.assist,omit:[...new Set(draft.omit)],focus:'',area:0});
  dialog.close();goToTrip();return;
 }
 editor();
}
function show(p){
 if(p.type==='hotel')return showHotel(p)
 current=p;sos=null;
 const href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.names[0]+' 福岡');
 dialog.innerHTML=`<div class="top"><h2>${name(p)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${lang?`<p lang="ja">${p.names[0]}</p>`:''}${picture(p,true)}${activity(p)}${familyNote(p)}
 ${p.type!=='medical'&&!custom()&&!recommend().stops.includes(p)?`<button class="wide" data-append="${p.id}">${icon('plus')}${md(plan.date)} · ${tr('今の日程に追加|현재 일정에 추가|Add to this day|加入当天行程')}</button>`:''}
 <button class="anchor" data-tips="${p.id}">${icon('heart')}${tr('旅のメモ|내 여행 메모|My travel notes')} ${icon('chevron')}</button>
 ${p.type==='medical'?'':`<div class="askRow">${[11,1,14].map(i=>`<button data-desk="${i}">${tr(deskCards[i][0])} · 日本語</button>`).join('')}</div>`}
 ${facts(p)?`<ul class="facts">${facts(p)}</ul>`:''}
 ${hoursPanel(p)}${reportButton(p)}
 ${p.closures.note?`<p>${tr('休館の例外|휴관 예외|Closure exceptions')} · ${tr(p.closures.note)}</p>`:''}
 ${p.tags.includes('s')?`<p class="warn">${tr('年齢・体重の制限や貸出状況は施設にご確認ください。|대여 가능 연령·체중과 남은 수량은 시설에 확인하세요.|Check age, weight and availability directly with the venue.')}</p>`:''}<p>${detailText(p)}</p>${photoNote[p.id]?'<p>'+tr(photoNote[p.id])+'</p>':''}
 ${p.type==='medical'?clinicInfo():''}${foodPanel(p)}${evidencePanel(p)}
 <div class="links">${p.urls.map((url,i)=>`<a target="_blank" rel="noopener" href="${url}">${tr('参考情報|참고 자료|Source')} ${i+1}${icon('external')}</a>`).join('')}</div>
 <a class="primary" target="_blank" rel="noopener" href="${href}">${icon('route')}Google Maps · ${tr('経路検索|길찾기|Directions')}</a>
 <button class="wide" data-located="${p.id}">${icon('locate')}${tr('現在地に設定|현재 위치로 설정|Set as my location')}</button>
 ${p.type==='medical'?'':`<button class="wide" data-build="${p.id}">${icon('plus')}${custom()?tr('コースに追加・編集|내 일정에 추가·편집|Add to my route'):tr('ここからコースを作る|여기서 새 일정 시작|Start a route here')}</button>
 <button class="wide" data-focus="${p.id}">${icon('pin')}${plan.focus===p.id?tr('指定を解除|지정 해제|Unpin'):tr('ここを中心にプランを作る|이곳을 중심으로 일정 짜기|Plan around this place')}</button>
 <button class="wide" data-save="${p.id}">${icon('heart')}${heartTitle(p.id)}</button>`}`;
 openDialog();
 dialog.scrollTop=0;
}
// "Need it now": from where the family is, the nearest listed places with that facility,
// using the offline distance table. Confirmed places come first, then conditional ones; unverified places are not offered.
let sos=null;
const sosNeeds={
 n:['bottle','授乳|수유|Nursing','n'],
 d:['care','おむつ替え|기저귀 교환|Nappy change','d'],
 r:['bench','休憩|휴식|Rest','r'],
 f:['food','持参の食事|지참 식사|Packed meal','f'],
 rain:['rain','雨をしのぐ|비 피하기|Get out of the rain'],
 home:['home','宿・出発地へ戻る|숙소·출발지로 돌아가기|Back to start point'],
 finish:['check','ここで今日を終える|여기서 일정 마치기|End today here']
};
const nowJST=()=>mins(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()));
const dayProgress=()=>progress[plan.date]||{done:[],here:''};
// Where the family is: an explicit choice, then visit progress, then (only on today's date in Japan) the clock.
// The clock guess is labelled as a guess; it is never treated as a real location.
function currentStop(stops,day){
 const pr=dayProgress(),done=new Set(pr.done),ids=stops.map(p=>p.id);
 // A stop index set on the open "need it now" panel (sos.here) wins over the saved choice.
 if(Number.isInteger(sos?.here)&&stops.length){const i=Math.min(Math.max(0,sos.here),stops.length-1);return {p:stops[i],i,how:'chosen'}}
 if(pr.here&&Object.hasOwn(db,pr.here))return {p:db[pr.here],i:ids.indexOf(pr.here),how:'chosen',finished:!!ids.length&&ids.every(id=>done.has(id))};
 if(!stops.length)return {p:null,i:-1,how:'first'};
 if(ids.some(id=>done.has(id))){
  const i=ids.findIndex(id=>!done.has(id));
  return i<0?{p:stops.at(-1),i:stops.length-1,how:'progress',finished:true}:{p:stops[i],i,how:'progress'};
 }
 if(plan.date===today){
  const now=nowJST(),i=day.rows.findIndex(r=>now<r.leave);
  return i<0?{p:stops.at(-1),i:stops.length-1,how:'time'}:{p:stops[i],i,how:'time'};
 }
 return {p:stops[0],i:0,how:'first'};
}
const howText={
 chosen:'自分で選んだ場所|직접 고른 현재 장소|Chosen by you',
 progress:'訪問済みの記録から|방문 완료 기록 기준|Based on visits marked done',
 time:'日本時間と予定時刻からの推定です。実際の場所と違う場合は変更してください。|현지 시각과 일정에 따라 표시한 위치예요. 실제 위치와 다르면 변경해 주세요.|Estimated from your itinerary and the local time in Japan. Update your location if needed.',
 first:'今日の日程ではないため、最初の訪問先を表示しています。|오늘 일정이 아니어서 첫 방문지를 기준으로 보여 줘요.|Not today’s trip, so the first stop is shown.'
};
function setHere(id){
 const pr={...dayProgress()};
 pr.here=Object.hasOwn(db,id)?id:'';
 progress[plan.date]=pr;persist();
}
function hereSelect(stops,cur){
 const opt=(p,label)=>`<option value="${p.id}" ${cur.p===p?'selected':''}>${label}</option>`;
 return `<label class="field">${tr('いまいる場所|지금 있는 곳|You are at')}<select data-here>
 <optgroup label="${tr('今日のコース|오늘 일정|Today’s route')}">${stops.map((p,j)=>opt(p,`${j+1}. ${name(p)}`)).join('')}</optgroup>
 <optgroup label="${tr('その他の登録スポット|그 밖의 등록 장소|Other listed places')}">${Object.values(db).filter(p=>!stops.includes(p)).map(p=>opt(p,name(p))).join('')}</optgroup></select></label>
 <small class="how">${tr(howText[cur.how])}</small>`;
}
function sosView(){
 const {stops}=recommend(),day=schedule(stops),cur=currentStop(stops,day),here=cur.p,base=baseOf(),need=sosNeeds[sos.need],k=need?.[2];
 const go=p=>legInfo(here,p),open=p=>!ageBlocked(p)&&!strollerBlocked(p)&&!closed(p)&&nearAvailable(p,go(p).min,k==='s'?'loan':'visit')&&(!plan.rain||rainReady(p));
 const near=list=>list.sort((a,b)=>go(a).m-go(b).m);
 const groups=k?[['設備あり|시설 확인|Listed facilities',near(Object.values(db).filter(p=>level(p,k)===2&&open(p))).slice(0,3)],
  ['条件付き・利用条件を確認|조건부 · 이용 조건 확인|Conditional · check terms',near(Object.values(db).filter(p=>level(p,k)===1&&open(p))).slice(0,2)]]:
  sos.need==='rain'?[['屋内スポット|실내 장소|Indoor places',near(Object.values(db).filter(p=>rainReady(p)&&open(p)&&p.type!=='medical'&&(!plan.mustR||level(p,'r')===2)&&(!plan.mustN||level(p,'n')===2))).slice(0,3)]]:[];
 const row=p=>`<div class="sosRow"><button data-place="${p.id}"><b>${name(p)}</b><span>${p===here?tr('いまいる場所|지금 있는 곳|You are here'):
  `${go(p).walking?tr('徒歩|도보|Walk'):tr('交通機関|대중교통|Transit')} ${tr(about)}${go(p).min}${tr(perMin)} · ${km(go(p).m)}${go(p).line?tr('（直線推定）| (직선 추정)| (straight-line est.)'):''}`}</span></button>
  <small>${hoursLabel(p)}</small>
  ${k&&p.facilities[k]?.note?`<small>${tr(p.facilities[k].note)}</small>`:''}<span class="badges">${badges(p)}</span>
  <div class="sosLinks">${p===here?'':`<a target="_blank" rel="noopener" href="${directions(here,p)}">${icon('route')}${tr('経路|길찾기|Directions')} ↗</a>`}
  ${stops.includes(p)?'':`<button data-insert="${p.id}">${icon('plus')}${tr('次の行き先にする|다음 방문지로 넣기|Visit next')}</button>`}</div></div>`;
 const baseKind=lodgings.some(h=>h.id===plan.base)?tr('宿|숙소|Stay'):tr('出発・帰着地点|출발·귀가 지점|Start point');
 const home=base?(base===here?`<p>${tr('いまいる場所が出発・帰着地点です。|지금 있는 곳이 출발·귀가 지점이에요.|You are at your start point.')}</p>`:
  `<a class="primary" target="_blank" rel="noopener" href="${directions(here,base)}">${icon('home')}${baseKind} · ${name(base)} · ${tr(about)}${go(base).min}${tr(perMin)} ↗</a><small>${legSource(go(base))}</small>`):
  `<p class="warn">${tr('出発地を設定してください|가족 설정에서 출발지를 선택하세요|Set a start point in Family settings')}</p>`;
 const rest=cur.i<0?[]:stops.slice(cur.i+1);
 const finish=cur.i<0?`<p class="warn">${tr('いまいる場所がコースにありません。コース内の場所を選んでください。|지금 있는 곳이 일정에 없어요. 일정 안의 장소를 골라 주세요.|You’re not at a stop on this route. Choose one from the route.')}</p>`:
  `<p>${rest.length?tr('この後の予定を外します：|이후 일정을 뺄게요 · |These stops will be removed: ')+rest.map(name).join('・'):tr('これが最後の訪問先です。|이곳이 마지막 방문지예요.|This is already the last stop.')}</p>
  ${rest.length?`<button class="primary" data-finish>${tr('ここで今日のコースを終える|여기서 오늘 일정 마치기|End today’s route here')}</button>`:''}`;
 dialog.innerHTML=`<div class="top"><h2>${icon('sos')}${tr(sosTitle)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${plan.date!==today?`<p class="warn">${md(plan.date)} · ${tr('今日の日程ではありません。|오늘 일정이 아니에요.|This isn’t today’s trip.')}</p>`:''}
 ${hereSelect(stops,cur)}
 ${helpLinks()}<button data-directory="medical">${tr(categories.medical)}</button><div class="sosChoices">${Object.entries(sosNeeds).map(([key,[ic,s]])=>`<button data-need="${key}" aria-pressed="${sos.need===key}">${icon(ic)}${tr(s)}</button>`).join('')}</div>
 <div role="status">${sos.message}</div>
 ${sos.need==='home'?home:sos.need==='finish'?finish:groups.map(([title,list])=>list.length?`<h3>${tr(title)}</h3>${list.map(row).join('')}`:'').join('')||(sos.need?`<p class="warn">${tr('条件に合う登録スポットが確認できません。|조건에 맞는 등록 장소를 확인하지 못했어요.|No listed place confirmed for this.')}</p>`:'')}
 ${k?`<small>${tr('設備が未確認の場所は表示しません。現地の案内もご確認ください。|시설이 미확인인 곳은 보여 주지 않아요. 현장 안내도 확인하세요.|Places with unverified facilities are not shown. Check signs on site.')}</small>`:''}
 <small>${tr('登録スポットと事前計算の距離で探すのでオフラインでも使えます。営業状況は現地でご確認ください。|인터넷 없이도 주변 장소를 찾을 수 있어요. 운영 여부는 현장에서 확인하세요.|Uses listed places and pre-computed distances, so it works offline. Check opening on site.')}</small>`;
 openDialog();
}
function sosAction(d){
 const {stops}=recommend(),ids=stops.map(p=>p.id),cur=currentStop(stops,schedule(stops));
 const done=new Set(dayProgress().done),i=cur.i>=0?cur.i:Math.max(-1,ids.findIndex(id=>!done.has(id))-1);
 const route=(manual,extra,label)=>{revise({manual,assist:false,omit:[],focus:'',area:0,...extra},{label});if(view===0)refreshResults()};
 sos.message='';
 if('need'in d){
  sos.need=d.need;
  if(d.need==='rain'&&!plan.rain){
   const kept=ids.filter((id,j)=>j<=i||rainReady(db[id]));
   route(kept,{rain:true},tr('雨の日に切り替え|비 오는 날로 전환|Switched to rain'));
   sos.message=tr('雨の日に切り替え、この先の屋外スポットを外しました。|비 오는 날로 바꾸고 남은 야외 장소를 뺐어요.|Switched to rain and dropped the outdoor stops ahead.')+(kept.length<ids.length?` (${ids.length-kept.length})`:'');
  }
 }
 if(d.insert){
  if(ids.length>=maxManual)sos.message=tr('上限は8か所です。|최대 8곳까지 지정할 수 있어요.|Select up to eight places.');
  else{ids.splice(i+1,0,d.insert);route(ids,{},tr('次の行き先に追加|다음 방문지로 추가|Added next'));sos.message=tr('次の行き先にしました。|다음 방문지로 넣었어요.|Added as your next stop.')}
 }
 if('finish'in d&&cur.i>=0){route(ids.slice(0,cur.i+1),{},tr('ここで終了|여기서 일정 마침|Ended here'));dialog.close();goToTrip();return}
 sosView();
}
// Trip-day view: where you are, what's next, and the controls needed on the move. The full plan stays one tap away.
const weekday=d=>new Intl.DateTimeFormat(['ja-JP','ko-KR','en-GB','zh-CN'][lang],{weekday:'short',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
function dateNote(){

 if(plan.date===today)return '';
 return `<small class="datecontext">${plan.date} · ${tr(plan.date>today?'予定のプレビュー|여행 당일 미리보기|Trip preview':'過去の記録|지난 여행 기록|Past trip')}</small>`;
}
function todayView(){
 const {stops}=recommend(),day=schedule(stops),pr=dayProgress(),done=new Set(pr.done),cur=currentStop(stops,day);
 const count=stops.filter(p=>done.has(p.id)).length,row=day.rows[cur.i];
 let n=stops.findIndex((p,j)=>j>cur.i&&!done.has(p.id))
 if(n<0)n=stops.findIndex((p,j)=>j!==cur.i&&!done.has(p.id))
 const next=stops[n],nextRow=day.rows[n];
 const prev=cur.i>0?stops[cur.i-1]:baseOf();
 const leg=next&&cur.p?legInfo(cur.p,next):null;
 const ref=plan.date===today?nowJST():row?.arrive??0;
 const upcoming=day.events.filter(e=>(e.end??e.at)>=ref).slice(0,3);
 const eventLine=e=>`<li>${icon(e.type==='nap'?'moon':youngest()<2?'bottle':'food')}<b>${clock(e.at)}</b> ${e.type==='nap'?tr('お昼寝|낮잠|Nap')+` (${e.inTrip}${tr(perMin)}) · `+tr({ok:'✓|✓|✓',partial:'一部|일부|partly',clash:'要調整|조정 필요|adjust'}[e.status]||'✓'):
  tr(youngest()<2?'授乳|수유|Feed':'食事|식사|Meal')+' · '+(e.place?name(e.place):tr('場所未確認|장소 미확인|no confirmed place'))}</li>`;
 const facilityList=p=>`<ul class="todayFacts">${plan.needs.map(k=>`<li class="${level(p,k)===2?'':'limited'}">${icon(glyph[k])}${tr(tags[k])} · ${tr(level(p,k)<0?restricted:[unmatched,condition,confirmed][level(p,k)]??unmatched)}${p.facilities[k]?.note&&level(p,k)>0?`<small>${tr(p.facilities[k].note)}</small>`:''}</li>`).join('')}</ul>`;
 return `<div class="top"><h2>${icon('calendar')}${md(plan.date)} (${weekday(plan.date)})${plan.date===today?' · '+tr('今日|오늘|Today'):''}</h2>
 <span class="count">${tr('訪問 |방문 |Visited ')}${count}/${stops.length}</span></div>
 ${dateNote()}
 <div class="positionline"><button data-location>${icon('locate')}<span><small>${tr(pr.here?'現在地|내 위치|Your location':'現在地を設定|현재 위치 설정|Set your location')}</small>${cur.p?name(cur.p):tr('選択|선택하기|Choose')}</span>${icon('chevron')}</button>
 ${next?`<button data-place="${next.id}">${icon('route')}<span><small>${tr('次の場所|다음 장소|Next stop')}</small>${name(next)}</span></button>`:''}</div>
 ${cur.i>=0||leg?`<div class="visitflow">${cur.i>=0?(done.has(cur.p.id)?`<button data-undone="${cur.p.id}">${tr('訪問済みを取り消す|방문 완료 취소|Undo visit')}</button>`:`<button class="primary" data-done="${cur.p.id}">${icon('check')}${tr('訪問完了|방문 완료|Visited')}</button>`):''}
 ${leg?`<button data-located="${next.id}">${tr('次の場所に到着|다음 장소 도착|Arrived at next stop')}</button>`:''}</div>`:''}
 <small class="how">${tr(howText[cur.how])}</small>
 ${leg?`<div class="legactions"><a class="directleg" href="${directions(cur.p,next)}" target="_blank" rel="noopener">${icon('route')}${tr(leg.walking?'徒歩|도보|Walk':'交通機関|교통편|Transit')} · ${tr(about)}${leg.min}${tr(perMin)} · ${tr('経路|길찾기|Directions')} ↗</a></div>`:''}
 <div class="quick"><button data-desk>${icon('care')}${tr('お願いカード|직원 요청 카드|Ask staff')}</button><button data-sos>${icon('sos')}${tr(sosTitle)}</button></div>
 ${!stops.length?nextChoices():cur.finished||cur.i<0?'':`<button data-delay>${tr('現在地で15分延長|현재 장소에서 15분 연장|Stay 15 min longer')}</button>`}
 ${constraints(day).map(s=>`<p class="warn">${s}</p>`).join('')}
 ${helpLinks()}
 <progress max="${stops.length||1}" value="${count}" aria-label="${tr('進行状況|진행 상황|Progress')}"></progress>
 ${cur.finished?`<p class="done">${icon('check')}${tr('すべての訪問先を回りました。|모든 방문지를 마쳤어요.|All stops visited.')}</p>`:''}
 ${cur.finished&&baseOf()&&cur.p!==baseOf()?`<a class="primary" href="${directions(cur.p,baseOf())}" target="_blank" rel="noopener">${icon('home')} ${name(baseOf())} ↗</a>`:''}
 ${cur.p?`<section class="now"><p class="label">${tr('現在の訪問先|현재 방문지|Current stop')}</p>${picture(cur.p,true)}${activity(cur.p,true)}
 <h3>${cur.i>=0?cur.i+1+'. ':''}${name(cur.p)}${done.has(cur.p.id)?' ✓':''}</h3>
 ${row?`<p class="times">${tr('到着|도착|Arrive')} ${clock(row.arrive)} · ${tr('出発|출발|Leave')} ${clock(row.leave)}${closed(cur.p,row.date)?` · <span class="warnText">${tr(closedText)}</span>`:''}</p>`:`<p>${tr('コース外の場所です。|일정에 없는 장소예요.|Not on this route.')}</p>`}
 ${row?.meal?`<p>${name(row.meal)} · ${row.meal.floor} · 45${tr(perMin)}</p>`:''}
 <details class="more"><summary>${tr('この場所の設備|이곳의 편의시설|Facilities here')}</summary>${facilityList(cur.p)}</details>
 <div class="todayTools">
 <a target="_blank" rel="noopener" href="${prev&&prev!==cur.p?directions(prev,cur.p):'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(cur.p.names[0]+' 福岡')}">${icon('route')}${tr('経路|길찾기|Directions')} ↗</a>
 <button data-place="${cur.p.id}">${icon('info')}${tr('詳細|상세|Details')}</button></div>
 </section>`:''}
 ${next?`<section class="next"><p class="label">${tr('次の訪問先|다음 방문지|Next stop')}</p>${picture(next,true)}<h3>${n+1}. ${name(next)}</h3><small>${hoursLabel(next,nextRow.date)}</small>
 <p class="times">${tr('到着予定|도착 예정|Arrive')} ${clock(nextRow.arrive)} · ${tr('出発予定|출발 예정|Leave')} ${clock(nextRow.leave)}</p>
 ${leg?`<a class="leg" target="_blank" rel="noopener" href="${directions(cur.p,next)}">${icon(leg.walking?'route':'train')}<span>${leg.walking?tr('徒歩|도보|Walk')+' '+km(leg.m):leg.known?tr(leg.known.via):tr('公共交通・タクシー推奨|대중교통·택시 권장|Transit or taxi advised')} · ${tr(about)}${leg.min}${tr(perMin)} ↗<small>${legSource(leg)}</small></span></a>${walkBreak(cur.p,next,leg)}`:''}</section>`:''}
 ${stayPanel()}
 ${upcoming.length?`<section><p class="label">${tr('次の授乳・食事・お昼寝|다음 수유·식사·낮잠|Next feeds and nap')}</p><ul class="todayEvents">${upcoming.map(eventLine).join('')}</ul></section>`:''}
 <details class="more"><summary>${tr('周辺・イベント|주변 정보·행사|Nearby and events')}</summary>${shortcut()}${familyTools(stops)}</details>
 <div class="todayTools"><button data-mode="plan">${icon('route')}${tr('全体の日程|전체 일정 보기|Full itinerary')}</button>
 ${undoStack.length?`<button data-undo>${icon('reset')}${tr(undoLabel)}</button>`:''}</div>
 <ol class="todayList">${stops.map((p,j)=>`<li class="${done.has(p.id)?'visited':''} ${cur.p===p?'current':''}"><span><b>${clock(day.rows[j].arrive)}</b> ${j+1}. ${name(p)}</span>
 ${done.has(p.id)?`<button data-undone="${p.id}" aria-label="${tr('訪問済みを取り消す|방문 완료 취소|Undo visit')} · ${name(p)}">✓ ${tr('取消|취소|Undo')}</button>`:`<button data-done="${p.id}" aria-label="${tr('訪問完了|방문 완료|Visited')} · ${name(p)}">${tr('完了|완료|Done')}</button>`}</li>`).join('')}</ol>
 <small>${tr('訪問の記録は日付ごとにこの端末に保存されます。|방문 기록은 날짜별로 이 기기에 저장돼요.|Visits are saved per date on this device.')}</small>`;
}
function markVisit(id,on){
 const pr=dayProgress(),list=new Set(pr.done);
 if(on){list.add(id);award('visit')}else list.delete(id);
 progress[plan.date]={done:[...list],here:pr.here};
 persist();
 statusMessage(on?tr('訪問完了|방문 완료|Visited')+' · '+name(db[id]):tr('訪問済みを取り消しました|방문 완료를 취소했어요|Visit undone')+' · '+name(db[id]));
}
// Saved days. Every date you plan is kept on this device; deleting asks first and can be undone.
function dayBar(){
 const list=[...new Set([...Object.keys(days),plan.date])].sort();
 return `<div class="days">
 <button data-days>${icon('calendar')}${tr('管理|일정 관리|Manage')}</button>
 <div class="daystrip">${list.map(d=>`<button data-day="${d}" aria-pressed="${d===plan.date}" aria-label="${d}" class="${d<today?'past':''}"><b>${md(d)}</b>${d===today?tr('今日|오늘|Today'):weekday(d)}</button>`).join('')}</div>
 <button data-add-date>${icon('plus')}${tr('日付|날짜 추가|Add day')}</button></div>`;
}
let dayPanel=null;
function daysView(){
 const list=Object.keys(days).sort();
 const line=d=>{
  const p=restore(days[d]),stops=withPlan({...p,date:d},()=>recommend().stops),done=(progress[d]?.done||[]).filter(id=>stops.some(s=>s.id===id)).length;
  return `<div class="dayRow ${d===plan.date?'active':''}"><b>${d} (${weekday(d)})${d===today?' · '+tr('今日|오늘|Today'):d<today?' · '+tr('過去|지난 일정|Past'):''}</b>
  <span><b>${tr(interests[p.interest][0])}</b> · ${stops.map(name).join(' → ')||'—'}</span><small>${tr('訪問済み |방문 완료 |Visited ')}${done}/${stops.length}</small>
  ${dayPanel.confirm===d?`<p class="warn">${md(d)} ${tr('の日程と訪問記録を削除しますか？|일정과 방문 기록을 삭제할까요?|trip and visit record will be deleted. Continue?')}${list.length===1?tr(' 今日のおすすめに戻ります。| 마지막 일정을 삭제하면 오늘의 추천 일정으로 돌아가요.| Today’s suggested trip will open.') :''}</p>
  <div class="dayTools"><button data-delday="${d}" data-sure class="danger">${tr('削除する|삭제|Delete')}</button><button data-keepday>${tr('やめる|취소|Cancel')}</button></div>`:
  `<div class="dayTools">${d===plan.date&&view!==3?`<span>${tr('表示中|보는 중|Showing')}</span>`:`<button data-day="${d}">${tr('開く|열기|Open')}</button>`}${stops.length?`<button data-copyday="${d}">${tr("複製|복사|Copy")}</button>`:""}<button data-delday="${d}">${tr('削除|삭제|Delete')}</button></div>`}</div>`;
 };
 dialog.innerHTML=`<div class="top"><h2>${icon('calendar')}${tr('日付別の日程|날짜별 일정|Trips by date')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr('日程は日付ごとにこの端末に保存されます。過去の日程は日付を変えずに残します。|일정은 날짜별로 이 기기에 저장돼요. 지난 일정은 날짜를 바꾸지 않고 남겨 둬요.|Trips are saved per date on this device. Past trips keep their dates.')}</p>
 <button class="primary" data-add-date>${icon('plus')}${tr('日付を追加|여행 날짜 추가|Add a date')}</button>
 ${list.map(line).join('')||`<p>${tr('保存した日程はまだありません。|저장된 일정이 아직 없어요.|No saved trips yet.')}</p>`}
`;
 openDialog();
}
function deleteDay(d){
 pushUndo({progress:progress[d]?{[d]:progress[d]}:{}});
 remember();
 delete days[d];delete progress[d];
 if(d===plan.date){
  const rest=Object.keys(days).sort(),next=rest.find(x=>x>=today)||rest.at(-1);
  plan=next?restore(days[next]):{...familyOf(plan),date:today};
 }
 persist();
 statusMessage(md(d)+' '+tr('の日程を削除しました|일정을 삭제했어요|trip deleted'),true);
}
function withPlan(p,fn){const keep=plan;plan=p;try{return fn()}finally{plan=keep}}
// Share a trip as a link. Everything travels in the URL fragment; nothing is sent to a server.
// Only this day's plan and its visiting order go out: no saved places, other days or visit records.
const shareKeys=['interest','mealId','until','mustR','mustN','buggy','walkOnly','pause','sibling','delays','age','needs','date','area','rain','short','manual','assist','omit','focus','start','napAt','napMin','feed','base','pick'];
function shareInfo(){
 const base=baseOf(),stops=recommend().stops;
 dialog.innerHTML=`<div class="top"><h2>${icon('share')}${tr('コースを共有|일정 공유|Share trip')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr('家族・移動条件も共有されます|가족·이동 설정도 함께 공유됩니다|Includes family and travel preferences')}</p>
 <ul class="shareList"><li>${tr('訪問日|방문일|Date')} · ${md(plan.date)}</li><li>${tr('子どもの年齢層|아이 연령대|Child’s age group')} · ${ageLabel()}${plan.sibling>=0?' + '+ages[plan.sibling]:''}</li>
 <li>${tr('出発時刻・お昼寝・授乳間隔|출발 시각·낮잠·수유 간격|Start, nap and feed times')} · ${plan.start} · ${plan.napMin?plan.napAt:tr(noneLabel)} · ${plan.feed?plan.feed/60+tr('時間|시간| h'):tr(noneLabel)}</li>
 <li>${tr('出発・帰着地点|출발·귀가 지점|Start point')} · ${base?.type==='pin'?tr('指定地点は非共有|직접 지정 좌표 제외|Private point excluded'):base?name(base):tr('指定しない|지정 안 함|Not set')}</li>
 <li>${tr('訪問順|방문 순서|Visiting order')} · ${stops.map(name).join(' → ')}</li></ul>
 <p>${tr('保存した場所、他の日の日程、訪問記録は共有されません。|저장한 장소, 다른 날짜 일정, 방문 기록은 공유되지 않아요.|Saved places, other days and visit records are not shared.')}</p>
 <button class="primary" data-sharego>${icon('share')}${tr('リンクを作る|링크 만들기|Create link')}</button>`;
 openDialog();
}
function shareTrip(){
 const data={...snapshot(plan),stops:recommend().stops.map(p=>p.id)};
 if(privatePoint(data.base))data.base='';
 const url=location.href.split(/[?#]/)[0]+'?lang='+langs[lang]+'#p='+encodeURIComponent(JSON.stringify(data));
 const copied=()=>{if(dialog.open)dialog.close();statusMessage(tr('リンクをコピーしました|링크를 복사했어요|Link copied'))};
 // Fallback for in-app browsers that block the clipboard: show the link to copy by hand.
 const manual=()=>{
  dialog.innerHTML=`<div class="top"><h2>${icon('share')}${tr('コースを共有|일정 공유|Share trip')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
  <p>${tr('下のリンクをコピーして送ってください。|아래 링크를 복사해 보내 주세요.|Copy and send this link.')}</p><input class="shareUrl" readonly value="${url.replace(/"/g,'&quot;')}">`;
  openDialog();
  dialog.querySelector('input').select();
 };
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)return navigator.share({title:document.title,url}).then(()=>dialog.open&&dialog.close(),()=>{});
 if(navigator.clipboard)return navigator.clipboard.writeText(url).then(copied,manual);
 manual();
}
// Opening a shared link: rebuild the sender's plan on fresh defaults (never mixed with this browser's settings),
// keep the sender's exact visiting order, and preview it. Nothing is saved until the family applies it.
let incoming=null;
const clearHash=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
function readShared(){
 const o=JSON.parse(decodeURIComponent(location.hash.slice(3)));
 if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('shape');
 if(privatePoint(o.base))delete o.base;
 const ok=sanitize(o),p={...defaults,manual:null,...ok},notes=[];
 const ignored=Object.keys(o).filter(k=>k!=='stops'&&o[k]!==null&&o[k]!==undefined&&!Object.hasOwn(ok,k)).length;
 if('date'in o&&!validDate(o.date))notes.push(tr('日付が正しくないため、今日の日付で表示します。|날짜가 올바르지 않아 오늘 날짜로 보여 줘요.|The date was invalid, so today is used.'));
 else if(p.date<today){notes.push(md(p.date)+tr('は過ぎているため、適用すると今日の日程になります。|은 지난 날짜라 적용하면 오늘 일정이 돼요.| has passed, so applying makes it today’s trip.'));p.date=today}
 const isId=id=>typeof id==='string'&&Object.hasOwn(db,id);
 const stops=Array.isArray(o.stops)&&o.stops.length&&o.stops.length<=maxManual&&o.stops.every(isId)&&new Set(o.stops).size===o.stops.length?o.stops:null;
 if(ignored||'stops'in o&&!stops)notes.push(tr('読めない値は無視しました。|읽을 수 없는 값은 무시했어요.|Unreadable values were ignored.'));
 // Keep the sender's order even where this device would suggest something else (another date, data update).
 if(stops&&withPlan(p,()=>recommend().stops.map(x=>x.id).join())!==stops.join())Object.assign(p,{manual:stops,assist:false,omit:[],pick:''});
 return {plan:p,notes};
}
function sharedView(){
 const p=incoming.plan,{stops,day,age}=withPlan(p,()=>{const s=recommend().stops;return {stops:s,day:schedule(s),age:ageLabel()}});
 const base=db[p.base]||lodgings.find(h=>h.id===p.base);
 dialog.innerHTML=`<div class="top"><h2>${icon('share')}${tr('共有されたコース|공유받은 일정|Shared trip')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${withPlan(p,()=>visitAlerts(day.rows))}
 ${incoming.notes.map(s=>`<p class="warn">${s}</p>`).join('')}
 <ul class="shareList"><li>${tr('訪問日|방문일|Date')} · ${md(p.date)} (${weekday(p.date)})</li><li>${tr('子どもの年齢層|아이 연령대|Child’s age group')} · ${age}</li>
 <li>${tr('出発・帰着地点|출발·귀가 지점|Start point')} · ${base?.type==='pin'?tr('指定地点は非共有|직접 지정 좌표 제외|Private point excluded'):base?name(base):tr('指定しない|지정 안 함|Not set')}</li>
 <li>${clock(mins(p.start))} → ${withPlan(p,()=>clock(day.end))} · ${p.rain?tr('雨|비|Rain'):tr('晴れ|맑음|Dry')}</li></ul>
 <ol class="todayList">${stops.map((s,j)=>`<li><span><b>${withPlan(p,()=>clock(day.rows[j].arrive))}</b> ${name(s)}</span></li>`).join('')}</ol>
 <p>${tr('適用するまで、今の日程と保存データは変わりません。|적용하기 전에는 지금 일정과 저장 데이터가 바뀌지 않아요.|Your current trip and saved data stay unchanged until you apply.')}
 ${days[p.date]?tr('適用すると保存済みの同じ日付の日程と入れ替わります（元に戻せます）。|적용하면 같은 날짜의 저장된 일정을 대신해요(되돌리기 가능).|Applying replaces your saved trip for this date (you can undo).'):''}</p>
 <div class="editFoot"><button data-sharedkeep>${tr('今の日程のまま|지금 일정 유지|Keep mine')}</button><button class="primary" data-sharedapply>${tr('自分の日程にする|내 일정으로 적용|Use this trip')}</button></div>`;
 openDialog();
}
// Shared links are untrusted input: keep only known keys with valid values.
function sanitize(o){
 if(!o||typeof o!=='object')return {};
 const ok={}, isId=id=>typeof id==='string'&&Object.hasOwn(db,id), time=/^([01]\d|2[0-3]):[0-5]\d$/;
 if(typeof o.interest==='string'&&Object.hasOwn(interests,o.interest))ok.interest=o.interest;
 if([0,1,2,3].includes(o.age))ok.age=o.age;
 if(Array.isArray(o.needs))ok.needs=[...new Set(o.needs.filter(k=>typeof k==="string"&&Object.hasOwn(tags,k)))];
 if(validDate(o.date))ok.date=o.date;
 if([0,1,2,3,4,5].includes(o.area))ok.area=o.area;
 for(const k of ['mustR','mustN','buggy','walkOnly','pause','rain','short','assist'])if(typeof o[k]==='boolean')ok[k]=o[k];
 if(o.manual===null||Array.isArray(o.manual)&&o.manual.length<=maxManual&&o.manual.every(isId)&&new Set(o.manual).size===o.manual.length)ok.manual=o.manual;
 if(Array.isArray(o.omit)&&o.omit.length<=walkingIds.length&&o.omit.every(isId))ok.omit=[...new Set(o.omit)];
 if(o.focus===''||isId(o.focus))ok.focus=o.focus;
 if(o.base===''||privatePoint(o.base)||isId(o.base)||lodgings.some(h=>h.id===o.base))ok.base=o.base;
 for(const k of ['start','napAt'])if(typeof o[k]==='string'&&time.test(o[k]))ok[k]=o[k];
 if(typeof o.until==='string'&&time.test(o.until))ok.until=o.until;
 if([-1,0,1,2,3].includes(o.sibling))ok.sibling=o.sibling;
 if(o.delays&&typeof o.delays==='object')ok.delays=Object.fromEntries(Object.entries(o.delays).filter(([k,v])=>isId(k)&&Number.isInteger(v)&&v>0&&v<=180))
 if(o.mealId===''||evidence.restaurants.some(f=>f.id===o.mealId))ok.mealId=o.mealId;
 if(napLengths.includes(o.napMin))ok.napMin=o.napMin;
 if(feedGaps.includes(o.feed))ok.feed=o.feed;
 if(typeof o.pick==='string'&&o.pick.length<200&&(!o.pick||o.pick.split(',').every(isId)))ok.pick=o.pick;
 return ok;
}
// Offline state, in the header so it shows without scrolling to the footer. Quiet when everything is fine.
// cache: none (file:// or no service worker) | preparing | ready | partial (photos/maps missing) | failed
const netText={
 offline:['オフライン|오프라인|Offline','オフラインです。保存した日程・地図・写真は使えます。経路検索や公式サイトはインターネット接続が必要です。|오프라인이에요. 저장된 일정·지도·사진은 쓸 수 있어요. 길찾기와 공식 홈페이지는 인터넷 연결이 필요해요.|You’re offline. Saved trips, maps and photos work. Directions and venue websites need a connection.'],
 offlineCold:['オフライン|오프라인|Offline','オフラインです。オフライン保存が終わっていないため、一部の地図や写真が表示されないことがあります。|오프라인이에요. 오프라인 저장이 끝나지 않아 일부 지도·사진이 안 보일 수 있어요.|You’re offline. Offline saving hadn’t finished, so some maps or photos may not show.'],
 preparing:['オフライン準備中|오프라인 준비 중|Saving offline','オフラインで使えるよう地図と写真を保存しています。|오프라인에서 쓸 수 있게 지도와 사진을 저장하고 있어요.|Saving maps and photos for offline use.'],
 partial:['一部未保存|일부 미저장|Partly saved','日程はオフラインで使えますが、地図・写真の一部(|일정은 오프라인에서 쓸 수 있지만 지도·사진 일부(|Trips work offline, but some maps or photos ('],
 failed:['オフライン保存失敗|오프라인 저장 실패|Offline save failed','オフライン保存に失敗しました。インターネット接続中は通常どおり使えます。接続が安定したら再読み込みしてください。|오프라인 저장에 실패했어요. 인터넷이 연결된 동안은 그대로 쓸 수 있어요. 연결이 안정되면 새로고침해 주세요.|Offline saving failed. The app works while online; reload when the connection is stable.']
};
let cache=location.protocol==='file:'||!('serviceWorker'in navigator)?'none':'preparing',missingFiles=0;
function netState(){
 if(!navigator.onLine)return cache==='ready'||cache==='partial'||cache==='none'?'offline':'offlineCold';
 return cache==='ready'||cache==='none'?'':cache;
}
function netDetail(s){
 const [,t]=netText[s];
 return s==='partial'?tr(t)+missingFiles+tr('件)はまだ保存されていません。接続中に自動で再試行します。|개)는 아직 저장되지 않았어요. 연결되어 있을 때 다시 시도해요.|) aren’t saved yet. It retries while you’re online.'):tr(t);
}
function network(){
 const s=netState(),chip=$('#net');
 document.documentElement.classList?.toggle('offline',!navigator.onLine);
 if(chip){chip.hidden=!s;chip.className='net '+s;chip.innerHTML=s?icon(s.startsWith('offline')?'info':s==='preparing'?'clock':'info')+`<span>${tr(netText[s][0])}</span>`:'';chip.title=s?netDetail(s):''}
 $('#network').textContent=s?netDetail(s):cache==='ready'?tr('オフライン準備完了|오프라인 준비 완료|Offline ready'):'';
}
document.addEventListener('change',e=>{
 if(e.target.id==='bookFilter'){const k=e.target.dataset.kind;if(k==='hotel')stayFilter=e.target.value;else mealArea=e.target.value;return picks(k)}
 if(e.target.id==='tipAt')return travelTips(e.target.value)
 if(['homeAt','guidePlace'].includes(e.target.id)){
  homeAt=e.target.value;render()
  if(lesson>=0)return homeGuide(lesson+1)
  $('#homeAt').focus({preventScroll:true});return
 }
 if(e.target.id==='category')return directory(e.target.value);
 if('here'in e.target.dataset){
  if(e.target.closest('.where'))return chooseLocation(e.target.value)
  homeAt=''
  setHere(e.target.value);
  if(sos){sos.message='';sosView()}else render();
  statusMessage(tr('いまいる場所：|지금 있는 곳 · |You are at · ')+name(db[e.target.value]));
  return;
 }
 if(draft&&dialog.contains(e.target)){
  const d=e.target.dataset;
  draft.message='';
  draft.pending=false;
  if('assist'in d)draft.assist=e.target.checked;
  if('replace'in d)draft.omit.push(...draft.ids.splice(+d.replace,1,e.target.value));
  if('add'in d&&e.target.value)draft.ids.push(e.target.value);
  draft.omit=draft.omit.filter(id=>!draft.ids.includes(id));editor();return;
 }
 if(e.target.form){
  if(e.target.form.checkValidity())applyFamily(e.target.form);
  else{e.target.form.reportValidity();e.target.form.elements.date.value=plan.date;applyFamily(e.target.form)}
 }
 if(e.target.id==='lang'){
  lang=+e.target.value;
  if(location.protocol!=='file:'){const url=new URL(location.href);url.searchParams.set('lang',langs[lang]);history.replaceState(null,'',url)}
  const guest=$('#guestName')?.value
  persist();render()
  if(guest!==undefined)$('#guestName').value=guest
 }
});
// Every change to the day's plan goes through here: undo point, change summary, save.
// replace: the update is a whole plan (shared trip, another day, reset). label: notice instead of the summary.
let before=null;
function remember(){
 const stops=recommend().stops,day=schedule(stops);
 previous=stops;
 before={date:plan.date,ids:stops.map(p=>p.id),times:day.rows.map(r=>r.arrive),end:day.end,start:plan.start};
}
function revise(update,{replace=false,label='',extra}={}){
 pushUndo(extra);
 remember();
 if(update.manual===null||Array.isArray(update.manual)&&!update.manual.includes(evidence.restaurants.find(f=>f.id===(update.mealId??plan.mealId))?.parent))update.mealId='';
 plan=replace?{...defaults,...update}:{...plan,pick:'',...update};
 persist();
 statusMessage((label?label+' · ':'')+changeText(),true);
}
const md=d=>d.slice(5).replace('-','/');
// What changed since remember(): stops added or removed, order, count, then times.
function changeText(){
 if(!before)return '';
 const stops=recommend().stops,ids=stops.map(p=>p.id),day=schedule(stops),list=a=>a.slice(0,2).map(id=>name(db[id])).join('・')+(a.length>2?tr(' ほか| 외 | +')+(a.length-2):'');
 const added=ids.filter(id=>!before.ids.includes(id)),removed=before.ids.filter(id=>!ids.includes(id)),out=[];
 if(before.date!==plan.date)out.push(md(before.date)+' → '+md(plan.date));
 if(added.length)out.push(tr('追加 |추가 |Added ')+list(added));
 if(removed.length)out.push(tr('除外 |제외 |Removed ')+list(removed));
 if(ids.length!==before.ids.length)out.push(tr('訪問 |방문 |Stops ')+before.ids.length+' → '+ids.length);
 else if(!added.length&&ids.some((id,i)=>id!==before.ids[i]))out.push(tr('訪問順を変更|방문 순서 변경|New order'));
 if(!out.length){
  const moved=day.rows.some((r,i)=>r.arrive!==before.times[i])||day.end!==before.end;
  out.push(moved?tr('訪問先は同じ・時刻が変わりました|방문지는 같고 시간이 바뀌었어요|Same stops, new times')+` (${clock(before.end)} → ${clock(day.end)})`:
   tr('訪問先と時刻は変わりません|방문지와 시간은 그대로예요|Stops and times unchanged'));
 }
 return out.join(' · ');
}
function summary(){
 const extras=[plan.needs.map(k=>icon(glyph[k])).join(''),plan.rain?icon('rain'):'',plan.short?tr('短め|짧게|Short'):'',plan.area?tr(areas[plan.area]):'',plan.start];
 return `${ageLabel()}${plan.sibling>=0?" + "+ages[plan.sibling]:""} · ${md(plan.date)} <span class="mini">${extras.filter(Boolean).join(' ')}</span>`;
}
function refreshResults(){
 if(mode==='today'||!$('#result .top')||!$('#familyInfo'))return render();
 if(map){map.remove();map=null}
 $('#result').innerHTML=results();
 $('#familyInfo').innerHTML=summary();
 if(innerWidth>760)drawMap();
}
// Open another date. A saved day comes back as it was; a new date starts from the family settings
// with a suggested route. Nothing is deleted, and past days are never moved to today.
function switchDay(date,family=plan){
 if(!validDate(date)||date===plan.date)return false;
 const found=days[date];
 revise(found?restore(found):{...familyOf(family),date},{replace:true,
  label:found?tr('保存した日程を開きました|저장한 일정을 불러왔어요|Opened saved day'):tr('新しい日の日程です|새 날짜 일정이에요|New day')});
 return true;
}
function applyFamily(form){
 const f=new FormData(form);
 const update={interest:f.get('interest'),until:f.get('until'),mustR:f.has('mustR'),mustN:f.has('mustN'),buggy:f.has('buggy'),walkOnly:f.has('walkOnly'),pause:f.has('pause'),sibling:+f.get('sibling'),age:+f.get('age'),area:+f.get('area'),needs:f.getAll('need'),date:f.get('date'),short:f.has('short'),
  start:f.get('start')||plan.start,napAt:f.get('napAt')||plan.napAt,napMin:+f.get('napMin'),feed:+f.get('feed'),base:f.get('base')};
 if(update.until&&update.until<=update.start){
  statusMessage(tr('帰着は出発より後にしてください|귀가 시각은 출발 이후로 설정하세요|Return must follow departure'))
  form.elements.until.value=plan.until;form.elements.start.value=plan.start;return
 }
 if(update.date!==plan.date){
  if(switchDay(update.date,{...plan,...update}))render();
  return;
 }
 if(update.area!==plan.area){update.focus='';update.manual=null}
 if(Object.keys(update).every(k=>String(update[k])===String(plan[k])))return;
 revise(update);refreshResults();
}
function goToTrip(){
 view=0;render();$('#result').scrollIntoView({block:'start'});
}
matchMedia('(max-width:760px)').addEventListener('change',()=>{
 if(view===0&&$('details.box')){$('details.box').open=innerWidth>760;refreshResults()}
});
document.addEventListener('submit',e=>{
 e.preventDefault();applyFamily(e.target);goToTrip();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn){
  const target=e.target.closest('.spotlight [data-step]')
  if(target)homeGuide(+target.dataset.step)
  return
 }
 const d=btn.dataset;
 if(d.nextdate&&!days[d.nextdate]&&validDate(d.nextdate)){mode='plan';revise({date:d.nextdate,start:d.depart});return goToTrip()}
 if(d.laterstart||'widearea'in d){mode='plan';revise(d.laterstart?{start:d.laterstart}:{area:0});return goToTrip()}
 if('settings'in d){dialog.close();settingsOpen=true;mode='plan';goToTrip();$('details.box').scrollIntoView();return}
 if(d.preview)return previewTheme(d.preview)
 if(d.useTheme)return previewTheme(d.useTheme,true)
 if(d.copyday)return copyDay(d.copyday)
 if(d.duplicate)return copyDay(d.duplicate,$('#copyDate'))
 if('slide'in d)return rotateFeature(+d.slide)
 if('pauseSlide'in d){
  featurePaused=!featurePaused;btn.textContent=featurePaused?'▶':'Ⅱ'
  btn.setAttribute('aria-label',tr(featurePaused?'再生|자동 넘김 시작|Play':'停止|일시 정지|Pause'))
  return
 }
 if(d.theme)return chooseTheme(d.theme)
 if(d.portal)return portalAction(d.portal)
 if(d.return){
  picks(d.return)
  const table=dialog.querySelector('.venueList details')
  if(table)table.open=compareOpen
  dialog.scrollTop=venueScroll
  return
 }
 if(d.place||d.dish){
  venueScroll=btn.closest('.venueList')?dialog.scrollTop:0
  compareOpen=!!dialog.querySelector('.venueList details[open]')
 }
 if(d.picks)return picks(d.picks)
 if(d.dish)return mealDetails(d.dish)
 if(d.keep){
  if(bookmarks.has(d.keep))bookmarks.delete(d.keep)
  else{bookmarks.add(d.keep);award('save')}
  if(!writeLocal('bookmarks',[...bookmarks].join(',')))statusMessage(tr('保存できませんでした|저장을 완료하지 못했어요|Storage unavailable'))
  const item=byId(d.keep)||evidence.restaurants.find(f=>f.id===d.keep)
  document.querySelectorAll(`[data-keep="${item.id}"]`).forEach(b=>b.outerHTML=keepButton(item))
  if(view===2)render()
  return
 }
 if('resume'in d){view=0;render();window.scrollTo(0,0);$('main').scrollTop=0;return}
 if('addDate'in d){dayPanel=null;return addDate()}
 if('openDate'in d){const input=$('#tripDate');if(input.reportValidity())openDate(input.value);return}
 if('location'in d)return locationPanel()
 if('gps'in d)return locateOnce(btn)
 if('located'in d)return chooseLocation(d.located)
 if('enter'in d)return beginGuest()
 if('wallet'in d)return wallet()
 if(d.task){
  if(d.task==='note')return travelTips(homePoint().id)
  dialog.close()
  if(d.task==='save')return directory('all')
  mode='today';persist();return goToTrip()
 }
 if('local'in d)return portalAction('event')
 if('guide'in d)return startPageGuide()
 if('step'in d&&lesson>=0)return homeGuide(+d.step)
 if(d.tips)return travelTips(d.tips)
 if(d.note){
  const value=$('#memo').value.trim()
  const ok=writeLocal('note.'+d.note,value)
  if(ok&&value)award('note')
   if(ok)render()
  $('#noteState').textContent=tr(ok?'保存しました|저장했어요|Saved':'保存できませんでした|저장할 수 없어요|Storage unavailable')
  return
 }
 if(d.nearby){
  homeNeed=d.nearby
  $('#nearList').innerHTML=homeResults()
  $('#nearList [aria-pressed=true]').focus({preventScroll:true})
  return
 }
 if('kids'in d)return kidAction(d)
 if(d.deskReturn)return byId(d.deskReturn)?show(byId(d.deskReturn)):mealDetails(d.deskReturn)
 if('desk'in d)return desk(+d.desk)
 if('pickbase'in d)return pickBase()
 if('setpoint'in d){
  const id='pin:'+$('#coords').textContent
  if(!privatePoint(id))return
  dialog.close();revise({base:id});return goToTrip()
 }
 if(d.directory)return directory(d.directory)
 if(d.page){pageNo+=Number(d.page);render();$('main').scrollTop=0;window.scrollTo(0,0);return}
 if(d.base){homeAt='';dialog.close();mode='plan';revise({base:d.base});return goToTrip()}
 if('clearmeal'in d){revise({mealId:''});return render()}
 if(d.meal){
  const f=evidence.restaurants.find(x=>x.id===d.meal)
  const manual=recommend().stops.map(p=>p.id)
  if(!manual.includes(f.parent)){
   if(manual.length>=maxManual){dialog.querySelector('h2').textContent=tr('最大8か所|최대 8곳|Maximum 8 stops');dialog.scrollTop=0;return}
   manual.splice(Math.min(1,manual.length),0,f.parent)
  }
  dialog.close();mode='plan';revise({manual,assist:false,mealId:f.id});return goToTrip()
 }
 if('undo'in d){if(dialog.open)dialog.close();return undo()}
 if('mode'in d){mode=d.mode==='today'?'today':'plan';persist();view=0;render();window.scrollTo(0,0);$('main').scrollTop=0;if(mode==='plan'&&!btn.closest('.modes,.tripbuttons,.tripwidget'))$('.timeline')?.scrollIntoView({block:'start'});return}
 if(d.done||d.undone){
  if(d.done&&btn.closest('.visitflow')&&!dayProgress().here)setHere(d.done)
  markVisit(d.done||d.undone,!!d.done);return render()
 }
 if(dayPanel&&dialog.contains(btn)&&!('close'in d)){
  if(d.delday&&'sure'in d){deleteDay(d.delday);dayPanel.confirm=null;homeAt='';render();return daysView()}
  if(d.delday){dayPanel.confirm=d.delday;return daysView()}
  if('keepday'in d){dayPanel.confirm=null;return daysView()}
 }
 if(d.day)return openDate(d.day)
 if('days'in d){if(!days[plan.date])persist();dayPanel={confirm:null};return daysView()}
 if('sharego'in d)return shareTrip();
 if('sharedapply'in d&&incoming){
  const p=incoming.plan;incoming=null;clearHash();dialog.close();mode='plan';
  revise(p,{replace:true,label:tr('共有されたコースを適用しました|공유받은 일정을 적용했어요|Shared trip applied')});goToTrip();return;
 }
 if('sharedkeep'in d){dialog.close();statusMessage(tr('今の日程のままです|지금 일정을 유지했어요|Kept your trip'));return}
 if(d.append)return editRoute(d.append,true);
 if('edit'in d||'build'in d)return editRoute(d.build);
 if('auto'in d){revise({manual:null,omit:[],focus:''});goToTrip();return}
 if(draft&&dialog.contains(btn)&&!('close'in d))return editAction(d);
 if(sos&&dialog.contains(btn)&&!('close'in d)&&!d.place)return sosAction(d);
 if('delay'in d){
  const {stops}=recommend(),cur=currentStop(stops,schedule(stops))
  if(cur.i<0||cur.finished)return statusMessage(tr('訪問先を選択|방문지를 선택하세요|Select a stop'))
  const delay=(plan.delays[cur.p.id]||0)+15
  if(delay>180)return statusMessage(tr('最大180分|최대 180분|Maximum 180 minutes'))
  revise({manual:stops.map(p=>p.id),assist:false,delays:{...plan.delays,[cur.p.id]:delay}})
  return render()
 }
 if('sos'in d&&!recommend().stops.length)return directory('all')
 if('sos'in d){sos={need:'',message:''};return sosView()}
 if('share'in d)return shareInfo();
 if('tab'in d||'filter'in d){
  pageNo=0;if(!Object.hasOwn(tags,d.filter))category='all';const isMap=view===1;if(!isMap||!Object.hasOwn(tags,d.filter))searchTerm='';
  view='tab'in d?+d.tab:1;
  if(isMap&&Object.hasOwn(tags,d.filter)){
   const active=new Set(filter==='all'||filter==='course'?[]:filter);
   if(active.has(d.filter))active.delete(d.filter);else active.add(d.filter);
   filter=[...active].join('')||'all';
  }else filter=d.filter||(view===1?'course':'all');
  render();window.scrollTo(0,0);$('main').scrollTop=0;
 }else if('reset'in d){
  revise({...defaults,date:plan.date},{replace:true,label:tr('初期設定に戻しました|조건을 초기화했어요|Preferences reset')});
  settingsOpen=true;render();
 }
 else if('focus'in d||'unpin'in d){
  if(dialog.open)dialog.close();
  revise({manual:null,area:0,focus:d.focus&&d.focus!==plan.focus?d.focus:''});goToTrip();
 }else if('combine'in d&&filter!=='all'&&filter!=='course'){
  revise({manual:null,needs:[...filter],area:0,focus:''});goToTrip();
 }else if('next'in d){
  const i=choices.findIndex(o=>o.key===plan.pick);
  revise({pick:choices[(Math.max(0,i)+1)%choices.length].key});refreshResults();
  $('[data-next]').focus({preventScroll:true});
 }else if('weather'in d){
  if(plan.rain===!!+d.weather)return;
  revise({rain:!!+d.weather});refreshResults();
  $('[data-weather="'+d.weather+'"]').focus({preventScroll:true});
 }else if(d.place)show(byId(d.place));
 else if('close'in d)dialog.close();
 else if(d.save){
  const id=d.save;
  if(saved.has(id))saved.delete(id);else{saved.add(id);award('save')}
  persist();
  if(view===2)render();
  else document.querySelectorAll('main [data-save="'+id+'"]').forEach(b=>{
   b.setAttribute('aria-pressed',saved.has(id));b.setAttribute('aria-label',heartTitle(id)+' · '+name(db[id]));
  });
  if(dialog.open)show(current);
 }
});
// Load saved data. An older tabion.v1 has only plan: it becomes that date's saved day.
// A plan whose date has passed stays saved under its own date; the app opens the next saved day or today.
for(const [d,p] of Object.entries(state.days&&typeof state.days==='object'?state.days:{}))if(validDate(d))days[d]=snapshot({...restore(p),date:d});
if(state.plan&&!state.days){const p=restore(state.plan);days[p.date]=snapshot(p)}
for(const [d,v] of Object.entries(state.progress&&typeof state.progress==='object'?state.progress:{}))
 if(validDate(d)&&v&&typeof v==='object')progress[d]={done:(Array.isArray(v.done)?v.done:[]).filter(id=>Object.hasOwn(db,id)),here:Object.hasOwn(db,v.here)?v.here:''};
undoStack=(Array.isArray(state.undo)?state.undo:[]).filter(u=>u&&typeof u.plan==='object'&&u.days&&typeof u.days==='object').slice(-10);
plan=restore(state.plan);
if(plan.date<today){const next=Object.keys(days).filter(d=>d>=today).sort()[0];plan=next?restore(days[next]):{...familyOf(plan),date:today}}
const requestedHotel=lodgings.find(h=>h.id===new URLSearchParams(location.search).get('hotel'))
let pendingHotel=null
if(requestedHotel&&!location.hash&&plan.base!==requestedHotel.id){
 if(state.plan||days[plan.date])pendingHotel=requestedHotel
 else plan={...plan,base:requestedHotel.id}
}
if(location.hash.startsWith('#p=')){
 try{incoming=readShared()}
 catch{statusMessage(tr('リンクを読み込めませんでした|링크를 읽을 수 없어요|Could not read the link'));clearHash()}
}
render();
if(entered&&incoming)sharedView()
for(const ev of ['online','offline'])window.addEventListener(ev,()=>{
 network();
 if(!dialog.open)statusMessage(navigator.onLine?tr('インターネットに再接続しました|인터넷에 다시 연결됐어요|Back online'):netDetail(netState()));
 if(navigator.onLine)checkOffline(true);
});
// External links (directions, venue sites) need a connection: say so instead of opening a blank page.
document.addEventListener('click',e=>{
 const a=e.target.closest('a[target=_blank]');
 if(a&&!navigator.onLine){e.preventDefault();statusMessage(tr('この機能はインターネット接続が必要です。接続後にもう一度押してください。|이 기능은 인터넷 연결이 필요해요. 연결된 뒤 다시 눌러 주세요.|This needs an internet connection. Try again once you’re online.'))}
 if(e.target.closest('#net'))statusMessage(netDetail(netState()));
},true);
// Updates. A new service worker installs in the background and waits. The family chooses "update now" (activate, reload once)
// or "later" (it takes over when every tab is closed). First install is not an update. A failed install leaves the current
// version running. Every change is already saved to localStorage, and the notice can't be used while a dialog is open,
// so reloading never drops an edit in progress.
let reg=null,waitingSW=null,hadController=false,reloading=false,lastCheck=0;
function updateBar(kind){
 let bar=$('#update');
 if(!kind){bar?.remove();return}
 if(!bar){bar=document.createElement('div');bar.id='update';bar.setAttribute('role','status');document.body.append(bar)}
 const text={ready:'新しいバージョンがあります。保存した日程と設定はそのまま残ります。|새 버전이 있어요. 저장한 일정과 설정은 그대로 남아요.|A new version is available. Your saved trips and settings stay.',
  applied:'新しいバージョンが別のタブで適用されました。再読み込みすると反映されます。|다른 탭에서 새 버전이 적용됐어요. 새로고침하면 반영돼요.|A new version was applied in another tab. Reload to use it.',
  failed:'更新できませんでした。今のバージョンをそのまま使えます。|업데이트하지 못했어요. 지금 버전을 그대로 쓸 수 있어요.|Couldn’t update. You can keep using this version.'}[kind];
 bar.innerHTML=`<span>${tr(text)}</span>${kind==='failed'?'':`<button data-update="${kind}">${tr(kind==='applied'?'再読み込み|새로고침|Reload':'今すぐ更新|지금 업데이트|Update now')}</button>`}<button data-later>${tr(kind==='failed'?'閉じる|닫기|Close':'後で|나중에|Later')}</button>`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('#update button');
 if(!b)return;
 if('later'in b.dataset)return updateBar(null);
 persist();
 if(b.dataset.update==='applied'){reloading=true;return location.reload()}
 if(!waitingSW)return updateBar('failed');
 reloading=true;b.disabled=true;
 waitingSW.postMessage('skipWaiting');
 setTimeout(()=>{if(reloading&&!document.hidden){reloading=false;updateBar('failed')}},10000);
});
function offerUpdate(w){
 if(!hadController||!w)return;
 waitingSW=w;updateBar('ready');
}
function watchInstall(w){
 w?.addEventListener('statechange',()=>{if(w.state==='installed')offerUpdate(reg.waiting||w)});
}
// Asks the active worker which files are cached (it retries missing ones first). Throttled when called on reconnect.
function checkOffline(throttle){
 if(!reg?.active||throttle&&Date.now()-lastCheck<60000)return;
 lastCheck=Date.now();reg.active.postMessage('check');
 if(throttle)reg.update().catch(()=>{});
}
if(cache!=='none'){
 hadController=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data?.type!=='offline')return;
  const was=cache;missingFiles=e.data.missing.length;
  cache=e.data.core?'failed':missingFiles?'partial':'ready';
  network();
  if(entered&&was==='preparing'&&!hadFirst&&cache==='ready'&&!dialog.open&&view===0&&!$('#status').textContent)statusMessage(tr('オフライン準備完了 · インターネットがなくても開けます|오프라인 준비 완료 · 인터넷 없이도 열 수 있어요|Offline ready · Opens without internet'));
 });
 const hadFirst=hadController;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!hadController){hadController=true;return}       // first install took control: not an update
  if(reloading){reloading=false;location.reload();return} // the update we asked for: reload exactly once
  updateBar('applied');                                    // another tab applied it
 });
 navigator.serviceWorker.register('./sw.js').then(r=>{
  reg=r;
  if(r.waiting)offerUpdate(r.waiting);
  watchInstall(r.installing);
  r.addEventListener('updatefound',()=>watchInstall(r.installing));
  return navigator.serviceWorker.ready;
 }).then(()=>checkOffline(false)).catch(()=>{cache='failed';network()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)checkOffline(true)});
}
