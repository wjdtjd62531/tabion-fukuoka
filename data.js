const locations = [["hakata", "하카타역", [33.5898, 130.4206 ],
 ["https://www.jrhakatacity.com/information/service/"] ],
 ["canal", "캐널시티 하카타", [33.58967, 130.41114 ],
 ["https://canalcity.co.jp/service/index", "https://canalcity.co.jp/shop/detail/12530102?tenant_cd=12530102"] ],
 ["ohori", "오호리공원", [33.59, 130.38 ],
 ["https://www.crossroadfukuoka.jp/spot/12492"] ],
 ["tower", "후쿠오카 타워", [33.5933, 130.35151 ],
 ["https://www.fukuokatower.co.jp/faq/"] ],
 ["art", "후쿠오카시 미술관", [33.58404, 130.37975 ],
 ["https://www.fukuoka-art-museum.jp/guide/kids/", "https://www.fukuoka-art-museum.jp/guide/barrierfree/"] ],
 ["museum", "후쿠오카시 박물관", [33.58977, 130.35308 ],
 ["https://museum.city.fukuoka.jp/about/universal.html", "https://museum.city.fukuoka.jp/about/information.html"] ],
 ["shika", "시카노시마", [33.6635, 130.3039 ],
 ["https://www.crossroadfukuoka.jp/spot/12478"] ],
 ["noko", "노코노시마 아일랜드 파크", [33.63167, 130.30167 ],
 ["https://www.crossroadfukuoka.jp/spot/12340"] ],
 ["umi", "우미노나카미치 해변공원", [33.6653, 130.3554 ],
 ["https://www.crossroadfukuoka.jp/spot/12408"] ],
 ["marine", "마린월드 우미노나카미치", [33.6607, 130.3633 ],
 ["https://marine-world.jp/facility-info/maps/"] ],
 ["island", "아일랜드시티 중앙공원", [33.66464, 130.42105 ],
 ["https://ic-centralpark.jp/"] ],
 ["odo", "오도공원", [33.5905, 130.3087 ],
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
 ["science", "후쿠오카시 과학관", [33.5777, 130.3782 ],
 ["https://kodomo.city.fukuoka.lg.jp/outing/9122/"] ],
 ["aikuru", "아이쿠루 어린이회관", [33.5858, 130.3991 ],
 ["https://kodomo.city.fukuoka.lg.jp/outing/9621/"] ],
 ["lalaport", "라라포트 후쿠오카", [33.5657, 130.443 ],
 ["https://mitsui-shopping-park.com/en/lalaport/mamawith/fukuoka/approach/01.html"] ],
 ["bayside", "베이사이드 플레이스 하카타", [33.605, 130.3994 ],
 ["https://www.crossroadfukuoka.jp/spot/10802"] ],
 ["kushida", "구시다 신사", [33.5931, 130.4102 ],
 ["https://www.crossroadfukuoka.jp/spot/12510"] ],
 ["faam", "후쿠오카 아시아미술관", [33.5952, 130.406 ],
 ["https://faam.city.fukuoka.lg.jp/guidance/accessibility/","https://faam.city.fukuoka.lg.jp/guidance/guide/"] ],
 ["momochi", "모모치 해변공원", [33.5967, 130.3519 ],
 ["https://www.crossroadfukuoka.jp/spot/12437"]]];
// Japanese, English, illustration index, typical closing weekday, notes (ja|ko|en).
const guide = {
 hakata:['JR博多シティ','JR Hakata City',0,0,'博多駅直結。アミュプラザ9階に授乳室。ベビーカーの貸し出しもあります。|하카타역과 연결돼요. 아뮤플라자 9층에 수유실이 있고 유모차도 빌릴 수 있어요.|At Hakata Station. Find a nursing room on Amu Plaza 9F. Stroller loans are available.'],
 canal:['キャナルシティ博多','Canal City Hakata',1,0,'ノースビル地下1階に個室授乳室と調乳機。ベビーカーはセンターウォーク1階で。|노스빌딩 지하 1층에 개별 수유실과 조유기가 있어요. 유모차는 센터워크 1층에서 대여해요.|Private nursing room and formula water in North Building B1. Ask at Center Walk 1F for a stroller.'],
 ohori:['大濠公園','Ohori Park',2,0,'池のほとりをひと休みしながら散歩。お子さんの様子に合わせて折り返しましょう。|호숫가를 따라 걷다가 아이의 컨디션에 맞춰 돌아오세요.|Take a lakeside stroll and turn back whenever your child needs a break.'],
 tower:['福岡タワー','Fukuoka Tower',3,0,'海を見渡せる展望室へはベビーカーで入場可。授乳室は1階の女性用トイレ内です。|유모차로 바다 전망대에 들어갈 수 있어요. 수유실은 1층 여성 화장실 안에 있어요.|Take a stroller to the observation deck. The nursing room is inside the women’s restroom on 1F.'],
 art:['福岡市美術館','Fukuoka Art Museum',4,1,'キッズスペースに男性保護者も入れる授乳室があります。遊ぶときは保護者同伴で。|키즈 공간에 남성 보호자도 들어갈 수 있는 수유실이 있어요. 놀이 시 보호자가 함께해 주세요.|The kids’ area has a nursing room open to fathers too. Stay with children as they play.'],
 museum:['福岡市博物館','Fukuoka City Museum',5,1,'授乳室は1階案内へ。喫茶・談話室は持ち込み飲食可。レストランの営業は終了しています。|수유실은 1층 안내소에 문의하세요. 담화실에서 가져온 음식을 먹을 수 있어요. 식당 영업은 종료됐어요.|Ask at 1F reception for nursing. Bring your own food to the lounge. Restaurant service has ended.'],
 science:['福岡市科学館','Fukuoka City Science Museum',6,2,'科学に触れる体験展示へ。授乳室、おむつ台、飲食スペースがあります。|과학 체험 전시와 수유실, 기저귀 교환대, 식사 공간이 있어요.|Hands-on exhibits, nursing room, changing table and a dining space.'],
 marine:['マリンワールド海の中道','Marine World Uminonakamichi',7,0,'授乳室にミルク用のお湯あり。持参した食事はショー時間外の観覧席か晴天時の芝生広場で。|수유실에 분유용 온수가 있어요. 지참 음식은 공연 외 시간의 관람석이나 맑은 날 잔디광장에서 드세요.|Hot water for formula. Eat packed food in the stands outside show times or on the lawn in fair weather.'],
 umi:['海の中道海浜公園','Uminonakamichi Seaside Park',8],
 shika:['志賀島','Shikanoshima Island'],noko:['のこのしまアイランドパーク','Nokonoshima Island Park'],
 island:['アイランドシティ中央公園','Island City Central Park'],odo:['小戸公園','Odo Park'],imazu:['今津運動公園','Imazu Sports Park'],
 seinan:['西南杜の湖畔公園','Seinan Mori Lakeside Park'],hibaru:['桧原運動公園','Hibaru Sports Park'],abura:['ABURAYAMA FUKUOKA','Aburayama Fukuoka'],zoo:['福岡市動植物園','Fukuoka Zoo & Botanical Garden'],
 aikuru:['福岡市立中央児童会館 あいくる','Aikuru Children’s Center',null,1,'親子で遊べる施設。授乳コーナーは職員にお声がけください。月末も休館に注意。|보호자와 아이가 함께 노는 공간이에요. 수유 공간은 직원에게 문의하세요. 월말 휴관도 확인하세요.|Play together here. Ask staff for nursing access. Check month-end closures too.'],
 lalaport:['ららぽーと福岡','LaLaport Fukuoka',null,0,'1〜3階の各階に授乳室とおむつ交換台のあるベビー休憩室があります。|1~3층 각 층 아기 휴게실에 수유실과 기저귀 교환대가 있어요.|Baby rooms on floors 1–3 include nursing and changing facilities.'],
 bayside:['ベイサイドプレイス博多','Bayside Place Hakata'],kushida:['櫛田神社','Kushida Shrine'],
 faam:['福岡アジア美術館','Fukuoka Asian Art Museum',null,3,'8階の授乳室にはおむつ替えベッドと畳スペースがあります。|8층 수유실에 기저귀 교환대와 다다미 공간이 있어요.|The nursing room on 8F has a changing bed and a tatami area.'],
 momochi:['シーサイドももち海浜公園','Seaside Momochi Beach Park']
};
// Family facilities. n nursing, s stroller loan, f packed food, r rest space, d changing table.
// s: yes | cond (check terms) | no (checked, not available) | unknown. A missing key means unknown.
// by: field (on-site check) | report (visitor report); omitted means the place's official source in locations.
// at: check date YYYY-MM-DD, only when known. ages: eligible age groups (0 0–1, 1 2–3, 2 4–6, 3 7+).
// note (ja|ko|en) is shown in the place detail.
const facilities = {
 hakata:{n:{s:'yes'},s:{s:'cond'}},
 canal:{n:{s:'yes'},s:{s:'cond',ages:[0,1],note:'貸出対象は生後1か月〜満3歳、20kg以下。身分証明証または預り金が必要です。|생후 1개월~만 3세, 20kg 이하 대여 가능. 신분증 또는 보증금이 필요해요.|Loans for ages 1 month to 3 years, up to 20 kg. Bring ID or a deposit.'},d:{s:'yes'}},
 tower:{n:{s:'cond'},s:{s:'cond'}},
 art:{n:{s:'yes'},s:{s:'cond'},r:{s:'yes'}},
 museum:{n:{s:'yes'},r:{s:'yes'},f:{s:'yes'}},
 science:{n:{s:'yes'},d:{s:'yes'},r:{s:'yes'}},
 marine:{n:{s:'yes'},s:{s:'cond',note:'ベビーカーは台数限定、保証金500円。|유모차 수량 한정, 보증금 500엔.|Limited strollers. Refundable ¥500 deposit.'},f:{s:'cond'}},
 aikuru:{n:{s:'yes'},d:{s:'yes'},r:{s:'yes'}},
 lalaport:{n:{s:'yes'},d:{s:'yes'}},
 faam:{n:{s:'yes'},d:{s:'yes'}}
};
// Places usable on rainy days.
const indoor=new Set(['hakata','canal','faam','aikuru','art','science','museum','tower','marine','lalaport']);
// Recommendation adjustments per place: [conditions, points]. All space-separated conditions must hold:
// dry | rain, first (first stop), age0–age3, or a selected facility key. Outdoor stops already get +7 on dry days.
const appeal = {
 ohori:[['dry',8]], tower:[['dry',4],['rain',-18]], hakata:[['first',12]],
 science:[['age2',4],['age3',12]], aikuru:[['age0',7],['age1',7],['age2',-6],['age3',-6]],
 art:[['age0',4],['age1',4],['age2',4]], marine:[['rain f',-8]], canal:[['d',4]]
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
 const tags=Object.keys(f).filter(k=>f[k].s==='yes'||f[k].s==='cond').join('');
 if(id==='hakata') ko='JR 하카타시티';
 if(id==='canal') urls=urls.slice(0,1);
 if(id==='ohori') urls=['https://www.ohorikouen.jp/'];
 if(id==='art') urls.push('https://www.fukuoka-art-museum.jp/guide/');
 if(id==='museum') urls.push('https://museum.city.fukuoka.jp/about/cafe.html');
 return [id,{id,names:[ja,ko,en],point,urls,pic,tags,facilities:f,closed,info}];
}));

const photos={"hakata":"1136","tower":"0416","art":"1350","momochi":"1040","kushida":"1333","umi":"1237","noko":"1230","bayside":"0781","shika":"1056","zoo":"1331","odo":"0203","island":"0909","abura":"0678","faam":"0436"};
const commons={
 canal:['Canal_City_Hakata_from_Nadanokawahashi_Bridge.jpg','そらみみ','4.0'],
 ohori:['Ōhori_park_landscape.jpg','Tauceticentrum','4.0'],
 museum:['Fukuoka_city_museum_01.JPG','Miya.m','4.0'],
 marine:['Marine_World_Uminonakamichi.jpg','STA3816','3.0'],
 science:['Fukuoka_City_Science_Museum_20180801.jpg','そらみみ','4.0']
};
// OSRM routed-foot, 2026-12-12. © OpenStreetMap contributors (ODbL).
// Directed route lengths in metres. Exclude locations snapped over 120 m away.
const walkingIds=["hakata","canal","ohori","tower","art","museum","umi","marine","island","imazu","seinan","hibaru","abura","zoo","science","aikuru","lalaport","bayside","kushida","faam","momochi"];
const walkingMetres=[
 [0,1108,4357,7902,4637,7468,17532,16606,10473,20021,8884,8084,12964,4037,4695,2539,3746,3200,1318,1917,7866],
 [1108,0,3373,6918,3652,6483,16548,15622,10673,19036,8065,7991,12321,3151,3711,1554,4652,2475,437,1051,6882],
 [4357,3373,0,3525,960,2996,13157,12231,11951,16000,5862,7731,11275,3179,1698,2297,7540,3356,3304,2860,3490],
 [7902,6918,3525,0,3894,663,10434,9508,15162,13859,5464,9577,12551,5584,3920,5723,10926,6567,6849,6405,760],
 [4637,3652,960,3894,0,3335,13560,12634,12708,15888,5072,7008,10551,2408,974,2286,7489,4112,3628,3293,3894],
 [7468,6483,2996,663,3335,0,10639,9713,14725,13878,4937,8972,11946,4979,3314,5118,10321,6130,6459,5875,965],
 [17532,16548,13157,10434,13560,10639,0,1646,8620,23707,15433,19426,22526,15432,13768,15427,20630,16115,16479,16035,9732],
 [16606,15622,12231,9508,12634,9712,1646,0,8354,22781,14507,18499,21600,14506,12842,14500,19703,15188,15553,15109,8805],
 [10473,10673,11951,15162,12708,14725,8620,8354,0,27930,17579,18138,22802,13339,13225,11373,13893,8846,10293,10048,15044],
 [20021,19036,16000,13859,15888,13878,23707,22781,27930,0,14816,19584,21119,17254,15984,17671,23087,19334,19012,18854,14033],
 [8884,8065,5862,5464,5072,4937,15433,14507,17579,14816,0,5091,7326,5036,4354,6699,9301,8984,8040,8078,5759],
 [8028,7991,7731,9577,7008,8972,19426,18499,18138,19584,5091,0,4453,4786,6034,6859,7628,9530,8357,8323,9759],
 [12964,12321,11275,12551,10551,11946,22527,21600,22802,21119,7326,4453,0,9116,9577,11922,11574,14207,13264,13301,12852],
 [4037,3151,3179,5584,2408,4979,15432,14506,13339,17254,5036,4786,9116,0,1688,2073,6130,4744,3618,3646,5766],
 [4695,3711,1698,3920,974,3314,13768,12842,13225,15984,4354,6034,9577,1688,0,2345,7292,4630,3687,3724,4102],
 [2539,1554,2297,5723,2286,5118,15427,14500,11373,17671,6699,6859,11922,2073,2345,0,5454,2843,1530,1557,5760],
 [3746,4652,7540,10926,7489,10321,20630,19703,13893,23087,9301,7628,11574,6130,7292,5454,0,6924,4909,5461,10963],
 [3200,2475,3356,6567,4112,6130,16115,15188,8846,19334,8984,9530,14207,4744,4630,2843,6924,0,2179,1784,6448],
 [1318,437,3304,6849,3628,6459,16479,15553,10293,19012,8040,8357,13264,3618,3687,1530,4909,2179,0,808,6812],
 [1917,1051,2860,6405,3293,5875,16035,15109,10048,18854,8078,8323,13301,3646,3724,1557,5461,1784,808,0,6369],
 [7866,6882,3490,760,3894,965,9732,8805,15044,14033,5759,9759,12852,5766,4102,5760,10963,6448,6812,6369,0]
];
