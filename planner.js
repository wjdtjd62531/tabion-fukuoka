// Side menu (right drawer) and the personal planner: day agenda per date plus a packing checklist.
// Loaded after app.js; its document listeners use the capture phase so planner inputs never reach
// the trip form handlers in app.js (which treat any form change as a trip-setting change).
const plCats={
 visit:['pin','観光|관광·체험|Sightseeing|观光'],
 meal:['food','食事|식사|Meal|用餐'],
 move:['train','移動|이동|Travel|交通'],
 care:['bottle','授乳・休憩|수유·휴식|Feeding & rest|喂奶·休息'],
 stay:['home','宿|숙소|Stay|住宿'],
 etc:['info','その他|기타|Other|其他']
}
const plPacking={
 passport:'パスポート|여권|Passports|护照',
 card:'交通系ICカード|교통카드(IC 카드)|Transit IC card|交通IC卡',
 diaper:'おむつ|기저귀|Diapers|尿布',
 wipes:'おしりふき|물티슈|Wipes|湿巾',
 snack:'子どものおやつ・飲み物|아이 간식·음료|Kids’ snacks & drinks|儿童零食和饮料',
 meds:'常備薬・体温計|상비약·체온계|Medicine & thermometer|常备药和体温计',
 clothes:'着替え|여벌 옷|Spare clothes|备用衣物',
 carrier:'ベビーカー・抱っこひも|유모차·아기띠|Stroller or carrier|婴儿车或背带',
 charger:'充電器・モバイルバッテリー|충전기·보조배터리|Charger & power bank|充电器和充电宝'
}
const plDateRe=/^\d{4}-\d\d-\d\d$/,plTimeRe=/^([01]\d|2[0-3]):[0-5]\d$/
const plId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6)
// Stored data comes from this browser but may be old or edited: keep only well-formed entries.
function plLoad(){
 let o={}
 try{o=JSON.parse(localStorage.getItem('tabion.planner'))||{}}catch{}
 const items={}
 for(const [d,list] of Object.entries(o.items&&typeof o.items==='object'?o.items:{})){
  if(!validDate(d)||!Array.isArray(list))continue
  const clean=list.filter(i=>i&&typeof i.title==='string'&&i.title.trim()).slice(0,60).map(i=>({
   id:String(i.id||plId()),time:plTimeRe.test(i.time)?i.time:'',title:i.title.slice(0,60),
   cat:Object.hasOwn(plCats,i.cat)?i.cat:'etc',memo:typeof i.memo==='string'?i.memo.slice(0,200):'',done:!!i.done,src:typeof i.src==='string'?i.src:''}))
  if(clean.length)items[d]=clean
 }
 const checks=Array.isArray(o.checks)
  ?o.checks.filter(c=>c&&(Object.hasOwn(plPacking,c.key)||typeof c.text==='string'&&c.text.trim())).slice(0,80)
   .map(c=>({id:String(c.id||plId()),key:Object.hasOwn(plPacking,c.key)?c.key:'',text:Object.hasOwn(plPacking,c.key)?'':c.text.slice(0,60),done:!!c.done}))
  :Object.keys(plPacking).map(key=>({id:key,key,text:'',done:false}))
 return {items,checks}
}
let planner=plLoad(),plDate='',plTab='day',plEdit='',plRemoved=null
function plSave(){
 try{localStorage.setItem('tabion.planner',JSON.stringify(planner));return true}
 catch{statusMessage(tr('保存できませんでした|저장하지 못했어요|Couldn’t save|无法保存'));return false}
}
function plDay(d){
 const loc={ja:'ja-JP',ko:'ko-KR',en:'en-US',zh:'zh-CN'}[langs[lang]]
 return new Intl.DateTimeFormat(loc,{month:'short',day:'numeric',weekday:'short',timeZone:'UTC'}).format(Date.parse(d+'T00:00:00Z'))
}
// Timed plans first in clock order, then plans without a time in the order they were added.
const plSorted=d=>[...(planner.items[d]||[])].sort((a,b)=>(a.time||'99:99').localeCompare(b.time||'99:99'))
// The trip route for a date (the open day or a saved one) with its clock times.
function plTripRows(d){
 const src=d===plan.date?plan:days[d]
 if(!src)return []
 const keep=plan
 try{plan=restore({...src,date:d});return schedule(recommend().stops).rows.filter(r=>r.date===d)}
 catch{return []}
 finally{plan=keep}
}
const plTime=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
const plBar=(done,all)=>`<div class="plBar" role="progressbar" aria-label="${tr('進み具合|진행률|Progress|进度')}" aria-valuemin="0" aria-valuemax="${all||1}" aria-valuenow="${done}"><i style="width:${all?done/all*100:0}%"></i></div>`
function plannerView(){
 plDate||=plan.date
 const tabs=[['day','calendar','日程|일정|Schedule|日程'],['pack','bag','持ち物|준비물|Packing|行李清单']]
 return `<section class="planner"><div class="plHead"><div><small>${guestName()}${tr('さんの|님의|’s|的')}</small><h2>${icon('planner')}${tr('マイプランナー|내 플래너|My planner|我的计划')}</h2></div>
 <div class="segments plTabs" role="group" aria-label="${tr('表示|보기|View|视图')}">${tabs.map(([k,ic,t])=>`<button data-pl-tab="${k}" aria-pressed="${plTab===k}">${icon(ic)}${tr(t)}</button>`).join('')}</div></div>
 ${plTab==='day'?plDayView():plPackView()}</section>`
}
function plDayView(){
 const dates=[...new Set([plan.date,plDate,...Object.keys(days),...Object.keys(planner.items)])].filter(validDate).sort()
 const list=plSorted(plDate),done=list.filter(i=>i.done).length,edit=list.find(i=>i.id===plEdit)
 const have=new Set(list.map(i=>i.src)),fresh=plTripRows(plDate).filter(r=>!have.has('trip:'+r.p.id))
 const cat=k=>`<span class="plCat cat-${k}">${icon(plCats[k][0])}${tr(plCats[k][1])}</span>`
 return `<div class="plDates" role="group" aria-label="${tr('日付|날짜|Dates|日期')}">${dates.map(d=>{const n=(planner.items[d]||[]).length
  return `<button data-pl-date="${d}" aria-pressed="${d===plDate}">${plDay(d)}${n?`<b>${n}</b>`:''}</button>`}).join('')}
  <label class="plPick">${icon('plus')}<span>${tr('日付を追加|날짜 추가|Add date|添加日期')}</span><input type="date" id="plDateInput" min="2024-01-01" max="2099-12-31" value="${plDate}"></label></div>
 <div class="plSummary"><div><strong>${plDay(plDate)}</strong><span>${list.length?tr(`予定 ${list.length}件 · 完了 ${done}件|일정 ${list.length}개 · 완료 ${done}개|${list.length} plans · ${done} done|日程 ${list.length} 项 · 完成 ${done} 项`):tr('まだ予定がありません|아직 일정이 없어요|Nothing planned yet|还没有日程')}</span></div>${plBar(done,list.length)}</div>
 <div class="plForm${edit?' editing':''}" id="plForm"><h3>${edit?tr('予定を編集|일정 수정|Edit plan|编辑日程'):tr('予定を追加|새 일정 추가|Add a plan|添加日程')}</h3>
  <div class="plRow"><label class="field">${tr('時間|시간|Time|时间')}<input type="time" id="plTime" value="${edit?.time||''}"></label>
  <label class="field">${tr('種類|분류|Type|类别')}<select id="plCat">${Object.entries(plCats).map(([k,[,t]])=>`<option value="${k}" ${(edit?.cat||'visit')===k?'selected':''}>${tr(t)}</option>`).join('')}</select></label></div>
  <label class="field">${tr('内容|할 일|What|内容')}<input id="plTitle" maxlength="60" autocomplete="off" value="${escapeText(edit?.title||'')}" placeholder="${tr('例：水族館の近くでランチ|예: 수족관 근처에서 점심|e.g. Lunch near the aquarium|例如：在水族馆附近吃午饭')}"></label>
  <label class="field">${tr('メモ（任意）|메모 (선택)|Note (optional)|备注（可选）')}<textarea id="plMemo" maxlength="200" rows="2" placeholder="${tr('予約番号、集合場所など|예약 번호, 만날 장소 등|Booking number, meeting point…|预订号、集合地点等')}">${escapeText(edit?.memo||'')}</textarea></label>
  <p class="plError" id="plError" role="alert"></p>
  <div class="plActions">${edit?`<button type="button" data-pl-cancel>${tr('キャンセル|취소|Cancel|取消')}</button>`:''}<button type="button" class="primary" data-pl-add>${edit?icon('check')+tr('保存|저장|Save|保存'):icon('plus')+tr('追加|추가|Add|添加')}</button></div></div>
 ${visitAlerts(fresh)}
 ${fresh.length?`<button class="plImport" data-pl-import>${icon('route')}<span><b>${tr('旅のプランから取り込む|여행 일정에서 불러오기|Add from my trip|从行程导入')}</b><small>${fresh.map(r=>name(r.p)).slice(0,3).join(' · ')}${fresh.length>3?' +'+(fresh.length-3):''}</small></span>${icon('chevron')}</button>`:''}
 ${list.length?`<ol class="plList">${list.map(i=>`<li class="${i.done?'done':''}">
  <button class="plCheck" data-pl-done="${i.id}" aria-pressed="${i.done}" aria-label="${tr('完了|완료|Done|完成')} · ${escapeText(i.title)}">${icon('check')}</button>
  <div class="plBody"><div class="plMeta"><span class="plClock">${i.time||tr('時間未定|시간 미정|Any time|时间待定')}</span>${cat(i.cat)}</div><b>${escapeText(i.title)}</b>${i.memo?`<p>${escapeText(i.memo)}</p>`:''}</div>
  <div class="plTools"><button data-pl-edit="${i.id}" aria-label="${tr('編集|수정|Edit|编辑')} · ${escapeText(i.title)}">${icon('edit')}</button><button data-pl-del="${i.id}" aria-label="${tr('削除|삭제|Delete|删除')} · ${escapeText(i.title)}">${icon('trash')}</button></div></li>`).join('')}</ol>`
 :`<div class="plEmpty">${mascot()}<p>${tr('時間と内容を入れて、この日の予定をまとめましょう。|시간과 할 일을 적어 이 날의 일정을 정리해 보세요.|Add a time and a task to organise this day.|填写时间和内容，整理这一天的日程。')}</p></div>`}`
}
function plPackView(){
 const c=planner.checks,done=c.filter(x=>x.done).length
 return `<div class="plSummary"><div><strong>${tr('旅の持ち物|여행 준비물|Packing list|旅行物品')}</strong><span>${done} / ${c.length}</span></div>${plBar(done,c.length)}</div>
 <div class="plAddRow"><input id="plItem" maxlength="60" autocomplete="off" aria-label="${tr('持ち物を追加|준비물 추가|Add an item|添加物品')}" placeholder="${tr('持ち物を追加|준비물 추가|Add an item|添加物品')}"><button type="button" class="primary" data-pl-item>${icon('plus')}${tr('追加|추가|Add|添加')}</button></div>
 <ul class="plChecks">${c.map(x=>`<li class="${x.done?'done':''}"><label><input type="checkbox" data-pl-check="${x.id}" ${x.done?'checked':''}><span>${x.key?tr(plPacking[x.key]):escapeText(x.text)}</span></label>
  <button data-pl-drop="${x.id}" aria-label="${tr('削除|삭제|Delete|删除')} · ${x.key?tr(plPacking[x.key]):escapeText(x.text)}">${icon('close')}</button></li>`).join('')}</ul>
 ${done?`<button class="plReset" data-pl-uncheck>${icon('reset')}${tr('チェックをすべて外す|체크 모두 해제|Clear all checks|全部取消勾选')}</button>`:''}`
}
function plRefresh(focus){
 const box=$('.planner');if(!box)return
 box.outerHTML=plannerView()
 if(focus)$(focus)?.focus({preventScroll:true})
}
function openPlanner(){
 plDate=plan.date;plEdit=''
 if(menu.open)menu.close()
 if(dialog.open)dialog.close()
 view=5;render();window.scrollTo(0,0);$('main').scrollTop=0
}
function plSubmit(){
 const title=$('#plTitle').value.trim(),time=$('#plTime').value,cat=$('#plCat').value,memo=$('#plMemo').value.trim()
 if(!title){$('#plError').textContent=tr('内容を入力してください|할 일을 입력해 주세요|Enter what you’ll do|请输入内容');$('#plTitle').focus();return}
 const list=planner.items[plDate]||=[]
 const item=list.find(i=>i.id===plEdit)
 if(item)Object.assign(item,{title,time,cat,memo})
 else if(list.length>=60)return statusMessage(tr('1日60件まで|하루 60개까지 추가할 수 있어요|Up to 60 per day|每天最多 60 项'))
 else list.push({id:plId(),title,time,cat,memo,done:false,src:''})
 if(!plSave())return
 statusMessage(tr(item?'予定を更新しました|일정을 수정했어요|Plan updated|已更新日程':'予定を追加しました|일정을 추가했어요|Plan added|已添加日程'))
 plEdit='';plRefresh('#plTitle')
}
function plAction(d){
 if(d.plTab){plTab=d.plTab;plEdit='';return plRefresh(`[data-pl-tab="${plTab}"]`)}
 if(d.plDate){plDate=d.plDate;plEdit='';return plRefresh(`[data-pl-date="${plDate}"]`)}
 if('plAdd'in d)return plSubmit()
 if('plCancel'in d){plEdit='';return plRefresh('#plTitle')}
 const list=planner.items[plDate]||[]
 if(d.plDone){const i=list.find(x=>x.id===d.plDone);if(i){i.done=!i.done;plSave()}return plRefresh(`[data-pl-done="${d.plDone}"]`)}
 if(d.plEdit){plEdit=d.plEdit;plRefresh('#plTitle');return $('#plForm').scrollIntoView({block:'center'})}
 if(d.plDel){
  const at=list.findIndex(x=>x.id===d.plDel);if(at<0)return
  plRemoved={date:plDate,at,item:list.splice(at,1)[0]}
  if(!list.length)delete planner.items[plDate]
  if(plEdit===d.plDel)plEdit=''
  plSave();plRefresh('#plTitle')
  statusMessage(tr('予定を削除しました|일정을 삭제했어요|Plan deleted|已删除日程'))
  const b=document.createElement('button');b.dataset.plRestore='';b.textContent=tr(undoLabel);$('#status').append(b)
  return
 }
 if('plRestore'in d){
  if(!plRemoved)return
  const {date,at,item}=plRemoved;plRemoved=null;(planner.items[date]||=[]).splice(at,0,item);plSave()
  $('#status').textContent='';plDate=date;return plRefresh()
 }
 if('plImport'in d){
  const have=new Set(list.map(i=>i.src)),rows=plTripRows(plDate).filter(r=>!have.has('trip:'+r.p.id))
  const target=planner.items[plDate]||=[]
  let n=0
  for(const r of rows)if(target.length<60){target.push({id:plId(),title:name(r.p),time:plTime(r.arrive),cat:'visit',memo:`〜 ${plTime(r.leave)}`,done:false,src:'trip:'+r.p.id});n++}
  plSave();statusMessage(tr(`${n}件を取り込みました|${n}곳을 불러왔어요|Added ${n} stops|已导入 ${n} 处`));return plRefresh()
 }
 if('plItem'in d){
  const input=$('#plItem'),text=input.value.trim()
  if(!text)return input.focus()
  if(planner.checks.length>=80)return statusMessage(tr('80件まで|80개까지 추가할 수 있어요|Up to 80 items|最多 80 项'))
  planner.checks.push({id:plId(),key:'',text,done:false});plSave();return plRefresh('#plItem')
 }
 if(d.plDrop){planner.checks=planner.checks.filter(x=>x.id!==d.plDrop);plSave();return plRefresh('#plItem')}
 if('plUncheck'in d){planner.checks.forEach(x=>x.done=false);plSave();return plRefresh('#plItem')}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const d=btn.dataset
 if('menu'in d){e.stopImmediatePropagation();return openMenu()}
 if('planner'in d){e.stopImmediatePropagation();return openPlanner()}
 if(Object.keys(d).some(k=>/^pl[A-Z]/.test(k))){e.stopImmediatePropagation();plAction(d)}
},true)
document.addEventListener('change',e=>{
 const t=e.target
 if(!t.closest?.('.planner'))return
 e.stopImmediatePropagation()
 if(t.id==='plDateInput'&&validDate(t.value)){plDate=t.value;plEdit='';return plRefresh(`[data-pl-date="${plDate}"]`)}
 if(t.dataset.plCheck){const c=planner.checks.find(x=>x.id===t.dataset.plCheck);if(c){c.done=t.checked;plSave()}plRefresh(`[data-pl-check="${t.dataset.plCheck}"]`)}
},true)
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.isComposing)return
 if(['plTitle','plTime'].includes(e.target.id)){e.preventDefault();plSubmit()}
 if(e.target.id==='plItem'){e.preventDefault();plAction({plItem:''})}
})

// Right drawer: easy to reach with the right thumb, next to the language and points controls.
const menu=document.createElement('dialog')
menu.className='drawer';menu.id='menu';menu.setAttribute('aria-labelledby','menuTitle')
document.body.append(menu)
function menuView(){
 const item=(attrs,ic,label)=>`<button ${attrs}>${icon(ic)}<span>${tr(label)}</span></button>`
 return `<div class="drawerIn"><div class="top"><h2 id="menuTitle">${tr('メニュー|전체 메뉴|Menu|菜单')}</h2><button data-menu-close aria-label="${tr('閉じる|닫기|Close|关闭')}">${icon('close')}</button></div>
 <div class="drawerUser">${mascot()}<div><b>${guestName()}${tr('さん|님||')}</b><small>${tr('ゲスト · この端末に保存|게스트 · 이 기기에 저장돼요|Guest · saved on this device|访客 · 保存在本设备')}</small></div><button data-wallet>★ ${earned.size*10} P</button></div>
 <button class="drawerPlanner" data-planner>${icon('planner')}<span><b>${tr('マイプランナー|내 플래너|My planner|我的计划')}</b><small>${tr('日ごとの予定と持ち物をまとめる|날짜별 일정과 준비물을 한곳에 정리|Plans by day and a packing list|按日期整理日程和物品')}</small></span>${icon('chevron')}</button>
 <h3>${tr('旅行|여행|Trip|行程')}</h3><div class="drawerList">
 ${item('data-tab="3"','home','ホーム|홈|Home|首页')}${item('data-mode="plan"','route','旅の計画|여행 계획|Plan a trip|规划行程')}${item('data-mode="today"','check','旅の当日|여행 당일|Trip day|出行当天')}
 ${item('data-days','calendar','日付ごとの日程|날짜별 일정 관리|Trips by date|按日期管理')}${item('data-tab="1"','map','地図・施設|지도·시설|Map & facilities|地图和设施')}${item('data-tab="2"','heart','保存した場所|저장한 장소|Saved places|已收藏')}</div>
 <h3>${tr('探す|찾아보기|Explore|探索')}</h3><div class="drawerList">
 ${item('data-portal="hotel"','home','子連れの宿|아이와 묵을 숙소|Family stays|亲子住宿')}${item('data-portal="food"','food','子連れの食事|아이와 갈 식당|Family meals|亲子餐厅')}
 ${item('data-local','calendar','地域イベント|지역 행사|Local events|本地活动')}${item('data-kids="home"','heart','子どもと行き先選び|아이와 장소 고르기|Pick places with kids|和孩子一起选')}</div>
 <h3>${tr('サポート|도움|Help|帮助')}</h3><div class="drawerList">
 ${item('data-task="note"','edit','旅のメモ|내 여행 메모|Travel notes|旅行笔记')}${item('data-desk','care','お願いカード|직원 요청 카드|Ask staff|求助卡')}
 ${item('data-directory="medical"','sos','医療案内|진료 안내|Medical help|医疗信息')}${item('data-guide','info','この画面の使い方|이 화면 사용법|How to use this screen|本页使用方法')}</div>
 <div class="drawerList">${item('data-tools','info','利用案内・データ管理|이용 안내 및 데이터 관리|Help & local data|使用说明与数据管理')}<button data-layout>${icon('map')}${tr(pcPage?'モバイル版|모바일 화면|Mobile view|手机版':'PC版|PC 화면|Desktop view|电脑版')}</button></div>
 <button class="drawerOut" data-logout>${icon('logout')}${tr('開始画面へ（データ保持）|시작 화면으로 · 저장 유지|Start screen · keep data|返回首页并保留数据')}</button></div>`
}
function openMenu(){menu.innerHTML=menuView();menu.showModal();menu.querySelector('.drawerPlanner').focus()}
menu.addEventListener('click',e=>{
 if(e.target===menu){e.stopImmediatePropagation();return menu.close()}
 const btn=e.target.closest('button');if(!btn)return
 const d=btn.dataset
 if('menuClose'in d){e.stopImmediatePropagation();return menu.close()}
 if('logout'in d){
  e.stopImmediatePropagation();menu.close()
  try{sessionStorage.removeItem('tabion.entered')}catch{}
  entered=false;view=4;render();window.scrollTo(0,0);return
 }
 if('planner'in d)return
 menu.close()
},true)
menu.addEventListener('close',()=>$('.menubtn')?.focus({preventScroll:true}))
tutorials.planner=[
 ['.plTabs','日程と持ち物|일정과 준비물|Plans and packing|日程和物品','日ごとの予定と持ち物リストを切り替えます。|날짜별 일정과 준비물 목록을 오가며 정리해요.|Switch between your day plans and the packing list.|在日程和物品清单之间切换。'],
 ['.plDates','日付を選ぶ|날짜 고르기|Pick a date|选择日期','旅の日付ごとに予定を分けて保存します。|여행 날짜마다 일정이 따로 저장돼요.|Each trip date keeps its own plans.|每个日期分别保存日程。'],
 ['#plForm','予定を追加|일정 추가|Add plans|添加日程','時間と内容を入れると時間順に並びます。|시간과 할 일을 넣으면 시간순으로 정리돼요.|Plans are sorted by time automatically.|按时间自动排序。'],
 ['.plImport','旅のプランから|여행 일정에서|From your trip|从行程导入','おすすめ日程の訪問先をまとめて取り込めます。|추천 일정의 방문지를 한 번에 가져올 수 있어요.|Bring in the stops from your trip plan in one tap.|一键导入行程中的地点。']
]
lessons.push(['.menubtn','メニュー|전체 메뉴|Menu|菜单','プランナーやすべての機能はここから開けます。|플래너와 모든 기능을 여기서 열 수 있어요.|Open the planner and every feature from here.|在这里打开计划和所有功能。'])
