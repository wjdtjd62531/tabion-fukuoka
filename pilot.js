// Only these three public backup sections are portable. Private coordinates are opt-in.
const portableKey=k=>/^tabion\.(v1|planner|guest\.name|color|mode|bookmarks|seen|note\..+|reward\.[a-z0-9_-]+|stars\.[a-z0-9_-]+\.\d{4}-\d\d-\d\d)$/i.test(k)
const localSnapshot=()=>Object.fromEntries(Object.keys(localStorage).filter(portableKey).map(k=>[k,localStorage.getItem(k)]))
const backupLimit=4*1024*1024
function makeBackup(personal=false){
 const data=localSnapshot()
 if(!personal){
  delete data['tabion.guest.name']
  for(const k of Object.keys(data))if(k.startsWith('tabion.note.pin:'))delete data[k]
  if(data['tabion.v1'])data['tabion.v1']=JSON.stringify(JSON.parse(data['tabion.v1']),(k,v)=>k==='base'&&privatePoint(v)?'':v)
 }
 return {app:'tabion-fukuoka',version:1,created:new Date().toISOString(),personal,data}
}
function parseBackup(raw){
 const check=ok=>{if(!ok)throw Error('Invalid or incompatible TABION backup')}
 const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
 const ident=v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v)
 const place=v=>ident(v)&&Object.hasOwn(db,v)
 const dated=o=>obj(o)&&Object.keys(o).length<=730&&Object.keys(o).every(validDate)
 const list=(a,n,fn)=>Array.isArray(a)&&a.length<=n&&a.every(fn)
 const str=(v,n)=>typeof v==='string'&&v.length<=n
 check(new Blob([raw]).size<=backupLimit)
 const b=JSON.parse(raw)
 check(b?.app==='tabion-fukuoka'&&b.version===1&&typeof b.personal==='boolean'&&Number.isFinite(Date.parse(b.created))&&obj(b.data)&&Object.keys(b.data).length<=1500)
 check(typeof b.data['tabion.v1']==='string')
 function checkedPlan(v){
  check(obj(v)&&validDate(v.date))
  const p=sanitize(v)
  for(const [key,val] of Object.entries(v)){
   if(val===null||val===''&&key==='until')continue
   check(Object.hasOwn(p,key)&&JSON.stringify(p[key])===JSON.stringify(val))
  }
  check(!privatePoint(p.base)||b.personal)
  return p
 }
 function checkDays(o){
  check(dated(o))
  return Object.fromEntries(Object.entries(o).map(([k,v])=>{check(k===v.date);return [k,checkedPlan(v)]}))
 }
 function checkProgress(o){
  check(dated(o))
  for(const x of Object.values(o))check(obj(x)&&list(x.done??[],150,place)&&(!x.here||place(x.here)))
  return o
 }
 const safe={}
 for(const [key,v] of Object.entries(b.data)){
  check(portableKey(key)&&typeof v==='string')
  if(key==='tabion.v1'){
   const x=JSON.parse(v)
   check(obj(x)&&langs.includes(x.lang)&&list(x.saved,200,place)&&['plan','today'].includes(x.mode))
   check(list(x.undo??[],10,u=>obj(u)))
   const undo=(x.undo||[]).map(u=>({plan:checkedPlan(u.plan),days:checkDays(u.days),progress:checkProgress(u.progress||{})}))
   safe[key]=JSON.stringify({plan:checkedPlan(x.plan),days:checkDays(x.days),saved:x.saved,progress:checkProgress(x.progress),mode:x.mode,lang:x.lang,undo})
   continue
  }
  if(key==='tabion.planner'){
   const x=JSON.parse(v)
   check(obj(x)&&dated(x.items)&&list(x.checks,80,t=>obj(t)&&ident(t.id)&&typeof t.done==='boolean'&&(Object.hasOwn(plPacking,t.key)&&typeof t.key==='string'||str(t.text,60)&&t.text.trim())))
   for(const items of Object.values(x.items))check(list(items,60,t=>obj(t)&&ident(t.id)&&str(t.title,60)&&t.title.trim()&&str(t.memo,200)&&typeof t.done==='boolean'&&typeof t.cat==='string'&&Object.hasOwn(plCats,t.cat)&&typeof t.time==='string'&&(!t.time||plTimeRe.test(t.time))&&typeof t.src==='string'&&(!t.src||t.src.startsWith('trip:')&&place(t.src.slice(5)))))
  }else if(key==='tabion.guest.name')check(b.personal&&str(v,12))
  else if(key==='tabion.color')check(Object.hasOwn(colors,v))
  else if(key==='tabion.mode')check(Object.hasOwn(modes,v))
  else if(key==='tabion.seen')check(/^[a-z,]{0,80}$/.test(v))
  else if(key==='tabion.bookmarks')check(!v||v.split(',').every(id=>ident(id)&&(byId(id)||evidence.restaurants.some(f=>f.id===id))))
  else if(key.startsWith('tabion.note.')){
   const id=key.slice(12)
   check(str(v,360)&&(ident(id)&&byId(id)||b.personal&&privatePoint(id)))
  }else if(key.startsWith('tabion.reward.'))check(v==='1'&&['save','note','visit'].includes(key.slice(14)))
  else check(key.startsWith('tabion.stars.')&&list(JSON.parse(v),150,place))
  safe[key]=v
 }
 return safe
}
function replaceLocal(next){
 const before=localSnapshot()
 try{
  for(const k of Object.keys(before))localStorage.removeItem(k)
  for(const [k,v] of Object.entries(next))localStorage.setItem(k,v)
 }catch(error){
  for(const k of Object.keys(next))if(!(k in before))localStorage.removeItem(k)
  for(const [k,v] of Object.entries(before))if(localStorage.getItem(k)!==v)localStorage.setItem(k,v)
  throw error
 }
}
const toolTitle='利用案内・データ管理|이용 안내 및 데이터 관리|Help & local data|使用说明与数据管理'
const fileError='ファイルや空き容量を確認してください|파일 형식·장소 ID·저장 공간을 확인하세요|Check file format, place IDs and free space|请检查文件、地点编号与剩余空间'
function toolsView(){
 const copy=[
 'アカウントは不要です。名前、旅行条件、宿、日程、メモ、保存場所、進捗、スタンプ、持ち物はこのブラウザに保存します。開始画面に戻っても残ります。同期はありません。長期間の未使用やデータ消去で失われる場合があります。|계정 없이 이 브라우저에 닉네임, 가족 조건, 숙소, 일정, 메모, 저장 장소, 진행 기록, 스탬프와 준비물을 저장해요. 시작 화면으로 돌아가도 유지돼요. 자동 동기화는 없으며 장기 미사용이나 브라우저 데이터 삭제로 사라질 수 있어요.|No account or sync. This browser stores your nickname, family settings, stay, routes, notes, saved places, progress, stars and packing list. Returning to the start screen keeps them. Clearing browser data or long inactivity can remove them.|无需账户，不自动同步。昵称、家庭设置、住宿、行程、笔记、收藏、进度、星星和行李清单保存在本浏览器。返回首页不会删除。清理数据或长期不用可能导致丢失。',
 '現在地は許可後に端末で近くの場所を探すために使用。手動ピンは保存され、経路を開くと出発地・目的地（ピンを含む）がGoogleに渡ります。|위치 권한을 허용하면 기기에서 가까운 장소를 찾아요. 직접 찍은 핀은 저장되며 길찾기를 열면 출발지와 목적지(핀 포함)가 Google에 전달돼요.|With permission, GPS is used locally for nearby suggestions. Manual pins are saved. Opening directions sends the origin and destination, including any pin, to Google.|授权后在本机使用定位查找附近地点。手动标记会保存，打开导航会将起点和终点（包括标记）发送给 Google。',
 '共有リンクには日付、宿、訪問順、年齢層、授乳・昼寝や移動条件が含まれます。個人ピン、メモ、名前、他の日程、訪問記録は含みません。|일정 링크는 날짜, 등록 숙소, 경로, 연령대, 수유·낮잠 및 이동 조건을 공유해요. 개인 핀, 메모, 이름, 다른 날짜와 방문 기록은 제외해요.|Trip links include the date, listed stay, stops, age groups, feed, nap and travel settings. They exclude pins, notes, names, other dates and visit history.|分享链接包含日期、登记的住宿、路线、年龄段、喂奶、午睡和出行设置，不含个人标记、笔记、昵称、其他日期和到访记录。',
 'オフライン準備後は保存済み地図と日程が利用できます。外部経路や最新情報には通信が必要です。営業時間、空き、段差、乗換、船の運航は当日確認してください。|오프라인 준비 후 일정과 내장 지도를 쓸 수 있어요. 외부 길찾기와 최신 정보 확인에는 인터넷이 필요해요. 영업시간, 재고, 단차, 환승, 선박 운항은 당일 확인하세요.|After offline setup, itineraries and built-in maps work locally. Live information and external directions need internet. Check hours, stock, steps, transfers and ferries on the day.|离线准备完成后可使用行程与内置地图。外部导航与最新信息需要联网。营业时间、库存、台阶、换乘与航班请当天确认。'
 ]
 familyDialog(tr(toolTitle),`<div class="dataTools">${copy.map(v=>'<p>'+tr(v)+'</p>').join('')}
 <hr><p>${tr('メモを含む未暗号化ファイル。共有に注意。|메모를 포함한 암호화되지 않은 파일입니다. 공유에 주의하세요.|Unencrypted file including notes. Keep it private.|含笔记的未加密文件，请妥善保管。')}</p>
 <label><input type="checkbox" id="personal"> ${tr('名前と個人ピンも含む|닉네임·개인 핀 및 핀 메모 포함|Include nickname, pins and pin notes|包含昵称、个人标记及其笔记')}</label>
 <button data-export>${tr('バックアップ保存|백업 파일 저장|Download backup|下载备份')}</button>
 <label>${tr('復元するファイル（4 MBまで）|복원할 파일 선택 · 최대 4MB|Restore file up to 4 MB|选择恢复文件，最大4MB')}<input type="file" accept=".json,application/json" id="restoreFile"></label>
 <div role="status" id="fileStatus"></div>
 <button class="danger" data-clearask>${tr('この端末のデータを削除|이 기기의 TABION 데이터 삭제|Delete local TABION data|删除本机 TABION 数据')}</button></div>`)
}
// Built from assets.json, the same list the rights gate checks (research/assets.mjs).
const creditsTitle='出典と利用条件|출처와 이용 조건|Sources & terms|来源与使用条件'
const creditText={
 photo:'写真|사진|Photos|照片',map:'地図画像|지도 이미지|Map images|地图图片',logo:'ロゴ|로고|Logo|标志',icon:'アイコン|아이콘|Icons|图标',illustration:'イラスト・案内画像|그림·안내 이미지|Artwork|插图',font:'書体|글꼴|Fonts|字体',
 no_overlay:'重ね表示なし|위에 겹치지 않기|No overlay|不叠加内容',no_text:'文字入れなし|글자 넣지 않기|No added text|不添加文字',no_recolor:'色補正なし|색 바꾸지 않기|No recolouring|不调整颜色',
 ask:'商用利用は要確認|상업적 이용은 확인 필요|Ask before commercial use|商业使用须确认',unknown:'商用利用の可否は未確認|상업적 이용 가능 여부 미확인|Commercial use not confirmed|商业使用未确认',
 ai:'生成AIの使用は未確認|생성형 AI 사용 여부 미확인|Use of generative AI not confirmed|是否使用生成式 AI 未确认',
 '앱에 쓰는 글자만 남김':'アプリで使う文字のみ収録|앱에 쓰는 글자만 남김|Subset to the characters used here|仅保留应用所用字符',
 'research/og.py로 로고와 문구를 합성':'ロゴと文字から作成|로고와 글자로 만듦|Made from the logo and text|由标志和文字制作',
 'WebP로 변환·크기 조정':'WebPに変換・サイズ変更|WebP로 변환·크기 조정|Converted to WebP and resized|转换为 WebP 并调整尺寸'
}
async function creditsView(){
 familyDialog(tr(creditsTitle),`<div class="dataTools assetCredits"><p role="status">${tr('読み込み中です。|불러오는 중이에요.|Loading.|正在加载。')}</p></div>`)
 const box=dialog.querySelector('.assetCredits')
 const known=v=>v&&v!=='unknown',link=(url,text)=>known(url)?`<a href="${escapeText(url)}" target="_blank" rel="noopener">${escapeText(text)}</a>`:escapeText(text)
 let list
 try{const r=await fetch('assets.json');if(!r.ok)throw Error(r.status);list=await r.json()}
 catch{box.innerHTML=`<p role="status">${tr('読み込めませんでした。接続後にもう一度開いてください。|불러오지 못했어요. 인터넷에 연결한 뒤 다시 열어 주세요.|Could not load. Connect to the internet and open this again.|加载失败，请联网后重新打开。')}</p>`;return}
 const row=a=>`<article><b>${a.kind==='photo'?name(byId(a.place)):escapeText(a.title)}</b>
 <p>${link(a.source_url,known(a.credit)?a.credit:known(a.author)?a.author:tr(unmatched))} · ${link(a.license_url,known(a.license)?a.license:tr('利用条件|이용 조건|Terms|使用条件')+' '+tr(unmatched))}</p>
 <small>${[known(a.changes)&&a.changes!=='none'&&(creditText[a.changes]?tr(creditText[a.changes]):escapeText(a.changes)),...a.restrictions.map(r=>tr(creditText[r])),a.commercial!=='ok'&&tr(creditText[a.commercial]),a.ai_generated==='unknown'&&tr(creditText.ai)].filter(Boolean).join(' · ')}</small></article>`
 const hosts=[...new Set(evidence.added.map(p=>new URL(p.geo).hostname))].sort()
 const osm=link('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors · ODbL')
 box.innerHTML=['photo','map','font','logo','icon','illustration'].map(k=>`<h3>${tr(creditText[k])}</h3>${list.filter(a=>a.kind===k).map(row).join('')}`).join('')+
 `<h3>${tr('地図と経路|지도와 길찾기|Maps and routing|地图与路线')}</h3>
 <article><b>${tr('地図データ|지도 데이터|Map data|地图数据')}</b><p>${link('https://openfreemap.org/','OpenFreeMap')} · ${link('https://openmaptiles.org/','© OpenMapTiles')} · ${osm}</p></article>
 <article><b>${tr('徒歩の距離と時間|도보 거리와 시간|Walking distance and time|步行距离与时间')}</b><p>${link('https://project-osrm.org/','OSRM')} · ${osm}</p></article>
 <article><b>${tr('公園の遊び場・ベンチ・トイレ|공원 놀이터·벤치·화장실|Playgrounds, benches and toilets|公园游乐场、长椅与卫生间')}</b><p>${osm} · ${evidence.nearby.at}</p></article>
 <article><b>${tr('外部の経路案内|외부 길찾기|External directions|外部导航')}</b><p>${link('https://www.google.com/maps','Google Maps')}</p></article>
 <article><b>${tr('地図の表示|지도 표시 도구|Map viewer|地图显示工具')}</b><p>${link('https://leafletjs.com/','Leaflet 1.9.4')} · BSD 2-Clause</p></article>
 <h3>${tr('場所の情報|장소 정보|Place data|地点信息')}</h3>
 <article><b>${tr('設備・営業時間|시설·운영시간|Facilities and hours|设施与营业时间')}</b><p>${tr('各施設の公式・公開情報です。出典と確認日は詳細にあります。|각 시설의 공식·공개 안내예요. 출처와 확인일은 장소 상세에 있어요.|From official and public pages. Each place lists its source and check date.|来自各设施的官方和公开信息，来源与确认日期见详情。')}</p></article>
 <article><b>${tr('祝日|공휴일|Public holidays|节假日')}</b><p>${link(evidence.calendar.holidays.source,new URL(evidence.calendar.holidays.source).hostname)}</p></article>
 <article><b>${tr('追加した場所の座標|추가 장소의 좌표|Coordinates of added places|新增地点的坐标')}</b><p>${hosts.map(escapeText).join(' · ')}</p></article>`
}
function confirmLocal(data){
 const restoring=!!data
 const x=restoring?JSON.parse(data['tabion.v1']):null
 const description=restoring?tr('このブラウザの全旅程・メモ・設定を置換します。|이 브라우저의 기존 일정·메모·설정을 모두 교체합니다. 백업에서 제외한 항목도 지워집니다.|Replace all local TABION data, including items omitted from the backup.|将替换全部本机数据，包括未备份的项目。'):tr('全旅程・メモ・設定・スタンプを削除します。地図キャッシュは残ります。|이 브라우저의 TABION 일정·플래너·메모·설정·스탬프를 삭제합니다. 오프라인 앱과 지도 캐시는 유지됩니다.|Delete TABION plans, planner, notes, settings and stars. Offline assets remain.|删除行程、计划、笔记、设置和星星，保留离线资源。')
 familyDialog(tr(toolTitle),`<div class="dataTools"><p>${description}</p>${x?`<b>${md(x.plan.date)} · ${Object.keys(x.days).length} ${tr('日分|일분|days|天')} · ${x.saved.length} ${tr('保存場所|저장 장소|saved places|个收藏')}</b>`:''}
 <p>${tr('他のタブを閉じてください。元に戻せません。|다른 탭을 닫고 진행하세요. 되돌릴 수 없습니다.|Close other tabs first. This cannot be undone.|请先关闭其他标签页，此操作无法撤销。')}</p>
 <button data-tools>${tr('取消|취소|Cancel|取消')}</button><button class="danger" id="confirmLocal">${tr(restoring?'置換して復元|교체 및 복원|Replace and restore|替换并恢复':'削除|삭제|Delete|删除')}</button><div role="status"></div></div>`)
 $('#confirmLocal').onclick=()=>{
  try{
   replaceLocal(data||{})
   keepNear('');clearAsk()
   location.replace(location.pathname+'?lang='+(x?.lang||langs[lang]))
   // A same-document URL may not trigger navigation.
   setTimeout(()=>location.reload(),300)
  }catch{dialog.querySelector('[role=status]').textContent=tr(fileError)}
 }
}
function correction(p){
 const labels=['営業時間|운영시간|Hours|营业时间','休館|휴관|Closure|休馆',tags.n,tags.d,tags.s,labelsAccess,tags.r,labelsMeal,'位置|위치|Location|位置','その他|기타|Other|其他']
 familyDialog(name(p),`<div class="dataTools"><p>${tr('送り先はまだありません。今は文面のコピーだけできます。自動では送信されません。個人情報は書かないでください。|아직 신고를 받는 곳이 없어요. 지금은 문구만 복사할 수 있어요. 자동으로 보내지 않아요. 개인정보는 적지 마세요.|There is nowhere to send reports yet. For now you can only copy the text. Nothing is sent. Leave out personal details.|目前还没有接收反馈的渠道。现在只能复制文字。不会自动发送。请勿填写个人信息。')}</p>
 <label>${tr('項目|항목|Issue|项目')}<select id="reason">${labels.map(k=>'<option>'+tr(k)+'</option>').join('')}</select></label>
 <label>${tr('確認日|확인일|Observed|确认日期')}<input type="date" id="observed" value="${today}" min="${addDays(today,-365)}" max="${today}"></label>
 <label>${tr('内容|내용|Details|详情')}<textarea maxlength="500" id="correction"></textarea></label>
 <button id="copyCorrection">${tr(copyReport)}</button><div role="status"></div></div>`)
 $('#copyCorrection').onclick=async()=>{
  const d=$('#observed'),output=dialog.querySelector('[role=status]')
  d.required=true
  if(!d.reportValidity())return
  const value=['TABION',p.id,name(p),d.value,$('#reason').value,$('#correction').value].join('\n')
  output.textContent=value
  try{await navigator.clipboard.writeText(value);output.textContent=tr('コピーしました|복사했습니다|Copied|已复制')+'\n'+value}catch{const range=document.createRange();range.selectNodeContents(output);getSelection().removeAllRanges();getSelection().addRange(range)}
 }
}
const labelsAccess='ベビーカー通行|유모차 접근|Stroller access|婴儿车通行',labelsMeal='食事・子供用品|식사·아동 시설|Food & child facilities|餐饮与儿童设施'
document.addEventListener('change',async e=>{
 const t=e.target
 if(t.id!=='restoreFile')return
 const f=t.files[0]
 if(!f)return
 try{
  if(f.size>backupLimit)throw Error()
  const data=parseBackup(await f.text())
  if(t.isConnected&&dialog.open)confirmLocal(data)
 }catch{if(t.isConnected)$('#fileStatus').textContent=tr(fileError)}
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('tools'in d)return toolsView()
 if('credits'in d)return creditsView()
 if('clearask'in d)return confirmLocal(null)
 if('export'in d){
  try{
   const raw=JSON.stringify(makeBackup($('#personal').checked))
   parseBackup(raw)
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
   a.download='TABION-'+today+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }catch{$('#fileStatus').textContent=tr(fileError)}
 }
 if('usehotel'in d||'stayput'in d){
  if('usehotel'in d&&pendingHotel){revise({base:pendingHotel.id})}
  else if('usehotel'in d&&pendingZone)chooseStay(pendingZone.id)
  pendingHotel=pendingZone=null
  const url=new URL(location.href);url.searchParams.delete('hotel');url.searchParams.delete('near')
  if(location.protocol!=='file:')setAddress(url)
  render()
 }
 if(d.report)correction(byId(d.report))
})
