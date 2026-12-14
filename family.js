const interests={
 any:['おまかせ|골고루|A mix',''],
 move:['体を動かす|뛰어놀기|Active play','umi odo island imazu hibaru seinan aikuru ohori'],
 nature:['生き物|동물과 자연|Wildlife','zoo marine umi noko abura island'],
 make:['発見|관찰과 놀이|Discovery','anpan art science faam museum aikuru canal'],
 calm:['ゆっくり|조용한 산책|Gentle walks','ohori art momochi bayside tower museum']
}
function interestField(){
 return '<label class="field">'+tr('好きな遊び|아이가 좋아하는 활동|Favorite activity')+'<select name="interest">'+Object.entries(interests).map(([k,[v]])=>'<option value="'+k+'" '+(plan.interest===k?'selected':'')+'>'+tr(v)+'</option>').join('')+'</select></label>'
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
 const info={
 anpan:['https://www.fukuoka-anpanman.jp/','ホテルの聞き取りで2〜3歳向けに挙がった屋内施設。|호텔 인터뷰에서 2~3세에게 추천한 실내 체험 장소예요.|An indoor option suggested for ages 2–3 during the hotel interview.'],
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
  level(q,'r')===2&&!closed(q)&&!ageBlocked(q)&&!strollerBlocked(q)&&distance(q,mid)<radius)
  .sort((x,y)=>distance(x,mid)-distance(y,mid))[0]
 return `<details class="more reststop"><summary>${tr('途中で休む|가는 길에 쉬기|Rest along the way')}</summary>
 ${p?`<button data-place="${p.id}">${name(p)} ↗</button>
 <small>${tr('直線の中間点から約|두 지점의 직선 중간점에서 약 |From the straight-line midpoint, about ')}${Math.round(distance(p,mid)*1000)} m · ${tr('道順・空席・利用条件は要確認|실제 동선·빈자리·이용 조건 확인 필요|Check walking route, seating and access')}</small>
 ${p.facilities.r.note?`<p>${tr(p.facilities.r.note)}</p>`:''}`:
 `<small>${tr('途中の休憩所は未確認です。|중간에 쉴 수 있는 곳은 확인되지 않았어요.|No verified rest stop midway.')}</small>`}
 <button data-desk="3">${tr('席を聞く|앉을 곳 문의|Ask for a seat')}</button></details>`
}
function familyTools(stops){
 const events=seasonList(plan.date), hits=stops.filter(likes)
 return '<section class="familytools">'+
 (plan.interest!=='any'?'<small>'+tr(interests[plan.interest][0])+' · '+(hits.map(name).join(', ')||tr('該当なし|일정 내 일치 장소 없음|No matching stops'))+'</small>':'')+
 '<div><button data-desk>'+icon('care')+tr('お願いカード|요청 카드|Ask staff')+'</button></div>'+
 '<details><summary>'+icon('calendar')+tr('季節のイベント|방문일 행사|Seasonal events')+' · '+events.length+'</summary><small>'+plan.date+' · '+tr('期間のみ照合。時間・中止は公式情報で確認。|등록된 행사 기간만 비교해요. 시간과 취소 여부는 공식 안내에서 확인하세요.|Date matches only. Check hours and cancellations.')+'</small>'+
 events.map(([id,start,end,title,url])=>'<div class="fest"><strong>'+tr(title)+'</strong><small>'+start+' – '+end+'</small><a target="_blank" rel="noopener" href="'+url+'">'+tr('開催案内|행사 안내|Details')+' ↗</a><button data-place="'+id+'">'+name(db[id])+' · '+tr(stops.includes(db[id])?'コース内|일정에 있음|On route':'場所を見る|장소 보기|View place')+'</button></div>').join('')+
 '<a target="_blank" rel="noopener" href="https://yokanavi.com/events">'+tr('福岡のイベント一覧|후쿠오카 전체 행사|Fukuoka calendar')+' ↗</a><br><a target="_blank" rel="noopener" href="https://www.crossroadfukuoka.jp/event">'+tr('県内のまつり・地域イベント|후쿠오카현 소도시 행사·축제|Festivals across Fukuoka Prefecture')+' ↗</a></details></section>'
}
function familyDialog(title,body){
 current=null;sos=null
 dialog.innerHTML='<div class="top"><h2>'+title+'</h2><button data-close aria-label="'+tr('閉じる|닫기|Close')+'">'+icon('close')+'</button></div>'+body
 openDialog();dialog.scrollTop=0
}
// The invitation and the stamp book are scoped to this campaign, separate from trip progress.
const campaign={id:'tabi-bay',start:'2026-12-14',end:'',title:'タビとララの星あつめ|타비와 라라의 별 여행|Tabi & Lala’s star trip'}
function liveEvent(){return today>=campaign.start&&(!campaign.end||today<=campaign.end)}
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
function otter(){
 return `<svg class="otter" viewBox="0 0 200 172" aria-hidden="true"><ellipse cx="106" cy="160" rx="54" ry="6" fill="#92401433"/>
 <g stroke="#442e31" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#ed945a">
 <path d="M124 126Q160 140 179 115Q190 156 122 152Z"/>
 <path d="M70 96Q47 132 64 145Q51 160 89 155L99 146L112 155Q150 160 136 144Q149 127 130 92Z"/>
 <ellipse cx="99" cy="124" rx="25" ry="24" fill="#ffefd6" stroke="none"/>
 <path d="M65 102Q39 108 24 92Q9 88 12 102Q24 126 59 125M137 104Q171 117 147 128L136 122"/>
 <path d="M64 89Q102 104 138 88L137 108L120 112L144 135L126 141L109 114Q78 116 60 105Z" fill="#ffce40"/>
 <circle cx="57" cy="41" r="13"/><circle cx="140" cy="41" r="13"/>
 <path d="M43 68C43 4 155 4 155 68C155 121 43 121 43 68Z"/>
 <ellipse cx="99" cy="80" rx="42" ry="23" fill="#fff0d9" stroke="none"/>
 <path d="M66 60q6-9 13 0m40 0q6-9 13 0M55 73l-18-4m18 10l-17 5m105-11 18-4m-18 10 17 5" fill="none"/>
 <path d="M89 76q10 5 20 0q-8 24-20 0" fill="#ff8684"/><ellipse cx="99" cy="69" rx="6" ry="4" fill="#442e31"/>
 </g></svg>`
}
const newsKey='news.'+campaign.id+'.v2'
function shouldShowNews(){return liveEvent()&&readLocal(newsKey)<=today}
function invite(index=0){
 if(!liveEvent())return
 const second=index===1
 familyDialog(tr('今日のお知らせ|오늘의 소식|Today’s news')+' · '+(index+1)+'/2',`<section class="bulletin">
 <div class="duo ${second?'hotelart':''}">${second?'<b>STAY<br>POCKET</b>':mascot().replace('class="wave" d="M135 98Q174 53 182 74t-40 54"','d="M135 98Q188 83 188 101T140 123"')}${otter()}</div>
 <div class="newsnav">${[0,1].map(i=>`<button data-news="${i}" aria-pressed="${i===index}">${tr(i?'ホテル特集|호텔 제휴|Hotel offer':'星あつめ|별 여행|Star trip')}</button>`).join('')}</div>
 <h3>${second?'Stay Pocket × TABION':tr(campaign.title)}</h3>
 <p>${tr(second?'フロントで見せる日本語カード。寝具や朝食を相談できます。|프런트에 보여줄 일본어 카드로 침대 배치와 조식 성분을 물어보세요.|Show a Japanese request card to ask about bedding and breakfast.':'親子で行き先を選び、旅先で星を集めよう。|아이와 가고 싶은 곳을 고르고 여행지에서 별을 모아 보세요.|Choose places together and collect stars on your trip.')}</p>
 <button class="primary" ${second?'data-desk="6"':'data-kids="home"'}>${tr(second?'日本語カードを開く|일본어 요청 카드 열기|Open request cards':'一緒に遊ぶ|함께 참여하기|Play together')}${icon('chevron')}</button>
 <small>${tr(second?'架空の提携企画です。予約は送信されません。|가상 제휴 기획입니다. 예약이나 요청이 전송되지 않아요.|Fictional partnership. No booking or request is sent.':'アプリ内の遊びです。景品はありません。|앱에서 즐기는 놀이예요. 경품은 제공되지 않아요.|In-app activity without prizes.')}</small>
 <div class="snooze"><button data-snooze="1">${tr('今日は非表示|오늘 그만 보기|Hide today')}</button><button data-snooze="7">${tr('7日間非表示|7일간 보지 않기|Hide for 7 days')}</button></div></section>`)
}
function eventEntry(){
 if(!readLocal('guide.v2'))return homeGuide(0)
 if(shouldShowNews())invite()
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
 line.lang=['ja-JP','ko-KR','en-US'][lang];line.rate=.86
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
 const trip=withPlan({...plan,...update},()=>recommend())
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
  const hint=youngest()===0&&ids.length?tr('大人が場所を選んでください。|보호자가 장소를 골라 주세요.|Grown-ups, choose a place.'):ids.length?tr('えをおしてね！|그림을 눌러 봐!|Tap a picture!'):stops.length?tr('ほしをあつめよう！|별을 모아 봐!|Collect stars!'):tr('日付や条件を変えてね|기본 모드에서 날짜나 조건을 바꿔 봐!|Try another date or settings.')
  const next=Math.max(0,stops.findIndex(s=>!kidStars.has(s.id)))
  const tiles=ids.map(id=>{
   const [emoji,label]=playPlaces[id]
   return `<button class="playtile" data-kids="choose" data-id="${id}">${picture(db[id]).replace('loading="lazy" decoding="async"','decoding="sync"')||'<span class="balloon">🎈</span>'}<b>${id==='anpan'?'':`<span aria-hidden="true">${emoji}</span>`}${tr(label)}</b></button>`
  }).join('')
  return kidScreen(title,`
   <div class="guidebird">${mascot()}<strong>${hint}</strong></div>
   <div class="playgrid">${tiles}</div>
   ${stops.length?`<button class="playgo" data-kids="route" data-step="${next}">⭐ ${tr('たびのスタンプ|여행 도장 모으기|Collect trip stars')} ${stops.filter(s=>kidStars.has(s.id)).length}/${stops.length}</button>`:''}
   <button class="playback" data-close>${tr('通常モードへ|기본 모드로|Back to planner')}</button>`,title+' '+hint)
 }
 const id=d.id,p=db[id],[emoji,label]=playPlaces[id]
 const wish=tr(label)+'!'
 if(action==='choose'){
  return kidScreen(tr('いいね！|좋아!|Great!'),`
   <div class="wish">${mascot()}${picture(p)||emoji}<h3>${emoji} ${wish}</h3></div>
   <button class="playgo" data-kids="review" data-id="${id}">♥ ${tr('おとなにみせる|어른에게 보여주기|Show a grown-up')}</button>
   <button class="playback" data-kids="home">↩ ${tr('えらびなおす|다시 고르기|Choose again')}</button>`,wish)
 }
 if(kidVoice){window.speechSynthesis?.cancel();kidVoice=''}
 const {update,trip,ok}=playRoute(id)
 if(action==='apply'&&ok){
  dialog.close();mode='plan';revise(update);goToTrip();return
 }
 familyDialog(tr('保護者の確認|보호자 확인|For grown-ups'),`
  <h3>${emoji} ${name(p)}</h3>${familyNote(p)}
  ${ok?`<p>${plan.date} · ${tr(interests[update.interest][0])}</p>
  <ol>${trip.stops.map(s=>'<li>'+name(s)+'</li>').join('')}</ol>
  <p>${tr('この日のコースと好みを変更します。個別の食事指定は解除されます。|이 날짜의 일정과 선호 활동을 바꿔요. 지정해 둔 식당은 해제돼요.|Replaces this day’s route and activity preference and clears the meal selection.')}</p>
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
 kidScreen(title,`<div class="kidstage"><h3>${name(p)}</h3>${picture(p)||'<div class="balloon">'+(playPlaces[p.id]?.[0]||'🔍')+'</div>'}
 <div class="guidebird">${mascot()}<strong>${prompt}</strong></div>
 ${done?`<div class="prize">⭐ ${praise}</div>`:`<button class="playgo" data-kids="stamp" data-step="${i}">☆ ${tr('できた！|했어!|I did it!')}</button>`}
 <div class="kidnav"><button data-kids="${i?'route':'home'}" data-step="${i-1}">← ${tr('もどる|뒤로|Back')}</button>
 <button class="primary" data-kids="${last?'home':'route'}" data-step="${i+1}">${last?tr('おしまい|끝내기|Finish'):tr('つぎ|다음|Next')} →</button></div></div>`,stamp?praise:name(p)+'. '+prompt)
}
const deskCards=[
 ['ベッド|침대 가드·아기 침대|Bed guard or cot','ベッドガードやベビーベッドはありますか。対象年齢と予約内容を確認していただけますか。'],
 ['調乳|분유용 온수|Hot water','ミルク用のお湯はどこでもらえますか。'],
 ['朝食|조식 알레르기 표시|Breakfast allergens','朝食のアレルゲン表示と原材料を確認できますか。調理中に他の食材と接触する可能性も教えてください。'],
 ['休憩|앉아서 쉴 곳|Seating','子どもと座って休める場所と、おむつ替えスペースはどこですか。'],
 ['移動|택시·유모차 동선|Taxi and stroller route','ベビーカーで行ける道を地図で教えてください。タクシーの手配もお願いできますか。'],
 ['食事|아이와 갈 식당|Family dining','子ども用の椅子があり、ベビーカーで入れる近くのお店を教えていただけますか。'],
 ['客室|객실·침대 배치·타월|Room, beds and towels','予約した部屋タイプを確認できますか。ベッドを寄せて、タオルを追加していただけますか。'],
 ['受診|진료 가능한 곳 문의|Clinic information','子どもの体調が悪いです。今、子どもを診てもらえる医療機関を教えていただけますか。']
]
function desk(i=0){
 familyDialog(tr('スタッフへのお願い|직원에게 보여주세요|Show staff'),
 '<div class="deskcard"><small>日本語</small><p lang="ja">'+deskCards[i][1]+'</p></div><div class="deskgrid">'+deskCards.map(([label],j)=>'<button data-desk="'+j+'" aria-pressed="'+(i===j)+'">'+tr(label)+'</button>').join('')+'</div><small>'+tr('対応の可否は施設ごとに異なります。|시설마다 제공 여부가 달라요. 요청이나 예약이 전송되지는 않아요.|Availability varies. No request or booking is sent.')+'</small>')
}
// Home searches use a reference place, independent of the family's current stop.
let homeAt='',homeNeed='n'
const nearbyLabels={
 n:'授乳室|수유실|Nursing',d:'おむつ替え|기저귀|Diapers',r:'休憩|쉴 곳|Rest',food:'食事|식당|Dining'
}
const stories=[
 ['hakata','유자네_로그',14,'12.12',1,'改札を出てすぐおむつ替え。荷物もあったので、外に出る前に済ませてよかったです。|캐리어 두 개에 유모차까지.. 역 밖으로 나가기 전에 기저귀부터 갈길 잘했어요 ㅎㅎ|Two suitcases AND a stroller… So glad we did a diaper change before leaving the station.'],
 ['hakata','ゆいママ⌇福岡',26,'12.08',0,'博多駅って広すぎて毎回迷う笑　授乳室は建物名と階をセットでスクショしとくのがおすすめです〜|하카타역은 넓어서 갈 때마다 헤매요 ㅋㅋ 수유실은 건물명이랑 층수를 같이 캡처해 두면 편해요.|Hakata Station is huge. I still get lost! Screenshot the building name AND the floor for the nursing room.'],
 ['hakata','sam.with.twins',20,'11.30',2,'双子連れで乗り換え10分は無理でした。次は駅でおやつ休憩も入れます。|쌍둥이 데리고 10분 만에 환승은 무리였어요. 담엔 역에서 간식 먹일 시간도 잡으려고요.|10 mins to change trains with twins? lol nope. next time I’m building in a snack stop here.'],
 ['canal','sora_papa',32,'12.10',0,'噴水、思ったより音でかくて娘びっくり😂 少し後ろで抱っこしたら今度はずっと手振ってた笑|분수 소리가 생각보다 커서 아이가 놀랐어요. 조금 뒤로 가서 안고 보여주니 그제야 손을 흔들더라고요 ㅎㅎ|The fountain was LOUD. Took a few steps back and picked her up, then she wouldn’t stop waving 😂'],
 ['zoo','복숭아맘🍑',38,'12.06',1,'ペンギンを見た後、坂の途中のヤンゴン館でひと休み。そこで休んで正解でした。|펭귄 보고 올라가는 길에 양곤관에서 쉬었는데 여기가 진짜 꿀.. 안 쉬었음 남편이 끝까지 안고 갔을듯요ㅋㅋ|We stopped at Yangon House on the slope after the penguins. Pretty sure Dad would’ve had to carry her the rest of the way otherwise!'],
 ['ohori','はるの散歩道',21,'11.28',0,'一周するつもりがカモに夢中で全然進まず…笑　同じ道を戻ったらちょうどお昼寝の時間でした。|한 바퀴 돌려다가 오리 보느라 한참을 못 갔어요 ㅋㅋ 왔던 길로 돌아오니 낮잠 시간에 딱 맞았어요.|So much for walking the whole lake… the ducks stole the show. Turned back the way we came and made nap time.'],
 ['marine','min.plus.one',41,'11.22',2,'全部見ようとするのをやめて、好きな魚を一緒に探すことに。これが一番楽しかった！|전부 보려니까 자꾸 뒤처지더라고요. 같이 좋아하는 물고기 한 마리만 찾아봤는데 그게 젤 재밌었어요!|We skipped a bunch of tanks and just played “find the stripey fish” for ages. easily his fave part of the day!'],
 ['anpan','봄이랑둘이',29,'11.20',1,'遊び終わったらすぐ寝ちゃいました。午後の予定を空けておいてよかったです。|나오자마자 유모차에서 기절… 오후에 한 군데 더 넣을까 했는데 안 넣길 잘한듯요ㅠ|Asleep in the stroller the minute we left… glad we didn’t squeeze in another stop.']
]
function readLocal(key){try{return localStorage.getItem('tabion.'+key)||''}catch{return ''}}
function writeLocal(key,value){try{localStorage.setItem('tabion.'+key,value);return true}catch{return false}}
function storyRow([id,who,age,when,original,body]){
 const text=body.split('|')[original]
 return `<article class="story">
 <div class="byline"><b lang="${langs[original]}">${who}</b><small>${age}${tr('か月|개월| mo')} · ${when}</small></div>
 <p lang="${langs[original]}">${text}</p>
 ${lang===original?'':`<details class="translation"><summary>${icon('globe')}${tr('翻訳を見る|번역 보기|Translate')}</summary><p>${tr(body)}</p></details>`}
 <button data-place="${id}">${icon('pin')}${name(db[id])}${icon('chevron')}</button></article>`
}
function travelTips(id){
 const p=db[id],key='note.'+id
 const list=stories.filter(s=>s[0]===id)
 familyDialog(tr('家族の旅メモ|부모 여행 팁|Parent tips'),`<div class="notebook">
 <label>${icon('pin')}<select id="tipAt">${placeOptions(id)}</select></label>
 <details ${readLocal(key)||!list.length?'open':''}><summary>${tr('自分のメモ|내 여행 팁 남기기|My travel note')}</summary>
 <textarea maxlength="360" id="memo" aria-label="${tr('メモ|내 여행 팁|Note')}" placeholder="${tr('休めた場所や行き方|쉬기 좋았던 위치나 찾아가는 길|A place to rest or how to get there')}">${escapeText(readLocal(key))}</textarea>
 <small>${tr('このブラウザだけに保存|이 브라우저에만 저장돼요|Stored only in this browser')}</small>
 <button class="primary" data-note="${id}">${tr('保存|저장|Save')}</button><small role="status" id="noteState"></small></details>
 <small>${tr('以下はデモ用の体験談です。|아래 후기는 시연용으로 구성했습니다.|The stories below are for demonstration.')}</small>
 ${list.map(storyRow).join('')||`<p>${name(p)} · ${tr('まだ投稿はありません|아직 후기가 없어요|No stories yet')}</p>`}
 <h3>${tr('近い場所の体験談|가까운 장소의 후기|Stories nearby')}</h3>
 ${nearStories(p).filter(s=>s[0]!==id).slice(0,4).map(storyRow).join('')}</div>`)
}
function nearStories(p){return [...stories].sort((a,b)=>distance(p,db[a[0]])-distance(p,db[b[0]]))}
function placeOptions(id){
 return Object.values(db).sort((a,b)=>name(a).localeCompare(name(b),langs[lang])).map(p=>`<option value="${p.id}" ${p.id===id?'selected':''}>${name(p)}</option>`).join('')
}
function homePoint(){return db[homeAt]||db[dayProgress().here]||db[plan.base]||db.hakata}
function homeResults(){
 const at=homePoint(),food=homeNeed==='food'
 const found=Object.values(db).filter(p=>!closed(p)&&!ageBlocked(p)&&!strollerBlocked(p)&&(food?isFood(p):level(p,homeNeed)===2))
 .sort((a,b)=>distance(a,at)-distance(b,at)).slice(0,3)
 const row=p=>{
  const note=food?p.food?.[0]&&name(p.food[0]):p.facilities[homeNeed]?.note&&tr(p.facilities[homeNeed].note)
  return `<button class="spotrow" data-place="${p.id}">${picture(p)||icon(glyph[homeNeed]||'food')}<span><b>${name(p)}</b><small>${at===p?tr('この場所|선택한 장소|Selected place'):tr('直線 |직선 |Direct ')+km(distance(p,at)*1000)} · ${note||tr(nearbyLabels[homeNeed])}</small></span>${icon('chevron')}</button>`
 }
 return `<div class="needs">${Object.entries(nearbyLabels).map(([k,v])=>`<button data-nearby="${k}" aria-pressed="${k===homeNeed}">${icon(glyph[k]||'food')}${tr(v)}</button>`).join('')}</div>
 <div class="spotlist">${found.length?row(found[0]):tr('該当なし|확인된 장소가 없어요|No matches')}
 ${found.length>1?`<details><summary>${tr('ほかの候補|다른 후보|More options')} +${found.length-1}</summary>${found.slice(1).map(row).join('')}</details>`:''}</div>`
}
function homeScreen(){
 const p=homePoint(),s=nearStories(p)[0],note=readLocal('note.'+p.id)
 return `<section class="launch">
 <div class="featuretop">${billboard()}${familyTrip()}</div>
 ${shortcutsBar()}
 <section class="discovery">${discover()}</section>
 ${spotlightLinks()}
 <div class="homebottom">
 <section class="lookupbox">
 <h2>${icon('locate')}${tr('近くの設備|가까운 편의시설|Nearby facilities')}</h2>
 <div class="homeplace"><label class="pickspot">${icon('pin')}<select id="homeAt" aria-label="${tr('基準の場所|주변 검색 기준 장소|Search around')}">${placeOptions(p.id)}</select></label><button data-location aria-label="${tr('現在地を設定|현재 위치 설정|Set location')}">${icon('locate')}</button></div>
 <div id="nearList">${homeResults()}</div>
 <small>${md(plan.date)} · ${tr('選んだ場所から近い順。営業時間は詳細へ|선택한 곳에서 가까운 순 · 운영시간은 상세에서 확인|Nearest first · Open details for hours')}</small></section>
 <section class="homeside"><button class="tipcard" data-tips="${p.id}"><strong>${icon('heart')}${tr('家族の旅メモ|부모 여행 팁|Parent tips')}<small>${note?tr('メモ|내 메모|My note'):tr('デモ|시연용 후기|Demo story')}</small>${icon('chevron')}</strong>
 <b>${name(note?p:db[s[0]])}</b><span lang="${note?langs[lang]:langs[s[4]]}">${note?escapeText(note):s[5].split('|')[s[4]]}</span>
 ${note?'':`<small>${s[1]} · ${s[2]}${tr('か月|개월| mo')} · ${s[3]}</small>`}</button>
 <div class="handy"><button data-desk>${icon('care')}${tr('お願いカード|직원 요청 카드|Ask staff')}</button><button data-directory="medical">${icon('sos')}${tr('医療案内|진료 안내|Medical help')}</button></div>
 ${liveEvent()?`<button class="newslink" data-news="0">${mascot()}<span>${tr('今日のお知らせ|오늘의 소식|Today’s news')}<small>${tr(campaign.title)}</small></span>${icon('chevron')}</button>`:''}
 <div class="handy"><button data-local>${icon('calendar')}${tr('地域イベント|지역 행사|Local events')}</button><button data-guide>${icon('info')}${tr('使い方|사용법 다시 보기|Replay guide')}</button></div>
 </section></div></section>`
}
let entered=false,nickname=readLocal('guest.name').slice(0,12)
const missions={save:'場所を保存|장소 저장하기|Save a place',note:'旅メモを保存|여행 팁 기록하기|Write a travel note',visit:'訪問完了|방문 완료하기|Mark a visit'}
const earned=new Set(Object.keys(missions).filter(k=>readLocal('reward.'+k)==='1'))
function guestName(){return escapeText(nickname||tr('ゲスト|게스트|Guest'))}
function welcome(){
 return `<div class="welcome"><div class="arrival">${mascot()}</div>
 <section><img src="logo.png" alt="TABION"><h1>${tr('子どもと楽しむ福岡|아이와 함께, 후쿠오카|Fukuoka with kids')}</h1>
 <p>${tr('授乳室探しも、お昼寝に合わせた旅の計画も。|가까운 수유실부터 낮잠 시간에 맞춘 여행 일정까지.|Find a nursing room and plan your day around naps.')}</p>
 <label for="guestName">${tr('ニックネーム（任意）|닉네임 (선택)|Nickname (optional)')}</label>
 <input id="guestName" value="${escapeText(nickname)}" maxlength="12" autocomplete="off" placeholder="${tr('ゲスト|게스트|Guest')}">
 <button class="primary" data-enter>${tr('ゲストで始める|게스트로 시작하기|Continue as guest')}${icon('chevron')}</button>
 <button disabled>${tr('ログイン（準備中）|로그인 · 준비 중|Sign in · Coming soon')}</button>
 <small>${tr('このブラウザにのみ保存されます。|여행 기록은 이 브라우저에만 저장돼요.|Your trips stay in this browser.')}</small></section></div>`
}
function guestBar(){
 return `<div class="guestbar"><span>${mascot()}${tr('||Welcome, ')}${guestName()}${tr('さん、こんにちは！| 님, 반갑습니다.|!')}</span><div class="guestactions"><button data-guide>${icon('info')}${tr('使い方|사용법|Guide')}</button><button data-wallet>★ ${earned.size*10} P</button></div></div>`
}
function award(key){
 if(earned.has(key))return
 earned.add(key);writeLocal('reward.'+key,'1')
 if($('[data-wallet]'))$('[data-wallet]').textContent='★ '+earned.size*10+' P'
 statusMessage(tr(missions[key])+' · +10 P')
}
function wallet(){
 const stops=recommend().stops
 familyDialog(tr('旅ポイント|여행 포인트|Travel points'),`<div class="wallet">
 <h3>★ ${earned.size*10} P</h3><p>${tr('各項目は初回のみ。20 P で旅の絵はがきが開きます。|각 활동의 첫 1회에 10 P씩 받아요. 20 P를 모으면 내 일정이 담긴 여행 엽서가 열려요.|Earn 10 P once per activity. Unlock your itinerary postcard at 20 P.')}</p>
 ${Object.entries(missions).map(([k,v])=>`<button data-task="${k}">${earned.has(k)?'✓':'＋'} ${tr(v)} <small>${earned.has(k)?tr('獲得済み|적립 완료|Earned'):'10 P'} ›</small></button>`).join('')}
 ${earned.size>=2?`<div class="postcard"><div class="arrival">${mascot()}</div><strong>${guestName()} · Fukuoka</strong><small>${plan.date}</small><p>${stops.map(name).join(' → ')||tr('旅の計画を立てよう|일정을 만들어 보세요|Plan a trip')}</p></div>`:''}
 <small>${tr('端末内の記録です。換金・割引はありません。|기기 안에서만 쓰는 기록용 포인트로 결제·할인에는 사용할 수 없어요.|Local keepsake points only. No cash value or discounts.')}</small></div>`)
}
function beginGuest(){
 nickname=$('#guestName').value.trim()
 entered=true;writeLocal('guest.name',nickname)
 view=3;render()
 if(incoming)sharedView();else eventEntry()
}
const lessons=[
 ['.portal','気分で探そう|무엇을 해볼까요?|Start exploring','宿や遊び場、食事をここから探せます。|숙소와 체험, 식당을 골라 보세요. 편의시설에서는 수유실과 쉴 곳을 찾을 수 있어요.|Pick stays, food or activities. Nearby opens family facilities.'],
 ['.themes','テーマを選ぶ|마음에 드는 테마를 눌러 보세요|Pick a theme','テーマを選んで写真のハートで保存。|테마에 따라 사진이 바뀌어요. 하트를 누르면 저장에서 다시 볼 수 있어요.|Switch themes and tap hearts to save favorites.'],
 ['.pickspot','どこで探す？|어디에서 찾을까요?|Choose a place','近くの設備を調べる基準です。|역이나 관광지를 고르면 근처의 수유실과 식당이 보여요.|Choose a landmark to see facilities nearby.'],
 ['.tripbuttons','旅を始めよう|이제 여행을 시작해요|Plan your trip','日付ごとに計画し、当日は現在地を設定。|여행 계획에서 날짜를 추가하고, 여행 당일에 현재 위치를 정하세요.|Plan by date, then set your location on the trip day.']
]
const tutorials={
 home:lessons,
 plan:[
 ['[data-add-date]','日付を追加|날짜별로 일정 만들기|Add your dates','家族の設定は引き継ぎ、日程は日ごとに保存します。|새 날짜는 가족 설정을 이어받아요. 날짜를 눌러 일정을 오갈 수 있어요.|New days keep your family settings. Switch dates to see each plan.'],
 ['details.box>summary','家族に合わせる|아이에게 맞춰 보세요|Make it yours','年齢・昼寝・設備を選ぶと再計算します。|아이 나이와 낮잠, 필수 시설을 고르면 추천 일정이 바뀌어요.|Age, naps and facility preferences shape your route.'],
 ['[data-edit]','順番を入れ替える|장소를 추가하고 순서 바꾸기|Edit your stops','編集で場所を追加したり、つまみをドラッグして並べ替えます。|동선 편집에서 장소를 추가하고 손잡이를 끌어 순서를 바꿔 보세요.|Add stops or drag the handles to reorder them.']],
 today:[
 ['.positionline [data-location]','現在地を選択|지금 있는 곳을 정해요|Choose your location','近くの候補か一覧から選ぶと、次の場所への経路が出ます。|GPS 주변 후보나 목록에서 장소를 고르면 다음 목적지까지의 길을 볼 수 있어요.|Pick a place nearby or select from the list to see directions.'],
 ['.visitflow, .quick','訪問を記録|방문 기록과 도착 구분하기|Track your visits','訪問完了で記録し、次の場所で到着を押します。|방문 완료는 다녀온 곳을 기록해요. 다음 장소에 도착하면 위치를 바꿔 주세요.|Mark a stop visited. Tap Arrived when you reach the next place.']],
 map:[
 ['#findPlace','場所を探す|이름으로 바로 찾기|Search by name','施設名を入力すると候補とピンが変わります。|장소 이름을 입력하면 지도와 목록이 함께 바뀌어요.|Search a name to update the map and list.'],
 ['[data-filter="n"]','設備で選ぶ|시설 조건을 조합해요|Combine filters','複数の設備を選んで、番号から詳細へ。|수유실과 기저귀 교환을 함께 고르면 두 조건에 맞는 곳만 남아요. 지도 번호로 상세를 확인하세요.|Combine nursing and changing facilities, then tap a numbered pin for details.']],
 saved:[
 ['.savelinks','旅のお気に入り|장소·숙소·식당을 한곳에|Your favorites','各画面のハートで保存。もう一度押すと解除。|각 화면에서 누른 하트가 여기에 모여요. 한 번 더 누르면 저장이 해제돼요.|Hearts save places, hotels and meals. Tap again to remove.'],
 ['.saved .open, .saved .venueCard button:first-child, .saved:not(:has(.open, .venueCard)) .savelinks button','日程につなげる|저장한 곳을 일정으로|Build from favorites','観光地の詳細からコースを作成。宿は出発地に指定できます。|저장한 여행지 상세에서 코스를 만들거나 숙소를 출발지로 지정할 수 있어요.|Open a saved attraction to build a trip or choose a hotel as your base.']]
}
let lesson=-1,replaying=false,tourKey='home',tourSteps=lessons,tourScroll
const seenPages=new Set()
function pageKey(){return view===3?'home':view===0?mode:view===1?'map':'saved'}
function startPageGuide(manual=false){
 const key=pageKey()
 if(dialog.open||!entered||(!manual&&(key==='home'||seenPages.has(key)||readLocal('walkthrough.'+key))))return
 replaying=manual
 tourKey=key
 tourSteps=tutorials[key].filter(([selector])=>$(selector))
 if(tourSteps.length)homeGuide(0)
}
function homeGuide(i){
 if(i>=tourSteps.length){
  lesson=-1
  if(tourKey==='home')writeLocal('guide.v2','1')
  else{seenPages.add(tourKey);writeLocal('walkthrough.'+tourKey,'1')}
  $('main').scrollTop=tourScroll.main;window.scrollTo(0,tourScroll.page)
  if(tourKey==='home'&&!replaying&&shouldShowNews())return invite()
  dialog.close();return
 }
 if(lesson<0)tourScroll={main:$('main').scrollTop,page:window.scrollY}
 lesson=i
 const [selector,title,body]=tourSteps[i],target=$(selector)
 target.scrollIntoView({block:'center',behavior:'instant'})
 const copy=target.cloneNode(true)
 copy.removeAttribute('id')
 copy.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 if(selector==='.pickspot')copy.querySelector('select').id='guidePlace'
 else{
  for(const el of [copy,...copy.querySelectorAll('*')])for(const attr of Object.keys(el.dataset))delete el.dataset[attr]
  if(copy.tagName==='INPUT'){copy.readOnly=true;copy.placeholder=tr('施設名で検索|장소명 검색|Search places')}
  copy.dataset.step=i+1
  if(selector==='[data-add-date]')copy.classList.add('tourAdd')
  copy.querySelectorAll('button').forEach(el=>el.dataset.step=i+1)
 }
 dialog.innerHTML=`<div class="spotlight">${copy.outerHTML}</div><section class="coach">
 <div><b>${i+1} / ${tourSteps.length} · ${tr('使い方|사용 안내|Quick tour')}</b><button data-step="${tourSteps.length}">${tr('スキップ|건너뛰기|Skip')}</button></div>
 <h2>${tr(title)}</h2><p>${tr(body)}</p>
 <div>${i?`<button data-step="${i-1}">← ${tr('戻る|이전|Back')}</button>`:mascot()}
 <button class="primary" data-step="${i+1}">${tr(i===tourSteps.length-1?'始める|시작하기|Start':'次へ|다음|Next')}${icon('chevron')}</button></div></section>`
 if($('#guidePlace'))$('#guidePlace').value=homePoint().id
 openDialog();positionGuide()
}
function positionGuide(){
 if(lesson<0||!$('.coach'))return
 const r=$(tourSteps[lesson][0]).getBoundingClientRect(),h=$('.coach').offsetHeight
 const gap=14,limit=innerHeight-r.height-h-gap-8
 const fits=r.top+r.height+gap+h<=innerHeight||r.top>=h+gap+6
 const top=Math.max(6,limit<0?6:fits?Math.min(r.top,innerHeight-r.height-6):limit)
 Object.assign($('.spotlight').style,{top:top+'px',left:r.left+'px',width:r.width+'px'})
 const below=top+r.height+gap
 Object.assign($('.coach').style,{left:Math.max(8,Math.min(innerWidth-$('.coach').offsetWidth-8,r.left+(r.width-$('.coach').offsetWidth)/2))+'px',
 top:(below+h<innerHeight?below:Math.max(6,top-h-14))+'px'})
}
window.addEventListener('resize',positionGuide)

function addDate(){
 let next=addDays(plan.date<today?addDays(today,-1):plan.date,1)
 while(days[next]&&next<'2099-12-31')next=addDays(next,1)
 familyDialog(tr('日付を追加|여행 날짜 추가|Add a trip day'),`<div class="addDate">
 <label>${tr('旅行日|여행할 날짜|Travel date')}<input type="date" id="tripDate" value="${next>='2099-12-31'?'2099-12-31':next}" min="${today}" max="2099-12-31" required></label>
 <p>${tr('新しい日は家族の設定を引き継ぎます。保存済みの日付を選ぶとその日程が開きます。|새 날짜에는 가족 설정을 이어받아요. 이미 있는 날짜를 고르면 그 일정을 그대로 열어요.|New days inherit your family settings. Existing dates reopen without changes.')}</p>
 <button class="primary" data-open-date>${tr('この日を開く|이 날짜로 시작하기|Open this day')}</button></div>`)
}
function openDate(date){
 if(!validDate(date))return
 if(dialog.open)dialog.close()
 homeAt=''
 if(!days[plan.date])persist()
 if(switchDay(date))statusMessage(date+' · '+tr('日程を開きました|일정을 열었어요|Trip opened'))
 if(view===3){view=0;mode='plan';persist()}
 render();window.scrollTo(0,0);$('main').scrollTop=0
}
function locationPanel(){
 const {stops}=recommend(),cur=currentStop(stops,schedule(stops))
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
  output.textContent=tr('位置を確認できません。下の一覧から選べます。|위치를 확인할 수 없어요. 아래 목록에서 직접 선택해 주세요.|Location unavailable. Choose a place below.')
 }
 if(!navigator.geolocation)return fail()
 button.disabled=true
 output.textContent=tr('検索中…|위치 확인 중…|Locating…')
 navigator.geolocation.getCurrentPosition(({coords})=>{
  if(!output.isConnected||!dialog.open)return
  button.disabled=false
  const ref={point:[coords.latitude,coords.longitude]}
  const near=Object.values(db).map(p=>({p,m:Math.round(distance(p,ref)*1000)})).filter(x=>x.m<=1500).sort((a,b)=>a.m-b.m).slice(0,3)
  output.innerHTML=near.length?`<b>${tr('近くの場所を選択（直線距離）|가까운 곳을 선택하세요 · 직선거리|Pick a nearby place · straight line')}</b>${near.map(({p,m})=>`<button data-located="${p.id}">${name(p)} · ${m} m</button>`).join('')}`:tr('1.5 km以内に登録地点がありません。|1.5km 안에 등록된 장소가 없어요.|No listed places within 1.5 km.')
 },fail,{timeout:8000,maximumAge:0})
}
function chooseLocation(id){
 setHere(id);homeAt=''
 if(dialog.open)dialog.close()
 render()
 if(view===0&&mode==='today'){window.scrollTo(0,0);$('main').scrollTop=0}
 statusMessage(id?tr('現在地 · |현재 위치 · |Location · ')+name(db[id]):tr('指定を解除しました|위치 지정을 해제했어요|Location cleared'))
}

const specials=[
 ['ocean','はじめての<br>海の世界|바닷속<br>첫 나들이|Under<br>the sea','マリンワールドへ|마린월드 둘러보기|Explore Marine World','data-place="marine"'],
 ['stay','赤ちゃんと<br>泊まるなら|우리 아이와<br>어디서 잘까?|Sleep tight,<br>little one','ベビー用品を比較|호텔별 아기용품 비교|Compare baby amenities','data-picks="hotel"'],
 ['dining','親子で<br>福岡ごはん|아이와 함께<br>후쿠오카 한 끼|Family meals<br>in Fukuoka','お店を探す|아이와 갈 식당 찾기|Browse restaurants','data-picks="food"'],
 ['harbor','タビと歩く<br>福岡のまち|타비와 함께<br>후쿠오카 산책|Take a walk<br>with Tabi','季節のイベント|방문일 행사 보기|Seasonal events','data-local']
]
let feature=0,featureTimer,featurePaused=matchMedia('(prefers-reduced-motion: reduce)').matches
function cover(){
 const [art,title,cta,action]=specials[feature]
 return `<button class="cover ${art}" ${action}><strong>${tr(title)}</strong><span>${tr(cta)} ${icon('chevron')}</span>${feature===0||feature===3?mascot():''}</button>`
}
function billboard(){
 return `<section class="billboard" aria-label="${tr('旅の特集|여행 특집|Travel features')}"><div id="feature">${cover()}</div>
 <div class="slidebuttons"><button data-slide="-1" aria-label="${tr('前へ|이전|Previous')}">‹</button><b>${feature+1} / ${specials.length}</b>
 <button data-slide="1" aria-label="${tr('次へ|다음|Next')}">›</button>
 <button data-pause-slide aria-label="${tr(featurePaused?'再生|자동 넘김 시작|Play':'停止|일시 정지|Pause')}">${featurePaused?'▶':'Ⅱ'}</button></div></section>`
}
function rotateFeature(step){
 feature=(feature+step+specials.length)%specials.length
 $('#feature').innerHTML=cover()
 $('.slidebuttons b').textContent=(feature+1)+' / '+specials.length
}
function mountFeature(){
 clearInterval(featureTimer)
 const el=$('.billboard')
 if(!el)return
 let start=null
 el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 el.addEventListener('touchend',e=>{
  if(!start)return
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY)){
   if(e.cancelable)e.preventDefault()
   rotateFeature(dx<0?1:-1)
  }
  start=null
 },{passive:false})
 el.addEventListener('touchcancel',()=>{start=null})
 featureTimer=setInterval(()=>{
  if(!start&&!featurePaused&&!dialog.open&&!document.hidden&&!el.querySelector('.cover:focus-visible')&&el.getBoundingClientRect().bottom>100)rotateFeature(1)
 },6500)
}
const destinations=[
 ['all','おすすめ|추천 전체|For you','zoo canal ohori tower'],
 ['play','親子体験|가족 체험|Activities','marine science umi zoo'],
 ['park','自然・公園|자연·공원|Parks','ohori noko odo abura'],
 ['art','文化・芸術|문화·예술|Culture','art faam museum kushida'],
 ['sea','海辺|바다 산책|Seaside','momochi bayside island shika'],
 ['rain','雨の日|비 오는 날|Rainy days','science museum art marine']
]
let theme='all'
const snippets={
 zoo:'ペンギンと坂の休憩所|펭귄 구경과 언덕 위 쉼터|Penguins & a hillside break',
 canal:'水辺のショッピング|운하 따라 쇼핑과 식사|Canalside shops',
 ohori:'水鳥を探すお散歩|물새를 찾는 호숫가 산책|Birds by the lake',
 tower:'街を上から眺めよう|전망대에서 보는 도시|City views from above',
 art:'絵本とアート|그림책과 미술 놀이|Books & art',
 marine:'海の生き物に会おう|바다 친구들 만나기|Meet the sea life',
 science:'親子で実験気分|호기심 가득 과학 놀이|Little discoveries'
}
function discover(){
 const ids=destinations.find(t=>t[0]===theme)[2].split(' ')
 return `<div class="sectiontitle"><h2>${tr('家族でどこに行く？|우리 가족은 어디로?|Where shall we go?')}</h2>
 <button data-directory="${theme==='park'?'park':theme==='rain'?'indoor':'spot'}">${tr('すべて見る|전체 보기|View all')}${icon('chevron')}</button></div>
 <div class="themes">${destinations.map(([key,label])=>`<button data-theme="${key}" aria-pressed="${theme===key}">${tr(label)}</button>`).join('')}</div>
 <div class="posters">${ids.map(id=>{
  const p=db[id]
  return `<div class="poster"><button class="posterview" data-place="${id}">${picture(p)}<span><b>${name(p)}</b><small>${closed(p)?tr('通常休館日|방문일 정기 휴관|Usually closed that day'):tr(snippets[id]||categories[categoryOf(p)])}</small></span></button>
  ${loveButton(p)}</div>`
 }).join('')}</div>`
}
function loveButton(p){
 return `<button class="love" data-save="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="${heartTitle(p.id)} · ${name(p)}">${icon('heart')}</button>`
}
const familyShortcuts=[
 ['hotel','宿|숙소|Stays','<path fill="#ffb465" d="M2 10L6 4h12l4 6Z"/><path fill="#fff" d="M4 10h16v11H4z"/><path fill="#76bdec" d="M10 21v-6h4v6M7 12h1m8 0h1"/>'],
 ['play','体験|체험|Play','<path fill="#90caea" d="M3 15 7 5h3v11m11-1L17 5h-3v11M9 10h6"/><g fill="#91d1f6"><circle cx="6.5" cy="16" r="5"/><circle cx="17.5" cy="16" r="5"/></g><path stroke="white" d="M4 16l2-2m9 2 2-2"/>'],
 ['food','食事|맛집|Food','<path d="m6 9 14-6M8 9l13-3"/><path fill="#ff7a68" d="M2 11h20q-2 10-10 10T2 11Z"/><path fill="#ffcf60" d="M3 11q9-6 18 0Z"/><path stroke="white" d="M5 14h14"/>'],
 ['park','公園|공원|Parks','<path fill="#70c66c" d="M7 2 1 12h3l-3 5h12l-3-5h3Z"/><path d="M7 17v5m7-4v4m6-4v4"/><path fill="#ffb04a" d="M12 12h10v6H12Z"/>'],
 ['event','行事|행사|Events','<path d="M2 3q10 6 20 0M6 14v4m12-4v4M12 17v4"/><g fill="#ff9471"><rect x="3" y="5" width="6" height="9" rx="3"/><rect x="15" y="5" width="6" height="9" rx="3"/></g><rect x="9" y="7" width="6" height="10" rx="3" fill="#ffd685"/>'],
 ['near','設備|편의시설|Nearby','<path fill="#89cbe3" d="M4 8h16v13H4z"/><path fill="#ef8a89" d="M2 9 5 3h14l3 6q-2 5-5 1-3 4-5 0-3 4-5 0-3 4-5-1Z"/><path fill="white" d="M9 21v-7h6v7"/>']
]
function shortcutsBar(){
 return `<div class="portal">${familyShortcuts.map(([key,label,path])=>`<button data-portal="${key}"><svg viewBox="0 0 24 24" aria-hidden="true" stroke="#18324f" stroke-width="1.35" fill="none" stroke-linejoin="round" stroke-linecap="round">${path}</svg>${tr(label)}</button>`).join('')}</div>`
}
function familyTrip(){
 const stops=recommend().stops,done=dayProgress().done
 return `<section class="tripwidget"><button data-days>${icon('calendar')} <b>${md(plan.date)} · ${weekday(plan.date)}</b> ${tr('家族の旅|우리 가족 일정|Family trip')} ${icon('chevron')}</button>
 <div class="tripmini">${stops.slice(0,4).map((p,i)=>`<button data-place="${p.id}"><b>${done.includes(p.id)?'✓':i+1}</b>${name(p)}</button>`).join('')||tr(emptyReason)}</div>
 <div class="tripbuttons"><button data-mode="plan">${icon('calendar')}${tr('旅の計画|여행 계획|Plan trip')}</button><button data-mode="today">${icon('route')}${tr('旅の当日|여행 당일|Trip day')}</button></div></section>`
}
function spotlightLinks(){
 return `<div class="spotlinks">
 <button data-picks="hotel"><b>${tr('子連れホテル比較|아이와 묵을 숙소 비교|Compare family stays')}</b><span>${tr('ベッド・ガード・お風呂|아기 침대부터 욕조까지|Cribs, rails & baths')}</span>${icon('chevron')}</button>
 <button data-picks="food"><b>${tr('親子でランチ|한 끼도 즐겁게|Dining with kids')}</b><span>${tr('エリア別に探す|장소별 식당과 층수|Find a table by area')}</span>${icon('chevron')}</button>
 <button data-local><b>${tr('季節のイベント|여행지의 이번 시즌|What’s on')}</b><span>${md(plan.date)} · ${tr('祭りと街の催し|축제와 지역 행사|Festivals & events')}</span>${icon('chevron')}</button></div>`
}
const bookmarks=new Set(readLocal('bookmarks').split(',').filter(Boolean))
function keepButton(item){
 const on=bookmarks.has(item.id)
 return `<button data-keep="${item.id}" aria-pressed="${on}" aria-label="${tr(on?'保存を解除|저장 해제|Unsave':'保存|저장|Save')} · ${name(item)}">${icon('heart')}</button>`
}
// Illustrative art only. Real photos stay on the linked venue pages.
const venueArt={"okura": 0, "nikko": 1, "newotani": 2, "hilton": 3, "monterey": 4, "grand": 5, "solariahotel": 6, "miyako": 7, "luigans": 3, "oriental": 29, "forza": 28, "richmond": 31, "express": 1, "jal": 30, "lasoeur": 4, "excel": 2, "hakata-soupstocktokyo": 8, "hakata-kurokatsutei": 9, "hakata-unagitoku": 10, "hakata-kagaya": 11, "hakata-shoboan": 26, "hakata-grillomiya": 12, "hakata-ginzatenichi": 13, "hakata-ningyochoimahan": 23, "hakata-campbellearly": 15, "hakata-dintaifung": 14, "hakata-umaya": 26, "hakata-bancho": 12, "hakata-shisenhanten": 21, "hakata-kamanousagi": 26, "hakata-yakinikuchampion": 22, "hakata-budonoki": 20, "hakata-wappachi": 17, "hakata-lecaille": 27, "hakata-tawaraya": 12, "hakata-nagahamanumberone": 16, "solaria-602cafeanddiner": 25, "airport-yoshinoyahanamaruudon": 17, "okura-sazanka": 19, "okura-camellia": 24, "markis-100hourscurry": 18, "markis-denverpremium": 20, "anpan-anpanmanandpekoskitchen": 26, "newotani-greenhouse": 24, "marine-reilly": 25}
const juniorMenus={"hakata-soupstocktokyo": ["キッズセット", "750", 1], "hakata-kurokatsutei": ["お子さまランチ", "890", 0], "hakata-unagitoku": ["お子さまお櫃うなぎ茶漬〈ハーフ〉", "2,970", 1], "hakata-kagaya": ["お子さまご膳", "2,200", 1], "hakata-shoboan": ["お子さまプレート", "1,300", 1], "hakata-grillomiya": ["お子さまハンバーグセット", "1,210", 1], "hakata-ginzatenichi": ["お子さま天丼", "1,210", 1], "hakata-ningyochoimahan": ["お子様すき焼膳", "2,090", 1], "hakata-campbellearly": ["スマイルキッズプレート", "990", 1], "hakata-dintaifung": ["お子さま麺セット", "1,100", 1], "hakata-umaya": ["お子さまランチ", "770", 1], "hakata-bancho": ["お子さまプレート", "740", 0], "hakata-shisenhanten": ["お子さまプレート", "1,200", 1], "hakata-kamanousagi": ["おこさまランチ", "890", 1], "hakata-yakinikuchampion": ["キッズビビンバ", "630", 1], "hakata-budonoki": ["お子さまステーキ+ビュッフェ", "1,000", 1], "hakata-wappachi": ["お子様御膳", "680", 1], "hakata-lecaille": ["お子様セット", "770", 0], "hakata-tawaraya": ["キッズハンバーグ", "630", 1], "hakata-nagahamanumberone": ["お子さまラーメン", "700", 1]}
const venueSites={"okura": "https://www.fuk.hotelokura.co.jp/", "nikko": "https://hotelnikko-fukuoka.com/", "newotani": "https://www.kys-newotani.co.jp/hakata/", "hilton": "https://fukuokaseahawk.hiltonjapan.co.jp/", "monterey": "https://www.hotelmonterey.co.jp/fukuoka/", "grand": "https://grandhotel.nnr-h.com/", "solariahotel": "https://solaria-fukuoka.nnr-h.com/", "miyako": "https://www.miyakohotels.ne.jp/hakata/", "luigans": "https://www.luigans.com/", "oriental": "https://fukuoka-orientalhotel.com/", "forza": "https://www.hotelforza.jp/hakata/", "richmond": "https://richmondhotel.jp/fukuoka-tenjin/", "express": "https://tenjin.hotelorientalexpress.com/", "jal": "https://okura.com/ja/japan/fukuoka/hotel-jal-city-fukuoka-tenjin/", "lasoeur": "https://www.hotelmonterey.co.jp/lasoeur_fukuoka/", "excel": "https://www.tokyuhotels.co.jp/hakata-e/", "marine-reilly": "https://marine-world.jp/facility-info/shop-and-restaurants/", "hakata-soupstocktokyo": "https://www.jrhakatacity.com/floor/detail/index_cd-000055.html", "hakata-kurokatsutei": "https://www.jrhakatacity.com/floor/detail/index_cd-000200.html", "hakata-unagitoku": "https://www.jrhakatacity.com/floor/detail/index_cd-000201.html", "hakata-kagaya": "https://www.jrhakatacity.com/floor/detail/index_cd-000204.html", "hakata-shoboan": "https://www.jrhakatacity.com/floor/detail/index_cd-000206.html", "hakata-grillomiya": "https://www.jrhakatacity.com/floor/detail/index_cd-000207.html", "hakata-ginzatenichi": "https://www.jrhakatacity.com/floor/detail/index_cd-000209.html", "hakata-ningyochoimahan": "https://www.jrhakatacity.com/floor/detail/index_cd-000210.html", "hakata-campbellearly": "https://www.jrhakatacity.com/floor/detail/index_cd-000212.html", "hakata-dintaifung": "https://www.jrhakatacity.com/floor/detail/index_cd-000217.html", "hakata-umaya": "https://www.jrhakatacity.com/floor/detail/index_cd-000222.html", "hakata-bancho": "https://www.jrhakatacity.com/floor/detail/index_cd-000223.html", "hakata-shisenhanten": "https://www.jrhakatacity.com/floor/detail/index_cd-000227.html", "hakata-kamanousagi": "https://www.jrhakatacity.com/floor/detail/index_cd-000487.html", "hakata-yakinikuchampion": "https://www.jrhakatacity.com/floor/detail/index_cd-000230.html", "hakata-budonoki": "https://www.jrhakatacity.com/floor/detail/index_cd-000233.html", "hakata-wappachi": "https://www.jrhakatacity.com/floor/detail/index_cd-000236.html", "hakata-lecaille": "https://www.jrhakatacity.com/floor/detail/index_cd-000237.html", "hakata-tawaraya": "https://www.jrhakatacity.com/floor/detail/index_cd-000311.html", "hakata-nagahamanumberone": "https://www.jrhakatacity.com/floor/detail/index_cd-000359.html"}
function venueImage(item){
 const n=venueArt[item.id]
 if(n==null)return ''
 return `<span class="venueImage" style="--sheet:url(${n<16?'venues':'menus'}.webp);--x:${n%4*100/3}%;--y:${Math.floor(n%16/4)*100/3}%"><small>${tr('AIイメージ|AI 예시|AI illustration')}</small></span>`
}
const stayNotes=[
 ['봄이랑',18,1,'昼寝の時間に一度部屋へ。夜までごきげんでした。|중간에 방에 와서 낮잠 한 번 재웠더니 저녁까지 컨디션 좋았어요ㅎㅎ|We popped back for a nap and made it through dinner without a meltdown.'],
 ['ゆうママ',25,0,'添い寝って予約の時に書いといてよかった〜。受付で確認がラクでした。|예약할 때 아이랑 같이 잔다고 적어뒀더니 체크인이 편했어요.|Noting that we’d share a bed with our toddler made check-in easier.'],
 ['jo.on.tour',11,2,'到着前にベビーカーの置き場所を聞きました。荷物も多かったので助かった！|짐이 많아서 유모차 둘 곳부터 물어봤는데 그러길 잘했어요.|So glad we asked where to park the buggy before arriving. We had way too many bags!'],
 ['하루아빠',32,1,'朝食は早めに。子どもとゆっくり選べました。|아침 일찍 먹으러 가니까 애랑 천천히 골라 먹기 좋더라구요.|We went down early for breakfast. Plenty of time for our little one to choose.'],
 ['みつきと旅',20,0,'お風呂の写真を見てから部屋を決めました。子連れだとここ大事！|욕실 사진 보고 객실 골랐어요. 아이랑 씻길 때 이게 진짜 중요해요!|We picked our room after looking at the bathroom photos. Big deal with a toddler!']
]
const diningNotes=[
 ['나나네',29,1,'子どもの分を先に注文。待ち時間に絵本を一冊読みました。|아이 거 먼저 주문하고 그림책 한 권 읽으니 딱 맞았어요 ㅋㅋ|Ordered for our little one first. We had time for one picture book.'],
 ['tomo_3',36,0,'写真を見せたら自分で選んでくれた！いつもより食べてびっくり。|사진 보여주니 직접 고르더니 평소보다 더 먹어서 놀랐어요!|Showed her the menu photos and she chose her own meal. Ate more than usual too!'],
 ['leo.and.us',27,2,'お昼の少し前に行って正解。眠くなる前に食べられました。|점심시간 살짝 전에 갔더니 졸려하기 전에 다 먹었어요.|Early lunch was the move. Finished just before nap time!'],
 ['유니랑',22,1,'取り皿のことは注文時に聞きました。子どものスプーンも持ってきてよかった。|주문할 때 앞접시부터 물어봤어요. 집에서 쓰던 숟가락 챙겨가길 잘함!|Asked about a spare plate when ordering. Glad we packed our usual spoon!'],
 ['あおいパパ',34,0,'お店の名前を日本語で保存しておくと看板を探しやすかったです。|일본어 가게 이름 저장해두니 간판 찾기 수월했어요.|Saved the Japanese name so we could spot the sign. Worked a treat.']
]
function visitNotes(item){
 const hotel=item.type==='hotel',notes=hotel?stayNotes:diningNotes
 const index=(hotel?lodgings:evidence.restaurants).findIndex(v=>v.id===item.id)
 return [notes[index%5],notes[(index+1+Math.floor(index/5)%4)%5]]
}
function venueHead(item){
 const hotel=item.type==='hotel',menu=juniorMenus[item.id]
 return `<div class="venueHead">${venueImage(item)}
 <a href="${venueSites[item.id]||item.source}" target="_blank" rel="noopener">${tr(hotel?'ホテルのサイトで写真を見る|호텔 사이트에서 사진 보기|Photos on hotel website':'店舗情報・写真を見る|매장 안내와 사진 보기|Venue info & photos')} ↗</a>
 <div class="venueFacts">${hotel?Object.entries(item.extra).filter(([key])=>labels[key]).slice(0,4).map(([key,f])=>`<div><b>${tr(labels[key])}</b>${tr(f.note||stateLabels[f.s]||unmatched)}</div>`).join(''):menu?`<div><b>${tr('キッズメニュー|어린이 메뉴|Kids menu')}</b>${menu[0]} · ¥${menu[1]}</div><div><b>${tr('子ども椅子|아동 의자|High chairs')}</b>${tr(menu[2]?'あり（空き要確認）|있음 · 잔여 수량 문의|Listed · check availability':'なし|없음|None listed')}</div>`:''}</div></div>`
}
function venueReviews(item){
 return `<section class="venueReviews"><h3>${tr('家族の口コミ|가족 여행 후기|Family reviews')} <small>${tr('デモ|시연용|Demo')}</small></h3>
 ${visitNotes(item).map(([who,age,i,text])=>`<article><b>${who}</b> · ${age}${tr('か月|개월| mo')}<p lang="${langs[i]}">${text.split('|')[i]}</p>${i===lang?'':`<details class="translation"><summary>${tr('翻訳|번역 보기|Translate')}</summary>${tr(text)}</details>`}</article>`).join('')}</section>`
}
function bookLine(item,hotel){
 const menu=juniorMenus[item.id],key=hotel&&(item.extra[stayFilter]?stayFilter:Object.keys(item.extra).find(k=>labels[k]))
 const note=hotel?(key?tr(labels[key])+' · '+tr(item.extra[key].note||stateLabels[item.extra[key].s]||unmatched):item.address):name(byId(item.parent))+' · '+item.floor
 return `<div class="venueCard"><button ${hotel?'data-place':'data-dish'}="${item.id}">${venueImage(item)}<span><b>${name(item)}</b><small>${note}</small>
 ${menu?`<strong>${tr('キッズ|어린이 메뉴|Kids meal')} · ¥${menu[1]}</strong>`:''}
 <small class="previewNote">${tr('デモ口コミ|시연 후기|Demo review')} · ${tr(visitNotes(item)[0][3])}</small></span></button>${keepButton(item)}</div>`
}
function mealDetails(id){
 const f=evidence.restaurants.find(x=>x.id===id),p=byId(f.parent)
 familyDialog(name(f),`<div class="guidebook"><button data-return="food">← ${tr("飲食店一覧|식당 목록|Restaurants")}</button>${venueHead(f)}<div class="bookline"><button data-place="${p.id}">${name(p)} · ${f.floor} ↗</button>${keepButton(f)}</div>
 <p lang="ja">${f.names[0]}</p><p>${tr(f.note)}</p><small>${tr('価格・対象年齢・アレルギーは店舗でご確認ください。|가격·대상 연령·알레르기는 매장에 확인하세요.|Check prices, ages and allergens with the venue.')}<br><a href="${f.source}" target="_blank" rel="noopener">${tr(originLabels.official)} ↗</a> · ${f.at}</small>
 <button data-desk="5">${tr('子供椅子を聞く|아동 의자 문의 카드|Ask about high chairs')}</button>
 ${p.type==='hotel'?'':`<button class="primary" data-meal="${f.id}">${md(plan.date)} · ${tr('食事を追加（45分）|식사 추가 (45분)|Add meal (45 min)')}</button>`}
 ${venueReviews(f)}</div>`)
}
let stayFilter='all',mealArea='all'
let venueScroll=0,compareOpen=false
function picks(k){
 const hotel=k==='hotel',all=tr('すべて|전체|All')
 const filters=hotel?[['all',all],...['crib','rail','bath','age'].map(key=>[key,tr(labels[key])])]:[['all',all],...[...new Set(evidence.restaurants.map(f=>f.parent))].map(id=>[id,name(byId(id))])]
 const active=hotel?stayFilter:mealArea
 const items=hotel?lodgings.filter(h=>active==='all'||h.extra[active]):evidence.restaurants.filter(f=>active==='all'||f.parent===active)
 const keys=active==='age'?['age']:['crib','rail','bath']
 familyDialog(tr(hotel?'家族向けホテル比較|가족 숙소 비교|Compare stays':'家族で食事|아이와 갈 식당|Family dining'),`<section class="guidebook venueList">
 <label>${tr(hotel?'設備情報|비교 항목|Information':'場所|건물·장소|Location')}<select id="bookFilter" data-kind="${k}">${filters.map(([id,label])=>`<option value="${id}" ${id===active?'selected':''}>${label}</option>`).join('')}</select></label>
 <small>${items.length}${tr(hotel?'件 · 記載のある宿を表示。— は未確認。詳細で利用条件を確認。|곳 · 선택한 항목의 기록이 있는 숙소예요. — 는 미확인이며 이용 조건은 상세에서 확인하세요.| listings with records. — means unknown. Check individual conditions.':'件 · 営業時間はお店に確認|곳 · 방문 전 영업시간을 확인하세요.| places · Check hours before visiting.')}</small>
 ${hotel?`<details><summary>${tr("設備を一覧で比較|시설 비교표 펼치기|Compare facilities")}</summary><div class="amenities ${active==='age'?'agerow':''}"><b>${tr(categories.hotel)}</b>${keys.map(key=>`<span>${tr(labels[key])}</span>`).join('')}<span>♡</span></div>
 ${items.map(item=>`<div class="amenities ${active==='age'?'agerow':''}"><button data-place="${item.id}">${name(item)}</button>${keys.map(key=>`<span>${key==='age'&&item.extra.age?.note?tr(item.extra.age.note):item.extra[key]?tr(stateLabels[item.extra[key].s]||unmatched):'—'}</span>`).join('')}${keepButton(item)}</div>`).join('')}</details>`:''}
 <div class="venueGrid">${items.map(item=>bookLine(item,hotel)).join('')}</div>
 <button class="primary" data-directory="${k}">${icon('map')}${tr('地図で全件を見る|지도에서 전체 보기|See all on map')}</button></section>`)
}
function collection(){
 const hotels=lodgings.filter(h=>bookmarks.has(h.id)),meals=evidence.restaurants.filter(f=>bookmarks.has(f.id))
 const total=saved.size+hotels.length+meals.length
 return `<section class="box saved"><h2>${icon('heart')}${tr('旅のお気に入り|내 여행 보관함|Travel favorites')} · ${total}</h2>
 <div class="savelinks"><button data-tab="3">${icon('heart')}${tr('場所探し|장소 탐색|Explore')}</button><button data-picks="hotel">${tr(categories.hotel)}</button><button data-picks="food">${tr(categories.food)}</button></div>
 ${hotels.length?`<h3>${tr(categories.hotel)}</h3>${hotels.map(h=>bookLine(h,true)).join('')}`:''}
 ${meals.length?`<h3>${tr(categories.food)}</h3>${meals.map(f=>bookLine(f,false)).join('')}`:''}
 ${saved.size?`<h3>${tr(tabs[2])}</h3>${[...saved].map(id=>card(db[id])).join('')}`:''}
 ${total?'':`<p>${tr('気になる場所や宿、お店のハートを押してください。|장소와 호텔, 식당에서 하트를 누르면 여기 모여요.|Tap a heart to keep places, hotels and restaurants together here.')}</p>`}</section>`
}
function portalAction(key){
 if(key==='event')return familyDialog(tr('地域イベント|지역 행사|Local events'),familyTools(recommend().stops).replace('<details>','<details open>'))
 if(key==='hotel'||key==='food')return picks(key)
 if(key==='near'){
  $('.lookupbox').scrollIntoView({block:'start',behavior:'instant'})
  $('#homeAt').focus({preventScroll:true});return
 }
 chooseTheme(key)
 $('.discovery').scrollIntoView({block:'start',behavior:'instant'})
}
function chooseTheme(key){
 theme=key
 $('.discovery').innerHTML=discover()
 const b=$('.themes [aria-pressed=true]')
 b.focus({preventScroll:true})
 b.parentElement.scrollLeft=b.offsetLeft-(b.parentElement.clientWidth-b.clientWidth)/2
}
