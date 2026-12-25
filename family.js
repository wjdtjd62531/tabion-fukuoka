const interests={
 any:['おまかせ|골고루|A mix of activities',''],
 move:['体を動かす|뛰어놀기|Active play','umi odo island imazu hibaru seinan aikuru ohori'],
 nature:['生き物|동물과 자연|Nature and wildlife','zoo marine umi noko abura island'],
 make:['発見|관찰과 놀이|Discovery','anpan art science faam museum aikuru canal'],
 calm:['ゆっくり|조용한 산책|Gentle walks','ohori art momochi bayside tower museum'],
 play:['体験する|함께 체험하기|Hands-on fun|动手体验','marine science umi zoo anpan aikuru'],
 park:['自然と公園|공원에서 놀기|Parks and nature','ohori noko odo abura umi island'],
 art:['文化とアート|문화와 예술|Arts and culture','art faam museum kushida machiya castle'],
 sea:['海辺の散歩|바다 산책|By the sea','momochi bayside island shika tower marine'],
 rain:['屋内で遊ぶ|실내에서 놀기|Indoor fun','science museum art marine anpan aikuru']
}
function interestField(){
 return '<label class="field">'+who('好きな遊び|아이가 좋아하는 활동|Favorite activity','好きな過ごし方|좋아하는 활동|What you enjoy|喜欢的活动')+'<select name="interest">'+Object.entries(interests).map(([k,[v]])=>'<option value="'+k+'" '+(plan.interest===k?'selected':'')+'>'+tr(v)+'</option>').join('')+'</select></label>'
}
function likes(p){return interests[plan.interest][1].split(' ').includes(p.id)}
const adventures={
 anpan:'まるいものをみつけよう！|동그란 모양을 찾아봐!|Find something round!',
 science:'ロケットのポーズ！|두 손을 머리 위로 모아 로켓이 되어 봐!|Put your hands up like a rocket!',
 umi:'はっぱのかたちをまねしよう！|손으로 나뭇잎 모양을 만들어 봐!|Make a leaf shape with your hands!',
 art:'畳で絵本を開こう！|다다미에서 그림책을 펼쳐 봐요. 어떤 그림이 좋아요?|Open a picture book on the tatami. Pick a favorite picture.',
 zoo:'耳の大きな動物を探そう！|귀가 커다란 동물을 찾아봐요!|Spot an animal with big ears!',
 marine:'魚のまねをしてみよう！|두 손으로 헤엄치는 물고기를 흉내 내 봐요!|Make a swimming fish with your hands!',
 canal:'水の音を探そう！|물소리가 어디서 들리는지 찾아봐요!|Listen for the sound of water!',
 hakata:'電車の音が聞こえるかな？|기차 소리가 들리나요?|Can you hear a train?',
 ohori:'水に映る空を見てみよう！|호수에 비친 하늘을 찾아봐요!|Find the sky reflected in the lake!',
 tower:'一番高い建物を指さそう！|가장 높은 건물을 가리켜 봐요!|Point to the tallest building!'
}
function familyNote(p){
 if(!plan.kids)return ''
 const info={
 anpan:['https://www.fukuoka-anpanman.jp/','入館料と各イベントの対象年齢を事前にご確認ください。|입장료와 프로그램별 참여 연령을 미리 확인하세요.|Check admission fees and age limits for each activity before you go.'],
 art:['https://www.fukuoka-art-museum.jp/guide/kids/','森のたねで絵本や壁のオブジェを楽しめます。|모리노타네에서 그림책을 읽거나 벽에서 떼어 내는 조형물로 놀 수 있어요.|Explore picture books and removable wall shapes at Mori no Tane.'],
 zoo:['https://zoo.city.fukuoka.lg.jp/news/detail/1359','ペンギンエリアからの坂に休憩所「ヤンゴン館」。|펭귄 구역에서 올라가는 경사로 중간에 양곤관 휴게소가 있어요.|Rest at Yangon House on the slope from the penguin area.']
 }[p.id]
 return info?'<p class="kidnote">'+tr(info[1])+' <a rel="noopener" target="_blank" href="'+info[0]+'">'+tr('公式|공식 안내|Official')+' ↗</a></p>':''
}
const seasons=[
 ['hakata','2026-11-07','2026-12-25','博多駅前クリスマスマーケット|하카타역 앞 크리스마스 마켓|Hakata Christmas Market','https://www.crossroadfukuoka.jp/feature/advent'],
 ['canal','2026-11-13','2027-02-28','キャナルイルミネーション|캐널시티 겨울 조명|Canal winter lights','https://yokanavi.com/features/256485']
]
function seasonList(date){return seasons.filter(([,start,end])=>start<=date&&date<=end)}
function walkBreak(a,b,leg){
 if(!leg?.walking||!a?.point||!b?.point||a===b)return ''
 const mid={point:a.point.map((x,i)=>(x+b.point[i])/2)}
 const radius=Math.min(.3,distance(a,b)/2)
 const p=Object.values(db).filter(q=>q!==a&&q!==b&&q.type!=='medical'&&q.type!=='hotel'&&
  level(q,'r')===2&&breakAvailable(q,leg)&&!closed(q)&&!ageBlocked(q)&&!strollerBlocked(q)&&distance(q,mid)<radius)
  .sort((x,y)=>distance(x,mid)-distance(y,mid))[0]
 const seat=seatBetween(a,b)
 return `<details class="more reststop"><summary>${tr('途中で休む|가는 길에 쉬기|Rest along the way')}</summary>
 ${p?`<button data-place="${p.id}">${name(p)} ↗</button>
 <small>${tr('直線の中間点から約|두 지점의 직선 중간점에서 약 |From the straight-line midpoint, about ')}${Math.round(distance(p,mid)*1000)} m · ${tr('道順・空席・利用条件は要確認|실제 동선·빈자리·이용 조건 확인 필요|Check walking route, seating and access')}</small>
 ${p.facilities.r.note&&forParty(tr(p.facilities.r.note),p)?`<p>${forParty(tr(p.facilities.r.note),p)}</p>`:''}`:''}
 ${seat?`<p>${spotLink(a,seat,tr(seatLabel))} · ${tr('前の場所から直線 |앞 장소에서 직선 |Direct from the last stop |距上一处直线 ')}${km(distance(a,seat)*1000)}</p><small>${mapNote()} · © OpenStreetMap</small>`:''}
 ${p||seat?'':`<small>${tr('途中の休憩所は未確認です。|중간에 쉴 수 있는 곳은 확인되지 않았어요.|No verified rest stop midway.')}</small>`}</details>`
}
function eventList(){
 const stops=tripStops(),events=seasonList(plan.date)
 return `<div class="events"><p>${md(plan.date)} · ${tr('期間のみ照合。時間・中止は公式情報で確認。|등록된 행사 기간만 비교해요. 시간과 취소 여부는 공식 안내에서 확인하세요.|Date matches only. Check hours and cancellations.')}</p>
 ${events.map(([id,start,end,title,url])=>`<article class="fest"><h2>${tr(title)}</h2><p>${md(start)} – ${md(end)}</p><div class="tools"><a class="button" target="_blank" rel="noopener" href="${url}">${tr('開催案内|행사 안내|Details')}${icon('external')}</a><button data-place="${id}">${name(db[id])} · ${tr(stops.includes(db[id])?'コース内|일정에 있음|On route':'場所を見る|장소 보기|View place')}</button></div></article>`).join('')||`<p>${tr('この日の登録行事はありません。|이날 등록된 행사가 없어요.|No listed events on this day.|当天没有收录的活动。')}</p>`}
 <div class="tools"><a class="button" target="_blank" rel="noopener" href="https://yokanavi.com/events">${tr('福岡のイベント一覧|후쿠오카 전체 행사|Fukuoka calendar')}${icon('external')}</a><a class="button" target="_blank" rel="noopener" href="https://www.crossroadfukuoka.jp/event">${tr('県内のまつり・地域イベント|후쿠오카현 소도시 행사·축제|Festivals across Fukuoka Prefecture')}${icon('external')}</a></div></div>`
}
function familyDialog(title,body){
 current=null;sos=null
 dialog.innerHTML='<div class="top"><h2>'+title+'</h2><button data-close aria-label="'+tr('閉じる|닫기|Close')+'">'+icon('close')+'</button></div>'+body
 if(!openDialog())dialog.scrollTop=0
}
const campaign={id:'tabi-bay',title:'タビと星あつめ|타비와 별 모으기|Collect stars with Tabi'}
function mascot(){
 return `<svg class="tabi" viewBox="0 0 200 172" aria-hidden="true">
 <ellipse cx="98" cy="161" rx="53" ry="7" fill="#398687" opacity=".18"/>
 <g class="float" stroke="#193e53" stroke-linejoin="round" stroke-width="4" fill="#fffefa">
 <path fill="#ffb437" d="M87 132q-35 7-26 18t35-4m13-14q35 7 26 18t-35-4"/>
 <path d="M63 95Q8 96 20 115t46 6"/>
 <path class="wave" d="M135 98Q174 53 182 74t-40 54"/>
 <path d="M60 92Q32 151 98 150t42-58" fill="#32baab"/>
 <path d="M58 97l42 33 40-33" fill="none" stroke="#fff" stroke-width="7"/>
 <path d="M65 94q-32-17-31-46 19-1 34 10M140 98q33-18 28-45-20 2-31 11" fill="#b8e6ed"/>
 <path d="M100 24C68 24 46 51 46 78c0 48 109 48 109 0 0-27-24-54-55-54Z"/>
 <path d="M68 37q-19-22 4-23Q88-4 103 11q22 1 9 23Z" fill="#fff"/>
 <path d="M68 38q23-12 47-5l-2-10q-24-6-48 5Z" fill="#186d83"/>
 <g fill="#193e53" stroke="none" class="blink"><ellipse cx="77" cy="72" rx="5" ry="8"/><ellipse cx="124" cy="72" rx="5" ry="8"/></g>
 <path d="M88 83q12-15 25 0-12 17-25 0" fill="#ffb437" stroke-width="3"/>
 <path d="M61 84h8m63 0h8" stroke="#ffa595" stroke-width="9" stroke-linecap="round"/>
 <path fill="#ffcf45" stroke-width="3" d="M99 112l6 9 11 1-8 8 2 11-11-5-9 5 1-11-8-8 11-1Z"/>
 </g></svg>`
}
function stampKey(){return 'tabion.stars.'+campaign.id+'.'+plan.date}
const playPlaces={
 zoo:['🐘','どうぶつ|동물원|Zoo','nature'],
 marine:['🐬','うみのなか|바닷속|Aquarium','nature'],
 umi:['🌳','そとあそび|뛰어놀기|Play outside','move'],
 anpan:['🎈','こどもミュージアム|호빵맨 뮤지엄|Anpanman','make'],
 science:['🚀','かがく|과학 놀이|Science','make'],
 ohori:['🦆','おさんぽ|호수 산책|Lake walk','calm'],
 canal:['⛲','ふんすい|분수 놀이|Fountains','make'],
 art:['🎨','えほん|그림책|Picture books','make'],
 tower:['🔭','タワー|전망대|Lookout','calm']
}
let kidStars=new Set(), kidVoice='', starBook=''
function sayKid(){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return
 speechSynthesis.cancel()
 const line=new SpeechSynthesisUtterance(kidVoice)
 line.lang=['ja-JP','ko-KR','en-US','zh-CN'][lang];line.rate=.86
 speechSynthesis.speak(line)
}
function kidScreen(title,body,voice){
 kidVoice=voice
 familyDialog(title,'<div class="playroom">'+body+'</div>')
 if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
  dialog.querySelector('.top h2').insertAdjacentHTML('afterend','<button data-kids="listen" aria-label="'+tr('きく|다시 듣기|Listen')+'">🔊</button>')
  if(youngest()>0)sayKid()
 }
}
function playRoute(id){
 const update={interest:playPlaces[id][2],focus:id,manual:null,mealId:'',pick:''}
 const trip=withPlan(onward({...plan,...update,kept:null}),()=>recommend())
 return {update,trip,ok:trip.stops.includes(db[id])}
}
function kidAction(d){
 const action=d.kids
 if(action==='listen')return sayKid()
 if(action==='route'||action==='stamp')return kidsTrip(+d.step||0,action==='stamp')
 if(starBook!==stampKey()){
  starBook=stampKey();kidStars=new Set()
  try{const ids=JSON.parse(localStorage.getItem(starBook));if(Array.isArray(ids))kidStars=new Set(ids)}catch{}
 }
 if(action==='home'){
  const ids=[],stops=recommend().stops
  const order=Object.keys(playPlaces)
  if(youngest()===1)order.unshift(...order.splice(order.indexOf('anpan'),1))
  for(const id of order){
   if(!closed(db[id])&&playRoute(id).ok)ids.push(id)
   if(ids.length===[2,2,4,6][youngest()])break
  }
  const title=youngest()===0?tr('親子でおでかけ|보호자와 함께 둘러보기|Explore together'):ids.length?tr('どこにいきたい？|어디 가고 싶어?|Where shall we go?'):tr(campaign.title)
  const hint=youngest()===0&&ids.length?tr('大人が場所を選んでください。|보호자가 장소를 골라 주세요.|Grown-ups, choose a place.'):ids.length?tr('えをおしてね！|사진을 눌러 봐!|Tap a picture!'):stops.length?tr('ほしをあつめよう！|별을 모아 봐!|Collect stars!'):tr('日付や条件を変えてね|날짜나 조건을 바꿔 봐!|Try another date or settings.')
  const next=Math.max(0,stops.findIndex(s=>!kidStars.has(s.id)))
  const tiles=ids.map(id=>{
   const [emoji,label]=playPlaces[id]
   return `<button class="playtile" data-kids="choose" data-id="${id}">${photos[id]||commons[id]?thumb(db[id]):'<span class="balloon">🎈</span>'}<b>${id==='anpan'?'':`<span aria-hidden="true">${emoji}</span>`}${tr(label)}</b></button>`
  }).join('')
  return kidScreen(title,`
   <div class="guidebird">${mascot()}<strong>${hint}</strong></div>
   <div class="playgrid">${tiles}</div>${thumbCredits(ids.map(id=>db[id]))}
   ${stops.length?`<button class="playgo" data-kids="route" data-step="${next}">⭐ ${tr('たびのスタンプ|여행 도장 모으기|Collect trip stars')} ${stops.filter(s=>kidStars.has(s.id)).length}/${stops.length}</button>`:''}
   <button class="playback" data-close>${tr('通常モードへ|기본 모드로|Back to planner')}</button>`,title+' '+hint)
 }
 const id=d.id,p=db[id],[emoji,label]=playPlaces[id]
 const wish=tr(label)+'!'
 if(action==='choose'){
  return kidScreen(tr('いいね！|좋아!|Great!'),`
   <div class="wish">${mascot()}${photos[id]||commons[id]?photo(p):''}<h3>${emoji} ${wish}</h3></div>
   <button class="playgo" data-kids="review" data-id="${id}">♥ ${tr('おとなにみせる|어른에게 보여주기|Show a grown-up')}</button>
   <button class="playback" data-kids="home">↩ ${tr('えらびなおす|다시 고르기|Choose again')}</button>`,wish)
 }
 if(kidVoice){window.speechSynthesis?.cancel();kidVoice=''}
 const {update,trip,ok}=playRoute(id)
 if(action==='apply'&&ok){
  dialog.close();revise(update);goToTrip();return
 }
 familyDialog(tr('保護者の確認|보호자 확인|For grown-ups'),`
  <h3>${emoji} ${name(p)}</h3>${familyNote(p)}
  ${ok?`<p>${md(plan.date)} · ${tr(interests[update.interest][0])}</p>
  <ol>${trip.stops.map(s=>'<li>'+name(s)+'</li>').join('')}</ol>
  <p>${tr('この日のコースと好みを変更します。個別の食事指定は解除されます。|이 날짜의 일정과 선호 활동을 바꿔요. 선택한 식당은 일정에서 빠져요.|Replaces this day’s route and activity preference and clears the meal selection.')}</p>
  <button class="playgo" data-kids="apply" data-id="${id}">${tr('このコースにする|이 일정 적용하기|Apply route')}</button>`:
  `<p class="warn">${tr('今の条件では組めません。エリア・時間・設備をご確認ください。|현재 조건에 맞는 코스가 없어요. 지역·시간·시설 조건을 확인해 주세요.|No match. Check the area, hours and facility requirements.')}</p>`}
  <button class="playback" data-kids="home">↩ ${tr('もどる|다시 고르기|Choose again')}</button>
  <button class="playback" data-close>${tr('変更せずに閉じる|기존 일정 유지|Keep current trip')}</button>`)
}
function kidsTrip(i,stamp){
 const stops=recommend().stops,p=stops[i]
 if(!p)return
 if(stamp){
  kidStars.add(p.id)
  try{localStorage.setItem(starBook,JSON.stringify([...kidStars]))}catch{}
 }
 const done=kidStars.has(p.id),last=i===stops.length-1
 const prompt=youngest()===0?tr('画面を置き、見えるものを赤ちゃんに話しかけましょう。|화면을 내려놓고 주변에 보이는 것을 아기에게 말해 주세요.|Put the screen away and tell your baby what you see.'):tr(adventures[p.id]||['まるをさがそう！|동그라미를 찾아봐!|Find a circle!','すきないろは？|좋아하는 색을 찾아봐!|Find your favorite color!','なにがきこえる？|어떤 소리가 들려?|What can you hear?'][i%3])
 const title=stops.map(s=>kidStars.has(s.id)?'★':'☆').join(' ')
 const praise=stops.every(s=>kidStars.has(s.id))?tr('ぜんぶあつめた！|별을 다 모았어!|All stars collected!'):tr('できたね！|해냈어!|Well done!')
 kidScreen(title,`<div class="kidstage"><h3>${name(p)}</h3>${photos[p.id]||commons[p.id]?photo(p):'<div class="balloon">'+(playPlaces[p.id]?.[0]||'🔍')+'</div>'}
 <div class="guidebird">${mascot()}<strong>${prompt}</strong></div>
 ${done?`<div class="prize">⭐ ${praise}</div>`:`<button class="playgo" data-kids="stamp" data-step="${i}">☆ ${tr('できた！|했어!|I did it!')}</button>`}
 <div class="kidnav"><button data-kids="${i?'route':'home'}" data-step="${i-1}">← ${tr('もどる|뒤로|Back')}</button>
 <button class="primary" data-kids="${last?'home':'route'}" data-step="${i+1}">${last?tr('おしまい|끝내기|Finish'):tr('つぎ|다음|Next')} →</button></div></div>`,stamp?praise:name(p)+'. '+prompt)
}
const deskCards=[
 ['ベッドガード・ベビーベッド|침대 가드·아기 침대|Bed rail or crib|婴儿床和床栏','ベッドガードやベビーベッドはありますか。対象年齢と予約内容を確認していただけますか。'],
 ['ミルク用のお湯|분유용 온수|Hot water for formula|冲奶用热水','ミルク用のお湯はどこでもらえますか。'],
 ['朝食のアレルゲン|조식 알레르기 표시|Breakfast allergens|早餐过敏原','朝食のアレルゲン表示と原材料を確認できますか。調理中に他の食材と接触する可能性も教えてください。'],
 ['休憩・おむつ替え|쉴 곳과 기저귀 교환대|Seating and changing tables|休息和换尿布','子どもと座って休める場所と、おむつ替えスペースはどこですか。'],
 ['ベビーカー・タクシー|유모차 경로와 택시|Stroller access and taxis|婴儿车和出租车','ベビーカーで行ける道を地図で教えてください。タクシーの手配もお願いできますか。'],
 ['子連れで入れる店|아이와 갈 식당|Family dining|亲子餐厅','子ども用の椅子があり、ベビーカーで入れる近くのお店を教えていただけますか。'],
 ['客室・ベッド・タオル|객실·침대 배치·수건|Room, beds and towels|房型、拼床和毛巾','予約した部屋タイプを確認できますか。ベッドを寄せて、タオルを追加していただけますか。'],
 ['小児科の受診|아이 진료 문의|Pediatric care|儿童就诊','子どもの体調が悪いです。今、子どもを診てもらえる医療機関を教えていただけますか。'],
 ['離乳食の持ち込み・温め|이유식 반입과 데우기|Baby food and reheating','持参した離乳食を店内で食べさせてもいいですか。温めていただくことはできますか。'],
 ['ベビーバス・消毒|아기 욕조와 젖병 소독|Baby bath and bottles','ベビーバスを借りられますか。哺乳瓶を消毒できる場所も教えてください。'],
 ['おむつ・離乳食の購入|기저귀·이유식 구입|Buying diapers and baby food','近くで子ども用のおむつや離乳食を買えるお店はありますか。'],
 ['年齢制限・付き添い|참여 연령과 보호자 동반|Age limits and supervision','何歳から参加できますか。保護者の付き添いや事前予約は必要ですか。'],
 ['ベビーカーが入る車|유모차를 실을 차량|Taxi with room for a stroller','ベビーカーが載せられる大きめのタクシーをお願いできますか。'],
 ['冷蔵・冷凍保管|냉장·냉동 보관|Cold storage','離乳食を冷蔵または冷凍で預かっていただけますか。'],
 ['近くの遊び場|주변 놀이터|Nearby play areas','小さな子どもと遊べる場所は近くにありますか。'],
 ['子ども用の椅子|아동 의자|High chair|儿童餐椅','子ども用の椅子をお借りできますか。ベビーカーのまま席に着くこともできますか。'],
 ['座れる場所|앉아서 쉴 곳|Somewhere to sit|可以坐下休息的地方','近くに座って休める場所はありますか。'],
 ['スーツケースの預かり|짐 맡기기|Leaving luggage|寄存行李','スーツケースを預かっていただけますか。預けられる時間と料金も教えてください。'],
 ['タクシー|택시 부르기|Calling a taxi|出租车','タクシーをお願いできますか。'],
 ['体調不良|몸이 안 좋을 때|Feeling unwell|身体不适','体調が悪いです。近くで今、診てもらえる医療機関を教えていただけますか。'],
 ['まいごのとき|길을 잃었어요|I am lost|走失时','まいごになりました。家族をさがしています。']
]
// For a child to hand to an adult. The stay's name goes in, never the child's name or a phone number.
const lostCard=deskCards.length-1
function lostText(){
 const stay=baseOf()
 return deskCards[lostCard][1]+(stay?.type==='hotel'?`<br>泊まっているホテルは「${stay.names[0]}」です。ホテルに連絡していただけますか。`:'<br>近くの交番に連絡していただけますか。')
}
const soloCards=[16,17,18,19,2,6]
function desk(i=0){
 // Someone without children may still be asked to buy nappies: the baby food cards open when they are chosen.
 const list=plan.kids?[...deskCards.keys()]:[8,10].includes(i)?[i,...soloCards]:soloCards
 if(!list.includes(i))i=list[0]
 familyDialog(tr('スタッフへのお願い|직원에게 보여주세요|Show staff'),
 (i===lostCard?'<div class="showcard" lang="ja"><p>'+lostText()+'</p></div>'+(baseOf()?.type==='hotel'?'':'<small>'+tr('宿を選ぶと、宿の名前も入ります。|숙소를 정하면 숙소 이름도 들어가요.|Choose a stay and its name goes in too.|确定住处后会加上住处名称。')+'</small>'):'<div class="deskcard"><small>日本語</small><p lang="ja">'+deskCards[i][1]+'</p></div>')+'<div class="deskgrid">'+list.map(j=>'<button data-desk="'+j+'" aria-pressed="'+(i===j)+'">'+tr(deskCards[j][0])+'</button>').join('')+'</div><small>'+tr('対応の可否は施設ごとに異なります。|시설마다 제공 여부가 달라요. 요청이나 예약이 전송되지는 않아요.|Availability varies. No request or booking is sent.')+'</small>')
}
function readLocal(key){try{return localStorage.getItem('tabion.'+key)||''}catch{return ''}}
function writeLocal(key,value){try{localStorage.setItem('tabion.'+key,value);return true}catch{return false}}
function travelTips(id){
 const p=byId(id)||privatePoint(id),key='note.'+id
 familyDialog(tr('旅のメモ|내 여행 메모|My travel notes'),`<div class="notebook">
 <label class="field">${tr('場所|장소|Place|地点')}<select id="tipAt">${placeOptions(id,true)}</select></label>
  <details open><summary>${tr('旅のメモを書く|여행 메모 쓰기|Write a note')}</summary>
 <textarea maxlength="360" id="memo" aria-label="${tr('メモ|내 여행 메모|Note')}" placeholder="${tr('休めた場所や行き方|쉬기 좋았던 위치나 찾아가는 길|A place to rest or how to get there')}">${escapeText(readLocal(key))}</textarea>
 <small>${tr('このブラウザだけに保存|이 브라우저에만 저장돼요|Stored only in this browser')}</small>
 <button class="primary" data-note="${id}">${tr('保存|저장|Save')}</button><small role="status" id="noteState"></small></details>
  ${p.type==='pin'?'':`<button class="wide" data-place="${id}">${name(p)} ${icon('chevron')}</button>`}</div>`)
}
function placeOptions(id,includeBases=false){
 const places=Object.values(db)
 if(includeBases)places.push(...lodgings,...(privatePoint(id)?[privatePoint(id)]:[]))
 return places.sort((a,b)=>name(a).localeCompare(name(b),langs[lang])).map(p=>`<option value="${p.id}" ${p.id===id?'selected':''}>${name(p)}</option>`).join('')
}
// Searches start from the family's chosen place, then the stay, then Hakata Station.
function homePoint(){return db[dayProgress().here]||baseOf()||db.hakata}
let entered=false,nickname=readLocal('guest.name').slice(0,12)
// How the app looks on this device: a colour, and a light or dark screen. Values are in style.css; warning and danger do not follow the colour.
// Keep the number of colours even: the settings show two in a row.
const colors={blue:'青|파랑|Blue|蓝色',sky:'水色|하늘|Sky|天蓝色',navy:'ネイビー|남색|Navy|深蓝色',violet:'紫|보라|Violet|紫色',magenta:'赤紫|자주|Magenta|紫红色',green:'緑|초록|Green|绿色',olive:'オリーブ|올리브|Olive|黄绿色',mono:'モノトーン|흑백|Black & white|黑白'}
const modes={auto:'自動|자동|Auto|自动',light:'ライト|밝게|Light|日间',dark:'ダーク|어둡게|Dark|夜间'}
let color=readLocal('color');if(!Object.hasOwn(colors,color))color='blue'
let mode=readLocal('mode');if(!Object.hasOwn(modes,mode))mode='auto'
const deviceDark=matchMedia('(prefers-color-scheme:dark)')
function paint(){
 const root=document.documentElement
 root.dataset.color=color;root.dataset.mode=mode==='dark'||mode==='auto'&&deviceDark.matches?'dark':'light'
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--surface').trim()
}
deviceDark.addEventListener('change',paint)
// Step 0 is the start screen, 1 to 3 the questions. Nothing is stored and no route is worked out until they are answered.
// dated: the family picked the dates. open: the next tap in the calendar sets the last day. late: nothing was left today. cut: over maxTrip.
const ask={step:0,age:-1,second:false,end:'',nap:false,feed:null,land:'',takeoff:'',week:'',dated:false,open:false,late:false,cut:false}
const askKey='tabion.ask'
function saveAsk(){
 if(entered)return
 try{
  if(!ask.step){sessionStorage.removeItem(askKey);return}
  sessionStorage.setItem(askKey,JSON.stringify({ask,plan:{kids:plan.kids,age:plan.age,sibling:plan.sibling,buggy:plan.buggy,date:plan.date,base:plan.base,short:plan.short,pause:plan.pause,napAt:plan.napAt,napMin:plan.napMin,interest:plan.interest}}))
 }catch{}
}
function clearAsk(){try{sessionStorage.removeItem(askKey)}catch{}}
function loadAsk(){
 try{
  const raw=sessionStorage.getItem(askKey)
  if(!raw)return
  const o=JSON.parse(raw),a=o?.ask
  if(!a||typeof a!=='object'||![1,2,3].includes(a.step))return
  const time=/^([01]\d|2[0-3]):[0-5]\d$/
  if(o.plan&&typeof o.plan==='object')Object.assign(plan,sanitize(o.plan))
  ask.step=a.step
  if([-1,0,1,2,3].includes(a.age))ask.age=a.age
  for(const k of ['second','nap','dated','open','late','cut'])if(typeof a[k]==='boolean')ask[k]=a[k]
  if(a.feed===null||typeof a.feed==='boolean')ask.feed=a.feed
  if(typeof a.land==='string'&&(a.land===''||time.test(a.land)))ask.land=a.land
  if(typeof a.takeoff==='string'&&(a.takeoff===''||time.test(a.takeoff)))ask.takeoff=a.takeoff
  if(validDate(a.end))ask.end=a.end
  if(validDate(a.week))ask.week=a.week
  if(plan.date<today){plan.date=today;ask.land=''}
  if(!ask.end||ask.end<plan.date){ask.end=plan.date;ask.takeoff=''}
  if(ask.week&&ask.week<weekStart(today))ask.week=''
 }catch{}
}
const nursing=()=>plan.kids&&(ask.feed??youngest()===0)
const answered=()=>!plan.kids||ask.age>=0
// Neutral until the traveller has said who is going.
const tripTitle=()=>entered&&plan.kids?tr('子どもと楽しむ福岡|아이와 함께 후쿠오카|Fukuoka with kids'):tr('自分のペースで、福岡|내 속도로 후쿠오카|Fukuoka at your pace|按喜欢的节奏游福冈')
const napDefaults=()=>({napAt:'13:00',napMin:youngest()<2?90:0})
function welcome(){
 return `<section class="welcome"><figure class="scene"><img src="place-ohori.webp" alt="" width="800" height="533">${mascot()}<figcaption>${photoSource('ohori')}</figcaption></figure>
 <h1 tabindex="-1">${tr('子どもと過ごす福岡の一日|아이와 함께하는 후쿠오카 하루|A day in Fukuoka with kids|带孩子玩福冈的一天')}</h1>
 <p class="lead">${tr('年齢とお昼寝に合う日程を。授乳室やおむつもすぐ探せます。|나이와 낮잠에 맞춰 일정을 짜고, 수유실과 기저귀도 바로 찾아 드려요.|Plans that fit age and naps. Find nursing rooms and diapers right away.|按年龄和午睡安排行程，也能马上找到哺乳室和尿布。')}</p>
 ${carryLine()}${baseOf()?`<p class="notice">${tr('出発地|출발 기준|Starting point|出发地')} · ${name(baseOf())}</p>`:''}
 <label class="field">${tr('言語|언어|Language|语言')}<select id="startLang">${langNames.map((l,i)=>`<option value="${i}" ${lang===i?'selected':''}>${l}</option>`).join('')}</select></label>
 <div class="askfoot"><button class="primary" data-start>${tr('はじめる|시작하기|Start|开始')}${icon('chevron')}</button>
 <button data-sos>${icon('sos')}${tr('授乳室・おむつ・病院をすぐ探す|수유실·기저귀·병원 바로 찾기|Find nursing, diapers or a doctor|马上找哺乳室、尿布、医院')}</button>
 <small>${tr('このブラウザにのみ保存されます。|여행 기록은 이 브라우저에만 저장돼요.|Your trips stay in this browser.')}</small></div></section>`
}
// The trip's dates: the first tap is the first day, the second the last. The app moves them only while nobody has picked any.
const calDays=28,weekStart=d=>addDays(d,-dayOf(d))
function suggestStart(){
 if(ask.dated||ask.land||ask.takeoff||incoming)return
 const free=withPlan(leaveNow({...familyOf(plan),date:today}),()=>recommend().stops.length)
 plan.date=ask.end=free?today:addDays(today,1);ask.late=!free
}
function rangeCalendar(){
 const start=plan.date,end=ask.end,n=(Date.parse(end)-Date.parse(start))/864e5+1
 ask.week||=weekStart(start<addDays(weekStart(today),calDays)?today:start)
 const from=ask.week,cells=Array.from({length:calDays},(_,i)=>addDays(from,i)),off=d=>d<today||d>lastDate()
 const stop=cells.includes(end)?end:cells.find(d=>!off(d)),part=d=>(d===start?' · '+tr('開始|시작|Start|开始'):'')+(d===end?' · '+tr('終了|끝|End|结束'):'')
 const note=ask.late?'今日は行ける所がなく、明日から組みます|오늘은 갈 수 있는 곳이 끝나서 내일부터 짤게요|Nothing fits today, so we start tomorrow|今天已没有可去的地方，从明天开始':
  ask.cut?`最長${maxTrip}日のため、終了日を早めました|최대 ${maxTrip}일이라 끝나는 날을 줄였어요|${maxTrip} days at most, so the end moved up|最多${maxTrip}天，已提前结束日期`:
  ask.open?'最終日を押してください。1日なら「次へ」|마지막 날을 누르세요. 하루면 "다음"|Tap the last day, or Next for one day|请点最后一天，只玩一天请点下一步':
  '初日と最終日を順に押してください|시작하는 날과 마지막 날을 차례로 누르세요|Tap the first day, then the last|请先点第一天，再点最后一天'
 return `<div class="cal"><div class="calHead"><p><b>${md(start)}${n>1?' – '+md(end):''} · ${n}${tr(n>1?'日間|일| days|天':'日間|일| day|天')}</b><small id="calNote">${tr(note)}</small></p>
 <button data-week="${-calDays}" ${from<=today?'disabled':''} aria-label="${tr('前の4週間|이전 4주|Previous 4 weeks|前4周')}">${icon('back')}</button><button data-week="${calDays}" ${addDays(from,calDays)>lastDate()?'disabled':''} aria-label="${tr('次の4週間|다음 4주|Next 4 weeks|后4周')}">${icon('chevron')}</button></div>
 <div class="calGrid" role="group" aria-label="${tr('旅行の日程|여행 기간|Trip dates|旅行日期')} · ${md(from)} – ${md(cells.at(-1))}">${cells.slice(0,7).map(d=>`<span aria-hidden="true">${weekName(d)}</span>`).join('')}${cells.map((d,i)=>`<button data-pick="${d}" ${d===start||d===end?'class="edge"':''} aria-pressed="${d>=start&&d<=end}" aria-label="${md(d)}${part(d)}" ${d===end?'aria-describedby="calNote"':''} tabindex="${d===stop?0:-1}" ${off(d)?'disabled':''}>${!i||d.endsWith('-01')?+d.slice(5,7)+'/':''}${+d.slice(8)}</button>`).join('')}</div></div>`
}
function pickDate(d){
 if(d<today||d>lastDate())return
 const second=ask.open&&d>=plan.date,last=addDays(plan.date,maxTrip-1)
 ask.cut=second&&d>last
 if(second)ask.end=ask.cut?last:d
 else plan.date=ask.end=d
 if(ask.end<ask.week)ask.week=weekStart(plan.date) // cut back to a day that is no longer on screen
 Object.assign(ask,{open:!second,dated:true,late:false})
 saveAsk();render();($(`[data-pick="${ask.end}"]`)||$(`[data-pick="${d}"]`)).focus({preventScroll:true})
}
function turnWeeks(n){ask.week=addDays(ask.week,n);saveAsk();render()}
document.addEventListener('keydown',e=>{
 const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key],at=step&&e.target.dataset?.pick
 if(!at)return
 e.preventDefault()
 const d=addDays(at,step),find=()=>$(`[data-pick="${d}"]`)
 if(d<today||d>lastDate())return
 if(!find())turnWeeks(Math.sign(step)*calDays)
 $('.calGrid [tabindex="0"]').tabIndex=-1;find().tabIndex=0;find().focus()
})
function questions(){
 if(!ask.step)return welcome()
 ask.end||=plan.date
 const {step}=ask,ready=step>1||answered()
 const title=['旅のメンバーは？|누구와 여행하나요?|Who are you travelling with?|有哪些同行人员？','旅行はいつですか？|언제 여행하나요?|When is your trip?|什么时候旅行？',plan.kids?'お昼寝と授乳は？|낮잠과 수유는 어떤가요?|Naps and feeding?|午睡和喂奶情况？':'どんなペースがいいですか？|어떤 속도가 편한가요?|What pace suits you?|喜欢什么节奏？'][step-1]
 const body=step===1?partyField(true)+(!plan.kids?'':`<fieldset><legend>${tr('お子さんの年齢|아이 나이|Child’s age')}</legend><div class="segments">${ages.map((a,i)=>segment('age',i,ageText(i),ask.age===i)).join('')}</div></fieldset>
 ${ask.second?`<fieldset class="sibling"><legend>${tr('もう一人の年齢|둘째 나이|Second child’s age|第二个孩子的年龄')}</legend><div class="segments">${ages.map((a,i)=>segment('sibling',i,ageText(i),plan.sibling===i)).join('')}</div></fieldset>`:''}
 <div class="also"><button data-add-sibling>${icon(ask.second?'minus':'plus')}${tr(ask.second?'もう一人を外す|둘째 빼기|Remove second child|移除第二个孩子':'もう一人追加|둘째 추가|Add a second child|添加第二个孩子')}</button>
 ${check('buggy',buggyLabel)}</div>`):step===2?`${rangeCalendar()}
 <div class="stayrow"><label class="field">${tr('宿|숙소|Stays')}<select id="askBase">${stayOptions(plan.kids&&plan.napMin?'まだ未定 · 午後は空けます|아직 미정 · 오후는 비워 둠|Not decided · free afternoon|尚未决定 · 下午留空':'まだ未定|아직 미정|Not decided yet|尚未决定')}</select></label><button data-pickbase>${icon('pin')}${tr('地図|지도|Map|地图')}</button></div>
 <details class="more" ${ask.land||ask.takeoff?'open':''}><summary>${tr('飛行機の時刻がわかります|항공 시각을 알아요|I know my flight times|我知道航班时间')}</summary>
 <div class="pair"><label class="field">${tr('福岡に到着する時刻|후쿠오카 도착 시각|Landing in Fukuoka|到达福冈时间')}<select id="askLand">${timeOptions(ask.land,360,1790,10,'未定|미정|Not set|未定')}</select></label>
 <label class="field">${tr('福岡を出発する時刻|후쿠오카 출발 시각|Take-off from Fukuoka|离开福冈时间')}<select id="askTakeoff">${timeOptions(ask.takeoff,360,1790,10,'未定|미정|Not set|未定')}</select></label></div>
 <p>${tr(airportNote)}</p></details>`:
 `${plan.kids?'':check('short','移動を少なく（最大2か所）|짧은 일정 (최대 2곳)|Short trip (up to 2 stops)')+check('pause','2か所ごとに30分休憩|두 곳마다 30분 식사·휴식|30 min meal / rest after every two stops')}
 ${plan.kids||stayBase()?`<div class="pair"><label class="field">${who(...napWords.start)}<select id="askNapAt" ${plan.napMin?'':'disabled'}>${napTimes()}</select></label>
 <label class="field">${who(...napWords.length)}<select id="askNapMin">${napOptions()}</select></label></div>`:`<p>${tr('宿を選ぶと、途中で戻って休む時間も入れられます。|숙소를 정하면 중간에 돌아가 쉬는 시간도 넣을 수 있어요.|Once you choose a stay, you can add time to go back and rest.|确定住处后，还可以安排中途回去休息。')}</p>`}
 ${!plan.kids?'':`<fieldset><legend>${tr('授乳していますか？|수유하나요?|Are you nursing or bottle-feeding?|需要喂奶吗？')}</legend><div class="segments">${segment('nursing',1,tr('はい|네|Yes|是'),nursing())}${segment('nursing',0,tr('いいえ|아니요|No|否'),!nursing())}</div></fieldset>`}
 <fieldset class="likes"><legend>${tr('好きなこと（任意）|좋아하는 활동 (선택)|Favourite activity (optional)|喜欢的活动（可选）')}</legend><div class="segments">${destinations.map(([k])=>k==='all'?'any':k).map(k=>segment('interest',k,tr(interests[k][0]),plan.interest===k)).join('')}</div></fieldset>`
 return `<section class="ask${step===1?' step1':''}"><div class="askhead"><button data-back-question aria-label="${tr('戻る|이전|Back')}">${icon('back')}</button>${carryLine()||`<span class="plBar"><i style="width:${step/3*100}%"></i></span>`}<span>${step} / 3</span></div>
 <div class="asker">${mascot()}<h1 tabindex="-1">${tr(title)}</h1></div>${step===1&&incoming?`<p>${tr('選んで次へ進むと、共有された日程が開きます。|고르고 다음을 누르면 공유받은 일정을 열어요.|Choose and tap Next to open the shared trip.|选择后点下一步，即可打开分享的行程。')}</p>`:''}<div class="askbody">${body}</div>
 <div class="askfoot">${step===1&&!incoming&&!ask.second?`<button class="textlink" data-tab="1">${tr('日程なしで見てみる|일정 없이 둘러보기|Browse without a plan|不安排行程，先看看')}</button>`:''}<button class="primary" data-next-question ${ready?'':'disabled'}>${tr(step===3?'日程を作る|일정 만들기|Make my itinerary|生成行程':'次へ|다음|Next')}</button></div></section>`
}
const maxTrip=14
function answer(t){
 if(t.name==='kids'){
  ask.nap=false;ask.feed=null;ask.second=false
  Object.assign(plan,t.value==='1'?{...kidsStart(),age:ask.age<0?defaults.age:ask.age,short:false,pause:false}:soloStart(plan))
  if(plan.kids)Object.assign(plan,napDefaults())
  saveAsk();render();return $('[name=kids]:checked').focus()
 }
 if(t.name==='age')ask.age=plan.age=+t.value
 if(['short','pause'].includes(t.name))plan[t.name]=t.checked
 if(t.name==='sibling')plan.sibling=+t.value
 if(t.name==='buggy')plan.buggy=t.checked
 if(['age','sibling'].includes(t.name)&&!ask.nap)Object.assign(plan,napDefaults())
 if(t.name==='nursing')ask.feed=t.value==='1'
 if(t.name==='interest')plan.interest=t.value
 if(t.id==='askBase'){
  const was=plan.date
  plan.base=t.value;suggestStart()
  if(plan.date!==was)render()
 }
 if(t.id==='askLand')ask.land=t.value
 if(t.id==='askTakeoff')ask.takeoff=t.value
 if(ask.step===2)checkFlight()
 if(t.id==='askNapAt'&&t.value||t.id==='askNapMin'){
  ask.nap=true
  if(t.id==='askNapAt')plan.napAt=t.value
  else{plan.napMin=+t.value;$('#askNapAt').disabled=!plan.napMin}
 }
 saveAsk()
 $('[data-next-question]').disabled=!answered()
}
// Marks the time that cannot work. The browser shows the reason on that field.
function checkFlight(){
 const error=flightError(ask.land,ask.takeoff,ask.end===plan.date)
 for(const id of ['askLand','askTakeoff'])$('#'+id).setCustomValidity(error?.[0]===id?tr(error[1]):'')
}
// A second tap meant for the screen just replaced must not act on the new one. Pointers only: keys are not held.
let holding
function holdTaps(){
 document.body.classList.add('taphold');clearTimeout(holding)
 // Counted from when the new screen is painted, so a slow draw does not use the time up.
 requestAnimationFrame(()=>{clearTimeout(holding);holding=setTimeout(()=>document.body.classList.remove('taphold'),450)})
}
function questionAction(d){
 if('addSibling'in d){ask.second=!ask.second;if(!ask.second)plan.sibling=-1;if(!ask.nap)Object.assign(plan,napDefaults());saveAsk();return render()}
 if('backQuestion'in d)ask.step--
 else if('start'in d)ask.step=1
 else if(!answered())return
 else{
  if(ask.step===2)checkFlight()
  const wrong=[...document.querySelectorAll('.ask :is(input,select)')].find(el=>!el.checkValidity())
  if(wrong){const box=wrong.closest('details');if(box)box.open=true;wrong.reportValidity();return}
  if(ask.step===3){holdTaps();return finishQuestions()}
  ask.step++
  if(ask.step===2)suggestStart()
 }
 saveAsk();holdTaps();render();window.scrollTo(0,0);$('main h1').focus()
 if(ask.step===2&&incoming)sharedView()
}
// One saved day per date.
function finishQuestions(){
 const at=new Date(),now=nowJST(at) // read once, so the date and the time belong together
 refreshDay(at)
 Object.assign(plan,{play:true,kept:null,again:null},plan.kids?{needs:nursing()?[...defaults.needs]:defaults.needs.filter(k=>k!=='n'),feed:nursing()||youngest()>1?180:0}:{needs:['r']})
 const first=plan.date,plain=[]
 // In date order: each day skips the places already stored for the days before it.
 for(let d=first;d<=ask.end;d=addDays(d,1))delete days[d]
 tripAhead=ask.end>first
 let left=null,put='' // what a guide page sent, on the first day it fits
 for(let d=first;d<=ask.end;d=addDays(d,1)){
  const day=leaveNow({...familyOf(plan),date:d,...flightDay(d===first&&ask.land,d===ask.end&&ask.takeoff)},now)
  if(carry&&!put&&!withPlan(day,moving)){
   const out=bring(day)
   if(out.length)left??={day,out}
   if(!out.length||carry.stops)put=d
  }
  if(!day.kept)withPlan(day,()=>{
   const ids=recommend().stops.map(p=>p.id)
   if(ids.length)day.kept=ids
  })
  // A favourite activity never costs a day its visits.
  if(!day.kept&&day.interest!=='any')withPlan({...day,interest:'any'},()=>{
   const ids=recommend().stops.map(p=>p.id)
   if(ids.length){Object.assign(day,{interest:'any',kept:ids});plain.push(d)}
  })
  days[d]=snapshot(day)
 }
 tripAhead=false
 // The first day was planned before the trip had other days. If none of them could take a main place, it tries once more.
 if(!carry?.stops)withPlan(restore({...days[first],kept:null}),()=>{
  const ids=wantMain()&&!moving()?recommend().stops.map(p=>p.id):[]
  if(ids.some(id=>fitOf(db[id])===2))days[first].kept=ids
 })
 plan=restore(days[first]);entered=true;clearAsk()
 // The first day opens, so it says where the place went, or why it went nowhere.
 if(carry&&!put)left??={day:plan,out:[carry.focus||carry.stops].flat()}
 if(left)miss(left.day,left.out,carry.focus&&put)
 else if(put>first&&carry.focus)miss(plan,[carry.focus],put)
 if(missed)missed.date=first
 endCarry();dropEntry('near')
 persist();goToTrip(3)
 if(plain.length)statusMessage(plain.map(md).join(', ')+tr('は、選んだ活動に合う場所がなく「おまかせ」で組みました|에는 고른 활동에 맞는 곳이 없어 골고루 짰어요|: nothing matched your activity, so we planned a mix|没有符合所选活动的地点，已综合安排'))
}
function postcard(){
 const stops=recommend().stops
 familyDialog(tr('旅の絵はがき|여행 엽서|Trip postcard|旅行明信片'),`<div class="postcard">${mascot()}<strong>${nickname?escapeText(nickname)+' · ':''}Fukuoka</strong><span>${md(plan.date)}</span><p>${stops.map(name).join(' → ')||tr('旅の計画を立てよう|일정을 만들어 보세요|Plan a trip')}</p></div>`)
}
// What the family has already been shown: page tours and the home screen offer.
const seen=new Set(readLocal('seen').split(',').filter(Boolean))
function markSeen(key){seen.add(key);writeLocal('seen',[...seen].join(','))}
const pageKey=()=>['trip','find','saved','home'][view]
const tours={
 home:[
  ['.tripcard','次にすることはここに|지금 할 일은 여기 있어요|What’s next is here|接下来做什么看这里','旅の前は予定、当日は次の場所と道順が出ます。|여행 전에는 일정을, 당일에는 다음 장소와 길찾기를 보여 줘요.|Before the trip you see the plan. On the day, the next stop and directions.|出发前显示行程，当天显示下一站和路线。'],
  ['.portal','何を探しますか？|무엇을 찾을까요?|What are you looking for?|想找什么？','宿や食事、休める場所などへすぐ移動します。|숙소와 식당, 쉴 곳을 바로 찾아요.|Jump to stays, food or places to rest.|直接查找住处、餐厅或休息处。'],
  ['.themes','テーマで一日を作る|테마로 하루를 바꿔요|Theme your day|按主题安排一天','日程を確認してから適用できます。|일정을 미리 보고 마음에 들면 적용해요.|Preview the day before you apply it.|可以先预览行程，再决定是否应用。']],
 trip:[
  ['.days','日付ごとの日程|날짜마다 일정이 따로 있어요|A plan for each date|每天都有单独的行程','＋で日付を追加。旅の条件は引き継ぎます。|+를 눌러 날짜를 더해요. 여행 조건은 그대로 이어받아요.|Tap + to add a date. Your trip settings carry over.|点＋添加日期，行程条件会保留。'],
  ['.cond1','旅の条件|여행 조건이에요|Your trip settings|行程条件','旅のメンバーや休む時間、宿を変えると日程を作り直します。|함께 가는 사람과 쉬는 시간, 숙소를 바꾸면 일정을 다시 짜요.|Change who is going, rest times or your stay and the day is planned again.|修改同行人员、休息时间或住处后会重新安排行程。'],
  ['[data-edit]','自由に直せます|마음대로 고쳐도 돼요|Change it your way|可以自由调整','場所を足したり、順番を入れ替えたりできます。直した日程が優先です。|장소를 더하거나 순서를 바꿔요. 직접 고친 일정이 항상 먼저예요.|Add stops or reorder them. Your own version always comes first.|可以添加地点或调整顺序，修改后的行程优先。']],
 find:[
  ['.search','名前で探す|이름으로 찾아요|Search by name|按名称查找','場所やお店の名前を入れてください。|장소나 식당 이름을 적어 보세요.|Type the name of a place or restaurant.|请输入地点或餐厅名称。'],
  ['.chips','必要な設備で絞り込む|필요한 시설만 골라요|Filter by what you need|按所需设施筛选','2つ選ぶと、どちらも確認できた場所だけが残ります。|두 개를 고르면 둘 다 확인된 곳만 남아요.|Pick two and only places with both remain.|选择两项后，只显示两项都有的地点。'],
  ['.viewtoggle','地図でも見られます|지도로도 볼 수 있어요|See it on the map|也可以看地图','番号は一覧と同じです。|번호는 목록과 같아요.|Numbers match the list.|编号与列表一致。']],
 saved:[
  ['.plTabs','旅の準備をひとつに|여행 준비를 한곳에 모아요|Everything for your trip|旅行准备都在这里','ハートを押した場所、メモ、予定、持ち物があります。|하트를 누른 장소와 메모, 플래너, 준비물이 있어요.|Saved places, notes, planner and packing list.|收藏的地点、笔记、计划和行李清单。']]
}
let tourAt=-1
const tourSteps=()=>tours[pageKey()].filter(([s])=>$(s)?.checkVisibility())
function tipCard(){
 return seen.has('home')?'':`<div class="tip">${icon('info')}<p>${tr('はじめての画面ですか？|이 화면은 처음이죠?|New to this screen?|第一次来这里吗？')}</p>
 <button data-guide>${tr('見てみる|둘러보기|Show me|看看')}</button><button data-tip-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>`
}
function showTour(i){
 const box=$('#tour'),steps=tourSteps()
 if(i>=steps.length)return box.close()
 tourAt=i
 const [selector,title,body]=steps[i]
 box.innerHTML=`<div class="hole"></div><section class="coach"><small>${i+1} / ${steps.length}</small><h2 id="tourTitle" tabindex="-1">${tr(title)}</h2><p>${tr(body)}</p>
 <div class="coachFoot">${i?`<button data-tour="${i-1}">${tr('戻る|이전|Back')}</button>`:`<button data-tour="99">${tr('スキップ|건너뛰기|Skip')}</button>`}<button class="primary" data-tour="${i+1}">${tr(i===steps.length-1?'始める|시작하기|Start':'次へ|다음|Next')}</button></div></section>`
 if(!box.open)box.showModal()
 window.scrollTo(0,$(selector).getBoundingClientRect().top+scrollY-88)
 placeTour();box.querySelector('h2').focus({preventScroll:true})
}
// The card stays at the bottom, in reach of the thumb. It moves up only when the target is down there.
function placeTour(){
 const box=$('#tour'),target=box?.open&&$(tourSteps()[tourAt]?.[0])
 if(!target)return
 const r=target.getBoundingClientRect(),h=box.querySelector('.coach').offsetHeight,up=r.top>innerHeight-h-80
 box.classList.toggle('up',up)
 const bottom=Math.min(r.bottom+8,innerHeight-(up?0:h+32))
 Object.assign(box.querySelector('.hole').style,{top:r.top-8+'px',left:r.left-8+'px',width:r.width+16+'px',height:Math.max(48,bottom-r.top+8)+'px'})
}
window.addEventListener('resize',placeTour)
// Home screen install. Chrome hands over a prompt; elsewhere the family gets the steps.
let installEvent=null
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
const iPhone=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1
const installLabel='ホーム画面に追加|홈 화면에 추가|Add to home screen|安装应用'
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;if(entered&&view===3&&!document.querySelector('dialog[open]'))render()})
window.addEventListener('appinstalled',()=>{installEvent=null;markSeen('install');if(entered)render()})
function installCard(){
 return installed()||seen.has('install')||!installEvent&&!iPhone()?'':`<div class="tip">${icon('home')}<p>${tr('ホーム画面に置くと、旅先ですぐ開けます。|홈 화면에 두면 여행 중에 바로 열 수 있어요.|Keep it on your home screen and open it quickly on the trip.|安装后，旅途中可以立即打开。')}</p>
 <button data-install>${tr('追加|추가|Add|添加')}</button><button data-install-close aria-label="${tr('閉じる|닫기|Close')}">${icon('close')}</button></div>`
}
function install(){
 if(installEvent){const e=installEvent;installEvent=null;e.prompt();return e.userChoice.then(({outcome})=>{if(outcome==='accepted')markSeen('install');if(entered)render()})}
 const steps=iPhone()?['Safariの共有ボタンを押します。|Safari 아래쪽의 공유 버튼을 눌러요.|Tap the Share button in Safari.|点击 Safari 的分享图标。','「ホーム画面に追加」を選びます。|"홈 화면에 추가"를 골라요.|Choose “Add to Home Screen”.|选择带＋图标的“添加”选项。']:
  ['ブラウザのメニューを開きます。|브라우저 메뉴를 열어요.|Open your browser menu.|打开浏览器菜单。','「ホーム画面に追加」か「インストール」を選びます。|"홈 화면에 추가"나 "앱 설치"를 골라요.|Choose “Add to Home screen” or “Install app”.|选择“安装应用”或“添加”。']
 familyDialog(tr(installLabel),`<ol class="steps">${steps.map(s=>`<li>${tr(s)}</li>`).join('')}</ol>
 ${iPhone()?`<p class="warn">${tr('今の日程がアプリに移らないことがあります。先にバックアップを保存してください。|지금 일정이 홈 화면 앱으로 옮겨지지 않을 수 있어요. 백업 파일을 먼저 저장해 주세요.|Your trip may not carry over to the home screen app. Save a backup file first.|当前行程可能不会转到安装后的应用，请先保存备份。')}</p><button data-tools>${tr('バックアップ保存|백업 파일 저장|Download backup|下载备份')}</button>`:''}`)
}
// Home: day strip, settings line, the trip card (todayView in app.js), shortcuts, places and help.
// The family's settings in one line; home and the itinerary both start with it.
const conditionLine=(lead='')=>`<p class="cond1"><span>${lead}${summary()}</span><button class="textlink" data-settings>${tr('変更|바꾸기|Change|修改')}</button></p>`
const greetName=()=>nickname?escapeText(nickname)+' · ':''
// Before the trip: how long until it starts. On the day the strip says it.
function greeting(){
 const left=Math.round((Date.parse(plan.date)-Date.parse(today))/864e5)
 return `<div class="greeting">${mascot()}<div><h1>${left>0?tr(`旅まであと${left}日|여행까지 ${left}일|${left} days to go|距离旅行还有${left}天`):tr('過去の記録|지난 여행 기록|Past trip')}</h1>${conditionLine(greetName())}</div></div>`
}
const portals=[['hotel','宿|숙소|Stays'],['spot','体験|체험|Play|体验'],['food','食事|식당|Food|餐厅'],['park','公園|공원|Parks'],['event','行事|행사|Events|活动'],['near','授乳室|수유실|Nursing']]
function shortcutArt(){
 return {
 hotel:'<path fill="#ffb465" d="M2 10L6 4h12l4 6Z"/><path fill="#fff" d="M4 10h16v11H4z"/><path fill="#76bdec" d="M10 21v-6h4v6M7 12h1m8 0h1"/>',
 spot:'<path fill="#90caea" d="M3 15 7 5h3v11m11-1L17 5h-3v11M9 10h6"/><g fill="#91d1f6"><circle cx="6.5" cy="16" r="5"/><circle cx="17.5" cy="16" r="5"/></g><path stroke="white" d="M4 16l2-2m9 2 2-2"/>',
 food:'<path d="m6 9 14-6M8 9l13-3"/><path fill="#ff7a68" d="M2 11h20q-2 10-10 10T2 11Z"/><path fill="#ffcf60" d="M3 11q9-6 18 0Z"/><path stroke="white" d="M5 14h14"/>',
 park:'<path fill="#70c66c" d="M7 2 1 12h3l-3 5h12l-3-5h3Z"/><path d="M7 17v5m7-4v4m6-4v4"/><path fill="#ffb04a" d="M12 12h10v6H12Z"/>',
 event:'<path d="M2 3q10 6 20 0M6 14v4m12-4v4M12 17v4"/><g fill="#ff9471"><rect x="3" y="5" width="6" height="9" rx="3"/><rect x="15" y="5" width="6" height="9" rx="3"/></g><rect x="9" y="7" width="6" height="10" rx="3" fill="#ffd685"/>',
 near:'<path fill="#b8e6ed" d="M8 9h8l1 3v8q0 2-2 2H9q-2 0-2-2v-8Z"/><path fill="#ffb465" d="M8 6h8v3H8Z"/><path fill="#ff9471" d="M10 6V4q0-2 2-2t2 2v2Z"/><path d="M10 14h3m-3 4h3"/>'
 }
}
const artSvg=paths=>`<svg class="art" viewBox="0 0 24 24" aria-hidden="true" stroke="#183854" stroke-width="1.35" fill="none" stroke-linejoin="round" stroke-linecap="round">${paths}</svg>`
// A place without its own photo gets the shortcut picture of its kind; a kind without one keeps its icon.
const catArt=p=>{const k=p.parent?'food':{spot:'spot',park:'park',hotel:'hotel',food:'food',restaurant:'food',event:'event'}[categoryOf(p)];return k?artSvg(shortcutArt()[k]):placeIcon(p)}
function shortcutsBar(){
 const art=shortcutArt()
 return `<div class="portal">${portals.map(([k,t])=>k==='near'&&!plan.kids?['rest','座れる場所|쉴 곳|Rest|休息处']:[k,t]).map(([k,t])=>`<button data-portal="${k}">${art[k]?artSvg(art[k]):icon('bench')}${tr(t)}</button>`).join('')}</div>`
}
const hasPhoto=p=>!!(photos[p.id]||commons[p.id])
let theme='all'
// Places in the chosen theme that fit the family on this date, from the same point the search uses: nearest first, by area without one.
function discover(){
 const from=nearPoint(),stops=recommend().stops
 const list=Object.values(db).filter(p=>hasPhoto(p)&&p!==from&&!stops.includes(p)&&!closed(p)&&!ageBlocked(p)&&!strollerBlocked(p)&&(plan.kids||!kidsOnly(p))&&(!plan.rain||rainReady(p))&&(theme==='all'||interests[theme][1].split(' ').includes(p.id)))
  .sort((a,b)=>from?distance(from,a)-distance(from,b):byArea(a,b)).slice(0,4)
 return `<div class="sectiontitle"><h2>${tr('どこに行く？|어디로 떠날까요?|Where shall we go?|去哪里玩？')}</h2><button class="textlink" data-tab="1">${tr('すべて見る|전체 보기|View all')}</button></div>
 <div class="chips themes">${destinations.map(([k])=>`<button data-theme="${k}" aria-pressed="${theme===k}">${tr(k==='all'?'すべて|전체|All':interests[k][0])}</button>`).join('')}</div>
 ${theme==='all'?'':`<button class="wideRow" data-preview="${theme}">${icon('calendar')}<span>${md(plan.date)} · ${tr('このテーマの日程を見る|이 테마로 하루 미리 보기|Preview a day with this theme|预览这个主题的一天')}</span>${icon('chevron')}</button>`}
 ${list.length?`<div class="from"><p>${from?name(from)+' · '+tr('近い順|가까운 순|Nearest first|由近到远'):tr(nearHint)}</p>${from?'':`<button data-near>${tr('基準を選ぶ|기준 고르기|Choose|选择')}</button>`}</div>
 <div class="posters">${list.map(p=>`<div class="poster"><button class="posterview" data-place="${p.id}"><span class="frame${photos[p.id]?' cityPhoto':''}"><img src="place-${p.id}.webp" alt="" loading="lazy" decoding="async"></span><b>${name(p)}</b><small>${purpose(p)}</small></button>${loveButton(p)}</div>`).join('')}</div>${thumbCredits(list)}`:
 `<p class="aside">${tr('この日に合う場所が見つかりません。|이날 조건에 맞는 곳을 찾지 못했어요.|Nothing here fits your needs on this day.|当天没有符合条件的地点。')}</p>`}`
}
function previewTheme(key){
 const update={interest:key,rain:key==='rain'||plan.rain,manual:null,focus:'',omit:[],pick:'',mealId:'',delays:{},kept:null}
 const rows=withPlan(onward({...plan,...update}),()=>{const {stops}=recommend();return stops.some(likes)?schedule(stops).rows:[]})
 familyDialog(tr(interests[key][0]),`<p class="lead">${md(plan.date)}</p>
 ${rows.length?`<ol class="plain">${rows.map(r=>`<li><b>${clock(r.arrive)}</b><span>${name(r.p)}</span></li>`).join('')}</ol>
 <p>${tr('この日の行き先が変わります。訪問記録は残り、元に戻せます。|이날 방문지가 바뀌어요. 방문 기록은 남고, 되돌릴 수 있어요.|This replaces the day’s stops. Your visits stay, and you can undo it.|将替换当天的地点。到访记录会保留，也可以撤销。')}</p>
 <button class="primary" data-use-theme="${key}">${tr('この日程にする|이 일정 적용하기|Use this itinerary')}</button>`:
 `<p>${tr('この日の条件に合うテーマの日程がありません。|이날 조건에 맞는 테마 일정이 없어요.|No day with this theme fits your settings.|当天的条件下没有合适的主题行程。')}</p><button class="primary" data-settings>${tr('条件を変更|조건 수정|Edit|修改条件')}</button>`}`)
 return update
}
function homeView(){
 const same=plan.date===today,places=`<section class="discover">${discover()}</section>`
 return `${dayBar()}${same?conditionLine(greetName()):greeting()}<div class="homeCol">${todayView()}</div><div class="homeCol">${tipCard()}${plan.date>today?packing():''}${shortcutsBar()}
 ${same?`<details class="more"><summary>${tr('他の場所を見る|다른 곳 둘러보기|See other places|看看其他地方')}</summary>${places}</details>`:places}
 ${plan.kids?`<section class="helpRows"><button class="wideRow" data-kids="home">${icon('play')}<span>${tr(campaign.title)}</span>${icon('chevron')}</button></section>`:''}${installCard()}</div>`
}
function homeAction(d){
 if(['near','rest'].includes(d.portal)){directory('all');filter=d.portal==='near'?'n':'r';return render()}
 if(d.portal)return directory(d.portal)
 if(d.theme){theme=d.theme;$('.discover').innerHTML=discover();return $(`[data-theme="${theme}"]`).focus({preventScroll:true})}
 if(d.preview)return previewTheme(d.preview)
 if(d.useTheme){const update=previewTheme(d.useTheme);dialog.close();revise(update);return goToTrip()}
 if('guide'in d){markSeen(pageKey());render();return showTour(0)}
 if(d.tour)return showTour(+d.tour)
 if('install'in d)return install()
 markSeen('tipClose'in d?pageKey():'install');render()
}
const homeKeys=['portal','theme','preview','useTheme','guide','tour','install','tipClose','installClose']
function addDate(date){
 if(carry)carry.go=false
 let next=date||addDays(plan.date<today?addDays(today,-1):plan.date,1)
 while(!date&&days[next]&&next<'2099-12-31')next=addDays(next,1)
 familyDialog(tr('日付を追加|여행 날짜 추가|Add a trip day'),`<div class="addDate">
 <label class="field">${tr('旅行日|여행할 날짜|Travel date')}<input type="date" id="tripDate" value="${next>='2099-12-31'?'2099-12-31':next}" min="${today}" max="${lastDate()}" required></label>
 <p>${tr('新しい日は旅の条件を引き継ぎます。保存済みの日付を選ぶとその日程が開きます。|새 날짜에는 여행 조건을 이어받아요. 이미 있는 날짜를 고르면 그 일정을 그대로 열어요.|New days inherit your trip settings. Existing dates reopen without changes.')}</p>
 <button class="primary" data-open-date>${tr('この日を開く|이 날짜로 시작하기|Open this day')}</button></div>`)
}
function openDate(date){
 if(!validDate(date))return
 if(dialog.open)dialog.close()
 if(!days[plan.date])persist()
 if(carry?.go&&!days[date])return carryDay(date)
 if(switchDay(date))statusMessage(md(date)+' · '+tr('日程を開きました|일정을 열었어요|Trip opened'))
 goToTrip()
}
function locationPanel(){
 const {stops}=recommend(),cur=whereNow(stops,schedule(stops))
 familyDialog(tr('現在地を設定|현재 위치 설정|Set location'),`<div class="where">
 <button class="primary" data-gps>${icon('locate')}${tr('近くの場所を探す|내 위치로 주변 장소 찾기|Find places near me')}</button>
 <small>${tr('位置情報は一度だけ使用。選んだ場所だけをこの日付に記録します。|위치는 한 번만 확인해요. 좌표는 저장하지 않고 선택한 장소만 이 날짜에 기록해요.|One-time lookup. Only your chosen place is saved for this date.')}</small>
 <div id="candidates" role="status"></div>
 ${stops.length?hereSelect(stops,cur):`<select data-here><option value="">—</option>${placeOptions(dayProgress().here)}</select>`}
 <div class="choices">${stops.map(p=>`<button data-located="${p.id}">${icon('pin')}${name(p)}</button>`).join('')}</div>
 <button data-located="">${tr('自動表示に戻す|위치 지정 해제|Clear chosen location')}</button></div>`)
}
function locateOnce(button){
 const output=$('#candidates')
 const fail=()=>{
  button.disabled=false
  output.textContent=tr('位置を確認できません。一覧から選べます。|위치를 확인할 수 없어요. 목록에서 직접 선택해 주세요.|Location unavailable. Choose a place from the list.|无法确认位置，请从列表中选择。')
 }
 if(!navigator.geolocation)return fail()
 button.disabled=true
 output.textContent=tr('検索中…|위치 확인 중…|Locating…')
 navigator.geolocation.getCurrentPosition(({coords})=>{
  if(!output.isConnected||!dialog.open)return
  button.disabled=false
  if(button.dataset.gps){
   const id='pin:'+coords.latitude.toFixed(5)+','+coords.longitude.toFixed(5)
   if(privatePoint(id))return setNear(id)
   output.textContent=tr('地図の範囲外です。一覧から選んでください。|지도 범위를 벗어난 위치예요. 목록에서 골라 주세요.|You are outside the map area. Choose from the list.|当前位置超出地图范围，请从列表中选择。')
   return
  }
  const ref={point:[coords.latitude,coords.longitude]}
  const near=Object.values(db).map(p=>({p,m:Math.round(distance(p,ref)*1000)})).filter(x=>x.m<=1500).sort((a,b)=>a.m-b.m).slice(0,3)
  output.innerHTML=near.length?`<b>${tr('近くの場所を選択（直線距離）|가까운 곳을 선택하세요 · 직선거리|Pick a nearby place · straight line')}</b>${near.map(({p,m})=>`<button data-located="${p.id}">${name(p)} · ${m} m</button>`).join('')}`:tr('1.5 km以内に登録地点がありません。|1.5km 안에 등록된 장소가 없어요.|No listed places within 1.5 km.')
 },fail,{timeout:8000,maximumAge:0})
}
function chooseLocation(id){
 setHere(id)
 keepNear('')
 if(dialog.open)dialog.close()
 render()
 statusMessage(id?tr('現在地 · |현재 위치 · |Location · ')+name(db[id]):tr('指定を解除しました|위치 지정을 해제했어요|Location cleared'))
}
// The five themes that lead a suggested route with their own activity.
const destinations=[['all'],['play'],['park'],['art'],['sea'],['rain']]
const snippets={
 zoo:'ペンギンと坂の休憩所|펭귄 구경과 언덕 위 쉼터|Penguins & a hillside break',
 canal:'水辺のショッピング|운하 따라 쇼핑과 식사|Canalside shops',
 ohori:'水鳥を探すお散歩|물새를 찾는 호숫가 산책|Birds by the lake',
 tower:'街を上から眺めよう|전망대에서 보는 도시|City views from above',
 art:'絵本とアート|그림책과 미술 놀이|Books & art',
 marine:'海の生き物に会おう|바다 친구들 만나기|Meet the sea life',
 science:'親子で実験気分|호기심 가득 과학 놀이|Little discoveries'
}
function loveButton(p){
 if(!entered)return ''
 return `<button class="heart" data-save="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="${heartTitle(p.id)} · ${name(p)}">${icon('heart')}</button>`
}
const bookmarks=new Set(readLocal('bookmarks').split(',').filter(Boolean))
function keepButton(item){
 const on=bookmarks.has(item.id)
 return `<button class="heart" data-keep="${item.id}" aria-pressed="${on}" aria-label="${tr(on?'保存を解除|저장 해제|Unsave':'保存する|저장하기|Save')} · ${name(item)}">${icon('heart')}<span>${tr(on?'保存を解除|저장 해제|Unsave':'保存する|저장하기|Save')}</span></button>`
}
const juniorMenus={"hakata-soupstocktokyo": ["キッズセット", "750", 1], "hakata-kurokatsutei": ["お子さまランチ", "890", 0], "hakata-unagitoku": ["お子さまお櫃うなぎ茶漬〈ハーフ〉", "2,970", 1], "hakata-kagaya": ["お子さまご膳", "2,200", 1], "hakata-shoboan": ["お子さまプレート", "1,300", 1], "hakata-grillomiya": ["お子さまハンバーグセット", "1,210", 1], "hakata-ginzatenichi": ["お子さま天丼", "1,210", 1], "hakata-ningyochoimahan": ["お子様すき焼膳", "2,090", 1], "hakata-campbellearly": ["スマイルキッズプレート", "990", 1], "hakata-dintaifung": ["お子さま麺セット", "1,100", 1], "hakata-umaya": ["お子さまランチ", "770", 1], "hakata-bancho": ["お子さまプレート", "740", 0], "hakata-shisenhanten": ["お子さまプレート", "1,200", 1], "hakata-kamanousagi": ["おこさまランチ", "890", 1], "hakata-yakinikuchampion": ["キッズビビンバ", "630", 1], "hakata-budonoki": ["お子さまステーキ+ビュッフェ", "1,000", 1], "hakata-wappachi": ["お子様御膳", "680", 1], "hakata-lecaille": ["お子様セット", "770", 0], "hakata-tawaraya": ["キッズハンバーグ", "630", 1], "hakata-nagahamanumberone": ["お子さまラーメン", "700", 1]}
const venueSites={"hakatagreen": "https://www.hakata-green.co.jp/hakata1/", "okura": "https://www.fuk.hotelokura.co.jp/", "nikko": "https://hotelnikko-fukuoka.com/", "newotani": "https://www.kys-newotani.co.jp/hakata/", "hilton": "https://fukuokaseahawk.hiltonjapan.co.jp/", "monterey": "https://www.hotelmonterey.co.jp/fukuoka/", "grand": "https://grandhotel.nnr-h.com/", "solariahotel": "https://solaria-fukuoka.nnr-h.com/", "miyako": "https://www.miyakohotels.ne.jp/hakata/", "luigans": "https://www.luigans.com/", "oriental": "https://fukuoka-orientalhotel.com/", "forza": "https://www.hotelforza.jp/hakata/", "richmond": "https://richmondhotel.jp/fukuoka-tenjin/", "express": "https://tenjin.hotelorientalexpress.com/", "jal": "https://okura.com/ja/japan/fukuoka/hotel-jal-city-fukuoka-tenjin/", "lasoeur": "https://www.hotelmonterey.co.jp/lasoeur_fukuoka/", "excel": "https://www.tokyuhotels.co.jp/hakata-e/", "marine-reilly": "https://marine-world.jp/facility-info/shop-and-restaurants/", "hakata-soupstocktokyo": "https://www.jrhakatacity.com/floor/detail/?cd=000055", "hakata-kurokatsutei": "https://www.jrhakatacity.com/floor/detail/?cd=000200", "hakata-unagitoku": "https://www.jrhakatacity.com/floor/detail/?cd=000201", "hakata-kagaya": "https://www.jrhakatacity.com/floor/detail/?cd=000204", "hakata-shoboan": "https://www.jrhakatacity.com/floor/detail/?cd=000206", "hakata-grillomiya": "https://www.jrhakatacity.com/floor/detail/?cd=000207", "hakata-ginzatenichi": "https://www.jrhakatacity.com/floor/detail/?cd=000209", "hakata-ningyochoimahan": "https://www.jrhakatacity.com/floor/detail/?cd=000210", "hakata-campbellearly": "https://www.jrhakatacity.com/floor/detail/?cd=000212", "hakata-dintaifung": "https://www.jrhakatacity.com/floor/detail/?cd=000217", "hakata-umaya": "https://www.jrhakatacity.com/floor/detail/?cd=000222", "hakata-bancho": "https://www.jrhakatacity.com/floor/detail/?cd=000223", "hakata-shisenhanten": "https://www.jrhakatacity.com/floor/detail/?cd=000227", "hakata-kamanousagi": "https://www.jrhakatacity.com/floor/detail/?cd=000487", "hakata-yakinikuchampion": "https://www.jrhakatacity.com/floor/detail/?cd=000230", "hakata-budonoki": "https://www.jrhakatacity.com/floor/detail/?cd=000233", "hakata-wappachi": "https://www.jrhakatacity.com/floor/detail/?cd=000236", "hakata-lecaille": "https://www.jrhakatacity.com/floor/detail/?cd=000237", "hakata-tawaraya": "https://www.jrhakatacity.com/floor/detail/?cd=000311", "hakata-nagahamanumberone": "https://www.jrhakatacity.com/floor/detail/?cd=000359"}
// Stands in for a missing photo. Never swap it for a generic or generated picture.
const tileIcons={hotel:'home',restaurant:'food',transport:'train',park:'bench',medical:'care'}
const placeIcon=item=>icon(item.parent?'food':tileIcons[categoryOf(item)]||'pin')
function venueHead(item){
 const hotel=item.type==='hotel',menu=plan.kids&&juniorMenus[item.id]
 return `<div class="venueHead">
 <a href="${venueSites[item.id]||item.source}" target="_blank" rel="noopener">${tr(hotel?'ホテルのサイトで写真を見る|호텔 사이트에서 사진 보기|Photos on hotel website':'店舗情報・写真を見る|매장 안내와 사진 보기|Venue info & photos')} ↗</a>
 <div class="venueFacts">${hotel?Object.entries(item.extra).filter(([key,f])=>labels[key]&&(plan.kids||!childLabels.includes(key)&&(!f.note||forParty(tr(f.note),item)))).slice(0,4).map(([key,f])=>`<div><b>${tr(labels[key])}</b>${f.note?forParty(tr(f.note),item):tr(stateLabels[f.s]||unmatched)}</div>`).join(''):menu?`<div><b>${tr('キッズメニュー|어린이 메뉴|Kids menu')}</b>${menu[0]} · ¥${menu[1]}</div><div><b>${tr('子ども椅子|아동 의자|High chairs')}</b>${tr(menu[2]?'あり（空き要確認）|있음 · 잔여 수량 문의|Listed · check availability':'なし|없음|None listed')}</div>`:''}</div></div>`
}
function bookLine(item){
 const menu=plan.kids&&juniorMenus[item.id]
 return `<div class="venueCard"><button class="open" data-dish="${item.id}"><span class="thumb">${placeIcon(item)}</span><span class="text"><strong>${name(item)}</strong>${lang?`<small lang="ja">${item.names[0]}</small>`:''}<small>${[name(byId(item.parent)),floorName(item.floor)].filter(Boolean).join(' · ')}</small>${item.bring&&forParty(tr(item.note),byId(item.parent))?`<small>${forParty(tr(item.note),byId(item.parent))}</small>`:''}
 ${menu?`<small>${tr('キッズ|어린이 메뉴|Kids meal')} · ¥${menu[1]}</small>`:''}</span></button>${keepButton(item)}</div>`
}
function mealDetails(id){
 const f=evidence.restaurants.find(x=>x.id===id),p=byId(f.parent)
 screen={key:'dish:'+id,fn:()=>mealDetails(id)}
 familyDialog(name(f),`<div data-restaurant="${id}">${venueHead(f)}<div class="bookline"><button data-place="${p.id}">${name(p)} · ${floorName(f.floor)}\u00a0↗</button>${keepButton(f)}</div>
 <p lang="ja">${f.names[0]}</p><div class="tools">${showButton(f.id)}${plan.kids?`<button data-desk="8"><span>${tr(deskCards[8][0])} · <span lang="ja">日本語</span></span></button><button data-desk="15">${tr('子ども用の椅子を聞く|아동 의자 문의 카드|Ask about high chairs')}</button>`:''}</div><p>${forParty(tr(f.note),byId(f.parent))}</p><small>${tr('価格・対象年齢・アレルギーは店舗でご確認ください。|가격·대상 연령·알레르기는 매장에 확인하세요.|Check prices, ages and allergens with the venue.')}<br><a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels.official)} ↗</a> · ${f.at}</small>
 ${p.type==='hotel'||!entered?'':`<button class="primary" data-meal="${f.id}">${md(plan.date)} · ${tr('食事を追加（45分）|식사 추가 (45분)|Add meal (45 min)')}</button>`}
 </div>`)
}
function collection(){
 const hotels=lodgings.filter(h=>bookmarks.has(h.id)),meals=evidence.restaurants.filter(f=>bookmarks.has(f.id)),places=[...[...saved].map(id=>db[id]),...hotels]
 return places.length+meals.length?`<div class="list">${places.map(p=>placeRow(p)).join('')}${meals.map(bookLine).join('')}${thumbCredits(places)}</div>`:
 `<div class="empty">${mascot()}<p>${tr('気になる場所や宿、お店のハートを押してください。|장소와 호텔, 식당에서 하트를 누르면 여기 모여요.|Tap a heart to keep places, hotels and restaurants together here.')}</p><button class="primary" data-tab="1">${tr('場所を探す|장소 찾기|Find places|查找地点')}</button></div>`
}
function noteList(){
 const pin=privatePoint(plan.base),notes=[...Object.values(db),...lodgings,...(pin?[pin]:[])].filter(p=>readLocal('note.'+p.id))
 return `${notes.map(p=>`<button class="tripNote" data-tips="${p.id}"><b>${name(p)}</b><span>${escapeText(readLocal('note.'+p.id))}</span></button>`).join('')||`<div class="empty">${mascot()}<p>${tr('まだメモがありません。|아직 메모가 없어요.|No notes yet.|还没有笔记。')}</p></div>`}
 <button class="primary" data-tips="${(homePoint().type==='zone'?db.hakata:homePoint()).id}">${tr('旅のメモを書く|여행 메모 쓰기|Write a note')}</button>`
}
// Activities are suggestions. Keep the venue's access conditions separate.
const outing={
 castle:'石垣をたどって城跡を散策|돌담을 따라 후쿠오카 성터 걷기|Follow the stone walls through the castle ruins|沿着石墙漫步福冈城遗址',
 machiya:'昔の博多の暮らしを知る|옛 하카타 사람들의 생활 모습 살펴보기|Explore everyday life in old Hakata|了解昔日博多人的生活',
 hakozaki:'参道を歩いて境内を見学|참배길을 따라 신사 둘러보기|Walk the shrine approach and explore the grounds|沿着参道游览神社',
 library:'本を選んでひと休み|책을 고르며 쉬어 가기|Pick a book and take a reading break|挑本书，休息片刻',
 markis:'買い物や食事を楽しむ|쇼핑하고 식사하기|Browse the shops and stop for a meal|购物和用餐',
 hakata:'駅で列車を探して、ゆっくり食事|기차를 구경하고 함께 식사하기|Watch trains and share a meal|在车站看火车，一起用餐',
 tower:'展望室から海と街を見渡す|전망대에서 바다와 도시 찾기|Spot the coast from the observation deck',
 museum:'福岡の歴史を展示でたどる|전시로 후쿠오카의 옛 모습 만나기|Discover Fukuoka’s history through exhibits',
 faam:'絵の中から好きな色を探す|그림에서 좋아하는 색깔 찾기|Find your favorite colors in the art',
 lalaport:'買い物と食事|함께 쇼핑하고 식사하기|Shop and have a meal|购物用餐',
 anpan:'親子でミュージアムを探検|아이와 함께 박물관 탐험하기|Explore the children’s museum together',
 aikuru:'親子で室内遊び|아이와 함께 실내 놀이|Play together indoors',
 science:'体験展示で科学の不思議を発見|체험 전시로 과학 원리 알아보기|Try a hands-on science exhibit',
 marine:'水槽の中を泳ぐ魚を観察|수조 속 물고기의 움직임 관찰하기|Watch how different fish swim',
 solaria:'天神で買い物と食事|텐진에서 쇼핑과 식사|Shop and dine in Tenjin',
 mitsukoshi:'お土産探し|기념품 고르기|Choose souvenirs|挑选伴手礼',
 central:'街なかの公園でひと休み|도심 공원에서 쉬어 가기|Take a break in the park',
 brick:'赤れんがの建物を眺める|붉은 벽돌 건축물 둘러보기|Admire the red brick architecture',
 daimyo:'大名の街歩きと買い物|다이묘 거리 산책과 쇼핑|Browse the shops in Daimyo'
}
function purpose(p){
 const text=outing[p.id]||snippets[p.id]||highlights[p.id]
 if(text)return forParty(tr(text),p)
 if(p.id.endsWith('play'))return tr('親子で室内遊び|아이와 함께 실내 놀이|Play together indoors')
 if(isFood(p))return tr('食事でひと休み|식사하며 쉬어 가기|Stop for a meal|用餐休息')
 if(categoryOf(p)==='park')return tr('緑の中でお散歩|초록길 따라 산책하기|Walk among the trees')
 return ''
}
function activity(p,withNote=false){
 const title=purpose(p),note=withNote&&readLocal('note.'+p.id)
 return (title?`<p class="activity">${icon('sun')}${title}</p>`:'')+
 (note?`<button class="tripNote" data-tips="${p.id}">${escapeText(note)}</button>`:'')
}
function copyDay(date,input){
 const source=restore(days[date])
 if(!input){
  let next=addDays(date<today?addDays(today,-1):date,1)
  while(days[next]&&next<'2099-12-31')next=addDays(next,1)
  return familyDialog(tr('別の日に複製|다른 날짜로 복사|Copy to another date'),`<div class="addDate">
  <label class="field">${md(date)} → <input id="copyDate" required type="date" min="${today}" max="${lastDate()}" value="${next}"></label>
  <p>${tr('行き先と設定をコピーします。訪問記録や遅れは引き継ぎません。|방문지와 설정만 복사해요. 방문 기록과 지연 시간은 가져오지 않아요.|Copy stops and settings without visit history or delays.')}</p>
  <button class="primary" data-duplicate="${date}">${tr('複製|복사|Copy')}</button></div>`)
 }
 input.setCustomValidity(days[input.value]?tr('予定のない日を選んでください。|이미 일정이 있어요. 다른 날짜를 선택하세요.|That date already has a trip. Choose another day.'):'')
 if(!input.reportValidity())return
 const ids=withPlan(source,()=>recommend().stops.map(p=>p.id))
 const copy={...source,flight:'',from:'',date:input.value,delays:{},manual:ids,assist:false,omit:[],pick:'',focus:''}
 const issues=withPlan(copy,()=>constraints(schedule(ids.map(id=>db[id]))))
 if(ids.length>maxManual||withPlan(copy,()=>schedule(ids.map(id=>db[id])).end>=1440))issues.push(tr(emptyReason))
 if(issues.length){input.setCustomValidity(issues.join(' · '));input.reportValidity();return}
 dayPanel=null;dialog.close()
 revise(copy,{replace:true});goToTrip()
}
// Simplified Chinese equivalents for the shared UI and generated facility records.
const zhNames={
 "hakata": "JR博多城",
 "canal": "博多运河城",
 "ohori": "大濠公园",
 "tower": "福冈塔",
 "art": "福冈市美术馆",
 "museum": "福冈市博物馆",
 "shika": "志贺岛",
 "noko": "能古岛海岛公园",
 "umi": "海之中道海滨公园",
 "marine": "海之中道海洋世界",
 "island": "人工岛中央公园",
 "odo": "小户公园",
 "imazu": "今津运动公园",
 "seinan": "西南杜湖畔公园",
 "hibaru": "桧原运动公园",
 "abura": "油山福冈",
 "zoo": "福冈市动植物园",
 "science": "福冈市科学馆",
 "aikuru": "福冈市中央儿童会馆 Aikuru",
 "lalaport": "福冈啦啦宝都",
 "bayside": "博多港湾广场",
 "kushida": "栉田神社",
 "faam": "福冈亚洲美术馆",
 "momochi": "百道海滨公园",
 "airport": "福冈机场国内航站楼",
 "solaria": "Solaria广场",
 "metro280": "祇园站",
 "metro283": "中洲川端站",
 "metro284": "博多站",
 "metro285": "东比惠站",
 "metro286": "福冈机场站",
 "metro364": "赤坂站",
 "metro365": "大濠公园站",
 "metro367": "天神站",
 "metro369": "唐人町站",
 "metro539": "西新站",
 "metro541": "藤崎站",
 "metro542": "室见站",
 "metro589": "姪滨站",
 "metro366": "樱坂站",
 "metro368": "天神南站",
 "metro370": "药院站",
 "metro371": "药院大通站",
 "metro372": "六本松站",
 "metro373": "渡边通站",
 "metro281": "吴服町站",
 "metro282": "千代县厅口站",
 "metro211": "箱崎宫前站",
 "metro209": "贝塚站",
 "gannosu": "雁之巢休闲中心",
 "rakusui": "乐水园",
 "international": "福冈机场国际航站楼",
 "bus": "博多巴士总站",
 "hassen": "八仙阁",
 "mamor": "福冈环境体验馆",
 "stage": "Solaria Stage",
 "mitsukoshi": "福冈三越",
 "makoichi": "五岛食堂 MAKOICHI",
 "nishi": "西公园",
 "yusen": "友泉亭公园",
 "library": "福冈市综合图书馆",
 "disaster": "福冈市民防灾中心",
 "ito": "伊藤咖啡",
 "pippi": "cafe Pippi",
 "praliva": "PRALIVA",
 "baobab": "亲子咖啡馆 bao・bab",
 "seibu": "西部运动公园",
 "kanatake": "金武之里公园",
 "itoaeon": "永旺福冈伊都店",
 "anpan": "福冈面包超人儿童博物馆",
 "hakozaki": "筥崎宫",
 "daimyo": "福冈大名花园城",
 "brick": "福冈市红砖文化馆",
 "castle": "福冈城遗址",
 "central": "天神中央公园",
 "maizuru": "舞鹤公园",
 "sumiyoshi": "住吉神社",
 "east": "东公园",
 "hirao": "东平尾公园大谷广场",
 "minami": "南公园",
 "prefart": "福冈县立美术馆",
 "kihin": "旧福冈县公会堂贵宾馆",
 "markis": "MARK IS 福冈百道",
 "urgent": "福冈市急诊中心",
 "urgente": "东区急诊所",
 "urgents": "南区急诊所",
 "urgenth": "博多区急诊所",
 "urgentj": "城南区急诊所",
 "urgentw": "西区急诊所",
 "dental": "牙科急诊所",
 "port": "博多港国际客运站",
 "tocho": "东长寺",
 "acros": "ACROS福冈",
 "porttower": "博多港塔",
 "machiya": "博多町家故乡馆",
 "kashii": "香椎宫",
 "higashiplay": "东滨儿童广场",
 "aeonk": "永旺香椎滨店",
 "seinanplay": "早良区西南儿童广场",
 "meinoplay": "西区姪滨儿童广场",
 "sannoplay": "博多区山王儿童广场",
 "okura": "福冈大仓酒店",
 "nikko": "福冈日航酒店",
 "newotani": "博多新大谷酒店",
 "hilton": "福冈海鹰希尔顿酒店",
 "monterey": "福冈蒙特利酒店",
 "grand": "西铁格兰酒店",
 "solariahotel": "福冈索拉利亚西铁酒店",
 "miyako": "博多都酒店",
 "luigans": "福冈卢刚斯度假酒店",
 "oriental": "福冈博多站东方酒店",
 "hakatagreen": "博多绿色酒店1号馆",
 "forza": "博多站筑紫口福尔萨酒店Ⅰ",
 "richmond": "福冈天神里士满酒店",
 "express": "福冈天神东方快捷酒店",
 "jal": "福冈天神日航都市酒店",
 "lasoeur": "福冈蒙特利拉苏瑞酒店",
 "excel": "博多东急卓越大酒店",
 "hakata-soupstocktokyo": "Soup Stock Tokyo",
 "hakata-kurokatsutei": "鹿儿岛黑胜亭",
 "hakata-unagitoku": "鳗鱼德",
 "hakata-kagaya": "加贺屋",
 "hakata-shoboan": "博多椒房庵",
 "hakata-grillomiya": "大宫烤肉排",
 "hakata-ginzatenichi": "银座天一",
 "hakata-ningyochoimahan": "人形町今半",
 "hakata-campbellearly": "Campbell Early",
 "hakata-dintaifung": "鼎泰丰",
 "hakata-umaya": "Umaya",
 "hakata-bancho": "伴鸟烤鸡",
 "hakata-shisenhanten": "四川饭店",
 "hakata-kamanousagi": "釜之兔茶泡饭",
 "hakata-yakinikuchampion": "烧肉冠军",
 "hakata-budonoki": "葡萄之树牛排",
 "hakata-wappachi": "博多乌冬和八",
 "hakata-lecaille": "Le Caille 生蚝吧",
 "hakata-tawaraya": "俵屋汉堡排",
 "hakata-nagahamanumberone": "长滨第一",
 "solaria-602cafeanddiner": "602 Café & Diner",
 "airport-yoshinoyahanamaruudon": "吉野家与花丸乌冬",
 "okura-sazanka": "山茶花铁板烧",
 "okura-camellia": "Camellia",
 "markis-100hourscurry": "100小时咖喱",
 "markis-denverpremium": "Denver Premium",
 "anpan-anpanmanandpekoskitchen": "面包超人与Peko厨房",
 "newotani-greenhouse": "Green House",
 "marine-reilly": "Reilly餐厅"
}
const zh={
'平日・土曜は20時まで、日曜・休日は19時まで':'周一至周六到20:00，周日和节假日到19:00',
'月曜（休日は翌平日）、月末、年末年始、整理期間':'周一（逢假日顺延）、月末、年末年初、整理期间',
'飲食店は21時まで。一部の店は異なる':'餐饮到21:00，部分店铺不同',
 "おまかせ": "自由搭配",
 "体を動かす": "运动玩耍",
 "生き物": "动物与自然",
 "発見": "探索发现",
 "ゆっくり": "轻松漫步",
 "自然と公園": "自然与公园",
 "文化とアート": "文化与艺术",
 "海辺の散歩": "海边散步",
 "屋内で遊ぶ": "室内游玩",
 "好きな遊び": "孩子喜欢的活动",
 "まるいものをみつけよう！": "找找圆圆的东西！",
 "ロケットのポーズ！": "摆个火箭的姿势吧！",
 "はっぱのかたちをまねしよう！": "学一学树叶的形状！",
 "畳で絵本を開こう！": "坐在榻榻米上读绘本吧！",
 "耳の大きな動物を探そう！": "找找大耳朵的动物！",
 "魚のまねをしてみよう！": "学小鱼游泳吧！",
 "水の音を探そう！": "听听水声在哪里！",
 "電車の音が聞こえるかな？": "能听到电车的声音吗？",
 "水に映る空を見てみよう！": "看看水里映出的天空！",
 "一番高い建物を指さそう！": "指一指最高的楼！",
 "入館料と各イベントの対象年齢を事前にご確認ください。": "出发前请确认票价和各项活动的年龄限制。",
 "森のたねで絵本や壁のオブジェを楽しめます。": "在“森林种子”可以读绘本，玩墙上的互动装置。",
 "ペンギンエリアからの坂に休憩所「ヤンゴン館」。": "从企鹅区上坡途中有仰光馆休息区。",
 "公式": "官网",
 "博多駅前クリスマスマーケット": "博多站前圣诞集市",
 "キャナルイルミネーション": "运河城冬季灯饰",
 "途中で休む": "途中休息",
 "直線の中間点から約": "距两地直线中点约",
 "道順・空席・利用条件は要確認": "请确认路线、空位和使用条件",
 "途中の休憩所は未確認です。": "尚未确认途中的休息点。",
 "席を聞く": "询问座位",
 "お願いカード": "日语沟通卡",
 "季節のイベント": "出行当天的活动",
 "期間のみ照合。時間・中止は公式情報で確認。": "仅按日期筛选，具体时间和停办信息请查看官网。",
 "開催案内": "活动详情",
 "コース内": "已在行程中",
 "場所を見る": "查看地点",
 "福岡のイベント一覧": "福冈市活动一览",
 "県内のまつり・地域イベント": "福冈县节庆和地方活动",
 "閉じる": "关闭",
 "タビと星あつめ": "和塔比一起集星星",
 "どうぶつ": "动物",
 "うみのなか": "海底世界",
 "そとあそび": "户外玩耍",
 "こどもミュージアム": "儿童博物馆",
 "かがく": "科学",
 "おさんぽ": "散步",
 "ふんすい": "喷泉",
 "えほん": "绘本",
 "タワー": "高塔",
 "きく": "再听一次",
 "親子でおでかけ": "亲子出游",
 "どこにいきたい？": "想去哪里呀？",
 "大人が場所を選んでください。": "请家长选择地点。",
 "えをおしてね！": "点一点图片吧！",
 "ほしをあつめよう！": "一起收集星星吧！",
 "日付や条件を変えてね": "换个日期或条件再试试吧！",
 "たびのスタンプ": "收集旅行印章",
 "通常モードへ": "返回行程",
 "いいね！": "真棒！",
 "おとなにみせる": "给家长看看",
 "えらびなおす": "重新选择",
 "保護者の確認": "请家长确认",
 "この日のコースと好みを変更します。個別の食事指定は解除されます。": "将更改当天行程和活动偏好，并取消已选餐厅。",
 "このコースにする": "采用这条路线",
 "今の条件では組めません。エリア・時間・設備をご確認ください。": "当前条件下无法安排，请调整区域、时间或设施要求。",
 "もどる": "返回",
 "変更せずに閉じる": "保留原计划",
 "画面を置き、見えるものを赤ちゃんに話しかけましょう。": "放下手机，和宝宝说说眼前的景色吧。",
 "まるをさがそう！": "找找圆形！",
 "すきないろは？": "你喜欢什么颜色？",
 "なにがきこえる？": "听到了什么？",
 "ぜんぶあつめた！": "全部集齐啦！",
 "できたね！": "做得好！",
 "できた！": "我做到了！",
 "おしまい": "结束",
 "つぎ": "下一个",
 "ベッド": "婴儿床和床栏",
 "調乳": "冲奶用热水",
 "朝食": "早餐过敏原",
 "休憩": "休息",
 "移動": "婴儿车和出租车",
 "食事": "用餐",
 "客室": "房型、拼床和毛巾",
 "受診": "儿童就诊",
 "離乳食の持ち込み・温め": "自带及加热辅食",
 "ベビーバス・消毒": "婴儿浴盆和奶瓶消毒",
 "おむつ・離乳食の購入": "购买尿布和辅食",
 "年齢制限・付き添い": "年龄限制和家长陪同",
 "ベビーカーが入る車": "可放婴儿车的出租车",
 "冷蔵・冷凍保管": "冷藏和冷冻",
 "近くの遊び場": "附近的游乐场",
 "スタッフへのお願い": "请出示给工作人员",
 "対応の可否は施設ごとに異なります。": "服务因场所而异，出示卡片不会自动预约。",
 "授乳室": "哺乳室",
 "おむつ替え": "换尿布",
 "旅のメモ": "旅行笔记",
 "旅のメモを書く": "写旅行笔记",
 "メモ": "笔记",
 "休めた場所や行き方": "记录休息点或路线",
 "このブラウザだけに保存": "仅保存在此浏览器中",
 "保存": "保存",
 "この場所": "所选地点",
 "直線 ": "直线距离",
 "該当なし": "没有符合条件的地点",
 "ほかの候補": "其他选择",
 "近くの設備": "附近的设施",
 "基準の場所": "搜索起点",
 "現在地を設定": "设置当前位置",
 "選んだ場所から近い順。営業時間は詳細へ": "按距离排序，营业时间见详情",
 "集合場所や予約時間を書き留めましょう。": "记下集合地点或预约时间。",
 "医療案内": "就医信息",
 "親子で行き先を選ぶ": "和孩子一起选目的地",
 "地域イベント": "本地活动",
 "使い方": "使用指南",
 "場所を保存": "收藏地点",
 "旅メモを保存": "保存旅行笔记",
 "訪問完了": "完成游览",
 "ゲスト": "游客",
 "子どもと楽しむ福岡": "带孩子游福冈",
 "行きたい場所を選んで、お昼寝に合わせて一日を計画しましょう。": "选好想去的地方，按孩子的午睡时间安排一天的行程。",
 "ニックネーム（任意）": "昵称（选填）",
 "旅を始める": "开始规划",
 "このブラウザにのみ保存されます。": "旅行记录仅保存在此浏览器中。",
 "さん、こんにちは！": "，你好！",
 "旅ポイント": "旅行积分",
 "各項目は初回のみ。20 P で旅の絵はがきが開きます。": "每项首次完成可获10分，集满20分解锁旅行明信片。",
 "獲得済み": "已获得",
 "端末内の記録です。換金・割引はありません。": "积分仅记录在本机，不能兑换现金或抵扣费用。",
 "気分で探そう": "想做什么？",
 "宿や遊び場、食事をここから探せます。": "从这里查找住宿、活动和餐厅。",
 "旅のテーマを選ぶ": "选择旅行主题",
 "テーマに合う日程を確認してから適用できます。": "先预览主题行程，再决定是否采用。",
 "どこで探す？": "从哪里开始找？",
 "近くの設備を調べる基準です。": "以所选地点为中心查找附近设施。",
 "旅を始めよう": "开始旅行吧",
 "日付ごとに計画し、当日は現在地を設定。": "按日期安排行程，出行当天可设置当前位置。",
 "日付を追加": "添加日期",
 "家族の設定は引き継ぎ、日程は日ごとに保存します。": "沿用家庭设置，每天的行程单独保存。",
 "家族に合わせる": "家庭偏好",
 "年齢・昼寝・設備を選ぶと再計算します。": "修改年龄、午睡或设施要求后，行程会自动更新。",
 "順番を入れ替える": "调整游览顺序",
 "編集で場所を追加したり、つまみをドラッグして並べ替えます。": "编辑行程时可添加地点或拖动手柄调整顺序。",
 "現在地を選択": "选择当前位置",
 "近くの候補か一覧から選ぶと、次の場所への経路が出ます。": "从附近地点或列表中选择，查看前往下一站的路线。",
 "訪問を記録": "记录足迹",
 "訪問完了で記録し、次の場所で到着を押します。": "游览后标记完成，到达下一站时点“已到达”。",
 "場所を探す": "搜索地点",
 "施設名を入力すると候補とピンが変わります。": "输入名称后，地图标记和列表会同步更新。",
 "設備で選ぶ": "按设施筛选",
 "複数の設備を選んで、番号から詳細へ。": "可同时选择多项设施，点击编号查看详情。",
 "旅のお気に入り": "我的收藏",
 "各画面のハートで保存。もう一度押すと解除。": "点爱心收藏，再点一次取消。",
 "日程につなげる": "加入行程",
 "観光地の詳細からコースを作成。宿は出発地に指定できます。": "从景点详情规划路线，或把酒店设为起点。",
 "施設名で検索": "搜索地点名称",
 "スキップ": "跳过",
 "戻る": "返回",
 "始める": "开始",
 "次へ": "下一步",
 "旅行日": "出行日期",
 "新しい日は旅の条件を引き継ぎます。保存済みの日付を選ぶとその日程が開きます。": "新日期沿用行程条件。选择已有日期会打开当天的行程。",
 "この日を開く": "打开当天行程",
 "日程を開きました": "已打开行程",
 "近くの場所を探す": "查找附近地点",
 "位置情報は一度だけ使用。選んだ場所だけをこの日付に記録します。": "仅定位一次，当天只记录你选中的地点。",
 "自動表示に戻す": "恢复自动显示",
 "位置を確認できません。下の一覧から選べます。": "无法定位，请从下方列表选择。",
 "検索中…": "正在搜索…",
 "近くの場所を選択（直線距離）": "选择附近地点（直线距离）",
 "1.5 km以内に登録地点がありません。": "1.5公里内没有收录的地点。",
 "現在地 · ": "当前位置 · ",
 "指定を解除しました": "已取消指定",
 "海の生き物に<br>会いに行こう": "一起去看<br>海洋生物",
 "マリンワールドを見る": "探索海洋世界",
 "大濠公園で<br>水辺の散歩": "大濠公园<br>湖畔漫步",
 "公園の見どころ": "探索公园",
 "季節の花と<br>博多湾": "四季花海与<br>博多湾",
 "のこのしまを見る": "探索能古岛",
 "家族で巡る<br>福岡の四季": "全家一起<br>畅游福冈",
 "旅の日のイベント": "查看当天活动",
 "旅の特集": "旅行精选",
 "前へ": "上一张",
 "再生": "播放",
 "停止": "暂停",
 "おすすめ": "精选",
 "親子体験": "亲子体验",
 "自然・公園": "自然公园",
 "文化・芸術": "文化艺术",
 "海辺": "海边",
 "雨の日": "雨天",
 "ペンギンと坂の休憩所": "看企鹅，去坡道旁休息",
 "水辺のショッピング": "沿着运河逛街",
 "水鳥を探すお散歩": "沿湖散步找水鸟",
 "街を上から眺めよう": "从高处俯瞰城市",
 "絵本とアート": "绘本与美术",
 "海の生き物に会おう": "认识海洋生物",
 "親子で実験気分": "亲子科学体验",
 "すべて見る": "查看全部",
 "日程をプレビュー": "预览行程",
 "通常休館日": "例行闭馆日",
 "宿": "住宿",
 "体験": "体验",
 "公園": "公园",
 "行事": "活动",
 "設備": "设施",
 "家族の旅": "家庭行程",
 "全て訪問済み": "已全部游览",
 "条件を変更": "调整条件",
 "旅の計画": "计划行程",
 "旅の当日": "出行当天",
 "子連れホテル比較": "比较亲子酒店",
 "ベッド・ガード・お風呂": "婴儿床、床栏和浴盆",
 "エリア別に探す": "按区域找餐厅",
 "祭りと街の催し": "节庆与本地活动",
 "保存を解除": "取消收藏",
 "ホテルのサイトで写真を見る": "在酒店官网查看照片",
 "店舗情報・写真を見る": "查看店铺信息和照片",
 "キッズメニュー": "儿童餐",
 "子ども椅子": "儿童餐椅",
 "あり（空き要確認）": "有，需确认余量",
 "なし": "无",
 "キッズ": "儿童餐",
 "飲食店一覧": "餐厅列表",
 "価格・対象年齢・アレルギーは店舗でご確認ください。": "请向店家确认价格、适用年龄和过敏原。",
 "子ども用の椅子を聞く": "询问儿童餐椅",
 "食事を追加（45分）": "添加用餐（45分钟）",
 "すべて": "全部",
 "家族向けホテル比較": "比较亲子酒店",
 "家族で食事": "亲子餐厅",
 "設備情報": "设施信息",
 "場所": "地点",
 "件 · 記載のある宿を表示。— は未確認。詳細で利用条件を確認。": "家 · 仅显示有相关记录的酒店。“—”表示未确认，请查看使用条件。",
 "件 · 営業時間はお店に確認": "家 · 营业时间请向店家确认",
 "設備を一覧で比較": "对比设施",
 "地図で全件を見る": "在地图上查看全部",
 "場所探し": "探索地点",
 "気になる場所や宿、お店のハートを押してください。": "点击爱心即可收藏地点、酒店和餐厅。",
 "展望室から海と街を見渡す": "从观景台眺望大海与城市",
 "福岡の歴史を展示でたどる": "通过展览了解福冈的历史",
 "絵の中から好きな色を探す": "在画里找喜欢的颜色",
 "親子でミュージアムを探検": "亲子博物馆探险",
 "親子で室内遊び": "亲子室内游戏",
 "体験展示で科学の不思議を発見": "动手体验科学展品",
 "水槽の中を泳ぐ魚を観察": "观察鱼儿不同的游泳姿势",
 "天神で買い物と食事": "在天神购物用餐",
 "街なかの公園でひと休み": "在市中心的公园歇一歇",
 "赤れんがの建物を眺める": "欣赏红砖建筑",
 "大名の街歩きと買い物": "漫步大名街区，逛逛小店",
 "緑の中でお散歩": "在绿荫下散步",
 "雨": "雨天",
 "晴れ": "晴天",
 "この日の行き先を変更し、食事と遅れの設定をリセットします。訪問記録は残ります。": "将替换当天的地点、用餐和延误设置。已到访记录会保留。",
 "この日程にする": "采用此行程",
 "家族の設定": "家庭设置",
 "別の日に複製": "复制到其他日期",
 "行き先と設定をコピーします。訪問記録や遅れは引き継ぎません。": "仅复制地点和设置，不复制到访记录和延误时间。",
 "複製": "复制",
 "予定のない日を選んでください。": "这一天已有行程，请选择其他日期。",
 "ベビーカー貸出": "婴儿车租借",
 "持ち込み食": "自带餐食",
 "休憩スペース": "休息区",
 "博多周辺": "博多周边",
 "大濠・六本松": "大濠与六本松",
 "百道浜": "百道滨",
 "海の中道": "海之中道",
 "天神": "天神",
 "7歳〜": "7岁以上",
 "歳": "岁",
 "通常は休館日です。例外は公式サイトでご確認ください。": "通常为闭馆日，特殊开放安排请查看官网。",
 "開館日・貸出条件は公式サイトでご確認ください。": "开放日期和租借条件请查看官网。",
 "子育て設備は未確認です。": "亲子设施尚未确认。",
 "この端末では保存できません": "无法在此设备上保存",
 "元に戻す": "撤销",
 "元に戻しました": "已撤销",
 "条件付き": "有条件",
 "未確認": "未确认",
 "設備あり": "有此设施",
 "対象外": "不适用",
 "通常営業時間": "常规营业时间",
 "診療科": "科室",
 "子供用品": "儿童用品",
 "追加情報": "补充信息",
 "観光案内": "旅游咨询",
 "ベビーベッド": "婴儿床",
 "ベッドガード": "床栏",
 "ベビーバス": "婴儿浴盆",
 "共用トイレ": "公共卫生间",
 "エレベーター": "电梯",
 "段差": "高低差",
 "階段": "楼梯",
 "ベビーカー通行": "婴儿车通行",
 "離乳食の温め": "加热辅食",
 "子供椅子": "儿童餐椅",
 "家族室": "家庭房",
 "予約": "预约",
 "料金": "费用",
 "営業時間": "营业时间",
 "混雑": "客流",
 "年齢制限": "年龄限制",
 "屋内": "室内",
 "雨天": "雨天",
 "経路": "路线",
 "休館": "闭馆",
 "既存資料": "参考资料",
 "公開資料": "公开资料",
 "推定": "估算",
 "聞き取り": "访谈",
 "現地観察": "现场观察",
 "情報不一致": "信息不一致",
 "調査": "调查",
 "概略位置": "大致位置",
 "設備と周辺": "设施与周边",
 "直線2km以内・営業時間を確認": "直线距离2公里以内，请确认营业时间",
 "救急・消防": "急救与消防",
 "旅行相談": "旅行咨询",
 "帰着時刻・移動・きょうだい": "返回时间、交通和其他孩子",
 "帰着期限（当日）": "最晚返回时间（当天）",
 "もう一人の年齢（下の子を基準）": "另一名孩子的年龄（以较小的为准）",
 "ベビーカー持参（移動に余裕）": "带婴儿车，预留出行时间",
 "徒歩のみ（各区間1.5km以内）": "全程步行（每段不超过1.5公里）",
 "2か所ごとに30分休憩": "每两站休息30分钟",
 "条件に合うコースがありません。時間・エリア・必須条件を確認してください。": "没有符合条件的行程。请调整时间、区域或必需设施。",
 "帰着期限超過": "超出返回时间",
 "徒歩範囲外": "超出步行范围",
 "ベビーカー不可": "婴儿车无法通行",
 "休憩場所要確認": "请确认休息区",
 "授乳室要確認": "请确认哺乳室",
 "（翌日）": "（次日）",
 "地図で出発地を指定": "在地图上设置起点",
 "地図を動かし、中央を出発地にします。この地点は共有リンクに含まれません。経路検索時にはGoogleに送信されます。": "移动地图，将中心设为起点。此位置不会包含在分享链接中，查询路线时将发送给 Google。",
 "中央を出発・帰着地に": "将地图中心设为往返地点",
 "地図を読み込めません。登録場所を選択してください": "地图加载失败，请从列表中选择地点",
 "コース編集": "编辑行程",
 "自動提案に戻す": "恢复自动推荐",
 "一部区間の徒歩距離を確認できません。手動で並べ替えてください。": "部分路段缺少步行距离，请手动排序。",
 "設備を補う立ち寄り先：": "为满足设施需求而增加的停靠点：",
 "指定した順番で巡ります。": "按你指定的顺序游览。",
 "通常休館日：": "常规闭馆日：",
 "雨天のため要確認：": "雨天请确认：",
 "指定した場所を優先し、推奨件数を超えています。": "已保留指定地点，站数超过建议上限。",
 "日付をまたぐ日程です。翌日の訪問先は翌日の休館日で判定しています。": "行程跨天，次日的地点按次日闭馆安排核对。",
 "17時以降の滞在があります。営業時間は未登録のため、各施設でご確認ください。": "部分地点将在17点后游览，请向场馆确认营业时间。",
 "徒歩区間 ": "步行路段 ",
 "合計 約 ": "共约",
 "徒歩区間なし": "无需步行",
 "公共交通・タクシー推奨 ": "建议乘坐公交或出租车的路段共",
 "区間 · 道路距離 約 ": "段 · 路程约",
 "（徒歩合計に含めません）": "（不计入步行总距离）",
 "距離はOSRM徒歩ネットワークによる推定。駅までの歩き・乗り換え・段差は含みません": "距离按 OSRM 步行路网估算，不含进站步行、换乘和高低差",
 "。一部区間は直線距離×1.3の推定です": "。部分路段按直线距离的1.3倍估算",
 "地図の修正": "修正地图",
 "雨の日は屋内を中心に。移動中の雨にご注意ください。": "雨天优先安排室内活动，途中请注意防雨。",
 "で外の時間も楽しめます。": "也适合户外活动。",
 "お子さんのペースで巡りましょう。": "跟着孩子的节奏慢慢逛吧。",
 "持参した食事は": "可在",
 "で。利用条件をご確認ください。": "享用自带餐食，请先确认相关规定。",
 "保存する": "收藏",
 "現地確認": "现场确认",
 "利用者からの情報": "游客提供",
 "公式案内による": "根据官方指南",
 "確認 ": "确认于 ",
 "出典": "来源",
 "再確認が必要": "需再次确认",
 "未確認です。現地でご確認ください。": "尚未核实，请在现场确认。",
 "海沿いの島歩き": "沿海岸漫步",
 "季節の花と博多湾": "欣赏当季花卉和博多湾",
 "広い園内で外遊び": "在宽阔的公园里玩耍",
 "池のまわりを散策": "绕池塘散步",
 "海辺でひと休み": "海边小憩",
 "湖畔の遊び場": "湖畔游乐场",
 "子ども広場で遊ぶ": "去儿童广场玩耍",
 "山の自然に触れる": "探索山林",
 "動物や植物の観察": "观察动植物",
 "港の風景を楽しむ": "欣赏港口风光",
 "博多の伝統に触れる": "体验博多传统文化",
 "設備は詳細へ": "设施条件见详情",
 "地図で見る": "在地图上查看",
 "選択すると自動で更新します。": "修改选项后会自动更新行程。",
 "お子さんの年齢": "孩子的年龄",
 "お出かけ日": "出行日期",
 "日付ごとに保存されます。別の日を選んでも今の日程は消えません。": "按日期保存，切换日期不会删除当前行程。",
 "宿・出発地": "住宿与起点",
 "出発・帰着地点": "往返地点",
 "指定しない": "不指定",
 "登録スポット（宿ではありません）": "其他地点（非住宿）",
 "宿を選ぶと、出発と帰りの移動も時間に入ります。": "选择住宿后，行程将包含往返时间。",
 "宿のデータはまだありません。近くの登録スポットを出発・帰着地点にすると、往復の移動も時間に入ります。": "可选择附近地点作为往返起点，计入往返时间。",
 "エリアを変えると自動提案に戻ります。": "切换区域会恢复自动推荐。",
 "エリア": "区域",
 "移動を少なく（最大2か所）": "减少移动（最多两站）",
 "授乳・昼寝・出発時刻": "喂奶、午睡和出发时间",
 "一日のリズム": "一天的节奏",
 "出発時刻": "出发时间",
 "お昼寝の開始": "午睡开始",
 "お昼寝の長さ": "午睡时长",
 "授乳・食事の間隔": "喂奶或用餐间隔",
 "時間": "小时",
 "必須・優先設備": "必需和优先设施",
 "全訪問先で授乳室必須": "每站都必须有哺乳室",
 "各施設に休憩場所必須（空席は未確認）": "每站都必须有休息区（空位未确认）",
 "優先したい設備・サービス": "优先考虑的设施和服务",
 "離乳食などの持ち込み": "自带辅食等",
 "コースを見る": "查看行程",
 "初期設定に戻す": "恢复默认设置",
 "点線は訪問順の目安です。実際の道順は各区間のリンクでご確認ください。": "虚线仅表示游览顺序。实际路线请打开各段链接查看。",
 "外した場所": "已移除",
 "追加した場所": "已添加",
 "訪問先は変わりません。": "地点不变。",
 "訪問順を変更しました。": "游览顺序已更改。",
 "分": "分钟",
 "約": "约",
 "（推定）": "（估算）",
 "いま必要": "临时需求",
 "徒歩": "步行",
 "公共交通・タクシー推奨": "建议乘坐公共交通或出租车",
 "エレベーター・出口は未確認です。経路はリンク先で確認してください。": "电梯和出口尚未确认，请打开链接查看路线。",
 "道路距離 ": "路程",
 "直線×1.3の推定": "按直线距离的1.3倍估算",
 "徒歩ネットワーク推定": "按步行路网估算",
 "時間は目安": "预计用时",
 "時間は実測": "实测用时",
 "授乳・ミルク": "哺乳或喂奶",
 "食事・おやつ": "正餐或点心",
 "この時間の授乳室は未確認です。前後の場所で済ませましょう。": "此时段未确认有可用的哺乳室，建议在前后两站安排。",
 "この時間の近くに座って食べられる場所が未確認です。": "此时段附近能否坐下用餐尚未确认。",
 "授乳・食事（": "喂奶或用餐（",
 "）もお昼寝の時間に入ります。": "）也在午睡时间内。",
 "お昼寝": "午睡",
 "の見学と": "与午睡重叠",
 "分重なります。短い日程や順番の変更を検討してください。": "分钟，建议缩短行程或调整顺序。",
 "お出かけ中は": "行程内只有",
 "分だけです。残りは出発前か帰宅後に。": "分钟，其余可安排在出发前或返回后。",
 "重なる見学": "重叠的活动",
 "移動中や散歩で寝かせられます": "可在途中或散步时午睡",
 "一部": "部分",
 "要調整": "需调整",
 "日程外": "行程外",
 "授乳": "喂奶",
 "お昼寝は出発前か帰宅後の時間帯です。": "午睡时间在出发前或返回后。",
 "滞在・移動時間は目安です。混雑や乗り換えに余裕を持ってください。": "游览和交通时间均为估算，请为排队和换乘留出时间。",
 "自分のコース": "我的行程",
 "おすすめコース": "推荐行程",
 "指定を解除": "取消指定",
 "現在の条件では、指定の場所を日程に含められません。": "按当前条件无法安排此地点。",
 "自動提案は各施設に授乳室あり": "自动推荐的每站都有哺乳室",
 "徒歩に5分、乗車区間に10分追加。段差は要確認": "步行每段增加5分钟，乘车每段增加10分钟。请确认高低差。",
 "条件をリセット": "重置条件",
 "地図": "地图",
 "か所": "处",
 "コースを共有": "分享行程",
 "別のコース": "换条路线",
 "周辺・イベント・ホテルの相談": "周边、活动与酒店咨询",
 "コース内の設備": "沿途设施",
 "要確認 ": "待确认 ",
 "条件付き ": "有条件 ",
 "地図で探す": "在地图上查找",
 "条件付きの設備は場所名を押して利用条件をご確認ください。": "点击地点名称查看设施使用条件。",
 "すべての条件を確認できません。エリアや訪問日を変えてみてください。": "部分条件无法确认，请尝试调整区域或日期。",
 "出発": "出发",
 "休憩場所は要確認": "需确认休息区",
 "食事・営業時間を確認": "用餐 · 请确认营业时间",
 "外す": "移除",
 "食事・休憩30分込み（場所は要確認）": "含30分钟用餐或休息，地点需确认",
 "直線で約": "直线约",
 "（徒歩距離ではありません）": "（非步行距离）",
 "到着": "到达",
 "通常の休館日のため候補から除外：": "因例行闭馆未推荐：",
 "天気は手動選択です。番号は訪問順の目安です。": "天气需手动选择，编号表示建议游览顺序。",
 "全分野": "全部类别",
 "観光・体験": "景点与体验",
 "公園・休憩": "公园与休息区",
 "子連れの食事": "亲子餐饮",
 "交通": "交通",
 "急患診療": "急诊",
 "営業日・年齢・アレルギーは店舗へ確認": "营业日期、年龄限制和过敏原请向店家确认",
 "ホテル一覧": "酒店列表",
 "宿泊条件・設備": "住宿条件和设施",
 "この宿から往復": "从这家酒店往返",
 "小児科・受入時間を市の案内で確認。救急は119。": "请查看福冈市公布的儿科和接诊时间。急救请拨119。",
 "福岡市": "福冈市",
 "前": "上一页",
 "次": "下一页",
 "地図・施設": "地图与设施",
 "分類": "类别",
 "建物ごとに表示。お店は詳細へ": "按建筑显示，餐厅信息见详情",
 "宿の登録なし。家族の設定で地図から選べます。": "暂无酒店，可在家庭设置中从地图选择。",
 "直線距離順": "按直线距离",
 "コース": "行程",
 "設備を複数選ぶと、すべて揃う施設に絞り込めます。条件付き・休館日も表示します。": "选择多项设施时，仅列出全部符合的地点。结果也包括有条件使用和当天闭馆的地点。",
 "ピンはおおよその位置です。番号はリストに対応しています。": "标记仅表示大致位置，编号对应下方列表。",
 "経路検索": "查询路线",
 "徒歩ネットワーク": "步行路网",
 "すべての設備が揃う施設は確認できません。条件を減らすか、コース全体で探しましょう。": "尚未找到同时满足全部条件的地点。请减少条件或按整条行程查找。",
 "この条件でコースを探す": "按这些条件规划行程",
 "地図を読み込み中…": "正在加载地图…",
 "旅のプラン": "我的行程",
 "保存済み": "已收藏",
 "日程": "行程",
 "ホーム": "首页",
 "表示": "查看",
 "日程とメモはこのブラウザにのみ保存されます。": "行程和笔记仅保存在此浏览器中。",
 "保存不可": "无法保存",
 "写真は撮影当時のものです": "照片仅反映拍摄时的情况",
 "上限は8か所です。": "最多选择8个地点。",
 "場所を追加": "添加地点",
 "（通常休館）": "（例行闭馆）",
 "上下にドラッグして並べ替えます。場所名を押すと変更できます。": "上下拖动调整顺序，点击名称更换地点。",
 "立ち寄り ": "途经点 ",
 "上へ": "上移",
 "下へ": "下移",
 "削除": "删除",
 "最初から選ぶ": "重新选择",
 "現在地から": "从当前位置出发",
 "位置情報は端末内でのみ使用。選んだ場所のうち直線距離で最も近い場所を出発点にします。": "位置仅在设备上使用，将已选地点中直线距离最近的一站设为起点。",
 "不足する設備を途中で補う": "沿途补充缺少的设施",
 "短いコースでは自動追加はありません。": "短途行程不会自动添加地点。",
 "追加は最大2か所。1か所につき徒歩の迂回は約2 kmまで。": "最多添加两站，每站步行绕行约2公里以内。",
 "除外を取り消す": "恢复已排除的地点",
 "経由地を最適化": "优化途经顺序",
 "全区間の徒歩ネットワーク距離 ≈ ": "按步行路网计算的总距离约",
 "出発・到着を固定し、全区間をOSRM徒歩ネットワーク距離の合計で比べます。公共交通の時間・乗り換えは考慮しません。": "固定起点和终点，比较 OSRM 步行路网总距离，不包括乘车和换乘时间。",
 "キャンセル": "取消",
 "変更を適用": "应用更改",
 "現在地を取得できません。手動で出発地を選んでください。": "无法定位，请手动选择起点。",
 "位置を確認中…": "正在定位…",
 "最寄りの出発地：": "最近的起点：",
 "（直線 約 ": "（直线约",
 "条件を保てる範囲で最短です。": "在满足条件的路线中已是最短。",
 "休館の例外": "特殊闭馆安排",
 "年齢・体重の制限や貸出状況は施設にご確認ください。": "请向场馆确认年龄、体重限制及租借余量。",
 "参考情報": "参考信息",
 "現在地に設定": "设为当前位置",
 "コースに追加・編集": "添加或编辑行程",
 "ここからコースを作る": "从这里新建行程",
 "ここを中心にプランを作る": "以此为中心规划行程",
 "持参の食事": "自带餐食",
 "雨をしのぐ": "避雨",
 "宿・出発地へ戻る": "返回住宿或起点",
 "ここで今日を終える": "在此结束今天的行程",
 "自分で選んだ場所": "手动选择的地点",
 "訪問済みの記録から": "根据到访记录",
 "日本時間と予定時刻からの推定です。実際の場所と違う場合は変更してください。": "根据日本时间和计划推算，如与实际位置不同请修改。",
 "今日の日程ではないため、最初の訪問先を表示しています。": "所选日期不是今天，默认显示第一站。",
 "いまいる場所": "所在地点",
 "今日のコース": "今日行程",
 "その他の登録スポット": "其他地点",
 "条件付き・利用条件を確認": "有条件，请确认使用规定",
 "屋内スポット": "室内地点",
 "交通機関": "公共交通",
 "（直線推定）": "（估算直线距离）",
 "次の行き先にする": "设为下一站",
 "いまいる場所が出発・帰着地点です。": "你已在往返起点。",
 "出発地を設定してください": "请先设置起点",
 "いまいる場所がコースにありません。コース内の場所を選んでください。": "当前位置不在行程中，请选择行程内的地点。",
 "この後の予定を外します：": "将取消以下安排：",
 "これが最後の訪問先です。": "这里是最后一站。",
 "ここで今日のコースを終える": "在此结束今日行程",
 "今日の日程ではありません。": "所选日期不是今天。",
 "条件に合う登録スポットが確認できません。": "没有找到符合条件的地点。",
 "設備が未確認の場所は表示しません。現地の案内もご確認ください。": "不显示设施情况未确认的地点，请同时查看现场标识。",
 "登録スポットと事前計算の距離で探すのでオフラインでも使えます。営業状況は現地でご確認ください。": "离线也能按已收录的地点和距离查找。营业情况请以现场为准。",
 "雨の日に切り替え": "切换为雨天",
 "雨の日に切り替え、この先の屋外スポットを外しました。": "已切换为雨天，移除了后续户外地点。",
 "次の行き先に追加": "添加为下一站",
 "次の行き先にしました。": "已设为下一站。",
 "ここで終了": "在此结束",
 "予定のプレビュー": "行程预览",
 "過去の記録": "过往记录",
 "場所未確認": "位置未确认",
 "今日": "今天",
 "訪問 ": "已游览 ",
 "現在地": "当前位置",
 "選択": "选择",
 "次の場所": "下一站",
 "訪問済みを取り消す": "撤销到访",
 "次の場所に到着": "已到达下一站",
 "現在地で15分延長": "在此多留15分钟",
 "進行状況": "行程进度",
 "すべての訪問先を回りました。": "已游览全部地点。",
 "現在の訪問先": "当前地点",
 "コース外の場所です。": "此地点不在行程中。",
 "この場所の設備": "这里的设施",
 "詳細": "详情",
 "次の訪問先": "下一站",
 "到着予定": "预计到达",
 "出発予定": "预计出发",
 "次の授乳・食事・お昼寝": "接下来的喂奶、用餐和午睡",
 "周辺・イベント": "附近与活动",
 "全体の日程": "完整行程",
 "取消": "撤销",
 "完了": "完成",
 "訪問の記録は日付ごとにこの端末に保存されます。": "到访记录按日期保存在此设备上。",
 "訪問済みを取り消しました": "已撤销到访记录",
 "管理": "管理",
 "日付": "日期",
 "過去": "过去",
 "訪問済み ": "已游览 ",
 "の日程と訪問記録を削除しますか？": "的行程和到访记录将被删除，确定吗？",
 " 今日のおすすめに戻ります。": " 将返回今日推荐。",
 "削除する": "确认删除",
 "やめる": "取消",
 "表示中": "当前行程",
 "開く": "打开",
 "日付別の日程": "按日期管理行程",
 "日程は日付ごとにこの端末に保存されます。過去の日程は日付を変えずに残します。": "每天的行程单独保存在此设备上，过往行程保留原日期。",
 "の日程を削除しました": "的行程已删除",
 "訪問日": "出行日期",
 "出発時刻・お昼寝・授乳間隔": "出发时间、午睡和喂奶间隔",
 "指定地点は非共有": "不分享自定义坐标",
 "訪問順": "游览顺序",
 "保存した場所、他の日の日程、訪問記録は共有されません。": "收藏、其他日期的行程和到访记录不会分享。",
 "リンクを作る": "生成链接",
 "リンクをコピーしました": "链接已复制",
 "下のリンクをコピーして送ってください。": "请复制下方链接发送。",
 "日付が正しくないため、今日の日付で表示します。": "日期无效，已显示为今天。",
 "は過ぎているため、適用すると今日の日程になります。": "已过，采用后将设为今天的行程。",
 "読めない値は無視しました。": "已忽略无法读取的内容。",
 "共有されたコース": "收到的行程",
 "適用するまで、今の日程と保存データは変わりません。": "采用前不会更改当前行程和已保存的内容。",
 "適用すると保存済みの同じ日付の日程と入れ替わります（元に戻せます）。": "采用后将替换同一天已有的行程，可撤销。",
 "今の日程のまま": "保留当前行程",
 "自分の日程にする": "采用此行程",
 "オフライン": "离线",
 "オフラインです。保存した日程・地図・写真は使えます。経路検索や公式サイトはインターネット接続が必要です。": "离线时可用已保存的行程、地图和照片。查询路线和访问官网需要联网。",
 "オフラインです。オフライン保存が終わっていないため、一部の地図や写真が表示されないことがあります。": "离线保存尚未完成，部分地图和照片可能无法显示。",
 "オフライン準備中": "准备离线使用",
 "オフラインで使えるよう地図と写真を保存しています。": "正在保存地图和照片以便离线使用。",
 "一部未保存": "部分未保存",
 "日程はオフラインで使えますが、地図・写真の一部(": "可离线查看行程，但仍有部分地图或照片（",
 "オフライン保存失敗": "离线保存失败",
 "オフライン保存に失敗しました。インターネット接続中は通常どおり使えます。接続が安定したら再読み込みしてください。": "离线保存失败。联网时可正常使用，请在网络稳定后刷新。",
 "件)はまだ保存されていません。接続中に自動で再試行します。": "项）尚未保存。联网后会自动重试。",
 "オフライン準備完了": "可离线使用",
 "いまいる場所：": "你现在位于：",
 " ほか": " 等",
 "追加 ": "添加 ",
 "除外 ": "移除 ",
 "訪問順を変更": "已调整游览顺序",
 "訪問先は同じ・時刻が変わりました": "地点不变，时间已调整",
 "訪問先と時刻は変わりません": "地点和时间不变",
 "短め": "短途",
 "保存した日程を開きました": "已打开保存的行程",
 "新しい日の日程です": "新日期的行程",
 "帰着は出発より後にしてください": "返回时间必须晚于出发时间",
 "保存できませんでした": "保存失败",
 "保存しました": "已保存",
 "最大8か所": "最多8站",
 "共有されたコースを適用しました": "已采用分享的行程",
 "今の日程のままです": "已保留当前行程",
 "訪問先を選択": "请选择地点",
 "最大180分": "最多180分钟",
 "初期設定に戻しました": "已恢复默认设置",
 "リンクを読み込めませんでした": "无法读取链接",
 "インターネットに再接続しました": "网络已恢复",
 "この機能はインターネット接続が必要です。接続後にもう一度押してください。": "此功能需要联网，请连接网络后重试。",
 "新しいバージョンがあります。保存した日程と設定はそのまま残ります。": "有新版本可用。更新会保留行程和设置。",
 "新しいバージョンが別のタブで適用されました。再読み込みすると反映されます。": "其他标签页已更新，请刷新以使用新版本。",
 "更新できませんでした。今のバージョンをそのまま使えます。": "更新失败，可继续使用当前版本。",
 "再読み込み": "刷新",
 "今すぐ更新": "立即更新",
 "後で": "稍后",
 "オフライン準備完了 · インターネットがなくても開けます": "离线准备完成，无网络也能打开",
 "博多駅直結。各階に授乳室とおむつ替え。ベビーカーは無料で借りられます。": "直通博多站，多层有哺乳室和换尿布台，可免费借婴儿车。",
 "ノースビル地下1階に個室授乳室と調乳機。ベビーカーはセンターウォーク1階で。": "北楼地下一层有独立哺乳室和冲奶机，中央步道一层可借婴儿车。",
 "池のほとりをひと休みしながら散歩。お子さんの様子に合わせて折り返しましょう。": "沿湖散步，适时休息，根据孩子的状态决定何时折返。",
 "海を見渡せる展望室へはベビーカーで入場可。授乳室は1階の女性用トイレ内です。": "可推婴儿车进入海景观景台，哺乳室在一层女洗手间内。",
 "キッズスペースに男性保護者も入れる授乳室があります。遊ぶときは保護者同伴で。": "儿童区设有男性监护人也可使用的哺乳室，玩耍时需由监护人陪同。",
 "授乳室は1階案内へ。喫茶・談話室は持ち込み飲食可。レストランの営業は終了しています。": "使用哺乳室请咨询一层服务台。茶室可自带餐食，餐厅已停业。",
 "科学に触れる体験展示へ。授乳室、おむつ台、飲食スペースがあります。": "可体验科学互动展，设有哺乳室、换尿布台和用餐区。",
 "授乳室にミルク用のお湯あり。持参した食事はショー時間外の観覧席か晴天時の芝生広場で。": "哺乳室有冲奶热水。非演出时段可在观众席吃自带餐食，晴天也可在草坪用餐。",
 "親子で遊べる施設。授乳コーナーは職員にお声がけください。月末も休館に注意。": "亲子游乐设施。使用哺乳区请联系工作人员，注意月末闭馆安排。",
 "1〜3階の各階に授乳室とおむつ交換台のあるベビー休憩室があります。": "一至三层每层都有婴儿休息室，内设哺乳室和换尿布台。",
 "8階の授乳室にはおむつ替えベッドと畳スペースがあります。": "8层哺乳室有换尿布台和榻榻米。",
 "アミュプラザ6・7・9・10階、デイトス地下1階、博多阪急7階。": "AMU广场6、7、9、10层，DEITOS地下一层，博多阪急7层。",
 "アミュプラザ1・2階と屋上を除く各階、アミュエスト地下1階、博多阪急7階。": "AMU广场除1、2层和屋顶外的各层，AMU EST地下一层，博多阪急7层。",
 "無料。アミュプラザ1・3階案内所、博多阪急1・7階。対象年齢の記載はありません。": "免费。AMU广场1、3层服务台，博多阪急1、7层。未注明适用年龄。",
 "屋上つばめの杜ひろば。悪天候時は閉鎖。": "屋顶燕之林广场，恶劣天气关闭。",
 "ノースビル地下1階の個室など館内6か所。": "馆内共6处，包括北楼地下一层的独立房间。",
 "地下1階シーコート、ノースビル地下1階、サウスビル3階。": "地下一层Sea Court、北楼地下一层、南楼3层。",
 "センターウォーク1階総合案内。生後1か月〜3歳未満・20kg以下。写真付き身分証、なければ預り金1,000円。": "中央步道1层综合服务台。满1个月至未满3岁，体重不超过20公斤。需带照片的证件或押金1000日元。",
 "ノースビル地下1階 ippuku-room（7:00〜24:00、非喫煙者は無料）。": "北楼地下一层 ippuku-room，7:00–24:00，非吸烟者免费。",
 "駐車場で1台のみ。係員に申し出るか電話で予約。": "停车场仅1辆，向工作人员申请或电话预约。",
 "1階エントランスホールの女性用トイレ内です。": "一层入口大厅女洗手间内。",
 "無料。チケットカウンターで申し出ます。": "免费，请向售票处申请。",
 "展望室への飲食物の持ち込みは控えるよう案内されています。": "请勿携带饮食进入观景台。",
 "1階ファミリーマートのイートインスペース。": "一层全家便利店用餐区。",
 "2階キッズスペース「森のたね」。男性保護者も使える休憩室と女性専用室。": "2层“森林种子”儿童区有男性监护人可用的休息室和女性专用室。",
 "館内すべてのトイレエリアでおむつ交換ができます。2階チケット売場裏のみんなのトイレにベビーシート。": "馆内所有卫生间区域均可换尿布，2层售票处后方无障碍卫生间有婴儿台。",
 "無料。1階総合案内。": "免费，1层综合服务台。",
 "飲食はカフェ・レストランのみ。キッズスペースも飲食不可。": "仅限咖啡厅和餐厅用餐，儿童区禁止饮食。",
 "2階「森のたね」（畳・絵本）。保護者の付き添いが必要です。": "2层“森林种子”有榻榻米和绘本，需监护人陪同。",
 "1階。利用時は1階総合案内に申し出ます。": "位于1层，请向1层综合服务台申请。",
 "1階女性トイレ、2階男女トイレ、ガーデンテラスのトイレ。": "1层女卫生间、2层男女卫生间及花园露台卫生间。",
 "2階喫茶・談話室で持ち込み飲食ができます。1階はふた付き飲料のみ。": "2层茶室可自带餐食，1层仅允许带盖饮料。",
 "2階喫茶・談話室、屋外休憩所、ガーデンテラス。": "2层茶室、户外休息区和花园露台。",
 "4階と6階。": "4层和6层。",
 "各階の多目的トイレ。": "各层多功能卫生间。",
 "無料。3階総合案内。": "免费，3层综合服务台。",
 "4階交流室と6階ホワイエのみ。団体利用・イベント時は不可。": "仅限4层交流室和6层前厅，团体使用或活动期间不可用。",
 "平日は学校の団体利用で使えない日があります。": "工作日可能因学校团体使用而不开放。",
 "館内1か所。ミルク用のお湯があります。": "馆内1处，有冲奶热水。",
 "無料・台数限定。保証金500円（返却時に返金）。": "免费，数量有限。押金500日元，归还时退还。",
 "ショーのない時間のショープール観覧席、晴天時の芝生広場。": "非演出时段的表演池观众席，晴天也可使用草坪。",
 "「赤ちゃんの駅」6か所。授乳室は女性専用です。": "共6处“婴儿驿站”，哺乳室限女性使用。",
 "ベビーシートがない駅もあり、その場合は最寄りのトイレへ。": "部分驿站没有婴儿台，请使用附近卫生间。",
 "各ゲートで無料・50台・先着順。生後2か月〜1歳（座るタイプは7か月〜）。": "各入口免费借用，共50辆，先到先得。适用年龄2个月至1岁，坐式需满7个月。",
 "公園マップの凡例に表示。場所の記載はありません。": "公园地图图例有标示，未注明具体位置。",
 "フォリー（休憩所として利用可）。": "可在园内的景观亭休息。",
 "「赤ちゃんの駅」の個室。体育館入口の管理事務所で申し込み。6歳まで・保護者同伴。": "“婴儿驿站”独立房间，请在体育馆入口管理处申请。限6岁及以下，需监护人陪同。",
 "同じ個室でおむつ替えができます。": "同一房间内可换尿布。",
 "2歳未満用ベビーカー330円・台数限定。": "未满2岁婴儿车每辆330日元，数量有限。",
 "5階。授乳コーナーは職員に声をかけて利用します。": "5层，请联系工作人员使用哺乳区。",
 "乳幼児と保護者向けの遊び場・飲食スペース。持ち込み飲食の可否は記載なし。": "婴幼儿与监护人的游戏和用餐区，未注明能否自带餐食。",
 "モール棟1〜3階のベビー休憩室。調乳用給湯器あり。": "商场1至3层婴儿休息室，有冲奶热水器。",
 "ベビー休憩室のほか、1〜4階に7か所のおむつ交換室。": "除婴儿休息室外，1至4层还有7处换尿布室。",
 "2階ラウンジ hitoiki（1人1時間まで）。": "2层 hitoiki 休息厅，每人限用1小时。",
 "C館2階。": "C馆2层。",
 "A館・C館1階の多目的トイレの一部。": "A馆和C馆1层的部分多功能卫生间。",
 "8階。ソファ、おむつ替えベッド、畳、小さな流し。": "8层，有沙发、换尿布台、榻榻米和小水槽。",
 "館内すべての男女トイレ。": "馆内所有男女卫生间。",
 "無料。7階総合案内。": "免费，7层综合服务台。",
 "7階カフェ以外での飲食は控えるよう案内。": "除7层咖啡厅外请勿饮食。",
 "7階キッズコーナー（保護者の責任で利用）。": "7层儿童区，请家长自行看护。",
 "ベビーカーの貸し出しはありません。": "不提供婴儿车租借。",
 "地行浜地区に休憩所、百道浜地区の丘にあずまや。": "地行滨有休息区，百道滨山丘上有凉亭。",
 "祝日の場合は翌平日に休館。臨時開館・休館あり。": "遇节假日顺延至下一工作日闭馆，可能临时开放或闭馆。",
 "祝日の場合は翌平日に休館。春・GW・夏・冬休み期間は火曜も開館（年末年始を除く）。": "遇节假日顺延至下一工作日闭馆。春假、黄金周、暑假及寒假周二也开放，年末年初除外。",
 "祝日の場合は翌日休園。": "遇节假日顺延至次日闭园。",
 "祝日の場合は翌日休館。月末が日曜・祝日なら翌日。年末年始の日程は公式案内で確認。": "遇节假日次日闭馆，月末逢周日或节假日也顺延。年末年初请查官网。",
 "1月第3月曜日から4日間。荒天時は臨時休業あり。": "从1月第三个周一起连续4天，恶劣天气可能临时停业。",
 "2026年度の公式休園規則（季節ごとの火曜など）から算出。2027年4月以降は公式案内で確認。": "按2026年度官方闭园规定估算，2027年4月起请查看官网。",
 "第1・第3水曜日。祝日の場合は翌週の水曜日。": "每月第一和第三个周三，遇节假日顺延至下周三。",
 "地下鉄空港線 博多–大濠公園": "地铁机场线 博多–大濠公园",
 "地下鉄空港線 中洲川端–大濠公園": "地铁机场线 中洲川端–大濠公园",
 "地下鉄七隈線 博多–六本松": "地铁七隈线 博多–六本松",
 "地下鉄七隈線 櫛田神社前–六本松": "地铁七隈线 栉田神社前–六本松",
 "西鉄バス（博多駅発）": "西铁巴士（博多站出发）",
 "写真は博多リバレインの外観です。": "照片为博多Riverain大楼外观。",
 "18か月未満、無料。客室・在庫を事前確認": "未满18个月免费，需提前确认房型和库存",
 "18か月〜5歳、数量限定": "18个月至5岁，数量有限",
 "18か月未満、数量限定": "未满18个月，数量有限",
 "1歳未満": "未满1岁",
 "ベビーベッドは要予約、数量限定": "婴儿床需预约，数量有限",
 "国内線1〜4階。保安区域をフロアマップで確認": "国内航站楼1至4层，请查看楼层图确认安检区域",
 "授乳室に給湯器": "哺乳室内有热水器",
 "国内線ターミナル内": "国内航站楼内",
 "天神の商業ビル": "天神商业楼",
 "6・7階 11:00–22:00 店舗別に確認": "6、7层11:00–22:00，各店时间请另行确认",
 "物販の平日基準、土日祝10時から": "零售店工作日时间，周末及节假日10点起",
 "入館17時まで、7–10月金土は延長": "17点前入馆，7至10月周五、周六延长",
 "入館17時まで、季節延長あり": "17点前入馆，部分季节延长",
 "入館21:30まで": "最晚21:30入馆",
 "展示室は金土20時まで、入室は閉室30分前まで": "展厅周五、周六开放至20点，闭馆前30分钟停止入场",
 "入園16:30まで": "16:30前入园",
 "みんなのトイレ5か所": "5处无障碍卫生间",
 "授乳室に調乳用のお湯": "哺乳室有冲奶热水",
 "館内案内に記載。全経路の段差は未確認": "馆内指南有标注，沿途高低差尚未核实",
 "一部の授乳コーナーに調乳機": "部分哺乳区有冲奶机",
 "あぷろ食堂、子供用設備は店舗に確認": "Apuro食堂，儿童设施请向店家确认",
 "1か月〜満3歳との表記、20kg以下。3歳は要確認、身分証か預り金1,000円": "标注为1个月至满3岁，体重不超过20公斤。满3岁需确认，需证件或1000日元押金",
 "コレクション展 一般200円、中学生以下無料": "馆藏展成人200日元，初中及以下免费",
 "大人600円、高校生300円、中学生以下無料": "成人600日元，高中生300日元，初中及以下免费",
 "3〜10月は17:30まで。入園は閉園1時間前まで": "3至10月开至17:30，闭园前1小时停止入园",
 "1階と展望2階にレストラン": "1层和观景台2层有餐厅",
 "各ベビー休憩室に調乳用給湯器": "各婴儿休息室都有冲奶热水器",
 "2階北・3階西エレベーター付近にベビー休憩室": "2层北侧和3层西侧电梯附近有婴儿休息室",
 "国内線1階案内所。空きは要確認": "国内航站楼1层服务台，余量需确认",
 "博多駅総合案内所、英語・韓国語対応": "博多站综合服务台，提供英语和韩语服务",
 "福岡市地下鉄　祇園駅 · 利用条件は現地で確認": "祇园站 · 请在现场确认使用条件",
 "授乳可、専用室・利用条件は要確認": "可哺乳，独立房间和条件需另行确认",
 "福岡市地下鉄　中洲川端駅 · 利用条件は現地で確認": "中洲川端站 · 请在现场确认使用条件",
 "福岡市地下鉄　博多駅 · 利用条件は現地で確認": "博多站 · 请在现场确认使用条件",
 "福岡市地下鉄　東比恵駅 · 利用条件は現地で確認": "东比惠站 · 请在现场确认使用条件",
 "福岡市地下鉄　福岡空港駅 · 利用条件は現地で確認": "福冈机场站 · 请在现场确认使用条件",
 "福岡市地下鉄　赤坂駅 · 利用条件は現地で確認": "赤坂站 · 请在现场确认使用条件",
 "福岡市地下鉄　大濠公園駅 · 利用条件は現地で確認": "大濠公园站 · 请在现场确认使用条件",
 "福岡市地下鉄　天神駅 · 利用条件は現地で確認": "天神站 · 请在现场确认使用条件",
 "福岡市地下鉄　唐人町駅 · 利用条件は現地で確認": "唐人町站 · 请在现场确认使用条件",
 "福岡市地下鉄　西新駅 · 利用条件は現地で確認": "西新站 · 请在现场确认使用条件",
 "福岡市地下鉄　藤崎駅 · 利用条件は現地で確認": "藤崎站 · 请在现场确认使用条件",
 "福岡市地下鉄　室見駅 · 利用条件は現地で確認": "室见站 · 请在现场确认使用条件",
 "福岡市地下鉄　姪浜駅 · 利用条件は現地で確認": "姪滨站 · 请在现场确认使用条件",
 "福岡市地下鉄　桜坂駅 · 利用条件は現地で確認": "樱坂站 · 请在现场确认使用条件",
 "福岡市地下鉄　天神南駅 · 利用条件は現地で確認": "天神南站 · 请在现场确认使用条件",
 "福岡市地下鉄　薬院駅 · 利用条件は現地で確認": "药院站 · 请在现场确认使用条件",
 "福岡市地下鉄　薬院大通駅 · 利用条件は現地で確認": "药院大通站 · 请在现场确认使用条件",
 "福岡市地下鉄　六本松駅 · 利用条件は現地で確認": "六本松站 · 请在现场确认使用条件",
 "福岡市地下鉄　渡辺通駅 · 利用条件は現地で確認": "渡边通站 · 请在现场确认使用条件",
 "福岡市地下鉄　呉服町駅 · 利用条件は現地で確認": "吴服町站 · 请在现场确认使用条件",
 "福岡市地下鉄　千代県庁口駅 · 利用条件は現地で確認": "千代县厅口站 · 请在现场确认使用条件",
 "福岡市地下鉄　箱崎宮前 · 利用条件は現地で確認": "箱崎宫前站 · 请在现场确认使用条件",
 "福岡市地下鉄　貝塚駅 · 利用条件は現地で確認": "贝塚站 · 请在现场确认使用条件",
 "ソラリアプラザ · 利用条件は現地で確認": "Solaria广场 · 请在现场确认使用条件",
 "ソラリアプラザ · 調乳用のお湯": "Solaria广场 · 冲奶热水",
 "福岡空港（国内線ターミナルビル） · 利用条件は現地で確認": "福冈机场国内航站楼 · 请在现场确认使用条件",
 "福岡市美術館 · 調乳用のお湯": "福冈市美术馆 · 冲奶热水",
 "福岡アジア美術館 · 調乳用のお湯": "福冈亚洲美术馆 · 冲奶热水",
 "福岡市博物館 · 調乳用のお湯": "福冈市博物馆 · 冲奶热水",
 "福岡市動植物園 · 利用条件は現地で確認": "福冈市动植物园 · 请在现场确认使用条件",
 "福岡タワー · 利用条件は現地で確認": "福冈塔 · 请在现场确认使用条件",
 "大濠公園（１号トイレ） · 利用条件は現地で確認": "大濠公园1号卫生间 · 请在现场确认使用条件",
 "シーサイドももち海浜公園（中央プラザ） · 利用条件は現地で確認": "百道海滨公园中央广场 · 请在现场确认使用条件",
 "ABURAYAMA　FUKUOKA（油山牧場） · 利用条件は現地で確認": "油山牧场 · 请在现场确认使用条件",
 "ABURAYAMA　FUKUOKA（油山牧場） · 調乳用のお湯": "油山牧场 · 冲奶热水",
 "桧原運動公園 · 利用条件は現地で確認": "桧原运动公园 · 请在现场确认使用条件",
 "桧原運動公園 · 調乳用のお湯": "桧原运动公园 · 冲奶热水",
 "小戸公園 · 利用条件は現地で確認": "小户公园 · 请在现场确认使用条件",
 "小戸公園 · 調乳用のお湯": "小户公园 · 冲奶热水",
 "西南杜の湖畔公園管理事務所 · 利用条件は現地で確認": "西南杜湖畔公园管理处 · 请在现场确认使用条件",
 "西南杜の湖畔公園管理事務所 · 調乳用のお湯": "西南杜湖畔公园管理处 · 冲奶热水",
 "アミュプラザ博多 · 調乳用のお湯": "博多AMU广场 · 冲奶热水",
 "貸出は要確認": "租借需确认",
 "未就学児は添い寝無料、小学生から大人料金": "学龄前儿童同床免费，小学生起按成人收费",
 "全客室に電気ケトル": "所有客房配电热水壶",
 "5歳以下添い寝無料、6歳以上大人料金": "5岁及以下同床免费，6岁起按成人收费",
 "スーペリアはベッド1台に添い寝1名まで": "高级房每张床限1名儿童同床",
 "18か月未満": "未满18个月",
 "未就学児添い寝無料、補助ベッド対象外": "学龄前儿童同床免费，加床除外",
 "標準24か月以内、要事前連絡": "通常限24个月以内，需提前联系",
 "貸出あり、条件要確認": "可租借，条件需确认",
 "無料、予約時に申込。客室制限あり": "免费，预订时申请，限部分房型",
 "小学生以下添い寝無料": "小学生及以下同床免费",
 "小学生以下フロントでアメニティ": "小学生及以下可在前台领取用品",
 "ベッド1台に小学生以下1名添い寝無料": "每张床限1名小学生及以下儿童免费同床",
 "大人1名につき添い寝1名、年齢確認": "每名成人可带1名儿童同床，年龄需确认",
 "コーナーツインは未就学児1名まで添い寝無料（各ベッド）": "转角双床房每床限1名学龄前儿童免费同床",
 "未就学児添い寝、条件確認": "学龄前儿童同床条件需确认",
 "18か月以上5歳未満": "满18个月至未满5岁",
 "3階、宿泊・レストラン利用者向け": "3层，供住客及餐厅顾客使用",
 "18〜60か月、事前申込": "18至60个月，需提前申请",
 "数量限定、事前申込": "数量有限，提前申请",
 "ドームイベント日は15–17時の混雑に注意": "体育馆活动日15–17点可能拥挤",
 "雁の巣レクリエーションセンター · 利用条件は現地で確認": "雁之巢休闲中心 · 请在现场确认使用条件",
 "雁の巣レクリエーションセンター · 調乳用のお湯": "雁之巢休闲中心 · 冲奶热水",
 "楽水園 · 利用条件は現地で確認": "乐水园 · 请在现场确认使用条件",
 "楽水園 · 調乳用のお湯": "乐水园 · 冲奶热水",
 "福岡空港（国際線ターミナルビル) · 利用条件は現地で確認": "福冈机场国际航站楼 · 请在现场确认使用条件",
 "福岡空港（国際線ターミナルビル) · 調乳用のお湯": "福冈机场国际航站楼 · 冲奶热水",
 "博多バスターミナル · 利用条件は現地で確認": "博多巴士总站 · 请在现场确认使用条件",
 "八仙閣 · 利用条件は現地で確認": "八仙阁 · 请在现场确认使用条件",
 "八仙閣 · 調乳用のお湯": "八仙阁 · 冲奶热水",
 "まもるーむ福岡 · 利用条件は現地で確認": "福冈环境体验馆 · 请在现场确认使用条件",
 "ソラリアステージ · 利用条件は現地で確認": "Solaria Stage · 请在现场确认使用条件",
 "福岡三越 · 利用条件は現地で確認": "福冈三越 · 请在现场确认使用条件",
 "福岡三越 · 調乳用のお湯": "福冈三越 · 冲奶热水",
 "五島食堂 MAKOICHI · 利用条件は現地で確認": "五岛食堂 MAKOICHI · 请在现场确认使用条件",
 "五島食堂 MAKOICHI · 調乳用のお湯": "五岛食堂 MAKOICHI · 冲奶热水",
 "西公園（２号トイレ） · 利用条件は現地で確認": "西公园2号卫生间 · 请在现场确认使用条件",
 "友泉亭公園 · 利用条件は現地で確認": "友泉亭公园 · 请在现场确认使用条件",
 "友泉亭公園 · 調乳用のお湯": "友泉亭公园 · 冲奶热水",
 "福岡市総合図書館 · 利用条件は現地で確認": "福冈市综合图书馆 · 请在现场确认使用条件",
 "福岡市民防災センター · 利用条件は現地で確認": "福冈市民防灾中心 · 请在现场确认使用条件",
 "珈琲　伊藤 · 利用条件は現地で確認": "伊藤咖啡 · 请在现场确认使用条件",
 "cafe Pippi · 利用条件は現地で確認": "cafe Pippi · 请在现场确认使用条件",
 "cafe Pippi · 調乳用のお湯": "cafe Pippi · 冲奶热水",
 "PRALIVA · 利用条件は現地で確認": "PRALIVA · 请在现场确认使用条件",
 "PRALIVA · 調乳用のお湯": "PRALIVA · 冲奶热水",
 "親子カフェ　bao・bab · 利用条件は現地で確認": "亲子咖啡馆 bao・bab · 请在现场确认使用条件",
 "親子カフェ　bao・bab · 調乳用のお湯": "亲子咖啡馆 bao・bab · 冲奶热水",
 "西部運動公園 · 利用条件は現地で確認": "西部运动公园 · 请在现场确认使用条件",
 "西部運動公園 · 調乳用のお湯": "西部运动公园 · 冲奶热水",
 "かなたけの里公園 · 利用条件は現地で確認": "金武之里公园 · 请在现场确认使用条件",
 "かなたけの里公園 · 調乳用のお湯": "金武之里公园 · 冲奶热水",
 "イオン九州株式会社　イオン福岡伊都店 · 利用条件は現地で確認": "永旺福冈伊都店 · 请在现场确认使用条件",
 "イオン九州株式会社　イオン福岡伊都店 · 調乳用のお湯": "永旺福冈伊都店 · 冲奶热水",
 "舞鶴公園平和台陸上競技場内（１号トイレ） · 利用条件は現地で確認": "舞鹤公园平和台田径场1号卫生间 · 请在现场确认使用条件",
 "体験学習施設ぐりんぐりん · 利用条件は現地で確認": "Grin Grin体验学习馆 · 请在现场确认使用条件",
 "体験学習施設ぐりんぐりん · 調乳用のお湯": "Grin Grin体验学习馆 · 冲奶热水",
 "2階女性用化粧室": "2层女卫生间",
 "子供椅子のある食事エリア": "有儿童椅的用餐区",
 "月曜原則休館": "通常周一闭馆",
 "展示室、17:30まで入場": "展厅最晚17:30入场",
 "通常月・火休館": "通常周一和周二闭馆",
 "入館16:30まで、夏休み特例": "最晚16:30入馆，暑假另有安排",
 "入館無料": "免费入馆",
 "館内。屋外移動は別": "馆内，室外路段另计",
 "ワンダーシャトル": "Wonder Shuttle",
 "1階 Reilly": "1层 Reilly",
 "ワンダーワールド内": "Wonder World内",
 "夜間等に小児科。受付時間を事前確認": "夜间等时段设儿科，请提前确认挂号时间",
 "日祝・年末年始の小児科。早期受付終了あり": "周日、节假日及年末年初设儿科，可能提前停止挂号",
 "内科。中学生以下は原則小児科へ": "内科，初中及以下通常请前往儿科",
 "歯科のみ": "仅限牙科",
 "総合案内、運航により変動": "综合服务台，随航班调整",
 "1階国際観光案内所": "1层国际旅游咨询处",
 "ライオン広場 観光案内所": "狮子广场旅游咨询处",
 "店舗・施設別に確認": "请向各店铺或场馆确认",
 "館内施設。庭園は屋外": "室内设施，庭园在室外",
 "最終入館19:40": "最晚19:40入馆",
 "水曜、休日なら翌平日": "周三，遇节假日顺延至下一工作日",
 "展望室無料": "观景台免费",
 "町家・展示棟。7–9月は9:30–17:30。入館は閉館30分前まで": "町屋与展馆，7至9月9:30–17:30，闭馆前30分钟停止入场",
 "第4月曜、祝休日なら翌平日": "每月第四个周一，遇节假日顺延至下一工作日",
 "授乳可、個室・利用条件は要確認": "可哺乳，独立房间和条件需确认",
 "お湯": "热水",
 "おおむね0～6歳と保護者。旅行者の利用は要確認": "一般为0至6岁儿童及监护人，游客能否使用需另行确认",
 "臨時休館を確認": "请确认临时闭馆通知",
 "木曜、第3金曜、年末年始": "周四、每月第三个周五、年末年初",
 "日曜、第1月曜、8/13–15、12/25、12/28、年末年始": "周日、每月首个周一、8月13至15日、12月25日和28日、年末年初",
 "日曜、最終火曜、12/29–1/3": "周日、每月最后一个周二、12月29日至1月3日",
 "日曜、最終月曜、12/28、年末年始": "周日、每月最后一个周一、12月28日、年末年初",
 "ペンギンエリアからの坂にヤンゴン館": "企鹅区上坡途中有仰光馆",
 "子供メニュー掲載、提供条件は要確認": "有儿童菜单，供应条件需确认",
 "子供料金の設定あり": "有儿童价格",
 "子供メニュー。入館条件に注意": "有儿童菜单，注意入馆条件",
 "平日夕食の家族プラン、除外日あり": "工作日晚餐家庭套餐，部分日期除外",
 "館内。キッズメニューあり。通常フード10:30–16:15、12–2月は15:45まで": "馆内有儿童餐。常规餐食10:30–16:15，12至2月供应至15:45",
 "設備情報に相違あり": "设施信息有出入",
 "保存した日程はまだありません。": "还没有保存的行程。",
 "旅の計画を立てよう": "规划一次旅行吧",
 "条件に合う体験がありません。日付やエリアを変えてみてください。": "没有符合条件的体验，请更改日期或区域。",
 "": "",
 "地下鉄空港線 博多–西新（西新から徒歩またはバス）": "地铁机场线 博多–西新（从西新步行或乘巴士）",
 "地下鉄空港線 中洲川端–西新（西新から徒歩またはバス）": "地铁机场线 中洲川端–西新（从西新步行或乘巴士）",
 "地下鉄空港線 大濠公園–西新（西新から徒歩またはバス）": "地铁机场线 大濠公园–西新（从西新步行或乘巴士）",
 "授乳室にミルク用のお湯あり。持参した食事は通常ショー時間外の観覧席か晴天時の芝生広場で（2027年1月12日〜4月9日は工事のため観覧席立入不可）。": "哺乳室有冲奶热水。平时非演出时段可在观众席或晴天草坪吃自带餐食（2027年1月12日至4月9日因施工观众席不可入内）。",
 "親子で遊べる施設。5階に授乳コーナーあり（利用時は職員にお声がけください）。月末も休館に注意。": "亲子游乐设施。5层设有哺乳区（使用时请联系工作人员），注意月末闭馆安排。",
 "屋上つばめの杜ひろば。悪天候時は閉鎖される場合があります。": "屋顶燕之林广场，恶劣天气可能关闭。",
 "通常はショーのない時間のショープール観覧席か晴天時の芝生広場。": "平时为非演出时段的表演池观众席或晴天草坪。",
 "2027年1月12日〜4月9日は補修工事のため観覧席立入不可。": "2027年1月12日至4月9日因施工观众席不可入内。",
 "5階。授乳コーナーあり（利用時は職員へお声がけください）。": "5层，设有哺乳区（使用时请联系工作人员）。",
 "幼児（4歳以上）200円、小・中学生500円、高校生以上1,000円。4歳未満の料金は記載なし": "幼儿（4岁以上）200日元，中小学生500日元，高中生及以上1,000日元。未注明4岁以下票价",
 "展望室へはスタッフがエレベーターで案内。車いす利用時は下りも係員に申し出": "前往观景台由工作人员引导乘电梯，无障碍通行下楼时也请告知工作人员"
}
