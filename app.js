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
  back: '<path d="m15 18-6-6 6-6"/>',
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
 play:'<circle cx="12" cy="12" r="9"/><path d="M5.5 5.8c4 3.4 4 9 0 12.4m13-12.4c-4 3.4-4 9 0 12.4"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>',
 share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4m-7.6 6.8 7.6 4.4"/>',
 gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
 sos:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6m5.6 5.6 3.6 3.6m0-12.8-3.6 3.6m-5.6 5.6-3.6 3.6"/>',
 home:'<path d="M3 11 12 3l9 8M5 9.5V21h14V9.5"/>',
 train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4m6 4-2-4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 planner:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13 7 4 4"/>',
 trash:'<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
 bag:'<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
});
const $=s=>document.querySelector(s), langs=['ja','ko','en','zh'], langNames=['日本語','한국어','English','简体中文'];
const jstDate=(at=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(at);
let today=jstDate()
function refreshDay(at){
 const date=jstDate(at instanceof Date?at:undefined)
 if(document.hidden)return
 // Back on the phone after a while: "leave now" on home has to be about this moment.
 if(date===today){if(entered&&view===3&&!document.querySelector('dialog[open]'))render();return}
 today=date
 defaults.date=date
 if(!entered){
  // Midnight passed during the questions. Flights belong to the date that is over.
  if(plan.date<date){if(ask.end<date){ask.end=date;ask.takeoff=''}plan.date=date;ask.land=''}
  ask.late=false;saveAsk()
  if(ask.step===2&&view!==1&&!document.querySelector('dialog[open]'))render()
  return
 }
 if(view===3)openToday()
 render()
}
document.addEventListener('visibilitychange',refreshDay)
window.addEventListener('pageshow',refreshDay)
// Shared links leave out values equal to these, so changing one also changes links already sent.
const lastDate=()=>addDays(today,730); // the furthest day a date field offers
const defaults={kids:true,flight:'',interest:'any',mustR:false,mealId:'',until:'',mustN:false,buggy:false,walkOnly:false,pause:false,play:false,sibling:-1,delays:{},age:2,needs:['n','s','r'],area:0,date:today,rain:false,short:false,start:'09:30',from:'',napAt:'13:00',napMin:90,feed:180,base:''};
let storage=true, state={}, view=4, filter='all', findMap=false, map, current, timer;
try{state=JSON.parse(localStorage.getItem('tabion.v1'))||{}}catch{storage=false}
if(!state||typeof state!=='object')state={};
// A stored trip skips the first questions. Views: 0 itinerary, 1 find, 2 saved, 3 home, 4 questions.
entered=!!(state.plan||state.days);
if(entered)view=3;
const hint=new URLSearchParams(location.search).get('lang')||(typeof state.lang==='string'&&state.lang)||navigator.language.slice(0,2);
let lang=Math.max(0,langs.indexOf(hint.toLowerCase().split('-')[0]));
const tr=s=>{const parts=s.split('|');return lang===3?(parts[3]??zh[parts[0]]??parts[2]??parts[0]):parts[lang]??parts[0]}
const name=p=>p.names[3]&&lang===3?p.names[3]:lang===3?zhNames[p.id]||p.names[2]||p.names[0]:p.names[lang];
const clone=o=>JSON.parse(JSON.stringify(o));
// Real calendar dates only (rejects 2026-02-31), within the date input's range.
const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&d<='2099-12-31'&&!isNaN(Date.parse(d+'T00:00:00Z'))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
// Cached: route search asks for the same few dates many thousand times.
const dayCache=new Map()
const addDays=(d,n)=>{const k=d+'/'+n;let v=dayCache.get(k);if(v===undefined)dayCache.set(k,v=new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10));return v};
// Flight days. plan.flight says which end of the day a flight set: '' none, 'in' start, 'out' until, 'both'.
// The times themselves live in start and until, so the family can edit them like on any other day.
const arriving=(p=plan)=>['in','both'].includes(p.flight),leaving=(p=plan)=>['out','both'].includes(p.flight);
function flightDay(land,takeoff){
 const f=rules.flight;
 return {flight:land&&takeoff?'both':land?'in':takeoff?'out':'',...land&&{start:clock(mins(land)+f.toStay)},...takeoff&&{until:clock(Math.max(0,mins(takeoff)-f.leaveBy))}};
}
// Which of the two times cannot be planned, and why.
function flightError(land,takeoff,oneDay){
 const f=rules.flight;
 if(land&&(mins(land)<f.night||mins(land)+f.toStay>=1440))return ['askLand','宿に着くのが深夜0時を過ぎます。宿に着いた翌朝を開始日にして、到着時刻は空けてください。|숙소에 자정 넘어 도착해요. 자고 일어난 날을 시작일로 하고 도착 시각은 비워 주세요.|You reach the stay after midnight. Start the trip on the next morning and leave the landing time empty.|到达住处时已过午夜。请将次日早晨设为开始日期，并将到达时间留空。'];
 if(land&&takeoff&&oneDay&&takeoff<=land)return ['askTakeoff','出発が到着より前です。日付と時刻を確認してください。|출발이 도착보다 빨라요. 날짜와 시각을 확인해 주세요.|Take-off is before landing. Check the dates and times.|起飞早于到达，请检查日期和时间。'];
 return null;
}
// start is when this family usually leaves (or reaches the stay on the arrival day). from is when it really leaves on the
// day itself, '' until that differs. Only from changes during the day, so other days keep the usual time.
const startOf=(p=plan)=>p.from||p.start;
const setStart=time=>plan.date===today?{from:time}:{start:time};
// Planning for today: nobody can leave before now.
const leaveNow=(p,now=nowJST())=>p.date===today&&now>mins(startOf(p))?{...p,from:clock(now)}:p;
// A suggested day that is worked out again starts from now. A route the family set, or kept, stays as it is.
const onward=p=>p.kept?.length||Array.isArray(p.manual)&&p.manual.length?p:leaveNow(p);
// A flight day with too little time left. Stops the family adds by hand still count.
const moving=()=>!!plan.flight&&!custom()&&(plan.until?mins(plan.until):rules.flight.dayEnd)-mins(startOf())<rules.flight.minDay;
const movingLabel='移動する日|이동하는 날|Travel day|移动日';
const airportNote='空港との移動時間は目安です。航空会社の案内を先に確認してください。|공항 이동 시간은 예상이에요. 항공사 안내를 먼저 확인하세요.|Airport travel times are estimates. Check your airline’s instructions first.|往返机场的时间为估计，请先确认航空公司的说明。';
const reachStay='宿に到着予定|숙소 도착 예상|Expected at your stay|预计到达住处',backBy='宿に戻る目標|숙소 복귀 목표|Back at your stay by|返回住处目标';
const flightTimes=()=>[arriving()&&tr(reachStay)+' '+plan.start,leaving()&&plan.until&&tr(backBy)+' '+plan.until].filter(Boolean).join(' · ');
const flightNote=()=>plan.flight?`<div class="aside"><p>${flightTimes()}</p><p>${tr(airportNote)}</p></div>`:'';
// On the arrival day a nap that should already be under way starts on reaching the stay.
const napTime=()=>{const a=mins(plan.napAt),s=mins(plan.start);return arriving()&&s>a&&s<a+plan.napMin?s:a};
// Settings that belong to the family rather than to one day's route; a new day starts from these.
const familyOf=p=>({...defaults,kids:p.kids,interest:p.interest,mustR:p.mustR,until:leaving(p)?'':p.until,mustN:p.mustN,buggy:p.buggy,walkOnly:p.walkOnly,pause:p.pause,play:p.play,sibling:p.sibling,age:p.age,needs:p.needs,start:arriving(p)?defaults.start:p.start,napAt:p.napAt,napMin:p.napMin,feed:p.feed,base:p.base,short:p.short});
// Stored data comes from this browser, but old versions or edits can leave odd values: sanitize like a shared link.
const restore=o=>{try{return {...defaults,...sanitize(o||{})}}catch{return {...defaults}}};
let plan, days={}, progress={}, undoStack=[], delayUntil=0, delayTarget='';
let saved=new Set((Array.isArray(state.saved)?state.saved:[]).filter(id=>Object.hasOwn(db,id)));
const tags={n:'授乳室|수유실|Nursing',s:'ベビーカー貸出|유모차 대여|Stroller loan',f:'持ち込み食|지참 식사|Packed food',r:'休憩スペース|휴식 공간|Rest space',d:'おむつ替え|기저귀 교환|Changing table'};
const glyph={n:'bottle',s:'stroller',f:'food',r:'bench',d:'care'};
const areas=['おまかせ|자동 추천|Suggested','博多周辺|하카타 주변|Hakata','大濠・六本松|오호리·롯폰마쓰|Ohori & Ropponmatsu','百道浜|모모치하마|Momochi','海の中道|우미노나카미치|Uminonakamichi','天神|텐진|Tenjin'];
const ages=['0–1','2–3','4–6','7+'];
const ageText=i=>i===3?tr('7歳〜|7세 이상|7+ yr'):ages[i]+tr('歳|세| yr');
const ageLabel=()=>plan.kids?ageText(plan.age):tr(soloLabel);
// Travelling without children. The age becomes 7+, so the same planning works and older versions can still open a shared link.
const soloLabel='大人だけ|아이 없이|Adults only|仅成人';
const soloKeys=['r','f'];
const withoutKids=p=>({...p,kids:false,age:3,sibling:-1,buggy:false,mustN:false,needs:(p.needs||['r']).filter(k=>soloKeys.includes(k))});
const soloStart=p=>({...withoutKids({...p,needs:['r']}),napMin:0,feed:240});
const kidsStart=()=>({kids:true,age:defaults.age,sibling:-1,needs:[...defaults.needs],napAt:defaults.napAt,napMin:defaults.napMin,feed:defaults.feed});
const facilityKeys=()=>['n','d','r','s','f'].filter(k=>plan.kids||soloKeys.includes(k));
// Built for children. Still listed in search, but not suggested to adults on their own.
const kidsOnly=p=>p.extra?.age?.value==='preschool'||['aikuru','anpan','kidzania','baobab'].includes(p.id);
// Wording for a family with children, and for everyone else.
const who=(family,solo)=>tr(plan.kids?family:solo);
// Needs that are only about looking after a child, and words written for them. Without children these are not shown; the data stays.
const kidNeeds=['n','d','water','play','shop','babyfood']
const childWords=/수유|기저귀|분유|이유식|유모차|아기|아이|어린이|아동|놀이터|놀이방|물티슈|보호자|미취학|초등|중학생|영유아|키즈|授乳|おむつ|ミルク|離乳|ベビー|赤ちゃん|子ども|子供|キッズ|お子|こども|乳幼児|未就学|小学|中学生|保護者|遊び場|調乳|nursing|diaper|nappy|formula|\bbab(y|ies)|child|\bkids?\b|stroller|\bcrib|playground|wipes|toddler|infant|preschool|elementary|junior high|guardian|哺乳|喂奶|尿布|奶粉|辅食|婴|儿童|孩子|游乐场|湿巾|亲子|学龄|小学|监护|\d(세|歳|岁) ?(미만|未満|以下)|under \d/i
// Floor and street names as written on site, with a reading in front for other languages.
function floorName(f){
 if(lang===0||!f)return f
 return f.replace('くうてん',tr('くうてん|쿠텐(くうてん)|Kuten (くうてん)|Kuten（くうてん）')).replace(/^(東?)(\d+)番街$/,(all,east,n)=>tr(`|${east?'동':''}${n}번가|${east?'East ':''}${n}-bangai|${east?'东':''}${n}番街`)+(lang===3&&!east?'':`(${all})`))
}
// Drops the sentences written for children. A price line keeps the adult prices. A children's place keeps everything.
function forParty(text,p){
 if(plan.kids||p&&kidsOnly(p))return text
 return text.split(/(?<=[。！？]|[.!?]\s)/).map(s=>!childWords.test(s)?s:!/[円¥]|엔|yen|日元/i.test(s)?'':s.split(/(?<=[、，]|,\s)/).filter(c=>!childWords.test(c)).join('').replace(/[,、，]\s*$/,'')).join('').trim()
}
// Usual closure on a date: weekly day, official yearly or dated closures, nth weekday, month end.
// Holiday shifts apply where calendar.json gives the place a shift; otherwise their notes show in the place detail.
function closed(p,date){
 // Callers like stops.some(closed) pass an index as the second argument: only a date string counts.
 if(typeof date!=='string')date=plan.date;
 const d=new Date(date+'T12:00:00Z'),wd=d.getUTCDay(),md=date.slice(5),c=p.closures||{};
 const override=ruleFor(p,date)
 if(override)return ['partial','closed'].includes(override.status)
 const off=p.extra?.closed?.value
 if(off===date||off?.startsWith('weekly:')&&!calendarData.policies[p.id]?.shift&&off.slice(7).split(',').includes(String(wd)))return true
 if(!eligibleDay(p,date))return true;
 if(weeklyOff(p,date))return true;
 if(c.off?.some(r=>{const [a,b=a]=r.split('~'),v=a.length>5?date:md;return a<=b?v>=a&&v<=b:v>=a||v<=b}))return true;
 if(c.nth&&wd===c.nth[0]&&c.nth[1].includes(Math.ceil(d.getUTCDate()/7)))return true;
 if(c.monthEnd){const last=addDays(date,1).endsWith('-01');if(last&&wd!==0||d.getUTCDate()===1&&wd===1)return true}
 return false;
}
const closedText='通常は休館日です。例外は公式サイトでご確認ください。|통상 휴관일입니다. 예외 개관은 공식 안내를 확인하세요.|Usually closed on this day. Check exceptions with the venue.';
const unknown='子育て設備は未確認です。|육아 편의시설 정보는 미확인입니다.|Family facilities have not been verified.';
// tabion.v1 keeps lang, plan and saved as before; days, progress, undo and mode are added alongside.
// The active day is always kept in days under its own date.
function persist(){
 if(!entered)return // looking around without a trip stores nothing
 // Store the day's places. A later day that now shares one is marked, never rewritten.
 const before=days[plan.date]?.kept||days[plan.date]?.manual
 const now=custom()?plan.manual:recommend().stops.map(p=>p.id)
 plan.kept=custom()||!now.length?null:now
 if(before&&before.join()!==now.join())for(const step of [-1,1])for(let d=addDays(plan.date,step);days[d];d=addDays(d,step))
  if((days[d].kept||[]).some(id=>now.includes(id)&&!before.includes(id)))days[d].again=true
 days[plan.date]=snapshot(plan);
 try{localStorage.setItem('tabion.v1',JSON.stringify({lang:langs[lang],plan,saved:[...saved],days,progress,undo:undoStack,mode:'plan'}))}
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
 delayUntil=0;
 remember();
 plan=restore(u.plan);days=u.days||{};
 for(const [d,p] of Object.entries(u.progress||{}))progress[d]??=p;
 persist();render();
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
const condition='条件あり|조건 있음|Conditions apply|有条件';
const unmatched='未確認|미확인|Unknown|未确认';
const confirmed='利用できます|이용 가능|Available|可使用';
const shut='休館|휴관|Closed|闭馆';
const restricted='対象外|대상 아님|Ineligible';
const absent='なし|없음|Not available';
// 2 listed, 1 conditional, 0 none or unknown, -1 not for this age.
function level(p,k){
 const f=p.facilities[k];
 if(f?.s!=='yes'&&f?.s!=='cond')return 0;
 if(f.ages&&!f.ages.includes(youngest()))return -1;
 return f.s==='cond'?1:2;
}

// One word and one colour per state, always written out.
const facilityState=(p,k)=>[restricted,p.facilities[k]?.s==='no'?absent:unmatched,condition,confirmed][level(p,k)+1]
const stateClass=(p,k)=>['off',p.facilities[k]?.s==='no'?'off':'','cond','ok'][level(p,k)+1]
const womenOnly='女性専用|여성 전용|Women only|仅限女性'
const facNote=(f,d=plan.date)=>f?[f.note&&tr(f.note),f.notice&&(!f.until||d<=f.until)&&tr(f.notice)].filter(Boolean).join(' '):'';
// Nearby results spell out the state in text, with its terms directly below.
const facilityUse=(p,k)=>{
 const f=p.facilities[k]
 return `<span class="badges"><span class="badge ${stateClass(p,k)}">${tr(facilityState(p,k))}</span>${f?.access==='women_only'?`<span class="badge cond">${tr(womenOnly)}</span>`:''}</span>${facNote(f)&&forParty(facNote(f),p)?`<small>${forParty(facNote(f),p)}</small>`:''}`
}

// Takes a list sorted by distance. If the closest are all conditional, the nearest listed one is added as a last row.
const closest=(list,k,max)=>{
 const top=list.slice(0,max),sure=top.some(p=>level(p,k)===2)?null:list.find(p=>level(p,k)===2)
 return sure?[...top,sure]:top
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
const childLabels=['amenities','crib','rail','bath','stroller','heat','chair','family','age','water'];
const originLabels={official:'公式|공식|Official',legacy:'既存資料|기존 자료|Existing source',public:'公開資料|공개 자료|Public',estimate:'推定|추정|Estimate',interview:'聞き取り|인터뷰|Interview',observation:'現地観察|현장 관찰|Observation',conflict:'情報不一致|정보 불일치|Conflict'}
const stateLabels={yes:confirmed,no:absent,cond:condition,unknown:unmatched,na:'該当なし|해당 없음|N/A'}
function cite(f){
 const link=f.source?.startsWith('https:')?`<a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels[f.kind])} ↗</a>`:tr(originLabels[f.kind])+' '+f.source
 return link+' · '+f.at+(f.survey?' · '+tr('調査|조사|Field date')+' '+f.survey:'')
}
function evidencePanel(p){
 let html=p.address?`<p lang="ja">${p.names[0]} · ${p.address}</p><small>${cite(p.addressFrom||p)}${p.geo?` · <a href="${p.geo}" target="_blank" rel="noopener">${p.geo.includes('gsi.go.jp')?'国土地理院 · ':p.geo.includes('openstreetmap.org')?'OpenStreetMap · ':''}${tr('概略位置|대략적 위치|Approx. location')} ↗</a>`:''}</small>`:''
 // Age rows also carry the adult price, so they are cut by sentence instead of being left out.
 const solo=!plan.kids&&!kidsOnly(p),childOnly=k=>k!=='age'&&(childLabels.includes(k)||Object.hasOwn(tags,k)&&!soloKeys.includes(k))
 for(const [key,label] of Object.entries({...tags,...labels})){
  const list=evidence.history[p.id+'.'+key]
  if(!list||Object.hasOwn(tags,key)&&list.length===1||solo&&childOnly(key))continue
  const rows=list.map(f=>{const text=[['age','closed'].includes(key)?'':f.value||'',f.note?tr(f.note):''].filter(Boolean).join(' ');return {f,text,shown:forParty(text,p)}}).filter(r=>r.shown||!r.text)
  if(!rows.length)continue
  html+=`<div class="ev"><b>${tr(label)}</b> ${evidence.conflicts.includes(p.id+'.'+key)?tr(originLabels.conflict):''}${rows.map(({f,shown})=>`<p>${tr(stateLabels[f.s]||unmatched)} · ${shown}</p><small>${cite(f)}</small>`).join('')}</div>`
 }
 for(const [key,f] of Object.entries(p.extra||{})){
  if(!key.startsWith('x_')&&!key.startsWith('route:'))continue
  const list=evidence.history[p.id+'.'+key]
  html+=`<div class="ev">${f.conflict?tr(originLabels.conflict):''}${list.map(x=>`<p><b>${x.title?tr(x.title):name(byId(x.to))+' · '+x.value+tr(perMin)}</b> · ${tr(stateLabels[x.s])} · ${forParty(tr(x.note),p)}</p><small>${cite(x)}</small>`).join('')}</div>`
 }
 const missing=['stroller','heat','steps','lift','chair','hours','fees','booking'].filter(k=>!(solo&&childLabels.includes(k))&&!p.extra?.[k]&&!(k==='hours'&&calendarData.clinics.places[p.id]))
 return html+(missing.length?`<small>${tr(unmatched)} · ${missing.map(k=>tr(labels[k])).join(', ')}</small>`:'')
}
function helpLinks(){
 return `<div class="help"><small>${tr('番号は電話、↗ はインターネットを使います。|번호는 전화로, ↗ 표시는 인터넷으로 연결돼요.|Numbers make a phone call. ↗ needs the internet.|号码会拨打电话，↗ 需要联网。')}</small><a href="tel:119">${tr('救急・消防|구급·소방|Ambulance / fire')} 119</a>
 <a href="tel:05038162787">${tr('旅行相談|관광 문의|Visitor help')} 050-3816-2787</a>
 <small><a target="_blank" rel="noopener" href="https://www.japan.travel/en/plan/hotline/">JNTO ↗</a> · 2026-12-14 · EN/KO/ZH · 24h</small></div>`
}
const youngest=()=>plan.sibling>=0?Math.min(plan.age,plan.sibling):plan.age
const emptyReason='条件に合うコースがありません。時間・エリア・必須条件を確認してください。|조건에 맞는 일정이 없습니다. 시간·지역·필수 조건을 확인하세요.|No matching trip. Check times, area and requirements.'
function constraints(day){
 const issues=[]
 if(plan.until&&day.end>mins(plan.until))issues.push(tr('帰着期限超過|귀가 마감 초과|Late return'))
 if(plan.walkOnly&&[...day.rows.map(r=>r.leg),day.home,day.rest?.leg].some(l=>l&&!l.walking))issues.push(tr('徒歩範囲外|도보 범위 초과|Beyond walking range'))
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


const appealPoints=p=>appeal[p.id]?.[plan.rain?'rain':'dry']||0;
const mins=s=>+s.slice(0,2)*60+ +s.slice(3);
// Times past midnight carry a next-day mark.
// Times are picked from a list with a first and a last entry: the browser's own time wheel turns forever.
// A stored time that is not on the list keeps its place in it.
const timeOptions=(value,from,to,step,empty)=>{
 const all=[];for(let m=from;m<=to;m+=step)all.push(m)
 const at=value&&mins(value)<from&&to>1440?mins(value)+1440:value?mins(value):-1
 if(value&&!all.includes(at))all.push(at)
 return (empty?`<option value="">${tr(empty)}</option>`:'')+all.sort((a,b)=>a-b).map(m=>{const t=clock(m%1440);return `<option ${t===value?'selected':''}>${t}</option>`}).join('')
}
const napTimes=()=>timeOptions(plan.napAt,540,1080,15);
const clock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+(m>=1440?tr('（翌日）| (다음 날)| (+1 day)'):'');
// A private point is stored locally as a bounded numeric pair. Strip it when sharing.
function privatePoint(id){
 if(typeof id!=='string'||!/^pin:33[.]\d{5},130[.]\d{5}$/.test(id))return null
 const [lat,lng]=id.slice(4).split(',').map(Number)
 if(lat<33.428||lat>33.738||lng<130.12||lng>130.576)return null
 return {point:[lat,lng],id,names:['指定地点','내 출발지','My start point','我的起点'],type:'pin'}
}
let picker=null
// near: the point is only where to search from. The start of the trip stays as it is.
// The map picture carries no names. Stations are already in the data, so they are written on it when zoomed in.
function stationNames(m,layer,taken=[]){
 if(m.getZoom()<=13)return
 for(const p of Object.values(db)){
  if(p.type!=='transport'||!p.names[0].endsWith('駅')||!m.getBounds().contains(p.point))continue
  const at=m.latLngToLayerPoint(p.point)
  if(taken.some(q=>Math.abs(q.x-at.x)<72&&Math.abs(q.y-at.y)<28))continue
  taken.push(at)
  L.tooltip({permanent:true,direction:'center',className:'station'}).setLatLng(p.point).setContent(name(p).replace(/^地下鉄|^지하철 | subway station$/,'')).addTo(layer)
 }
}
function pickBase(near=false){
 dialog.innerHTML=`<div class="top"><h2>${tr(near?'地図で基準の場所を選ぶ|지도에서 기준 위치 찍기|Pick where you are|在地图上选择基准位置':'地図で出発地を指定|지도에서 출발지 선택|Pick a start point')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr(near?'地図を動かして、中央を合わせてください。この端末にだけ残り、出発地は変わりません。経路を開くとGoogleに送信されます。|지도를 움직여 가운데를 맞춰 주세요. 이 기기에만 남고 출발지는 바뀌지 않아요. 길찾기를 열면 Google에 전달돼요.|Move the map to centre the spot. It stays on this device and your start does not change. It is sent to Google when you open directions.|移动地图对准中央。此位置只留在本机，出发地不变。打开路线时会发送给Google。':'地図を動かし、中央を出発地にします。この地点は共有リンクに含まれません。経路検索時にはGoogleに送信されます。|지도를 움직여 가운데에 출발지를 맞추세요. 이 좌표는 공유 링크에서 제외됩니다. 길찾기를 열면 Google에 전달됩니다.|Move the map to center your start. Coordinates are omitted from shared links and sent to Google when you open directions.')}</p>
 <div id="pickMap"></div><p id="coords"></p>
 <button class="wide primary" data-setpoint="${near?'near':''}">${tr(near?'ここを基準に探す|여기를 기준으로 찾기|Search from here|以此处为基准查找':'中央を出発・帰着地に|가운데를 출발·귀가 지점으로|Start and end here')}</button>`
 openDialog()
 const bounds=[[33.428,130.12],[33.738,130.576]]
 picker=L.map('pickMap',{minZoom:11,maxZoom:16,maxBounds:bounds,attributionControl:false}).setView((near&&nearPoint()||baseOf()||db.hakata).point,14)
 const tile=L.imageOverlay('fukuoka-city.webp',bounds)
 tile.on('error',()=>{if(picker){$('[data-setpoint]').disabled=true;$('#coords').textContent=tr('地図を読み込めません。登録場所を選択してください|지도 로딩 실패. 등록 장소를 선택하세요|Map unavailable. Choose a listed place.')}}).addTo(picker)
 L.imageOverlay('fukuoka-map.webp',[[33.548,130.305],[33.647,130.467]]).addTo(picker)
 const stations=L.layerGroup().addTo(picker),label=()=>{stations.clearLayers();stationNames(picker,stations)}
 picker.on('zoomend moveend',label);label()
 L.control.attribution({prefix:false}).addTo(picker).addAttribution('OpenFreeMap · OpenMapTiles · © OpenStreetMap')
 const coordinates=()=>{const c=picker.getCenter();$('#coords').textContent=c.lat.toFixed(5)+','+c.lng.toFixed(5)}
 picker.on('move',coordinates);coordinates()
}
// Stays assumed near a zone (research/zones.json) for families without one yet. They set travel and rest times only:
// never a place to navigate to, and a real stay replaces them.
const assumedStay='{}付近の宿と想定|{} 근처 숙소로 가정|Assumed stay near {}|假定住在{}附近'
const zoneStays=new Map(Object.entries(evidence.zones?.stays||{}).map(([z,near])=>{
 const id='zone:'+z,names=near.split('|')
 return [id,{id,type:'zone',near,point:evidence.zones.zones[z],names:assumedStay.split('|').map((t,i)=>t.replace('{}',names[i]))}]
}))
const baseOf=()=>privatePoint(plan.base)||zoneStays.get(plan.base)||db[plan.base]||lodgings.find(h=>h.id===plan.base)||null;
// realBase: a start point that can be navigated to. knownStay: a real stay the family can go back and rest in.
const realBase=()=>{const b=baseOf();return b&&b.type!=='zone'?b:null}
const knownStay=()=>{const b=stayBase();return b&&b.type!=='zone'?b:null}
// Walking metres from the OSRM table, or straight line × 1.3 where the table has no entry.
const metres=(a,b)=>a===b?0:Number.isFinite(walk(a.id,b.id))?walk(a.id,b.id):Math.round(distance(a,b)*1300);
// Design values until timed on site: stroller walk 50 m/min; transit 15 min access + 2.5 min/km.
// line: no road-network distance for this pair, so m is straight line × 1.3.
const legCache=new Map()
function legInfo(a,b){
 const k=a.id+'>'+b.id+(plan.buggy?'+':'')
 let v=legCache.get(k)
 if(!v)legCache.set(k,v=measureLeg(a,b))
 return {...v} // callers stamp their own start time on it
}
function measureLeg(a,b){
 const m=metres(a,b), known=legs.find(l=>l.a===a.id&&l.b===b.id||l.a===b.id&&l.b===a.id);
 const timed=a.extra?.['route:'+b.id]
 if(timed?.value)return {m,walking:m<=1500&&!known,line:!Number.isFinite(walk(a.id,b.id)),known,min:timed.value,estimate:false,timed}
 const walking=m<=1500&&!known, line=!Number.isFinite(walk(a.id,b.id));
 return {m,walking,line,known,min:(known?.min??(walking?Math.ceil(m/50):Math.round(15+m/400)))+(plan.buggy?(walking?5:10):0),estimate:true};
}
// Clock times for a route from the start time, plus feeding and nap checks.
// pos is the stop an event is listed after (-1 before the first stop).
// With a stay as the base, the family goes back for the nap before the first visit that would run into it
// (rest.after = number of stops before the nap). A day that simply ends before nap time naps there too (rest.closing).
const stayBase=()=>{const b=baseOf();return b&&['hotel','pin','zone'].includes(b.type)?b:null}
// Playgrounds and seats from map data. Nobody has checked them on site, and the app says so.
const spots=key=>(evidence.nearby?.[key]||[]).map(([lat,lon,osm,names])=>({id:'osm:'+osm,osm,type:'pin',point:[lat,lon],names}));
const playgrounds=spots('play'),seats=spots('seats'),toilets=spots('toilets');
const spotName=q=>q.names?q.names[lang]||q.names[0]:tr('公園の遊び場|공원 놀이터|Park playground|公园游乐场');
const mapNote=()=>tr('地図データ|지도 자료|Map data|地图数据')+' '+evidence.nearby.at+' · '+tr('現地未確認|현장 미확인|not checked on site|未实地确认');
const spotLink=(from,q,label=spotName(q))=>`<a class="textlink" target="_blank" rel="noopener" href="${directions(from,q)}">${label}${icon('external')}</a>`;
const seatLabel='ベンチ・あずまや|벤치·쉼터|Bench or shelter|长椅·凉亭';
// A seat close to the straight line between two stops, as near the middle as possible.
function seatBetween(a,b){
 if(a.type==='zone'||b.type==='zone')return;
 const d=distance(a,b),off=q=>Math.abs(distance(a,q)-distance(q,b));
 return seats.filter(q=>distance(a,q)+distance(q,b)-d<=rules.breaks.seat&&Math.min(distance(a,q),distance(q,b))>=d/4).sort((x,y)=>off(x)-off(y))[0];
}
// Playground and seats around a place, for its detail page.
function nearbyPanel(p){
 const play=plan.kids&&nearestPlay(p),near=seats.filter(q=>distance(p,q)<=.25).sort((a,b)=>distance(p,a)-distance(p,b));
 if(!play&&!near.length)return '';
 const far=q=>tr('直線 |직선 |Direct |直线 ')+km(distance(p,q)*1000);
 return `<h3>${who('近くで遊ぶ・休む|근처에서 놀기·쉬기|Play and rest nearby|附近玩耍与休息','近くで休む|근처에서 쉬기|Rest nearby|附近休息')}</h3><ul class="plain">
 ${play?`<li><b>${tr('遊び場|놀이터|Playground|游乐场')}</b><span>${spotLink(p,play)} · ${far(play)}</span></li>`:''}
 ${near.length?`<li><b>${tr(seatLabel)}</b><span>${spotLink(p,near[0],tr('いちばん近い所|가장 가까운 곳|Nearest|最近的一处'))} · ${far(near[0])} · ${tr('250 m以内に|250 m 안에 |Within 250 m: |250 m内 ')}${near.length}${tr('か所|곳||处')}</span></li>`:''}</ul>
 <small>${mapNote()} · <a href="https://www.openstreetmap.org/${(play||near[0]).osm}" target="_blank" rel="noopener">© OpenStreetMap ↗</a></small>`;
}
const playNear=new Map()
function nearestPlay(p){
 if(!playNear.has(p.id))playNear.set(p.id,playgrounds.filter(q=>distance(p,q)<=rules.breaks.reach).sort((a,b)=>distance(p,a)-distance(p,b))[0]);
 return playNear.get(p.id);
}
// The day as shown: the timetable plus a meal and some free play, added only where nothing else gets worse.
// Route search uses the bare timetable, so breaks never change which places are suggested.
function schedule(stops){
 let day=timetable(stops);
 if(!plan.play||!stops.length)return day;
 const breaks=[],plain=day,b=rules.breaks,napAt=napTime(),bad=d=>d.events.filter(e=>!e.ok).length;
 const add=x=>{
  const next=timetable(stops,[...breaks,x]),e=next.events.find(e=>e.type==='play');
  if(next.nap!==plain.nap||next.half!==plain.half||next.rest?.at!==plain.rest?.at||next.rest?.after!==plain.rest?.after||bad(next)>bad(plain)||next.end>=1440||constraints(next).length>constraints(plain).length)return false;
  if(x.type==='play'&&(e.end>b.dusk[+![11,12,1,2].includes(+plan.date.slice(5,7))]||plan.napMin&&e.at<napAt+plan.napMin&&e.end>napAt))return false;
  breaks.push(x);day=next;return true;
 };
 const lunch=day.events.find(e=>e.type==='feed'&&e.ok&&e.at>=b.lunch[0]&&e.at<=b.lunch[1]&&stops[e.pos]===e.place&&(level(e.place,'f')===2||isFood(e.place)));
 if(lunch&&!day.rows[lunch.pos].meal&&!day.rows[lunch.pos].pause)add({type:'meal',after:lunch.pos,at:lunch.at,min:b.min});
 // Free play is for children who walk, on dry days, unless a stop is already a play facility.
 if(plan.kids&&!plan.rain&&Math.max(plan.age,plan.sibling)>0&&!stops.some(p=>p.id.endsWith('play')||['aikuru','anpan'].includes(p.id))){
  // During a park visit first, then before the nap, then the closest playground.
  const late=x=>+(!!plan.napMin&&x.r.leave>napAt);
  day.rows.map((r,after)=>{
   const place=nearestPlay(r.p),walk=place&&legInfo(r.p,place).min;
   return {r,place,x:{type:'play',after,min:b.min,walk,place,during:!indoor.has(r.p.id)&&r.leave-r.arrive>=b.min+walk*2}};
  }).filter(x=>x.place).sort((x,y)=>y.x.during-x.x.during||late(x)-late(y)||distance(x.r.p,x.place)-distance(y.r.p,y.place)).some(({x})=>add(x));
 }
 return day;
}
// Minutes until p opens when the family would arrive at t, if that is short enough to wait out.
function waitFor(p,t,max){
 const x=resolveAvailability(p,addDays(plan.date,Math.floor(t/1440)),t,t);
 return x.status==='early'&&x.next-t%1440<=max?x.next-t%1440:0;
}
function timetable(stops,breaks=[]){
 const base=baseOf(), rows=[], hotel=stayBase();
 const s=mins(startOf()), a=napTime(), len=plan.napMin;
 // Leaving during the nap: what is left of it comes first, wherever the family is. The same just before it when there is
 // no stay to go back to, as no visit ends in time. A route the family set is not held back for that.
 const early=hotel&&len>=rules.nap.hotelMin||plan.manual?.length?0:rules.nap.before;
 const left=!!(plan.from&&len&&stops.length&&s>=a-early&&s<a+len), asleep=Math.max(s,a);
 const napping=!!(len&&stops.length&&a+len>s), canRest=napping&&!left&&hotel&&len>=rules.nap.hotelMin&&(a>s||a===s&&arriving());
 let t=left?a+len:s, prev=base, rest=left?{after:0,leg:null,arrive:asleep,at:asleep,end:a+len,left:asleep>a?'left':'name'}:null, start=s;
 const outdoor=plan.buggy&&!plan.rain&&!rules.nap.winter.includes(+plan.date.slice(5,7)), extra=[];
 // Reaching the stay this much after nap time still leaves a nap that counts as fine.
 const late=Math.floor(len*(1-rules.nap.ok));
 for(const p of stops){
  const meal=p.food?.find(f=>f.id===plan.mealId)
  const pause=meal?45:plan.pause&&rows.length%2===1?30:0,delay=plan.delays[p.id]||0;
  // A meal is eaten at the stop at its usual time, and the visit gets that much longer.
  const eat=breaks.find(x=>x.type==='meal'&&x.after===rows.length);
  let length=(stay[p.id]||60)+pause+delay+(eat?.min||0);
  if(canRest&&!rest){
   const reach=t+(prev&&prev!==p?legInfo(prev,p).min:0);
   const done=reach+waitFor(p,reach,rules.opening[rows.length?'next':'first'])+length+(p!==base?legInfo(p,base).min:0);
   const back=prev!==base?legInfo(prev,base):null;
   if(done>a+late&&(!back||back.min*2<=rules.nap.roundTrip&&t+back.min<=a+late)){
    if(back){back.start=t;t+=back.min}
    const from=Math.max(a,t);
    rest={after:rows.length,leg:back,arrive:t,at:from,end:from+len};
    t=rest.end;prev=base;
   }
  }
  const leg=prev&&prev!==p?legInfo(prev,p):null;
  // Too early for the first stop: leave later. Too early for a later one: wait at the door.
  const first=!rows.length&&(!rest||left), wait=waitFor(p,t+(leg?.min||0),rules.opening[first?'first':'next']);
  if(first)start=t+=wait;
  if(leg){leg.start=t;t+=leg.min}
  if(!first)t+=wait;
  // date: the calendar day of arrival, so stops after midnight are checked against the next day's closures.
  const arrive=t;
  // A stroller nap at an open-air stop: stay until the child has slept.
  if(napping&&!rest&&outdoor&&napOk.has(p.id)&&arrive<=a+late&&arrive+length>a)length=Math.max(length,a+len-arrive);
  rows.push({p,leg,meal,pause,delay,wait:first?0:wait,arrive,leave:t+=length,date:addDays(plan.date,Math.floor(arrive/1440))});
  // A break starts and ends at the stop; walk is one way.
  // Inside an open-air visit (x.during) it takes no extra time.
  for(const x of breaks)if(x.type==='play'&&x.after===rows.length-1){
   const at=x.during?t-x.walk-x.min:t+x.walk;
   extra.push({type:x.type,at,end:at+x.min,ok:true,place:x.place,walk:x.walk,during:!!x.during,pos:x.after});
   if(!x.during)t+=x.walk*2+x.min;
  }
  prev=p;
 }
 const home=base&&stops.length&&base!==stops.at(-1)?legInfo(stops.at(-1),base):null;
 if(home)home.start=t;
 const end=t+(home?home.min:0), events=[];
 // With a stroller the nap can start on the way back and go on at the stay.
 const homeBy=canRest&&plan.buggy?a+len-1:a+late;
 if(canRest&&!rest&&end<=homeBy)rest={after:rows.length,closing:true,arrive:end,at:Math.max(a,end),end:end<=a+late?Math.max(a,end)+len:a+len};
 // On the departure day the stay is theirs only until they leave for the airport.
 const out=leaving()&&plan.until?mins(plan.until):Infinity;
 if(rest?.closing&&rest.end>out)rest=out>rest.at?{...rest,end:out}:null;
 const after=at=>rows.findLastIndex(r=>r.arrive<=at);
 const fits=p=>youngest()<2?level(p,'n')===2:level(p,'f')===2||isFood(p);
 const inRest=at=>rest&&at>=rest.arrive&&at<rest.end;
 if(plan.feed&&rows.length)for(let at=s+plan.feed;at<rows.at(-1).leave;at+=plan.feed){
  // The family's own room counts as a confirmed place.
  const near=rows.find(r=>r.arrive<=at&&at<=r.leave&&fits(r.p));
  events.push({type:'feed',at,ok:!!near||!!inRest(at),place:near?.p||(inRest(at)?hotel:undefined),pos:near?rows.indexOf(near):after(at)});
  const eat=breaks.find(x=>x.type==='meal'&&x.at===at);
  if(eat)events.at(-1).end=at+eat.min;
 }
 // Every minute of the nap window is either possible (at the stay, in a stroller) or hard.
 let nap='off';
 if(napping){
  const b=a+len;
  const legs=rows.map(r=>r.leg).concat(home,rest?.leg).filter(Boolean);
  let atHotel=0,inStroller=0;
  const hard=new Map();
  const inside=(x,y)=>Math.max(0,Math.min(b,y)-Math.max(a,x));
  // At the stay: before leaving, during the rest, and once back. Without a base the way back is unknown, so it needs a margin.
  atHotel+=inside(-Infinity,start)+(rest?inside(rest.arrive,rest.end):0);
  if(base||end<=a-rules.nap.homeBuffer)atHotel+=inside(rest?.closing?rest.end:end,out);
  for(const r of rows){
   const n=inside(r.arrive,r.leave);
   if(!n)continue;
   if(outdoor&&napOk.has(r.p.id))inStroller+=n;else hard.set(r.p,(hard.get(r.p)||0)+n);
  }
  if(plan.buggy)for(const l of legs)inStroller+=inside(l.start,l.start+l.min);
  const share=(atHotel+inStroller)/len;
  nap=share>=rules.nap.ok?'ok':share>=rules.nap.partial?'partial':'clash';
  events.push({type:'nap',at:left?asleep:a,end:b,ok:nap==='ok',status:nap,mode:inStroller>atHotel?'stroller':'hotel',
   busy:[...hard.values()].reduce((n,v)=>n+v,0),clash:[...hard.keys()],
   feeds:events.filter(e=>e.type==='feed'&&e.at>=a&&e.at<b).map(e=>e.at),pos:after(a)});
 }
 // A day that is back by nap time is a morning outing, never a full day.
 const half=!!(len&&rows.length&&s<a&&end<=homeBy);
 events.push(...extra);
 // start: when the family really leaves. plan.start stays as they set it.
 return {rows,start,home,end,events,nap,rest,half};
}
function coverage(stops){
 return plan.needs.map(k=>{
  const best=Math.max(...stops.map(p=>level(p,k)));
  return {k,best,places:stops.filter(p=>level(p,k)===best&&best!==0)};
 });
}
let choices=[];
const wide=()=>matchMedia('(min-width:1024px)').matches;
const routeTitle='コース編集|일정 편집|Edit route';
const backToAuto='自動提案に戻す|자동 추천으로 돌아가기|Use suggested trip';
const noDistance='一部区間の徒歩距離を確認できません。手動で並べ替えてください。|일부 구간의 도보 거리 자료가 없어 직접 순서를 정해야 해요.|Walking distance unavailable for some stops. Reorder manually.';
const walkAt=new Map(walkingIds.map((id,i)=>[id,i]))
const walk=(a,b)=>walkingMetres[walkAt.get(a)]?.[walkAt.get(b)]??Infinity;
const km=m=>!Number.isFinite(m)?'—':m<995?Math.round(m/10)*10+' m':(m/1000).toFixed(1)+' km';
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
    if(constraints(timetable([...route.slice(0,i),id,...route.slice(i)].map(x=>db[x]))).length)continue;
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
 let best=ids.slice(),cost=constraints(timetable(original.map(id=>db[id]))).length?Infinity:totalWalk(original);
 function visit(order,remaining){
  if(!remaining.length){
   const path=[ids[0],...order,ids.at(-1)];
   const complete=fillGaps(path,allow,excluded);
   if(baseline.some(({k,best})=>best>0&&!complete.some(id=>level(db[id],k)>=best)))return;
   const candidate=timetable(complete.map(id=>db[id]))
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
 const why=added.length?tr('設備を補う立ち寄り先：|여행 조건에 맞춰 추가한 곳 · |Added for your needs · ')+added.map(id=>name(db[id])).join(' · '):
 tr('指定した順番で巡ります。|직접 정한 순서대로 방문해요.|Your chosen visiting order.');
 return {stops,checks,missing,links,why,options:[],key:ids.join(',')};
}
function tripIssues(stops,day){
 const issues=constraints(day);
 const off=day.rows.filter(r=>closed(r.p,r.date)).map(r=>r.p);
 if(custom()||day.end>=1440){
  const wet=stops.filter(p=>plan.rain&&!rainReady(p));
  if(off.length)issues.push(tr('通常休館日：|정기 휴관일 · |Usually closed · ')+off.map(name).join(' · '));
  if(wet.length)issues.push(tr('雨天のため要確認：|우천 시 방문 확인 · |Check rainy-day access · ')+wet.map(name).join(' · '));
  if(custom()&&stops.length>(plan.short?2:[2,3,4,4][youngest()]))issues.push(tr('指定した場所を優先し、推奨件数を超えています。|직접 지정한 장소가 권장 방문 수보다 많아요.|Your selection exceeds the suggested stop count.'));
 }
 if(day.end>=1440)issues.push(tr('日付をまたぐ日程です。翌日の訪問先は翌日の休館日で判定しています。|자정을 넘는 일정이에요. 다음 날 방문지는 다음 날 휴관일로 표시했어요.|This trip runs past midnight. Next-day stops are checked against next-day closures.'));
 for(const r of day.rows)if(r.meal)issues.push(name(r.meal)+' · '+tr('店舗の注文時間は要確認|매장 주문 마감시간은 별도 확인|Check individual last orders|请确认点餐时间'))
 if(day.rows.some(r=>!windowOf(r.p,r.date)&&r.leave>17*60))issues.push(tr('17時以降の滞在があります。営業時間は未登録のため、各施設でご確認ください。|17시 이후 체류가 있어요. 영업시간은 등록돼 있지 않으니 시설에 확인하세요.|Some visits run past 17:00. Opening hours aren’t stored; check with each venue.'));
 return [...new Set(issues)].map(s=>`<p class="warn">${s}</p>`).join('');
}
// How times and distances were worked out. Said once per trip, not on every row.
function distanceNote(day){
 const all=[...day.rows.map(r=>r.leg),day.home,day.rest?.leg].filter(Boolean),walks=all.filter(l=>l.walking),rides=all.filter(l=>!l.walking);
 const sum=a=>a.reduce((n,l)=>n+l.m,0);
 return `<details class="more"><summary>${tr('時間と距離の計算方法|시간과 거리 계산 방법|How times and distances are estimated|时间和距离的计算方法')}</summary>
 <p>${walks.length?tr('徒歩区間 |도보 구간 |Walking legs ')+walks.length+' · '+tr('合計 約 |합계 약 |total ≈ ')+km(sum(walks)):tr('徒歩区間なし|도보 구간 없음|No walking legs')}</p>
 ${rides.length?`<p>${tr('公共交通・タクシー推奨 |대중교통·택시 권장 |Transit or taxi ')}${rides.length}${tr('区間 · 推定距離 約 |구간 · 추정 거리 약 | legs · estimated distance ≈ |段 · 估计距离 ')}${km(sum(rides))}</p>`:''}
 ${all.map(l=>l.timed).filter(Boolean).map(t=>`<p>${tr(t.note)} · ${t.survey}</p>`).join('')}
 <p>${tr('滞在・移動時間は目安です。混雑や乗り換えに余裕を持ってください。|이동·체류 시간은 예상치예요. 혼잡과 환승을 고려해 여유를 두세요.|Allow extra time for queues and transfers. Visit and travel times are estimates.')}</p>
 <p>${tr('距離はOSRM徒歩ネットワークによる推定。駅までの歩き・乗り換え・段差は含みません|걷는 거리는 OSRM 도보 경로로 추정했어요. 역까지의 거리, 환승과 단차는 반영되지 않아요|Distances are OSRM walking-network estimates, without station access, transfers or steps')}${all.some(l=>l.line)?tr('。一部区間は直線距離×1.3の推定です|. 일부 구간은 직선거리×1.3 추정이에요|. Some legs are straight line × 1.3'):''}</p>
 ${rides.length?`<p>${tr('エレベーター・出口は未確認です。経路はリンク先で確認してください。|엘리베이터·출구는 미확인이에요. 링크에서 경로를 확인하세요.|Lifts and exits unverified. Check the route via the link.')}</p>`:''}
 ${plan.buggy?`<p>${tr('徒歩に5分、乗車区間に10分追加。段差は要確認|도보 5분·승차 구간 10분씩 추가. 단차 확인 필요|Added 5 min per walk and 10 per ride. Check steps.')}</p>`:''}
 <p><a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">OSRM</a> <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">${tr('地図の修正|지도 수정|Fix map')}</a></p></details>`;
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
// Places already planned or visited on other days of this trip (the run of saved dates around this one).
// Uses the stored stops, never another recommend() call.
function tripUsed(){
 const used=new Set()
 for(const step of [-1,1])for(let d=addDays(plan.date,step);days[d];d=addDays(d,step))for(const id of days[d].kept||days[d].manual||[])used.add(id)
 for(const [d,v] of Object.entries(progress))if(d!==plan.date)for(const id of v.done)used.add(id)
 return used
}
// Why a chosen place is not in the plan: what stops it on its own, or else the travel and visit time around it.
function leftOut(p){
 const issues=constraints(timetable([p])),x=dayInfo(p,plan.date);
 if(closed(p)||!issues.length&&x.status!=='scheduled'&&!autoVisit(p,plan.date))return name(p)+' · '+tr(closed(p)?shut:reasons[x.status]);
 return issues.join(' · ')||(plan.area&&!inArea(p)?name(p)+' · '+tr('選んだエリアの外です|고른 권역 밖이에요|Outside the chosen area|不在所选区域内'):
  tr('移動と滞在の時間が、この日の予定に収まりません。|이동과 머무는 시간이 이날 일정에 들어가지 않아요.|Travel and visit time do not fit this day.|交通和停留时间无法排入当天行程。'));
}
const inArea=p=>districts[plan.area].includes(p.id)||groupsByArea[plan.area].some(g=>g.includes(p.id))
// How well a place suits the youngest child: 0 not suggested, 1 ordinary, 2 a main place of the trip.
// Only research/fit.json sets it, and only once the owner has approved the table. Stays and partners have no say.
// Main places are chosen for children, so without children no place counts as one.
const fitOf=p=>plan.kids?evidence.fit?.[p.id]?.[youngest()]??1:Math.min(1,evidence.fit?.[p.id]?.[3]??1)
// Neither a nursing room nor a changing table is known there.
const bare=p=>level(p,'n')<=0&&level(p,'d')<=0
// The other days of this trip have no main place yet.
function wantMain(){
 let others=0
 for(const step of [-1,1])for(let d=addDays(plan.date,step);days[d];d=addDays(d,step)){
  others++
  if((days[d].kept||days[d].manual||[]).some(id=>db[id]&&fitOf(db[id])===2))return false
 }
 return others>0
}
const walkMetres=day=>[...day.rows.map(r=>r.leg),day.home,day.rest?.leg].reduce((n,l)=>n+(l?.walking?l.m:0),0)
const indoorCount=stops=>stops.filter(p=>indoor.has(p.id)).length
// A trip of several days: a saved day next to this one, or dates about to be planned after it.
let tripAhead=false
const multiDay=()=>tripAhead||!!(days[addDays(plan.date,1)]||days[addDays(plan.date,-1)])
// One screen asks for the same day several times: reuse the answer while nothing it depends on changes.
const recommendCache=new Map()
function recommend(){
 if(custom())return manualTrip();
 if(moving())return {stops:[],options:[],focus:null,usingFocus:false,missing:[],checks:[],links:[],why:tr(movingLabel),key:''};
 const key=JSON.stringify([{...plan,play:false},[...tripUsed()],wantMain(),multiDay(),lang,today])
 let v=recommendCache.get(key)
 if(!v){
  if(recommendCache.size>=32)recommendCache.clear()
  v=search()
  // Nothing in this trip is a main place yet: plan this day around the one that fits best, even with a harder nap.
  if(wantMain()&&!plan.kept?.length&&!plan.focus&&!v.stops.some(p=>fitOf(p)===2)){
   const mains=Object.values(db).filter(p=>fitOf(p)===2)
   const found=mains.map(p=>withPlan({...plan,focus:p.id},search)).filter(r=>r.usingFocus)
   const best=found.find(r=>r.options.some(o=>o.key===plan.pick))||found.sort((a,b)=>(youngest()<2?bare(a.focus)-bare(b.focus):0)||byTier(a.options[0],b.options[0]))[0]
   if(best)v={...best,focus:null,usingFocus:false,repeated:best.stops.filter(p=>tripUsed().has(p.id))}
   else if(mains.length)v.noMain=noMain(mains)
  }
  recommendCache.set(key,v)
 }
 return v
}
// One line on why this trip has no main place.
function noMain(mains){
 const why=plan.rain&&!mains.some(rainReady)?tr('雨の日に行ける場所がありません|비 오는 날 갈 수 있는 곳이 없어요|none suits a rainy day|没有适合雨天的地点'):
  mains.every(p=>closed(p)||!autoVisit(p,plan.date))?tr('休館か、営業時間を確認できません|휴관이거나 운영시간이 확인되지 않아요|they are closed or their hours are unconfirmed|休馆或开放时间未确认'):
  tr('時間・移動・条件が合いません|시간·이동·조건이 맞지 않아요|hours, travel or your conditions do not fit|时间、交通或条件不符')
 return tr('この旅に代表的な場所を入れられませんでした：|이번 여행에 대표 장소를 넣지 못했어요 · |No main place in this trip: |此次旅行未能安排代表性地点：')+why
}
const byTier=(a,b)=>{
 for(let i=0;i<a.tier.length;i++)if(a.tier[i]!==b.tier[i])return a.tier[i]-b.tier[i]
 return b.liked-a.liked||b.score-a.score
}
function search(){
 const {short,area,rain,needs}=plan,age=youngest();
 const themed=destinations.some(([key])=>key===plan.interest);
 const limit=short?2:Math.min([2,3,4,4][age],themed?3:4);
 const napStart=mins(plan.napAt),napDay=!!plan.napMin&&napStart>mins(startOf());
 const afternoon=rules.nap.afternoon[age],hotel=napDay&&plan.napMin>=rules.nap.hotelMin?stayBase():null;
 const used=tripUsed();
 const focus=Object.hasOwn(db,plan.focus)?db[plan.focus]:null;
 // Planning the rest of today: places already visited are not suggested again, and nothing is filled in just to have a plan.
 const been=new Set(plan.from&&!plan.kept?.length?progress[plan.date]?.done:[]);
 const dusk=rules.breaks.dusk[+![11,12,1,2].includes(+plan.date.slice(5,7))];
 const tooLate=day=>day.nap==='clash'||age<3&&day.rows.some(r=>r.leave>rules.evening)||day.rows.some(r=>r.leave>dusk&&(!dayInfo(r.p,r.date).windows.length||plan.kids&&!indoor.has(r.p.id)));
 // Clinics and stations are listed for need, not as somewhere to spend an hour.
 const eligible=p=>autoVisit(p,plan.date)&&p.type!=='medical'&&(p===focus||p.type!=='transport')&&(!plan.mustR||level(p,'r')===2)&&(!plan.mustN||level(p,'n')===2)&&!ageBlocked(p)&&!strollerBlocked(p)&&!closed(p)&&(!rain||rainReady(p))&&(p===focus||fitOf(p)>0&&(plan.kids||!kidsOnly(p)))&&(p===focus||!been.has(p.id));
 const nearbyGroups=groupsByArea[area]
 const usingFocus=focus&&eligible(focus)&&(!area||inArea(focus));
 const groups=area?[districts[area],...nearbyGroups]:[...corridors,...nearbyGroups];
 if(usingFocus&&!area&&!groups.some(g=>g.includes(focus.id)))groups.push([focus.id]);
 const unique=new Map(),seen=new Set();
 // On a trip of several days a 2–3 year old's day holds less (two before the nap, one after), so the first
 // day does not use up the places near the stay. A route already saved is rated as it is.
// Not on a rainy day: with fewer places indoors the cap left the second afternoon empty.
 // ponytail: a fixed cap; share places between dates properly if longer trips still run out.
 const spread=napDay&&age===1&&!rain&&multiDay(),saved=plan.kept?.join()
 // Compare the whole trip first, then local support, age, walking burden and variety.
 function rate(stops){
  if(usingFocus&&!stops.includes(focus))return;
  const key=stops.map(p=>p.id).join(',');
  if(seen.has(key))return unique.get(key);
  seen.add(key);
  const day=timetable(stops)
  if(constraints(day).length||day.end>=1440||plan.from&&tooLate(day))return
  if(short&&stops.length>limit)return
  if(napDay){
   const later=day.rest?stops.length-day.rest.after:day.rows.filter(r=>r.arrive>=napStart+plan.napMin).length;
   const asleep=!day.rest&&day.events.some(e=>e.type==='nap'&&e.ok&&e.mode==='stroller');
   if(later>afternoon||stops.length-later-asleep>limit)return
   if(spread&&key!==saved&&(later>1||stops.length-later-asleep>2))return
  }else if(stops.length>limit)return
  const checks=coverage(stops);
  const missing=checks.filter(c=>c.best<=0).map(c=>c.k);
  let score=-1000*missing.length-60*checks.filter(c=>c.best===1).length;
  if(stops.some(likes))score+=90
  if(stops.some(p=>fitOf(p)===2))score+=rules.main
  // Anchor a theme in the first activity and leave room for nearby family facilities.
  if(themed)score+=(likes(stops[0])?38:0)+stops.filter(likes).length*30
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
   score+=(!rain&&!indoor.has(p.id)?7:0)+appealPoints(p)+(likes(p)?18:0);
  });
  score+=stops.length*9-16*Math.max(0,stops.filter(p=>!indoor.has(p.id)).length-1);
  const base=baseOf();
  if(base)score-=(distance(base,stops[0])+distance(stops.at(-1),base))*(short||age===0?5:1.6);
  score-=day.rows.filter(r=>dayInfo(r.p,r.date).status!=='scheduled').length*22
  score-=day.rows.reduce((n,r)=>n+doubtful(r.p,r.date).length,0)*15
  if(plan.buggy)score-=stops.filter(p=>p.extra?.stroller?.s!=='yes').length*4
  score-=30*day.events.filter(e=>!e.ok).length;
  if(missing.includes('f'))score-=26;
  const unfed=day.events.filter(e=>e.type==='feed'&&!e.ok).length;
  const blocks=!napDay?0:day.rest?(day.rest.after>0)+(stops.length>day.rest.after):(day.rows[0].arrive<napStart)+(day.rows.at(-1).leave>=napStart+plan.napMin);
  const r={stops,score,checks,missing,links,key,day,liked:+stops.some(likes),
   // Order of importance: nap clash, unconfirmed feed or meal, a place without known baby care (ages 0-3), repeats, short nap, whole day.
   tier:[+(day.nap==='clash'),+(unfed>0),+(age<2&&stops.some(p=>p!==focus&&bare(p))),stops.filter(p=>p!==focus&&used.has(p.id)).length,+(day.nap==='partial'),-blocks]};
  unique.set(key,r);
  return r;
 }
 const pools=groups.map(group=>group.map(id=>db[id]).filter(Boolean).filter(eligible));
 const all=Object.values(db).filter(eligible);
 for(const pool of [...pools,...(area?[]:all.map(p=>[p]))])
  for(let mask=1;mask<2**pool.length;mask++){
   const stops=pool.filter((p,i)=>mask&(1<<i));
   if(stops.length>limit)continue;
   if(stops.length>1&&stops.some((p,i)=>i&&distance(p,stops[i-1])>6))continue;
   rate(stops);
  }
 // Around the nap: join the best mornings with what is possible after waking.
 let later=0
 if(hotel){
  const mornings=[...unique.values()].filter(r=>r.day.half&&r.day.rest&&legInfo(r.stops.at(-1),hotel).min*2<=rules.nap.roundTrip).sort(byTier).slice(0,12);
  const tails=new Map((area?pools.flat():all).map(p=>[p.id,[p]]));
  if(afternoon>1)for(const pool of pools)for(const p of pool)for(const q of pool)if(p!==q&&pool.indexOf(p)<pool.indexOf(q)&&distance(p,q)<=6)tails.set(p.id+','+q.id,[p,q]);
  for(const m of mornings)for(const tail of tails.values()){
   if(tail.some(p=>m.stops.includes(p)))continue;
   const r=rate([...m.stops,...tail]);
   if(r?.day.rest&&!r.day.rest.closing&&r.day.rest.after===m.stops.length)later++
  }
 }
 // No way back to a stay for the nap: join the best mornings with a stroller nap in the open air, then the afternoon.
 if(napDay&&!later&&plan.buggy&&!rain&&!rules.nap.winter.includes(+plan.date.slice(5,7))){
  const usable=area?pools.flat():all;
  const join=(r,p)=>!r.stops.includes(p)&&distance(r.stops.at(-1),p)<=6&&rate([...r.stops,p]);
  const naps=[...unique.values()].filter(r=>r.day.half).flatMap(r=>usable.filter(p=>napOk.has(p.id)).map(p=>join(r,p))).filter(r=>r&&!r.tier[0]&&!r.tier[1]);
  for(const r of naps.sort(byTier).slice(0,12))for(const p of usable)join(r,p);
 }
 const ranked=[...unique.values()].sort(byTier);
 // A saved day keeps the places it was given until the family changes it.
 const stored=plan.kept?.length?plan.kept.map(id=>db[id]):null;
 const kept=stored&&rate(stored);
 const top=ranked[0]||kept;
 const clean=ranked.some(r=>!r.tier[0]&&!r.tier[1]);
 if(!top)return {stops:[],options:[],focus,usingFocus:false,missing:[],checks:[],links:[],why:tr(emptyReason),key:''}
 // Alternatives differ from the first in at least half of their stops and are no worse for nap or feeding.
 const options=[{...top,label:'基本|기본|Main|基本'}];
 const share=r=>indoorCount(r.stops)/r.stops.length;
 const pool=ranked.filter(r=>r.tier[0]<=top.tier[0]&&r.tier[1]<=top.tier[1]&&r.tier[2]<=top.tier[2]&&r.tier[3]<=top.tier[3]&&r.missing.length<=top.missing.length);
 const differs=r=>options.every(o=>r.stops.filter(p=>!o.stops.includes(p)).length*2>=r.stops.length);
 const calmer=pool.filter(r=>walkMetres(r.day)<walkMetres(top.day)&&differs(r)).sort((a,b)=>byTier(a,b)||walkMetres(a.day)-walkMetres(b.day))[0];
 if(calmer)options.push({...calmer,label:'歩きを少なく|덜 걷는 코스|Less walking|少走路'});
 if(!rain){
  const inside=share(top)<=.5;
  const other=pool.find(r=>(inside?share(r)>.5&&share(r)>share(top):share(r)<1)&&differs(r));
  if(other)options.push({...other,label:inside?'屋内中心|실내 위주|Mostly indoors|以室内为主':'屋外も|야외 포함|With outdoor time|含户外'});
 }
 const winner=kept||options.find(o=>o.key===plan.pick)||options[0];
 const featured=winner.stops.find(p=>!indoor.has(p.id));
 const meal=needs.includes('f')&&winner.stops.find(p=>level(p,'f')>0);
 const why=rain?tr('雨の日は屋内を中心に。移動中の雨にご注意ください。|실내 위주로 골랐어요. 장소 사이에서는 비에 대비하세요.|Indoor stops first. Transfers may be exposed to rain.'):
 featured?name(featured)+tr('で外の時間も楽しめます。|에서 야외 활동을 즐겨보세요.| · Enjoy some time outdoors.'):
 who('お子さんのペースで巡りましょう。|아이의 속도에 맞춰 둘러보세요.|Explore at your child’s pace.','自分のペースで巡りましょう。|편한 속도로 둘러보세요.|Explore at your own pace.|按喜欢的节奏慢慢逛吧。');
 const reason=meal?tr('持参した食事は||Packed food at ')+name(meal)+tr('で。利用条件をご確認ください。|에서 지참 식사가 가능해요. 이용 조건을 확인하세요.|. Check restrictions.') :why;
 // One line when nothing follows the nap.
 let noAfternoon=''
 if(hotel&&(winner.day.rest?.closing||winner.day.half))noAfternoon=plan.until&&napStart+plan.napMin+60>mins(plan.until)?
  who('帰着期限のため、お昼寝の後の予定は入れていません。|귀가 마감 때문에 낮잠 뒤 일정은 넣지 않았어요.|Nothing after the nap because of your return time.','帰着期限のため、休んだ後の予定は入れていません。|귀가 마감 때문에 쉰 뒤 일정은 넣지 않았어요.|Nothing after your rest because of your return time.|因返回时间限制，休息后没有安排行程。'):
  later?who('午後の候補は授乳・食事の場所などが確認できないため入れていません。|오후 후보는 수유·식사 장소 등이 확인되지 않아 넣지 않았어요.|Afternoon options were left out: feeding or meals are unconfirmed.','午後の候補は食事の場所などが確認できないため入れていません。|오후 후보는 식사 장소 등이 확인되지 않아 넣지 않았어요.|Afternoon options were left out: places to eat are unconfirmed.|下午的候选地点因用餐等信息未确认，没有加入。'):
  tr('営業時間・移動・条件が合う午後の場所がないため、入れていません。|운영시간·이동·조건에 맞는 오후 장소가 없어 넣지 않았어요.|No place after the nap fits hours, travel and your conditions.');
 return {...winner,why:reason,options,focus,usingFocus,clean,noAfternoon,repeated:winner.stops.filter(p=>p!==focus&&used.has(p.id))};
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
// City photos may not be cropped, tinted or covered, so every photo is shown whole with its credit below.
function photo(p){
 const city=photos[p.id];
 return city||commons[p.id]?`<figure class="photo"><span class="frame${city?' cityPhoto':''}"><img src="place-${p.id}.webp" alt=""></span><figcaption>${photoSource(p.id)}</figcaption></figure>`:`<span class="tile">${placeIcon(p)}</span>`;
}
function thumb(p){
 const city=photos[p.id];
 return `<span class="thumb${city?' cityPhoto':''}">${city||commons[p.id]?`<img src="place-${p.id}.webp" alt="" loading="lazy" decoding="async">`:catArt(p)}</span>`;
}
function thumbCredits(list){
 const shown=list.filter(p=>photos[p.id]||commons[p.id]);
 return shown.length?`<p class="credit">${tr('写真|사진|Photos|照片')} · ${shown.map(p=>name(p)+' '+photoCredit(p.id)).join(' / ')}</p>`:'';
}
const onSite='現地確認|현장 확인|Checked on site';
const badges=(p,keys=[...p.tags].filter(k=>facilityKeys().includes(k)))=>keys.map(k=>`<span class="badge ${stateClass(p,k)}">${tr(tags[k])} ${tr(facilityState(p,k))}${['observation','interview','field'].includes(p.facilities[k]?.by)?' · '+tr(originLabels[p.facilities[k].by]||onSite):''}</span>`).join('');
// Each facility with its status, who confirmed it and when. Older than 180 days fades as "recheck".
function facts(p){
 const status=stateLabels,missing=facilityKeys().filter(k=>!p.facilities[k]);
 return '<ul class="facts">'+Object.entries(p.facilities).filter(([k])=>facilityKeys().includes(k)).map(([k,f])=>{
  const old=f.at&&(Date.parse(today)-Date.parse(f.at))/864e5>rules.fresh.official;
  const source=originLabels[f.by]|| (f.by==='field'?onSite:f.by==='report'?'利用者からの情報|이용자 제보|Visitor report':'公式案内による|공식 안내 기준|From official info');
  const url=f.u||p.urls[0];
  return `<li class="${old?'stale':''}">${icon(glyph[k])}<span>${tr(tags[k])}</span><b class="state ${stateClass(p,k)}">${tr(status[f.s]||unmatched)}${level(p,k)<0?' · '+tr(restricted):''}</b>
  ${facNote(f)&&forParty(facNote(f),p)?`<small class="note">${forParty(facNote(f),p)}</small>`:''}
  <small>${f.survey?cite(f):tr(source)}${f.at&&!f.survey?' · '+tr('確認 |확인 |Checked ')+f.at:''}${(f.u||!f.by)&&url?` · <a href="${url}" target="_blank" rel="noopener">${tr('出典|출처|Source')}</a>`:''}${old?' · '+tr('再確認が必要|재확인 필요|Needs rechecking'):''}</small></li>`;
 }).join('')+missing.map(k=>`<li class="unknown">${icon(glyph[k])}<span>${tr(tags[k])}</span><b class="state">${tr(unmatched)}</b></li>`).join('')+'</ul>'+(missing.length?`<small>${tr('未確認の項目は現地でご確認ください。|미확인 항목은 현장에서 확인하세요.|Check unverified items on site.|未确认的项目请在现场确认。')}</small>`:'');
}
const highlights={
 shika:'海沿いの島歩き|해안 따라 섬 산책|Island coastline',noko:'季節の花と博多湾|계절 꽃과 하카타만|Seasonal flowers and bay views',
 umi:'広い園内で外遊び|넓은 공원에서 야외 놀이|Outdoor play in a spacious park',
 island:'池のまわりを散策|연못 주변 산책|A pond-side walk',odo:'海辺でひと休み|바닷가 산책|Seaside stroll',
 imazu:'体を動かす公園|야외 활동하기 좋은 공원|Outdoor recreation|适合户外活动的公园',seinan:'湖畔の遊び場|호숫가 놀이 공간|Lakeside play area',
 hibaru:'子ども広場で遊ぶ|어린이 광장|Children’s play area',abura:'山の自然に触れる|산속 자연 체험|Explore the mountainside',
 zoo:'動物や植物の観察|동물과 식물 관찰|Discover wildlife and plants',bayside:'港の風景を楽しむ|항구 풍경 감상|Harbour views',
 kushida:'博多の伝統に触れる|하카타 전통 문화|Hakata heritage',momochi:'海辺の散歩|해변 산책|Beach walk'
};
// The one row used for search results and saved places, in four lines: name, kind and distance, hours or closed, facilities.
// What a search or a chosen facility matched (why) follows in short. The rest is in the place's own sheet.
const shortTags={n:'授乳|수유|Nursing|哺乳',d:'おむつ|기저귀|Diapers|尿布',s:'ベビーカー|유모차|Stroller|婴儿车',f:'持込|지참 식사|Own food|自带餐',r:'休憩|휴식|Rest|休息',water:'お湯|온수|Hot water|热水'}
const firstPart=s=>tr(s||'').split(/[。.、](?!\d)/)[0]
function rowMarks(p){
 const water=p.extra?.water?.s
 return [...[...(p.tags||[])].filter(k=>facilityKeys().includes(k)).map(k=>[k,stateClass(p,k),level(p,k)===2?'':level(p,k)===1?'条件付|조건 있음|limits|有条件':facilityState(p,k)]),
  ...['yes','cond'].includes(water)?[['water',water==='yes'?'ok':'cond',water==='yes'?'':'条件付|조건 있음|limits|有条件']]:[]].map(([k,cls,state])=>`<span class="badge ${cls}">${tr(shortTags[k])}${state?' '+tr(state):''}</span>`).join('')
}
const closedNow=p=>p.type!=='hotel'&&!closed(p)&&plan.date===today&&['late','last'].includes(visitNow(p,0).status)
function placeRow(p,{i=0,from=null,keys=[],why=[],area=false}={}){
 const marks=rowMarks(p),off=[closed(p)&&shut,closedNow(p)&&openWords.closed[1],zoneOff(p)&&'エリア準備中|준비 중인 권역|Area in preparation|区域准备中'].filter(Boolean)
 const reasons=[...keys.map(k=>[tr(tags[k]),p.facilities[k]?.access==='women_only'?tr(womenOnly):'',firstPart(p.facilities[k]?.note)].filter(Boolean).join(' · ')),...why]
 return `<article class="place"><button class="open" data-place="${p.id}">${thumb(p)}<span class="text"><strong${marks?' class="oneline"':''}>${i?i+'. ':''}${name(p)}</strong>
 <small>${tr(categories[categoryOf(p)]||categories.food)}${from&&from!==p?' · '+tr('直線 |직선 |Direct ')+km(distance(from,p)*1000):area?' · '+areaName(areaOf(p)):''}</small>
 ${off.length?`<span class="badges">${off.map(t=>`<span class="badge off">${tr(t)}</span>`).join('')}</span>`:p.type==='hotel'?'':`<small>${hoursLabel(p,plan.date,true)}</small>`}
 ${marks?`<span class="badges marks">${marks}</span>`:''}${reasons.map(t=>`<small class="why">${t}</small>`).join('')}</span></button>
 ${p.type==='hotel'?keepButton(p):loveButton(p)}</article>`;
}
const segment=(key,value,label,on)=>`<label><input type="radio" name="${key}" value="${value}" ${on?'checked':''}><span>${label}</span></label>`;
const napOptions=()=>napLengths.map(v=>`<option value="${v}" ${plan.napMin===v?'selected':''}>${v?v+tr(perMin):who(...napWords.none)}</option>`).join('');
const stayOptions=empty=>`<option value="">${tr(empty)}</option>
 ${privatePoint(plan.base)?`<option selected value="${plan.base}">${name(baseOf())} · ${plan.base.slice(4)}</option>`:''}
 <optgroup label="${tr('宿が未定なら|숙소가 미정이면|No stay yet|住处未定')}">${[...zoneStays.values()].map(z=>`<option value="${z.id}" ${plan.base===z.id?'selected':''}>${name(z)}</option>`).join('')}</optgroup>
 <optgroup label="${tr('宿|숙소|Stays')}">${lodgings.map(h=>`<option value="${h.id}" ${plan.base===h.id?'selected':''}>${name(h)}</option>`).join('')}</optgroup>`;
const check=(key,label)=>`<label class="check"><input type="checkbox" name="${key}" ${plan[key]?'checked':''}><span>${tr(label)}</span></label>`;
const buggyLabel='ベビーカー利用|유모차를 가져가요|We bring a stroller|携带婴儿车';
// The first question asks the same in its title, so there the name is for screen readers only.
const partyLabel='旅のメンバー|여행 구성|Travellers|同行人员';
const partyField=quiet=>`<fieldset ${quiet?`aria-label="${tr(partyLabel)}">`:`><legend>${tr(partyLabel)}</legend>`}<div class="segments party">${segment('kids',1,tr('子どもと|아이와 함께|With kids|带孩子'),plan.kids)}${segment('kids',0,tr(soloLabel),!plan.kids)}</div></fieldset>`;
// The midday break is a nap with children and a rest without them.
const napWords={
 start:['お昼寝の開始|낮잠 시작|Nap starts','休む時刻|쉬는 시각|Rest starts|开始休息'],
 length:['お昼寝の長さ|낮잠 길이|Nap length','宿で休む長さ|숙소에서 쉬는 길이|Rest at your stay|在住处休息时长'],
 none:['お昼寝しない|안 자요|No nap|不午睡','休まない|안 쉬어요|No rest|不休息'],
 stay:['宿でお昼寝|숙소에서 낮잠|Nap at your stay|在住处午睡','宿で休む|숙소에서 쉬기|Rest at your stay|在住处休息'],
 left:['お昼寝の残り時間|남은 낮잠 시간|Rest of the nap|剩余午睡时间','残りの休む時間|남은 쉬는 시간|Rest of the break|剩余休息时间'],
 name:['お昼寝|낮잠|Nap','休む時間|쉬는 시간|Rest|休息']
};
function settingsView(){
 screen={key:'settings',fn:settingsView}
 familyDialog(md(plan.date)+' · '+tr('旅の条件|여행 조건|Trip settings|行程条件'),`<form class="settings">
 <p>${tr('選択すると自動で更新します。|선택할 때마다 일정을 다시 계산해요.|Your plan updates as you choose.')}</p>
 ${partyField()}
 ${plan.kids?`<fieldset><legend>${tr('お子さんの年齢|아이 나이|Child’s age')}</legend><div class="segments">${ages.map((a,i)=>segment('age',i,ageText(i),plan.age===i)).join('')}</div></fieldset>
 <label class="field">${tr('もう一人の年齢（下の子を基準）|다른 자녀 연령 (어린 쪽 기준)|Sibling age (pace of youngest)')}<select name="sibling"><option value="-1">${tr(noneLabel)}</option>${ages.map((a,i)=>`<option value="${i}" ${plan.sibling===i?'selected':''}>${ageText(i)}</option>`).join('')}</select></label>
 ${check('buggy',buggyLabel)}`:''}
 <div class="pair"><label class="field">${who(...napWords.start)}<select name="napAt">${napTimes()}</select></label>
 <label class="field">${who(...napWords.length)}<select name="napMin">${napOptions()}</select></label></div>
 <label class="field">${who('授乳・食事の間隔|수유·식사 간격|Feeding interval','食事の間隔|식사 간격|Time between meals|用餐间隔')}<select name="feed">${feedGaps.map(v=>`<option value="${v}" ${plan.feed===v?'selected':''}>${v?v/60+tr('時間|시간| h'):tr(noneLabel)}</option>`).join('')}</select></label>
 <label class="field">${tr('宿・出発地|숙소·출발지|Stay or start')}<select name="base">${stayOptions('指定しない|지정 안 함|Not set')}
 <optgroup label="${tr('登録スポット（宿ではありません）|등록 장소 (숙소 아님)|Listed places (not stays)')}">${Object.values(db).map(p=>`<option value="${p.id}" ${plan.base===p.id?'selected':''}>${name(p)}</option>`).join('')}</optgroup></select></label>
 <button type="button" data-pickbase>${icon('pin')}${tr('地図で出発地を指定|지도에서 직접 지정|Pick on map')}</button>
 <div class="pair"><label class="field">${tr('出発時刻|출발 시각|Start time')}<select name="start">${timeOptions(startOf(),360,1200,15)}</select></label>
 <label class="field">${tr('帰着期限（当日）|귀가 마감 (당일)|Return by (same day)')}<select name="until">${timeOptions(plan.until,540,1425,15,noneLabel)}</select></label></div>
 ${plan.flight?`<p>${tr(airportNote)}</p>`:''}
 <details class="more"><summary>${tr('行き先と移動|장소와 이동|Places and travel|地点和移动')}</summary>
 ${interestField()}
 <label class="field">${tr('エリア|지역|Area')}<select name="area">${areas.map((s,i)=>`<option value="${i}" ${plan.area===i?'selected':''}>${tr(s)}</option>`).join('')}</select></label>
 ${custom()?`<small>${tr('エリアを変えると自動提案に戻ります。|지역을 변경하면 자동 추천으로 돌아가요.|Changing area replaces your custom route.')}</small>`:''}
 ${check('rain','雨の日（屋内中心）|비 오는 날 (실내 위주)|Rainy day (indoors)|雨天（以室内为主）')}
 ${check('short','移動を少なく（最大2か所）|짧은 일정 (최대 2곳)|Short trip (up to 2 stops)')}
 ${check('walkOnly','徒歩のみ（各区間1.5km以内）|도보만 (구간별 1.5km 이내)|Walk only (max 1.5 km per leg)')}
 ${check('play',plan.kids?'食事と遊び場の時間を入れる（各30分・無理のない日だけ）|식사·놀이터 시간 넣기 (각 30분, 여유가 있을 때만)|Add meal and playground time (30 min each, only when it fits)|加入用餐和游乐场时间（各30分钟，仅在时间允许时）':'食事の時間を入れる（30分・無理のない日だけ）|식사 시간 넣기 (30분, 여유가 있을 때만)|Add meal time (30 min, only when it fits)|加入用餐时间（30分钟，仅在时间允许时）')}
 ${check('pause','2か所ごとに30分休憩|두 곳마다 30분 식사·휴식|30 min meal / rest after every two stops')}</details>
 <details class="more" ${plan.mustN||plan.mustR?'open':''}><summary>${tr('必須・優先設備|필수·선호 시설|Facility requirements')}</summary>
 ${plan.kids?check('mustN','全訪問先で授乳室必須|모든 방문지에 수유실 필수|Require nursing at every stop'):''}
 ${check('mustR','各施設に休憩場所必須（空席は未確認）|모든 방문지에 휴식 공간 필수 (빈자리 미확인)|Rest space at every stop (seats may be full)')}
 <fieldset><legend>${tr('優先したい設備・サービス|우선하는 편의시설|Facility preferences')}</legend>
 ${facilityKeys().map(k=>`<label class="check"><input type="checkbox" value="${k}" name="need" ${plan.needs.includes(k)?'checked':''}><span>${tr(tags[k])}</span></label>`).join('')}</fieldset></details>
 <label class="field">${tr('ニックネーム（任意）|닉네임 (선택)|Nickname (optional)')}<input name="nick" value="${escapeText(nickname)}" maxlength="12" autocomplete="off"></label>
 <button class="primary">${tr('コースを見る|추천 일정 보기|View my itinerary')}</button>
 <button type="button" data-reset>${tr('初期設定に戻す|조건 초기화|Reset preferences')}</button></form>`)
}
function directions(a,b){
 const place=p=>encodeURIComponent(p.type==='pin'?p.point.join(','):p.names[0]+' '+(p.address||'福岡'));
 return 'https://www.google.com/maps/dir/?api=1'+(a&&a.type!=='zone'?'&origin='+place(a):'')+'&destination='+place(b);
}
function routeBox(){
 return `<div id="map"></div><div class="credits"><a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></div>`;
}
const schematic='点線は訪問順の目安です。実際の道順は各区間のリンクでご確認ください。|점선은 방문 순서만 표시해요. 실제 경로는 구간별 길찾기에서 확인하세요.|Dashes show visiting order only. Use each leg’s link for directions.';
const perMin='分|분| min', about='約|약 |≈ ', estimate='推定|추정|Estimate|估算';
const napLengths=[0,60,90,120], feedGaps=[0,120,180,240], noneLabel='なし|없음|None';
const sosTitle='いま必要|지금 필요해요|Need it now';
const legHow=leg=>leg.walking?tr('徒歩|도보|Walk')+' '+km(leg.m):leg.known?tr(leg.known.via):tr('公共交通・タクシー推奨|대중교통·택시 권장|Transit or taxi advised');
function legRow(a,b,leg){
 if(!leg)return '';
 const text=`${icon(leg.walking?'route':'train')}<span>${legHow(leg)} · ${tr(about)}${leg.min}${tr(perMin)}</span>`;
 // From or to an assumed stay there is nothing to navigate to.
 if(a.type==='zone'||b.type==='zone')return `<p class="leg">${text}</p>`;
 return `<a class="leg" target="_blank" rel="noopener" href="${directions(a,b)}">${text}${icon('external')}</a>${walkBreak(a,b,leg)}`;
}
function eventRows(day,pos){
 return day.events.filter(e=>e.pos===pos&&!(e.type==='nap'&&day.rest&&e.status==='ok')).map(e=>{
  const infant=youngest()<2;
  if(isBreak(e))return breakRow(e,day.rows[e.pos].p);
  const text=e.type==='nap'?napText(e):
   e.ok?tr(infant?'授乳・ミルク|수유·분유|Feed':'食事・おやつ|식사·간식|Meal or snack')+' · '+name(e.place):
   tr(infant?'この時間の授乳室は未確認です。前後の場所で済ませましょう。|이 시간에 이용할 수유실은 미확인이에요. 앞뒤 장소에서 미리 해 두세요.|No confirmed nursing room at this time. Feed before or after.':
   'この時間の近くに座って食べられる場所が未確認です。|이 시간 근처에 앉아서 먹을 곳이 미확인이에요.|No confirmed place to sit and eat around this time.');
  return `<p class="event ${e.ok?'':'warn'}">${icon(e.type==='nap'?'moon':infant?'bottle':'food')}<span><b>${clock(e.at)}</b> ${text}</span></p>`;
 }).join('');
}
// Time set aside: a meal (a feed with an end) or free play.
const isBreak=e=>e.type==='play'||e.type==='feed'&&!!e.end;
// The closest listed place to eat within 800 m of a stop, or a plain "not confirmed".
function mealNear(p){
 const hit=evidence.restaurants.map(f=>({f,at:byId(f.parent)})).filter(x=>x.at&&distance(p,x.at)<=.8).sort((a,b)=>distance(p,a.at)-distance(p,b.at))[0];
 return hit?name(hit.f)+(hit.at.id===p.id?'':' ('+name(hit.at)+')'):tr('近くの食事場所は未確認|가까운 식당 미확인|No nearby place to eat confirmed|附近用餐地点未确认');
}
const breakHead=e=>e.type==='feed'?tr('食事の時間|식사 시간|Meal time|用餐时间')+' · '+name(e.place)+' · '+mealNear(e.place):tr('遊び場で自由に遊ぶ|놀이터에서 놀기|Free play|自由玩耍')+' · '+spotName(e.place);
const breakRow=(e,from)=>`<p class="event">${icon(e.type==='feed'?'food':'play')}<span><b>${clock(e.at)}–${clock(e.end)}</b> ${e.type==='feed'?breakHead(e)+' +'+(e.end-e.at)+tr(perMin):`${tr('遊び場で自由に遊ぶ|놀이터에서 놀기|Free play|自由玩耍')} · ${spotLink(from,e.place)} · ${tr('徒歩 約|걸어서 약 |walk ≈ |步行约')}${e.walk}${tr(perMin)}${e.during?' · '+tr('滞在時間に含む|머무는 시간에 포함|within the visit|包含在停留时间内'):''} · ${mapNote()}`}</span></p>`;
const napHead=e=>!plan.kids?tr(e.status==='clash'?'休む時間が取りにくい日程です|쉬는 시간을 내기 어려운 일정이에요|Hard to fit your rest on this plan|这个行程很难安排休息':
 e.status==='partial'?'休む時間が短めです|쉬는 시간이 짧아요|Short rest time|休息时间偏短':
 stayBase()?napWords.stay[1]:'休む時間と重なりません|쉬는 시간과 겹치지 않아요|Clear of your rest time|不与休息时间冲突'):tr(e.status==='clash'?'お昼寝が難しい日程です|낮잠 자기 어려운 일정이에요|Hard to nap on this plan|这个行程很难午睡':
 e.status==='partial'?'お昼寝の時間が短めです|낮잠 시간이 짧아요|Short nap time|午睡时间偏短':
 e.mode==='stroller'?'ベビーカーでお昼寝できます|유모차에서 낮잠 가능|Stroller nap possible|可以在婴儿车里午睡':
 stayBase()?'宿でお昼寝|숙소에서 낮잠|Nap at your stay|在住处午睡':'お昼寝の時間と重なりません|낮잠 시간과 겹치지 않아요|Clear of nap time|不与午睡时间冲突')
// Nap note: the visits it runs into and a feed inside the nap.
function napText(e){
 const span=`${clock(e.at)}–${clock(e.end)}`;
 const feed=e.feeds.length?' '+who('授乳・食事（|수유·식사(|A feed or meal (','食事（|식사(|A meal (|用餐（')+e.feeds.map(clock).join(', ')+who('）もお昼寝の時間に入ります。|)도 낮잠 시간에 들어가요.|) also falls in the nap.','）も休む時間に入ります。|)도 쉬는 시간에 들어가요.|) also falls in your rest.|）也在休息时间内。'):'';
 const busy=e.busy?` (${tr('重なる見学|겹치는 관람|Overlapping visit')}: ${e.clash.map(name).join('・')} ${e.busy}${tr(perMin)})`:'';
 return `${napHead(e)} · ${span}${busy}${feed}`;
}
const napStay=rest=>`<p class="event">${icon('moon')}<span><b>${clock(rest.at)}–${clock(rest.end)}</b> ${who(...napWords[rest.left||'stay'])}${rest.closing&&plan.buggy&&rest.at>mins(plan.napAt)?' · '+tr('帰り道のベビーカーから続けて|돌아오는 길 유모차에서부터 이어서|continues from the stroller ride back|从回程婴儿车上接着睡'):''}</span></p>`;
const careKeys=()=>plan.kids?['n','d'].filter(k=>k!=='n'||plan.needs.includes('n')):['r'];
const waitText=r=>tr('開館まで |개관까지 |Opens in |距开馆 ')+r.wait+tr('分|분| min|分钟');
const readyAt=day=>day.rest?.left?day.rest.end:mins(startOf());
const laterNote=day=>day.start>readyAt(day)?`<p class="aside">${tr('開館に合わせて、出発を遅らせました：|개관 시간에 맞춰 출발을 늦췄어요 · |Leaving later to match opening time: |配合开馆时间，调整出发：')}${clock(readyAt(day))} → ${clock(day.start)}</p>`:'';
// One vertical timeline for the open day. The family's settings sit in one line above it.
function tripView(){
 const {stops,why,missing,checks,links,options,focus,usingFocus,key,noAfternoon,noMain,repeated=[]}=recommend();
 const day=schedule(stops),base=baseOf(),care=careKeys();
 choices=options;
 const excluded=Object.values(db).filter(p=>closed(p));
 const rest=day.rest,mid=rest&&!rest.closing&&!rest.left,choice=options.findIndex(o=>o.key===key),chosen=options[choice];
 const nap=day.events.find(e=>e.type==='nap');
 // Offered only when it changes something.
 const breaks=d=>d.events.some(isBreak),canBreak=plan.play?breaks(day):breaks(withPlan({...plan,play:true},()=>schedule(stops)));
 const baseName=base&&(['pin','zone'].includes(base.type)?name(base):`<button class="textlink" data-place="${base.id}">${name(base)}</button>`);
 return `${dayBar(true)}${hotelBanner()}${conditionLine()}
 <div class="split"><section id="result"><div class="dayHead"><h1>${md(plan.date)}</h1>
 ${stops.length?`<p class="lead">${clock(day.start)} → ${clock(day.end)} · ${stops.length}${tr('か所|곳| stops')} <span class="badge">${tr(estimate)}</span></p>`:''}</div>
 ${flightNote()}
 ${laterNote(day)}
 ${day.half?`<p class="lead"><span class="badge cond">${tr('午前だけのお出かけ|오전만 다녀오는 일정|Morning outing only|仅上午出行')}</span></p>`:''}
 ${noMain?`<p class="aside">${noMain}</p>`:''}
 ${plan.again?`<p class="warn">${tr('他の日の日程が変わり、場所が重なっています。|다른 날 일정이 바뀌어 겹치는 곳이 있어요.|Another day changed and now shares a place.|其他日期的行程已变更，地点有重复。')} <button data-again>${tr('おすすめを取り直す|다시 추천받기|Suggest again|重新推荐')}</button></p>`:
 repeated.length&&!custom()?`<p class="aside">${tr('他に合う場所がないため、もう一度入れています：|다른 후보가 부족해 다시 넣었어요 · |Repeated for lack of other options: |没有其他合适地点，再次安排：')}${repeated.map(name).join(' · ')}</p>`:''}
 ${focus?`<button data-unpin>${icon('pin')}${name(focus)} · ${tr('指定を解除|지정 해제|Unpin')}</button>${!usingFocus?`<p class="warn">${tr('現在の条件では、指定の場所を日程に含められません。|현재 조건에 맞지 않아 지정한 장소를 제외했어요.|The selected stop does not fit your current settings.')} ${leftOut(focus)}</p>`:''}`:''}
 ${stops.length?tripIssues(stops,day):nextChoices()+(moving()?'':`<button data-reset>${tr('条件をリセット|조건 초기화|Reset settings')}</button>`)}
 ${stops.length?`<div class="timeline">${rest?.left?napStay(rest):''}${base?`<p class="event">${icon('home')}<span><b>${clock(arriving()&&!plan.from?mins(plan.start):day.start)}</b> ${tr(arriving()&&!plan.from?reachStay:'出発|출발|Start')} · ${baseName}</span></p>`+(mid&&!rest.after?'':legRow(base,stops[0],day.rows[0].leg)):''}
 ${eventRows(day,-1)}
 ${stops.map((p,i)=>{
  const r=day.rows[i],note=readLocal('note.'+p.id);
  const napBefore=mid&&rest.after===i,doubt=doubtful(p,r.date);
  return `${napBefore?(i?legRow(stops[i-1],base,rest.leg):'')+napStay(rest)+legRow(base,p,r.leg):i?legRow(stops[i-1],p,r.leg):''}${r.wait?`<p class="event">${icon('clock')}<span><b>${clock(r.arrive-r.wait)}</b> ${waitText(r)}</span></p>`:''}<article class="stop"><button class="open" data-place="${p.id}">${thumb(p)}<span class="text"><span class="clock">${clock(r.arrive)}–${clock(r.leave)}</span><strong>${i+1}. ${name(p)}</strong>
  <small>${closed(p,r.date)?tr(shut):hoursLabel(p,r.date)}</small><span class="badges">${badges(p,care)}</span></span></button>
  ${doubt.length?`<p class="aside">${tr('要確認|확인 필요|Please check|需确认')} · ${doubt.map(k=>tr(k==='hours'?labels.hours:k==='meal'?labels.meal:tags[k])).join(' · ')}</p>`:''}
  ${note?`<button class="tripNote" data-tips="${p.id}">${escapeText(note)}</button>`:''}
  ${p.type!=='hotel'&&p.extra?.booking?.s==='yes'?`<p class="aside">${tr('要予約|예약 필요|Booking needed|需要预约')}</p>`:''}
  ${r.delay?`<p class="aside">+${r.delay}${tr(perMin)}</p>`:''}
  ${r.meal?`<p class="aside">${tr('食事・営業時間を確認|식사 · 매장 영업시간 확인|Meal · verify restaurant hours')} · ${name(r.meal)}${lang?` <span lang="ja">${r.meal.names[0]}</span>`:''} · ${floorName(r.meal.floor)} +45${tr(perMin)} <button data-clearmeal>${tr('外す|제거|Remove')}</button></p>`:r.pause?`<p class="aside">${tr('食事・休憩30分込み（場所は要確認）|식사·휴식 30분 포함 (장소 확인 필요)|Includes 30 min meal / rest, verify facilities')}</p>`:''}
  ${[...links[i]].map(([q,ks])=>`<p class="aside">${ks.map(k=>tr(tags[k])).join(' · ')} → ${stops.indexOf(q)+1}. ${name(q)} · ${tr('直線 |직선 |Direct ')}${km(distance(p,q)*1000)}</p>`).join('')}</article>${eventRows(day,i)}`}).join('')}
 ${day.home?legRow(stops.at(-1),base,day.home)+`<p class="event">${icon('home')}<span><b>${clock(day.end)}</b> ${tr('到着|도착|Back')} · ${baseName}</span></p>`:''}${rest?.closing?napStay(rest):''}</div>`:''}
 ${zonePick(day)}${afternoonCard(stops,day,noAfternoon)}${stayAsk(stops)}
 ${chosen&&options.length>1?`<p class="aside">${tr(chosen.label)} · ${tr('徒歩 |걷는 거리 |Walking |步行 ')}${km(walkMetres(day))} · ${tr('屋内 |실내 |Indoors |室内 ')}${indoorCount(stops)}/${stops.length}${nap?' · '+napHead(nap):''}</p>`:''}
 ${stops.length?thumbCredits(stops):''}
 <div class="tools"><button class="primary narrow" data-filter="course" ${stops.length?'':'disabled'}>${icon('map')}${tr('地図|지도 보기|Map')}</button>
 <button data-edit>${icon('edit')}${tr(routeTitle)}</button>
 <button data-share ${stops.length||moving()?'':'disabled'}>${icon('share')}${tr('コースを共有|일정 공유|Share trip')}</button>
 <button data-summary ${stops.length||moving()?'':'disabled'}>${icon('copy')}${tr(copySummary)}</button>
 ${options.length>1?`<button data-next>${icon('reset')}${tr('別のコース|다른 코스|Other trip')} ${Math.max(choice,0)+1}/${options.length}</button>`:''}
  ${canBreak?`<button data-breaks>${icon('play')}${plan.play?who('食事・遊びの時間を外す|식사·놀이 시간 빼기|Remove meal and play time|去掉用餐和玩耍时间','食事の時間を外す|식사 시간 빼기|Remove meal time|去掉用餐时间'):who('食事・遊びの時間を入れる|식사·놀이 시간 넣기|Add meal and play time|加入用餐和玩耍时间','食事の時間を入れる|식사 시간 넣기|Add meal time|加入用餐时间')}</button>`:''}
  ${custom()?`<button data-auto>${tr(backToAuto)}</button>`:''}
 ${undoStack.length?`<button data-undo>${tr(undoLabel)}</button>`:''}</div>
 ${checks.length?`<details class="more"><summary>${tr('コース内の設備|방문지별 편의시설|Trip facilities')}${missing.length?` · ${tr(unmatched)} ${missing.length}`:''}</summary>
 <p>${why}</p>
 ${checks.map(({k,best,places})=>`<div class="checkrow"><b>${tr(tags[k])}</b><span class="badge ${['off','','cond','ok'][best+1]}">${tr(!best&&stops.every(p=>p.facilities[k]?.s==='no')?absent:[restricted,unmatched,condition,confirmed][best+1])}</span><span>${places.length?places.map(p=>`<button data-place="${p.id}">${stops.indexOf(p)+1}. ${name(p)}</button>`).join(''):`<button data-filter="${k}">${tr('地図で探す|지도에서 찾기|Find on map')}</button>`}</span></div>`).join('')}
 ${missing.length?`<p class="warn">${tr('すべての条件を確認できません。エリアや訪問日を変えてみてください。|일부 조건이 맞지 않거나 미확인이에요. 지역이나 날짜를 바꿔 보세요.|Some needs are unmet or unverified. Try another area or date.')}</p>`:''}
 ${!custom()&&excluded.length?`<p>${tr('通常の休館日のため候補から除外：|정기 휴관일로 추천 제외 · |Excluded for usual closure · ')}${excluded.map(name).join(' · ')}</p>`:''}</details>`:''}
 ${stops.length?distanceNote(day):''}</section>
 <div class="mapside">${wide()&&stops.length?routeBox()+`<p class="aside">${tr(schematic)}</p>`:''}</div></div>`;
}
const parks=new Set(['ohori','umi','island','odo','imazu','seinan','hibaru','abura','momochi','noko'])
const categories={
 all:'全分野|전체 분류|All categories',spot:'観光・体験|관광·체험|Attractions',park:'公園・休憩|공원·휴식|Parks and rest',hotel:'宿|숙소|Hotels',
 food:'食事|식당|Food|餐厅',transport:'交通|교통|Transport',guide:'観光案内|관광 안내|Visitor information',medical:'急患診療|응급 진료|Urgent care',indoor:'屋内|실내|Indoor',event:'季節のイベント|방문일 행사|Seasonal events'
}
const categoryOf=p=>p.type||(parks.has(p.id)?'park':'spot')
const isFood=p=>p.food?.length||p.type==='restaurant'||p.extra?.meal?.s==='yes'
const matchesCategory=(p,k)=>k==='all'||(k==='food'?isFood(p):k==='guide'?p.extra?.guide?.s==='yes':k==='indoor'?indoor.has(p.id):categoryOf(p)===k)
const byId=id=>db[id]||lodgings.find(h=>h.id===id)
let category='all',pageNo=0
function directory(k){
 if(dialog.open)dialog.close()
 category=k;filter='all';findGuide='';searchTerm='';pageNo=0;findMap=false;view=1;render();window.scrollTo(0,0)
}
function foodPanel(p){
 if(!p.food?.length)return ''
 return `<details class="food"><summary>${tr(categories.food)} · ${p.food.length}</summary>
 <p>${tr('営業日・年齢・アレルギーは店舗へ確認|영업일·대상 연령·알레르기는 매장에 확인하세요|Check opening dates, ages and allergens directly')}</p>
 ${p.food.map(f=>`<div class="ev">${bookLine(f,false)}<br><small>${forParty(tr(f.note),p)}</small>
 <a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels.official)} · ${f.at} ↗</a>
 ${p.type==='hotel'||!entered?'':`<button data-meal="${f.id}">${tr('食事を追加（45分）|식사 추가 (45분)|Add meal (45 min)')}</button>`}</div>`).join('')}</details>`
}
function showHotel(h){
 current=h;sos=null
 familyDialog(name(h),`${venueHead(h)}
 ${entered?`<button class="primary" data-base="${h.id}">${tr('この宿から往復|이 숙소에서 출발하고 돌아오기|Start and end here')}</button>`:''}
 <div class="tools">${keepButton(h)}<button data-tips="${h.id}">${icon('edit')}${tr('旅のメモ|내 여행 메모|My travel notes')}</button>${showButton(h.id)}
 <a class="button" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.names[0]+' '+h.address)}">Google Maps ${icon('external')}</a></div>
 <h3>${tr("宿泊条件・設備|숙박 조건과 편의시설|Policies & amenities")}</h3>${facts(h)}${evidencePanel(h)}${foodPanel(h)}
 <div class="tools"><button data-desk>${tr("お願いカード|직원 요청 카드|Ask staff")}</button><button data-desk="${plan.kids?9:17}">${tr(deskCards[plan.kids?9:17][0])}</button>${reportButton(h)}</div>`)
 current=h
}
// For a family that has not chosen a stay: it checks each stay against its own needs. No order of merit and no prices from us;
// the price a family saw goes into its own note. Reads place facts and family conditions only.
const stayCare=['crib','rail','bath','water','amenities','n','d'],maxWish=3
const careName=k=>tr(tags[k]||labels[k])
// A confirmed, conditional or "none" fact. Anything else is 미확인.
const stayFact=(h,k)=>{const f=tags[k]?h.facilities[k]:h.extra?.[k];return f&&['yes','cond','no'].includes(f.s)&&!f.conflict?f:null}
const hasCare=(h,k)=>['yes','cond'].includes(stayFact(h,k)?.s)
const anchors=['hakata','ohori','tower','marine','solaria']
const stayArea=p=>{const z=anchors.map(id=>distance(db[id],p));return 1+z.indexOf(Math.min(...z))}
// The same areas for any place. Farther than 3 km from all of them it is simply elsewhere.
const areaOf=p=>{const n=stayArea(p);return distance(db[anchors[n-1]],p)<=3?n:9}
const areaName=n=>tr(areas[n]||'その他の地域|그 밖의 지역|Elsewhere|其他地区')
const byArea=(a,b)=>areaOf(a)-areaOf(b)||(a.names[0]<b.names[0]?-1:1)
const unchecked='未確認|미확인|Not verified|未确认'
let stayPick=null // what the family is checking for; kept while the app is open, never stored
const pickStay=()=>{stayPick??={need:[],wish:[...saved].slice(0,maxWish),kept:false};if(!plan.kids)stayPick.need=[];return stayPick}
const stayUrl=h=>venueSites[h.id]||h.source
const siteLink=(h,label,cls='')=>`<a class="${cls}" target="_blank" rel="noopener" href="${stayUrl(h)}">${label} ↗</a>`
function stayFactRow(h,k){
 const f=stayFact(h,k)
 if(!f)return `<li><b>${careName(k)}</b><span>${tr(unchecked)} · ${siteLink(h,tr('公式サイトで確認|공식 사이트에서 확인|Check on the official site|到官网确认'),'textlink')}</span></li>`
 const src=f.source||f.u,old=(Date.parse(today)-Date.parse(f.at))/864e5>rules.fresh.official
 return `<li><b>${careName(k)}</b><span>${tr(stateLabels[f.s])}${f.note?' · '+tr(f.note):''}</span><small>${tr('確認 |확인 |Checked ')}${f.at}${src?` · <a href="${src}" target="_blank" rel="noopener">${tr('出典|출처|Source')}</a>`:''}${old?' · '+tr('再確認が必要|재확인 필요|Needs rechecking'):''}</small></li>`
}
// Time from the stay to a place the family wants. With a nap: whether there and back is short enough to return for it.
function stayWay(h,id){
 const l=legInfo(h,db[id])
 return `<li><b>${name(db[id])}</b><span>${l.walking?tr('徒歩|도보|Walk'):tr('交通機関|대중교통|Transit')} ${tr(about)}${l.min}${tr(perMin)} (${tr(estimate)})${plan.napMin?' · '+(l.min*2<=rules.nap.roundTrip?who('お昼寝に戻れる距離|낮잠 때 돌아올 만해요|Close enough to come back for a nap|午睡时回得来','休みに戻れる距離|쉬러 돌아올 만해요|Close enough to come back and rest|中途可以回来休息'):who('お昼寝に戻るには時間がかかる|낮잠 때 돌아오긴 멀어요|Far to come back for a nap|午睡回来要花较长时间','休みに戻るには時間がかかる|쉬러 돌아오긴 멀어요|Far to come back and rest|回来休息要花较长时间')):''}</span></li>`
}
function stayCard(h,i){
 const {need,wish}=pickStay(),known=!plan.kids?[]:stayCare.filter(k=>stayFact(h,k)),memo=readLocal('note.'+h.id)
 return `<article class="stay" data-stay="${h.id}"><div class="stayHead"><button class="open" data-place="${h.id}">${thumb(h)}<span class="text"><strong>${i}. ${name(h)}</strong><small>${tr(areas[stayArea(h)])}</small></span></button>${keepButton(h)}</div>
 ${need.length?`<p><b>${tr('選んだ項目のうち「あり・条件あり」|고른 것 중 있음·조건부 |Of what you picked, yes or conditional: |所选项目中有或有条件 ')}${need.filter(k=>hasCare(h,k)).length}/${need.length}</b></p><ul class="stayList">${need.map(k=>stayFactRow(h,k)).join('')}</ul>`:
 !plan.kids?'':`<p class="badges">${known.map(k=>{const s=stayFact(h,k).s;return `<span class="badge ${{yes:'ok',cond:'cond',no:'off'}[s]}">${careName(k)} · ${tr(stateLabels[s])}</span>`}).join('')||`<span class="badge">${tr('子ども向け設備|아이 편의 정보|Child amenities|儿童设施')} · ${tr(unchecked)}</span>`}</p>`}
 ${wish.length?`<ul class="stayList">${wish.map(id=>stayWay(h,id)).join('')}</ul>`:''}
 ${memo||bookmarks.has(h.id)?`<label class="field">${tr('見た料金・メモ|내가 본 가격·메모|Price you saw and notes|看到的价格和备注')}<textarea rows="2" maxlength="360" data-staymemo="${h.id}">${escapeText(memo)}</textarea></label>`:''}
 <div class="dayTools">${entered?`<button data-base="${h.id}">${tr('この宿で日程を見る|이 숙소로 일정 보기|See the trip from this stay|按此住处查看行程')}</button>`:''}
 ${siteLink(h,tr('公式サイト|공식 사이트|Official site|官方网站'),'button')}</div></article>`
}
const stayList=query=>lodgings.filter(h=>(!pickStay().kept||bookmarks.has(h.id))&&[...h.names,h.address||''].join(' ').toLowerCase().includes(query)).sort((a,b)=>stayArea(a)-stayArea(b)||name(a).localeCompare(name(b),langs[lang]))
function stayFilters(){
 const {need,wish,kept}=pickStay()
 return `<p class="aside">${tr('確認できた設備と、推定の移動時間です。料金と空室はお知らせしません。|확인된 시설 정보와 추정 이동 시간이에요. 가격과 빈방은 알려 드리지 않아요.|Verified facilities and estimated travel times. We do not show prices or vacancies.|这里是已确认的设施和估算的交通时间，不提供价格和空房信息。')}</p>
 <div class="chips" role="group" aria-label="${tr('必要なもの|필요한 것|What you need|需要的设施')}">${(plan.kids?stayCare:[]).map(k=>`<button data-staycare="${k}" aria-pressed="${need.includes(k)}">${careName(k)}</button>`).join('')}<button data-staykept aria-pressed="${kept}">${icon('heart')}${tr('保存した宿だけ|담은 곳만 보기|Saved stays only|只看收藏')}</button></div>
 <label class="field">${tr('行きたい場所（3か所まで）|가고 싶은 곳 (3곳까지)|Places you want to go (up to 3)|想去的地方（最多3处）')}<select data-staywish ${wish.length<maxWish?'':'disabled'}><option value="">${tr('選ぶ|고르기|Choose|选择')}</option>${placeOptions('')}</select></label>
 ${wish.length?`<div class="chips">${wish.map(id=>`<button data-unwish="${id}">${name(db[id])} ${icon('close')}</button>`).join('')}</div>`:''}`
}
// A day that stops at nap time for lack of a stay: assume one near a zone here, or take it back.
function zonePick(day){
 const on=zoneStays.get(plan.base)
 if(!zoneStays.size||!on&&(plan.base||!day.half))return ''
 return `<section><p class="aside">${on?tr('宿の場所は想定です。道案内には使いません。|숙소 위치는 가정이에요. 길찾기에는 쓰지 않아요.|The stay location is assumed and never used for directions.|住处位置为假定，不用于导航。'):
 tr('宿が未定なら、近くに泊まると想定して午後も組めます。|숙소가 미정이면 근처 숙소로 가정해 오후까지 짤 수 있어요.|No stay yet? Assume one nearby to plan the afternoon too.|住处未定时，可假定住在附近来安排下午。')}</p>
 <div class="chips" role="group" aria-label="${tr('宿と想定するエリア|숙소로 가정할 지역|Area of the assumed stay|假定住处的区域')}">${[...zoneStays.values()].map(z=>`<button data-zone="${z.id}" aria-pressed="${z===on}">${tr(z.near)}</button>`).join('')}${on?`<button data-zone="">${tr('想定をやめる|가정 해제|Remove assumption|取消假定')}</button>`:''}</div></section>`
}
// Nothing planned from the nap (or 13:00) on. The departure day does not count: the family is on its way home.
const emptyAfternoon=day=>!leaving()&&!moving()&&mins(startOf())<rules.free.until&&!day.rows.some(r=>plan.napMin?r.arrive>=napTime():r.leave>rules.free.from)
// One line on why, then ways to use the time. The plan changes only through what is pressed.
function afternoonCard(stops,day,noAfternoon){
 const empty=emptyAfternoon(day)
 const why=noAfternoon||(empty?tr(custom()?'指定した場所だけの日程です。|직접 고른 장소만 담은 일정이에요.|Only the places you chose are planned.|仅安排了你选择的地点。':
  plan.napMin&&!stayBase()?'戻る宿が未定のため、その後の予定は入れていません。|돌아갈 숙소가 정해지지 않아 낮잠·휴식 뒤 일정은 넣지 않았어요.|Nothing after the break, as there is no stay to return to.|返回的住处未定，休息后没有安排行程。':
  plan.short?'短めの日程にしたため、午後は入れていません。|짧은 일정으로 정해 오후는 비워 두었어요.|The afternoon is left free because you chose a short day.|你选择了短行程，下午未安排。':
  '営業時間・移動・条件が合う午後の場所がないため、入れていません。|운영시간·이동·조건에 맞는 오후 장소가 없어 넣지 않았어요.|No afternoon place fits hours, travel and your conditions.|没有符合开放时间、交通和条件的下午地点。'):'')
 if(!why)return ''
 if(!empty)return `<p class="aside">${why}</p>`
 const from=stops.at(-1)||baseOf(),stay=knownStay()
 const near=list=>from&&!plan.rain&&list.filter(q=>distance(from,q)<=1).sort((a,b)=>distance(from,a)-distance(from,b))[0]
 const play=plan.kids&&near(playgrounds),seat=near(seats)
 const link=(q,glyph,label)=>`<a class="button" target="_blank" rel="noopener" href="${directions(from===q?null:from,q)}">${icon(glyph)}${label}${icon('external')}</a>`
 const away=q=>' · '+tr('直線 |직선 |Direct |直线 ')+km(distance(from,q)*1000),rest='近くの休める場所|가까운 쉴 곳|A place to rest nearby|附近可休息处'
 return `<section><p class="aside">${why}</p><div class="tools one">
 ${stay?link(stay,'home',tr('宿で休む|숙소에서 쉬기|Rest at your stay|回住处休息')):''}
 ${play?link(play,'play',tr('近くの遊び場・公園|가까운 놀이터·공원|Playground or park nearby|附近游乐场·公园')+away(play)):''}
 ${seat?link(seat,'bench',tr(rest)+away(seat)):`<button data-filter="r">${icon('bench')}${tr(rest)}</button>`}
 <button data-edit>${icon('plus')}${tr('場所を自分で追加|장소 직접 더하기|Add a place yourself|自行添加地点')}</button></div>
 ${play||seat?`<small>${mapNote()} · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></small>`:''}</section>`
}
// While there is no stay, the way to find one.
const stayAsk=stops=>knownStay()?'':`<div class="conditions"><p>${zoneStays.has(plan.base)?name(baseOf())+tr('。実際の宿を選ぶと計算し直します。|. 실제 숙소를 고르면 다시 계산해요.|. Choose your stay to recalculate.|。选定实际住处后会重新计算。'):plan.napMin&&stops.length?who('宿を選ぶと、お昼寝に戻る時間も計算します。|숙소를 정하면 낮잠 때 돌아가는 시간까지 계산해요.|Choose a stay and we plan the way back for the nap.|确定住处后，即可计算回去午睡的时间。','宿を選ぶと、休みに戻る時間も計算します。|숙소를 정하면 쉬러 돌아가는 시간까지 계산해요.|Choose a stay and we plan the way back to rest.|确定住处后，即可计算回去休息的时间。'):tr('宿はまだ未定ですか？|숙소를 아직 안 정했나요?|No stay chosen yet?|还没确定住处吗？')}</p><button data-staycheck>${tr('宿を探す|숙소 찾기|Find a stay|查找住处')}</button></div>`
// The chosen stay also goes to the trip's coming days that have none, or only an assumed one. A day with its own stay is left alone.
const fillStay=id=>changeDays(p=>(!p.base||zoneStays.has(p.base))&&(p.base||'')!==id,()=>({base:id}))
function changeDays(pick,change){
 const list=[]
 for(const step of [-1,1])for(let d=addDays(plan.date,step);days[d];d=addDays(d,step))if(d>=today&&pick(days[d]))list.push(d)
 list.sort()
 // Stored places are cleared first, then each day is planned after the ones before it.
 for(const d of list)days[d]={...days[d],...change(days[d]),kept:null,again:null,pick:''}
 for(const d of list)withPlan(restore(days[d]),()=>{
  plan=onward(plan)
  const ids=recommend().stops.map(p=>p.id)
  days[d]={...days[d],from:plan.from,kept:custom()||!ids.length?null:ids}
 })
 return list.length
}
// Who is travelling holds for the whole trip, so the other coming days follow. Stops chosen by hand stay.
function fillParty(){
 const n=changeDays(p=>(p.kids!==false)!==plan.kids,p=>plan.kids?kidsStart():soloStart(p))
 if(!n)return
 persist()
 statusMessage(tr('ほかの日にも適用しました：|다른 날에도 적용했어요 · |Also set on other days: |已同时用于其他日期：')+n+tr('日|일| day(s)|天'),true)
}
function chooseStay(id){
 revise({base:id})
 const n=fillStay(id)
 if(!n)return
 persist()
 statusMessage(tr(id?'宿が未定だった日にも適用しました：|숙소가 비어 있던 날에도 넣었어요 · |Also set on days without a stay: |已同时用于未定住处的日期：':'ほかの日にも適用しました：|다른 날에도 적용했어요 · |Also set on other days: |已同时用于其他日期：')+n+tr('日|일| day(s)|天'),true)
}
// Whether any urgent care takes this family in right now, when the next one does, and who to call. Never says anything
// about ordinary hospitals, which nobody here has checked.
function clinicInfo(){
 const c=calendarData.clinics,at=nowJST()
 const [wait,p]=Object.entries(c.places).filter(([,r])=>!r.dental&&(!plan.kids||r.pediatric)).map(([id])=>[nextOpening(db[id],today,at),db[id]]).sort((a,b)=>a[0]-b[0])[0]
 const day=Math.floor((at+wait)/1440),date=addDays(today,day),open=dayInfo(p,date)
 const when=(day===0?tr('今日|오늘|Today|今天'):day===1?tr('明日|내일|Tomorrow|明天'):md(date))+' '+clock((at+wait)%1440)
 const now=open.status==='stale'?tr('受付時間は市の案内で確認してください。|접수 시간을 시 안내에서 다시 확인해 주세요.|Check intake hours with the city again.|请到市官网重新确认接诊时间。'):
  wait===0?tr('いま受け付けている急患診療：|지금 접수하는 급환진료소 · |Urgent care taking patients now: |现在接诊的急诊：')+name(p):
  '<b>'+tr(plan.kids?'いま子どもを受け付ける急患診療はありません。|지금 아이를 받는 급환진료소가 없어요.|No urgent care is taking children right now.|现在没有接诊儿童的急诊。':'いま受け付けている急患診療はありません。|지금 여는 급환진료소가 없어요.|No urgent care is open right now.|现在没有开诊的急诊。')+'</b> '+tr('次の受付：|다음 접수 · |Next: |下次接诊：')+when+' · '+name(p)
 const call=list=>list.map(n=>`<a class="textlink" href="tel:${encodeURIComponent(n.replaceAll('-',''))}">${n}</a>`).join(' · '),child=plan.kids&&c.child,extra=child&&child.yearend?.to>=today&&child.yearend
 return `<div class="notice"><p>${now}</p>
 <p>${tr('受診先の電話案内（24時間）|진료 안내 전화 (24시간)|Medical phone guide (24h)|就医咨询电话（24小时）')} · ${call(c.phones)}</p>${child?`
 <p>${tr('こどもの電話相談|소아 전화 상담|Children’s medical phone line|儿童就医电话咨询')} · ${call(child.phones)}<br>${extra?`<b>${tr(extra.hours)}</b> <a class="textlink" href="${extra.source}" target="_blank" rel="noopener">PDF ↗</a><br>`:''}<small>${tr(child.hours)} · <a href="${child.source}" target="_blank" rel="noopener">${tr('福岡市|후쿠오카시|Fukuoka City|福冈市')} ↗</a> · ${child.at}</small></p>`:''}
 <small>${tr('混雑すると受付が早く終わることがあります。救急は119。|붐비면 접수가 일찍 끝날 수 있어요. 긴급하면 119.|Intake may close early when busy. In an emergency call 119.|就诊人多时可能提前停止接诊。需要急救请拨119。')} <a href="${c.source}" target="_blank" rel="noopener">${tr('福岡市|후쿠오카시|Fukuoka City|福冈市')} ↗</a> · ${c.at}</small></div>`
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
  if(p.id==='disaster'&&dow===2&&last)return false
  if(p.id==='kihin')return md>'01-03'&&md<'12-29'
  return p.id==='prefart'||md>'01-04'&&md<'12-28'
 }
 if(p.id==='rakusui')return dow!==2||md==='05-03'||md==='05-04'
 return true
}


// \u escapes: characters people may type but the app never shows, so the bundled font does not need them.
// Everyday words and what they lead to, in every language at once: a search gives the same places whichever one it is typed in.
// A list opens those needs. A text is looked up in the Japanese names and menus we already hold, so a dish nobody lists finds nothing.
const words=[
 [['shop','d'],'おむつ|기저귀|diaper,diapers,nappy,nappies|尿布,纸尿裤'],
 [['shop','water'],'ミルク|분유|formula,baby formula,baby milk|奶粉'],
 [['shop'],'おしりふき,ウェットティッシュ|물티슈|wipes,baby wipes,wet wipes|湿巾'],
 [['n'],'授乳室,授乳,ベビールーム|수유실,수유|nursing room,nursing,breastfeeding,feeding room|哺乳室,喂奶,\u6bcd婴室'],
 [['d'],'おむつ替え,おむつ交換,おむつ台|기저귀 교환대,기저귀 교환,기저귀 갈이,교환대|changing table,nappy change,diaper change,baby changing|换尿布,尿布台'],
 [['water'],'お湯,給湯,調乳|온수,뜨거운 물,따뜻한 물|hot water|热水,冲奶'],
 [['babyfood','shop'],'離乳食,ベビーフード|이유식|baby food|辅食'],
 [['toilet'],'トイレ,お手洗い|화장실|toilet,toilets,restroom,bathroom,wc|卫生间,洗手间,厕所'],
 [['play'],'遊び場|놀이터,놀이방|playground,play area|游乐场'],
 [['r'],'休憩,休める場所,座れる場所,ベンチ|쉴 곳,쉬는 곳,휴식,휴게,벤치|rest area,place to rest,somewhere to sit,bench|休息,长椅'],
 [['medical'],'病院,小児科,医者,クリニック,診療所,急患|병원,소아과,의사,진료,응급|hospital,doctor,clinic,pediatrician,emergency|医院,儿科,医生,急诊'],
 ['ツルハ','ツルハ|쓰루하,츠루하|tsuruha|鹤\u7fbd'],
 ['アカチャンホンポ','アカチャンホンポ,赤ちゃん本舗|아카짱혼포,아카짱|akachan honpo,akachan|\u963f卡将'],
 ['西松屋','西松屋|니시마쓰야,니시마츠야|nishimatsuya|西松屋'],
 ['ココカラファイン','ココカラ|코코카라|cocokara|可可卡拉'],
 ['マツモトキヨシ','マツモトキヨシ,マツキヨ|마쓰모토키요시,마츠모토키요시,마츠키요|matsumoto kiyoshi,matsukiyo|松本清'],
 ['ドラッグイレブン','ドラッグイレブン|드럭일레븐|drug eleven|'],
 ['スープストック','スープストック|수프스톡,스프스톡|soup stock|'],
 ['かつ亭','とんかつ,\u8c5aカツ|돈가스,돈까스,돈카츠|tonkatsu,pork cutlet|炸\u732a排'],
 ['うなぎ','うなぎ|장어|unagi,eel|鳗鱼'],['ハンバーグ','ハンバーグ|햄버그,함박|hamburg,hamburg steak|汉堡排'],
 ['天丼','天丼|텐동|tendon,tempura bowl|天妇罗饭'],['すき焼','すき焼き,すきやき|스키야키|sukiyaki|寿喜烧'],
 ['焼肉','焼肉|야키니쿠|yakiniku|烤肉'],['ステーキ','ステーキ|스테이크|steak|牛排'],
 ['うどん','うどん|우동|udon|乌冬'],['ラーメン','ラーメン|라멘,라면|ramen|拉面'],['カレー','カレー|카레|curry|咖喱'],
 ['コーヒー','コーヒー|커피|coffee|咖啡']
];
// Width, case, kana type and spaces do not matter.
const plainText=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const tight=s=>plainText(s).replace(/[\s・·]/g,'');
function wanted(query){
 const q=tight(query),spaced=' '+plainText(query).replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' ',hits=[];
 for(const [to,list] of words)for(const word of list.split(/[|,]/).filter(Boolean)){
  const t=tight(word),latin=/^[a-z ]+$/.test(word);
  if(latin?spaced.includes(' '+word+' '):q.includes(t))hits.push({to,t,full:true});
  else if(q.length>(latin?2:1)&&t.startsWith(q))hits.push({to,t}); // still typing
 }
 const full=hits.filter(h=>h.full),use=full.length?full.filter(h=>!full.some(o=>o.t!==h.t&&o.t.includes(h.t))):hits;
 const list=[...new Set(use.flatMap(h=>h.to))];
 return {needs:list.filter(x=>/^[a-z]+$/.test(x)),finds:list.filter(x=>!/^[a-z]+$/.test(x)).map(tight)};
}
// The closest needs to a search that found nothing: the ones sharing most letters come first.
function wordChips(query){
 const q=tight(query),first=words.filter(w=>Array.isArray(w[0])&&(plan.kids||!w[0].every(k=>kidNeeds.includes(k)))).map(([,list])=>tr(list).split(',')[0]),same=w=>[...new Set(tight(w))].filter(c=>q.includes(c)).length;
 return `<div class="chips">${first.sort((a,b)=>same(b)-same(a)).map(w=>`<button data-say="${w}">${w}</button>`).join('')}</div>`;
}
let searchTerm=''
const escapeText=t=>t.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
document.addEventListener('input',e=>{
 if(e.target.id!=='findPlace'||e.isComposing)return
 const pos=e.target.selectionStart
 pageNo=0;searchTerm=e.target.value;findGuide=''
 if(filter==='course')filter='all'
 render()
 $('#findPlace').focus({preventScroll:true})
 $('#findPlace').setSelectionRange(pos,pos)
})
document.addEventListener('compositionend',e=>{
 if(e.target.id==='findPlace')e.target.dispatchEvent(new Event('input',{bubbles:true}))
})
function explore(){
 if(!entered&&plan.date!==today)return withPlan({...plan,date:today},explore);
 const course=filter==='course',hotel=!course&&category==='hotel',event=!course&&category==='event',keys=course||filter==='all'||hotel?[]:[...filter],from=nearPoint();
 const query=searchTerm.trim().toLowerCase()
 const q=tight(query),{needs,finds}=q&&!course&&!hotel&&!event?wanted(query):{needs:[],finds:[]};
 const text=list=>{const t=tight(list.filter(Boolean).join('|'));return t.includes(q)||finds.some(x=>t.includes(x))};
 const dish=f=>text([name(f),...f.names,juniorMenus[f.id]?.[0]]);
 const asked=needs.filter(k=>needPlaces[k]);
 const guideF=findGuide&&guideNeeds[findGuide];
 // A need goes across all categories. A name is looked for in the chosen one.
 const matches=event?[]:course?recommend().stops:hotel?stayList(query):[...Object.values(db),...lodgings].filter(p=>(!guideF||guideF.test(p))&&(asked.some(k=>needPlaces[k](p))||matchesCategory(p,category)&&(text([name(p),zhNames[p.id],...p.names,p.address])||p.food.some(dish)))&&keys.every(k=>level(p,k)>0)).sort((a,b)=>(category==='medical'||needs.includes('medical')?clinicOrder(a,b):0)||(from?distance(from,a)-distance(from,b):byArea(a,b)));
 const searching=q.length>1&&!course&&!hotel&&!event,shops=searching?evidence.shops.checked.filter(s=>text(s.names)):[],meals=searching?evidence.restaurants.filter(dish).sort((a,b)=>from?distance(from,byId(a.parent))-distance(from,byId(b.parent)):byArea(byId(a.parent),byId(b.parent))):[];
 const buy=needs.includes('shop')?shopRows(from):shops.length?shopRows(from,shops):'';
 const spot=needs.filter(k=>Object.hasOwn(spotKinds,k)).map(k=>spotRows(k,from)||`<p class="warn">${tr(spotKinds[k][2])} · ${tr('この近くには見つかりません。|이 근처에서는 찾지 못했어요.|None found near here.|附近没有找到。')}</p>`).join('');
 const eat=[['注文する店|주문하는 식당|Order here|点餐的餐厅',meals.filter(f=>!f.bring)],['持ち込んだ食事ができる場所|가져온 음식을 먹는 곳|Eat food you bring|可自带食物的地方',meals.filter(f=>f.bring)]].filter(([,l])=>l.length).map(([t,l])=>`<h3>${tr(t)}</h3>${l.map(bookLine).join('')}`).join('');
 const cards=needs.includes('babyfood')?`<div class="sosLinks">${[8,10].map(i=>`<button data-desk="${i}">${icon('info')}<span>${tr(deskCards[i][0])} · <span lang="ja">日本語</span></span></button>`).join('')}</div>`:'';
 const found=(buy?`<section><h2>${tr('買う場所|살 곳|Where to buy|购买地点')}</h2>${buy}</section>`:'')+(eat||spot||cards?`<section>${eat}${spot}${cards}</section>`:'')+(buy&&matches.length?`<h2>${tr('行く場所|갈 곳|Where to go|可以去的地方')}${asked.length?' · '+asked.map(k=>tr(k==='babyfood'?'離乳食|이유식|Baby food|辅食':tags[k]||sosNeeds[k][1])).join(' · '):''}</h2>`:'');
 // Why a place is in the list: the dish and its floor, hot water or baby food. A match on its own name needs no words.
 const reasons=p=>{
  const eats=q.length>1&&!text([name(p),zhNames[p.id],...p.names,p.address])?(p.food||[]).filter(dish).map(f=>[name(f),floorName(f.floor)].filter(Boolean).join(' ')):[]
  return [p.type==='medical'?forParty(tr(p.extra?.care?.note||''),p):'',eats.slice(0,2).join(', ')+(eats.length>2?' +'+(eats.length-2):''),needs.includes('water')?tr(p.extra?.water?.note||''):'',needs.includes('babyfood')?firstPart(feedNote(p)):''].filter(Boolean)
 }
 const size=hotel?lodgings.length||1:12,pageCount=Math.ceil(matches.length/size)
 pageNo=Math.max(0,Math.min(pageNo,pageCount-1))
 const items=matches.slice(pageNo*size,pageNo*size+size)
 const pager=pageCount<=1?'':`<div class="pager"><button data-page="-1" ${pageNo?'':'disabled'}>${tr('前|이전|Previous')}</button><span>${pageNo+1} / ${pageCount}</span><button data-page="1" ${pageNo+1<pageCount?'':'disabled'}>${tr('次|다음|Next')}</button></div>`
 return `<section class="find ${findMap?'showmap':''}">${entered?'':`<div class="tools"><button data-tostart>${icon('back')}${tr('開始画面へ|시작 화면으로|Back to start|返回开始页面')}</button><button data-sos>${icon('sos')}${tr(sosTitle)}</button></div>`}<h1>${tr('場所を探す|장소 찾기|Find places|查找地点')}</h1>
 <label class="search">${icon('search')}<input type="search" maxlength="60" id="findPlace" aria-label="${tr('場所や必要なもの|장소나 필요한 것 검색|A place or what you need|地点或需要的东西')}" placeholder="${tr('場所や必要なもの|장소나 필요한 것 검색|A place or what you need|地点或需要的东西')}" value="${escapeText(searchTerm)}"></label>
 <div class="findbar"><select id="category" aria-label="${tr('分類|분류|Category')}">${Object.entries(categories).map(([k,v])=>`<option value="${k}" ${!course&&category===k?'selected':''}>${tr(v)}</option>`).join('')}</select>
 <div class="segments viewtoggle" role="group" aria-label="${tr('表示|보기|View')}">${[tr('一覧|목록|List|列表'),tr('地図|지도|Map')].map((t,i)=>`<button data-findmap="${i}" aria-pressed="${+findMap===i}">${t}</button>`).join('')}</div></div>
 ${event?'':hotel?stayFilters():`<div class="chips">${entered?`<button data-filter="course" aria-pressed="${course}">${tr('この日の日程|이날 일정|This day’s trip|当天行程')}</button>`:''}${facilityKeys().map(k=>`<button data-filter="${k}" aria-pressed="${keys.includes(k)}">${tr(tags[k])}</button>`).join('')}</div>`}
 ${category==='medical'&&!course||needs.includes('medical')?helpLinks()+clinicInfo():''}
 ${event?eventList():`${course||hotel?'':`<div class="from"><p>${from?name(from)+' · '+tr('近い順|가까운 순|Nearest first|由近到远'):tr(nearHint)}${matches.length||!found?' · '+matches.length+tr('か所|곳| places|处'):''}</p><button data-near>${tr(from?'基準を変更|기준 변경|Change|更改':'基準を選ぶ|기준 고르기|Choose|选择')}</button></div>${guideF?`<p class="aside">${tr(guideF.note)}</p>`:''}`}
 ${found?`<div class="found">${found}</div>`:''}${items.length?`<div class="split"><div class="list">${items.map((p,i)=>hotel?stayCard(p,i+1):placeRow(p,{i:i+1,from:course?null:from,area:!course&&!from,keys:[...new Set([...keys,...asked.filter(k=>Object.hasOwn(tags,k))])],why:reasons(p)})).join('')}${pager}${thumbCredits(items)}</div>
 <div class="mapside">${routeBox()}<p class="aside">${course?tr(schematic):tr('ピンはおおよその位置です。番号はリストに対応しています。|핀은 대략적인 위치이며 번호는 목록과 일치합니다.|Pins are approximate. Numbers match the list.')}</p></div></div>`:found?'':
 course||searchTerm||!keys.length?`<div class="empty">${mascot()}<p>${hotel&&stayPick.kept&&!searchTerm?tr('保存した宿はまだありません。|담은 숙소가 아직 없어요.|No saved stays yet.|还没有收藏的住处。'):tr('該当なし|검색 결과가 없어요|No results')}</p>${q?`<p>${tr('必要なものから探す|필요한 것으로 찾아보세요|Try one of these|试试按需要查找')}</p>${wordChips(query)}`:''}<div class="tools">${q&&from?`<button data-near>${icon('pin')}${tr('基準を変更|기준 변경|Change|更改')}</button>`:''}<button data-filter="all">${tr('すべて|전체 보기|Show all')}</button></div></div>`:
 `<div class="empty">${mascot()}<p>${tr('すべての設備が揃う施設は確認できません。条件を減らすか、コース全体で探しましょう。|한곳에서 모든 조건을 확인할 수 없어요. 조건을 줄이거나 코스 전체로 찾아보세요.|No single venue matches. Remove a filter or combine stops.')}</p>${entered?`<button class="primary" data-combine>${tr('この条件でコースを探す|이 조건으로 코스 찾기|Plan with these needs')}</button>`:''}</div>`}`}</section>`;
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
  L.polyline(points,{interactive:false,className:'halo',weight:6}).addTo(map);
  L.polyline(points,{interactive:false,className:'route',dashArray:'6 7',weight:4}).addTo(map);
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
    L.polyline([p.point,end],{className:'pinline',weight:1.5,interactive:false}).addTo(pins);
    L.circleMarker(p.point,{radius:3,className:'pinline',interactive:false}).addTo(pins);
   }
   L.marker(end,{title:name(p),alt:name(p),icon:L.divIcon({html:String(i+1),className:'marker',iconSize:[30,30]})})
    .bindTooltip(name(p)).addTo(pins).on('click',()=>show(p));
  });
  stationNames(map,pins,occupied)
 }
 map.on('zoomend moveend',layoutPins);layoutPins();
}
// Phone back button. History holds one entry per open layer (question, tab, sheet), so back always closes the top one
// and leaves the app only from home. Tabs share one entry: back from any tab returns home.
let settling=0,layerTimer=0,shownView=null;
const scrolls={};
if(typeof history!=='undefined'){
 history.scrollRestoration='manual'; // render() decides where a screen starts
 if(!history.state)history.replaceState({depth:0},'');
}
const depth=()=>history.state?.depth||0;
// Every entry keeps the address it was made with. The newest one (language, shared trip closed) wins after going back.
let address=location.href;
function setAddress(url,state=history.state){address=String(url);try{history.replaceState(state,'',address)}catch{}}
const layers=()=>(entered?+(view!==3):ask.step+ +(view===1))+ +!!document.querySelector('dialog[open]');
function syncLayers(){
 clearTimeout(layerTimer);
 layerTimer=setTimeout(()=>{
  if(settling)return;
  const want=layers(),have=depth();
  for(let i=have+1;i<=want;i++)history.pushState({depth:i},'');
  if(want>=have)return;
  settling=setTimeout(()=>{settling=0;history.replaceState({depth:layers()},'')},600); // the entries are gone (restored tab)
  history.go(want-have);
 },0);
}
function goBack(){
 const top=[...document.querySelectorAll('dialog[open]')].at(-1);
 if(top)return top===dialog&&stepBack()||top.close();
 if(!entered&&view===1){findGuide='';view=4;render();return window.scrollTo(0,scrolls[4]||0)}
 if(!entered)return questionAction({backQuestion:''});
 findGuide='';openToday();render();window.scrollTo(0,scrolls[3]||0);
}
window.addEventListener('popstate',()=>{
 if(!history.state&&location.hash.startsWith('#p='))return location.reload(); // a shared link opened in this tab
 if(location.href!==address)setAddress(address);
 if(settling){clearTimeout(settling);settling=0}
 else if(depth()<layers())goBack();
 syncLayers();
});
document.addEventListener('close',syncLayers,true);
// Tab order on screen: home, itinerary, find, saved.
const tabs=[[3,'home','ホーム|홈|Home|首页'],[0,'route','日程|일정|Trip|行程'],[1,'search','探す|찾기|Find|查找'],[2,'heart','保存|저장|Saved|收藏']];
function render(){
 if(entered&&jstDate()!==today&&!document.hidden)return refreshDay(); // midnight passed while the app was open
 const focus=keyOf(document.activeElement);
 const opened=new Set([...document.querySelectorAll('main details[open]>summary')].map(s=>s.textContent));
 const moved=shownView!==null&&shownView!==view;
 if(moved)scrolls[shownView]=scrollY;
 shownView=view;
 if(map){map.remove();map=null}
 document.documentElement.lang=langs[lang];paint();
 document.title='TABION · '+tripTitle();
 document.body.classList.toggle('asking',!entered)
 $('header').innerHTML=`<button class="logo" data-tab="3" ${entered?'':'disabled'}><img src="logo.png" alt="TABION"></button><button class="menubtn" data-menu aria-haspopup="dialog" aria-label="${tr('メニュー|전체 메뉴|Menu|菜单')}">${icon('menu')}</button>`;
 $('nav').innerHTML=entered?tabs.map(([v,ic,t])=>`<button data-tab="${v}" ${view===v?'aria-current="page"':''}>${icon(ic)}<span>${tr(t)}</span></button>`).join(''):'';
 $('nav').setAttribute('aria-label',tr('メイン|주요 화면|Main|主导航'));
 $('main').dataset.view=view;
 if(moved){$('main').classList.remove('enter');void $('main').offsetWidth;$('main').classList.add('enter')}
 $('main').innerHTML='<button id="net" class="net" hidden></button>'+(entered||view===1?[tripView,explore,plannerView,homeView][view]():questions());
 for(const s of document.querySelectorAll('main summary'))if(opened.has(s.textContent))s.parentElement.open=true;
 if(view===1&&(wide()||findMap)||entered&&view===0&&wide())drawMap();
 $('footer').innerHTML=`<p>${storage?tr('日程とメモはこのブラウザにのみ保存されます。|일정과 메모는 이 브라우저에만 저장돼요|Trips and notes are saved only in this browser.'):tr('保存不可|저장 불가|Storage unavailable')}</p><p id="network"></p>`;
 network();
 // The strip starts at the trip's first day; it moves only when the shown day would be out of sight.
 const day=$('.daystrip [aria-pressed=true]'),strip=day?.parentElement,x=day&&day.offsetLeft-strip.offsetLeft;
 if(day&&x+day.offsetWidth>strip.clientWidth)strip.scrollLeft=x-(strip.clientWidth-day.offsetWidth)/2;
 if(focus&&document.activeElement===document.body)(document.querySelector('nav '+focus)||document.querySelector('main '+focus))?.focus({preventScroll:true});
 syncLayers();
}
// Keep times, dates, phone numbers, Japanese address block numbers and distances together on one line.
const keepRe=/(?:最終入場|최종 입장|Last entry|最晚入场)\s+\d{1,2}:\d{2}|\d{1,2}:\d{2}\s*[–\-→]\s*\d{1,2}:\d{2}(?:（翌日）| \(다음 날\)| \(\+1 day\)|（次日）)?|\d{1,2}:\d{2}(?:（翌日）| \(다음 날\)| \(\+1 day\)|（次日）)|\d{4}-\d{2}-\d{2}|\d{1,2}월\s+\d{1,2}일(?:\s*\([^)]+\))?|\d{1,2}月\d{1,2}日(?:（[^）]+）)?|(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+\d{1,2}\s+[A-Z][a-z]{2}|\d{1,2}\/\d{1,2}[–\-~]\d{1,2}\/\d{1,2}|(?:\d{2,4}-\d{2,4}-\d{3,4}|#\d{4})|\d+丁目\d+(?:-\d+)*|\d+-\d+(?:-\d+)?|(?:約|약\s*|≈\s*)?\d+(?:\.\d+)?\s*(?:km|m)(?![a-zA-Z])/g
function keepTogether(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[]
 while(walk.nextNode()){
  const n=walk.currentNode,p=n.parentElement
  if(!p||p.closest('.nw,.oneline,.daystrip,.calGrid,script,style,select,option,textarea,svg,.credit,figcaption,a[href^="tel:"]'))continue
  keepRe.lastIndex=0
  if(keepRe.test(n.data))list.push(n)
 }
 for(const n of list){
  const box=document.createElement('bdi'),s=n.data;let i=0
  keepRe.lastIndex=0
  for(const m of s.matchAll(keepRe)){
   if(m.index>i)box.append(s.slice(i,m.index))
   const span=document.createElement('span');span.className='nw';span.textContent=m[0];box.append(span)
   i=m.index+m[0].length
  }
  if(i<s.length)box.append(s.slice(i))
  n.replaceWith(box)
 }
}
// Mark legal word boundaries in Japanese so narrow boxes never split a word in half.
function phraseBreaks(root){
 const words=new Intl.Segmenter('ja',{granularity:'word'}),walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[]
 while(walk.nextNode()){const n=walk.currentNode;if(/[\p{sc=Han}\p{sc=Hiragana}\p{sc=Katakana}]{2}/u.test(n.data)&&!n.parentElement.closest('[data-pb],.nw,.oneline,script,style,select,textarea,svg'))list.push(n)}
 for(const n of list){
  const box=document.createElement('bdi');box.dataset.pb='' // one box, so a flex button still sees a single item
  let run=''
  for(const {segment,isWordLike} of words.segment(n.data)){
   if(isWordLike&&(segment.length>2||!/^[ぁ-ゖー]+$/.test(segment))&&run.trim()&&!/[\d（「『(]$/.test(run)){box.append(run,document.createElement('wbr'));run=''}
   run+=segment
  }
  box.append(run);n.replaceWith(box)
 }
}
if(typeof MutationObserver!=='undefined'){
 const watch=new MutationObserver(()=>{
  keepTogether(document.body)
  if(!lang&&Intl.Segmenter)phraseBreaks(document.body)
  watch.takeRecords()
 })
 watch.observe(document.body,{childList:true,subtree:true})
}
const dialog=$('dialog');
dialog.addEventListener('close',()=>{if(kidVoice){window.speechSynthesis?.cancel();kidVoice=''}});
let draft=null,drag=null;
// Dialog content is rebuilt on every change. Keep keyboard focus on the same control (else the heading),
// re-announce the dialog's own status line, and hand focus back to the opening button on close.
let dialogFocus='',opener='';
const keyOf=el=>{const n=el?.getAttributeNames?.().find(a=>a.startsWith('data-'));return n?`[${n}="${CSS.escape(el.getAttribute(n))}"]`:el?.id?'#'+el.id:''};
// Sheets opened from another sheet keep a way back: "need it now" -> a place -> back to the same list.
let screen=null,here=null,trail=[],stepping=false,sheetScroll=0;
document.addEventListener('click',()=>sheetScroll=dialog.scrollTop,true);
function stepBack(){
 const last=trail.pop();
 if(!last)return false;
 stepping=true;try{last.fn()}finally{stepping=false}
 dialog.scrollTop=last.scroll;return true;
}
// Returns true when the same sheet was drawn again, so its scroll position stays.
function openDialog(){
 const h=dialog.querySelector('h2'),next=screen||{key:h?.textContent,fn:null},same=dialog.open&&here?.key===next.key;
 screen=null;
 if(!dialog.open)trail=[];
 else if(!same&&!stepping){
  const at=trail.findIndex(t=>t.key===next.key);
  if(at>=0)trail.length=at;else if(here?.fn)trail.push({...here,scroll:sheetScroll});
 }
 here=next;
 if(trail.length)dialog.querySelector('.top')?.insertAdjacentHTML('afterbegin',`<button data-sheetback aria-label="${tr('戻る|이전|Back')}">${icon('back')}</button>`);
 h?.setAttribute('id','dialogTitle');h?.setAttribute('tabindex','-1');
 dialog.setAttribute('aria-labelledby','dialogTitle');
 if(!dialog.open){opener=keyOf(document.activeElement);dialog.showModal()}
 else if(!document.activeElement||document.activeElement===document.body||!dialog.contains(document.activeElement)){
  const el=dialogFocus&&dialog.querySelector(dialogFocus);
  (el&&!el.disabled?el:h)?.focus({preventScroll:true});
 }
 const live=dialog.querySelector('[role=status]'),text=live?.textContent;
 if(text){live.textContent='';setTimeout(()=>live.textContent=text,80)}
 syncLayers();
 if(same)dialog.scrollTop=sheetScroll;
 return same;
}
dialog.addEventListener('cancel',e=>{if(e.target===dialog&&trail.length){e.preventDefault();stepBack()}});
dialog.addEventListener('focusin',e=>dialogFocus=keyOf(e.target));
dialog.addEventListener('close',()=>setTimeout(()=>{
 const a=document.activeElement;
 if(a&&a!==document.body&&a.isConnected)return;
 const el=opener&&document.querySelector(opener),t=$('main h1');
 if(el)el.focus({preventScroll:true});else if(t){t.tabIndex=-1;t.focus({preventScroll:true})}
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
 dialog.innerHTML=`<div class="top"><h2>${tr(routeTitle)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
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
dialog.addEventListener('close',e=>{if(picker){picker.remove();picker=null}finishDrag(e);draft=null;sos=null;dayPanel=null;dialog.classList.remove('editor');if(incoming&&here?.key==='shared'){incoming=null;clearHash()}});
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
 screen={key:'place:'+p.id,fn:()=>show(p)}
 if(p.type==='hotel')return showHotel(p)
 const medical=p.type==='medical',from=nearPoint(),visit=p===from||entered&&plan.date!==today&&!sos?null:withPlan({...plan,date:today},()=>visitNow(p,from?legInfo(from,p).min:0));
 // Closed for today: say so first, with the next opening, and put a place that can be used now ahead of the way there.
 const over=visit?.state==='closed'&&visit.status!=='early',need=sos?.need||careKeys().find(k=>level(p,k)>0)||careKeys()[0];
 const href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.names[0]+' 福岡');
 familyDialog(name(p),`${lang?`<p lang="ja">${p.names[0]}</p>`:''}${photo(p)}${activity(p)}${familyNote(p)}
 ${over?`<p class="warn"><b>${tr('いま行っても閉まっています。|지금 가면 닫혀 있어요.|It is closed if you go now.|现在去的话已关闭。')}</b> ${opensAt(p,visit)}</p>`:''}${hoursPanel(p)}${closed(p)?`<p class="warn">${tr(closedText)}</p>`:''}
 <div class="tools">${medical||!entered?'':`<button data-save="${p.id}" aria-pressed="${saved.has(p.id)}">${icon('heart')}${heartTitle(p.id)}</button>`}
 ${entered?`<button data-tips="${p.id}">${icon('edit')}${tr('旅のメモ|내 여행 메모|My travel notes')}</button>`:''}${showButton(p.id)}</div>
 <h3>${tr('設備|편의시설|Facilities|设施')}</h3>${facts(p)}${medical?'':nearbyPanel(p)}
 ${p.closures.note?`<p>${tr('休館の例外|휴관 예외|Closure exceptions')} · ${tr(p.closures.note)}</p>`:''}
 ${plan.kids&&p.tags.includes('s')?`<p class="warn">${tr('年齢・体重の制限や貸出状況は施設にご確認ください。|대여 가능 연령·체중과 남은 수량은 시설에 확인하세요.|Check age, weight and availability directly with the venue.')}</p>`:''}${p.info&&forParty(tr(p.info),p)?`<p>${forParty(tr(p.info),p)}</p>`:''}${photoNote[p.id]?'<p>'+tr(photoNote[p.id])+'</p>':''}
 ${medical?clinicInfo():''}${foodPanel(p)}${evidencePanel(p)}
 <div class="tools">${p.urls.map((url,i)=>`<a class="button" target="_blank" rel="noopener" href="${url}">${tr('参考情報|참고 자료|Source')} ${i+1}${icon('external')}</a>`).join('')}</div>
 ${medical||!entered?'':`<details class="more"><summary>${tr('日程の作り方・お願いカード|일정 짜기와 요청 카드|Plan from here and staff cards|规划行程与沟通卡')}</summary><div class="tools"><button data-located="${p.id}">${tr('現在地に設定|현재 위치로 설정|Set as my location')}</button>
 <button data-build="${p.id}">${custom()?tr('コースに追加・編集|내 일정에 추가·편집|Add to my route'):tr('ここからコースを作る|여기서 새 일정 시작|Start a route here')}</button>
 <button data-focus="${p.id}">${plan.focus===p.id?tr('指定を解除|지정 해제|Unpin'):tr('ここを中心にプランを作る|이곳을 중심으로 일정 짜기|Plan around this place')}</button>
 ${(plan.kids?[11,1,14]:[16,18]).map(i=>`<button data-desk="${i}">${tr(deskCards[i][0])}</button>`).join('')}</div></details>`}${reportButton(p)}
 <div class="sheetFoot">${entered&&!medical&&!custom()&&!recommend().stops.includes(p)?`<button data-append="${p.id}">${icon('plus')}${tr('日程に追加|일정에 추가|Add to this day|加入当天行程')}</button>`:''}${over&&!medical?`<a class="button" target="_blank" rel="noopener" href="${href}">${icon('route')}${tr('経路検索|길찾기|Directions')}</a><button class="primary" data-sos="${need}">${tr('いま使える所|지금 갈 곳 찾기|Open now nearby|找现在可用的')}</button>`:`<a class="primary" target="_blank" rel="noopener" href="${href}">${icon('route')}${tr('経路検索|길찾기|Directions')}</a>`}</div>`)
 current=p
}
// "Need it now": from where the family is, the nearest listed places with that facility,
// using the offline distance table. Confirmed places come first, then conditional ones; unverified places are not offered.
let sos=null;
// Where to search from: a place, stay, station or map point the family picked. It never becomes the trip's start and is never
// shared. Session storage keeps it while this tab lives, because a phone may drop the page while a map app is open.
let near='';try{near=sessionStorage.getItem('tabion.near')||''}catch{}
const spotAt=()=>{const pin=privatePoint(near);return pin?{...pin,names:['地図で選んだ場所','지도에서 고른 위치','Spot on the map','地图上选择的位置']}:Object.hasOwn(db,near)?db[near]:lodgings.find(h=>h.id===near)||null};
// null when nothing is known. Nothing is called "nearest" then.
const nearPoint=()=>spotAt()||db[dayProgress().here]||pendingHotel||realBase()||!entered&&requestedHotel||null;
const tripStops=()=>entered?recommend().stops:[]; // a suggested day nobody asked for says nothing about where the family is
function nearStop(stops){
 const p=spotAt();
 if(p)return {p,i:-1,how:'chosen'};
 const cur=whereNow(stops,schedule(stops)),base=nearPoint();
 return cur.p?cur:{p:base,i:-1,how:base?'base':'none'};
}
function keepNear(id){near=id;try{id?sessionStorage.setItem('tabion.near',id):sessionStorage.removeItem('tabion.near')}catch{}}
function setNear(id){
 if(entered&&Object.hasOwn(db,id)){keepNear('');setHere(id)}else keepNear(id);
 if(trail.at(-1)?.key==='sos')stepBack();
 else if(sos){sos.message='';sosView()}
 else{if(dialog.open)dialog.close();render()}
 if(nearPoint())statusMessage(tr('基準の場所：|기준 위치 · |Searching from · |基准位置：')+name(nearPoint()));
}
const nearHint='基準の場所を選ぶと、近い順に並びます。|기준 위치를 고르면 가까운 순으로 보여 줘요.|Choose where you are to sort by distance.|选择基准位置后，会由近到远排列。';
const nearField=(stops,cur)=>`${hereSelect(stops,cur,true)}<div class="sosLinks"><button data-pickbase="near">${icon('pin')}${tr('地図で選ぶ|지도에서 찍기|Pick on map|在地图上选择')}</button><button data-gps="near">${icon('locate')}${tr('現在地を使う|내 위치 쓰기|Use my location|使用当前位置')}</button></div><p id="candidates" aria-live="polite"></p>`;
function nearPanel(){
 const stops=tripStops();
 screen={key:'near',fn:nearPanel};
 familyDialog(tr('基準の場所|기준 위치|Search from|基准位置'),nearField(stops,nearStop(stops)));
}
// Shops confirmed on an official store page, kept apart from the map candidates nobody has checked.
// "Sells baby goods" is all the page says: never stock or sizes.
function shopRows(here,list,openFirst){
 const all=evidence.shops;if(!all)return '';
 const day=new Date(today+'T00:00:00Z').getUTCDay(),now=nowJST(),md=today.slice(5);
 const newYear=md>='12-31'||md<='01-03';
 const pin=s=>({...s,type:'pin',address:''}),hoursOf=s=>day===0||day===6||jpDays.has(today)?s.weekend:s.weekday;
 const isOpen=s=>{const [a,b]=hoursOf(s).split('-').map(mins);return !s.closed.includes(today)&&now>=a&&now<b};
 const nearest=(list,n)=>here?list.sort((a,b)=>distance(here,a)-distance(here,b)).slice(0,n):list.sort(byArea);
 const card=`<button data-desk="10">${icon('info')}<span>${tr(deskCards[10][0])} · <span lang="ja">日本語</span></span></button>`;
 const state=s=>{
  const hours=hoursOf(s);
  return tr('今日|오늘|Today|今天')+' · '+(s.closed.includes(today)?tr('休業|휴업|Closed|停业'):hours+' · '+
   (newYear?tr('年末年始の営業時間は要確認|연말연시 영업시간 재확인|Check New Year hours|年末年初营业时间请确认'):
    isOpen(s)?tr('営業中|영업 중|Open now|营业中'):tr('営業時間外|영업 시간 아님|Closed now|非营业时间')));
 };
 const row=s=>`<div class="sosRow"><p><b>${name(s)}</b> · ${here?tr('直線 |직선 |Direct ')+km(distance(here,s)*1000):areaName(areaOf(s))}</p>
  <small>${s.weekday?state(s):tr('おむつ販売は未確認|기저귀 판매 미확인|Diaper sales not confirmed|尿布销售未确认')}</small>
  ${s.weekday?`<small>${tr('ベビー用品の取扱い（公式の店舗案内）|베이비용품 취급 (공식 매장 안내)|Sells baby goods (official store page)|销售婴儿用品（官方门店信息）')} · ${tr('確認 |확인 |Checked ')}${s.at}</small>`:''}
  <div class="sosLinks"><a target="_blank" rel="noopener" href="${directions(here,s)}">${icon('route')}${tr('経路|길찾기|Directions')} ↗</a>${s.weekday?`<a target="_blank" rel="noopener" href="${s.source}">${tr('店舗案内|매장 안내|Store page|门店信息')} ↗</a>${card}`:''}</div></div>`;
 const other=here&&!list?nearest(all.other.map(([lat,lon,id,names])=>pin({id,names,point:[lat,lon]})),3):[];
 return `<h3>${tr('公式の店舗案内で確認した店|공식 매장 안내로 확인한 곳|Confirmed on the store page|已通过官方门店信息确认')}</h3>${(openFirst?nearest(all.checked.map(pin),99).sort((a,b)=>isOpen(b)-isOpen(a)).slice(0,here?3:99):nearest((list||all.checked).map(pin),list?99:3)).map(row).join('')}
 <small>${tr('在庫とサイズは確認していません。お店で聞いてください。|재고와 사이즈는 확인하지 않았어요. 매장에 물어보세요.|Stock and sizes are not checked. Ask the store.|未确认库存和尺码，请向门店询问。')}</small>
 ${other.length?`<h3>${tr('地図にある店（販売は未確認）|지도에 있는 가게 (판매 미확인)|From map data (sales not confirmed)|地图上的店铺（未确认是否销售）')}</h3>${other.map(row).join('')}<small><a target="_blank" rel="noopener" href="${all.source}">© OpenStreetMap ↗</a> · ${all.at}</small>`:''}`;
}
// Playgrounds, seats and toilets from map data. Without a point to search from: the closest one to a known place in each area.
const spotKinds={
 play:[playgrounds,1.5,'近くの公園の遊び場|가까운 공원 놀이터|Nearby playgrounds|附近的公园游乐场'],
 r:[seats,.5,seatLabel],
 toilet:[toilets,1,'トイレ|공중화장실|Public toilets|公共卫生间']
};
function spotRows(key,here){
 const [all,radius,title]=spotKinds[key],close=(from,n)=>all.filter(q=>distance(from,q)<=radius).sort((a,b)=>distance(from,a)-distance(from,b)).slice(0,n).map(q=>({from,q}));
 const list=here?close(here,3):anchors.flatMap(id=>close(db[id],1));
 if(!list.length)return '';
 const far=({from,q})=>here?tr('徒歩|도보|Walk')+' '+tr(about)+legInfo(from,q).min+tr(perMin)+' · '+km(legInfo(from,q).m)+tr('（直線推定）| (직선 추정)| (straight-line est.)'):name(from)+' · '+tr('直線 |직선 |Direct ')+km(distance(from,q)*1000);
 return `<h3>${tr(title)}</h3>${list.map(x=>`<div class="sosRow"><p><b>${key==='play'?spotName(x.q):tr(title)}</b> · ${far(x)}</p><div class="sosLinks"><a target="_blank" rel="noopener" href="${directions(here,x.q)}">${icon('route')}${tr('経路|길찾기|Directions')} ↗</a></div></div>`).join('')}<small>${mapNote()} · © OpenStreetMap</small>`;
}
// Listed places that answer a need. The search box and "need it now" read the same facts.
const feedNote=p=>[p.extra?.heat,p.extra?.meal,p.facilities?.f].find(f=>['yes','cond'].includes(f?.s)&&/離乳食|電子レンジ|持ち込み飲食/.test(f.note||''))?.note||level(p,'f')>0&&p.facilities.f.note||'';
const needPlaces={
 n:p=>level(p,'n')>0,d:p=>level(p,'d')>0,r:p=>level(p,'r')>0,f:p=>level(p,'f')>0,s:p=>level(p,'s')>0,
 water:p=>['yes','cond'].includes(p.extra?.water?.s),
 babyfood:p=>!!feedNote(p),
 play:p=>p.id==='aikuru'||p.id.endsWith('play'),
 medical:p=>p.type==='medical'
};
const sosNeeds={
 n:['bottle','授乳|수유|Nursing','n'],
 d:['care','おむつ替え|기저귀 교환|Nappy change','d'],
 r:['bench','休憩|휴식|Rest','r'],
 toilet:['pin','トイレ|화장실|Toilet|卫生间'],
 water:['bottle','ミルク用のお湯|분유용 온수|Hot water for formula|冲奶用热水','water'],
 play:['play','遊び場|놀이터|Playground|游乐场'],
 f:['food','持参の食事|지참 식사|Packed meal','f'],
 rain:['rain','雨をしのぐ|비 피하기|Get out of the rain'],
 shop:['care','おむつ・ミルクを買う|기저귀·분유 사기|Buy diapers or formula|购买尿布或奶粉'],
 home:['home','宿・出発地へ戻る|숙소·출발지로 돌아가기|Back to start point'],
 finish:['check','ここで今日を終える|여기서 일정 마치기|End today here']
};
const nowJST=(at=new Date())=>mins(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(at));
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
  // The stop after the last one marked done. A stop skipped on the way is not gone back to.
  const last=ids.findLastIndex(id=>done.has(id)),i=last+1<ids.length?last+1:-1;
  return i<0?{p:stops[last],i:last,how:'progress',finished:true}:{p:stops[i],i,how:'progress'};
 }
 if(plan.date===today){
  const now=nowJST(),i=day.rows.findIndex(r=>now<r.leave);
  return i<0?{p:stops.at(-1),i:stops.length-1,how:'time'}:{p:stops[i],i,how:'time'};
 }
 return {p:stops[0],i:0,how:'first'};
}
// Where the family is now, the same for every screen. A stop guessed from the clock is still ahead before its arrival
// time, and while a day planned from now has no real start: an assumed stay is not a place anyone is at.
function whereNow(stops,day){
 const cur=currentStop(stops,day)
 if(cur.how!=='time')return cur
 const now=nowJST(),ahead=now<day.rows[cur.i].arrive||!cur.i&&!!plan.from&&!realBase()
 const i=now>=day.rows.at(-1).leave?-1:ahead?cur.i-1:cur.i
 return {...cur,p:stops[i]||null,i}
}
const howText={
 base:'宿・出発地が基準です。変更できます。|숙소·출발지를 기준으로 했어요. 바꿀 수 있어요.|Searching from your stay or start. You can change it.|以住处或出发地为基准，可以更改。',
 none:nearHint,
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
function hereSelect(stops,cur,stays=false){
 const opt=(p,label=name(p))=>`<option value="${p.id}" ${cur.p?.id===p.id?'selected':''}>${label}</option>`;
 const group=(label,list)=>list.length?`<optgroup label="${tr(label)}">${list.join('')}</optgroup>`:'';
 const rest=Object.values(db).filter(p=>!stops.includes(p)).sort((a,b)=>name(a).localeCompare(name(b),langs[lang])),moves=p=>p.type==='transport';
 return `<label class="field">${tr('いまいる場所|지금 있는 곳|You are at')}<select data-here>
 ${cur.p?'':`<option value="" selected disabled>${tr('選んでください|골라 주세요|Choose a place|请选择')}</option>`}${cur.p?.type==='pin'?opt(cur.p):''}
 ${group('今日のコース|오늘 일정|Today’s route',stops.map((p,j)=>opt(p,`${j+1}. ${name(p)}`)))}
 ${stays?group('宿|숙소|Stays',lodgings.map(h=>opt(h))):''}
 ${group('駅・空港・港|역·공항·항구|Stations, airport and port|车站、机场和港口',rest.filter(moves).map(p=>opt(p)))}
 ${group('その他の登録スポット|그 밖의 등록 장소|Other listed places',rest.filter(p=>!moves(p)).map(p=>opt(p)))}</select></label>
 <small class="how">${tr(howText[cur.how])}</small>`;
}
// Where the family can check the hours themselves.
const hoursLink=p=>{const url=[dayInfo(p,plan.date).source?.source,p.urls?.[0]].find(u=>u?.startsWith('https:'));return url?`<a target="_blank" rel="noopener" href="${url}">${tr('時間を確認|운영 시간 확인|Check hours|确认时间')} ↗</a>`:''};
function sosView(){
 if(!entered&&plan.date!==today)return withPlan({...plan,date:today},sosView);
 const kept={...sos,message:''};screen={key:'sos',fn:()=>{sos=kept;sosView()}};
 const stops=tripStops(),cur=nearStop(stops),here=cur.p,base=realBase(),need=sosNeeds[sos.need],k=need?.[2],tag=Object.hasOwn(tags,k||'');
 const go=p=>here?legInfo(here,p):{min:0,m:0},fits=p=>!ageBlocked(p)&&!strollerBlocked(p)&&(!plan.rain||rainReady(p)),at=p=>visitNow(p,go(p).min,k==='s'?'loan':'visit'),open=p=>fits(p)&&at(p).state!=='closed';
 const near=list=>here?list.sort((a,b)=>go(a).m-go(b).m):list.sort(byArea);
 // Open places and places whose hours nobody has confirmed come by distance, each marked, so the family can check and go.
 // Closed ones are folded below with their next opening, and unfolded when there is nothing else.
 const g=sos.guide&&guideNeeds[sos.guide];
 const listed=(g?Object.values(db).filter(g.test):k?Object.values(db).filter(needPlaces[k]):sos.need==='play'&&!here&&!plan.rain?Object.values(db).filter(needPlaces.play):[]).filter(fits),found=near(listed.filter(open)),shut=near(listed.filter(p=>!open(p)));
 const nearest=()=>{const top=tag?closest(found,k,5):found.slice(0,5),sure=top.some(p=>at(p).state==='open')?null:found.find(p=>at(p).state==='open');return near(sure?[...top,sure]:top)};
 const groups=k||g||found.length?here?[['近い順|가까운 순|Nearest first|由近到远',nearest()]]:[1,2,3,4,5,9].map(n=>[areas[n]||'その他の地域|그 밖의 지역|Elsewhere|其他地区',found.filter(p=>areaOf(p)===n)]):
  sos.need==='rain'?[['屋内スポット|실내 장소|Indoor places',near(Object.values(db).filter(p=>rainReady(p)&&open(p)&&p.type!=='medical'&&(!plan.mustR||level(p,'r')===2)&&(!plan.mustN||level(p,'n')===2))).slice(0,here?3:12)]]:[];
 // Playgrounds, seats and toilets come from map data, listed apart from the checked places.
 const mapped=Object.hasOwn(spotKinds,sos.need)&&!(sos.need==='play'&&plan.rain)?spotRows(sos.need,here):'';
 const row=p=>`<div class="sosRow"><button data-place="${p.id}"><b>${name(p)}</b><span>${!here?tr(categories[categoryOf(p)]||categories.food):p===here?tr('いまいる場所|지금 있는 곳|You are here'):
  `${go(p).walking?tr('徒歩|도보|Walk'):tr('交通機関|대중교통|Transit')} ${tr(about)}${go(p).min}${tr(perMin)} · ${km(go(p).m)}${go(p).line?tr('（直線推定）| (직선 추정)| (straight-line est.)'):''}`}</span></button>
  <small>${openBadge(at(p).state)} ${at(p).status==='unknown'?'':at(p).state==='closed'&&opensAt(p,at(p))||hoursLabel(p,at(p).date)}</small>
  ${tag?facilityUse(p,k):k==='water'?`<small>${tr(p.extra.water.note)}${p.extra.water.s==='cond'?' · '+tr(condition):''}</small>`:''}
  <span class="badges">${badges(p)}</span>
  <div class="sosLinks">${p===here||at(p).state==='closed'?'':`<a target="_blank" rel="noopener" href="${directions(here,p)}">${icon('route')}${tr('経路|길찾기|Directions')} ↗</a>`}
  ${at(p).state==='open'?'':hoursLink(p)}${stops.includes(p)||!entered||at(p).state==='closed'?'':`<button data-insert="${p.id}">${icon('plus')}${tr('次の行き先にする|다음 방문지로 넣기|Visit next')}</button>`}</div></div>`;
 const baseKind=lodgings.some(h=>h.id===plan.base)?tr('宿|숙소|Stay'):tr('出発・帰着地点|출발·귀가 지점|Start point');
 const home=base?(base===here?`<p>${tr('いまいる場所が出発・帰着地点です。|지금 있는 곳이 출발·귀가 지점이에요.|You are at your start point.')}</p>`:
  `<a class="primary" target="_blank" rel="noopener" href="${directions(here,base)}">${icon('home')}${baseKind} · ${name(base)} · ${tr(about)}${go(base).min}${tr(perMin)} ↗</a><small>${tr(estimate)}</small>`):
  `<p class="warn">${tr('出発地を設定してください|여행 조건에서 출발지를 선택하세요|Set a start point in Trip settings')}</p>`;
 const rest=cur.i<0?[]:stops.slice(cur.i+1);
 const finish=cur.i<0?`<p class="warn">${tr('いまいる場所がコースにありません。コース内の場所を選んでください。|지금 있는 곳이 일정에 없어요. 일정 안의 장소를 골라 주세요.|You’re not at a stop on this route. Choose one from the route.')}</p>`:
  `<p>${rest.length?tr('この後の予定を外します：|이후 일정을 뺄게요 · |These stops will be removed: ')+rest.map(name).join('・'):tr('これが最後の訪問先です。|이곳이 마지막 방문지예요.|This is already the last stop.')}</p>
  ${rest.length?`<button class="primary" data-finish>${tr('ここで今日のコースを終える|여기서 오늘 일정 마치기|End today’s route here')}</button>`:''}`;
 dialog.innerHTML=`<div class="top"><h2>${tr(sosTitle)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${entered&&plan.date!==today?`<p class="warn">${md(plan.date)} · ${tr('今日の日程ではありません。|오늘 일정이 아니에요.|This isn’t today’s trip.')}</p>`:''}
 ${nearField(stops,cur)}
 ${helpLinks()}<div class="sosLinks trio"><button data-directory="medical">${icon('sos')}${tr(categories.medical)}</button><button data-desk>${icon('care')}${tr('お願いカード|직원 요청 카드|Ask staff|求助卡')}</button><button data-directory="all">${icon('search')}${tr('言葉で探す|검색하기|Search|搜索')}</button></div>
 <div class="sosChoices">${Object.entries(sosNeeds).filter(([k])=>(plan.kids||!kidNeeds.includes(k))&&(k!=='finish'||stops.length)&&(k!=='home'||entered||base)).map(([key,[ic,s]])=>`<button data-need="${key}" aria-pressed="${sos.need===key}">${icon(ic)}${tr(s)}</button>`).join('')}</div>
 ${sos.need?`<section class="sosResult" tabindex="-1" aria-label="${tr(need[1])}">`:''}<div role="status">${sos.message}</div>${g?`<p class="aside">${tr(g.note)}</p>`:''}
 ${sos.need==='home'?home:sos.need==='finish'?finish:sos.need==='shop'?shopRows(here,null,true):(shut.length&&!found.length?`<p class="warn">${tr('いま開いている場所は見つかりません。営業時間を確認してください。|지금 여는 곳을 찾지 못했어요. 이용시간을 확인해 주세요.|Nothing seems open now. Check the hours.|没有找到正在开放的地点，请确认开放时间。')}</p>${homeLink(here,base,'button')}`:'')+groups.map(([title,list])=>list.length?`<h3>${tr(title)}</h3>${list.map(row).join('')}`:'').join('')+mapped+(shut.length?`<details class="more" ${found.length?'':'open'}><summary>${tr('いま閉まっている所|지금은 닫힌 곳|Closed now|现在未开放')} · ${shut.length}</summary><div>${(here?shut.slice(0,5):shut).map(row).join('')}</div></details>`:'')||(sos.need?`<p class="warn">${tr('条件に合う登録スポットが確認できません。|조건에 맞는 등록 장소를 확인하지 못했어요.|No listed place confirmed for this.')}</p>`:'')}
 ${sos.need?'</section>':''}
 ${k?`<small>${tr('設備が未確認の場所は表示しません。現地の案内もご確認ください。|시설이 미확인인 곳은 보여 주지 않아요. 현장 안내도 확인하세요.|Places with unverified facilities are not shown. Check signs on site.')}</small>`:''}
 <small>${tr('登録スポットと事前計算の距離で探すのでオフラインでも使えます。営業状況は現地でご確認ください。|인터넷 없이도 주변 장소를 찾을 수 있어요. 운영 여부는 현장에서 확인하세요.|Uses listed places and pre-computed distances, so it works offline. Check opening on site.')}</small>`;
 openDialog();
}
function sosAction(d){
 const stops=tripStops(),ids=stops.map(p=>p.id),cur=nearStop(stops);
 // Off the route or not there yet: what lies behind is what the day has passed or marked.
 const done=new Set(dayProgress().done),i=cur.i>=0?cur.i:stops.length?tripNow().last:-1;
 const route=(manual,extra,label)=>{revise({manual,assist:false,omit:[],focus:'',area:0,...extra},{label});render()};
 sos.message='';
 if('need'in d){
  sos.need=d.need;sos.guide='';
  if(entered&&d.need==='rain'&&!plan.rain){
   // Not today's trip: nobody is anywhere yet.
   const reached=cur.how==='first'?-1:i,kept=ids.filter((id,j)=>j<=reached||done.has(id)||rainReady(db[id]));
   route(kept,{rain:true},tr('雨の日に切り替え|비 오는 날로 전환|Switched to rain'));
   const n=ids.length-kept.length;
   sos.message=tr(n?`雨の日に切り替え、屋内と確認できない${n}か所を外しました。|비 오는 날로 바꾸고 실내가 확인 안 된 ${n}곳을 뺐어요.|Switched to rain and dropped ${n} stop(s) not confirmed indoors.|已按雨天调整，去掉了${n}个未确认室内的地点。`:'雨の日に切り替えました。外す場所がないので行き先はそのままです。|비 오는 날로 바꿨어요. 뺄 곳이 없어 방문지는 그대로예요.|Switched to rain. Nothing to drop, so your stops stay.|已按雨天调整。没有需要去掉的地点，行程地点不变。')
    +(recommend().stops.some(p=>!ids.includes(p.id))?' '+tr('代わりに屋内の場所を入れました。|대신 실내 장소를 넣었어요.|Indoor places were added instead.|已改为加入室内地点。'):'');
  }
 }
 if(d.insert){
  if(ids.length>=maxManual)sos.message=tr('上限は8か所です。|최대 8곳까지 지정할 수 있어요.|Select up to eight places.');
  else{ids.splice(i+1,0,d.insert);route(ids,{},tr('次の行き先に追加|다음 방문지로 추가|Added next'));sos.message=tr('次の行き先にしました。|다음 방문지로 넣었어요.|Added as your next stop.')}
 }
 if('finish'in d&&cur.i>=0){route(ids.slice(0,cur.i+1),{},tr('ここで終了|여기서 일정 마침|Ended here'));dialog.close();render();return}
 sosView();
 if('need'in d)showAnswer();
}
function showAnswer(){
 const answer=dialog.querySelector?.('.sosResult') // the headless check has a stub dialog
 if(answer){answer.scrollIntoView({block:'start'});answer.focus({preventScroll:true})}
}
// Home: the open day is today's, else the next saved one, which is shown as a preview.
function openToday(){
 const next=days[today]?today:Object.keys(days).filter(d=>d>today).sort()[0]||today;
 if(plan.date!==next){persist();plan=days[next]?restore(days[next]):leaveNow({...familyOf(plan),date:today})}
 view=3;
}
// Where the family is and where it goes next. Before the arrival time of a stop guessed from the clock, that stop is still ahead.
function tripNow(){
 const {stops}=recommend(),day=schedule(stops),done=new Set(dayProgress().done),cur=whereNow(stops,day),{p:at,i}=cur;
 const now=nowJST(),late=!!stops.length&&plan.date===today&&now>=day.rows.at(-1).leave;
 // Only what lies ahead: after the stop they are at, after the last visit, and from a place off the route nothing already over.
 const last=Math.max(i,stops.findLastIndex(p=>done.has(p.id)),i<0&&plan.date===today?day.rows.findLastIndex(r=>r.leave<=now):-1);
 const n=stops.findIndex((p,j)=>j>last&&!done.has(p.id));
 return {stops,day,done,cur,at,i,n,last,late,next:stops[n]};
}
// When to leave for the next stop: its arrival minus the way there from where the family is, or from the stay after a nap there.
// Too late for that: when they would arrive leaving now, and what would stop the visit.
function departure({day,cur,at,n,next}){
 const base=baseOf(),row=day.rows[n],rest=day.rest,from=cur.how!=='chosen'&&base&&rest&&!rest.closing&&rest.after===n?base:at||base;
 if(!from||from===next)return {row,from:null,leg:null};
 const leg=legInfo(from,next),leave=row.arrive-leg.min,now=nowJST();
 if(plan.date!==today||now<=leave)return {row,from,leg,leave};
 const arrive=now+leg.min,date=addDays(plan.date,Math.floor(arrive/1440)),x=resolveAvailability(next,date,arrive,arrive+row.leave-row.arrive);
 return {row,from,leg,arrive,stop:x.blocked?tr(reasons[x.status])+(x.windows.length&&!['partial','closed'].includes(x.status)?' · '+hoursLabel(next,date):''):''};
}
const homeLink=(at,base,cls='primary')=>base&&base!==at?`<a class="${cls}" href="${directions(at,base)}" target="_blank" rel="noopener">${icon('home')}${name(base)}</a>`:'';
// What still helps today when there is nothing left to visit. Tomorrow is planned only when it is tapped,
// and is the main button (main) when today has nothing else to do.
function restOfToday(again,main){
 const next=addDays(today,1)
 const tomorrow=leaving()?'':`<button ${main?'class="primary" ':''}data-day="${next}">${tr(days[next]?'明日の日程を見る|내일 일정 보기|See tomorrow|查看明天行程':'明日の日程を作る|내일 일정 만들기|Plan tomorrow|安排明天行程')}</button>`
 return `<div class="tools">${main?tomorrow:''}${view===3?'':`<button data-sos="${careKeys()[0]}">${tr('近くの必要な設備|가까운 필요 시설|Facilities nearby|附近的所需设施')}</button>`}
 ${again?`<button data-fromnow>${tr('今からの日程を作り直す|지금부터 다시 짜기|Plan again from now|从现在重新安排')}</button>`:''}${main?'':tomorrow}</div>`
}
const isOver='今日の日程の時刻を過ぎました。|오늘 일정 시간이 지났어요.|Today’s plan is over.|今天行程的时间已过。';
// Facts to look at again on the day, from the same checks the itinerary shows. At most three.
function recheck(day){
 const keys=plan.kids?factKeys:['hours','meal'],list=[];
 for(const {p,date} of day.rows){
  const x=dayInfo(p,date),doubt=doubtful(p,date);
  for(const k of keys)if(k==='hours'?['stale','unknown'].includes(x.status)||doubt.includes(k):doubt.includes(k)){
   const f=k==='hours'?x.source:p.facilities?.[k]||p.extra?.[k];
   list.push({p,k,rank:k==='hours'?x.status==='unknown'?2:0:1,url:[f?.u,f?.source,p.urls?.[0]].find(u=>u?.startsWith('https:'))});
  }
 }
 list.sort((a,b)=>a.rank-b.rank);
 return list.length?`<section><h2>${tr('行く前にもう一度確認|가기 전에 확인할 것|Check before you go|出发前请再确认')}</h2><ul class="plain">${list.slice(0,3).map(({p,k,url})=>`<li><span>${name(p)} · ${tr(k==='hours'?labels.hours:k==='meal'?labels.meal:tags[k])}</span>${url?`<a class="textlink" href="${url}" target="_blank" rel="noopener">${tr('公式案内|공식 안내|Official page|官方信息')}${icon('external')}</a>`:`<button class="textlink" data-desk="${k==='meal'?plan.kids?5:16:3}">${tr('お願いカード|직원 요청 카드|Ask staff|求助卡')}</button>`}</li>`).join('')}</ul></section>`:'';
}
// "The child is tired": three ways to do less. What would be dropped is named before anything changes.
const tiredTitle=()=>who('子どもに休憩を|아이가 지쳤어요|Child is tired|孩子想休息','休みたいです|쉬고 싶어요|Need a rest|想休息');
function tiredView(){
 const {stops,at,n,last,next}=tripNow(),base=realBase(),drop=list=>`<p>${list.length?tr('外れる場所：|빠지는 곳 · |Dropped: |将去掉：')+list.map(name).join(' · '):tr('外れる場所はありません。|빠지는 곳이 없어요.|Nothing is dropped.|没有去掉的地点。')}</p>`;
 const afterNext=stops.slice(n+1),afterNow=last<0?[]:stops.slice(last+1);
 screen={key:'tired',fn:tiredView};
 familyDialog(tiredTitle(),`<div class="dataTools"><button class="wideRow" data-tired="rest">${icon('bench')}<span>${tr('近くで休む|가까운 데서 쉬기|Rest nearby|在附近休息')}</span>${icon('chevron')}</button>
 ${next?`<h3>${tr('次の1か所だけ行って戻る|다음 한 곳만 하고 돌아가기|One more stop, then back|只去下一处就回去')}</h3><p>${name(next)}</p>${drop(afterNext)}
 ${afterNext.length?`<button data-tired="next">${tr('この後を外す|다음까지만 가기|Stop after the next one|去完下一处就结束')}</button>`:''}`:''}
 <h3>${tr('今すぐ戻る|지금 돌아가기|Go back now|现在回去')}</h3>${last<0&&stops.length?`<p>${tr('日程はそのまま残ります。|일정은 그대로 남아요.|Your itinerary stays as it is.|行程保持不变。')}</p>`:drop(afterNow)}
 ${afterNow.length?`<button data-tired="home">${tr('残りを外す|남은 일정 빼기|Drop the rest|去掉剩余行程')}</button>`:''}
 ${homeLink(at,base)||(base?'':`<p>${tr('宿を選ぶと、帰り道を案内します。|숙소를 정하면 돌아가는 길을 알려 드려요.|Choose a stay to get directions back.|确定住处后可查看回程路线。')}</p><button data-staycheck>${tr('宿を探す|숙소 찾기|Find a stay|查找住处')}</button>`)}
 <button data-directory="medical">${icon('sos')}${tr('具合が悪いとき：医療案内|아프면 진료 안내 보기|If someone is ill: medical help|身体不适：医疗信息')}</button></div>`);
}
function tiredAction(way){
 if(!way)return tiredView();
 const {stops,day,n,last}=tripNow();
 if(way==='rest'){
  if(!stops.length&&!dayProgress().here){dialog.close();return homeAction({portal:'rest'})}
  sos={need:'r',message:''};return sosView();
 }
 const ids=stops.slice(0,(way==='next'?n:last)+1).map(p=>p.id);
 if(!ids.length)return;
 // The stops that stay keep their times. Without the later ones a playground break could move in, so it is left out then.
 const cut={manual:ids,assist:false,omit:[],focus:'',area:0};
 const same=withPlan({...plan,...cut},()=>schedule(ids.map(id=>db[id])).rows.every((r,j)=>r.arrive===day.rows[j].arrive&&r.leave===day.rows[j].leave));
 dialog.close();revise(same?cut:{...cut,play:false},{label:tiredTitle()});render();
}
// Full screen for a driver or staff: the Japanese name and address, nothing made up when there is no address.
const showLabel='タクシーやスタッフに見せる|기사님·직원에게 보여주기|Show a driver or staff|给司机或工作人员看';
const showButton=id=>`<button data-show="${id}">${icon('info')}${tr(showLabel)}</button>`;
function showCard(id){
 const f=evidence.restaurants.find(x=>x.id===id),p=byId(f?f.parent:id);
 screen={key:'show:'+id,fn:()=>showCard(id)};
 familyDialog(tr(showLabel),`<div class="showcard" lang="ja"><p>${f?f.names[0]:p.names[0]}</p>${f?`<p>${p.names[0]} ${f.floor||''}</p>`:''}<p>${p.address||'住所未確認'}</p></div>`);
}
function packing(){
 const all=packList(),left=all.filter(c=>!c.done),list=[...left,...all.filter(c=>c.done)].slice(0,3);
 return `<section class="packing"><h2>${tr('持ち物|준비물|Packing|行李清单')} · ${all.length-left.length}/${all.length}</h2>
 <ul class="plChecks">${list.map(c=>`<li><label class="check"><input type="checkbox" data-pl-check="${c.id}" ${c.done?'checked':''}><span>${c.key?tr(plPacking[c.key]):escapeText(c.text)}</span></label></li>`).join('')}</ul>
 <button data-pl-tab="pack">${tr('持ち物を編集|준비물 모두 보기|Edit packing list|编辑行李清单')}</button></section>`;
}
function todayView(){
 const now=tripNow(),{stops,day,done,cur,at,i,n,next,late}=now,base=realBase();
 if(plan.date>today)return `${hotelBanner()}<section class="tripcard"><h2>${tr('この日の予定|이날 일정|Plan for this day|当天行程')}</h2>
 <p class="lead">${tr(Object.keys(days).some(d=>d<today)?'次の旅の日です。|다음 여행 날이에요.|Your next trip day.|下一个旅行日。':'旅の初日です。|여행 첫날이에요.|The first day of your trip.|旅行的第一天。')}</p>${flightNote()}
 <ol class="plain">${stops.map((p,j)=>`<li><b>${clock(day.rows[j].arrive)}</b><span>${name(p)}</span></li>`).join('')}</ol>${stops.length?'':nextChoices()}
 <button class="primary" data-tab="0">${tr('日程を見る|일정 보기|View itinerary|查看行程')}</button>
 <button class="wideRow" data-sos>${icon('sos')}<span>${tr(sosTitle)}</span>${icon('chevron')}</button>${stops.length?recheck(day):''}</section>`;
 const {row,from,leg,leave,arrive,stop}=next?departure(now):{},nap=day.events.find(e=>e.type==='nap');
 const ref=plan.date===today?nowJST():day.rows[Math.max(i,0)]?.arrive??0;
 const care=plan.kids?['n','d']:['r'],lost=next&&!at&&!base,back=leaving()?'primary':'button';
 // What is left after the next stop: visits, feeds, meals and the nap, by time.
 const todo=e=>(e.end??e.at)>=ref&&!(e.type==='nap'&&e.status==='ok'&&e.mode!=='stroller'&&!stayBase());
 const left=[...day.events.filter(todo),...(n<0?[]:day.rows.slice(n+1).filter(r=>!done.has(r.p.id)).map(r=>({at:r.arrive,p:r.p})))].sort((a,b)=>a.at-b.at).slice(0,4);
 const where=lost?'':`<button data-location>${icon('pin')}<span>${at?tr('現在地 · |지금 · |Now · |当前 · ')+name(at):base?name(base):tr('現在地を設定|현재 위치 설정|Set your location')}</span></button>`;
 const visit=at&&i>=0?done.has(at.id)?`<button data-undone="${at.id}">${tr('訪問済みを取り消す|방문 완료 취소|Undo visit')}</button>`:`<button data-done="${at.id}">${icon('check')}${tr('訪問完了|방문 완료|Visited')}</button>`:'';
 return `${hotelBanner()}<section class="tripcard"><div class="sectiontitle"><h1 class="label">${tr(next?'次の場所|다음 장소|Next stop|下一站':'今日の日程|오늘 일정|Today|今日行程')}</h1>${stops.length?`<span>${tr('訪問 |방문 |Visited ')}${stops.filter(p=>done.has(p.id)).length}/${stops.length}</span>`:''}</div>${flightNote()}
 ${constraints(day).map(s=>`<p class="warn">${s}</p>`).join('')}${nap?.status==='clash'?`<p class="warn">${napHead(nap)}</p>`:''}
 ${late&&next?`<p class="warn">${tr(isOver)}</p>${restOfToday(true)}`:''}
 ${next?`<section class="next">
 <button class="open" data-place="${next.id}">${thumb(next)}<span class="text"><strong>${name(next)}</strong>${arrive||!leg&&row.arrive<nowJST()?'':`<span class="clock">${tr('到着予定|도착 예정|Arrive')} ${clock(row.arrive)}</span>`}<small>${closed(next,row.date)?tr(shut):hoursLabel(next,row.date)}</small></span></button>
 ${leg?`<p class="clock">${arrive?tr('今出ると |지금 나서면 |Leave now, arrive around |现在出发，约')+clock(arrive)+tr('ごろ到着|쯤 도착||到达'):tr('||Leave by |请在')+clock(leave)+tr('には出発してください|에는 나서세요||前出发')}</p>${stop?`<p class="warn">${stop}</p>`:''}
 <p>${from===base?'':name(from)+' → '}${legHow(leg)} · ${tr(about)}${leg.min}${tr(perMin)} <span class="badge">${tr(estimate)}</span></p>`:''}
 <div class="visitflow"><a class="primary" href="${from&&from!==next?directions(from,next):'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(next.names[0]+' 福岡')}" target="_blank" rel="noopener">${icon('route')}${tr('経路検索|길찾기|Directions')}</a>
 <button data-located="${next.id}">${tr('着きました|도착했어요|We’re here|已到达')}</button></div></section>`:
 stops.length&&stops.some(p=>!done.has(p.id))?`<section class="next"><h2>${tr(late?isOver:'この後の訪問先はありません。|이 뒤로 남은 방문지가 없어요.|No more stops after this.|之后没有其他地点。')}</h2>${late?restOfToday(true,true)+homeLink(at,base,back):homeLink(at,base)}</section>`:
 stops.length?`<section class="next"><h2>${tr('すべての訪問先を回りました。|모든 방문지를 마쳤어요.|All stops visited.')}</h2>${restOfToday(false,true)}<button data-postcard>${icon('heart')}${tr('旅の絵はがき|여행 엽서|Trip postcard|旅行明信片')}</button>${homeLink(at,base,back)}</section>`:`<section>${nextChoices()}</section>`}
 <div class="now"><button data-sos>${icon('sos')}${tr(sosTitle)}</button><button data-delay ${next||at?'':'disabled'}>${icon('clock')}${tr('遅れています|늦어졌어요|Running late|晚点了')}</button><button data-rain aria-pressed="${plan.rain}">${icon('rain')}${tr('雨です|비가 와요|It’s raining|下雨了')}</button><button data-tired>${icon('bench')}${tiredTitle()}</button></div>
 ${lost?`<button class="wideRow" data-location>${icon('pin')}<span>${tr('いまいる場所を選ぶと、出発時刻がわかります。|지금 있는 곳을 고르면 나설 시각을 알려 드려요.|Choose where you are to see when to leave.|选择当前位置后，即可查看出发时间。')}</span>${icon('chevron')}</button>`:''}
 ${next?`<dl class="care">${care.map(k=>`<div><dt>${tr(tags[k])}</dt><dd>${facilityUse(next,k)}</dd></div>`).join('')}</dl>`:''}
 ${left.length?`<section><h2>${tr('今日のこのあと|오늘 남은 순서|Rest of today|今天接下来')}</h2><ul class="plain">${left.map(e=>`<li><b>${clock(e.at)}</b><span>${e.p?name(e.p):e.type==='nap'?napHead(e):isBreak(e)?breakHead(e):tr(youngest()<2?'授乳|수유|Feed':'食事|식사|Meal')+' · '+(e.place?name(e.place):tr('場所未確認|장소 미확인|no confirmed place'))}</span></li>`).join('')}</ul></section>`:''}
 ${where||visit?`<div class="visitflow">${where}${visit}</div>`:''}
 ${stops.length||at?`<small>${tr(howText[cur.how])}</small>`:''}
 ${day.half&&!plan.base?`<p class="aside">${tr('宿が未定のため、午前だけの日程です。|숙소가 미정이라 오전만 짰어요.|Morning only, as there is no stay yet.|住处未定，仅安排了上午。')} <button class="textlink" data-tab="0">${tr('午後も組む|오후도 채우기|Plan the afternoon|安排下午')}</button></p>`:''}
 ${stops.length?`<details class="more"><summary>${tr('今日の訪問記録|오늘 방문 기록|Today’s visits|今日到访记录')}</summary><ol class="todayList">${stops.map((p,j)=>`<li><span><b>${clock(day.rows[j].arrive)}</b> ${j+1}. ${name(p)}</span>
 ${done.has(p.id)?`<button data-undone="${p.id}" aria-label="${tr('訪問済みを取り消す|방문 완료 취소|Undo visit')} · ${name(p)}">${tr('取消|취소|Undo')}</button>`:`<button data-done="${p.id}" aria-label="${tr('訪問完了|방문 완료|Visited')} · ${name(p)}">${tr('完了|완료|Done')}</button>`}</li>`).join('')}</ol></details>`:''}
 ${undoStack.length?`<div class="tools"><button data-undo>${tr(undoLabel)}</button></div>`:''}${next?thumbCredits([next]):''}</section>`;
}
function markVisit(id,on){
 const pr=dayProgress(),list=new Set(pr.done);
 if(on)list.add(id);else list.delete(id);
 progress[plan.date]={done:[...list],here:pr.here};
 persist();
 statusMessage(on?tr('訪問完了|방문 완료|Visited')+' · '+name(db[id]):tr('訪問済みを取り消しました|방문 완료를 취소했어요|Visit undone')+' · '+name(db[id]));
}
// Saved days. Every date you plan is kept on this device; deleting asks first and can be undone.
const weekName=d=>new Intl.DateTimeFormat(langs[lang],{weekday:lang===2?'short':'narrow',timeZone:'UTC'}).format(Date.parse(d+'T00:00:00Z'));
// The trip the shown day belongs to: planned days less than a week apart, from its first day, then a free day to add.
function tripDays(){
 const list=[...new Set([...Object.keys(days),plan.date])].sort(),near=(a,b)=>Date.parse(b)-Date.parse(a)<7*864e5;
 let i=list.indexOf(plan.date),j=i;
 while(i&&near(list[i-1],list[i]))i--;
 while(j<list.length-1&&near(list[j],list[j+1]))j++;
 const n=Math.max(7,(Date.parse(list[j])-Date.parse(list[i]))/864e5+2);
 return Array.from({length:n},(_,k)=>addDays(list[i],k));
}
function dayBar(manage){
 const cells=tripDays().map(d=>{
  const p=d===plan.date?plan:days[d]&&restore(days[d]),n=p?withPlan(p,()=>recommend().stops.length):0;
  // A free day only opens the add-date sheet, so a slip makes nothing.
  return `<button ${p?`data-day="${d}" class="has"`:`data-add-date="${d}" ${d<today?'disabled':''}`} aria-pressed="${d===plan.date}" aria-label="${md(d)}${d===today?' · '+tr('今日|오늘|Today|今天'):''} · ${p?n+tr('か所|곳| stops|处'):tr('日付を追加|날짜 추가|Add date|添加日期')}"><span>${d===today?tr('今日|오늘|Today|今天'):weekName(d)}</span><b>${d.slice(8)==='01'?+d.slice(5,7)+'/1':+d.slice(8)}</b><span>${p?n+tr('か所|곳||处'):d<today?'&nbsp;':'+'}</span></button>`}).join('');
 return `<div class="days"><div class="daystrip" role="group" aria-label="${tr('日付|날짜|Dates|日期')}">${cells}</div>${manage?`<button data-days aria-label="${tr('日付別の日程|날짜별 일정 관리|Trips by date|按日期管理')}">${icon('calendar')}</button>`:''}</div>`;
}
let dayPanel=null;
function daysView(){
 screen={key:'days',fn:()=>{dayPanel={confirm:null};daysView()}};
 const list=Object.keys(days).sort();
 const line=d=>{
  const p=restore(days[d]),stops=withPlan({...p,date:d},()=>recommend().stops),done=(progress[d]?.done||[]).filter(id=>stops.some(s=>s.id===id)).length;
  return `<div class="dayRow ${d===plan.date?'active':''}"><b>${md(d)}${d===today?' · '+tr('今日|오늘|Today'):d<today?' · '+tr('過去|지난 일정|Past'):''}${d===plan.date?` <span class="badge ok">${tr('表示中|보는 중|Showing')}</span>`:''}</b>
  <span><b>${tr(interests[p.interest][0])}</b> · ${stops.map(name).join(' → ')||(withPlan({...p,date:d},moving)?tr(movingLabel):'—')}</span><small>${tr('訪問済み |방문 완료 |Visited ')}${done}/${stops.length}</small>
  ${dayPanel.confirm===d?`<p class="warn">${md(d)} ${tr('の日程と訪問記録を削除しますか？|일정과 방문 기록을 삭제할까요?|trip and visit record will be deleted. Continue?')}${list.length===1?tr(' 今日のおすすめに戻ります。| 마지막 일정을 삭제하면 오늘의 추천 일정으로 돌아가요.| Today’s suggested trip will open.') :''}</p>
  <div class="dayTools"><button data-delday="${d}" data-sure class="danger">${tr('削除する|삭제|Delete')}</button><button data-keepday>${tr('やめる|취소|Cancel')}</button></div>`:
  `<div class="dayTools${d!==plan.date&&stops.length?' trio':''}">${d===plan.date?'':`<button data-day="${d}">${tr('開く|열기|Open')}</button>`}${stops.length?`<button data-copyday="${d}">${tr("複製|복사|Copy")}</button>`:""}<button data-delday="${d}">${tr('削除|삭제|Delete')}</button></div>`}</div>`;
 };
 dialog.innerHTML=`<div class="top"><h2>${tr('日付別の日程|날짜별 일정|Trips by date')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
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
  plan=next?restore(days[next]):leaveNow({...familyOf(plan),date:today});
 }
 persist();
 statusMessage(md(d)+' '+tr('の日程を削除しました|일정을 삭제했어요|trip deleted'),true);
}
function withPlan(p,fn){const keep=plan;plan=p;try{return fn()}finally{plan=keep}}
// Share a trip as a link. Everything travels in the URL fragment; nothing is sent to a server.
// Only this day's plan and its visiting order go out: no saved places, other days or visit records.
const shareKeys=['kids','flight','interest','mealId','until','mustR','mustN','buggy','walkOnly','pause','play','sibling','delays','age','needs','date','area','rain','short','manual','assist','omit','focus','start','from','napAt','napMin','feed','base','pick','kept','again'];
function shareInfo(){
 const base=baseOf(),stops=recommend().stops;
 dialog.innerHTML=`<div class="top"><h2>${tr('コースを共有|일정 공유|Share trip')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 <p>${tr('旅の条件も共有されます。|여행 조건도 함께 공유돼요.|Your trip settings are shared too.|行程条件也会一起分享。')}</p>
 <ul class="shareList"><li>${tr('訪問日|방문일|Date')} · ${md(plan.date)}</li><li>${tr('旅のメンバー|여행 구성|Travellers|同行人员')} · ${ageLabel()}${plan.sibling>=0?' + '+ages[plan.sibling]:''}</li>
 <li>${who('出発時刻・お昼寝・授乳間隔|출발 시각·낮잠·수유 간격|Start, nap and feed times','出発時刻・休む時間・食事の間隔|출발 시각·쉬는 시간·식사 간격|Start, rest and meal times|出发、休息和用餐间隔')} · ${startOf()}${plan.until?'–'+plan.until:''} · ${plan.napMin?plan.napAt:tr(noneLabel)} · ${plan.feed?plan.feed/60+tr('時間|시간| h'):tr(noneLabel)}</li>
 <li>${tr('出発・帰着地点|출발·귀가 지점|Start point')} · ${base?.type==='pin'?tr('指定地点は非共有|직접 지정 좌표 제외|Private point excluded'):base?name(base):tr('指定しない|지정 안 함|Not set')}</li>
 <li>${tr('訪問順|방문 순서|Visiting order')} · ${stops.map(name).join(' → ')||tr(movingLabel)}</li></ul>
 <p>${tr('保存した場所、他の日の日程、訪問記録は共有されません。|저장한 장소, 다른 날짜 일정, 방문 기록은 공유되지 않아요.|Saved places, other days and visit records are not shared.')}</p>
 <button class="primary" data-sharego>${icon('share')}${tr('リンクを作る|링크 만들기|Create link')}</button>`;
 openDialog();
}
// Values equal to the defaults are left out so the link stays short enough for a chat. The date always goes along.
let appUrl=()=>location.href.split(/[?#]/)[0];
function shareUrl(){
 const data={...snapshot(plan),kept:null,again:null};
 if(privatePoint(data.base))data.base='';
 for(const [k,v] of Object.entries(data))if(k!=='date'&&(v===null||JSON.stringify(v)===JSON.stringify(defaults[k]??'')))delete data[k];
 return appUrl()+'?lang='+langs[lang]+'#p='+encodeURIComponent(JSON.stringify({...data,stops:recommend().stops.map(p=>p.id)}));
}
// Fallback for in-app browsers that block the clipboard: show the text to copy by hand.
function copyOut(text,title,hint,done){
 const manual=()=>{
  familyDialog(tr(title),`<p>${tr(hint)}</p>${text.includes('\n')?`<textarea class="shareUrl" readonly rows="12" aria-label="${tr(title)}">${escapeText(text)}</textarea>`:`<input class="shareUrl" readonly aria-label="${tr(title)}" value="${escapeText(text)}">`}`);
  $('.shareUrl').select();
 };
 if(!navigator.clipboard)return manual();
 return navigator.clipboard.writeText(text).then(()=>{if(dialog.open)dialog.close();statusMessage(tr(done))},manual);
}
function shareTrip(){
 const url=shareUrl();
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)return navigator.share({title:document.title,url}).then(()=>dialog.open&&dialog.close(),()=>{});
 return copyOut(url,'コースを共有|일정 공유|Share trip','下のリンクをコピーして送ってください。|아래 링크를 복사해 보내 주세요.|Copy and send this link.','リンクをコピーしました|링크를 복사했어요|Link copied');
}
// The open day as plain text for a chat, at most 12 lines. Every state on the timeline goes along in words.
// Never in it: the nickname, notes and a private start point.
const copySummary='要約をコピー|요약 복사|Copy summary|复制摘要';
function daySummary(){
 const {stops}=recommend(),day=schedule(stops),base=baseOf(),rest=day.rest,rows=day.rows;
 const own=p=>!!privatePoint(p.id),label=p=>own(p)?tr('宿|숙소|Stay'):name(p),span=(a,b)=>clock(a)+'–'+clock(b),paren=list=>list.length?' ('+list.join(' · ')+')':'';
 const lines=['[TABION] '+md(plan.date)+' · '+ageLabel()+(plan.sibling>=0?' + '+ageText(plan.sibling):'')];
 if(!stops.length)lines.push(moving()?tr(movingLabel):tr(emptyReason));
 if(moving())lines.push([base&&label(base),flightTimes()].filter(Boolean).join(' · ')+'. '+tr(airportNote));
 if(stops.length){
  lines.push(`${arriving()&&!plan.from?plan.start:clock(day.start)} ${tr(arriving()&&!plan.from?reachStay:'出発|출발|Start')}${base?' · '+label(base):''} → ${clock(day.end)} ${tr(base?'到着|도착|Back':'終了|종료|End|结束')}${paren([leaving()&&plan.until&&tr(backBy)+' '+plan.until,tr('時刻は推定|시각은 추정|times are estimates|时间为估计')].filter(Boolean))}${plan.flight?' '+tr(airportNote):''}`);
  // Up to four lines of stops, however many there are.
  const size=Math.ceil(rows.length/4),text=rows.map((r,i)=>{
   const info=dayInfo(r.p,r.date),off=closed(r.p,r.date),doubt=doubtful(r.p,r.date).map(k=>tr(k==='hours'?labels.hours:k==='meal'?labels.meal:tags[k]));
   return `${i+1}. ${span(r.arrive,r.leave)} ${label(r.p)}`+paren([r.wait&&waitText(r),off?tr(shut):info.status!=='scheduled'&&tr(reasons[info.status]),doubt.length&&tr('要確認|확인 필요|Please check|需确认')+': '+doubt.join(', '),r.meal&&tr('食事|식사|Meal')+': '+name(r.meal)].filter(Boolean));
  });
  for(let i=0;i<text.length;i+=size)lines.push(text.slice(i,i+size).join(' / '));
  const nap=day.events.find(e=>e.type==='nap');
  if(nap)lines.push(who(...napWords.name)+': '+(rest?.left?span(rest.at,rest.end)+(rest.left==='left'?' '+who(...napWords.left):''):rest&&nap.ok?span(rest.at,rest.end)+' '+tr('宿|숙소|Stay'):napText(nap)));
  const feed=tr(youngest()<2?'授乳・ミルク|수유·분유|Feed':'食事・おやつ|식사·간식|Meal or snack'),onMap=' ('+tr('現地未確認|현장 미확인|not checked on site|未实地确认')+')';
  const times=day.events.filter(e=>e.type!=='nap').sort((a,b)=>a.at-b.at).map(e=>(e.end?span(e.at,e.end):clock(e.at))+' '+(e.type==='play'?tr('遊び場|놀이터|Playground|游乐场')+' '+spotName(e.place)+onMap:feed+' '+(e.place?label(e.place):tr('場所未確認|장소 미확인|no confirmed place'))));
  const legs=rows.map((r,i)=>[!i||rest?.after===i?base:stops[i-1],r.p,r.leg]).concat([[stops[(rest?.after||0)-1],base,rest?.leg],[stops.at(-1),base,day.home]]);
  const benches=legs.filter(([a,b,leg])=>a&&b&&a!==b&&leg?.walking&&seatBetween(a,b)).length;
  if(benches)times.push(tr('途中のベンチ|가는 길 벤치|Benches on the way|途中长椅')+' '+benches+tr('か所|곳||处')+onMap);
  if(times.length)lines.push(times.join(' / '));
  for(const k of careKeys())lines.push(tr(tags[k])+': '+stops.map(p=>{
   const f=p.facilities[k];
   return label(p)+' '+tr(facilityState(p,k))+paren([f?.access==='women_only'&&tr(womenOnly),facNote(f)&&facNote(f).replace(/[.。]$/,'')].filter(Boolean));
  }).join(' / '));
  const dates=rows.flatMap(r=>[...careKeys().map(k=>r.p.facilities[k]?.at),dayInfo(r.p,r.date).source?.at]).filter(Boolean).sort();
  lines.push(tr('情報の確認日|정보 확인일|Information checked|信息确认日期')+': '+(dates.length?[...new Set([dates[0],dates.at(-1)])].join(' ~ '):tr(unmatched)));
 }
 return [...lines,shareUrl()].join('\n');
}
// What a guide page's button carries here: ?with= a place, ?near= the area of an assumed stay, ?need= a facility to find now,
// or a sample day (a shared link without a date). It lives in memory only, and leaves the address once it is used.
// carry: {focus} or {stops,rain}. missed: what did not fit the day it was meant for, and what to do instead.
let carry=null,pendingZone=null,missed=null;
const needLinks=['n','d','water','s','rain'];
const guideExclude=p=>['hotel','transport','medical','restaurant'].includes(p.type);
const guideNeeds={
 rain_indoor:{need:'rain',test:p=>!guideExclude(p)&&rainReady(p)&&level(p,'n')>0&&level(p,'d')>0,note:'案内ページの条件：屋内・授乳室・おむつ替え確認済み|안내 페이지 조건: 실내·수유실·기저귀 교환대 확인 장소|From guide: indoor places with nursing and changing tables|按说明页条件：已确认室内、哺乳室和换尿布台'},
 nursing_open:{need:'n',test:p=>!guideExclude(p)&&level(p,'n')===2,note:'案内ページの条件：条件なしで利用できる授乳室のみ|안내 페이지 조건: 조건 없이 이용 가능한 수유실만|From guide: open nursing rooms without restrictions|按说明页条件：仅显示无条件可使用的哺乳室'},
 formula_water:{need:'water',test:p=>!guideExclude(p)&&needPlaces.water(p),note:'案内ページの条件：訪問先の調乳用お湯（空港・飲食店を除く）|안내 페이지 조건: 방문지 분유용 온수 (공항·단독 식당 제외)|From guide: formula hot water at destinations (excluding airport and standalone restaurants)|按说明页条件：景点冲奶热水（不含机场和单独餐厅）'},
 stroller_loan:{filter:'s',test:p=>!guideExclude(p)&&level(p,'s')>0,note:'案内ページの条件：訪問先のベビーカー貸出（空港を除く）|안내 페이지 조건: 방문지 유모차 대여 (공항 제외)|From guide: stroller loans at destinations (excluding airport)|按说明页条件：景点婴儿车租借（不含机场）'}
};
let findGuide='';
function dropEntry(...keys){
 if(location.protocol==='file:')return;
 const url=new URL(location.href);
 if(!keys.some(k=>url.searchParams.has(k)))return;
 for(const k of keys)url.searchParams.delete(k);
 setAddress(url);
}
function endCarry(){carry=null;dropEntry('with')}
// Puts it into a day not saved yet, only as far as it fits, and returns the places left out.
function bring(day){
 const {focus,stops,rain}=carry;
 if(focus){
  const ids=withPlan({...day,focus},()=>{const r=recommend();return r.usingFocus?r.stops.map(p=>p.id):null});
  if(!ids)return [focus];
  Object.assign(day,{focus,kept:ids});return [];
 }
 day.rain=rain;
 const fits=ids=>withPlan({...day,kept:ids},()=>recommend().stops.map(p=>p.id).join()===ids.join());
 let kept=fits(stops)?stops:[];
 if(!kept.length)for(const id of stops)if(fits([...kept,id]))kept=[...kept,id];
 // One place left of a whole day is not that day any more: suggest a full one instead.
 if(kept.length>1||kept.length===stops.length)day.kept=kept;
 return stops.filter(id=>!kept.includes(id));
}
// Reasons and ways on, worked out once. For one place: the nearest day it fits (day, or one of this trip) and up to two like it.
function miss(day,ids,placed=''){
 const p=db[ids[0]],one=!!carry.focus;
 const works=(q,on)=>autoVisit(q,on.date)&&!closed(q,on.date)&&withPlan({...on,focus:q.id,manual:null,kept:null,pick:''},()=>!constraints(timetable([q])).length&&recommend().usingFocus);
 missed={date:day.date,ids,one,placed};
 if(!one)return;
 for(let n=1;n<=14&&!missed.placed&&!missed.next;n++){
  const date=addDays(day.date,n);
  if(!days[date]&&works(p,{...familyOf(day),date}))missed.next=date;
 }
 const theme=q=>Object.values(interests).filter(([,list])=>list.split(' ').includes(p.id)&&list.split(' ').includes(q.id)).length;
 missed.like=Object.values(db).filter(q=>q!==p&&categoryOf(q)===categoryOf(p)&&indoor.has(q.id)===indoor.has(p.id)&&withPlan(day,()=>fitOf(q)>0&&(plan.kids||!kidsOnly(q)))&&!(day.manual||day.kept||[]).includes(q.id))
  .sort((a,b)=>theme(b)-theme(a)||distance(p,a)-distance(p,b)).slice(0,8).filter(q=>works(q,day)).slice(0,2).map(q=>q.id);
}
// A new day around what was carried. Never called for a date that already has one.
function carryDay(date){
 const day=leaveNow({...familyOf(plan),date}),left=bring(day);
 if(left.length)miss(day,left);
 revise(day,{replace:true,label:tr('新しい日の日程です|새 날짜 일정이에요|New day')});endCarry();goToTrip();
}
// Into the open day: every stop stays, and the place goes where it is open and the day ends earliest, clear of the
// nap if any spot is. A nap it runs into is shown on the itinerary, as for a route made by hand.
function carryAdd(){
 const id=carry.focus,p=db[id],{stops,...now}=tripNow(),ids=stops.map(q=>q.id),day={...plan,...!ids.length&&{from:leaveNow(plan).from}};
 if(ids.length>=maxManual)return statusMessage(tr('最大8か所|최대 8곳|Maximum 8 stops'));
 const old=constraints(now.day),clock0=plan.date===today?nowJST():0;
 let best=null;
 if(autoVisit(p,plan.date)&&!closed(p))for(let i=plan.date===today?now.last+1:0;i<=ids.length;i++){
  const manual=[...ids.slice(0,i),id,...ids.slice(i)];
  withPlan({...day,manual,assist:false,kept:null},()=>{
   const d=schedule(manual.map(x=>db[x]));
   if(d.end<1440&&d.rows[i].arrive>=clock0&&constraints(d).every(s=>old.includes(s))){
    const cost=(d.nap==='clash')*1440+d.end;
    if(!best||cost<best.cost)best={cost,manual};
   }
  });
 }
 if(best)revise({manual:best.manual,assist:false,omit:[],focus:'',area:0,from:day.from});
 else miss({...plan,kept:ids},[id]);
 endCarry();goToTrip();
}
// ko: 을 or 를, by the last letter of the name.
const objectOf=s=>{const c=s.charCodeAt(s.length-1)-0xac00;return s+(c>=0&&c<11172?c%28?'을':'를':'을(를)')};
const sampleDay='一日の例|하루 예시|Sample day|一日行程示例';
const whyNot=p=>{const t=leftOut(p);return t.includes(name(p))?t:name(p)+' · '+t};
// First visit: one line over the start screen and the questions.
const carryLine=()=>{
 if(!carry||entered)return '';
 const n=carry.focus&&name(db[carry.focus]);
 return `<div class="from carry"><p>${n?tr(`${n}を入れて作ります|${objectOf(n)} 넣어 만들어요|Planning with ${n}|行程会加入${n}`):tr('一日の例をもとに作ります|하루 예시로 만들어요|Planning from the sample day|按示例安排行程')}</p><button class="textlink" data-carrydrop>${tr('外す|빼기|Remove|去掉')}</button></div>`;
};
// A family with a trip is asked first. Until it chooses, nothing is stored.
function carryBanner(){
 let out='';
 if(carry&&entered){
  const p=db[carry.focus],there=p&&recommend().stops.includes(p);
  out=`<div class="notice"><p><b>${p?name(p):tr(sampleDay)}</b> · ${tr(there?'この日の日程に入っています。|이미 이날 일정에 있어요.|Already in this day’s trip.|已在当天行程中。':'日程に入れますか？|일정에 넣을까요?|Add it to your trip?|要加入行程吗？')}</p>
  <div class="tools">${p&&!there?`<button data-carryadd>${plan.date===today?tr('今日の日程に追加|오늘 일정에 추가|Add to today|加入今天行程'):md(plan.date)+' '+tr('日程に追加|일정에 추가|Add to this day|加入当天行程')}</button>`:''}<button data-carrynew>${tr('別の日に作る|새로 만들기|Make a new day|新建一天')}</button><button data-carrydrop>${tr('そのままにする|그대로 두기|Leave as is|保持不变')}</button></div></div>`;
 }
 const gone=missed&&missed.date===plan.date?missed.ids.filter(id=>!recommend().stops.includes(db[id])):[];
 if(!gone.length)return out;
 const {one,placed,next,like=[]}=missed;
 return out+`<div class="notice missed"><p><b>${tr('この日に入らなかった場所|이날 넣지 못한 곳|Did not fit this day|当天未能加入的地点')}</b></p>
 ${gone.map(id=>`<p class="warn">${withPlan({...plan,manual:null},()=>moving()?name(db[id])+' · '+tr(movingLabel):one||closed(db[id])||constraints(timetable([db[id]])).length?whyNot(db[id]):name(db[id])+' · '+tr('年齢・お昼寝・この日の予定に合わせて外しました。|나이와 낮잠, 이날 시간에 맞춰 뺐어요.|Left out to suit age, nap and this day’s time.|根据年龄、午睡和当天时间去掉了。'))}</p>`).join('')}
 <div class="tools one">${placed?`<button data-day="${placed}">${icon('calendar')}${md(placed)} · ${tr('こちらに入れました|이날에 넣었어요|Added here instead|已加入这一天')}</button>`:next?`<button data-carryday="${next}">${icon('calendar')}${md(next)} · ${tr('この日なら行けます|이날은 갈 수 있어요|Fits this day|这天可以去')}</button>`:''}
 ${like.map(id=>`<button data-place="${id}">${icon('pin')}${tr('ほかの候補|비슷한 곳|Similar|同类地点')} · ${name(db[id])}</button>`).join('')}
 <button data-missedok>${tr('閉じる|닫기|Close')}</button></div></div>`;
}
function carryAction(d){
 if('carryadd'in d)return carryAdd();
 if('carrynew'in d){addDate();carry.go=true;return}
 if('carrydrop'in d){endCarry();return render()}
 if('missedok'in d){missed=null;return render()}
 if(d.carryday){carry={focus:missed.ids[0]};missed=null;return days[d.carryday]?openDate(d.carryday):carryDay(d.carryday)}
 // The sample day: its places, weather and area come along. Date, age and nap are the family's own.
 const {sample,plan:p}=incoming;
 carry={stops:sample,rain:p.rain};incoming=null;clearHash();
 if(entered){addDate();carry.go=true;return}
 if(zoneStays.has(p.base))plan.base=p.base;
 dialog.close();ask.step=1;render();window.scrollTo(0,0);$('main h1').focus();
}
// Opening a shared link: rebuild the sender's plan on fresh defaults (never mixed with this browser's settings),
// keep the sender's exact visiting order, and preview it. Nothing is saved until the family applies it.
let incoming=null;
const clearHash=()=>setAddress(location.href.split('#')[0]);
function readShared(){
 const o=JSON.parse(decodeURIComponent(location.hash.slice(3)));
 if(!o||typeof o!=='object'||Array.isArray(o))throw new Error('shape');
 if(privatePoint(o.base))delete o.base;
 const ok=sanitize(o),p={...defaults,manual:null,...ok},notes=[];
 const ignored=Object.keys(o).filter(k=>k!=='stops'&&o[k]!==null&&o[k]!==undefined&&!Object.hasOwn(ok,k)).length;
 if('date'in o&&!validDate(o.date))notes.push(tr('日付が正しくないため、今日の日付で表示します。|날짜가 올바르지 않아 오늘 날짜로 보여 줘요.|The date was invalid, so today is used.'));
 else if(p.date<today){notes.push(md(p.date)+tr('は過ぎているため、適用すると今日の日程になります。|은 지난 날짜라 적용하면 오늘 일정이 돼요.| has passed, so applying makes it today’s trip.'));p.date=today;p.from=''}
 const isId=id=>typeof id==='string'&&Object.hasOwn(db,id);
 const stops=Array.isArray(o.stops)&&o.stops.length<=maxManual&&o.stops.every(isId)&&new Set(o.stops).size===o.stops.length?o.stops:null;
 if(ignored||'stops'in o&&!stops)notes.push(tr('読めない値は無視しました。|읽을 수 없는 값은 무시했어요.|Unreadable values were ignored.'));
 // Keep the sender's order even where this device would suggest something else (another date, data update).
 if(stops?.length&&withPlan(p,()=>recommend().stops.map(x=>x.id).join())!==stops.join())Object.assign(p,{manual:stops,assist:false,omit:[],pick:''});
 return {plan:p,notes,sample:!('date'in o)&&stops?.length?stops:null}; // a sent day always has its date
}
function sharedView(){
 const {plan:p,sample}=incoming,{stops,day,age}=withPlan(p,()=>{const s=recommend().stops;return {stops:s,day:schedule(s),age:ageLabel()}});
 const base=zoneStays.get(p.base)||db[p.base]||lodgings.find(h=>h.id===p.base);
 dialog.innerHTML=`<div class="top"><h2>${tr(sample?sampleDay:'共有されたコース|공유받은 일정|Shared trip')}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${sample?'':withPlan(p,()=>visitAlerts(day.rows))}
 ${incoming.notes.map(s=>`<p class="warn">${s}</p>`).join('')}
 <ul class="shareList">${sample?'':`<li>${tr('訪問日|방문일|Date')} · ${md(p.date)}</li><li>${tr('旅のメンバー|여행 구성|Travellers|同行人员')} · ${age}</li>`}
 <li>${tr('出発・帰着地点|출발·귀가 지점|Start point')} · ${base?name(base):tr('指定しない|지정 안 함|Not set')}</li>
 <li>${withPlan(p,()=>moving()?tr(movingLabel):clock(day.start)+' → '+clock(day.end))} · ${p.rain?tr('雨|비|Rain'):tr('晴れ|맑음|Dry')}</li></ul>
 <ol class="todayList">${stops.map((s,j)=>`<li><span><b>${withPlan(p,()=>clock(day.rows[j].arrive))}</b> ${name(s)}</span></li>`).join('')}</ol>
 ${sample?`<p>${tr('日付と年齢はあなたのものに合わせます。時刻は目安です。|날짜와 나이는 우리 가족에 맞춰요. 시각은 예상이에요.|Your own dates and ages are used. Times are estimates.|日期和年龄按你的来，时间为估计。')}</p><div class="editFoot">${entered?`<button data-sharedkeep>${tr('今の日程のまま|지금 일정 유지|Keep mine')}</button>`:''}<button class="primary" data-mine>${tr('自分の条件に変える|내 조건으로 바꾸기|Use my own details|换成我的条件')}</button></div>`:`<p>${tr('適用するまで、今の日程と保存データは変わりません。|적용하기 전에는 지금 일정과 저장 데이터가 바뀌지 않아요.|Your current trip and saved data stay unchanged until you apply.')}
 ${days[p.date]?tr('適用すると保存済みの同じ日付の日程と入れ替わります（元に戻せます）。|적용하면 같은 날짜의 저장된 일정을 대신해요(되돌리기 가능).|Applying replaces your saved trip for this date (you can undo).'):''}</p>
 <div class="editFoot"><button data-sharedkeep>${tr('今の日程のまま|지금 일정 유지|Keep mine')}</button><button class="primary" data-sharedapply>${tr('自分の日程にする|내 일정으로 적용|Use this trip')}</button></div>`}`;
 screen={key:'shared',fn:null};openDialog();
}
// Shared links are untrusted input: keep only known keys with valid values.
function sanitize(o){
 if(!o||typeof o!=='object')return {};
 const ok={}, isId=id=>typeof id==='string'&&Object.hasOwn(db,id), time=/^([01]\d|2[0-3]):[0-5]\d$/;
 if(typeof o.interest==='string'&&Object.hasOwn(interests,o.interest))ok.interest=o.interest;
 if(['','in','out','both'].includes(o.flight))ok.flight=o.flight;
 if([0,1,2,3].includes(o.age))ok.age=o.age;
 if(Array.isArray(o.needs))ok.needs=[...new Set(o.needs.filter(k=>typeof k==="string"&&Object.hasOwn(tags,k)))];
 if(validDate(o.date))ok.date=o.date;
 if([0,1,2,3,4,5].includes(o.area))ok.area=o.area;
 for(const k of ['kids','mustR','mustN','buggy','walkOnly','pause','play','rain','short','assist'])if(typeof o[k]==='boolean')ok[k]=o[k];
 if(o.manual===null||Array.isArray(o.manual)&&o.manual.length<=maxManual&&o.manual.every(isId)&&new Set(o.manual).size===o.manual.length)ok.manual=o.manual;
 if(Array.isArray(o.omit)&&o.omit.length<=walkingIds.length&&o.omit.every(isId))ok.omit=[...new Set(o.omit)];
 if(o.focus===''||isId(o.focus))ok.focus=o.focus;
 if(o.base===''||privatePoint(o.base)||zoneStays.has(o.base)||isId(o.base)||lodgings.some(h=>h.id===o.base))ok.base=o.base;
 for(const k of ['start','napAt'])if(typeof o[k]==='string'&&time.test(o[k]))ok[k]=o[k];
 if(typeof o.until==='string'&&time.test(o.until))ok.until=o.until;
 if(o.from===''||typeof o.from==='string'&&time.test(o.from))ok.from=o.from;
 if([-1,0,1,2,3].includes(o.sibling))ok.sibling=o.sibling;
 if(o.delays&&typeof o.delays==='object')ok.delays=Object.fromEntries(Object.entries(o.delays).filter(([k,v])=>isId(k)&&Number.isInteger(v)&&v>0&&v<=180))
 if(o.mealId===''||evidence.restaurants.some(f=>f.id===o.mealId))ok.mealId=o.mealId;
 if(napLengths.includes(o.napMin))ok.napMin=o.napMin;
 if(feedGaps.includes(o.feed))ok.feed=o.feed;
 if(Array.isArray(o.kept)&&o.kept.length&&o.kept.length<=maxManual&&o.kept.every(isId)&&new Set(o.kept).size===o.kept.length)ok.kept=o.kept;
 if(o.again===true)ok.again=true;
 if(typeof o.pick==='string'&&o.pick.length<200&&(!o.pick||o.pick.split(',').every(isId)))ok.pick=o.pick;
 return o.kids===false?withoutKids(ok):ok;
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
 if(!$('#net'))return; // before the first paint
 const s=netState(),chip=$('#net');
 document.documentElement.classList?.toggle('offline',!navigator.onLine);
 if(chip){chip.hidden=!s||s==='preparing';chip.className='net '+s;chip.innerHTML=s?icon(s.startsWith('offline')?'info':s==='preparing'?'clock':'info')+`<span>${tr(netText[s][0])}</span>`:'';chip.title=s?netDetail(s):''}
 $('#network').textContent=s?netDetail(s):cache==='ready'?tr('オフライン準備完了|오프라인 준비 완료|Offline ready'):'';
}
document.addEventListener('change',e=>{
 if(!entered&&e.target.closest('.ask'))return answer(e.target)
 if(['color','mode'].includes(e.target.name))return setLook(e.target.name,e.target.value)
 if(e.target.id==='tipAt')return travelTips(e.target.value)
 if(e.target.id==='category')return directory(e.target.value);
 if('staywish'in e.target.dataset){if(e.target.value&&!stayPick.wish.includes(e.target.value))stayPick.wish.push(e.target.value);return render()}
 if('here'in e.target.dataset)return e.target.closest('.where')?chooseLocation(e.target.value):setNear(e.target.value)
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
  else e.target.form.reportValidity();
 }
 if(['lang','startLang'].includes(e.target.id)){
  lang=+e.target.value;
  if(location.protocol!=='file:'){const url=new URL(location.href);url.searchParams.set('lang',langs[lang]);setAddress(url)}
  if(entered)persist()
  render()
  if(e.target.id==='lang')appSettings()
 }
});
// Stay notes save as they are typed, so closing the dialog cannot lose them.
document.addEventListener('input',e=>{
 const id=e.target.dataset?.staymemo
 if(id&&!writeLocal('note.'+id,e.target.value.trim()))statusMessage(tr('保存できませんでした|저장할 수 없어요|Storage unavailable'))
});
// Every change to the day's plan goes through here: undo point, change summary, save.
// replace: the update is a whole plan (shared trip, another day, reset). label: notice instead of the summary.
let before=null;
function remember(){
 const stops=recommend().stops,day=schedule(stops);
 before={date:plan.date,ids:stops.map(p=>p.id),times:day.rows.map(r=>r.arrive),end:day.end,start:startOf(),delays:JSON.stringify(plan.delays)};
}
function revise(update,{replace=false,label='',extra}={}){
 const assumed=zoneStays.has(plan.base)
 pushUndo(extra);
 remember();
 if(update.manual===null||Array.isArray(update.manual)&&!update.manual.includes(evidence.restaurants.find(f=>f.id===(update.mealId??plan.mealId))?.parent))update.mealId='';
 plan=replace?{...defaults,...update}:{...plan,pick:'',kept:null,again:null,...update};
 if(!replace&&!('from'in update))plan=onward(plan);
 persist();
 // A real stay chosen any way (settings, map, list) also ends the assumption on the trip's coming days.
 if(assumed&&!replace&&knownStay()&&changeDays(p=>zoneStays.has(p.base),()=>({base:plan.base})))persist()
 statusMessage((label?label+' · ':'')+changeText(),true);
}
// 1월 14일 (목)
const md=d=>{
 const day=Date.parse(d+'T00:00:00Z'),week=new Intl.DateTimeFormat(['ja-JP','ko-KR','en-GB','zh-CN'][lang],{weekday:'short',timeZone:'UTC'}).format(day),[m,n]=[+d.slice(5,7),+d.slice(8)];
 return lang===1?`${m}월 ${n}일 (${week})`:lang===2?`${week} ${n} ${new Intl.DateTimeFormat('en-GB',{month:'short',timeZone:'UTC'}).format(day)}`:`${m}月${n}日（${week}）`;
};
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
  const later=before.start!==startOf()||before.delays!==JSON.stringify(plan.delays);
  out.push(moved?clock(before.end)===clock(day.end)?tr('訪問先と終了時刻は同じ・途中の時刻が変わりました|방문지와 끝나는 시각은 같고 중간 시각만 바뀌었어요|Same stops and end time, times in between changed|地点和结束时间不变，只有中间时间有变化'):
    tr('訪問先は同じ・時刻が変わりました|방문지는 같고 시간이 바뀌었어요|Same stops, new times')+` (${clock(before.end)} → ${clock(day.end)})`:
   later?tr('予定に余裕があるため、時刻は変わりません|일정에 여유가 있어서 시각은 그대로예요|There is spare time in the plan, so the times stay|行程有余量，所以时间不变'):
   tr('訪問先と時刻は変わりません|방문지와 시간은 그대로예요|Stops and times unchanged'));
 }
 return out.join(' · ');
}
function summary(){
 return [ageLabel()+(plan.sibling>=0?' + '+ageText(plan.sibling):''),plan.buggy?tr('ベビーカー|유모차|Stroller|婴儿车'):'',plan.napMin?who(...napWords.name)+' '+plan.napAt:'',
  baseOf()?name(baseOf()):tr('宿は未定|숙소 미정|No stay yet|住宿未定'),plan.interest==='any'?'':tr(interests[plan.interest][0]),plan.area?tr(areas[plan.area]):'',plan.rain?tr('雨|비|Rain'):'',plan.short?tr('短め|짧게|Short'):'',plan.until?'→ '+plan.until:''].filter(Boolean).join(' · ');
}
// Open another date. A saved day comes back as it was; a new date starts from the family settings
// with a suggested route. Nothing is deleted, and past days are never moved to today.
function switchDay(date,family=plan){
 if(!validDate(date)||date===plan.date)return false;
 const found=days[date];
 revise(found?restore(found):leaveNow({...familyOf(family),date}),{replace:true,
  label:found?tr('保存した日程を開きました|저장한 일정을 불러왔어요|Opened saved day'):tr('新しい日の日程です|새 날짜 일정이에요|New day')});
 return true;
}
function applyFamily(form){
 const f=new FormData(form);
 const nick=f.get('nick').trim().slice(0,12)
 if(nick!==nickname){nickname=nick;writeLocal('guest.name',nick)}
 const update={rain:f.has('rain'),interest:f.get('interest'),until:f.get('until'),mustR:f.has('mustR'),mustN:f.has('mustN'),buggy:f.has('buggy'),walkOnly:f.has('walkOnly'),pause:f.has('pause'),play:f.has('play'),sibling:+f.get('sibling'),age:+f.get('age'),area:+f.get('area'),needs:f.getAll('need'),short:f.has('short'),
  napAt:f.get('napAt')||plan.napAt,napMin:+f.get('napMin'),feed:+f.get('feed'),base:f.get('base')};
 const start=f.get('start')||startOf();
 if(start!==startOf())Object.assign(update,setStart(start));
 // A flight can leave no time at all: that is a travel day, not a mistake.
 if(update.until&&update.until<=start&&!plan.flight){
  statusMessage(tr('帰着は出発より後にしてください|귀가 시각은 출발 이후로 설정하세요|Return must follow departure'))
  form.elements.until.value=plan.until;form.elements.start.value=startOf();return
 }
 if(update.area!==plan.area){update.focus='';update.manual=null}
 const kids=f.get('kids')==='1',changed=kids!==plan.kids;
 if(changed)Object.assign(update,kids?kidsStart():soloStart(update));
 else if(!kids)Object.assign(update,withoutKids(update));
 if(Object.keys(update).every(k=>String(update[k])===String(plan[k])))return;
 revise(update);if(changed)fillParty();render();
 // The form asks different things now.
 if(changed&&dialog.open){settingsView();dialog.querySelector('[name=kids]:checked').focus()}
}
function goToTrip(tab=0){
 view=tab;render();window.scrollTo(0,0);
}
matchMedia('(min-width:1024px)').addEventListener('change',()=>{if(entered||view===1)render()});
document.addEventListener('submit',e=>{
 e.preventDefault();applyFamily(e.target);dialog.close();goToTrip();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if(d.nextdate&&!days[d.nextdate]&&validDate(d.nextdate)){revise({date:d.nextdate,start:d.depart,from:'',flight:''});return goToTrip()}
 if(d.laterstart||'widearea'in d){revise(d.laterstart?setStart(d.laterstart):{area:0});return goToTrip()}
 if('settings'in d)return settingsView()
 if('appSettings'in d)return appSettings()
 if('nextQuestion'in d||'backQuestion'in d||'addSibling'in d||'start'in d)return questionAction(d)
 if(d.pick)return pickDate(d.pick)
 if(d.week)return turnWeeks(+d.week)
 if('sheetback'in d)return stepBack()
 if(homeKeys.some(k=>k in d))return homeAction(d)
 if(d.copyday)return copyDay(d.copyday)
 if(d.duplicate)return copyDay(d.duplicate,$('#copyDate'))
 if(d.dish)return mealDetails(d.dish)
 if(d.keep){
  if(bookmarks.has(d.keep))bookmarks.delete(d.keep)
  else bookmarks.add(d.keep)
  if(!writeLocal('bookmarks',[...bookmarks].join(',')))statusMessage(tr('保存できませんでした|저장을 완료하지 못했어요|Storage unavailable'))
  const item=byId(d.keep)||evidence.restaurants.find(f=>f.id===d.keep)
  document.querySelectorAll(`[data-keep="${item.id}"]`).forEach(b=>b.outerHTML=keepButton(item))
  if(view===2||view===1&&category==='hotel')render()
  return
 }
 if('addDate'in d){dayPanel=null;return addDate(d.addDate)}
 if('openDate'in d){const input=$('#tripDate');if(input.reportValidity())openDate(input.value);return}
 if('location'in d)return locationPanel()
 if('gps'in d)return locateOnce(btn)
 if('located'in d)return chooseLocation(d.located)
 if('postcard'in d)return postcard()
 if(d.tips)return travelTips(d.tips)
 if(d.note){
  const value=$('#memo').value.trim()
  const ok=writeLocal('note.'+d.note,value)
  if(ok)render()
  $('#noteState').textContent=tr(ok?'保存しました|저장했어요|Saved':'保存できませんでした|저장할 수 없어요|Storage unavailable')
  return
 }
 if('kids'in d)return kidAction(d)
 if('desk'in d)return desk(+d.desk)
 if('pickbase'in d)return pickBase(d.pickbase==='near')
 if('near'in d)return nearPanel()
 if('tostart'in d)return goBack()
 if(d.say){searchTerm=d.say;findGuide='';filter=category='all';pageNo=0;render();return window.scrollTo(0,0)}
 if('setpoint'in d){
  const id='pin:'+$('#coords').textContent
  if(!privatePoint(id))return
  if(d.setpoint)return setNear(id)
  dialog.close()
  if(!entered){plan.base=id;saveAsk();return render()}
  revise({base:id});return goToTrip()
 }
 if('staycheck'in d)return directory('hotel')
 if('zone'in d){chooseStay(d.zone);return render()}
 if(d.staycare){const k=d.staycare,n=stayPick.need;stayPick.need=n.includes(k)?n.filter(x=>x!==k):[...n,k];return render()}
 if(d.unwish){stayPick.wish=stayPick.wish.filter(x=>x!==d.unwish);return render()}
 if('staykept'in d){stayPick.kept=!stayPick.kept;return render()}
 if(d.directory)return directory(d.directory)
 if(d.page){pageNo+=Number(d.page);render();window.scrollTo(0,0);return}
 if(d.base){dialog.close();chooseStay(d.base);return goToTrip()}
 if('clearmeal'in d){revise({mealId:''});return render()}
 if(d.meal){
  const f=evidence.restaurants.find(x=>x.id===d.meal)
  const manual=recommend().stops.map(p=>p.id)
  if(!manual.includes(f.parent)){
   if(manual.length>=maxManual){dialog.querySelector('h2').textContent=tr('最大8か所|최대 8곳|Maximum 8 stops');dialog.scrollTop=0;return}
   manual.splice(Math.min(1,manual.length),0,f.parent)
  }
  dialog.close();revise({manual,assist:false,mealId:f.id});return goToTrip()
 }
 if('undo'in d){if(dialog.open)dialog.close();return undo()}
 if(d.done||d.undone){
  if(d.done&&btn.closest('.visitflow')&&!dayProgress().here)setHere(d.done)
  markVisit(d.done||d.undone,!!d.done);return render()
 }
 if(dayPanel&&dialog.contains(btn)&&!('close'in d)){
  if(d.delday&&'sure'in d){deleteDay(d.delday);dayPanel.confirm=null;render();return daysView()}
  if(d.delday){dayPanel.confirm=d.delday;return daysView()}
  if('keepday'in d){dayPanel.confirm=null;return daysView()}
 }
 if(d.day)return openDate(d.day)
 if('days'in d){if(!days[plan.date])persist();dayPanel={confirm:null};return daysView()}
 if('sharego'in d)return shareTrip();
 if('sharedapply'in d&&incoming){
  const p=incoming.plan;incoming=null;clearHash();dialog.close();entered=true;clearAsk();
  revise(p,{replace:true,label:tr('共有されたコースを適用しました|공유받은 일정을 적용했어요|Shared trip applied')});goToTrip();return;
 }
 if(['carryadd','carrynew','carrydrop','carryday','missedok'].some(k=>k in d)||'mine'in d&&incoming?.sample)return carryAction(d);
 if('sharedkeep'in d){dialog.close();statusMessage(tr('今の日程のままです|지금 일정을 유지했어요|Kept your trip'));return}
 if(d.append)return editRoute(d.append,true);
 if('edit'in d||'build'in d)return editRoute(d.build);
 // The places stay as they are; only the times change.
 if('breaks'in d){revise({play:!plan.play,kept:plan.kept,again:plan.again,pick:plan.pick});return render()}
 if('again'in d){revise({pick:''});return goToTrip()}
 if('auto'in d){revise({manual:null,omit:[],focus:''});goToTrip();return}
 if(draft&&dialog.contains(btn)&&!('close'in d))return editAction(d);
 if(sos&&dialog.contains(btn)&&!('close'in d)&&!d.place)return sosAction(d);
 if('tired'in d)return tiredAction(d.tired);
 if(d.show)return showCard(d.show);
 if('fromnow'in d){revise({manual:null,assist:false,omit:[],focus:'',delays:{},from:clock(nowJST())});return goToTrip(3)}
 if('delay'in d){
  const {stops,next,at,i}=tripNow()
  const target=!at&&next?'start':at?.id||''
  if(delayUntil>performance.now()&&delayTarget===target)return
  // Nobody has left yet: move the start. Otherwise stay longer at the current stop.
  if(!at&&next){
   const later=Math.max(mins(startOf())+15,plan.date===today?nowJST():0)
   if(later>=1440)return
   delayUntil=performance.now()+600;delayTarget=target
   revise(setStart(clock(later)));return render()
  }
  if(!at||i<0)return statusMessage(tr('訪問先を選択|방문지를 선택하세요|Select a stop'))
  const delay=(plan.delays[at.id]||0)+15
  if(delay>180)return statusMessage(tr('最大180分|최대 180분|Maximum 180 minutes'))
  delayUntil=performance.now()+600;delayTarget=target
  revise({manual:stops.map(p=>p.id),assist:false,delays:{...plan.delays,[at.id]:delay}})
  return render()
 }
 if('rain'in d){
  if(plan.rain){revise({rain:false});return render()}
  sos={need:'',message:''};return sosAction({need:'rain'})
 }
 if('findmap'in d){findMap=d.findmap==='1';return render()}
 if('sos'in d){sos={need:d.sos,message:''};return sosView()}
 if('share'in d)return shareInfo();
 if('summary'in d)return copyOut(daySummary(),copySummary,'下の文をコピーして送ってください。|아래 글을 복사해 보내 주세요.|Copy and send this text.|请复制下面的文字并发送。','要約をコピーしました|요약을 복사했어요|Summary copied|已复制摘要');
 if('tab'in d||'filter'in d){
  if(dialog.open)dialog.close();
  findGuide='';
  const facility=Object.hasOwn(tags,d.filter),isFind=view===1;
  pageNo=0;if(!isFind||!facility){category='all';searchTerm='';if(stayPick)stayPick.kept=false}
  view='tab'in d?+d.tab:1;
  if(view===3)openToday();
  if(isFind&&facility){
   const active=new Set(filter==='all'||filter==='course'?[]:filter);
   if(active.has(d.filter))active.delete(d.filter);else active.add(d.filter);
   filter=[...active].join('')||'all';
  }else if(isFind&&d.filter==='course'&&filter==='course')filter='all';
  else{filter=d.filter||'all';if(!isFind)findMap=filter==='course'}
  render();if(!isFind||!d.filter)window.scrollTo(0,0);
 }else if('reset'in d){
  revise(leaveNow({...plan.kids?defaults:soloStart(defaults),date:plan.date,...plan.flight&&{flight:plan.flight,start:plan.start,until:plan.until}}),{replace:true,label:tr('初期設定に戻しました|조건을 초기화했어요|Preferences reset')});
  render();if(dialog.open)settingsView();
 }
 else if('focus'in d||'unpin'in d){
  if(dialog.open)dialog.close();
  revise({manual:null,area:0,focus:d.focus&&d.focus!==plan.focus?d.focus:''});goToTrip();
 }else if('combine'in d&&filter!=='all'&&filter!=='course'){
  revise({manual:null,needs:[...filter],area:0,focus:''});goToTrip();
 }else if('next'in d){
  const i=choices.findIndex(o=>o.key===plan.pick);
  revise({pick:choices[(Math.max(0,i)+1)%choices.length].key});render();
  }else if(d.place)show(byId(d.place));
 else if('close'in d)dialog.close();
 else if(d.save){
  const id=d.save;
  if(saved.has(id))saved.delete(id);else{saved.add(id)}
  persist();
  if(view===2)render();
  else document.querySelectorAll('main [data-save="'+id+'"]').forEach(b=>{
   b.setAttribute('aria-pressed',saved.has(id));b.setAttribute('aria-label',heartTitle(id)+' · '+name(db[id]));
  });
  if(dialog.open&&current)show(current);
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
if(plan.date<today){const next=Object.keys(days).filter(d=>d>=today).sort()[0];plan=next?restore(days[next]):leaveNow({...familyOf(plan),date:today})}
if(entered)openToday();
const requestedHotel=lodgings.find(h=>h.id===new URLSearchParams(location.search).get('hotel'))
let pendingHotel=null
if(requestedHotel&&!location.hash&&plan.base!==requestedHotel.id){
 if(entered)pendingHotel=requestedHotel
 else plan={...plan,base:requestedHotel.id}
}
if(location.hash.startsWith('#p=')){
 try{incoming=readShared();ask.step=incoming.sample?0:1}
 catch{statusMessage(tr('リンクを読み込めませんでした|링크를 읽을 수 없어요|Could not read the link'));clearHash()}
}
// First paint waits for planner.js and pilot.js: 오늘 shows the packing list.
// One thing at a time: a shared day, then the hotel's link, then what a guide page sent. Values nobody knows are left out quietly.
const entry=new URLSearchParams(location.search),rawNeed=entry.get('need'),guideNeed=Object.hasOwn(guideNeeds,rawNeed)?rawNeed:'';
const needNow=guideNeed?guideNeeds[guideNeed].need||guideNeeds[guideNeed].filter:needLinks.find(k=>k===rawNeed);
dropEntry('need');
let openNeed='';
if(location.hash.startsWith('#p=')||incoming||requestedHotel)dropEntry('with','near');
else{
 const id=entry.get('with'),zone=zoneStays.get('zone:'+entry.get('near'));
 if(Object.hasOwn(db,id)&&!['medical','hotel'].includes(db[id].type))carry={focus:id};else dropEntry('with');
 if(zone&&!entered)plan={...plan,base:zone.id};
 else if(zone&&!realBase()&&plan.base!==zone.id)pendingZone=zone; // a real stay says more than an assumed one
 else dropEntry('near');
 if(sosNeeds[needNow])openNeed=needNow;
 else if(needNow){view=1;filter=needNow;findGuide=guideNeed} // stroller loans are a filter in Find
}
if(entered)clearAsk();
else if(!incoming&&!openNeed&&view===4)loadAsk();
document.addEventListener('DOMContentLoaded',()=>{
 render();
 if(incoming&&(entered||incoming.sample))sharedView();
 else if(openNeed){sos={need:openNeed,guide:guideNeed,message:''};sosView();showAnswer()} // only looks: it never switches the day to rain
});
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
  if(entered&&was==='preparing'&&!hadFirst&&cache==='ready'&&!dialog.open&&!$('#status').textContent)statusMessage(tr('オフライン準備完了 · インターネットがなくても開けます|오프라인 준비 완료 · 인터넷 없이도 열 수 있어요|Offline ready · Opens without internet'));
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
