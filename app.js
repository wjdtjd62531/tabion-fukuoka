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
const $=s=>document.querySelector(s), langs=['ja','ko','en'];
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
const defaults={age:2,needs:['n','s','r'],area:0,date:today,rain:false,short:false};
let storage=true, state={}, view=0, filter='course', map, current, timer;
try{state=JSON.parse(localStorage.getItem('tabion.v1'))||{}}catch{storage=false}
const hint=new URLSearchParams(location.search).get('lang')||state.lang||navigator.language.slice(0,2);
let lang=Math.max(0,langs.indexOf(hint)), plan={...defaults,...state.plan};
if(plan.date<today)plan.date=today;
let saved=new Set((state.saved||[]).filter(id=>Object.hasOwn(db,id)));
const tr=s=>s.split('|')[lang], name=p=>p.names[lang];
const tags={n:'授乳室|수유실|Nursing',s:'ベビーカー貸出|유모차 대여|Stroller loan',f:'持ち込み食|지참 식사|Packed food',r:'休憩スペース|휴식 공간|Rest space',d:'おむつ替え|기저귀 교환|Changing table'};
const glyph={n:'bottle',s:'stroller',f:'food',r:'bench',d:'care'};
const areas=['おまかせ|자동 추천|Suggested','博多周辺|하카타 주변|Hakata','大濠・六本松|오호리·롯폰마쓰|Ohori & Ropponmatsu','百道浜|모모치하마|Momochi','海の中道|우미노나카미치|Uminonakamichi'];
const ages=['0–1','2–3','4–6','7+'];
const closed=p=>!!p.closed&&new Date(plan.date+'T12:00:00').getDay()===p.closed;
const closedText='通常は休館日です。例外は公式サイトでご確認ください。|통상 휴관일입니다. 예외 개관은 공식 안내를 확인하세요.|Usually closed on this day. Check exceptions with the venue.';
const tip='開館日・貸出条件は公式サイトでご確認ください。|운영일과 대여 조건은 공식 사이트에서 확인하세요.|Check opening dates and loan terms with the venue.';
const unknown='子育て設備は未確認です。|육아 편의시설 정보는 미확인입니다.|Family facilities have not been verified.';
function persist(){
 try{localStorage.setItem('tabion.v1',JSON.stringify({lang:langs[lang],plan,saved:[...saved]}))}
 catch{storage=false;statusMessage(tr('この端末では保存できません|이 기기에서 저장할 수 없어요|Storage unavailable'))}
}
function statusMessage(msg){
 clearTimeout(timer);$('#status').textContent=msg;timer=setTimeout(()=>$('#status').textContent='',2800);
}
function recommend(){
 const {age,needs,area,rain,short}=plan;
 const has=x=>needs.includes(x);
 const ok=id=>!closed(db[id])&&!(rain&&['umi','ohori','tower','momochi','kushida'].includes(id));
 const limit=short?2:age===0?2:age===1?3:4;
 let list,why;
 if(area){
  list=[[],['hakata','canal','kushida','faam'],['ohori','art','science'],['museum','tower','momochi'],['marine','umi']][area];
  why=tr('エリアを絞って、移動を少なめに。|한 지역 안에서 이동을 줄였어요.|Stay in one area to limit travel.');
 }else if(has('f')){
  list=ok('museum')?['museum','tower','momochi']:['marine'];
  why=tr('持参した食事ができる場所を優先しました。|가져온 음식을 먹을 수 있는 곳부터 골랐어요.|Start where packed food is permitted.');
 }else if(short||age===0){
  list=['hakata',has('r')&&ok('aikuru')?'aikuru':'canal'];
  why=tr('博多駅から、休みやすい短めのプランです。|하카타역에서 짧게 두 곳만 둘러봐요.|A shorter outing from Hakata Station.');
 }else{
  list=['hakata'];
  if(has('n')||has('s')||has('d'))list.push('canal');
  if(rain&&(!ok('art')||!ok('science')))list.push('faam');
  if(age===3)list.push('science');
  if(!rain&&!(age===3&&has('r')))list.push('ohori');
  if(has('r')||rain||age===2)list.push('art','science');
  list.push('tower');
  why=tr('博多駅から出発。|하카타역에서 출발해요. |Start at Hakata Station. ');
 }
 let ids=[...new Set(list.filter(ok))];
 if(!ids.length&&area===3){
  ids=['tower'];
  why=tr('博物館の通常休館日のため展望室へ。雨で景色が見えにくい場合があります。|박물관 정기 휴관일이라 실내 전망대를 추천해요. 비로 시야가 흐릴 수 있어요.|The museum is usually closed today. Rain may limit the view from the indoor observation deck.');
 }
 if(!area&&!has('f')&&has('r')&&ids.length>limit&&!ids.slice(0,limit).some(id=>db[id].tags.includes('r'))){
  const rest=ids.find(id=>db[id].tags.includes('r'));
  if(rest){
   if(!rain&&ids[1]==='canal'&&!has('d'))ids.splice(1,1);
   ids=ids.filter(id=>id!==rest);
   ids.splice(limit-1,0,rest);
  }
 }
 if(area&&ids.length>limit){
  const weight=id=>needs.filter(x=>db[id].tags.includes(x)).length+(age>=2&&id==='science'?1:0);
  const pick=ids.slice().sort((a,b)=>weight(b)-weight(a)).slice(0,limit);
  ids=ids.filter(id=>pick.includes(id));
 }
 const stops=ids.slice(0,limit).map(id=>db[id]);
 const missing=needs.filter(k=>!stops.some(p=>p.tags.includes(k)));
 const pause=has('r')&&stops.find(p=>p.tags.includes('r'));
 if(pause)why+=tr(' '+name(pause)+'で休憩。| '+name(pause)+'에서 쉬어 가세요. | Take a break at '+name(pause)+'. ');
 return {stops,missing,why:why+(rain?tr(' 屋内中心です。移動中の雨にご注意ください。| 실내 중심이에요. 이동 중에는 비에 대비하세요.| Indoor stops. Transfers may be exposed to rain.'):tr(' お子さんのペースで巡りましょう。| 아이의 속도에 맞춰 둘러보세요.| Follow your child’s pace.'))};
}
const heartTitle=id=>saved.has(id)?tr('保存を解除|저장 해제|Unsave'):tr('保存する|저장하기|Save');
function picture(p,full=false){
 const id=p.id, city=photos[id], source=commons[id];
 if(!city&&!source)return '';
 const label=city?'写真提供：福岡市'+(id==='abura'?' · 撮影者：Fumio Hashimoto':id==='umi'?' · lehualehua':''):source[1]+' · CC BY-SA '+source[2];
 const url=city?'https://showcase.city.fukuoka.lg.jp/photo/img'+city+'.html':'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source[0]);
 const credit=full?`<a href="${url}" target="_blank" rel="noopener">${label}</a>`+(city?'':` · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/${source[2]}/">License</a> · resized / cropped`):label;
 return `<span class="photo"><img src="place-${id}.webp" alt=""><span>${credit}</span></span>`;
}
const badges=p=>[...p.tags].map(k=>'<span class="badge">'+icon(glyph[k])+tr(tags[k])+'</span>').join('');
const highlights={
 shika:'海沿いの島歩き|해안 따라 섬 산책|Island coastline',noko:'季節の花と博多湾|계절 꽃과 하카타만|Seasonal flowers and bay views',
 umi:'広い園内で外遊び|넓은 공원에서 야외 놀이|Outdoor play in a spacious park',
 island:'池のまわりを散策|연못 주변 산책|A pond-side walk',odo:'海辺でひと休み|바닷가 산책|Seaside stroll',
 imazu:'家族で体を動かす公園|가족 야외 활동|Outdoor recreation',seinan:'湖畔の遊び場|호숫가 놀이 공간|Lakeside play area',
 hibaru:'子ども広場で遊ぶ|어린이 광장|Children’s play area',abura:'山の自然に触れる|산속 자연 체험|Explore the mountainside',
 zoo:'動物や植物の観察|동물과 식물 관찰|Discover wildlife and plants',bayside:'港の風景を楽しむ|항구 풍경 감상|Harbour views',
 kushida:'博多の伝統に触れる|하카타 전통 문화|Hakata heritage',momochi:'海辺の散歩|해변 산책|Beach walk'
};
const detailText=p=>p.info?tr(p.info):tr(highlights[p.id])+' · '+tr(unknown);
const mapLabel='地図で見る|지도에서 보기|View map';
function card(p,i){
 return `<article>${i?`<b class="number">${i}</b>`:''}
 <button class="open" data-place="${p.id}">${picture(p)}<span class="text"><strong>${name(p)}</strong>
 ${closed(p)?`<small class="warn">${tr(closedText)}</small>`:''}
 <small>${detailText(p)}</small><span class="badges">${badges(p)}</span></span></button>
 <button class="heart" data-save="${p.id}" aria-label="${heartTitle(p.id)} · ${name(p)}" aria-pressed="${saved.has(p.id)}">${icon('heart')}</button></article>`;
}
function settings(){
 return `<details class="box" ${innerWidth>760?'open':''}><summary>${icon('sliders')}${tr('家族の設定|가족 설정|Family settings')}<span>${ages[plan.age]}${tr('歳|세| yr')} · ${plan.date.slice(5)} ${icon('chevron')}</span></summary>
 <form><p>${tr('お子さんの年齢や必要な設備に合わせて、コースを提案します。|아이 연령과 필요한 시설을 선택하면 일정을 추천해요.|Choose your child’s age and the facilities you need.')}</p>
 <fieldset><legend>${tr('お子さんの年齢|아이 나이|Child’s age')}</legend><div class="segments">${ages.map((a,i)=>`<label><input type="radio" name="age" value="${i}" ${plan.age===i?'checked':''}><span>${a}${tr('歳|세|')}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>${tr('優先したい設備・サービス|우선하는 편의시설|Facility preferences')}</legend>
 ${Object.keys(tags).map(k=>`<label><input type="checkbox" value="${k}" name="need" ${plan.needs.includes(k)?'checked':''}>${icon(glyph[k])}${k==='f'?tr('離乳食などの持ち込み|이유식 등 지참 식사|Packed meals / baby food'):tr(tags[k])}</label>`).join('')}</fieldset>
 <label class="field">${tr('お出かけ日|방문일|Visit date')}<input type="date" required name="date" value="${plan.date}" min="${today}" max="2099-12-31"></label>
 <label class="field">${tr('エリア|지역|Area')}<select name="area">${areas.map((s,i)=>`<option value="${i}" ${plan.area===i?'selected':''}>${tr(s)}</option>`).join('')}</select></label>
 <label><input type="checkbox" name="short" ${plan.short?'checked':''}>${tr('移動を少なく（最大2か所）|짧은 일정 (최대 2곳)|Short trip (up to 2 stops)')}</label>
 <button class="primary">${icon('route')}${tr('この条件でコースをつくる|이 조건으로 일정 만들기|Build my itinerary')}</button>
 <button type="button" data-reset>${icon('reset')}${tr('初期設定に戻す|조건 초기화|Reset preferences')}</button></form></details>`;
}
function results(){
 const {stops,why,missing}=recommend();
 const excluded=Object.values(db).filter(closed);
 return `<div class="top"><h2>${icon('route')}${tr('おすすめコース|추천 일정|Your itinerary')}</h2><div class="segments">
 ${['晴れ|맑음|Dry','雨|비|Rain'].map((s,i)=>`<button data-weather="${i}" aria-pressed="${+plan.rain===i}">${icon(i?'rain':'sun')}${tr(s)}</button>`).join('')}</div></div>
 <p>${why}</p>
 ${missing.length?`<p class="warn">${tr('コース内で未確認の設備：|일정 내 미확인 시설 · |Unconfirmed on this trip · ')}${missing.map(k=>tr(tags[k])).join(' · ')}</p>`:''}
 <div class="timeline">${stops.map((p,i)=>card(p,i+1)).join('')}</div>
 <button class="primary" data-filter="course">${icon('map')}${tr(mapLabel)}</button>
 <p>${plan.date} · ${tr(tip)}</p>
 ${excluded.length?`<p>${tr('通常の休館日のため候補から除外：|정기 휴관일로 추천 제외 · |Excluded for usual closure · ')}${excluded.map(name).join('、')}</p>`:''}
 <p>${tr('天気は手動選択です。番号は訪問順の目安です。|날씨는 직접 선택하며 번호는 추천 방문 순서입니다.|Select weather manually. Numbers suggest a visiting order.')}</p>`;
}
function explore(){
 const items=filter==='course'?recommend().stops:Object.values(db).filter(p=>filter==='all'||p.tags.includes(filter));
 return `<section class="box"><h2>${icon('map')}${tr('地図・施設|지도·시설|Map & facilities')} · ${items.length}</h2>
 <div class="filters">${Object.entries({course:'コース|추천 일정|Itinerary',all:'すべて|전체|All',...tags}).map(([k,s])=>`<button data-filter="${k}" aria-pressed="${k===filter}">${tr(s)}</button>`).join('')}</div>
 <div class="split"><div><div id="map"></div><div class="credits"><a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></div>
 <p>${tr('ピンはおおよその位置です。番号はリストに対応しています。|핀은 대략적인 위치이며 번호는 목록과 일치합니다.|Pins are approximate. Numbers match the list.')}</p></div>
 <div class="list">${items.map((p,i)=>card(p,i+1)).join('')}</div></div></section>`;
}
function drawMap(){
 const bounds=[[33.428,130.12],[33.738,130.576]];
 map=L.map('map',{zoomSnap:0,maxZoom:15,minZoom:9,maxBounds:bounds,scrollWheelZoom:false,attributionControl:false});
 L.imageOverlay('fukuoka-city.webp',bounds).addTo(map);
 const detail=L.imageOverlay('fukuoka-map.webp',[[33.548,130.305],[33.647,130.467]]);
 const layers=()=>map.getZoom()>13?detail.addTo(map):detail.remove();
 map.on('zoomend',layers);
 const points=[...document.querySelectorAll('.list .open')].map((el,i)=>{
  const p=db[el.dataset.place];
  L.marker(p.point,{title:name(p),alt:name(p),icon:L.divIcon({html:String(i+1),className:'marker',iconSize:[30,30]})})
  .bindTooltip(name(p)).addTo(map).on('click',()=>show(p));
  return p.point;
 });
 map.fitBounds(points,{padding:[30,30],maxZoom:14}); layers();
}
const tabs=['旅のプラン|여행 일정|My trip','地図・施設|지도·시설|Map & facilities','保存済み|저장한 장소|Saved'];
function render(){
 if(map){map.remove();map=null}
 document.documentElement.lang=langs[lang];
 document.title='TABION · '+tr('子どもと楽しむ福岡|아이와 함께하는 후쿠오카|Fukuoka with kids');
 $('header').innerHTML=`<div class="bar"><button class="logo" data-tab="0"><img src="logo.png" alt="TABION"></button>
 <nav>${tabs.map((t,i)=>`<button data-tab="${i}" aria-pressed="${view===i}">${icon(['calendar','map','heart'][i])}${tr(t)}</button>`).join('')}</nav>
 <label class="language">${icon('globe')}<select aria-label="Language" id="lang">${['日本語','한국어','English'].map((l,i)=>`<option value="${i}" ${lang===i?'selected':''}>${l}</option>`).join('')}</select></label></div>`;
 $('main').innerHTML=view===0?`<section class="hero"><h1>${tr('子どもと楽しむ福岡|아이와 함께하는 후쿠오카|Fukuoka with kids')}</h1><div>${tr('授乳も、お昼寝も、旅の一部。<br>家族のペースで巡る一日を。|수유와 낮잠도 여행의 일부니까요.<br>우리 가족의 속도에 맞춰 하루를 계획해요.|Make room for feeds and naps.<br>Explore the city at your family’s pace.')}</div></section>
 <div class="layout">${settings()}<section class="box" id="result" aria-live="polite">${results()}</section></div>`:
 view===1?explore():`<section class="box saved"><h2>${icon('heart')}${tr(tabs[2])} · ${saved.size}</h2>
 ${saved.size?[...saved].map(id=>card(db[id])).join(''):`<p>${tr('気になる場所のハートを押すと、ここに保存されます。|장소 옆 하트를 누르면 여기에 저장돼요.|Tap the heart next to a place to save it here.')}</p><button class="primary" data-filter="all">${tr(tabs[1])}</button>`}</section>`;
 if(view===1) drawMap();
 $('footer').innerHTML=`<span>${storage?tr('設定と保存先はこのブラウザのみ|설정과 장소는 현재 브라우저에만 저장|Saved only in this browser'):tr('保存不可|저장 불가|Storage unavailable')} · ${tr('写真は撮影当時のものです|사진은 촬영 당시 모습입니다|Photos may show earlier conditions')}</span><span id="network"></span>`;
 network();
}
const dialog=$('dialog');
function show(p){
 current=p;
 const href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.names[0]+' 福岡');
 dialog.innerHTML=`<div class="top"><h2>${name(p)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${lang?`<p lang="ja">${p.names[0]}</p>`:''}${picture(p,true)}
 <div class="badges">${badges(p)}</div>
 ${closed(p)?`<p class="warn">${tr(closedText)}</p>`:''}
 <p>${detailText(p)}</p>${p.id==='faam'?'<p>'+tr('写真は博多リバレインの外観です。|사진은 하카타 리버레인 외관입니다.|Photo shows the Hakata Riverain complex.')+'</p>':''}
 ${p.id==='canal'?`<p>${tr('貸出対象は生後1か月〜満3歳、20kg以下。身分証明証または預り金が必要です。|생후 1개월~만 3세, 20kg 이하 대여 가능. 신분증 또는 보증금이 필요해요.|Loans for ages 1 month to 3 years, up to 20 kg. Bring ID or a deposit.')}</p>`:''}
 ${p.id==='marine'?`<p>${tr('ベビーカーは台数限定、保証金500円。|유모차 수량 한정, 보증금 500엔.|Limited strollers. Refundable ¥500 deposit.')}</p>`:''}
 <p>${tr('離乳食の温め・段差の有無は未確認です。|이유식 가열과 이동 구간 단차는 미확인입니다.|Baby food heating and step-free access are unverified.')} ${tr(tip)}</p>
 <div class="links">${p.urls.map((url,i)=>`<a target="_blank" rel="noopener" href="${url}">${tr('参考情報|참고 자료|Source')} ${i+1}${icon('external')}</a>`).join('')}</div>
 <a class="primary" target="_blank" rel="noopener" href="${href}">${icon('route')}Google Maps · ${tr('経路検索|길찾기|Directions')}</a>
 <button class="wide" data-save="${p.id}">${icon('heart')}${heartTitle(p.id)}</button>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function network(){
 $('#network').textContent=!navigator.onLine?tr('オフライン · 外部リンクは接続が必要です|오프라인 · 외부 링크는 연결 필요|Offline · external links need a connection'):
 ready?tr('オフライン準備完了|오프라인 준비 완료|Offline ready'):'';
}
document.addEventListener('change',e=>{
 if(e.target.id==='lang'){
  lang=+e.target.value;
  if(location.search)history.replaceState(null,'',location.pathname);
  persist();render();
 }
});
document.addEventListener('submit',e=>{
 e.preventDefault();
 const f=new FormData(e.target);
 plan={age:+f.get('age'),area:+f.get('area'),needs:f.getAll('need'),date:f.get('date'),short:f.has('short'),rain:plan.rain};
 persist();render();$('#result').scrollIntoView({block:'start'});
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if('tab'in d||'filter'in d){
  view='tab'in d?+d.tab:1;
  filter=d.filter||'all';render();window.scrollTo(0,0);
 }else if('reset'in d){plan={...defaults};persist();render();$('details').open=true}
 else if('weather'in d){
  plan.rain=!!+d.weather;persist();$('#result').innerHTML=results();
  $('[data-weather="'+d.weather+'"]').focus({preventScroll:true});
 }else if(d.place)show(db[d.place]);
 else if('close'in d)dialog.close();
 else if(d.save){
  const id=d.save;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  persist();
  if(view===2)render();
  else document.querySelectorAll('article [data-save="'+id+'"]').forEach(b=>{
   b.setAttribute('aria-pressed',saved.has(id));b.setAttribute('aria-label',heartTitle(id)+' · '+name(db[id]));
  });
  if(dialog.open)show(current);
 }
});
let ready=false;
render();
window.addEventListener('online',network);
window.addEventListener('offline',network);
if(location.protocol!=='file:'&&'serviceWorker'in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;network()}).catch(()=>statusMessage(tr('オフライン保存に失敗しました|오프라인 저장 실패|Offline setup failed')));
}
