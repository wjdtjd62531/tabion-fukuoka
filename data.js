const locations = [["hakata", "하카타역", [33.5898, 130.4206 ],
 ["https://www.jrhakatacity.com/information/service/"] ],
 ["canal", "캐널시티 하카타", [33.58967, 130.41114 ],
 ["https://canalcity.co.jp/service/index", "https://canalcity.co.jp/shop/detail/12530102?tenant_cd=12530102"] ],
 ["ohori", "오호리공원", [33.59, 130.37769 ],
 ["https://www.crossroadfukuoka.jp/spot/12492"] ],
 ["tower", "후쿠오카 타워", [33.59329, 130.35147 ],
 ["https://www.fukuokatower.co.jp/faq/"] ],
 ["art", "후쿠오카시 미술관", [33.58404, 130.37975 ],
 ["https://www.fukuoka-art-museum.jp/guide/kids/", "https://www.fukuoka-art-museum.jp/guide/barrierfree/"] ],
 ["museum", "후쿠오카시 박물관", [33.58974, 130.35307 ],
 ["https://museum.city.fukuoka.jp/about/universal.html", "https://museum.city.fukuoka.jp/about/information.html"] ],
 ["shika", "시카노시마", [33.6635, 130.3039 ],
 ["https://www.crossroadfukuoka.jp/spot/12478"] ],
 ["noko", "노코노시마 아일랜드 파크", [33.63167, 130.30167 ],
 ["https://www.crossroadfukuoka.jp/spot/12340"] ],
 ["umi", "우미노나카미치 해변공원", [33.6653, 130.3554 ],
 ["https://www.crossroadfukuoka.jp/spot/12408"] ],
 ["marine", "마린월드 우미노나카미치", [33.66141, 130.36335 ],
 ["https://marine-world.jp/facility-info/maps/"] ],
 ["island", "아일랜드시티 중앙공원", [33.66464, 130.42105 ],
 ["https://ic-centralpark.jp/"] ],
 ["odo", "오도공원", [33.59306, 130.31284 ],
 ["https://www.crossroadfukuoka.jp/spot/14516"] ],
 ["imazu", "이마즈 운동공원", [33.6048, 130.2447 ],
 ["https://imazu-sportspark.jp/"] ],
 ["seinan", "세이난모리 호반공원", [33.5521, 130.3557 ],
 ["https://www.city.fukuoka.lg.jp/jonanku/kikaku_ks/charm/asobo.html"] ],
 ["hibaru", "히바루 운동공원", [33.53348, 130.39111 ],
 ["https://www.city.fukuoka.lg.jp/jutaku-toshi/koenkensetsu/midori/inclusive/inclusive_park_in_FukuokaCity.html"] ],
 ["abura", "아부라야마 후쿠오카", [33.50844, 130.38137 ],
 ["https://www.aburayama-fukuoka.com/"] ],
 ["zoo", "후쿠오카시 동식물원", [33.5717, 130.3898 ],
 ["https://www.crossroadfukuoka.jp/spot/13642"] ],
 ["science", "후쿠오카시 과학관", [33.57735, 130.37793 ],
 ["https://kodomo.city.fukuoka.lg.jp/outing/9122/"] ],
 ["aikuru", "아이쿠루 어린이회관", [33.58614, 130.3978 ],
 ["https://kodomo.city.fukuoka.lg.jp/outing/9621/"] ],
 ["lalaport", "라라포트 후쿠오카", [33.56473, 130.4403 ],
 ["https://mitsui-shopping-park.com/en/lalaport/mamawith/fukuoka/approach/01.html"] ],
 ["bayside", "베이사이드 플레이스 하카타", [33.605, 130.3994 ],
 ["https://www.crossroadfukuoka.jp/spot/10802"] ],
 ["kushida", "구시다 신사", [33.5931, 130.4102 ],
 ["https://www.crossroadfukuoka.jp/spot/12510"] ],
 ["faam", "후쿠오카 아시아미술관", [33.59497, 130.40582 ],
 ["https://faam.city.fukuoka.lg.jp/guidance/accessibility/","https://faam.city.fukuoka.lg.jp/guidance/guide/"] ],
 ["momochi", "모모치 해변공원", [33.5967, 130.3519 ],
 ["https://www.crossroadfukuoka.jp/spot/12437"]]];
// Japanese, English, illustration index, typical closing weekday, notes (ja|ko|en).
const guide = {
 hakata:['JR博多シティ','JR Hakata City',0,0,'博多駅直結。各階に授乳室とおむつ替え。ベビーカーは無料で借りられます。|하카타역과 연결돼요. 여러 층에 수유실과 기저귀 교환대가 있고 유모차는 무료로 빌려요.|At Hakata Station. Nursing and changing rooms on several floors; free stroller loans.'],
 canal:['キャナルシティ博多','Canal City Hakata',1,0,'ノースビル地下1階に個室授乳室と調乳機。ベビーカーはセンターウォーク1階で。|노스빌딩 지하 1층에 개별 수유실과 조유기가 있어요. 유모차는 센터워크 1층에서 대여해요.|Private nursing room and formula water in North Building B1. Ask at Center Walk 1F for a stroller.'],
 ohori:['大濠公園','Ohori Park',2,0,'池のほとりをひと休みしながら散歩。お子さんの様子に合わせて折り返しましょう。|호숫가를 따라 걷다가 아이의 컨디션에 맞춰 돌아오세요.|Take a lakeside stroll and turn back whenever your child needs a break.'],
 tower:['福岡タワー','Fukuoka Tower',3,0,'海を見渡せる展望室へはベビーカーで入場可。授乳室は1階の女性用トイレ内です。|유모차로 바다 전망대에 들어갈 수 있어요. 수유실은 1층 여성 화장실 안에 있어요.|Take a stroller to the observation deck. The nursing room is inside the women’s restroom on 1F.'],
 art:['福岡市美術館','Fukuoka Art Museum',4,1,'キッズスペースに男性保護者も入れる授乳室があります。遊ぶときは保護者同伴で。|키즈 공간에 남성 보호자도 들어갈 수 있는 수유실이 있어요. 놀이 시 보호자가 함께해 주세요.|The kids’ area has a nursing room open to fathers too. Stay with children as they play.'],
 museum:['福岡市博物館','Fukuoka City Museum',5,1,'授乳室は1階案内へ。喫茶・談話室は持ち込み飲食可。レストランの営業は終了しています。|수유실은 1층 안내소에 문의하세요. 담화실에서 가져온 음식을 먹을 수 있어요. 식당 영업은 종료됐어요.|Ask at 1F reception for nursing. Bring your own food to the lounge. Restaurant service has ended.'],
 science:['福岡市科学館','Fukuoka City Science Museum',6,2,'科学に触れる体験展示へ。授乳室、おむつ台、飲食スペースがあります。|과학 체험 전시와 수유실, 기저귀 교환대, 식사 공간이 있어요.|Hands-on exhibits, nursing room, changing table and a dining space.'],
 marine:['マリンワールド海の中道','Marine World Uminonakamichi',7,0,'授乳室にミルク用のお湯あり。持参した食事は通常ショー時間外の観覧席か晴天時の芝生広場で（2027年1月12日〜4月9日は工事のため観覧席立入不可）。|수유실에 분유용 온수가 있어요. 지참 음식은 통상 공연 외 시간의 관람석이나 맑은 날 잔디광장에서 먹으며, 2027년 1월 12일~4월 9일은 쇼풀 보수공사로 관람석 출입이 불가해요.|Hot water for formula. Packed food is usually allowed in the stands outside show times or on the lawn in fair weather (stands closed for repairs 12 Jan–9 Apr 2027).'],
 umi:['海の中道海浜公園','Uminonakamichi Seaside Park',8],
 shika:['志賀島','Shikanoshima Island'],noko:['のこのしまアイランドパーク','Nokonoshima Island Park'],
 island:['アイランドシティ中央公園','Island City Central Park'],odo:['小戸公園','Odo Park'],imazu:['今津運動公園','Imazu Sports Park'],
 seinan:['西南杜の湖畔公園','Seinan Mori Lakeside Park'],hibaru:['桧原運動公園','Hibaru Sports Park'],abura:['ABURAYAMA FUKUOKA','Aburayama Fukuoka'],zoo:['福岡市動植物園','Fukuoka Zoo & Botanical Garden',null,1],
 aikuru:['福岡市立中央児童会館 あいくる','Aikuru Children’s Center',null,1,'親子で遊べる施設。5階に授乳コーナーあり（利用時は職員にお声がけください）。月末も休館に注意。|보호자와 아이가 함께 노는 공간이에요. 5층에 수유 코너가 있으며 이용 시 직원에게 편하게 알리면 돼요. 월말 휴관도 확인하세요.|Play together here. Nursing corner on 5F (let staff know when using it). Check month-end closures too.'],
 lalaport:['ららぽーと福岡','LaLaport Fukuoka',null,0,'1〜3階の各階に授乳室とおむつ交換台のあるベビー休憩室があります。|1~3층 각 층 아기 휴게실에 수유실과 기저귀 교환대가 있어요.|Baby rooms on floors 1–3 include nursing and changing facilities.'],
 bayside:['ベイサイドプレイス博多','Bayside Place Hakata'],kushida:['櫛田神社','Kushida Shrine'],
 faam:['福岡アジア美術館','Fukuoka Asian Art Museum',null,3,'8階の授乳室にはおむつ替えベッドと畳スペースがあります。|8층 수유실에 기저귀 교환대와 다다미 공간이 있어요.|The nursing room on 8F has a changing bed and a tatami area.'],
 momochi:['シーサイドももち海浜公園','Seaside Momochi Beach Park']
};
// Family facilities. n nursing, s stroller loan, f packed food, r rest space, d changing table.
// s: yes | cond (check terms) | no (checked, not available) | unknown. A missing key means unknown.
// by: field (on-site check) | report (visitor report); omitted means official/public info.
// at: check date YYYY-MM-DD (official items default to checkedOn). u: source URL when not the place's first link.
// access (n only): private | shared | women_only | ask_staff | unknown. Set only when the note says so; a missing key means unknown.
// ages: eligible age groups (0 0–1, 1 2–3, 2 4–6, 3 7+). note (ja|ko|en) is shown in the place detail.
const checkedOn='2026-12-13';
const art_bf='https://www.fukuoka-art-museum.jp/guide/barrierfree/', sci='https://www.fukuokacity-kagakukan.jp/use/faq.html';
const uminaka='https://uminaka-park.jp/guide/universal/', lala='https://mitsui-shopping-park.com/lalaport/fukuoka/service/';
const imazuBaby='https://imazu-sportspark.jp/babystation/', bay='https://www.baysideplace.jp/info/', icPark='https://ic-centralpark.jp/parkinfo';
const facilities = {
 hakata:{n:{s:'yes',note:'アミュプラザ6・7・9・10階、デイトス地下1階、博多阪急7階。|아뮤플라자 6·7·9·10층, 데이토스 지하 1층, 하카타 한큐 7층.|Amu Plaza 6F, 7F, 9F and 10F; Deitos B1F; Hakata Hankyu 7F.'},
  d:{s:'yes',note:'アミュプラザ1・2階と屋上を除く各階、アミュエスト地下1階、博多阪急7階。|아뮤플라자 1·2층과 옥상을 뺀 각 층, 아뮤에스트 지하 1층, 한큐 7층.|Amu Plaza floors except 1F, 2F and the rooftop; Amu Est B1F; Hankyu 7F.'},
  s:{s:'yes',note:'無料。アミュプラザ1・3階案内所、博多阪急1・7階。対象年齢の記載はありません。|무료. 아뮤플라자 1·3층 안내소, 한큐 1·7층. 대상 연령은 안내가 없어요.|Free at Amu Plaza 1F/3F information and Hankyu 1F/7F. No age limit stated.'},
  r:{s:'cond',at:'2026-12-25',u:'https://www.jrhakatacity.com/information/hours/',note:'屋上つばめの杜ひろば。悪天候時は閉鎖される場合があります。|옥상 쓰바메노모리 광장. 악천후 시 폐쇄될 수 있어요.|Rooftop garden; may close in bad weather.'}},
 canal:{n:{s:'yes',note:'ノースビル地下1階の個室など館内6か所。|노스빌딩 지하 1층 개별실 등 6곳.|Six rooms, including a private room in North Building B1F.'},
  d:{s:'yes',note:'地下1階シーコート、ノースビル地下1階、サウスビル3階。|지하 1층 시코트, 노스빌딩 지하 1층, 사우스빌딩 3층.|B1F Sea Court, North Building B1F and South Building 3F.'},
  s:{s:'cond',ages:[0,1],note:'センターウォーク1階総合案内。生後1か月〜3歳未満・20kg以下。写真付き身分証、なければ預り金1,000円。|센터워크 1층 종합안내. 생후 1개월~만 3세 미만·20kg 이하. 사진 신분증, 없으면 보증금 1,000엔.|Center Walk 1F. Ages 1 month to under 3, up to 20 kg. Photo ID or a ¥1,000 deposit.'},
  r:{s:'cond',note:'ノースビル地下1階 ippuku-room（7:00〜24:00、非喫煙者は無料）。|노스빌딩 지하 1층 ippuku-room(7:00~24:00, 비흡연자 무료).|ippuku-room, North Building B1F (7:00–24:00, free for non-smokers).'}},
 ohori:{s:{s:'cond',u:'https://www.ohorikouen.jp/guide/',note:'駐車場で1台のみ。係員に申し出るか電話で予約。|주차장에서 1대만 빌려요. 관리원에게 요청하거나 전화 예약.|One stroller at the car park. Ask the attendant or reserve by phone.'}},
 tower:{n:{s:'cond',access:'women_only',note:'1階エントランスホールの女性用トイレ内です。|1층 엔트런스 홀 여성 화장실 안에 있어요.|Inside the women’s restroom in the 1F entrance hall.'},
  s:{s:'yes',note:'無料。チケットカウンターで申し出ます。|무료. 매표소에 요청하세요.|Free. Ask at the ticket counter.'},
  f:{s:'no',note:'展望室への飲食物の持ち込みは控えるよう案内されています。|전망실에는 음식 반입을 삼가 달라고 안내해요.|Please don’t bring food to the observation deck.'},
  r:{s:'cond',u:'https://www.fukuokatower.co.jp/floor/1f.php',note:'1階ファミリーマートのイートインスペース。|1층 패밀리마트 이트인 공간.|Eat-in space at the 1F FamilyMart.'}},
 art:{n:{s:'yes',access:'shared',note:'2階キッズスペース「森のたね」。男性保護者も使える休憩室と女性専用室。|2층 키즈 공간 「모리노타네」. 남성 보호자도 쓰는 휴게실과 여성 전용실.|2F kids space: a room open to fathers and a women-only room.'},
  d:{s:'yes',u:art_bf,note:'館内すべてのトイレエリアでおむつ交換ができます。2階チケット売場裏のみんなのトイレにベビーシート。|관내 모든 화장실 구역에서 기저귀를 갈 수 있어요. 2층 매표소 뒤 모두의 화장실에 베이비시트.|Nappy changing in every restroom area. Baby seat in the 2F all-gender restroom behind the ticket desk.'},
  s:{s:'yes',u:art_bf,note:'無料。1階総合案内。|무료. 1층 종합안내.|Free at 1F information.'},
  f:{s:'no',u:'https://www.fukuoka-art-museum.jp/guide/',note:'飲食はカフェ・レストランのみ。キッズスペースも飲食不可。|음식은 카페·레스토랑에서만. 키즈 공간도 음식 금지.|Eat only in the café or restaurant, not in the kids space.'},
  r:{s:'yes',note:'2階「森のたね」（畳・絵本）。保護者の付き添いが必要です。|2층 「모리노타네」(다다미·그림책). 보호자가 함께해야 해요.|2F kids space with tatami and picture books. A guardian must stay.'}},
 museum:{n:{s:'cond',access:'ask_staff',note:'1階。利用時は1階総合案内に申し出ます。|1층. 이용하려면 1층 종합안내에 요청하세요.|1F. Ask at 1F information to use it.'},
  d:{s:'yes',note:'1階女性トイレ、2階男女トイレ、ガーデンテラスのトイレ。|1층 여성 화장실, 2층 남녀 화장실, 가든 테라스 화장실.|1F women’s, 2F men’s and women’s, and garden-terrace restrooms.'},
  s:{s:'yes',note:'無料。1階総合案内。|무료. 1층 종합안내.|Free at 1F information.'},
  f:{s:'yes',u:'https://museum.city.fukuoka.jp/about/information.html',note:'2階喫茶・談話室で持ち込み飲食ができます。1階はふた付き飲料のみ。|2층 담화실에서 가져온 음식을 먹을 수 있어요. 1층은 뚜껑 있는 음료만.|Bring your own food to the 2F lounge. Lidded drinks only on 1F.'},
  r:{s:'yes',u:'https://museum.city.fukuoka.jp/about/information.html',note:'2階喫茶・談話室、屋外休憩所、ガーデンテラス。|2층 담화실, 야외 휴게 공간, 가든 테라스.|2F lounge, outdoor rest area and garden terrace.'}},
 science:{n:{s:'yes',u:sci,note:'4階と6階。|4층과 6층.|4F and 6F.'},d:{s:'yes',u:sci,note:'各階の多目的トイレ。|각 층 다목적 화장실.|Accessible restroom on each floor.'},
  s:{s:'yes',u:sci,note:'無料。3階総合案内。|무료. 3층 종합안내.|Free at 3F information.'},
  f:{s:'cond',u:sci,note:'4階交流室と6階ホワイエのみ。団体利用・イベント時は不可。|4층 교류실과 6층 로비만. 단체 이용·행사 때는 불가.|4F lounge and 6F foyer only, not during school groups or events.'},
  r:{s:'cond',u:sci,note:'平日は学校の団体利用で使えない日があります。|평일에는 학교 단체 이용으로 쓸 수 없는 날이 있어요.|Some weekdays the space is reserved for school groups.'}},
 marine:{n:{s:'yes',note:'館内1か所。ミルク用のお湯があります。|관내 1곳. 분유용 온수가 있어요.|One room, with hot water for formula.'},
  s:{s:'cond',note:'無料・台数限定。保証金500円（返却時に返金）。|무료·수량 한정. 보증금 500엔(반납 시 환불).|Free but limited. ¥500 deposit, refunded on return.'},
  f:{s:'cond',at:'2026-12-25',note:'通常はショーのない時間のショープール観覧席か晴天時の芝生広場。|통상은 공연 없는 시간의 쇼풀 관람석이나 맑은 날 잔디광장.|Usually the show-pool stands outside show times or the lawn in fair weather.',until:'2027-04-09',notice:'2027年1月12日〜4月9日は補修工事のため観覧席立入不可。|2027년 1월 12일~4월 9일은 쇼풀 보수공사로 관람석 출입 불가.|Stands closed for repairs 12 Jan–9 Apr 2027.'}},
 umi:{n:{s:'cond',access:'women_only',u:uminaka,note:'「赤ちゃんの駅」6か所。授乳室は女性専用です。|「아기 쉼터」 6곳. 수유실은 여성 전용이에요.|Six baby stations. Nursing rooms are for women only.'},
  d:{s:'cond',u:uminaka,note:'ベビーシートがない駅もあり、その場合は最寄りのトイレへ。|베이비시트가 없는 곳은 가까운 화장실을 이용해요.|Some stations lack a baby seat; use the nearest restroom.'},
  s:{s:'cond',ages:[0],u:uminaka,note:'各ゲートで無料・50台・先着順。生後2か月〜1歳（座るタイプは7か月〜）。|각 게이트에서 무료·50대·선착순. 생후 2개월~1세(앉는 형은 7개월~).|Free at each gate, 50 units, first come. Ages 2 months to 1 year (seated type from 7 months).'}},
 island:{d:{s:'yes',u:icPark,note:'公園マップの凡例に表示。場所の記載はありません。|공원 지도 범례에 표시. 위치 안내는 없어요.|Shown in the park map legend; location not described.'},
  r:{s:'yes',u:icPark,note:'フォリー（休憩所として利用可）。|폴리(휴게소로 이용 가능).|Follies, usable as rest shelters.'}},
 imazu:{n:{s:'cond',access:'ask_staff',ages:[0,1,2],u:imazuBaby,note:'「赤ちゃんの駅」の個室。体育館入口の管理事務所で申し込み。6歳まで・保護者同伴。|「아기 쉼터」 개별실. 체육관 입구 관리사무소에 신청. 6세까지·보호자 동반.|Private baby-station room. Apply at the office by the gym. Up to age 6, with a guardian.'},
  d:{s:'cond',ages:[0,1,2],u:imazuBaby,note:'同じ個室でおむつ替えができます。|같은 개별실에서 기저귀를 갈 수 있어요.|Nappy changing in the same room.'}},
 zoo:{s:{s:'cond',ages:[0],u:'https://zoo.city.fukuoka.lg.jp/general/',note:'2歳未満用ベビーカー330円・台数限定。|만 2세 미만용 유모차 330엔·수량 한정.|Strollers for under-2s, ¥330, limited.'}},
 aikuru:{n:{s:'yes',access:'ask_staff',ages:[0,1,2],at:'2026-12-25',note:'5階。授乳コーナーあり（利用時は職員へお声がけください）。|5층. 수유 코너 있음(이용 시 직원에게 편하게 알리고 이용).|5F nursing corner (let staff know when using it).'},d:{s:'yes',ages:[0,1,2]},
  r:{s:'yes',ages:[0,1,2],note:'乳幼児と保護者向けの遊び場・飲食スペース。持ち込み飲食の可否は記載なし。|영유아·보호자용 놀이 공간과 음식 공간. 지참 음식 가능 여부는 안내 없음.|Play and eating space for under-7s with a guardian. Outside food not addressed.'}},
 lalaport:{n:{s:'yes',u:lala+'baby.html',note:'モール棟1〜3階のベビー休憩室。調乳用給湯器あり。|몰동 1~3층 아기 휴게실. 조유용 온수기 있음.|Baby rooms on Mall 1F–3F, with hot water for formula.'},
  d:{s:'yes',u:lala+'diaper.html',note:'ベビー休憩室のほか、1〜4階に7か所のおむつ交換室。|아기 휴게실 외에 1~4층 기저귀 교환실 7곳.|Baby rooms plus seven changing rooms on 1F–4F.'},
  r:{s:'yes',u:lala+'lounge_hitoiki.html',note:'2階ラウンジ hitoiki（1人1時間まで）。|2층 라운지 hitoiki(1인 1시간까지).|Lounge hitoiki on 2F (one hour per person).'}},
 bayside:{n:{s:'yes',u:bay,note:'C館2階。|C관 2층.|Building C, 2F.'},d:{s:'cond',u:bay,note:'A館・C館1階の多目的トイレの一部。|A관·C관 1층 다목적 화장실 일부.|Some accessible restrooms in Buildings A and C, 1F.'}},
 faam:{n:{s:'yes',note:'8階。ソファ、おむつ替えベッド、畳、小さな流し。|8층. 소파, 기저귀 교환대, 다다미, 작은 싱크.|8F: sofa, changing bed, tatami area and small sink.'},
  d:{s:'yes',note:'館内すべての男女トイレ。|관내 모든 남녀 화장실.|Every men’s and women’s restroom.'},
  s:{s:'yes',note:'無料。7階総合案内。|무료. 7층 종합안내.|Free at 7F information.'},
  f:{s:'no',u:'https://faam.city.fukuoka.lg.jp/guidance/guide/',note:'7階カフェ以外での飲食は控えるよう案内。|7층 카페 밖에서는 음식을 삼가 달라고 안내해요.|No eating outside the 7F café.'},
  r:{s:'yes',note:'7階キッズコーナー（保護者の責任で利用）。|7층 키즈 코너(보호자 책임 하에 이용).|7F kids corner; children stay with a guardian.'}},
 momochi:{s:{s:'no',u:'https://www.marizon-kankyo.jp/faq/',note:'ベビーカーの貸し出しはありません。|유모차 대여는 없어요.|No stroller loans.'},
  r:{s:'yes',u:'https://www.marizon-kankyo.jp/park/',note:'地行浜地区に休憩所、百道浜地区の丘にあずまや。|지교하마 지구 휴게소, 모모치하마 언덕 정자.|Rest area at Jigyohama; a gazebo on the Momochihama hill.'}}
};
// Official closures beyond the weekly day in guide. off: 'MM-DD' or 'YYYY-MM-DD', ranges with ~ (yearly ranges may wrap the new year).
// nth: [weekday, weeks of month]. monthEnd: last day of the month, or the next day when it is a Sunday. note: exceptions not computed.
const holidayNext='祝日の場合は翌平日に休館。臨時開館・休館あり。|공휴일이면 다음 평일 휴관. 임시 개관·휴관이 있어요.|If a holiday, closed the next weekday instead. Ad hoc changes possible.';
const parkYearEnd={off:['12-29~01-03']};
const closures={
 art:{off:['12-28~01-04'],note:holidayNext}, museum:{off:['12-28~01-04'],note:holidayNext}, faam:{off:['12-26~01-01'],note:holidayNext},
 science:{off:['12-28~01-01'],note:'祝日の場合は翌平日に休館。春・GW・夏・冬休み期間は火曜も開館（年末年始を除く）。|공휴일이면 다음 평일 휴관. 봄·골든위크·여름·겨울방학 기간은 화요일에도 개관(연말연시 제외).|If a holiday, closed the next weekday. Open on Tuesdays during school holidays (except year-end).'},
 zoo:{off:['12-29~01-01'],note:'祝日の場合は翌日休園。|공휴일이면 다음 날 휴원.|If a holiday, closed the next day.'},
 aikuru:{off:['12-28'],monthEnd:true,note:'祝日の場合は翌日休館。月末が日曜・祝日なら翌日。年末年始の日程は公式案内で確認。|공휴일이면 다음 날 휴관. 월말이 일요일·공휴일이면 다음 날. 연말연시 일정은 공식 안내 확인.|If a holiday, closed the next day. Month-end closure moves to the next day on Sundays or holidays. Check year-end dates.'},
 marine:{off:['2027-01-18~2027-01-21'],note:'1月第3月曜日から4日間。荒天時は臨時休業あり。|1월 셋째 월요일부터 4일간. 악천후 시 임시 휴업.|Four days from the third Monday of January. May close in storms.'},
 tower:{off:['2027-06-28~2027-06-29']},
 umi:{off:['2026-12-15','2026-12-22','2026-12-29','2026-12-31','2027-01-01','2027-01-05','2027-01-12','2027-01-18~2027-01-22','2027-01-26','2027-02-02','2027-02-09','2027-02-16','2027-02-24','2027-03-02','2027-03-09','2027-03-16'],
  note:'2026年度の公式休園規則（季節ごとの火曜など）から算出。2027年4月以降は公式案内で確認。|2026년도 공식 휴원 규칙(계절별 화요일 등)으로 계산. 2027년 4월 이후는 공식 안내 확인.|Derived from the official FY2026 rule (seasonal Tuesdays and more). Check the park from April 2027.'},
 abura:{nth:[3,[1,3]],note:'第1・第3水曜日。祝日の場合は翌週の水曜日。|첫째·셋째 수요일. 공휴일이면 다음 주 수요일.|1st and 3rd Wednesdays; if a holiday, the following Wednesday.'},
 island:parkYearEnd, odo:parkYearEnd, seinan:parkYearEnd, imazu:parkYearEnd
};
// Places usable on rainy days.
const indoor=new Set(['hakata','canal','faam','aikuru','art','science','museum','tower','marine','lalaport']);
// Points per place for the weather. Outdoor stops already get +7 on dry days.
// How a place suits an age is not scored here: that is research/fit.json.
const appeal = {
 ohori:{dry:8}, tower:{dry:4,rain:-18}
};
// Design assumptions for the nap-centred day and for fact freshness. Change them here only.
const rules={
 nap:{
  ok:.8,          // share of the nap window that allows sleep: at or above this the nap is fine
  partial:.5,     // at or above this it is short; below it is hard
  winter:[12,1,2],// months with no outdoor stroller nap
  hotelMin:60,    // shortest nap worth going back to the hotel for
  roundTrip:40,   // longest trip from the previous stop to the hotel and back, minutes
  before:60,      // assumption: without a stay, leaving this close to the nap means the nap comes first
  homeBuffer:30,  // without a stay: a day this long before the nap leaves time to get back
  afternoon:[1,2,2,2] // most stops after the nap, by age group
 },
 free:{from:780,until:1020}, // minutes: with no nap, a day over by 13:00 has an empty afternoon; after a 17:00 start there is none
 breaks:{
  min:30,         // minutes for a meal, and for free play at a playground
  reach:.35,      // farthest playground from a stop, km in a straight line
  lunch:[660,810],// a meal is given its own time only between 11:00 and 13:30
  dusk:[1020,1080],// outdoor play ends by 17:00 from November to February, 18:00 otherwise
  seat:.1         // most extra distance to a bench on the way, km
 },
 // Assumptions, not facts: nobody has timed these and airlines set their own deadlines. Minutes.
 flight:{
  toStay:90,      // from landing at Fukuoka to reaching the stay
  leaveBy:180,    // back at the stay this long before take-off
  minDay:120,     // with less usable time than this it is a travel day without stops
  dayEnd:1080,    // where the usable time of a day without a return time ends, 18:00
  night:300       // a landing before 05:00 counts as after midnight and is not planned
 },
 main:12, // points for a day with a main place for the child's age (fit 2), once however many there are
 // Assumptions: how long a family will hold back for a place that opens after they would arrive. Minutes.
 opening:{
  first:60,       // leave this much later for the first stop
  next:20         // wait at the door of a later stop
 },
 evening:1260,   // assumption: on a day planned from now on, visits with a child under 7 end by 21:00
 // Days a check stays current: seen on site, or published by the venue. warn: listed for rechecking this long before the end.
 fresh:{field:90,official:180,warn:45}
};
// Minutes per visit. Design estimates shown as such until timed on site.
const stay = {hakata:40,canal:60,ohori:60,tower:50,art:70,museum:70,shika:90,noko:120,umi:120,marine:120,island:60,odo:50,
 imazu:60,seinan:60,hibaru:60,abura:120,zoo:90,science:90,aikuru:80,lalaport:90,bayside:40,kushida:30,faam:60,momochi:60};
// Open-air walks where a child can nap in a stroller (estimate).
const napOk = new Set(['ohori','momochi','island','umi','odo','seinan']);
// Transit between stops over 1.5 km, either direction. Add min, at, by:'field' once timed on site.
// Without min the app estimates 15 min access and waiting + 2.5 min per km, and marks it as an estimate.
const toNishijin=([ja,ko,en])=>`地下鉄空港線 ${ja}–西新（西新から徒歩またはバス）|지하철 공항선 ${ko}–니시진 (니시진에서 도보·버스)|Subway Kuko Line: ${en} – Nishijin (walk or bus from Nishijin)`;
const legs = [
 {a:'hakata',b:'ohori',via:'地下鉄空港線 博多–大濠公園|지하철 공항선 하카타–오호리코엔|Subway Kuko Line: Hakata – Ohorikoen'},
 {a:'canal',b:'ohori',via:'地下鉄空港線 中洲川端–大濠公園|지하철 공항선 나카스카와바타–오호리코엔|Subway Kuko Line: Nakasu-Kawabata – Ohorikoen'},
 {a:'faam',b:'ohori',via:'地下鉄空港線 中洲川端–大濠公園|지하철 공항선 나카스카와바타–오호리코엔|Subway Kuko Line: Nakasu-Kawabata – Ohorikoen'},
 {a:'hakata',b:'science',via:'地下鉄七隈線 博多–六本松|지하철 나나쿠마선 하카타–롯폰마쓰|Subway Nanakuma Line: Hakata – Ropponmatsu'},
 {a:'canal',b:'science',via:'地下鉄七隈線 櫛田神社前–六本松|지하철 나나쿠마선 구시다진자마에–롯폰마쓰|Subway Nanakuma Line: Kushida-jinja-mae – Ropponmatsu'},
 // Fukuoka Tower, the City Museum and Momochi are a walk or bus ride from Nishijin Station.
 ...['museum','tower','momochi'].flatMap(b=>[
  {a:'hakata',b,via:toNishijin(['博多','하카타','Hakata'])},
  {a:'canal',b,via:toNishijin(['中洲川端','나카스카와바타','Nakasu-Kawabata'])},
  {a:'ohori',b,via:toNishijin(['大濠公園','오호리코엔','Ohorikoen'])},
  {a:'art',b,via:toNishijin(['大濠公園','오호리코엔','Ohorikoen'])}]),
 {a:'hakata',b:'lalaport',via:'西鉄バス（博多駅発）|니시테쓰 버스(하카타역 출발)|Nishitetsu bus from Hakata Station'}
];
// Family stays surveyed on site; selectable as start and end. Example:
// {id:'hotelA',names:['ホテル名','호텔명','Hotel name'],point:[33.59,130.42],urls:['https://…'],facilities:{},info:'…|…|…'}
const lodgings = [];
const photoNote = {faam:'写真は博多リバレインの外観です。|사진은 하카타 리버레인 외관입니다.|Photo shows the Hakata Riverain complex.'};
const db = Object.fromEntries(locations.map(([id,ko,point,urls])=>{
 const [ja,en,pic,closed=0,info='']=guide[id];
 const f=facilities[id]||{};
 for(const k in f)if(!f[k].by)f[k].at??=checkedOn;
 const tags=Object.keys(f).filter(k=>f[k].s==='yes'||f[k].s==='cond').join('');
 if(id==='hakata') ko='JR 하카타시티';
 if(id==='science') urls.push(sci);
 if(id==='umi') urls.push(uminaka);
 if(id==='lalaport') urls.push(lala);
 if(id==='bayside') urls.push(bay);
 if(id==='island'||id==='imazu') urls.push(id==='island'?icPark:imazuBaby);
 if(id==='zoo') urls.push('https://zoo.city.fukuoka.lg.jp/general/');
 if(id==='momochi') urls.push('https://www.marizon-kankyo.jp/faq/');
 if(id==='canal') urls=urls.slice(0,1);
 if(id==='ohori') urls=['https://www.ohorikouen.jp/'];
 if(id==='art') urls.push('https://www.fukuoka-art-museum.jp/guide/');
 if(id==='museum') urls.push('https://museum.city.fukuoka.jp/about/cafe.html');
 return [id,{id,names:[ja,ko,en],point,urls,pic,tags,facilities:f,closed,closures:closures[id]||{},info}];
}));

const photos={"hakata":"1136","tower":"0416","art":"1350","momochi":"1040","kushida":"1333","umi":"1237","noko":"1230","bayside":"0781","shika":"1056","zoo":"1331","odo":"0203","island":"0909","abura":"0678","faam":"0436"};
const commons={
 canal:['Canal_City_Hakata_from_Nadanokawahashi_Bridge.jpg','そらみみ','4.0'],
 ohori:['Ōhori_park_landscape.jpg','Tauceticentrum','4.0'],
 museum:['Fukuoka_city_museum_01.JPG','Miya.m','4.0'],
 marine:['Marine_World_Uminonakamichi.jpg','STA3816','3.0'],
 science:['Fukuoka_City_Science_Museum_20180801.jpg','そらみみ','4.0']
};
// OSRM routed-foot, 2026-12-24. © OpenStreetMap contributors (ODbL).
// Directed route lengths in metres. Exclude locations snapped over 120 m away.
const walkingIds=["hakata","canal","ohori","tower","art","museum","umi","marine","island","imazu","seinan","hibaru","abura","zoo","science","aikuru","lalaport","bayside","kushida","faam","momochi"];
const walkingMetres=[
 [0,1108,4531,7903,4637,7471,17532,15939,10473,20021,8885,8084,12964,4037,4811,2569,3993,3200,1318,1835,7866],
 [1108,0,3547,6919,3652,6486,16548,14955,10673,19036,8065,7991,12321,3151,3826,1584,4551,2475,437,969,6882],
 [4531,3547,0,3378,760,2850,13007,11414,12198,15826,5973,7618,11162,3123,1694,2314,7522,3603,3477,2952,3340],
 [7903,6919,3378,0,3894,667,10433,8840,15163,13860,5465,9578,12552,5585,3976,5574,10736,6568,6850,6324,759],
 [4637,3652,760,3894,0,3337,13560,11967,12708,15887,5072,7008,10551,2408,1089,2136,7298,4112,3628,3211,3894],
 [7471,6486,2850,667,3338,0,10642,9049,14729,13882,4940,8975,11949,4982,3373,4971,10132,6133,6462,5796,968],
 [17532,16548,13007,10433,13560,10642,0,1593,8620,23707,15433,19426,22526,15432,13824,15277,20438,16115,16479,15953,9732],
 [15939,14955,11414,8840,11967,9049,1593,0,7874,22114,13840,17832,20933,13839,12231,13684,18845,14522,14886,14360,8138],
 [10473,10673,12198,15163,12708,14729,8620,7874,0,27930,17579,18138,22802,13339,13340,11300,14178,8846,10293,10120,15044],
 [20021,19036,15826,13860,15888,13882,23707,22114,27930,0,14816,19584,21119,17254,15957,17521,22921,19334,19012,18772,14033],
 [8885,8065,5973,5465,5072,4940,15433,13840,17579,14816,0,5090,7326,5037,4327,6549,9068,8984,8040,7996,5759],
 [8084,7991,7618,9578,7008,8975,19426,17832,18138,19584,5090,0,4453,4786,6007,6913,7394,9530,8357,8240,9759],
 [12964,12321,11162,12552,10551,11949,22526,20933,22802,21119,7326,4453,0,9116,9550,11772,11400,14207,13264,13219,12852],
 [4037,3151,3123,5585,2408,4982,15432,13839,13339,17254,5037,4786,9116,0,1622,2127,5965,4744,3618,3564,5766],
 [4811,3826,1694,3976,1089,3373,13824,12231,13340,15957,4327,6007,9550,1622,0,2311,7171,4745,3802,3757,4157],
 [2569,1584,2314,5574,2136,4971,15277,13684,11300,17521,6549,6913,11772,2127,2311,0,5437,2705,1560,1506,5610],
 [3993,4551,7522,10736,7298,10132,20438,18845,14178,22921,9068,7394,11400,5965,7171,5437,0,7172,4788,5246,10772],
 [3200,2475,3603,6568,4112,6133,16115,14522,8846,19334,8984,9530,14207,4744,4745,2705,7172,0,2179,1788,6448],
 [1318,437,3477,6850,3628,6462,16479,14886,10293,19012,8040,8357,13264,3618,3802,1560,4788,2179,0,726,6812],
 [1835,969,2952,6324,3211,5796,15953,14360,10120,18772,7996,8240,13219,3564,3757,1506,5246,1788,726,0,6286],
 [7866,6882,3340,759,3894,968,9732,8138,15044,14033,5759,9759,12852,5766,4157,5610,10772,6448,6812,6286,0]
];
