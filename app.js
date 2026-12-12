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
const ageLabel=()=>plan.age===3?tr('7歳〜|7세 이상|7+ yr'):ages[plan.age]+tr('歳|세| yr');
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
// Keep island trips separate. Each group follows a plausible visiting order.
const districts=[[],['hakata','canal','kushida','faam','aikuru'],['ohori','art','science'],['museum','tower','momochi'],['marine','umi']];
const corridors=[...districts.slice(1),['hakata','canal','faam','ohori','art','science'],['science','art','ohori','museum','tower','momochi'],['hakata','canal','museum','tower'],['hakata','lalaport'],['faam','bayside'],['zoo','science','art']];
const indoor=new Set(['hakata','canal','faam','aikuru','art','science','museum','tower','marine','lalaport']);
const distance=(a,b)=>Math.hypot((a.point[0]-b.point[0])*111,(a.point[1]-b.point[1])*92.7);
const condition='条件付き|조건부|Conditional';
const unmatched='未確認|미확인|Unknown';
const confirmed='設備あり|시설 확인|Listed';
const restricted='対象外|대상 아님|Ineligible';
function level(p,k){
 if(!p.tags.includes(k))return 0;
 if(k==='s'&&p.id==='canal'&&plan.age>=2)return -1;
 if(k==='s'||(p.id==='tower'&&k==='n')||(p.id==='marine'&&k==='f'))return 1;
 return 2;
}
function coverage(stops){
 return plan.needs.map(k=>{
  const best=Math.max(...stops.map(p=>level(p,k)));
  return {k,best,places:stops.filter(p=>level(p,k)===best&&best!==0)};
 });
}
let previous=[], choices=[];
const routeTitle='コース編集|동선 편집|Edit route';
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
   if(route.includes(id)||excluded.includes(id)||closed(p)||(plan.rain&&!indoor.has(id)))continue;
   const benefit=gaps.reduce((n,c)=>{
    const value=level(p,c.k);
    return n+(value>0&&value>c.best?(c.best<=0?5:1):0);
   },0);
   if(!benefit)continue;
   for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i],left=walk(a,id),right=walk(id,b);
    const detour=left+right-walk(a,b);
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
 let best=ids.slice(),cost=totalWalk(original);
 function visit(order,remaining){
  if(!remaining.length){
   const path=[ids[0],...order,ids.at(-1)];
   const complete=fillGaps(path,allow,excluded);
   if(baseline.some(({k,best})=>best>0&&!complete.some(id=>level(db[id],k)>=best)))return;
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
function routeNotes(stops){
 const ids=stops.map(p=>p.id);
 const issues=[];
 if(custom()){
  const wet=stops.filter(p=>plan.rain&&!indoor.has(p.id));
  const shut=stops.filter(closed);
  if(shut.length)issues.push(tr('通常休館日：|정기 휴관일 · |Usually closed · ')+shut.map(name).join(' · '));
  if(wet.length)issues.push(tr('雨天のため要確認：|우천 시 방문 확인 · |Check rainy-day access · ')+wet.map(name).join(' · '));
  if(ids.length>(plan.short?2:[2,3,4,4][plan.age]))issues.push(tr('指定した場所を優先し、推奨件数を超えています。|직접 지정한 장소가 권장 방문 수보다 많아요.|Your selection exceeds the suggested stop count.'));
 }
 return `${issues.map(s=>`<p class="warn">${s}</p>`).join('')}
 ${ids.length>1?`<div class="distance">${Number.isFinite(totalWalk(ids))?tr('徒歩ルート合計 約 |도보 경로 합계 약 |Walking route ≈ ')+km(totalWalk(ids)):tr(noDistance)}
 <small>${tr('地図上の概算・段差未確認|도로망 기준 추정 · 단차 미확인|Map estimate · step-free access unverified')} · <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">OSRM</a> / <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a> · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">${tr('地図の修正|지도 수정|Fix map')}</a></small></div>`:''}`;
}
function recommend(){
 if(custom())return manualTrip();
 const {age,short,area,rain,needs}=plan;
 const limit=short?2:[2,3,4,4][age];
 const focus=Object.hasOwn(db,plan.focus)?db[plan.focus]:null;
 const eligible=p=>!closed(p)&&(!rain||indoor.has(p.id));
 const usingFocus=focus&&eligible(focus)&&(!area||districts[area].includes(focus.id));
 const groups=area?[districts[area]]:corridors.slice();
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
   if(!rain&&!indoor.has(p.id))score+=p.id==='ohori'?15:7;
   if(p.id==='tower')score+=rain?-18:4;
   if(p.id==='hakata'&&!i)score+=12;
   if(p.id==='science'&&age>=2)score+=age===3?12:4;
   if(p.id==='aikuru')score+=age<2?7:-6;
   if(p.id==='art'&&age<3)score+=4;
   if(p.id==='marine'&&rain&&needs.includes('f'))score-=8;
   if(p.id==='canal'&&needs.includes('d'))score+=4;
  });
  score+=stops.length*9-16*Math.max(0,stops.filter(p=>!indoor.has(p.id)).length-1);
  if(missing.includes('f'))score-=26;
  unique.set(key,{stops,score,checks,missing,links,key});
 }
 for(const group of groups){
  const pool=group.map(id=>db[id]).filter(eligible);
  for(let mask=1;mask<2**pool.length;mask++){
   const stops=pool.filter((p,i)=>mask&(1<<i));
   if(stops.length>limit)continue;
   if(stops.length>1&&stops.some((p,i)=>i&&distance(p,stops[i-1])>6))continue;
   rate(stops);
  }
 }
 const ranked=[...unique.values()].sort((a,b)=>b.score-a.score);
 const top=ranked[0];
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
function picture(p,full=false){
 const id=p.id, city=photos[id], source=commons[id];
 if(!city&&!source)return '';
 const label=city?'写真提供：福岡市'+(id==='abura'?' · 撮影者：Fumio Hashimoto':id==='umi'?' · lehualehua':''):source[1]+' · CC BY-SA '+source[2];
 const url=city?'https://showcase.city.fukuoka.lg.jp/photo/img'+city+'.html':'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(source[0]);
 const credit=full?`<a href="${url}" target="_blank" rel="noopener">${label}</a>`+(city?'':` · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/${source[2]}/">License</a> · resized / cropped`):label;
 return `<span class="photo"><img src="place-${id}.webp" alt=""><span>${credit}</span></span>`;
}
const badges=p=>[...p.tags].map(k=>`<span class="badge ${level(p,k)<2?'caution':''}">${icon(glyph[k])}${tr(tags[k])}${level(p,k)<2?' · '+tr(level(p,k)<0?restricted:condition):''}</span>`).join('');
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
 return `<details class="box" ${innerWidth>760?'open':''}><summary>${icon('sliders')}${tr('家族の設定|가족 설정|Family settings')}<span><b id="familyInfo">${ageLabel()} · ${plan.date.slice(5)}</b> ${icon('chevron')}</span></summary>
 <form><p>${tr('選択すると自動で更新します。|선택할 때마다 일정을 다시 계산해요.|Your plan updates as you choose.')}</p>
 <fieldset><legend>${tr('お子さんの年齢|아이 나이|Child’s age')}</legend><div class="segments">${ages.map((a,i)=>`<label><input type="radio" name="age" value="${i}" ${plan.age===i?'checked':''}><span>${i===3?tr('7歳〜|7세 이상|7+'):a+tr('歳|세|')}</span></label>`).join('')}</div></fieldset>
 <fieldset><legend>${tr('優先したい設備・サービス|우선하는 편의시설|Facility preferences')}</legend>
 ${Object.keys(tags).map(k=>`<label><input type="checkbox" value="${k}" name="need" ${plan.needs.includes(k)?'checked':''}>${icon(glyph[k])}${k==='f'?tr('離乳食などの持ち込み|이유식 등 지참 식사|Packed meals / baby food'):tr(tags[k])}</label>`).join('')}</fieldset>
 <label class="field">${tr('お出かけ日|방문일|Visit date')}<input type="date" required name="date" value="${plan.date}" min="${today}" max="2099-12-31"></label>
 ${custom()?`<small>${tr('エリアを変えると自動提案に戻ります。|지역을 변경하면 자동 추천으로 돌아가요.|Changing area replaces your custom route.')}</small>`:''}
 <label class="field">${tr('エリア|지역|Area')}<select name="area">${areas.map((s,i)=>`<option value="${i}" ${plan.area===i?'selected':''}>${tr(s)}</option>`).join('')}</select></label>
 <label><input type="checkbox" name="short" ${plan.short?'checked':''}>${tr('移動を少なく（最大2か所）|짧은 일정 (최대 2곳)|Short trip (up to 2 stops)')}</label>
 <button class="primary">${icon('route')}${tr('コースを見る|추천 일정 보기|View my itinerary')}</button>
 <button type="button" data-reset>${icon('reset')}${tr('初期設定に戻す|조건 초기화|Reset preferences')}</button></form></details>`;
}
function directions(a,b){
 const place=p=>encodeURIComponent(p.names[0]+' 福岡');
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
function results(){
 const {stops,why,missing,checks,links,options,focus,usingFocus,key}=recommend();
 choices=options;
 const excluded=Object.values(db).filter(closed);
 const conditional=checks.filter(c=>c.best===1);
 return `<div class="top"><h2>${icon('route')}${custom()?tr('自分のコース|내 일정|My route'):tr('おすすめコース|추천 일정|Your itinerary')}</h2><div class="segments">
 ${['晴れ|맑음|Dry','雨|비|Rain'].map((s,i)=>`<button data-weather="${i}" aria-pressed="${+plan.rain===i}">${icon(i?'rain':'sun')}${tr(s)}</button>`).join('')}</div></div>
 ${focus?`<button class="anchor" data-unpin>${icon('pin')}${name(focus)} · ${tr('指定を解除|지정 해제|Unpin')} ${icon('close')}</button>${!usingFocus?`<p class="warn">${tr('通常の休館日または雨天のため、指定の場所を外しました。|정기 휴관일 또는 비 때문에 지정 장소를 제외했어요.|Pinned stop skipped due to its usual closure or rain.')}</p>`:''}`:''}
 <p class="why">${why}</p>
 <div class="sequence">${stops.map((p,i)=>`<button data-place="${p.id}"><b>${i+1}</b>${name(p)}</button>`).join('')}</div>
 <div class="routeTools"><button data-filter="course">${icon('map')}${tr('地図|지도 보기|Map')} · ${stops.length}${tr('か所|곳| stops')}</button>
 <button data-edit>${icon('sliders')}${tr(routeTitle)}</button>
 ${custom()?`<button data-auto>${tr(backToAuto)}</button>`:''}
 ${options.length>1?`<button data-next>${icon('reset')}${tr('別のコース|다른 코스|Other trip')} ${options.findIndex(o=>o.key===key)+1}/${options.length}</button>`:''}</div>
 ${routeNotes(stops)}
 ${changes(stops)}
 <div class="preview">${routeBox()}<p>${tr(schematic)}</p></div>
 ${checks.length?`<details class="coverage" ${innerWidth>760||missing.length?'open':''}><summary>${tr('コース内の設備|일정 내 시설|Trip facilities')}<span>${missing.length?tr('要確認 |미확인 |Check ')+missing.length:conditional.length?tr('条件付き |조건부 |Conditional ')+conditional.length:tr('設備あり|시설 확인|Listed')} ${icon('chevron')}</span></summary>
 ${checks.map(({k,best,places})=>`<div class="checkrow">${icon(glyph[k])}<span>${tr(tags[k])}</span><span class="${best<2?'limited':''}">${tr([restricted,unmatched,condition,confirmed][best+1])}</span><span>${places.length?places.map(p=>`<button data-place="${p.id}">${stops.indexOf(p)+1}. ${name(p)}</button>`).join(''):`<button data-filter="${k}">${tr('地図で探す|지도에서 찾기|Find on map')} ›</button>`}</span></div>`).join('')}
 ${conditional.length?`<small>${tr('条件付きの設備は場所名を押して利用条件をご確認ください。|조건부 시설은 장소명을 눌러 이용 조건을 확인하세요.|Tap a venue to check restrictions.')}</small>`:''}
 ${missing.length?`<p class="warn">${tr('すべての条件を確認できません。エリアや訪問日を変えてみてください。|일부 조건이 맞지 않거나 미확인이에요. 지역이나 날짜를 바꿔 보세요.|Some needs are unmet or unverified. Try another area or date.')}</p>`:''}</details>`:''}
 <div class="timeline">${stops.map((p,i)=>`${i?`<a class="leg" target="_blank" rel="noopener" href="${directions(stops[i-1],p)}">${icon('route')}${i} → ${i+1} · ${tr('経路検索|구간 길찾기|Directions')} ${Number.isFinite(walk(stops[i-1].id,p.id))?'· ≈ '+km(walk(stops[i-1].id,p.id)):''} ↗</a>`:''}${card(p,i+1)}
 ${[...links[i]].map(([q,ks])=>`<button class="near" data-place="${q.id}">${icon('pin')}<span>${ks.map(k=>tr(tags[k])).join(' · ')} → ${stops.indexOf(q)+1}. ${name(q)} <small>${tr('直線で約|직선 약 |Approx. ')}${Math.round(distance(p,q)*100)*10} m${tr('（徒歩距離ではありません）| · 도보 거리 아님| straight line')}</small></span></button>`).join('')}`).join('')}</div>
 <button class="primary" data-filter="course">${icon('map')}${tr(mapLabel)}</button>
 <p>${plan.date} · ${tr(tip)}</p>
 ${!custom()&&excluded.length?`<p>${tr('通常の休館日のため候補から除外：|정기 휴관일로 추천 제외 · |Excluded for usual closure · ')}${excluded.map(name).join(' · ')}</p>`:''}
 <p>${tr('天気は手動選択です。番号は訪問順の目安です。|날씨는 직접 선택하며 번호는 추천 방문 순서입니다.|Select weather manually. Numbers suggest a visiting order.')}</p>`;
}
function explore(){
 const course=filter==='course', keys=course||filter==='all'?[]:[...filter];
 const stops=course?recommend().stops:[];
 const items=course?stops:Object.values(db).filter(p=>keys.every(k=>level(p,k)>0));
 return `<section class="box"><h2>${icon('map')}${tr('地図・施設|지도·시설|Map & facilities')} · ${items.length}</h2>
 ${course?`<button class="anchor" data-edit>${icon('sliders')}${tr(routeTitle)}</button>`:''}
 <div class="filters">${Object.entries({course:'コース|추천 일정|Itinerary',all:'すべて|전체|All',...tags}).map(([k,s])=>`<button data-filter="${k}" aria-pressed="${k===filter||keys.includes(k)}">${tr(s)}</button>`).join('')}</div>
 <p>${tr('設備を複数選ぶと、すべて揃う施設に絞り込めます。条件付き・休館日も表示します。|시설을 여러 개 고르면 모두 갖춘 장소만 남아요. 조건부·정기 휴관 장소도 표시합니다.|Choose multiple needs to match all at one venue. Includes conditional access and usual closures.')}</p>
 ${items.length?`<div class="split"><div>${routeBox()}
 <p>${course?tr(schematic):tr('ピンはおおよその位置です。番号はリストに対応しています。|핀은 대략적인 위치이며 번호는 목록과 일치합니다.|Pins are approximate. Numbers match the list.')}</p></div>
 <div class="list">${items.map((p,i)=>(course&&i?`<a class="leg" target="_blank" rel="noopener" href="${directions(items[i-1],p)}">${icon('route')}${i} → ${i+1} · ${tr('経路検索|구간 길찾기|Directions')} ${Number.isFinite(walk(stops[i-1].id,p.id))?'· ≈ '+km(walk(stops[i-1].id,p.id)):''} ↗</a>`:'')+card(p,i+1)).join('')}</div></div>`:`<p class="warn">${tr('すべての設備が揃う施設は確認できません。条件を減らすか、コース全体で探しましょう。|한곳에서 모든 조건을 확인할 수 없어요. 조건을 줄이거나 코스 전체로 찾아보세요.|No single venue matches. Remove a filter or combine stops.')}</p><button class="primary" data-combine>${tr('この条件でコースを探す|이 조건으로 코스 찾기|Plan with these needs')}</button>`}</section>`;
}
function drawMap(){
 if(!$('#map'))return;
 const course=view===0||filter==='course';
 const bounds=[[33.428,130.12],[33.738,130.576]];
 map=L.map('map',{zoomSnap:0,maxZoom:15,minZoom:9,maxBounds:bounds,scrollWheelZoom:false,attributionControl:false});
 L.imageOverlay('fukuoka-city.webp',bounds).addTo(map);
 const detail=L.imageOverlay('fukuoka-map.webp',[[33.548,130.305],[33.647,130.467]]);
 const layers=()=>map.getZoom()>13?detail.addTo(map):detail.remove();
 const places=[...document.querySelectorAll(view===0?'.timeline .open':'.list .open')].map(el=>db[el.dataset.place]);
 const points=places.map(p=>p.point);
 map.fitBounds(points,{padding:[36,36],maxZoom:14});
 if(course&&points.length>1){
  L.polyline(points,{interactive:false,color:'white',weight:6}).addTo(map);
  L.polyline(points,{interactive:false,color:plan.rain?'#295eac':'#007c70',dashArray:'6 7',weight:4}).addTo(map);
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
 map.on('zoomend',layoutPins);layoutPins();
}
const tabs=['旅のプラン|여행 일정|My trip','地図・施設|지도·시설|Map & facilities','保存済み|저장한 장소|Saved'];
function render(){
 if(map){map.remove();map=null}
 document.documentElement.lang=langs[lang];
 document.title='TABION · '+tr('子どもと楽しむ福岡|아이와 함께 후쿠오카|Fukuoka with kids');
 $('header').innerHTML=`<div class="bar"><button class="logo" data-tab="0"><img src="logo.png" alt="TABION"></button>
 <nav>${tabs.map((t,i)=>`<button data-tab="${i}" aria-pressed="${view===i}">${icon(['calendar','map','heart'][i])}${tr(t)}</button>`).join('')}</nav>
 <label class="language">${icon('globe')}<select aria-label="Language" id="lang">${['日本語','한국어','English'].map((l,i)=>`<option value="${i}" ${lang===i?'selected':''}>${l}</option>`).join('')}</select></label></div>`;
 $('main').innerHTML=view===0?`<section class="hero"><h1>${tr('子どもと楽しむ福岡|아이와 함께 후쿠오카|Fukuoka with kids')}</h1><div>${tr('授乳も、お昼寝も、旅の一部。<br>家族のペースで巡る一日を。|수유와 낮잠도 여행의 일부.<br>우리 가족의 속도로 떠나요.|Make room for feeds and naps.<br>Travel at your own pace.')}</div></section>
 <div class="layout">${settings()}<section class="box" id="result" aria-live="polite">${results()}</section></div>`:
 view===1?explore():`<section class="box saved"><h2>${icon('heart')}${tr(tabs[2])} · ${saved.size}</h2>
 ${saved.size?[...saved].map(id=>card(db[id])).join(''):`<p>${tr('気になる場所のハートを押すと、ここに保存されます。|장소 옆 하트를 누르면 여기에 저장돼요.|Tap the heart next to a place to save it here.')}</p><button class="primary" data-filter="all">${tr(tabs[1])}</button>`}</section>`;
 if(view===1||view===0&&innerWidth>760)drawMap();
 $('footer').innerHTML=`<span>${storage?tr('設定と保存先はこのブラウザのみ|설정과 장소는 현재 브라우저에만 저장|Saved only in this browser'):tr('保存不可|저장 불가|Storage unavailable')} · ${tr('写真は撮影当時のものです|사진은 촬영 당시 모습입니다|Photos may show earlier conditions')}</span><span id="network"></span>`;
 network();
}
const dialog=$('dialog');
let draft=null,drag=null;
function editRoute(add){
 const ids=custom()?plan.manual.slice():recommend().stops.map(p=>p.id);
 draft={ids,assist:custom()?plan.assist:true,omit:custom()?[...(plan.omit||[])]:[],message:''};
 if(add&&(!custom()||!ids.includes(add))){
  if(!custom())draft.ids=[add];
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
 <b>${route.length>1?'≈ '+km(totalWalk(route)):''}</b></div>
 <small>${Number.isFinite(totalWalk(route))?tr('出発・到着を固定して徒歩距離を比較。|출발·도착을 고정하고 도보 거리를 비교해요.|Compare walking distances with both ends fixed.'):tr(noDistance)}</small>
 <div role="status">${message}</div>
 <div class="editFoot"><button data-close>${tr('キャンセル|취소|Cancel')}</button><button class="primary" data-apply ${ids.length?'':'disabled'}>${tr('変更を適用|일정 적용|Apply route')} · ${route.length}</button></div>`;
 if(!dialog.open)dialog.showModal();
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
dialog.addEventListener('close',e=>{finishDrag(e);draft=null;dialog.classList.remove('editor')});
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
 current=p;
 const href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(p.names[0]+' 福岡');
 dialog.innerHTML=`<div class="top"><h2>${name(p)}</h2><button data-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>
 ${lang?`<p lang="ja">${p.names[0]}</p>`:''}${picture(p,true)}
 <div class="badges">${badges(p)}</div>
 ${closed(p)?`<p class="warn">${tr(closedText)}</p>`:''}
 ${p.tags.includes('s')?`<p class="warn">${tr('年齢・体重の制限や貸出状況は施設にご確認ください。|대여 가능 연령·체중과 남은 수량은 시설에 확인하세요.|Check age, weight and availability directly with the venue.')}</p>`:''}<p>${detailText(p)}</p>${p.id==='faam'?'<p>'+tr('写真は博多リバレインの外観です。|사진은 하카타 리버레인 외관입니다.|Photo shows the Hakata Riverain complex.')+'</p>':''}
 ${p.id==='canal'?`<p>${tr('貸出対象は生後1か月〜満3歳、20kg以下。身分証明証または預り金が必要です。|생후 1개월~만 3세, 20kg 이하 대여 가능. 신분증 또는 보증금이 필요해요.|Loans for ages 1 month to 3 years, up to 20 kg. Bring ID or a deposit.')}</p>`:''}
 ${p.id==='marine'?`<p>${tr('ベビーカーは台数限定、保証金500円。|유모차 수량 한정, 보증금 500엔.|Limited strollers. Refundable ¥500 deposit.')}</p>`:''}
 <p>${tr('離乳食の温め・段差の有無は未確認です。|이유식 가열과 이동 구간 단차는 미확인입니다.|Baby food heating and step-free access are unverified.')} ${tr(tip)}</p>
 <div class="links">${p.urls.map((url,i)=>`<a target="_blank" rel="noopener" href="${url}">${tr('参考情報|참고 자료|Source')} ${i+1}${icon('external')}</a>`).join('')}</div>
 <a class="primary" target="_blank" rel="noopener" href="${href}">${icon('route')}Google Maps · ${tr('経路検索|길찾기|Directions')}</a>
 <button class="wide" data-build="${p.id}">${icon('plus')}${custom()?tr('コースに追加・編集|내 일정에 추가·편집|Add to my route'):tr('ここからコースを作る|여기서 새 일정 시작|Start a route here')}</button>
 <button class="wide" data-focus="${p.id}">${icon('pin')}${plan.focus===p.id?tr('指定を解除|지정 해제|Unpin'):tr('ここを中心にプランを作る|이곳 중심으로 일정 짜기|Plan around this place')}</button>
 <button class="wide" data-save="${p.id}">${icon('heart')}${heartTitle(p.id)}</button>`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function network(){
 $('#network').textContent=!navigator.onLine?tr('オフライン · 外部リンクは接続が必要です|오프라인 · 외부 링크는 연결 필요|Offline · external links need a connection'):
 ready?tr('オフライン準備完了|오프라인 준비 완료|Offline ready'):'';
}
document.addEventListener('change',e=>{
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
  if(location.search&&location.protocol!=='file:')history.replaceState(null,'',location.pathname);
  persist();render();
 }
});
function revise(update){
 previous=recommend().stops;
 plan={...plan,pick:'',...update};
 persist();
}
function refreshResults(){
 if(map){map.remove();map=null}
 $('#result').innerHTML=results();
 $('#familyInfo').textContent=ageLabel()+' · '+plan.date.slice(5);
 if(innerWidth>760)drawMap();
}
function applyFamily(form){
 const f=new FormData(form);
 const update={age:+f.get('age'),area:+f.get('area'),needs:f.getAll('need'),date:f.get('date'),short:f.has('short')};
 if(update.area!==plan.area){update.focus='';update.manual=null}
 if(Object.keys(update).every(k=>String(update[k])===String(plan[k])))return;
 revise(update);refreshResults();
}
function goToTrip(){
 view=0;render();$('#result').scrollIntoView({block:'start'});
}
matchMedia('(max-width:760px)').addEventListener('change',()=>{
 if(view===0){$('details').open=innerWidth>760;refreshResults()}
});
document.addEventListener('submit',e=>{
 e.preventDefault();applyFamily(e.target);goToTrip();
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 const d=btn.dataset;
 if('edit'in d||'build'in d)return editRoute(d.build);
 if('auto'in d){revise({manual:null,omit:[],focus:''});goToTrip();return}
 if(draft&&dialog.contains(btn)&&!('close'in d))return editAction(d);
 if('tab'in d||'filter'in d){
  const isMap=view===1;
  view='tab'in d?+d.tab:1;
  if(isMap&&Object.hasOwn(tags,d.filter)){
   const active=new Set(filter==='all'||filter==='course'?[]:filter);
   if(active.has(d.filter))active.delete(d.filter);else active.add(d.filter);
   filter=[...active].join('')||'all';
  }else filter=d.filter||(view===1?'course':'all');
  render();window.scrollTo(0,0);
 }else if('reset'in d){previous=recommend().stops;plan={...defaults};persist();render();$('details').open=true}
 else if('focus'in d||'unpin'in d){
  if(dialog.open)dialog.close();
  revise({manual:null,area:0,focus:d.focus&&d.focus!==plan.focus?d.focus:''});goToTrip();
 }else if('combine'in d){
  revise({manual:null,needs:[...filter],area:0,focus:''});goToTrip();
 }else if('next'in d){
  const i=choices.findIndex(o=>o.key===plan.pick);
  revise({pick:choices[(Math.max(0,i)+1)%choices.length].key});refreshResults();
  $('[data-next]').focus({preventScroll:true});
 }else if('weather'in d){
  if(plan.rain===!!+d.weather)return;
  revise({rain:!!+d.weather});refreshResults();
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
