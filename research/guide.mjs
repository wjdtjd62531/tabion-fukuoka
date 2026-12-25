// Generates static Korean guide pages into dist/ and copies allowlisted app files to dist/app/.
// Run: node research/guide.mjs
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import {pathToFileURL} from 'node:url'
import {engine} from '../tests/engine.mjs'
import {evaluate} from './pages.mjs'

const FORBIDDEN_APP = [
 /(^|\/)(research|tests|review)(\/|$)/i,
 /(^|\/)demo\.[^/]+$/i,
 /\.md$/i,
 /(^|\/)CLAUDE\.local\.md$/i
]

const DISCLAIMER = '이 안내의 시설 정보는 공식 안내에서 확인한 자료이며 현장 확인은 아닙니다.'
const LIVE_HOURS_NOTE = '방문 날짜의 실제 운영 여부와 임시 휴관은 TABION 앱에서 확인하세요.'

const CORE_KEYS = ['n', 'd', 's', 'f', 'r']
const EXTRA_KEYS = ['water', 'lift', 'stroller', 'toilet', 'meal', 'heat', 'chair', 'age', 'guide']
const FAC_LABELS = {
 n: '수유실',
 d: '기저귀 교환대',
 s: '유모차 대여',
 f: '지참 음식',
 r: '휴게 공간',
 water: '분유용 온수',
 lift: '엘리베이터',
 stroller: '유모차 통행',
 toilet: '공용 화장실',
 meal: '식사·음식',
 heat: '이유식 가열',
 chair: '아동 의자',
 age: '대상 연령',
 guide: '안내소'
}

const ZONE_KO = {
 hakata: '하카타',
 tenjin: '텐진',
 momochi: '모모치',
 ohori: '오호리',
 umi: '우미노나카미치',
 lalaport: '라라포트',
 noko: '노코노시마'
}

const AGE_KO = ['0~1세', '2~3세', '4~6세', '7세 이상']
const DAY_KO = ['일', '월', '화', '수', '목', '금', '토']

const FOR_DEFINITIONS = {
 rain_indoor: {
  meaning: '비가 오는 날에도 지붕이 있는 실내에서 머무르며 수유실과 기저귀 교환대 기록이 모두 확인된 후쿠오카 방문지를 모은 목록입니다.',
  separation: '수유실과 기저귀 교환대가 모두 별도 제한 없이 이용 가능으로 확인된 곳과, 여성 전용 수유실·안내소 신청·일부 구역 한정 등 이용 조건이 붙는 곳을 나누어 적었습니다. 두 항목 중 하나라도 공식 안내에서 확인되지 않았거나 출처가 엇갈려 미확인 상태인 곳은 목록에 넣지 않았습니다.'
 },
 nursing_open: {
  meaning: '공식 안내에서 수유실 상태가 조건 없는 이용 가능으로 확인된 후쿠오카 방문지만 추린 목록입니다.',
  separation: '여성 화장실 내부에 있어 이용 대상이 제한되거나 안내소 사전 신청이 필수인 조건 있음 장소, 그리고 수유실 기록이 없는 미확인 장소는 이용 가능 목록과 섞지 않고 제외했습니다. 이용 가능 목록에 포함된 곳이라도 층수나 직원에게 편하게 알리는 이용 안내는 각 항목의 설명을 함께 확인하세요.'
 },
 formula_water: {
  meaning: '외출 중 분유를 탈 때 필요한 조유용 온수기나 분유용 온수 제공이 공식 또는 공개 자료로 확인된 후쿠오카 방문지 목록입니다.',
  separation: '관내 수유실·휴게실 등에서 온수 이용 가능으로 확인된 곳과, 일부 수유 코너·공원 관리사무소·체험학습시설처럼 지정된 위치에서만 쓸 수 있는 조건 있음 장소를 구분했습니다. 확인 기록이 없는 미확인 장소와 공항·단독 식당은 제외했습니다.'
 },
 stroller_loan: {
  meaning: '유모차를 따로 가져오지 않았을 때 방문지 안에서 대여할 수 있다고 공식 안내에 적힌 후쿠오카 장소 목록입니다.',
  separation: '무료로 빌리며 별도 연령·보증금 제한이 안내되지 않은 이용 가능 장소와, 보증금·이용료·대상 월령·소수 수량 같은 조건이 붙는 곳을 분리했습니다. 출처 간 대여 기준이 엇갈려 미확인으로 표시된 곳이나 대여 없음으로 확인된 곳은 포함하지 않았습니다.'
 }
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))

function pageFilePath(p) {
 if (p.type === 'hub') return 'ko/fukuoka/index.html'
 if (p.type === 'area') return `ko/fukuoka/area/${p.slug.replace(/^area-/, '')}/index.html`
 if (p.type === 'spot') return `ko/fukuoka/spot/${p.slug}/index.html`
 if (p.type === 'for') return `ko/fukuoka/for/${p.slug}/index.html`
 if (p.type === 'day') return `ko/fukuoka/day/${p.slug.replace(/^day-/, '')}/index.html`
 throw Error('Unknown page type: ' + p.type)
}

function pageUrlPath(filePath) {
 if (filePath === 'index.html') return '/'
 if (filePath.endsWith('/index.html')) return '/' + filePath.slice(0, -'index.html'.length)
 return '/' + filePath
}

function relHref(fromFile, toFile) {
 const fromDir = path.posix.dirname(fromFile)
 const target = toFile === 'index.html'
  ? ''
  : toFile.endsWith('/index.html')
   ? toFile.slice(0, -'index.html'.length)
   : toFile
 const fromNorm = fromDir === '.' ? '' : fromDir
 const rel = path.posix.relative(fromNorm, target)
 if (!rel) return './'
 const withSlash = toFile.endsWith('index.html') && !rel.endsWith('/') ? rel + '/' : rel
 return withSlash.startsWith('.') ? withSlash : './' + withSlash
}

// Photo hook: only self-taken photos explicitly marked commercial:"ok" in assets.json can ever render.
export function eligiblePhoto(placeId, assets) {
 if (!Array.isArray(assets)) return null
 const hit = assets.find(a =>
  a &&
  a.kind === 'photo' &&
  a.place === placeId &&
  a.commercial === 'ok' &&
  a.ai_generated === false &&
  (a.self_taken === true || a.author === 'TABION')
 )
 return hit || null
}

function buildCss() {
 /* Uses only the color, size, weight, radius, space and breakpoint tokens defined at the top of style.css. */
 return `/* TABION guide pages: system font, zero JS, tokens from style.css only. */
:root{
 --ink:#14253E;--sub:#5B6673;--brand:#135BB4;--navy:#183854;--on-navy:#FFFFFF;--on-brand:#FFFFFF;
 --bg:#F6F8FC;--surface:#FFFFFF;--line:#D9E2ED;--brand-wash:#EAF3FF;--sky:#E4EFFC;
 --warn:#8A4B00;--warn-bg:#FFF4DF;--danger:#B3261E;--danger-bg:#FDECEA;
 --credit:12px;--xs:13px;--base:15px;--md:17px;--lg:20px;--xl:24px;--xxl:30px;
 --lh:1.6;--r1:8px;--r2:12px;--r3:20px;--round:999px;
 color-scheme:light;color:var(--ink);background:var(--bg);
 font:400 var(--base)/var(--lh) system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;
 letter-spacing:0;text-size-adjust:100%;-webkit-text-size-adjust:100%;
}
@media (prefers-color-scheme:dark){
 :root{
  color-scheme:dark;--ink:#E6EBF2;--sub:#A3AFBD;--brand:#7FB4FF;--on-brand:#10161F;
  --bg:#10161F;--surface:#1A222E;--line:#313C4A;--brand-wash:#28364B;--sky:#2E3F58;
  --warn:#F2B866;--warn-bg:#3A2B12;--danger:#FF9C94;--danger-bg:#42201E;
 }
}
*,::before,::after{box-sizing:border-box}
html{scroll-behavior:auto}
body{margin:0;min-height:100dvh;overflow-wrap:anywhere;word-break:keep-all;background:var(--bg);color:var(--ink)}
h1,h2,h3,p,ul,ol,dl,dd,dt,figure{margin:0;padding:0}
ul,ol{list-style:none}
h1,h2,h3{line-height:1.35;font-weight:700;letter-spacing:-.01em}
h1{font-size:var(--xl)}
h2{font-size:var(--lg)}
h3{font-size:var(--md)}
a{color:var(--brand);font-weight:600;text-underline-offset:3px}
:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.skip{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.skip:focus{position:static;width:auto;height:auto;overflow:visible;clip-path:none;white-space:normal;display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;background:var(--brand);color:var(--on-brand);text-decoration:none}
.site-header{background:var(--surface);border-bottom:1px solid var(--line)}
.header-inner,.wrap,.footer-inner{max-width:1024px;margin-inline:auto;padding-inline:16px}
.header-inner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-block:12px}
.brand-word{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px;font-size:var(--lg);font-weight:700;color:var(--ink);text-decoration:none;letter-spacing:0}
.header-link{display:inline-flex;align-items:center;min-height:44px;padding:8px 12px;border:1px solid var(--sub);border-radius:var(--r1);background:var(--surface);color:var(--ink);text-decoration:none;line-height:1.35}
.crumb-nav{padding-block:8px 0}
.crumb-list{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:var(--xs);color:var(--sub)}
.crumb-list li{display:inline-flex;align-items:center;gap:4px}
.crumb-list li+li::before{content:">";color:var(--sub)}
.crumb-list a{display:inline-flex;align-items:center;min-height:44px;padding-inline:4px;font-weight:600}
main.wrap{padding-block:16px 32px;display:grid;gap:24px}
.hero{background:var(--surface);border:1px solid var(--line);border-radius:var(--r2);padding:16px;display:grid;gap:12px}
.intro{font-size:var(--base);color:var(--ink)}
.meta-list{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:var(--xs);color:var(--sub)}
.notice{background:var(--brand-wash);border-radius:var(--r1);padding:8px 12px;font-size:var(--xs);color:var(--ink)}
.warn-box{background:var(--warn-bg);color:var(--warn);border-radius:var(--r1);padding:8px 12px;font-size:var(--xs);font-weight:600}
.cta-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.primary{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;min-width:44px;width:100%;padding:12px 16px;border:1px solid var(--brand);border-radius:var(--r1);background:var(--brand);color:var(--on-brand);font-size:var(--md);font-weight:600;line-height:1.35;text-align:center;text-decoration:none}
.button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;padding:8px 12px;border:1px solid var(--sub);border-radius:var(--r1);background:var(--surface);color:var(--ink);font-size:var(--base);font-weight:600;line-height:1.35;text-align:center;text-decoration:none}
.sec{background:var(--surface);border:1px solid var(--line);border-radius:var(--r2);padding:16px;display:grid;gap:12px}
.sec-sub{font-size:var(--xs);color:var(--sub)}
.badges{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.badge{display:inline-block;padding:0 8px;border-radius:var(--round);background:var(--bg);border:1px solid var(--line);color:var(--sub);font-size:var(--xs);font-weight:600;white-space:nowrap}
.badge.ok{background:var(--brand-wash);border-color:var(--brand-wash);color:var(--brand)}
.badge.cond{background:var(--warn-bg);border-color:var(--warn-bg);color:var(--warn)}
.badge.off{background:var(--danger-bg);border-color:var(--danger-bg);color:var(--danger)}
.card-grid{display:grid;gap:12px}
.card{display:grid;align-content:start;gap:8px;padding:12px;border:1px solid var(--line);border-radius:var(--r1);background:var(--bg)}
.card-link{display:inline-flex;align-items:center;min-height:44px;font-size:var(--md);font-weight:700;line-height:1.35}
.link-list{display:grid;gap:8px}
.link-item{display:grid;gap:4px;padding:12px;border:1px solid var(--line);border-radius:var(--r1);background:var(--bg)}
.link-item a.dest{display:inline-flex;align-items:center;min-height:44px;font-size:var(--base);font-weight:700;line-height:1.35}
.item-meta{font-size:var(--xs);color:var(--sub)}
.kv{display:grid;gap:8px}
.kv-row{display:grid;gap:4px;padding:8px 12px;border:1px solid var(--line);border-radius:var(--r1);background:var(--bg)}
.kv-row dt{font-size:var(--xs);font-weight:600;color:var(--sub)}
.kv-row dd{font-size:var(--base);color:var(--ink)}
.data-table{width:100%;border-collapse:collapse;font-size:var(--base)}
.data-table caption{text-align:left;font-size:var(--xs);color:var(--sub);margin-bottom:8px}
.data-table th,.data-table td{text-align:left;vertical-align:top;padding:8px}
.data-table thead{display:none}
.data-table tbody{display:grid;gap:8px}
.data-table tbody tr{display:grid;gap:4px;padding:12px;border:1px solid var(--line);border-radius:var(--r1);background:var(--bg)}
.data-table tbody th,.data-table tbody td{display:block;padding:0}
.data-table tbody th{font-size:var(--base);font-weight:700;color:var(--ink)}
.data-table td[data-label]::before{content:attr(data-label) " · ";font-size:var(--xs);font-weight:600;color:var(--sub)}
.data-table td.cell-state::before{content:""}
.steps{display:grid;gap:12px}
.step{display:grid;gap:4px;padding:12px;border:1px solid var(--line);border-radius:var(--r1);background:var(--bg)}
.step-time{font-size:var(--md);font-weight:700;color:var(--brand)}
.step-rest{background:var(--sky);border-color:var(--line)}
.reasons{display:grid;gap:8px;padding-left:16px;list-style:disc}
.reasons li{color:var(--ink)}
.site-footer{border-top:1px solid var(--line);background:var(--surface);padding-block:24px;font-size:var(--xs);color:var(--sub)}
.footer-inner{display:grid;gap:8px}
.footer-links{display:flex;flex-wrap:wrap;gap:8px 16px}
.footer-links a{display:inline-flex;align-items:center;min-height:44px}
@media (min-width:1024px){
 .header-inner,.wrap,.footer-inner{padding-inline:24px}
 .hero,.sec{padding:24px;gap:16px}
 h1{font-size:var(--xxl)}
 .primary{width:auto}
 .card-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
 .card-grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}
 .link-list.two{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .kv{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .data-table thead{display:table-header-group}
 .data-table tbody{display:table-row-group}
 .data-table tbody tr{display:table-row;padding:0;border:0;border-radius:0;background:transparent}
 .data-table thead th{border-bottom:1px solid var(--line);font-size:var(--xs);font-weight:600;color:var(--sub);padding:8px 12px}
 .data-table tbody th,.data-table tbody td{display:table-cell;padding:12px;border-bottom:1px solid var(--line)}
 .data-table tbody th{white-space:nowrap}
 .data-table td[data-label]::before{content:none}
}
`
}

function formatDateKo(iso) {
 if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || ''
 const [y, m, d] = iso.split('-')
 return `${y}년 ${Number(m)}월 ${Number(d)}일`
}

function sourceDomain(url) {
 try {
  return new URL(url).hostname.replace(/^www\./, '')
 } catch {
  return '공식 안내'
 }
}

function badgeClassForState(state) {
 if (state === '이용 가능') return 'ok'
 if (state === '조건 있음') return 'cond'
 if (state === '없음' || state === '대상 아님') return 'off'
 return ''
}

function copyAllowlistedApp(root, outDir) {
 const swPath = path.join(root, 'sw.js')
 const sw = fs.readFileSync(swPath, 'utf8')
 const lists = vm.runInNewContext(sw.split('const fresh=')[0] + ';({core, extras})')
 const allow = [...new Set([...lists.core.filter(f => f !== './'), ...lists.extras, 'sw.js'])]
 const appDir = path.join(outDir, 'app')
 fs.mkdirSync(appDir, {recursive: true})
 for (const rel of allow) {
  if (rel.includes('..') || rel.includes('/') || rel.includes('\\')) {
   throw Error('Unsafe path in sw.js allowlist: ' + rel)
  }
  if (FORBIDDEN_APP.some(rx => rx.test(rel))) {
   throw Error('Forbidden file in sw.js allowlist: ' + rel)
  }
  const src = path.join(root, rel)
  if (!fs.existsSync(src)) throw Error('Missing allowlisted app file: ' + rel)
  fs.copyFileSync(src, path.join(appDir, rel))
 }
 // Verify no forbidden file ended up in dist/app/.
 for (const entry of fs.readdirSync(appDir, {withFileTypes: true})) {
  if (entry.isDirectory() || FORBIDDEN_APP.some(rx => rx.test(entry.name)) || !allow.includes(entry.name)) {
   throw Error('Unexpected file in dist/app/: ' + entry.name)
  }
 }
 return allow
}

function extractAppSnapshot(root, opts = {}) {
 const run = engine(root, opts.data)
 const dayTargets = opts.dayTargets || []
 const spotIds = opts.spotIds || []
 const todayOverride = opts.today ? JSON.stringify(opts.today) : 'today'

 return JSON.parse(run(`(()=>{
  const nowDay = ${todayOverride}
  const excluded = new Set(['hotel', 'transport', 'medical', 'restaurant'])
  const visitable = Object.values(db).filter(p => !excluded.has(p.type))
  const coreKeys = ${JSON.stringify(CORE_KEYS)}
  const extraKeys = ${JSON.stringify(EXTRA_KEYS)}
  const stateOfExtra = s => s === 'yes' ? '이용 가능' : s === 'cond' ? '조건 있음' : s === 'no' ? '없음' : '미확인'
  const isFresh = f => {
   if (!f || !f.at) return true
   const days = ['field', 'observation', 'interview'].includes(f.by || f.kind) ? rules.fresh.field : rules.fresh.official
   return addDays(f.at, days) >= nowDay
  }
  const isBringSpace = f => Boolean(f.bring)
  const isRestaurant = f => !isBringSpace(f)
  const hasKidsMenu = f => isRestaurant(f) && /子供メニュー|キッズメニュー|어린이 메뉴|아동 메뉴/.test(f.note || '')
  const mapFood = f => ({
   id: f.id,
   name: f.names[1],
   floor: f.floor || '',
   note: f.note ? (f.note.split('|')[1] || '').trim() : '',
   at: f.at,
   source: f.source,
   bring: isBringSpace(f),
   kidsMenu: hasKidsMenu(f)
  })
  const filterOff = (offList, visitClosedExcs) => (offList || []).filter(raw => {
   const [a, b = a] = String(raw).split('~')
   if (a.length === 10) {
    if (b < nowDay) return false
    if (visitClosedExcs.some(e => e.from <= a && b <= e.to)) return false
    return true
   }
   if (a.length === 5 && a === b) {
    const covered = visitClosedExcs.some(e => {
     const y0 = Number(e.from.slice(0, 4)), y1 = Number(e.to.slice(0, 4))
     for (let y = y0; y <= y1; y++) {
      const d = y + '-' + a
      if (e.from <= d && d <= e.to) return true
     }
     return false
    })
    return !covered
   }
   return true
  })

  const spots = withPlan({...defaults, age: 0}, () => {
   const map = {}
   for (const id of ${JSON.stringify(spotIds)}) {
    const p = db[id]
    if (!p) continue
    const core = coreKeys.map(k => {
     const f = p.facilities?.[k]
     const conflict = Boolean(f?.conflict || evidence.conflicts.includes(p.id + '.' + k))
     const state = tr(facilityState(p, k))
     const at = f && !conflict ? (f.at || (!f.by && !f.kind ? checkedOn : '')) : ''
     const source = f && !conflict ? (f.source || f.u || p.urls?.[0] || '') : ''
     const baseNote = f?.note ? (f.note.split('|')[1] || '').trim() : ''
     const timedNotice = f?.notice && (!f.until || nowDay <= f.until) ? (f.notice.split('|')[1] || '').trim() : ''
     const note = conflict
      ? '출처 간 내용이 엇갈려 현재 미확인으로 표시해요.'
      : [baseNote, timedNotice].filter(Boolean).join(' ')
     return {
      key: k,
      state,
      access: f?.access || '',
      note,
      at,
      source,
      conflict,
      kind: f?.by || f?.kind || (f ? 'official' : '')
     }
    })
    const extras = []
    for (const k of extraKeys) {
     const f = p.extra?.[k]
     if (!f || !['yes', 'cond', 'no'].includes(f.s)) continue
     if (f.conflict || evidence.conflicts.includes(p.id + '.' + k)) continue
     if (!isFresh(f)) continue
     extras.push({
      key: k,
      state: stateOfExtra(f.s),
      note: f.note ? (f.note.split('|')[1] || '').trim() : '',
      at: f.at || '',
      source: f.source || '',
      kind: f.by || f.kind || 'official'
     })
    }
    const policy = evidence.calendar?.policies?.[p.id] || null
    const hours = p.extra?.hours && !p.extra.hours.conflict ? {
     value: p.extra.hours.value || '',
     note: p.extra.hours.note ? (p.extra.hours.note.split('|')[1] || '').trim() : '',
     at: p.extra.hours.at || '',
     source: p.extra.hours.source || ''
    } : null
    const allExceptions = (evidence.calendar?.exceptions || []).filter(e => e.id === p.id)
    const activeExceptions = allExceptions
     .filter(e => e.to >= nowDay)
     .sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to) || (a.scope || 'visit').localeCompare(b.scope || 'visit'))
    const visitClosedExcs = activeExceptions.filter(e => e.status === 'closed' && (!e.scope || e.scope === 'visit'))
    const closedExtraCoveredByException = Boolean(
     p.extra?.closed && allExceptions.some(e => e.status === 'closed' && e.source === p.extra.closed.source && e.at === p.extra.closed.at)
    )
    const closedExtra = p.extra?.closed && !p.extra.closed.conflict && !closedExtraCoveredByException ? {
     value: p.extra.closed.value || '',
     note: p.extra.closed.note ? (p.extra.closed.note.split('|')[1] || '').trim() : '',
     at: p.extra.closed.at || '',
     source: p.extra.closed.source || ''
    } : null

    const foodList = p.food || []
    const kidsMenuHere = foodList.filter(hasKidsMenu).map(mapFood)
    const otherFoodHere = foodList.filter(f => isRestaurant(f) && !hasKidsMenu(f)).map(mapFood)
    const bringHere = foodList.filter(isBringSpace).map(mapFood)
    const nearbyFoodVenues = kidsMenuHere.length ? [] : visitable
     .filter(q => q.id !== p.id && (q.food || []).some(hasKidsMenu))
     .map(q => {
      const kmList = (q.food || []).filter(hasKidsMenu)
      return {
       id: q.id,
       name: q.names[1],
       km: Number(distance(p, q).toFixed(1)),
       count: kmList.length,
       samples: kmList.slice(0, 3).map(f => ({name: f.names[1], floor: f.floor || '', source: f.source, at: f.at}))
      }
     })
     .sort((a, b) => a.km - b.km)
     .slice(0, 2)

    const nearShops = (evidence.shops?.checked || [])
     .map(s => ({
      id: s.id,
      name: s.names[1],
      km: Number(distance(p, s).toFixed(1)),
      weekday: s.weekday,
      weekend: s.weekend,
      closed: s.closed || [],
      at: s.at,
      source: s.source
     }))
     .sort((a, b) => a.km - b.km)
     .slice(0, 3)

    const rainAlts = visitable
     .filter(q => q.id !== p.id && rainReady(q))
     .map(q => ({
      id: q.id,
      name: q.names[1],
      km: Number(distance(p, q).toFixed(1)),
      nursing: tr(facilityState(q, 'n')),
      changing: tr(facilityState(q, 'd'))
     }))
     .sort((a, b) => a.km - b.km)

    const zonesInside = Object.entries(evidence.zones.zones)
     .filter(([, pt]) => distance(p, {point: pt}) <= evidence.zones.radius)
     .map(([z]) => z)

    const distToAll = {}
    for (const q of visitable) {
     if (q.id !== p.id) distToAll[q.id] = Number(distance(p, q).toFixed(1))
    }

    map[id] = {
     id: p.id,
     name: p.names[1],
     jaName: p.names[0],
     address: p.address || '',
     point: p.point,
     urls: p.urls || [],
     indoor: rainReady(p),
     closedWeekday: p.closed || 0,
     closures: p.closures ? {
      off: filterOff(p.closures.off, visitClosedExcs),
      monthEnd: Boolean(p.closures.monthEnd),
      nth: p.closures.nth || null,
      note: p.closures.note ? (p.closures.note.split('|')[1] || '').trim() : ''
     } : null,
     exceptions: activeExceptions,
     hours,
     closedExtra,
     policy,
     core,
     extras,
     kidsMenuHere,
     otherFoodHere,
     bringHere,
     nearbyFoodVenues,
     nearShops,
     rainAlts,
     zonesInside,
     distToAll
    }
   }
   return map
  })

  const zones = withPlan({...defaults, age: 0}, () => {
   const out = {}
   for (const [z, pt] of Object.entries(evidence.zones.zones)) {
    const inside = visitable
     .filter(p => distance(p, {point: pt}) <= evidence.zones.radius)
     .map(p => ({
      id: p.id,
      name: p.names[1],
      km: Number(distance(p, {point: pt}).toFixed(1)),
      indoor: rainReady(p),
      nursing: tr(facilityState(p, 'n')),
      changing: tr(facilityState(p, 'd')),
      stroller: tr(facilityState(p, 's')),
      water: p.extra?.water?.s === 'yes' ? '이용 가능' : p.extra?.water?.s === 'cond' ? '조건 있음' : '미확인',
      foodCount: (p.food || []).filter(hasKidsMenu).length
     }))
     .sort((a, b) => a.km - b.km)
    const mapVenueFood = (pred, limit = 6) => visitable
     .filter(p => distance(p, {point: pt}) <= evidence.zones.radius && (p.food || []).some(pred))
     .map(p => {
      const list = (p.food || []).filter(pred)
      return {
       id: p.id,
       name: p.names[1],
       count: list.length,
       items: list.slice(0, limit).map(mapFood)
      }
     })
    const kidsMenuByVenue = mapVenueFood(hasKidsMenu)
    const otherFoodByVenue = mapVenueFood(f => isRestaurant(f) && !hasKidsMenu(f))
    const bringByVenue = mapVenueFood(isBringSpace)
    const shopsInZone = (evidence.shops?.checked || [])
     .map(s => ({
      id: s.id,
      name: s.names[1],
      km: Number(distance({point: pt}, s).toFixed(1)),
      weekday: s.weekday,
      weekend: s.weekend,
      closed: s.closed || [],
      at: s.at,
      source: s.source
     }))
     .sort((a, b) => a.km - b.km)
    out[z] = {
     zone: z,
     radius: evidence.zones.radius,
     inside,
     kidsMenuByVenue,
     otherFoodByVenue,
     bringByVenue,
     shopsInZone: shopsInZone.filter(s => s.km <= evidence.zones.radius),
     nearestShops: shopsInZone.slice(0, 3)
    }
   }
   return out
  })

  const forDetails = withPlan({...defaults, age: 0}, () => {
   const getUrl = (p, f) => f?.source || f?.u || p.urls?.[0] || ''
   const getAt = (p, f) => f?.at || (!f?.by && !f?.kind ? checkedOn : '')
   const getKo = f => f?.note ? (f.note.split('|')[1] || '').trim() : ''
   const buildRain = () => {
    const list = visitable.filter(p => rainReady(p) && level(p, 'n') > 0 && level(p, 'd') > 0)
    const mk = p => {
     const nState = tr(facilityState(p, 'n')), dState = tr(facilityState(p, 'd'))
     const open = level(p, 'n') === 2 && level(p, 'd') === 2
     const parts = []
     if (getKo(p.facilities.n)) parts.push('수유실: ' + getKo(p.facilities.n))
     if (getKo(p.facilities.d)) parts.push('교환대: ' + getKo(p.facilities.d))
     const at = [getAt(p, p.facilities.n), getAt(p, p.facilities.d)].filter(Boolean).sort().at(-1) || ''
     const source = getUrl(p, p.facilities.n) || getUrl(p, p.facilities.d)
     return {id: p.id, name: p.names[1], status: open ? '이용 가능' : '조건 있음', note: parts.join(' / ') || '실내·수유실·교환대 확인', at, source}
    }
    const items = list.map(mk)
    return {open: items.filter(x => x.status === '이용 가능'), cond: items.filter(x => x.status === '조건 있음')}
   }
   const buildNursing = () => {
    const list = visitable.filter(p => level(p, 'n') === 2)
    const items = list.map(p => ({
     id: p.id,
     name: p.names[1],
     status: '이용 가능',
     note: getKo(p.facilities.n) || '공식 안내에서 수유실 이용 가능 확인',
     at: getAt(p, p.facilities.n),
     source: getUrl(p, p.facilities.n)
    }))
    return {open: items, cond: []}
   }
   const buildWater = () => {
    const list = visitable.filter(p => needPlaces.water(p))
    const items = list.map(p => {
     const w = p.extra.water
     return {
      id: p.id,
      name: p.names[1],
      status: w.s === 'yes' ? '이용 가능' : '조건 있음',
      note: getKo(w) || '분유용 온수 확인',
      at: w.at || '',
      source: w.source || p.urls?.[0] || ''
     }
    })
    return {open: items.filter(x => x.status === '이용 가능'), cond: items.filter(x => x.status === '조건 있음')}
   }
   const buildStroller = () => {
    const list = visitable.filter(p => level(p, 's') > 0)
    const items = list.map(p => {
     const st = tr(facilityState(p, 's'))
     return {
      id: p.id,
      name: p.names[1],
      status: st,
      note: getKo(p.facilities.s) || '공식 안내에서 유모차 대여 확인',
      at: getAt(p, p.facilities.s),
      source: getUrl(p, p.facilities.s)
     }
    })
    return {open: items.filter(x => x.status === '이용 가능'), cond: items.filter(x => x.status === '조건 있음')}
   }
   return {
    rain_indoor: buildRain(),
    nursing_open: buildNursing(),
    formula_water: buildWater(),
    stroller_loan: buildStroller()
   }
  })

  const days = {}
  for (const item of ${JSON.stringify(dayTargets)}) {
   const t = item.target
   withPlan({...defaults, ...t}, () => {
    const r = recommend(), d = schedule(r.stops)
    const base = baseOf()
    const rows = d.rows.map(row => {
     const w = windowOf(row.p, row.date)
     const policy = evidence.calendar?.policies?.[row.p.id] || null
     return {
      id: row.p.id,
      name: row.p.names[1],
      arrive: clock(row.arrive),
      leave: clock(row.leave),
      stayMin: row.leave - row.arrive,
      wait: row.wait || 0,
      window: w ? clock(w[0]) + '~' + clock(w[1]) : '',
      lastMin: policy?.last || 0,
      indoor: rainReady(row.p),
      nursing: tr(facilityState(row.p, 'n')),
      changing: tr(facilityState(row.p, 'd')),
      leg: row.leg ? {
       min: row.leg.min,
       km: Number((row.leg.m / 1000).toFixed(1)),
       walking: Boolean(row.leg.walking),
       via: row.leg.via ? (row.leg.via.split('|')[1] || '').trim() : ''
      } : null
     }
    })
    days[item.slug] = {
     target: t,
     baseName: base ? base.names[1] : '',
     weekday: dayOf(t.date),
     holiday: jpDays.has(t.date),
     start: clock(d.start),
     end: clock(d.end),
     napAt: defaults.napAt,
     napRoundTripLimit: rules.nap.roundTrip,
     afternoonLimit: rules.nap.afternoon[t.age],
     rest: d.rest ? {
      after: d.rest.after,
      arrive: clock(d.rest.arrive),
      at: clock(d.rest.at),
      end: clock(d.rest.end),
      leg: d.rest.leg ? {min: d.rest.leg.min, km: Number((d.rest.leg.m / 1000).toFixed(1)), walking: Boolean(d.rest.leg.walking)} : null
     } : null,
     home: d.home ? {min: d.home.min, km: Number((d.home.m / 1000).toFixed(1)), walking: Boolean(d.home.walking)} : null,
     rows
    }
   })
  }

  return JSON.stringify({
   today: nowDay,
   counts: {visitable: visitable.length, lodgings: lodgings.length},
   spots,
   zones,
   forDetails,
   days
  })
 })()`))
}

function loadApprovedFieldDates(root, fieldOverride) {
 let rows = fieldOverride
 if (!rows) {
  const p = path.join(root, 'research', 'field.json')
  if (!fs.existsSync(p)) return new Map()
  try {
   rows = JSON.parse(fs.readFileSync(p, 'utf8'))
  } catch {
   return new Map()
  }
 }
 const map = new Map()
 if (!Array.isArray(rows)) return map
 for (const r of rows) {
  if (!r || r.approved !== true || !r.id || !r.key || !r.at) continue
  const key = `${r.id}.${r.key}`
  const prev = map.get(key)
  if (!prev || r.at > prev) map.set(key, r.at)
  const placePrev = map.get(r.id)
  if (!placePrev || r.at > placePrev) map.set(r.id, r.at)
 }
 return map
}

// The address each button opens. The app reads these: with, near and need, or a shared day without a date.
const NEED_BY_FILTER = {rain_indoor: 'rain_indoor', nursing_open: 'nursing_open', formula_water: 'formula_water', stroller_loan: 'stroller_loan'}
const ctaLabel = entry => entry.startsWith('&with=') ? '이 장소를 넣어 일정 만들기'
 : entry.startsWith('&near=') ? '이 지역에 묵는다고 보고 일정 만들기'
 : entry.startsWith('&need=') ? '지금 갈 수 있는 곳 찾기'
 : entry.startsWith('#p=') ? '이 하루를 앱에서 보기'
 : 'TABION 앱에서 오늘 운영·일정 확인하기'

function layoutHtml({
 filePath,
 title,
 description,
 h1,
 intro,
 checkedDate,
 fieldDate,
 crumbs,
 bodyHtml,
 extraLd = [],
 origin,
 hubFile,
 rootFile,
 appFile,
 extraNotice = '',
 entry = ''
}) {
 const cssHref = relHref(filePath, 'ko/fukuoka/guide.css')
 const appHref = relHref(filePath, appFile) + '?lang=ko' + entry
 const hubHref = hubFile ? relHref(filePath, hubFile) : relHref(filePath, rootFile)
 const rootHref = relHref(filePath, rootFile)
 const urlPath = pageUrlPath(filePath)
 const canonicalUrl = origin ? origin + urlPath : ''

 const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, idx) => {
   const el = {
    '@type': 'ListItem',
    position: idx + 1,
    name: c.name
   }
   if (origin && c.file) el.item = origin + pageUrlPath(c.file)
   return el
  })
 }
 const ldScripts = [breadcrumbLd, ...extraLd]
  .map(obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`)
  .join('\n')

 const robotsMeta = origin ? '' : '\n<meta name="robots" content="noindex">'
 const canonicalMeta = origin
  ? `\n<link rel="canonical" href="${esc(canonicalUrl)}">\n<meta property="og:url" content="${esc(canonicalUrl)}">`
  : ''

 const crumbHtml = crumbs.length > 1
  ? `<nav class="crumb-nav" aria-label="이동 경로"><ol class="crumb-list">${crumbs.map((c, i) => {
     const last = i === crumbs.length - 1
     if (last || !c.file) return `<li aria-current="page">${esc(c.name)}</li>`
     return `<li><a href="${esc(relHref(filePath, c.file))}">${esc(c.name)}</a></li>`
    }).join('')}</ol></nav>`
  : ''

 const metaItems = []
 if (checkedDate) metaItems.push(`<span>자료 확인일: ${esc(checkedDate)}</span>`)
 if (fieldDate) metaItems.push(`<span>현장 확인일: ${esc(fieldDate)}</span>`)

 const headerBrand = filePath === rootFile
  ? '<span class="brand-word">TABION</span>'
  : `<a class="brand-word" href="${esc(rootHref)}">TABION</a>`
 const headerNav = hubFile && filePath !== hubFile
  ? `<a class="header-link" href="${esc(hubHref)}">후쿠오카 안내 허브</a>`
  : ''
 const crumbWrap = crumbHtml ? `<div class="wrap">${crumbHtml}</div>\n` : ''
 const footerLinks = []
 if (filePath !== rootFile) footerLinks.push(`<a href="${esc(rootHref)}">TABION 첫 화면</a>`)
 if (hubFile && filePath !== hubFile) footerLinks.push(`<a href="${esc(hubHref)}">후쿠오카 아이 동반 안내 허브</a>`)

 return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | TABION</title>
<meta name="description" content="${esc(description)}">${robotsMeta}${canonicalMeta}
<meta property="og:type" content="website">
<meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${esc(title)} | TABION">
<meta property="og:description" content="${esc(description)}">
<link rel="stylesheet" href="${esc(cssHref)}">
${ldScripts}
</head>
<body>
<a class="skip" href="#main">본문으로 건너뛰기</a>
<header class="site-header">
 <div class="header-inner">
  ${headerBrand}
  ${headerNav}
 </div>
</header>
${crumbWrap}<main id="main" class="wrap">
 <section class="hero">
  <h1>${esc(h1)}</h1>
  <p class="intro">${esc(intro)}</p>
  ${metaItems.length ? `<div class="meta-list">${metaItems.join('')}</div>` : ''}
  <p class="notice">${esc(DISCLAIMER)}${extraNotice ? ' ' + esc(extraNotice) : ''}</p>
  <div class="cta-row">
   <a class="primary" href="${esc(appHref)}">${esc(ctaLabel(entry))}</a>
  </div>
 </section>
 ${bodyHtml}
</main>
<footer class="site-footer">
 <div class="footer-inner">
  <p>TABION 후쿠오카 아이 동반 안내 · ${esc(LIVE_HOURS_NOTE)}</p>
  ${footerLinks.length ? `<div class="footer-links">${footerLinks.join('')}</div>` : ''}
 </div>
</footer>
</body>
</html>
`
}

function renderHoursAndClosures(spot) {
 const rows = []
 if (spot.hours?.value) {
  const srcLink = spot.hours.source
   ? ` (<a href="${esc(spot.hours.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(spot.hours.source))} 공식 안내</a>, 확인일 ${esc(spot.hours.at)})`
   : ''
  rows.push({
   label: '통상 이용시간',
   valueHtml: `${esc(spot.hours.value)}${spot.hours.note ? ' · ' + esc(spot.hours.note) : ''}${srcLink}`
  })
 } else {
  rows.push({
   label: '통상 이용시간',
   valueHtml: '공식 안내에서 통상 운영시간을 별도로 확인하지 못했어요.'
  })
 }
 if (spot.policy?.winter) {
  rows.push({label: '겨울철 운영시간', valueHtml: `${esc(spot.policy.winter)} (12~2월 기준)`})
 }
 if (spot.policy?.holiday) {
  rows.push({label: '일·공휴일 운영시간', valueHtml: esc(spot.policy.holiday)})
 }
 if (spot.policy?.food) {
  rows.push({label: '관내 식당·푸드코트', valueHtml: esc(spot.policy.food)})
 }
 if (spot.policy?.loan) {
  rows.push({label: '유모차 대여 접수시간', valueHtml: esc(spot.policy.loan)})
 }
 if (spot.policy?.last) {
  rows.push({label: '최종 입장 마감', valueHtml: `운영 종료 ${spot.policy.last}분 전까지 입장 가능`})
 }
 const closedParts = []
 if (spot.closedWeekday) {
  closedParts.push(`매주 ${DAY_KO[spot.closedWeekday % 7]}요일 정기 휴관`)
 }
 if (spot.closures?.monthEnd) {
  closedParts.push('매월 마지막 날 휴관')
 }
 if (spot.closures?.off?.length) {
  closedParts.push(`지정 휴관: ${spot.closures.off.join(', ')}`)
 }
 if (spot.closures?.note) {
  closedParts.push(spot.closures.note)
 } else if (spot.policy?.shift === 'weekday') {
  closedParts.push('정기 휴관일이 공휴일이면 다음 평일에 휴관합니다.')
 } else if (spot.policy?.shift === 'tomorrow') {
  closedParts.push('정기 휴관일이 공휴일이면 다음 날 휴관합니다.')
 }
 if (spot.closedExtra?.note && !closedParts.some(x => x.includes(spot.closedExtra.note))) {
  closedParts.push(spot.closedExtra.note)
 }
 rows.push({
  label: '휴관 규칙',
  valueHtml: closedParts.length
   ? esc(closedParts.join(' · '))
   : '정기 휴관 요일이 별도로 안내되지 않았으며, 연말연시·임시 휴관은 공식 안내와 앱에서 확인하세요.'
 })
 if (spot.exceptions?.length) {
  const scopeLabel = {amu: '아뮤플라자', kuten: '쿠텐 식당가', food: '식당·푸드코트', gallery: '전시실', loan: '유모차 대여'}
  const excHtml = spot.exceptions.map(e => {
   const span = e.from === e.to ? formatDateKo(e.from) : `${formatDateKo(e.from)}~${formatDateKo(e.to)}`
   const sc = e.scope && scopeLabel[e.scope] ? ` ${scopeLabel[e.scope]}` : ''
   const st = e.status === 'closed'
    ? '휴관'
    : e.status === 'partial'
     ? '주요 매장 휴업·일부 구역만 운영'
     : e.status === 'open'
      ? '임시 개관'
      : `특별 운영 ${(e.windows || []).join(', ')}`
   const srcLink = e.source
    ? ` (<a href="${esc(e.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(e.source))} 공식 안내</a>, 확인일 ${esc(e.at)})`
    : ''
   return `${esc(span)}${esc(sc)}: ${esc(st)}${srcLink}`
  }).join('<br>')
  rows.push({label: '확인된 예외 휴관·운영 일정', valueHtml: excHtml})
 }

 return `<section class="sec">
  <h2>통상 이용시간과 휴관 규칙</h2>
  <p class="sec-sub">${esc(LIVE_HOURS_NOTE)}</p>
  <dl class="kv">
   ${rows.map(r => `<div class="kv-row"><dt>${esc(r.label)}</dt><dd>${r.valueHtml}</dd></div>`).join('')}
  </dl>
 </section>`
}

function renderSpotPage(item, ctx) {
 const spot = ctx.snap.spots[item.page.target.id]
 const filePath = ctx.fileBySlug.get(item.slug)
 const generatedAreas = ctx.eligibleByType.area
  .filter(a => spot.zonesInside.includes(a.page.target.zone))
 const primaryArea = generatedAreas[0] || null

 const crumbs = [
  {name: 'TABION', file: 'index.html'},
  {name: '후쿠오카 안내', file: ctx.hubFile}
 ]
 if (primaryArea) {
  crumbs.push({
   name: `${ZONE_KO[primaryArea.page.target.zone] || primaryArea.page.target.zone} 권역`,
   file: ctx.fileBySlug.get(primaryArea.slug)
  })
 }
 crumbs.push({name: spot.name})

 // Facility rows: 5 core rows (matching app facilityState) + confirmed extra rows
 const allRows = [
  ...spot.core.map(r => ({...r, isCore: true})),
  ...spot.extras.map(r => ({...r, isCore: false}))
 ]
 const dates = allRows.map(r => r.at).filter(Boolean).sort()
 if (spot.hours?.at) dates.push(spot.hours.at)
 for (const e of spot.exceptions || []) if (e.at) dates.push(e.at)
 dates.sort()
 const checkedDate = dates.at(-1) || ctx.snap.today
 const fieldDate = ctx.fieldDates.get(spot.id) || ''

 const tableRowsHtml = allRows.map(r => {
  const label = FAC_LABELS[r.key] || r.key
  const bcls = badgeClassForState(r.state)
  const badgeClass = bcls ? `badge ${bcls}` : 'badge'
  const accessBadge = r.access === 'women_only' ? ' <span class="badge cond">여성 전용</span>' : ''
  const itemFieldAt = ctx.fieldDates.get(`${spot.id}.${r.key}`)
  const dateText = r.at
   ? `${esc(r.at)}${itemFieldAt ? ` · 현장 확인 ${esc(itemFieldAt)}` : ''}`
   : '확인일 없음'
  const srcHtml = r.source
   ? `<a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(r.source))} 공식 안내</a>`
   : '출처 없음'
  const noteText = r.note || (r.state === '미확인' ? '공식 안내에서 확인되지 않았어요.' : '세부 조건 안내 없음')
  const coreAttr = r.isCore ? ` data-fac-key="${esc(r.key)}" data-fac-state="${esc(r.state)}"` : ''
  return `<tr${coreAttr}>
   <th scope="row">${esc(label)}</th>
   <td class="cell-state"><span class="badges"><span class="${badgeClass}">${esc(r.state)}</span>${accessBadge}</span></td>
   <td data-label="조건·안내">${esc(noteText)}</td>
   <td data-label="확인일·출처">${dateText} · ${srcHtml}</td>
  </tr>`
 }).join('')

 // Same-day needs: food, verified baby shops, rain alternatives
 const renderFoodItems = list => list.map(f => `<li class="item-meta"><strong>${esc(f.name)}</strong>${f.floor ? ` (${esc(f.floor)})` : ''} · ${esc(f.note)} · <a href="${esc(f.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(f.source))} 출처</a> (${esc(f.at)})</li>`).join('')
 const renderNearbyFoodItems = list => list.map(v => {
  const vFile = ctx.spotFileById.get(v.id)
  const head = vFile
   ? `<a href="${esc(relHref(filePath, vFile))}">${esc(v.name)} 시설 안내</a>`
   : `<strong>${esc(v.name)}</strong>`
  const sampleText = v.samples.map(s => s.name + (s.floor ? `(${s.floor})` : '')).join(', ')
  return `<li class="item-meta">${head} (직선 약 ${v.km}km · 어린이 메뉴 확인 식당 ${v.count}곳: ${esc(sampleText)})</li>`
 }).join('')

 let foodHtml = ''
 if (spot.kidsMenuHere.length) {
  const shown = spot.kidsMenuHere.slice(0, 5)
  const summary = spot.kidsMenuHere.length > shown.length
   ? `같은 건물 안에서 어린이 메뉴가 공식 안내된 식당 중 ${shown.length}곳입니다(총 ${spot.kidsMenuHere.length}곳).`
   : `같은 건물 안에서 어린이 메뉴가 공식 안내된 식당 ${spot.kidsMenuHere.length}곳입니다.`
  const extraParts = []
  if (spot.otherFoodHere.length) {
   extraParts.push(`<p class="item-meta">아동 동반 조건 확인 매장(어린이 메뉴 미확인): ${spot.otherFoodHere.length}곳</p><ul class="link-list">${renderFoodItems(spot.otherFoodHere)}</ul>`)
  }
  if (spot.bringHere.length) {
   extraParts.push(`<p class="item-meta">관내 지참 음식 공간(식당 아님):</p><ul class="link-list">${renderFoodItems(spot.bringHere)}</ul>`)
  }
  foodHtml = `<div class="card">
   <h3>관내 확인 식당 (${spot.kidsMenuHere.length}곳)</h3>
   <p class="item-meta">${esc(summary)}</p>
   <ul class="link-list">${renderFoodItems(shown)}</ul>
   ${extraParts.join('')}
  </div>`
 } else if (spot.bringHere.length) {
  foodHtml = `<div class="card">
   <h3>관내 지참 음식 공간</h3>
   <p class="item-meta">${esc(spot.name)}에는 등록된 관내 어린이 메뉴 식당이 없으며, 아래 공간에서 가져온 음식을 먹을 수 있습니다.</p>
   <ul class="link-list">${renderFoodItems(spot.bringHere)}</ul>
   ${spot.nearbyFoodVenues.length ? `<p class="item-meta">다른 건물의 어린이 메뉴 확인 식당 (직선거리순, 실제 이동 거리와 다를 수 있어요):</p><ul class="link-list">${renderNearbyFoodItems(spot.nearbyFoodVenues)}</ul>` : ''}
  </div>`
 } else if (spot.nearbyFoodVenues.length) {
  foodHtml = `<div class="card">
   <h3>다른 건물의 확인 식당 (직선거리순)</h3>
   <p class="item-meta">${esc(spot.name)}에는 등록된 관내 어린이 메뉴 식당이 없어 직선거리순으로 확인된 다른 건물의 어린이 메뉴 식당을 함께 적었습니다(실제 이동 거리와 다를 수 있어요).</p>
   <ul class="link-list">${renderNearbyFoodItems(spot.nearbyFoodVenues)}</ul>
  </div>`
 }

 const shopsHtml = `<div class="card">
  <h3>확인된 유아용품 매장 (직선거리순)</h3>
  <p class="item-meta">공식 매장 안내에서 유아용품 취급과 운영시간이 확인된 매장을 직선거리순으로 보여줍니다. 실제 이동 거리와 기저귀·분유 등 개별 품목 취급·재고는 매장 안내나 현장에서 확인하세요.</p>
  <ul class="link-list">
   ${spot.nearShops.map(s => `<li class="item-meta"><strong>${esc(s.name)}</strong> (직선 약 ${s.km}km) · 평일 ${esc(s.weekday)}, 주말 ${esc(s.weekend)} · <a href="${esc(s.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(s.source))} 매장 안내</a> (${esc(s.at)})</li>`).join('')}
  </ul>
 </div>`

 const rainShown = spot.rainAlts
  .filter(a => ctx.spotFileById.has(a.id))
  .slice(0, 3)
 const rainHtml = `<div class="card">
  <h3>비 올 때 참고할 다른 실내 안내 장소</h3>
  <p class="item-meta">${spot.indoor ? `${esc(spot.name)} 자체도 실내 시설이며, 일정에 따라 참고할 수 있는 다른 실내 안내 장소를 직선거리순으로 모았습니다(실제 이동 거리·시간은 다를 수 있어요).` : '비가 올 때 참고할 수 있는 다른 실내 안내 장소를 직선거리순으로 모았습니다(실제 이동 거리·시간은 다를 수 있어요).'}</p>
  <ul class="link-list">
   ${rainShown.map(a => `<li class="item-meta"><a href="${esc(relHref(filePath, ctx.spotFileById.get(a.id)))}">${esc(a.name)} 시설 안내</a> (직선 약 ${a.km}km · 수유실 ${esc(a.nursing)}, 교환대 ${esc(a.changing)})</li>`).join('')}
  </ul>
 </div>`

 // Lateral links: 3~5 spots in same area / closest generated spots
 const otherSpots = ctx.eligibleByType.spot
  .filter(s => s.page.target.id !== spot.id)
  .map(s => {
   const other = ctx.snap.spots[s.page.target.id]
   const sharedZone = other.zonesInside.some(z => spot.zonesInside.includes(z))
   const km = spot.distToAll[other.id] ?? 99
   return {item: s, other, sharedZone, km}
  })
  .sort((a, b) => Number(b.sharedZone) - Number(a.sharedZone) || a.km - b.km)
 const lateralCount = Math.min(4, otherSpots.length)
 const lateralSpots = otherSpots.slice(0, lateralCount)

 // Cross links: conditions & days containing this spot
 const relatedFors = ctx.eligibleByType.for.filter(f => (ctx.evalRes.snap.filters[f.page.target.filter] || []).includes(spot.id))
 const relatedDays = ctx.eligibleByType.day.filter(d => (ctx.evalRes.snap.days[d.slug]?.stops || []).includes(spot.id))

 const crossLinksHtml = []
 for (const a of generatedAreas) {
  crossLinksHtml.push(`<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(a.slug)))}">${esc(a.title)}</a><span class="item-meta">상위 권역 안내</span></li>`)
 }
 for (const f of relatedFors) {
  crossLinksHtml.push(`<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(f.slug)))}">${esc(f.title)}</a><span class="item-meta">이 장소가 포함된 조건 모음</span></li>`)
 }
 for (const d of relatedDays) {
  crossLinksHtml.push(`<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(d.slug)))}">${esc(d.title)}</a><span class="item-meta">이 장소가 포함된 하루 예시</span></li>`)
 }
 if (ctx.hubFile) {
  crossLinksHtml.push(`<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.hubFile))}">후쿠오카 아이 동반 시설·일정 안내 허브</a><span class="item-meta">전체 지역·장소·조건·하루 보기</span></li>`)
 }

 const bodyHtml = `
 <section class="sec">
  <h2>확인된 아이 동반 시설 표</h2>
  <p class="sec-sub">각 항목의 상태는 TABION 앱의 시설 판정과 같으며, 확인되지 않은 항목은 미확인으로 그대로 적습니다.</p>
  <table class="data-table">
   <caption>${esc(spot.name)} 시설별 이용 가능 여부, 조건, 확인일 및 공식 출처</caption>
   <thead>
    <tr><th scope="col">항목</th><th scope="col">상태</th><th scope="col">조건·안내</th><th scope="col">확인일·공식 출처</th></tr>
   </thead>
   <tbody>${tableRowsHtml}</tbody>
  </table>
 </section>
 ${renderHoursAndClosures(spot)}
 <section class="sec">
  <h2>같은 날 이어지는 필요</h2>
  <div class="card-grid three">
   ${foodHtml}
   ${shopsHtml}
   ${rainHtml}
  </div>
 </section>
 <section class="sec">
  <h2>다른 상세 안내 장소</h2>
  <p class="sec-sub">같은 권역 또는 직선거리순으로 정리된 다른 상세 안내 장소입니다(지도상 직선거리 기준이며 실제 이동 거리와 다를 수 있어요).</p>
  <ul class="link-list two">
   ${lateralSpots.map(({item: s, other, sharedZone, km}) => `<li class="link-item">
    <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(s.slug)))}">${esc(other.name)} 아이 동반 시설 안내</a>
    <span class="item-meta">${sharedZone ? '같은 권역' : '다른 권역'} · 직선 약 ${km}km · 수유실 ${esc(other.core.find(x => x.key === 'n')?.state || '미확인')}, 교환대 ${esc(other.core.find(x => x.key === 'd')?.state || '미확인')}</span>
   </li>`).join('')}
  </ul>
 </section>
 <section class="sec">
  <h2>이 장소가 들어간 조건·하루 및 상위 안내</h2>
  <ul class="link-list two">${crossLinksHtml.join('')}</ul>
 </section>`

 // TouristAttraction JSON-LD: verified name, address, geo only. No ratings, reviews, or prices.
 const attractionLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: spot.name
 }
 if (spot.jaName) attractionLd.alternateName = spot.jaName
 if (spot.address) {
  attractionLd.address = {
   '@type': 'PostalAddress',
   streetAddress: spot.address,
   addressCountry: 'JP'
  }
 }
 if (Array.isArray(spot.point) && spot.point.length === 2) {
  attractionLd.geo = {
   '@type': 'GeoCoordinates',
   latitude: spot.point[0],
   longitude: spot.point[1]
  }
 }
 if (ctx.origin) attractionLd.url = ctx.origin + pageUrlPath(filePath)

 return {
  filePath,
  lastMod: checkedDate,
  html: layoutHtml({
   filePath,
   title: item.title,
   description: item.page.description,
   h1: item.title,
   intro: item.page.intro,
   checkedDate,
   fieldDate,
   crumbs,
   bodyHtml,
   extraLd: [attractionLd],
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html',
   entry: `&with=${item.page.target.id}`
  })
 }
}

function renderAreaPage(item, ctx) {
 const zone = item.page.target.zone
 const zData = ctx.snap.zones[zone]
 const zoneKo = ZONE_KO[zone] || zone
 const filePath = ctx.fileBySlug.get(item.slug)

 const crumbs = [
  {name: 'TABION', file: 'index.html'},
  {name: '후쿠오카 안내', file: ctx.hubFile},
  {name: `${zoneKo} 권역`}
 ]

 const generatedSpotsHere = ctx.eligibleByType.spot
  .filter(s => (zData.inside || []).some(p => p.id === s.page.target.id))
 const generatedSpotIds = new Set(generatedSpotsHere.map(s => s.page.target.id))
 const otherRegistered = zData.inside.filter(p => !generatedSpotIds.has(p.id))

 const relatedDays = ctx.eligibleByType.day.filter(d => {
  const stops = ctx.evalRes.snap.days[d.slug]?.stops || []
  const insideIds = new Set(zData.inside.map(p => p.id))
  return d.page.target.base === `zone:${zone}` || stops.some(id => insideIds.has(id))
 })
 const otherAreas = ctx.eligibleByType.area.filter(a => a.slug !== item.slug)
 const shopsList = zData.shopsInZone.length ? zData.shopsInZone : zData.nearestShops

 const dates = [ctx.snap.today]
 for (const s of shopsList) if (s.at) dates.push(s.at)
 for (const group of [zData.kidsMenuByVenue, zData.otherFoodByVenue, zData.bringByVenue]) {
  for (const v of group) for (const f of v.items) if (f.at) dates.push(f.at)
 }
 const checkedDate = dates.sort().at(-1) || ctx.snap.today

 const renderVenueCards = list => `<div class="card-grid">${list.map(v => {
  const vFile = ctx.spotFileById.get(v.id)
  const head = vFile
   ? `<a class="card-link" href="${esc(relHref(filePath, vFile))}">${esc(v.name)} (${v.count}곳)</a>`
   : `<h3>${esc(v.name)} (${v.count}곳)</h3>`
  return `<div class="card">${head}<ul class="link-list">${v.items.map(f => `<li class="item-meta"><strong>${esc(f.name)}</strong>${f.floor ? ` (${esc(f.floor)})` : ''} · ${esc(f.note)} · <a href="${esc(f.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(f.source))} 출처</a> (${esc(f.at)})</li>`).join('')}</ul></div>`
 }).join('')}</div>`

 const bodyHtml = `
 <section class="sec">
  <h2>${esc(zoneKo)} 권역 상세 안내 장소 (${generatedSpotsHere.length}곳)</h2>
  <p class="sec-sub">반경 ${zData.radius}km 안에서 공식 시설 항목과 한국어 안내 기준을 채운 방문지입니다.</p>
  <ul class="link-list two">
   ${generatedSpotsHere.map(s => {
    const sp = ctx.snap.spots[s.page.target.id]
    const nSt = sp.core.find(x => x.key === 'n')?.state || '미확인'
    const dSt = sp.core.find(x => x.key === 'd')?.state || '미확인'
    const sSt = sp.core.find(x => x.key === 's')?.state || '미확인'
    return `<li class="link-item">
     <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(s.slug)))}">${esc(sp.name)} 아이 동반 시설 안내</a>
     <span class="item-meta">수유실 ${esc(nSt)} · 교환대 ${esc(dSt)} · 유모차 대여 ${esc(sSt)}</span>
    </li>`
   }).join('')}
  </ul>
  ${otherRegistered.length ? `<p class="sec-sub">그 밖에 반경 안에 등록된 방문지 ${otherRegistered.length}곳(${esc(otherRegistered.slice(0, 6).map(p => p.name).join(', '))}${otherRegistered.length > 6 ? ' 등' : ''})은 항목 보강 전이라 앱에서 확인하는 편이 정확합니다.</p>` : ''}
 </section>
 <section class="sec">
  <h2>권역 안 확인 식당</h2>
  <p class="sec-sub">공식 안내에서 어린이 메뉴가 확인된 건물 안 식당 현황입니다.</p>
  ${zData.kidsMenuByVenue.length
   ? renderVenueCards(zData.kidsMenuByVenue)
   : `<p class="sec-sub">${esc(zoneKo)} 권역 반경 안에는 아직 어린이 메뉴가 개별 등록된 건물 식당이 없어 인접 권역 식당이나 앱의 식사 찾기를 이용하세요.</p>`}
  ${zData.otherFoodByVenue.length
   ? `<h3>어린이 의자 등 아동 동반 조건 확인 매장 (어린이 메뉴 미확인)</h3>${renderVenueCards(zData.otherFoodByVenue)}`
   : ''}
  ${zData.bringByVenue.length
   ? `<h3>권역 안 지참 음식 공간 (식당 아님)</h3>${renderVenueCards(zData.bringByVenue)}`
   : ''}
 </section>
 <section class="sec">
  <h2>확인된 유아용품 매장</h2>
  <p class="sec-sub">${zData.shopsInZone.length ? `${esc(zoneKo)} 반경 ${zData.radius}km 안에서 공식 매장 안내로 유아용품 취급과 운영시간이 확인된 매장입니다.` : `${esc(zoneKo)} 반경 안 매장이 적어 확인된 유아용품 매장을 중심 기준 직선거리순으로 안내합니다.`} 개별 품목의 판매 여부와 재고·사이즈는 확인하지 않았으므로 매장에 직접 확인하세요.</p>
  <ul class="link-list two">
   ${shopsList.map(s => `<li class="link-item"><strong>${esc(s.name)}</strong><span class="item-meta">중심에서 직선 약 ${s.km}km · 평일 ${esc(s.weekday)}, 주말 ${esc(s.weekend)} · <a href="${esc(s.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(s.source))} 매장 안내</a> (${esc(s.at)})</span></li>`).join('')}
  </ul>
 </section>
 <section class="sec">
  <h2>관련 하루 예시와 다른 안내</h2>
  <ul class="link-list two">
   ${relatedDays.map(d => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(d.slug)))}">${esc(d.title)}</a><span class="item-meta">이 권역과 이어지는 계산 일정</span></li>`).join('')}
   ${otherAreas.map(a => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(a.slug)))}">${esc(a.title)}</a><span class="item-meta">다른 권역 안내</span></li>`).join('')}
   ${ctx.eligibleByType.for.slice(0, 2).map(f => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(f.slug)))}">${esc(f.title)}</a><span class="item-meta">조건별 장소 모음</span></li>`).join('')}
  </ul>
 </section>`

 return {
  filePath,
  lastMod: checkedDate,
  html: layoutHtml({
   filePath,
   title: item.title,
   description: item.page.description,
   h1: item.title,
   intro: item.page.intro,
   checkedDate,
   fieldDate: '',
   crumbs,
   bodyHtml,
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html',
   entry: `&near=${item.page.target.zone}`
  })
 }
}

function renderForPage(item, ctx) {
 const filter = item.page.target.filter
 const fData = ctx.snap.forDetails[filter]
 const def = FOR_DEFINITIONS[filter]
 const filePath = ctx.fileBySlug.get(item.slug)

 const crumbs = [
  {name: 'TABION', file: 'index.html'},
  {name: '후쿠오카 안내', file: ctx.hubFile},
  {name: item.title}
 ]

 const allItems = [...fData.open, ...fData.cond]
 const checkedDate = allItems.map(x => x.at).filter(Boolean).sort().at(-1) || ctx.snap.today

 const renderGroupList = (rows, groupKind) => {
  if (!rows.length) {
   return `<p class="sec-sub">이 조건에서는 조건 있음 항목을 별도로 포함하지 않았습니다.</p>`
  }
  return `<ul class="link-list" data-for-group="${esc(groupKind)}">
   ${rows.map(r => {
    const sFile = ctx.spotFileById.get(r.id)
    const nameHtml = sFile
     ? `<a class="dest" href="${esc(relHref(filePath, sFile))}">${esc(r.name)} 아이 동반 시설 안내</a>`
     : `<strong>${esc(r.name)}</strong>`
    const bcls = badgeClassForState(r.status)
    const srcHtml = r.source
     ? ` · <a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">${esc(sourceDomain(r.source))} 공식 안내</a>`
     : ''
    const atHtml = r.at ? ` (${esc(r.at)})` : ''
    return `<li class="link-item" data-place-status="${esc(r.status)}">
     <div class="badges">${nameHtml}<span class="badge ${bcls}">${esc(r.status)}</span></div>
     <p class="item-meta">${esc(r.note)}${srcHtml}${atHtml}</p>
    </li>`
   }).join('')}
  </ul>`
 }

 const otherFors = ctx.eligibleByType.for.filter(f => f.slug !== item.slug)
 const bodyHtml = `
 <section class="sec">
  <h2>이 조건의 뜻과 구분 기준</h2>
  <p>${esc(def.meaning)}</p>
  <p class="sec-sub">${esc(def.separation)}</p>
 </section>
 <section class="sec">
  <h2>이용 가능으로 확인된 곳 (${fData.open.length}곳)</h2>
  <p class="sec-sub">공식 안내에서 이용 가능 상태로 확인된 장소만 모았습니다. 조건 있음이나 미확인 장소는 아래에 따로 나누거나 제외했습니다.</p>
  ${renderGroupList(fData.open, 'open')}
 </section>
 ${fData.cond.length ? `<section class="sec">
  <h2>조건이 붙는 곳 (${fData.cond.length}곳)</h2>
  <p class="sec-sub">시설은 확인됐지만 여성 전용, 안내소 신청, 구역 한정, 보증금·연령 제한 같은 조건이 있어 방문 전에 확인해야 합니다.</p>
  ${renderGroupList(fData.cond, 'cond')}
 </section>` : ''}
 <section class="sec">
  <h2>다른 조건 모음과 권역·하루 안내</h2>
  <ul class="link-list two">
   ${otherFors.map(f => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(f.slug)))}">${esc(f.title)}</a><span class="item-meta">다른 조건 모음</span></li>`).join('')}
   ${ctx.eligibleByType.area.map(a => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(a.slug)))}">${esc(a.title)}</a><span class="item-meta">권역별 시설 안내</span></li>`).join('')}
   ${ctx.eligibleByType.day.map(d => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(d.slug)))}">${esc(d.title)}</a><span class="item-meta">하루 일정 예시</span></li>`).join('')}
  </ul>
 </section>`

 return {
  filePath,
  lastMod: checkedDate,
  html: layoutHtml({
   filePath,
   title: item.title,
   description: item.page.description,
   h1: item.title,
   intro: item.page.intro,
   checkedDate,
   fieldDate: '',
   crumbs,
   bodyHtml,
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html',
   entry: `&need=${NEED_BY_FILTER[item.page.target.filter]}`
  })
 }
}

function renderDayPage(item, ctx) {
 const d = ctx.snap.days[item.slug]
 const t = d.target
 const filePath = ctx.fileBySlug.get(item.slug)
 const zoneKey = (t.base || '').replace(/^zone:/, '')
 const zoneKo = ZONE_KO[zoneKey] || d.baseName || zoneKey
 const ageKo = AGE_KO[t.age] || `${t.age}`
 const weatherKo = t.rain ? '비 오는 날 (실내 우선)' : '맑은 날'
 const napKo = t.napMin ? `${d.napAt}부터 ${t.napMin}분 숙소 낮잠` : '낮잠 복귀 없음'
 const dateLabel = `${formatDateKo(t.date)} (${DAY_KO[d.weekday]}요일)`

 const crumbs = [
  {name: 'TABION', file: 'index.html'},
  {name: '후쿠오카 안내', file: ctx.hubFile},
  {name: item.title}
 ]

 const stepsHtml = []
 stepsHtml.push(`<li class="step">
  <div class="step-time">${esc(d.start)} 출발</div>
  <p><strong>${esc(zoneKo)} 근처 숙소 가정</strong>에서 일정을 시작합니다.</p>
 </li>`)

 for (let i = 0; i < d.rows.length; i++) {
  if (d.rest && d.rest.after === i) {
   const backLeg = d.rest.leg
    ? `숙소 복귀 이동 ${d.rest.leg.walking ? '도보' : '대중교통'} 약 ${d.rest.leg.min}분(${d.rest.leg.km}km) 뒤 `
    : ''
   stepsHtml.push(`<li class="step step-rest">
    <div class="step-time">${esc(d.rest.at)} ~ ${esc(d.rest.end)} 숙소 낮잠</div>
    <p>${esc(backLeg)}${esc(zoneKo)} 근처 숙소에서 ${t.napMin}분 쉽니다.</p>
   </li>`)
  }
  const row = d.rows[i]
  const sFile = ctx.spotFileById.get(row.id)
  const legText = !row.leg || (row.leg.min === 0 && row.leg.km === 0)
   ? `출발지 인접 (${zoneKo} 권역 내)`
   : `${row.leg.walking ? '도보' : '대중교통'} 약 ${row.leg.min}분(${row.leg.km}km${row.leg.via ? ' · ' + row.leg.via : ''})`
  const headHtml = sFile
   ? `<a class="card-link" href="${esc(relHref(filePath, sFile))}">${esc(row.name)} 시설 안내</a>`
   : `<strong>${esc(row.name)}</strong>`
  const metaParts = [
   `체류 약 ${row.stayMin}분`,
   row.window ? `통상 운영 ${row.window}` : '',
   row.lastMin ? `마감 ${row.lastMin}분 전 입장 종료` : '',
   `수유실 ${row.nursing}`,
   `교환대 ${row.changing}`
  ].filter(Boolean)
  stepsHtml.push(`<li class="step">
   <div class="step-time">${esc(row.arrive)} ~ ${esc(row.leave)}</div>
   ${headHtml}
   <p class="item-meta">이동: ${esc(legText)}</p>
   <p class="item-meta">${esc(metaParts.join(' · '))}</p>
  </li>`)
 }

 if (d.rest && d.rest.after === d.rows.length) {
  stepsHtml.push(`<li class="step step-rest">
   <div class="step-time">${esc(d.rest.at)} ~ ${esc(d.rest.end)} 숙소 낮잠</div>
   <p>${esc(zoneKo)} 근처 숙소에서 ${t.napMin}분 쉽니다.</p>
  </li>`)
 }

 const homeLegText = d.home
  ? `${d.home.walking ? '도보' : '대중교통'} 약 ${d.home.min}분(${d.home.km}km)`
  : '인접 복귀'
 stepsHtml.push(`<li class="step">
  <div class="step-time">${esc(d.end)} 숙소 귀가</div>
  <p>마지막 장소에서 ${esc(homeLegText)} 이동해 ${esc(zoneKo)} 근처 숙소로 돌아옵니다.</p>
 </li>`)

 // Data-driven reasons explaining why recommend() and schedule() produced this order
 const reasonItems = []
 const walkLegs = d.rows.filter(r => r.leg?.walking && (r.leg.min > 0 || r.leg.km > 0))
 const transitLegs = d.rows.filter(r => r.leg && !r.leg.walking)
 if (t.rain) {
  reasonItems.push(`비 오는 날 조건이라 지붕 있는 실내 장소만 후보에 남겼고, ${d.rows.map(r => `${r.name}(${r.arrive}~${r.leave})`).join(' → ')} 순서로 연결해 비 노출을 줄였습니다.`)
 } else if (t.age === 0) {
  reasonItems.push(`0~1세 아기 일정은 이동 피로를 줄이기 위해 ${zoneKo} 근처 오전 방문지(${d.rows.slice(0, d.rest ? d.rest.after : 2).map(r => r.name).join('·')})를 먼저 묶고 오후에는 한 곳만 배치했습니다.`)
 } else {
  reasonItems.push(`${ageKo} 맑은 날 기준으로 오전·오후에 각각 2곳씩 배정해 ${d.rows.map(r => r.name).join(' → ')} 네 곳을 고르게 돌도록 계산했습니다.`)
 }
 if (walkLegs.length && transitLegs.length) {
  reasonItems.push(`구간별 이동은 도보 ${walkLegs.length}구간(${walkLegs.map(r => `${r.name} ${r.leg.km}km`).join(', ')})과 대중교통 ${transitLegs.length}구간(${transitLegs.map(r => `${r.name} 약 ${r.leg.min}분`).join(', ')})을 섞어 무리한 장거리 이동을 피했습니다.`)
 } else if (walkLegs.length) {
  reasonItems.push(`방문지 간 이동이 모두 도보 구간(${walkLegs.map(r => `${r.name} ${r.leg.km}km`).join(', ')})으로 이어져 유모차나 아이 걸음으로 이동하기 좋습니다.`)
 } else if (transitLegs.length) {
  reasonItems.push(`권역을 넘는 이동은 대중교통 기준(${transitLegs.map(r => `${r.name} 약 ${r.leg.min}분`).join(', ')})으로 계산해 환승·대기 시간을 일정에 반영했습니다.`)
 }
 if (d.rest) {
  const before = d.rows.slice(0, d.rest.after).map(r => r.name).join('·')
  const after = d.rows.slice(d.rest.after).map(r => r.name).join('·')
  reasonItems.push(`${d.napAt} 숙소 낮잠 ${t.napMin}분을 지키려 왕복 ${d.napRoundTripLimit}분 이내 복귀 규칙을 적용해 오전에 ${before}, 낮잠 뒤 오후에 ${after}로 갈랐습니다.`)
 } else {
  reasonItems.push(`낮잠 복귀 없이 연속 이동하는 조건이라 ${d.start} 출발 뒤 ${d.rows.length}곳을 차례로 들르고 ${d.end}에 귀가합니다.`)
 }
 const specialChecks = d.rows.map(r => {
  const sp = ctx.snap.spots[r.id]
  if (!sp) return `${r.name}: 수유실 ${r.nursing}, 교환대 ${r.changing}`
  const condNotes = sp.core.filter(c => c.state === '조건 있음' || c.state === '없음').map(c => `${FAC_LABELS[c.key]} ${c.state}`)
  return `${r.name}(${r.window || '운영 확인'}${r.lastMin ? `, 마감 ${r.lastMin}분 전 입장 종료` : ''}${condNotes.length ? ` · ${condNotes.slice(0, 2).join(', ')}` : ''})`
 })
 reasonItems.push(`자료 확인일(${ctx.snap.today}) 기준 ${dateLabel}에는 공휴일·정기 휴관과 등록된 예외 휴관이 겹치지 않지만, 방문 전 최신 임시 휴관은 공식 안내와 앱에서 다시 확인하세요. 각 방문지 기준: ${specialChecks.join(' / ')}.`)

 const relatedArea = ctx.eligibleByType.area.find(a => a.page.target.zone === zoneKey)
 const otherDays = ctx.eligibleByType.day.filter(x => x.slug !== item.slug)
 const relatedFors = ctx.eligibleByType.for.filter(f => {
  const set = new Set(ctx.evalRes.snap.filters[f.page.target.filter] || [])
  return d.rows.some(r => set.has(r.id))
 })

 const bodyHtml = `
 <section class="sec">
  <h2>가정한 조건과 추정 안내</h2>
  <p class="warn-box">추정 안내: 아래 이동 시간, 체류 시간, 도착·출발 시각은 실측이 아닌 추정치이며 앱의 추천·시간표 계산 결과를 그대로 옮긴 예시입니다.</p>
  <dl class="kv">
   <div class="kv-row"><dt>가정한 숙소 지역</dt><dd>${esc(zoneKo)} 근처 숙소</dd></div>
   <div class="kv-row"><dt>아이 나이</dt><dd>${esc(ageKo)}</dd></div>
   <div class="kv-row"><dt>낮잠</dt><dd>${esc(napKo)}</dd></div>
   <div class="kv-row"><dt>날씨</dt><dd>${esc(weatherKo)}</dd></div>
   <div class="kv-row"><dt>기준 날짜</dt><dd>${esc(dateLabel)}</dd></div>
   <div class="kv-row"><dt>전체 흐름</dt><dd>${esc(d.start)} 출발 → ${d.rows.length}곳 방문 → ${esc(d.end)} 귀가</dd></div>
  </dl>
 </section>
 <section class="sec">
  <h2>계산된 하루 시간표 (추정)</h2>
  <p class="sec-sub">앱에서 날짜·숙소·낮잠 시각을 바꾸면 내 일정에 맞춰 다시 계산할 수 있습니다.</p>
  <ol class="steps">${stepsHtml.join('')}</ol>
 </section>
 <section class="sec">
  <h2>이 순서가 된 이유</h2>
  <ul class="reasons">${reasonItems.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
 </section>
 <section class="sec">
  <h2>함께 보면 좋은 권역·조건·다른 하루</h2>
  <ul class="link-list two">
   ${relatedArea ? `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(relatedArea.slug)))}">${esc(relatedArea.title)}</a><span class="item-meta">출발 권역 안내</span></li>` : ''}
   ${otherDays.map(x => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(x.slug)))}">${esc(x.title)}</a><span class="item-meta">다른 조건의 하루 예시</span></li>`).join('')}
   ${relatedFors.slice(0, 3).map(f => `<li class="link-item"><a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(f.slug)))}">${esc(f.title)}</a><span class="item-meta">포함된 장소와 연결된 조건 모음</span></li>`).join('')}
  </ul>
 </section>`

 return {
  filePath,
  lastMod: ctx.snap.today,
  html: layoutHtml({
   filePath,
   title: item.title,
   description: item.page.description,
   h1: item.title,
   intro: item.page.intro,
   checkedDate: ctx.snap.today,
   fieldDate: '',
   crumbs,
   bodyHtml,
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html',
   entry: '#p=' + encodeURIComponent(JSON.stringify({base: t.base, rain: t.rain, stops: d.rows.map(r => r.id)})),
   extraNotice: '이동과 체류 시간은 모두 추정치입니다.'
  })
 }
}

function renderHubPage(item, ctx) {
 const filePath = ctx.fileBySlug.get(item.slug)
 const crumbs = [
  {name: 'TABION', file: 'index.html'},
  {name: '후쿠오카 안내'}
 ]

 const bodyHtml = `
 <section class="sec">
  <h2>상태 표기 읽는 법</h2>
  <p class="sec-sub">모든 장소 안내는 앱의 시설 판정과 같은 네 가지 표기를 씁니다. 확인되지 않은 항목은 숨기지 않고 미확인으로 남깁니다.</p>
  <dl class="kv">
   <div class="kv-row"><dt><span class="badge ok">이용 가능</span></dt><dd>공식 안내에서 별도 이용 제한이나 사전 신청 절차 없이 이용할 수 있다고 확인된 시설입니다.</dd></div>
   <div class="kv-row"><dt><span class="badge cond">조건 있음</span></dt><dd>여성 전용, 안내소 사전 신청, 지정 구역, 보증금·연령 제한 등 이용 조건이 확인된 시설입니다.</dd></div>
   <div class="kv-row"><dt><span class="badge off">없음</span></dt><dd>공식 안내에서 제공하지 않거나 반입 불가로 확인된 항목입니다.</dd></div>
   <div class="kv-row"><dt><span class="badge">미확인</span></dt><dd>공식 안내에 내용이 없거나 출처 간 정보가 엇갈려 현장 확인이 필요한 항목입니다.</dd></div>
  </dl>
 </section>
 ${ctx.eligibleByType.area.length ? `<section class="sec">
  <h2>권역별 안내 (${ctx.eligibleByType.area.length}곳)</h2>
  <p class="sec-sub">반경 1.5km 안에서 상세 안내 기준을 채운 장소가 3곳 이상 모인 권역입니다.</p>
  <ul class="link-list two">
   ${ctx.eligibleByType.area.map(a => `<li class="link-item">
    <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(a.slug)))}">${esc(a.title)}</a>
    <span class="item-meta">${esc(a.page.description)}</span>
   </li>`).join('')}
  </ul>
 </section>` : ''}
 ${ctx.eligibleByType.for.length ? `<section class="sec">
  <h2>조건별 장소 모음 (${ctx.eligibleByType.for.length}개)</h2>
  <p class="sec-sub">비 오는 날, 수유실, 분유용 온수, 유모차 대여처럼 급하게 찾는 조건별로 모았습니다.</p>
  <ul class="link-list two">
   ${ctx.eligibleByType.for.map(f => `<li class="link-item">
    <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(f.slug)))}">${esc(f.title)}</a>
    <span class="item-meta">${esc(f.page.description)}</span>
   </li>`).join('')}
  </ul>
 </section>` : ''}
 ${ctx.eligibleByType.day.length ? `<section class="sec">
  <h2>하루 일정 예시 (${ctx.eligibleByType.day.length}개)</h2>
  <p class="sec-sub">숙소 권역, 아이 나이, 낮잠, 날씨를 가정해 앱의 추천과 시간표 계산으로 만든 예시입니다.</p>
  <ul class="link-list two">
   ${ctx.eligibleByType.day.map(d => `<li class="link-item">
    <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(d.slug)))}">${esc(d.title)}</a>
    <span class="item-meta">${esc(d.page.description)}</span>
   </li>`).join('')}
  </ul>
 </section>` : ''}
 ${ctx.eligibleByType.spot.length ? `<section class="sec">
  <h2>장소별 상세 안내 (${ctx.eligibleByType.spot.length}곳)</h2>
  <p class="sec-sub">공식 확인 항목 5개 이상과 한국어 설명 기준을 채운 후쿠오카 방문지입니다.</p>
  <ul class="link-list two">
   ${ctx.eligibleByType.spot.map(s => {
    const sp = ctx.snap.spots[s.page.target.id]
    const nSt = sp.core.find(x => x.key === 'n')?.state || '미확인'
    const dSt = sp.core.find(x => x.key === 'd')?.state || '미확인'
    const sSt = sp.core.find(x => x.key === 's')?.state || '미확인'
    return `<li class="link-item">
     <a class="dest" href="${esc(relHref(filePath, ctx.fileBySlug.get(s.slug)))}">${esc(sp.name)} 아이 동반 시설 안내</a>
     <span class="item-meta">수유실 ${esc(nSt)} · 교환대 ${esc(dSt)} · 유모차 대여 ${esc(sSt)}</span>
    </li>`
   }).join('')}
  </ul>
 </section>` : ''}`

 return {
  filePath,
  lastMod: ctx.snap.today,
  html: layoutHtml({
   filePath,
   title: item.title,
   description: item.page.description,
   h1: item.title,
   intro: item.page.intro,
   checkedDate: ctx.snap.today,
   fieldDate: '',
   crumbs,
   bodyHtml,
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html'
  })
 }
}

function renderRootLanding(ctx) {
 const filePath = 'index.html'
 const hubHref = ctx.hubFile ? relHref(filePath, ctx.hubFile) : './ko/fukuoka/'
 const crumbs = [{name: 'TABION'}]
 const intro = `후쿠오카 가족여행 중 아이와 함께 움직일 때 필요한 수유실, 기저귀 교환대, 분유용 온수, 유모차 대여, 휴관 규칙을 자바스크립트나 앱 설치 없이 정적 안내 문서로 바로 읽을 수 있습니다. 공식 안내로 검증된 ${ctx.eligibleByType.spot.length}개 장소와 ${ctx.eligibleByType.for.length}개 조건 모음, ${ctx.eligibleByType.day.length}개 하루 예시를 허브에서 한눈에 확인하고, 날짜별 일정 조정과 오프라인 지도는 TABION 웹앱에서 이어서 쓸 수 있습니다.`

 const bodyHtml = `
 <section class="sec">
  <h2>바로 들어가기</h2>
  <p class="sec-sub">먼저 정적 안내 허브에서 장소별 시설과 조건을 훑어보거나, 웹앱을 열어 내 여행 날짜와 숙소에 맞춘 시간표를 만들어 보세요.</p>
  <div class="card-grid">
   ${ctx.hubFile ? `<div class="card">
    <a class="card-link" href="${esc(hubHref)}">후쿠오카 아이 동반 시설·일정 안내 허브 열기</a>
    <p class="item-meta">권역 ${ctx.eligibleByType.area.length}곳, 장소 ${ctx.eligibleByType.spot.length}곳, 조건 모음 ${ctx.eligibleByType.for.length}개, 하루 예시 ${ctx.eligibleByType.day.length}개를 정적 문서로 바로 읽습니다.</p>
   </div>` : ''}
   <div class="card">
    <h3>안내 페이지와 웹앱의 역할 차이</h3>
    <p class="item-meta">정적 안내 페이지는 공식 출처와 확인일이 붙은 기준 자료를 빠르게 읽기 위한 화면입니다. 방문 날짜의 임시 휴관 반영, 숙소 기준 이동 계산, 오프라인 저장은 웹앱에서 동작합니다.</p>
   </div>
  </div>
 </section>`

 return {
  filePath,
  lastMod: ctx.snap.today,
  html: layoutHtml({
   filePath,
   title: 'TABION 후쿠오카 가족여행 정적 안내',
   description: '앱을 열지 않고도 후쿠오카 아이 동반 수유실, 기저귀 교환대, 유모차, 운영시간과 하루 예시를 읽을 수 있는 TABION 한국어 첫 화면입니다.',
   h1: 'TABION 후쿠오카 가족여행 안내',
   intro,
   checkedDate: ctx.snap.today,
   fieldDate: '',
   crumbs,
   bodyHtml,
   origin: ctx.origin,
   hubFile: ctx.hubFile,
   rootFile: 'index.html',
   appFile: 'app/index.html'
  })
 }
}

function buildSitemap(origin, renderedPages) {
 const urls = renderedPages.map(p => {
  const loc = origin + pageUrlPath(p.filePath)
  const lastmod = p.lastMod ? `\n  <lastmod>${esc(p.lastMod)}</lastmod>` : ''
  return ` <url>\n  <loc>${esc(loc)}</loc>${lastmod}\n </url>`
 }).join('\n')
 return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function generate(opts = {}) {
 const root = path.resolve(opts.root || '.')
 const outDir = path.resolve(opts.outDir || path.join(root, 'dist'))
 const site = opts.site ?? JSON.parse(fs.readFileSync(path.join(root, 'research', 'site.json'), 'utf8'))
 const origin = String(site.origin || '').trim().replace(/\/+$/, '')
 if (origin && !/^https?:\/\/[^/\s]+$/.test(origin)) {
  throw Error('Invalid site.origin in research/site.json: ' + origin)
 }

 const evalRes = evaluate(root, {pages: opts.pages, data: opts.data, today: opts.today})
 const eligible = evalRes.results.filter(r => r.approved === true && r.pass === true)
 const skipped = evalRes.results.filter(r => !(r.approved === true && r.pass === true))

 const eligibleByType = {hub: [], area: [], spot: [], for: [], day: []}
 const fileBySlug = new Map()
 const spotFileById = new Map()
 for (const r of eligible) {
  eligibleByType[r.type].push(r)
  const fp = pageFilePath(r.page)
  fileBySlug.set(r.slug, fp)
  if (r.type === 'spot') spotFileById.set(r.page.target.id, fp)
 }

 const hubItem = eligibleByType.hub[0] || null
 const hubFile = hubItem ? fileBySlug.get(hubItem.slug) : null

 const snap = extractAppSnapshot(root, {
  data: opts.data,
  today: opts.today,
  spotIds: eligibleByType.spot.map(s => s.page.target.id),
  dayTargets: eligibleByType.day.map(d => ({slug: d.slug, target: d.page.target}))
 })
 const fieldDates = loadApprovedFieldDates(root, opts.field)
 const assets = JSON.parse(fs.readFileSync(path.join(root, 'assets.json'), 'utf8'))

 // Clean recreate dist/
 fs.rmSync(outDir, {recursive: true, force: true})
 fs.mkdirSync(outDir, {recursive: true})

 const appFiles = copyAllowlistedApp(root, outDir)

 const cssPath = path.join(outDir, 'ko', 'fukuoka', 'guide.css')
 fs.mkdirSync(path.dirname(cssPath), {recursive: true})
 fs.writeFileSync(cssPath, buildCss(), 'utf8')

 const ctx = {
  root,
  outDir,
  origin,
  evalRes,
  eligible,
  eligibleByType,
  fileBySlug,
  spotFileById,
  hubFile,
  snap,
  fieldDates,
  assets
 }

 const rendered = []
 const writeHtml = pageObj => {
  const full = path.join(outDir, pageObj.filePath)
  fs.mkdirSync(path.dirname(full), {recursive: true})
  fs.writeFileSync(full, pageObj.html, 'utf8')
  rendered.push(pageObj)
 }

 writeHtml(renderRootLanding(ctx))
 if (hubItem) writeHtml(renderHubPage(hubItem, ctx))
 for (const a of eligibleByType.area) writeHtml(renderAreaPage(a, ctx))
 for (const s of eligibleByType.spot) writeHtml(renderSpotPage(s, ctx))
 for (const f of eligibleByType.for) writeHtml(renderForPage(f, ctx))
 for (const d of eligibleByType.day) writeHtml(renderDayPage(d, ctx))

 let sitemapWritten = false
 if (origin) {
  fs.writeFileSync(path.join(outDir, 'sitemap.xml'), buildSitemap(origin, rendered), 'utf8')
  sitemapWritten = true
 }

 return {
  outDir,
  origin,
  today: snap.today,
  appFiles,
  sitemapWritten,
  pages: rendered.map(p => ({filePath: p.filePath, urlPath: pageUrlPath(p.filePath), lastMod: p.lastMod})),
  eligible: eligible.map(r => ({type: r.type, slug: r.slug, filePath: fileBySlug.get(r.slug), title: r.title})),
  skipped: skipped.map(r => ({
   type: r.type,
   slug: r.slug,
   title: r.title,
   approved: r.approved,
   pass: r.pass,
   reasons: r.reasons.length ? r.reasons : (!r.approved ? ['approved: false'] : [])
  }))
 }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
 const res = generate({root: '.'})
 console.log(`Generated ${res.pages.length} HTML pages (${res.eligible.length} guide pages + root landing) and ${res.appFiles.length} app files into dist/`)
 console.log(`Origin: ${res.origin || '(empty -> noindex, no canonical, no sitemap)'}`)
 if (res.skipped.length) {
  console.log('Skipped:')
  for (const s of res.skipped) {
   console.log(` - [${s.type}] ${s.slug}: ${s.reasons.join('; ')}`)
  }
 }
}
