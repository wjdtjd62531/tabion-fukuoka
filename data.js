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
// Japanese, English, illustration index, confirmed facilities, typical closing weekday, notes (ja|ko|en).
const guide = {
 hakata:['JR博多シティ','JR Hakata City',0,'ns',0,'博多駅直結。アミュプラザ9階に授乳室。ベビーカーの貸し出しもあります。|하카타역과 연결돼요. 아뮤플라자 9층에 수유실이 있고 유모차도 빌릴 수 있어요.|At Hakata Station. Find a nursing room on Amu Plaza 9F. Stroller loans are available.'],
 canal:['キャナルシティ博多','Canal City Hakata',1,'nsd',0,'ノースビル地下1階に個室授乳室と調乳機。ベビーカーはセンターウォーク1階で。|노스빌딩 지하 1층에 개별 수유실과 조유기가 있어요. 유모차는 센터워크 1층에서 대여해요.|Private nursing room and formula water in North Building B1. Ask at Center Walk 1F for a stroller.'],
 ohori:['大濠公園','Ohori Park',2,'',0,'池のほとりをひと休みしながら散歩。お子さんの様子に合わせて折り返しましょう。|호숫가를 따라 걷다가 아이의 컨디션에 맞춰 돌아오세요.|Take a lakeside stroll and turn back whenever your child needs a break.'],
 tower:['福岡タワー','Fukuoka Tower',3,'ns',0,'海を見渡せる展望室へはベビーカーで入場可。授乳室は1階の女性用トイレ内です。|유모차로 바다 전망대에 들어갈 수 있어요. 수유실은 1층 여성 화장실 안에 있어요.|Take a stroller to the observation deck. The nursing room is inside the women’s restroom on 1F.'],
 art:['福岡市美術館','Fukuoka Art Museum',4,'nsr',1,'キッズスペースに男性保護者も入れる授乳室があります。遊ぶときは保護者同伴で。|키즈 공간에 남성 보호자도 들어갈 수 있는 수유실이 있어요. 놀이 시 보호자가 함께해 주세요.|The kids’ area has a nursing room open to fathers too. Stay with children as they play.'],
 museum:['福岡市博物館','Fukuoka City Museum',5,'nrf',1,'授乳室は1階案内へ。喫茶・談話室は持ち込み飲食可。レストランの営業は終了しています。|수유실은 1층 안내소에 문의하세요. 담화실에서 가져온 음식을 먹을 수 있어요. 식당 영업은 종료됐어요.|Ask at 1F reception for nursing. Bring your own food to the lounge. Restaurant service has ended.'],
 science:['福岡市科学館','Fukuoka City Science Museum',6,'ndr',2,'科学に触れる体験展示へ。授乳室、おむつ台、飲食スペースがあります。|과학 체험 전시와 수유실, 기저귀 교환대, 식사 공간이 있어요.|Hands-on exhibits, nursing room, changing table and a dining space.'],
 marine:['マリンワールド海の中道','Marine World Uminonakamichi',7,'nsf',0,'授乳室にミルク用のお湯あり。持参した食事はショー時間外の観覧席か晴天時の芝生広場で。|수유실에 분유용 온수가 있어요. 지참 음식은 공연 외 시간의 관람석이나 맑은 날 잔디광장에서 드세요.|Hot water for formula. Eat packed food in the stands outside show times or on the lawn in fair weather.'],
 umi:['海の中道海浜公園','Uminonakamichi Seaside Park',8],
 shika:['志賀島','Shikanoshima Island'],noko:['のこのしまアイランドパーク','Nokonoshima Island Park'],
 island:['アイランドシティ中央公園','Island City Central Park'],odo:['小戸公園','Odo Park'],imazu:['今津運動公園','Imazu Sports Park'],
 seinan:['西南杜の湖畔公園','Seinan Mori Lakeside Park'],hibaru:['桧原運動公園','Hibaru Sports Park'],abura:['ABURAYAMA FUKUOKA','Aburayama Fukuoka'],zoo:['福岡市動植物園','Fukuoka Zoo & Botanical Garden'],
 aikuru:['福岡市立中央児童会館 あいくる','Aikuru Children’s Center',null,'ndr',1,'親子で遊べる施設。授乳コーナーは職員にお声がけください。月末も休館に注意。|보호자와 아이가 함께 노는 공간이에요. 수유 공간은 직원에게 문의하세요. 월말 휴관도 확인하세요.|Play together here. Ask staff for nursing access. Check month-end closures too.'],
 lalaport:['ららぽーと福岡','LaLaport Fukuoka',null,'nd',0,'1〜3階の各階に授乳室とおむつ交換台のあるベビー休憩室があります。|1~3층 각 층 아기 휴게실에 수유실과 기저귀 교환대가 있어요.|Baby rooms on floors 1–3 include nursing and changing facilities.'],
 bayside:['ベイサイドプレイス博多','Bayside Place Hakata'],kushida:['櫛田神社','Kushida Shrine'],
 faam:['福岡アジア美術館','Fukuoka Asian Art Museum',null,'nd',3,'8階の授乳室にはおむつ替えベッドと畳スペースがあります。|8층 수유실에 기저귀 교환대와 다다미 공간이 있어요.|The nursing room on 8F has a changing bed and a tatami area.'],
 momochi:['シーサイドももち海浜公園','Seaside Momochi Beach Park']
};
const db = Object.fromEntries(locations.map(([id,ko,point,urls])=>{
 const [ja,en,pic,tags='',closed=0,info='']=guide[id];
 if(id==='hakata') ko='JR 하카타시티';
 if(id==='canal') urls=urls.slice(0,1);
 if(id==='ohori') urls=['https://www.ohorikouen.jp/'];
 if(id==='art') urls.push('https://www.fukuoka-art-museum.jp/guide/');
 if(id==='museum') urls.push('https://museum.city.fukuoka.jp/about/cafe.html');
 return [id,{id,names:[ja,ko,en],point,urls,pic,tags,closed,info}];
}));

const photos={"hakata":"1136","tower":"0416","art":"1350","momochi":"1040","kushida":"1333","umi":"1237","noko":"1230","bayside":"0781","shika":"1056","zoo":"1331","odo":"0203","island":"0909","abura":"0678","faam":"0436"};
const commons={
 canal:['Canal_City_Hakata_from_Nadanokawahashi_Bridge.jpg','そらみみ','4.0'],
 ohori:['Ōhori_park_landscape.jpg','Tauceticentrum','4.0'],
 museum:['Fukuoka_city_museum_01.JPG','Miya.m','4.0'],
 marine:['Marine_World_Uminonakamichi.jpg','STA3816','3.0'],
 science:['Fukuoka_City_Science_Museum_20180801.jpg','そらみみ','4.0']
};
