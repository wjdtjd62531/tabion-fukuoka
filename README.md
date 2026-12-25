# TABION FUKUOKA · 시범 운영 후보

아이와 함께하는 가족을 위한 정적 여행 플래너입니다. 아이 없이 가는 여행도 고를 수 있습니다. 한국어·일본어·영어·중국어를 지원하며 로그인과 별도 백엔드가 없습니다. 작업 기준은 항상 원격 저장소의 최신 main입니다.

## 바로 실행

저장소를 받은 뒤 Python 3가 설치된 PC에서 start-local.py를 실행하세요. Windows는 py start-local.py, macOS와 Linux는 python3 start-local.py를 사용합니다. 자동으로 열리지 않으면 [기본 화면](http://127.0.0.1:8765/?lang=ko)을 엽니다. PC에서도 같은 주소를 쓰며 폭 1024px부터 목록과 지도가 나란히 보입니다. 예전 pc.html 주소는 쿼리와 공유 일정을 유지한 채 기본 화면으로 넘어갑니다. 종료는 터미널에서 Ctrl+C입니다. 파일 더블클릭 방식은 서비스 워커 설치를 지원하지 않습니다.

### 정적 안내 페이지(`dist/`) 로컬 확인

`node research/guide.mjs`로 `dist/`를 만든 뒤 로컬 서버로 엽니다. Windows는 `py -m http.server -d dist 8765`, macOS·Linux는 `python3 -m http.server -d dist 8765`를 실행하고 [안내 첫 화면](http://127.0.0.1:8765/), [후쿠오카 안내 허브](http://127.0.0.1:8765/ko/fukuoka/), [앱 화면](http://127.0.0.1:8765/app/?lang=ko)을 확인합니다. `dist/`는 생성 결과물이라 저장소에 올리지 않습니다.

등록 숙소 링크 예시는 [한국어 출발지 테스트](http://127.0.0.1:8765/?lang=ko&hotel=hilton)입니다. 첫 사용자는 숙소가 설정되고 기존 계획은 변경 전에 확인합니다. 공유 일정이 있으면 공유 적용 절차를 우선합니다. 실제 QR은 반영 후 운영 주소에서 같은 쿼리를 검증하고 배포하세요. 숙소 지정은 제휴 표시가 아닙니다.

## 데이터와 코드

- data.js와 research/public.json, calendar.json, field.json, food.json, reviews.json이 원본입니다. [입력 절차](research/README.md)와 [승인 양식](research/FORMS.md)을 따릅니다. evidence.js는 자동 생성되며 sw.js 버전은 배포 파일 내용에 따라 결정됩니다.
- research/zones.json의 `stays`는 숙소가 미정일 때 "근처 숙소로 가정"할 수 있는 지역입니다. 공개 지역 이름만 저장·공유되며 길찾기 목적지로 쓰지 않습니다.
- availability.js가 날짜·구역별 시간과 대안을 처리합니다. app.js는 추천, 일정과 지도, family.js는 가족 조건과 현장 기능, planner.js는 플래너, pilot.js는 안내·백업·정정 문구를 담당합니다.
- 메뉴의 설정 > 이용 안내 및 데이터 관리에서 JSON으로 내보내거나 가져올 수 있습니다. 기본 내보내기는 이름과 개인 출발 핀을 제외합니다. 메모 등은 평문이므로 공유에 주의하세요. 복원 전 현재 파일을 먼저 백업하세요. 로컬 실행과 운영 주소, 다른 기기와 내부 브라우저는 저장 공간이 다를 수 있습니다.
- 네트워크 연결 상태에서 최초로 열고 오프라인 준비 상태를 확인합니다. 외부 길찾기와 공식 사이트에는 인터넷이 필요합니다.

## 항공 시각

질문 2의 "항공 시각을 알아요"는 선택 입력입니다. 도착 후 숙소까지 90분, 출발 180분 전 숙소 복귀, 쓸 수 있는 시간 2시간 미만이면 "이동하는 날"이라는 값은 모두 실측하지 않은 가정이며 data.js의 `rules.flight`에서만 바꿉니다. 귀가 마감이 없는 도착일은 18시까지를 쓸 수 있는 시간으로 봅니다.

## 알려진 한계

- 좌표는 주소 기반 근사 위치이며 무단차 입구와 일치한다고 보장하지 않습니다.
- 통상 운영시간이 없는 곳은 확인된 휴관 규칙과 안내만 적용합니다. 매장별 주문 마감과 임시 휴관은 자동으로 계산하지 않습니다. 직접 고친 일정은 경고 후 유지합니다.
- 일부 운영 규칙에는 끝나는 날이 있고, 지나면 앱이 운영시간을 재확인 대상으로 표시합니다. 곧 끝나는 자료는 `node research/audit.mjs`가 먼저 보여 줍니다.
- 시간·휴관이 원문과 맞는지는 [원문 대조](research/VERIFY.md) 절차로 주기적으로 확인합니다.
- 하카타·텐진·모모치는 시범 권역이라 최소 기준에 못 미치면 CI가 실패합니다(research/gate.mjs). 다른 권역은 표에만 나옵니다. 모모치의 두 번째 확인 매장(ツルハドラッグ 西新店)은 모모치 중심부에서 떨어져 있습니다.
- 캐널시티 유모차 대여 연령 1건(canal.s)은 미해결이고 승인된 현장 자료는 아직 없습니다. [공개 근거 현황](research/COVERAGE.md)
- 정정 요청은 문구 복사만 됩니다. 접수 주소와 응답 담당자는 정해지지 않았습니다.
- 검사는 자동화한 브라우저 검사입니다. 실제 여행자 사용성, 현장 실측, 실제 전화·공유 앱·외부 길찾기는 확인하지 않았습니다.

## 시범 전 실기기 확인

- iPhone Safari, Android Chrome: 설치, 재실행, 위치 거절, 외부 길찾기, 공유, 파일 저장·복원, 업데이트 후 비행기 모드
- 카카오톡·LINE: QR 링크, 별도 브라우저로 열기, 숙소 설정, 지도 복귀, 공유·복사와 저장 범위
- VoiceOver·TalkBack: 메뉴 진입, 조건 변경, 시간 경고 읽기, 상세를 닫은 뒤 초점 복귀

사용자 데이터 소실, 잘못된 휴관 안내, 시작 불가, 기존 버전 업데이트 불가가 있으면 배포를 보류합니다.

## 재생성과 검사

저장소 루트에서 Node.js 22 이상과 Python 3.12를 권장합니다. 아래 예시는 Bash 기준입니다. 첫 네 줄은 원본 변경 후에만 실행합니다.

```sh
node research/build.mjs
node research/report.mjs > research/COVERAGE.md
node research/impact.mjs > research/FIELD-RESULTS.md
node research/geo-audit.mjs > research/GEO-AUDIT.md
node research/assets.mjs
node tests/assets.mjs
node tests/build-consistency.mjs
node tests/evidence.mjs
node tests/recommendation.mjs
node tests/solo.mjs
node tests/afternoon.mjs
node tests/breaks.mjs
node tests/flight.mjs
node tests/font.mjs
node tests/places.mjs
node research/gate.mjs
node tests/style-audit.mjs
node research/audit.mjs
python -m pip install playwright==1.55.0
python -m playwright install chromium webkit firefox
npm install --prefix /tmp/tabion axe-core@4.10.3 --ignore-scripts
python tests/browser.py
python tests/stays.py
python tests/home.py
python tests/find.py
python tests/today.py
AXE=/tmp/tabion/node_modules/axe-core/axe.min.js SHOTS=review python tests/layout.py
AXE=/tmp/tabion/node_modules/axe-core/axe.min.js python tests/pilot.py
ENGINE=webkit python tests/pilot.py
ENGINE=firefox python tests/pilot.py
python tests/update.py
BASE_COMMIT=69ddcd2600597272767ac2c27a36ebaee634eab8 python tests/update.py
git diff --check
```

이미지나 글꼴을 추가·교체하면 assets.json의 출처와 sha256도 함께 고칩니다. 항목이 없거나 값이 다르면 빌드와 CI가 실패합니다. 유료 배포 전에는 `node research/assets.mjs --release=paid`를 실행합니다. 공유 이미지는 `python research/og.py`로 다시 만듭니다.

업데이트 검사는 전체 Git 이력이 필요합니다. `BASE_COMMIT`은 예전 배포본에서 올리는 경우를 확인하는 값입니다. Git 이력이 없으면 BASE_DIR에 이전 배포본을 푼 경로를 지정합니다. Linux에서는 Playwright 설치 시 --with-deps가 필요할 수 있습니다.

## 저장소에 반영

```sh
git fetch origin
git switch -c 작업-브랜치 origin/main
```

작업과 검사를 마친 뒤 커밋하고, 해당 브랜치만 push해 main 대상 PR을 엽니다. GitHub Actions의 TABION / verify를 필수 검사로 지정하고 직접 푸시 제한을 확인합니다. 워크플로 추가만으로 병합이 차단되지는 않습니다. 저장소 관리자 검토 후 병합합니다.

## 배포 및 복구

Pages의 배포 원본, Actions 성공과 배포 SHA를 대조합니다. 모바일과 PC, 숙소 링크, 기존 기기 업데이트·재시작·비행기 모드, 백업과 복원을 운영 주소에서 재검사합니다. 장애 시 직전 정상 상태로 되돌리는 revert PR을 열어 같은 검사를 거칩니다. 되돌린 이전 버전은 새 장소를 해석하지 못할 수 있으니, 새 장소가 든 일정은 복구 전에 따로 기록합니다. 사용자 저장소나 브라우저 데이터를 일괄 삭제하지 않습니다.

[외부 자료](THIRD_PARTY.md) · [현장 비교](research/IMPACT.md)

## 일본어 글꼴

일본어 문구를 더해 tests/font.mjs가 실패하면 Noto Sans JP 가변 글꼴 원본을 받아 `python research/font.py 원본.ttf`를 실행하고(fonttools, brotli 필요), 출력된 sha256을 assets.json에 적은 뒤 `node research/build.mjs`를 실행합니다.
