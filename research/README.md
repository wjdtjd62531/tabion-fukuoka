# 공동조사 인계 및 데이터 관리

## 조사팀

1. FORMS.md를 복제해 호텔별로 작성합니다. 인터뷰의 역할, 인원, 원문, 번역, 사진은 비공개 공간에서 관리합니다. 공개 GitHub와 Pages는 저장소의 JSON도 노출합니다. 원본을 프로젝트 디렉터리에 넣지 마세요. private/와 *.private.* 무시 규칙만으로는 이미 추적한 파일을 보호할 수 없습니다.
2. 조사 날짜, 장소, 적용 조건, 공개 가능한 사실과 자료 번호만 추려 전달합니다. 호텔 정보를 공개할 수 없다면 공개층에 추가하지 않습니다. 사진 번호는 증빙 대조용이며 사진 자체는 게시하지 않습니다.
3. 다음 문장과 함께 허락받은 요약을 붙여 넣습니다.

> TABION의 research/README.md를 기준으로 아래 자료를 변환해 주세요. 기존 ID를 먼저 찾아 중복을 막고 원문·개인정보·비공개 자료는 제외하세요. 관찰, 직원 진술, 의견을 구분하고 사실만 세 언어로 옮기세요. 조건과 조사일이 불명확하면 별도 보류하세요. 상충하는 기록을 보존하고 승인된 행만 field.json에 추가한 뒤 빌드·테스트·전후 비교·변경 내역과 미확인 항목을 제공하세요. 운영 병합은 하지 마세요.

## 관리팀

루트에서 Node.js 20 이상을 권장합니다. 서버나 API 키가 필요 없습니다. data.js가 기존 원본입니다. public.json은 출처가 있는 장소와 항목, food.json은 건물에 속한 식당입니다. field.json은 공개 승인된 현장 사실 배열로 최초 값은 빈 배열입니다. 삭제해도 빌드는 공개 자료만 사용합니다. 앱은 빌드 결과 evidence.js만 추가로 로드합니다. 빌드 전에는 직전 배포본이 유지됩니다.

- ID는 영문 소문자로 시작하고 소문자·숫자·하이픈·밑줄 총 2~36자입니다. 한일 명칭과 주소, 동일 건물 여부를 먼저 대조합니다. 기존 ID는 유지합니다. 동명·별칭 중복은 수동 검토합니다.
- 한 행에 id, key, kind, source, at을 넣습니다. at은 검토일 YYYY-MM-DD입니다. 공개 행 kind는 official, public, estimate 중 하나이며 source는 HTTPS URL입니다. 추정치는 이용 가능 판정 근거로 쓸 수 없습니다.
- 현장 행은 kind가 observation 또는 interview이며 survey는 실제 조사일, source는 대문자·숫자·하이픈 3~32자의 자료 코드, approved는 불리언 true입니다. 날짜는 일본 기준 미래를 허용하지 않습니다. 의견·원문은 넣지 않습니다. 승인 여부는 사람이 검토해야 합니다.
- 새 장소는 속성보다 앞에 key=place 행을 둡니다. type은 hotel, spot, park, transport, medical, restaurant 중 하나입니다. names는 일본어·한국어·영어 순의 문자열 배열입니다. address는 일본어 주소, point는 위도·경도 숫자 배열, geo는 위치 근거 HTTPS URL입니다. 지원 지도 범위는 북위 33.428~33.738, 동경 130.120~130.576입니다. 신규 호텔은 숙소 선택에, 관광지·공원은 인접 후보군에 반영됩니다.
- 속성은 s에 yes 가능, no 불가, cond 조건부, unknown 미확인, na 해당 없음 중 하나를 기입합니다. note는 일본어|한국어|영어 순서로 조건·층·비용·예외를 빠짐없이 씁니다. HTML, 큰따옴표, 앰퍼샌드, 줄바꿈은 피합니다. 480자 이내입니다. 선택적인 photo는 PH-로 시작하는 증빙 코드입니다.
- n 수유실, d 교환대, s 유모차 대여, f 음식 반입, r 휴식, stroller 유모차 통행, lift 승강기, steps 단차, stairs 계단, toilet 공용 화장실, heat 가열, water 온수, meal 식사, chair 아동 의자, crib 침대, rail 가드, bath 아기 욕조, family 가족 객실, amenities 용품, booking 예약, fees 요금, crowd 혼잡, age 연령, indoor 실내, rain 우천, guide 안내, care 진료입니다. 수유 가능만 확인되면 n은 cond로 둡니다. 임의 속성은 x_ 뒤에 소문자·숫자·밑줄 1~32자와 3개 언어의 title을 넣습니다. 확장 항목은 상세에 표시하며 의미를 추측해 점수화하지 않습니다.
- hours의 yes는 value에 HH:MM-HH:MM 한 구간을 넣습니다. closed의 yes는 특정 날짜 YYYY-MM-DD 또는 weekly:0,3 같은 요일 규칙을 쓸 수 있습니다. 일요일이 0입니다. 설명만 있으면 자동 제외하지 않습니다. age가 cond인 경우 value로 preschool을 주면 7세 이상 자녀가 포함된 가족의 자동 추천에서 제외합니다.
- route의 yes는 출발지 id, 목적지 to, 실측 정수 분 value 1~240을 씁니다. 직접 관찰만 적용합니다. 반대 방향은 별도 행입니다. note에 이동수단·대기·유모차·측정 조건을 적습니다. 한 방향에 한 값만 자동 반영하므로 상이한 조건은 검토합니다. 교통수단 표시는 기존 거리 규칙에 따른 안내입니다.
- 입점 매장은 food.json에 id, parent, names, floor, source, note, at을 넣습니다. parent는 등록 장소 ID입니다. 일반 식당과 중복시키지 않습니다. 공개 자료의 실제 사례는 public.json과 food.json, 합성 입력은 tests/evidence.mjs를 참고합니다.

## 검증·충돌·복원

```sh
node research/build.mjs
node tests/evidence.mjs
node research/report.mjs > research/COVERAGE.md
python tests/browser.py
python tests/update.py
git diff --check
```

잘못된 행은 빌드 결과에서 제외하고 파일과 행 번호를 출력합니다. JSON 파싱에 실패한 현장 파일은 전체를 격리합니다. 종료 코드가 0이 아니면 배포하지 않습니다. 원자료를 비공개 보관하고 잘못된 입력을 제거한 뒤 다시 실행합니다. 자동화 검사는 허위 진술이나 공개 권한을 판정하지 못합니다.

같은 항목의 상태·값·조건 문구가 다르면 보수적으로 충돌 처리합니다. 두 근거를 상세에 남기고 필수 추천에서 제외합니다. 미확인은 확인된 사실을 철회하지 않습니다. 운영자가 시점·범위·동일 시설 여부를 검토한 뒤 reviews.json의 장소ID.항목명 키에 index, at, reason, digest를 기록합니다. 경로 키는 장소ID.route:목적지ID입니다. index는 이력 중 unknown을 뺀 0부터 시작하는 번호입니다. digest는 빌드 출력의 해당 64자 해시입니다. 이력이 바뀌면 재검토합니다. 검토 이유도 공개됩니다. 재검토 전 상태를 임의로 선택하지 마세요.

field.json을 비우거나 제거하고 관련 결정을 재검토한 뒤 다시 빌드하면 기본층으로 복원됩니다. evidence.js와 sw.js를 데이터와 한 커밋에 포함하세요. 캐시 이름은 파일 내용에 따라 바뀝니다. 테스트에는 Python, Playwright 및 Chromium이 필요하며 업데이트 검사는 기준 커밋이 있는 Git 저장소에서 실행합니다.
