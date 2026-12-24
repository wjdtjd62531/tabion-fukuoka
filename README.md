# TABION FUKUOKA · 시범 운영 후보

아이와 함께하는 가족을 위한 정적 여행 플래너입니다. 아이 없이 가는 여행도 고를 수 있습니다. 한국어·일본어·영어·중국어를 지원하며 로그인과 별도 백엔드가 없습니다. 기준은 2026-12-16 main 69ddcd2입니다. 이 패키지는 운영 반영 전 검토본입니다.

## 바로 실행

압축을 모두 푼 후 Python 3가 설치된 PC에서 start-local.py를 실행하세요. Windows는 py start-local.py, macOS와 Linux는 python3 start-local.py를 사용합니다. 자동으로 열리지 않으면 [기본 화면](http://127.0.0.1:8765/?lang=ko)을 엽니다. PC에서도 같은 주소를 쓰며 폭 1024px부터 목록과 지도가 나란히 보입니다. 예전 pc.html 주소는 쿼리와 공유 일정을 유지한 채 기본 화면으로 넘어갑니다. 종료는 터미널에서 Ctrl+C입니다. 파일 더블클릭 방식은 서비스 워커 설치를 지원하지 않습니다.

등록 숙소 링크 예시는 [한국어 출발지 테스트](http://127.0.0.1:8765/?lang=ko&hotel=hilton)입니다. 첫 사용자는 숙소가 설정되고 기존 계획은 변경 전에 확인합니다. 공유 일정이 있으면 공유 적용 절차를 우선합니다. 실제 QR은 반영 후 운영 주소에서 같은 쿼리를 검증하고 배포하세요. 숙소 지정은 제휴 표시가 아닙니다.

## 데이터와 코드

- data.js와 research/public.json, calendar.json, field.json, food.json, reviews.json이 원본입니다. [입력 절차](research/README.md)와 [승인 양식](research/FORMS.md)을 따릅니다. evidence.js는 자동 생성되며 sw.js 버전은 배포 파일 내용에 따라 결정됩니다.
- availability.js가 날짜·구역별 시간과 대안을 처리합니다. app.js는 추천, 일정과 지도, family.js는 가족 조건과 현장 기능, planner.js는 플래너, pilot.js는 안내·백업·정정 문구를 담당합니다.
- 메뉴의 이용 안내 및 데이터 관리에서 JSON으로 내보내거나 가져올 수 있습니다. 기본 내보내기는 이름과 개인 출발 핀을 제외합니다. 메모 등은 평문이므로 공유에 주의하세요. 복원 전 현재 파일을 먼저 백업하세요. 로컬 실행과 운영 주소, 다른 기기와 내부 브라우저는 저장 공간이 다를 수 있습니다.
- 네트워크 연결 상태에서 최초로 열고 오프라인 준비 상태를 확인합니다. 외부 길찾기와 공식 사이트에는 인터넷이 필요합니다.

## 항공 시각

질문 2의 "항공 시각을 알아요"는 선택 입력입니다. 도착 후 숙소까지 90분, 출발 180분 전 숙소 복귀, 쓸 수 있는 시간 2시간 미만이면 "이동하는 날"이라는 값은 모두 실측하지 않은 가정이며 data.js의 `rules.flight`에서만 바꿉니다. 귀가 마감이 없는 도착일은 18시까지를 쓸 수 있는 시간으로 봅니다.

## 재생성과 검사

저장소 루트에서 Node.js 22 이상과 Python 3.12를 권장합니다. 아래 예시는 Bash 기준입니다. 첫 세 줄은 원본 변경 후에만 실행합니다.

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
node tests/breaks.mjs
node tests/flight.mjs
node tests/font.mjs
node tests/places.mjs
node tests/style-audit.mjs
node research/audit.mjs
python -m pip install playwright==1.55.0
python -m playwright install chromium webkit firefox
npm install --prefix /tmp/tabion axe-core@4.10.3 --ignore-scripts
python tests/browser.py
python tests/home.py
python tests/find.py
AXE=/tmp/tabion/node_modules/axe-core/axe.min.js SHOTS=review python tests/layout.py
AXE=/tmp/tabion/node_modules/axe-core/axe.min.js python tests/pilot.py
ENGINE=webkit python tests/pilot.py
ENGINE=firefox python tests/pilot.py
python tests/update.py
BASE_COMMIT=69ddcd2600597272767ac2c27a36ebaee634eab8 python tests/update.py
git diff --check
```

이미지나 글꼴을 추가·교체하면 assets.json의 출처와 sha256도 함께 고칩니다. 항목이 없거나 값이 다르면 빌드와 CI가 실패합니다. 유료 배포 전에는 `node research/assets.mjs --release=paid`를 실행합니다. 공유 이미지는 `python research/og.py`로 다시 만듭니다.

업데이트 검사는 전체 Git 이력이 필요합니다. ZIP만 있는 경우 BASE_DIR에 이전 배포본을 푼 경로를 지정합니다. Linux에서는 Playwright 설치 시 --with-deps가 필요할 수 있습니다.

## 원본 저장소에 적용

기존 변경이 없는 별도 복제본에서 패치를 저장소 한 단계 위에 둡니다. 원격 main이 바뀌었다면 차이를 검토하고 새 기준에서 충돌과 회귀를 확인합니다. ZIP 전체로 다른 파일을 덮어쓰지 마세요.

```sh
git fetch origin
git switch -c feature/tabion-pilot-readiness 69ddcd2600597272767ac2c27a36ebaee634eab8
git apply --check ../TABION-Pilot.patch
git apply --index ../TABION-Pilot.patch
git diff --cached --check
git diff --cached --stat
```

검사를 통과한 뒤 커밋하고 해당 브랜치만 push해 main 대상 PR을 엽니다. GitHub Actions의 TABION / verify를 필수 검사로 지정하고 직접 푸시 제한을 확인합니다. 워크플로 추가만으로 병합이 차단되지는 않습니다. 저장소 관리자 검토 후 병합합니다.

## 배포 및 복구

Pages의 배포 원본, Actions 성공과 배포 SHA를 대조합니다. 모바일과 PC, 숙소 링크, 기존 기기 업데이트·재시작·비행기 모드, 백업과 복원을 운영 주소에서 재검사합니다. 장애 시 직전 정상 상태로 되돌리는 revert PR을 열어 같은 검사를 거칩니다. 사용자 저장소나 브라우저 데이터를 일괄 삭제하지 않습니다.

[검증 결과 및 미해결 항목](QA.md) · [외부 자료](THIRD_PARTY.md) · [현장 비교](research/IMPACT.md)

## 일본어 글꼴

일본어 문구를 더해 tests/font.mjs가 실패하면 Noto Sans JP 가변 글꼴 원본을 받아 `python research/font.py 원본.ttf`를 실행하고(fonttools, brotli 필요), 출력된 sha256을 assets.json에 적은 뒤 `node research/build.mjs`를 실행합니다.
