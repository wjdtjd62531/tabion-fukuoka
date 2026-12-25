// Verifies generated static guide pages, dist/app/ allowlist, origin modes,
// facilityState parity, link graph, similarity/uniqueness, expiration removal,
// JS-off layout (390/1440px), axe-core accessibility, and dist/app/ offline reload.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import vm from 'node:vm'
import {spawnSync} from 'node:child_process'
import {engine} from './engine.mjs'
import {generate, eligiblePhoto} from '../research/guide.mjs'

const ROOT = path.resolve('.')
const DIST = path.join(ROOT, 'dist')

const FORBIDDEN_APP = [
 /(^|\/)(research|tests|review)(\/|$)/i,
 /(^|\/)demo\.[^/]+$/i,
 /\.md$/i,
 /(^|\/)CLAUDE\.local\.md$/i
]
const VAGUE_ANCHORS = new Set(['여기', '자세히', '더보기', '클릭', '링크', '바로가기'])
const FORBIDDEN_LIVE = ['지금 영업 중', '현재 영업 중', '지금 열려']

function walkFiles(dir, base = '') {
 const out = []
 for (const entry of fs.readdirSync(path.join(dir, base), {withFileTypes: true})) {
  const rel = base ? `${base}/${entry.name}` : entry.name
  if (entry.isDirectory()) out.push(...walkFiles(dir, rel))
  else out.push(rel)
 }
 return out
}

function guideHtmlFiles(distDir) {
 return walkFiles(distDir).filter(f => f.endsWith('.html') && !f.startsWith('app/')).sort()
}

function decodeHtml(s) {
 return s
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
}

function stripTags(s) {
 return decodeHtml(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function resolveRelTarget(fromFile, href) {
 const clean = href.split('#')[0].split('?')[0]
 if (!clean) return fromFile
 assert.ok(!clean.startsWith('/'), `Non-relative internal href in ${fromFile}: ${href}`)
 const fromDir = path.posix.dirname(fromFile)
 const joined = path.posix.normalize(fromDir === '.' ? clean : path.posix.join(fromDir, clean))
 assert.ok(!joined.startsWith('..'), `Escaping href in ${fromFile}: ${href}`)
 if (joined === '.' || joined === './' || joined === '') return 'index.html'
 if (joined.endsWith('/')) return joined + 'index.html'
 return joined.replace(/^\.\//, '')
}

function checkCssTokens(cssText) {
 const css = cssText.replace(/\/\*[\s\S]*?\*\//g, '')
 assert.ok(!/@font-face/i.test(css), 'guide.css must use system fonts only (no @font-face)')
 const allowedColors = new Set([
  '#14253E', '#5B6673', '#135BB4', '#183854', '#FFFFFF', '#F6F8FC', '#D9E2ED',
  '#EAF3FF', '#E4EFFC', '#8A4B00', '#FFF4DF', '#B3261E', '#FDECEA',
  '#E6EBF2', '#A3AFBD', '#10161F', '#1A222E', '#313C4A', '#7FB4FF',
  '#28364B', '#2E3F58', '#F2B866', '#3A2B12', '#FF9C94', '#42201E'
 ])
 for (const [hex] of css.matchAll(/#[0-9a-f]{3,8}\b/gi)) {
  assert.ok(allowedColors.has(hex.toUpperCase()), `guide.css disallowed colour: ${hex}`)
 }
 const allowedSizes = new Set([12, 13, 15, 17, 20, 24, 30])
 const allowedWeights = new Set(['400', '600', '700'])
 const allowedRadii = new Set(['0', '8px', '12px', '20px', '999px'])
 const allowedSpaces = new Set([0, 4, 8, 12, 16, 24, 32])
 const allowedBreakpoints = new Set(['640', '1024', '1280'])
 const rootVars = Object.fromEntries([...css.matchAll(/(--[\w-]+):([^;]+)/g)].map(m => [m[1], m[2].trim()]))
 const flat = v => v.replace(/var\((--[\w-]+)\)/g, (_, k) => rootVars[k] ?? k)
 for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
  for (const part of body.split(';')) {
   const at = part.indexOf(':')
   if (at < 0) continue
   const key = part.slice(0, at).trim(), value = flat(part.slice(at + 1).trim())
   if (key === 'font-size') assert.ok(allowedSizes.has(parseFloat(value)), `guide.css font-size: ${value}`)
   if (key === 'font-weight') assert.ok(allowedWeights.has(value), `guide.css font-weight: ${value}`)
   if (key === 'line-height') assert.ok(['1.6', '1.35'].includes(value), `guide.css line-height: ${value}`)
   if (/^border(-\w+)*-radius$/.test(key)) {
    for (const v of value.split(/\s+/)) assert.ok(allowedRadii.has(v), `guide.css radius: ${value}`)
   }
   if (/^(padding|margin|gap|row-gap|column-gap)/.test(key)) {
    for (const [, n] of value.matchAll(/(-?[\d.]+)px/g)) {
     assert.ok(allowedSpaces.has(Math.abs(Number(n))), `guide.css space ${key}: ${value}`)
    }
   }
  }
 }
 for (const [, n] of css.matchAll(/@media[^{]*?-width:(\d+)px/g)) {
  assert.ok(allowedBreakpoints.has(n), `guide.css breakpoint: ${n}`)
 }
}

function ngrams(text, n = 3) {
 const compact = text.replace(/\s+/g, '')
 const set = new Set()
 for (let i = 0; i <= compact.length - n; i++) set.add(compact.slice(i, i + n))
 return set
}

function jaccard(a, b) {
 if (!a.size && !b.size) return 0
 let inter = 0
 for (const x of a) if (b.has(x)) inter++
 return inter / (a.size + b.size - inter)
}

// 1. Fresh generation into dist/ using current research/site.json (origin: "")
const res = generate({root: ROOT, outDir: DIST})
assert.equal(res.origin, '', 'research/site.json origin should start empty')
assert.equal(res.sitemapWritten, false)
assert.ok(!fs.existsSync(path.join(DIST, 'sitemap.xml')), 'sitemap.xml must not exist when origin is empty')

// 2. Verify dist/app/ allowlist against sw.js
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8')
const swLists = vm.runInNewContext(sw.split('const fresh=')[0] + ';({core, extras})')
const expectedApp = [...new Set([...swLists.core.filter(f => f !== './'), ...swLists.extras, 'sw.js'])].sort()
const actualApp = walkFiles(path.join(DIST, 'app')).sort()
assert.deepEqual(actualApp, expectedApp, 'dist/app/ must match sw.js core + extras + sw.js exactly')
for (const f of actualApp) {
 assert.ok(!FORBIDDEN_APP.some(rx => rx.test(f)), `Forbidden file in dist/app/: ${f}`)
}

// 3. Verify photo hook against assets.json
const assets = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets.json'), 'utf8'))
for (const id of ['hakata', 'canal', 'tower', 'art', 'museum', 'marine', 'science', 'aikuru', 'lalaport', 'faam']) {
 assert.equal(eligiblePhoto(id, assets), null, `Existing photo for ${id} is not self-taken commercial-ok`)
}
assert.ok(
 eligiblePhoto('hakata', [{file: 'own.webp', kind: 'photo', place: 'hakata', commercial: 'ok', ai_generated: false, self_taken: true}]),
 'eligiblePhoto should allow future self-taken commercial-ok photos'
)

// 4. CSS token verification
const cssText = fs.readFileSync(path.join(DIST, 'ko/fukuoka/guide.css'), 'utf8')
checkCssTokens(cssText)

// 5. Inspect all generated guide HTML pages
const htmlFiles = guideHtmlFiles(DIST)
assert.ok(htmlFiles.includes('index.html'), 'dist/index.html missing')
assert.ok(htmlFiles.includes('ko/fukuoka/index.html'), 'hub page missing')

const runEngine = engine(ROOT)
const engineTruth = JSON.parse(runEngine(`(()=>{
 const coreKeys = ['n','d','s','f','r']
 const spots = withPlan({...defaults, age: 0}, () =>
  Object.fromEntries(Object.values(db).map(p => [p.id, {
   name: p.names[1],
   address: p.address || '',
   point: p.point,
   fac: Object.fromEntries(coreKeys.map(k => [k, tr(facilityState(p, k))]))
  }]))
 )
 const allNames = [...new Set([
  ...Object.values(db).map(p => p.names[1]),
  ...Object.values(evidence.zones.stays).map(s => s.split('|')[1]),
  '후쿠오카', '하카타', '텐진', '모모치'
 ])].filter(Boolean).sort((a, b) => b.length - a.length)
 return JSON.stringify({spots, allNames})
})()`))

const titles = new Map(), descs = new Map(), h1s = new Map(), intros = new Map()
const adj = new Map(htmlFiles.map(f => [f, new Set()]))
const incoming = new Map(htmlFiles.map(f => [f, 0]))
const brokenLinks = []
const strippedBodies = new Map()
const uniqueProseLengths = new Map()

const BOILERPLATE = [
 '이 안내의 시설 정보는 공식 안내에서 확인한 자료이며 현장 확인은 아닙니다.',
 '이동과 체류 시간은 모두 추정치입니다.',
 'TABION 앱에서 오늘 운영·일정 확인하기',
 '이 장소를 넣어 일정 만들기',
 '이 지역에 묵는다고 보고 일정 만들기',
 '지금 갈 수 있는 곳 찾기',
 '이 하루를 앱에서 보기',
 '확인된 아이 동반 시설 표',
 '각 항목의 상태는 TABION 앱의 시설 판정과 같으며, 확인되지 않은 항목은 미확인으로 그대로 적습니다.',
 '통상 이용시간과 휴관 규칙',
 '방문 날짜의 실제 운영 여부와 임시 휴관은 TABION 앱에서 확인하세요.',
 '같은 날 이어지는 필요',
 '가까운 확인 유아용품 매장',
 '확인된 유아용품 매장 (직선거리순)',
 '기저귀·분유·물티슈 등을 살 수 있는 공식 운영시간 확인 매장입니다.',
 '공식 매장 안내에서 유아용품 취급과 운영시간이 확인된 매장을 직선거리순으로 보여줍니다. 실제 이동 거리와 기저귀·분유 등 개별 품목 취급·재고는 매장 안내나 현장에서 확인하세요.',
 '비 올 때 대안 실내 장소',
 '비 올 때 참고할 다른 실내 안내 장소',
 '같은 지역·가까운 안내 장소',
 '다른 상세 안내 장소',
 '이 장소가 들어간 조건·하루 및 상위 안내',
 '이 조건의 뜻과 구분 기준',
 '이용 가능으로 확인된 곳',
 '조건이 붙는 곳',
 '다른 조건 모음과 권역·하루 안내',
 '가정한 조건과 추정 안내',
 '계산된 하루 시간표 (추정)',
 '이 순서가 된 이유',
 '함께 보면 좋은 권역·조건·다른 하루',
 '상태 표기 읽는 법',
 '권역별 안내',
 '조건별 장소 모음',
 '하루 일정 예시',
 '장소별 상세 안내',
 '바로 들어가기'
]

for (const file of htmlFiles) {
 const html = fs.readFileSync(path.join(DIST, file), 'utf8')
 assert.ok(/<html lang="ko">/i.test(html), `${file}: missing html lang=ko`)
 assert.ok(/<meta name="robots" content="noindex">/i.test(html), `${file}: missing noindex when origin is empty`)
 assert.ok(!/rel="canonical"/i.test(html), `${file}: canonical must be omitted when origin is empty`)
 assert.ok(!/property="og:url"/i.test(html), `${file}: og:url must be omitted when origin is empty`)
 assert.ok(!/hreflang=/i.test(html), `${file}: hreflang must not be emitted`)
 assert.ok(!/<img\b/i.test(html), `${file}: must not include photos right now`)
 assert.ok(!/\bon[a-z]+\s*=/i.test(html), `${file}: inline event handler forbidden`)
 // Executable scripts forbidden (only application/ld+json allowed)
 for (const m of html.matchAll(/<script\b([^>]*)>/gi)) {
  assert.ok(/type="application\/ld\+json"/i.test(m[1]), `${file}: executable script tag forbidden`)
 }
 // Single h1, single primary CTA
 const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)]
 assert.equal(h1Matches.length, 1, `${file}: expected exactly 1 h1`)
 const primaryMatches = [...html.matchAll(/class="primary"/g)]
 assert.equal(primaryMatches.length, 1, `${file}: expected exactly 1 primary button`)

 // Disclaimer once, no forbidden live phrases, no field check date when field.json is empty
 const discCount = html.split('공식 안내에서 확인한 자료이며 현장 확인은 아닙니다.').length - 1
 assert.equal(discCount, 1, `${file}: disclaimer must appear exactly once (found ${discCount})`)
 for (const phrase of FORBIDDEN_LIVE) {
  assert.ok(!html.includes(phrase), `${file}: forbidden live phrase "${phrase}"`)
 }
 assert.ok(!html.includes('현장 확인일:'), `${file}: field check date must not appear when field.json is empty`)

 // Unique title, description, h1, intro
 const title = decodeHtml((html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '').trim())
 const desc = decodeHtml((html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || '').trim())
 const h1 = stripTags(h1Matches[0][1])
 const intro = stripTags(html.match(/<p class="intro">([\s\S]*?)<\/p>/i)?.[1] || '')
 assert.ok(title && desc && h1 && intro, `${file}: missing title/description/h1/intro`)
 assert.ok(!titles.has(title), `Duplicate title: ${title} (${titles.get(title)} vs ${file})`)
 assert.ok(!descs.has(desc), `Duplicate description: ${desc} (${descs.get(desc)} vs ${file})`)
 assert.ok(!h1s.has(h1), `Duplicate h1: ${h1} (${h1s.get(h1)} vs ${file})`)
 assert.ok(!intros.has(intro), `Duplicate intro (${intros.get(intro)} vs ${file})`)
 titles.set(title, file); descs.set(desc, file); h1s.set(h1, file); intros.set(intro, file)

 // JSON-LD validation
 const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(m => JSON.parse(m[1]))
 assert.ok(ldBlocks.some(x => x['@type'] === 'BreadcrumbList'), `${file}: missing BreadcrumbList JSON-LD`)
 if (file.startsWith('ko/fukuoka/spot/')) {
  const spotId = file.split('/')[3]
  const ta = ldBlocks.find(x => x['@type'] === 'TouristAttraction')
  assert.ok(ta, `${file}: missing TouristAttraction JSON-LD`)
  const truth = engineTruth.spots[spotId]
  assert.equal(ta.name, truth.name, `${file}: TouristAttraction name mismatch`)
  if (truth.address) assert.equal(ta.address?.streetAddress, truth.address, `${file}: address mismatch`)
  assert.deepEqual([ta.geo?.latitude, ta.geo?.longitude], truth.point, `${file}: geo mismatch`)
  for (const forbidden of ['aggregateRating', 'review', 'priceRange', 'offers']) {
   assert.ok(!(forbidden in ta), `${file}: forbidden TouristAttraction field ${forbidden}`)
  }

  // Facility state parity with app facilityState()
  const facRows = [...html.matchAll(/<tr data-fac-key="([^"]+)" data-fac-state="([^"]+)">/g)]
  assert.equal(facRows.length, 5, `${file}: expected 5 core facility rows`)
  for (const [, key, state] of facRows) {
   assert.equal(state, truth.fac[key], `${file}: facilityState mismatch for ${spotId}.${key}: page=${state}, app=${truth.fac[key]}`)
  }
 }

 // Condition separation check on for/ pages
 if (file.startsWith('ko/fukuoka/for/')) {
  const openBlock = html.match(/data-for-group="open">([\s\S]*?)<\/ul>/)?.[1] || ''
  for (const [, st] of openBlock.matchAll(/data-place-status="([^"]+)"/g)) {
   assert.equal(st, '이용 가능', `${file}: open group must not mix status "${st}"`)
  }
  const condBlock = html.match(/data-for-group="cond">([\s\S]*?)<\/ul>/)?.[1] || ''
  for (const [, st] of condBlock.matchAll(/data-place-status="([^"]+)"/g)) {
   assert.equal(st, '조건 있음', `${file}: cond group must only have "조건 있음", found "${st}"`)
  }
 }

 // Day page estimate label check
 if (file.startsWith('ko/fukuoka/day/')) {
  assert.ok(html.includes('추정'), `${file}: day page must state 추정`)
 }

 // Internal link extraction & anchor text quality
 for (const m of html.matchAll(/<link\b[^>]*href="([^"]+)"[^>]*>/gi)) {
  const href = m[1]
  if (/^https?:\/\//i.test(href)) continue
  const resolved = resolveRelTarget(file, href)
  if (!fs.existsSync(path.join(DIST, resolved))) brokenLinks.push(`${file} -> ${href} (${resolved})`)
 }
 let spotLateralLinks = new Set(), spotUpLinks = new Set(), spotCrossLinks = new Set()
 for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
  const href = m[1], text = stripTags(m[2])
  assert.ok(text.length > 0, `${file}: empty link text for ${href}`)
  assert.ok(!VAGUE_ANCHORS.has(text), `${file}: vague anchor text "${text}" -> ${href}`)
  if (/^https?:\/\//i.test(href) || href.startsWith('#')) continue
  const resolved = resolveRelTarget(file, href)
  if (!fs.existsSync(path.join(DIST, resolved))) {
   brokenLinks.push(`${file} -> ${href} (${resolved})`)
   continue
  }
  if (adj.has(resolved) && resolved !== file) {
   adj.get(file).add(resolved)
   incoming.set(resolved, (incoming.get(resolved) || 0) + 1)
  }
  if (file.startsWith('ko/fukuoka/spot/')) {
   if (resolved.startsWith('ko/fukuoka/spot/') && resolved !== file) spotLateralLinks.add(resolved)
   if (resolved === 'ko/fukuoka/index.html' || resolved.startsWith('ko/fukuoka/area/')) spotUpLinks.add(resolved)
   if (resolved.startsWith('ko/fukuoka/for/') || resolved.startsWith('ko/fukuoka/day/')) spotCrossLinks.add(resolved)
  }
 }
 if (file.startsWith('ko/fukuoka/spot/')) {
  assert.ok(spotUpLinks.has('ko/fukuoka/index.html'), `${file}: spot must link up to hub`)
  assert.ok(spotLateralLinks.size >= 3 && spotLateralLinks.size <= 5, `${file}: spot must link to 3~5 lateral spots (found ${spotLateralLinks.size})`)
  assert.ok(spotCrossLinks.size >= 1, `${file}: spot must cross-link to at least 1 condition or day page`)
 }

 // Unique prose length & name-stripped body for similarity check
 const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || ''
 const withoutTables = mainHtml
  .replace(/<table[\s\S]*?<\/table>/gi, ' ')
  .replace(/<ul class="link-list[^"]*"[\s\S]*?<\/ul>/gi, ' ')
  .replace(/<div class="meta-list"[\s\S]*?<\/div>/gi, ' ')
  .replace(/<div class="cta-row"[\s\S]*?<\/div>/gi, ' ')
 let prose = stripTags(withoutTables)
 for (const bp of BOILERPLATE) prose = prose.replaceAll(bp, ' ')
 const proseCompact = prose.replace(/\s+/g, '')
 uniqueProseLengths.set(file, proseCompact.length)
 assert.ok(proseCompact.length >= 150, `${file}: unique prose too short (${proseCompact.length} chars < 150)`)

 let anon = prose
 for (const nm of engineTruth.allNames) anon = anon.replaceAll(nm, ' ')
 strippedBodies.set(file, ngrams(anon, 3))
}

assert.deepEqual(brokenLinks, [], `Broken internal links:\n${brokenLinks.join('\n')}`)

// Orphan pages = 0
const orphans = htmlFiles.filter(f => (incoming.get(f) || 0) === 0)
assert.deepEqual(orphans, [], `Orphan pages with 0 incoming links: ${orphans.join(', ')}`)

// Max 2 hops from hub
const hub = 'ko/fukuoka/index.html'
const distFromHub = new Map([[hub, 0]])
const queue = [hub]
while (queue.length) {
 const cur = queue.shift()
 const d = distFromHub.get(cur)
 for (const nxt of adj.get(cur) || []) {
  if (!distFromHub.has(nxt)) {
   distFromHub.set(nxt, d + 1)
   queue.push(nxt)
  }
 }
}
const tooFar = htmlFiles.filter(f => !distFromHub.has(f) || distFromHub.get(f) > 2)
assert.deepEqual(tooFar, [], `Pages more than 2 hops from hub: ${tooFar.join(', ')}`)

// Pairwise similarity report (name-stripped body text)
const simPairs = []
for (let i = 0; i < htmlFiles.length; i++) {
 for (let j = i + 1; j < htmlFiles.length; j++) {
  const a = htmlFiles[i], b = htmlFiles[j]
  const score = jaccard(strippedBodies.get(a), strippedBodies.get(b))
  simPairs.push({a, b, score})
 }
}
simPairs.sort((x, y) => y.score - x.score)
const highSim = simPairs.filter(p => p.score >= 0.45)
console.log(`Similarity check: top pair = ${(simPairs[0].score * 100).toFixed(1)}% (${simPairs[0].a} vs ${simPairs[0].b}), pairs >= 45%: ${highSim.length}`)
for (const p of highSim) {
 console.log(`  WARN similar pair (${(p.score * 100).toFixed(1)}%): ${p.a} <-> ${p.b}`)
}
assert.ok(simPairs[0].score < 0.65, `Pages too similar: ${simPairs[0].a} vs ${simPairs[0].b} (${(simPairs[0].score * 100).toFixed(1)}%)`)
const minProse = Math.min(...uniqueProseLengths.values())
console.log(`PASS static graph & content: ${htmlFiles.length} pages, 0 broken, 0 orphan, max hop ${Math.max(...distFromHub.values())}, min unique prose ${minProse} chars`)

// 6. Test origin set (canonical, og:url, sitemap.xml, no noindex) + field.json approved check + expiration removal
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'tabion-guide-test-'))
try {
 // 6a. Origin set + approved field.json record
 const outOrigin = path.join(tmpRoot, 'dist-origin')
 const testOrigin = 'https://example.invalid'
 const fieldSample = [{approved: true, id: 'hakata', key: 'n', at: '2026-12-25', survey: '2026-12-25', kind: 'observation', source: 'TEST-01', s: 'yes', note: '確認|확인|Verified'}]
 const resOrigin = generate({root: ROOT, outDir: outOrigin, site: {origin: testOrigin}, field: fieldSample})
 assert.equal(resOrigin.sitemapWritten, true)
 const sitemap = fs.readFileSync(path.join(outOrigin, 'sitemap.xml'), 'utf8')
 const originFiles = guideHtmlFiles(outOrigin)
 for (const f of originFiles) {
  const html = fs.readFileSync(path.join(outOrigin, f), 'utf8')
  const urlPath = f === 'index.html' ? '/' : '/' + f.slice(0, -'index.html'.length)
  const expectedUrl = testOrigin + urlPath
  assert.ok(!/content="noindex"/i.test(html), `origin-set ${f} must not have noindex`)
  assert.ok(html.includes(`<link rel="canonical" href="${expectedUrl}">`), `origin-set ${f} missing canonical ${expectedUrl}`)
  assert.ok(html.includes(`<meta property="og:url" content="${expectedUrl}">`), `origin-set ${f} missing og:url ${expectedUrl}`)
  assert.ok(sitemap.includes(`<loc>${expectedUrl}</loc>`), `sitemap.xml missing ${expectedUrl}`)
 }
 assert.ok(!sitemap.includes('/app/'), 'sitemap.xml must not list /app/ files')
 const hakataWithField = fs.readFileSync(path.join(outOrigin, 'ko/fukuoka/spot/hakata/index.html'), 'utf8')
 const towerWithoutField = fs.readFileSync(path.join(outOrigin, 'ko/fukuoka/spot/tower/index.html'), 'utf8')
 assert.ok(hakataWithField.includes('현장 확인일: 2026-12-25'), 'approved field.json record should render 현장 확인일')
 assert.ok(!towerWithoutField.includes('현장 확인일:'), 'places without approved field record must not render 현장 확인일')
 console.log('PASS origin-set mode (canonical, og:url, sitemap.xml, no noindex) & approved field.json date')

 // 6b. Expiration test: make canal's facts expired in temp evidence.js -> canal and area-hakata (drops 3->2) must vanish with all links!
 const rawEvidence = fs.readFileSync(path.join(ROOT, 'evidence.js'), 'utf8')
 const evPrefix = '// Generated by node research/build.mjs\nconst evidence='
 const evSplit = rawEvidence.indexOf(';\n')
 const evObj = JSON.parse(rawEvidence.slice(evPrefix.length, evSplit))
 for (const [k, v] of Object.entries(evObj.effective)) {
  if (k.startsWith('canal.')) v.at = '2020-01-01'
 }
 // Also override canal's legacy facilities dates by appending a small patch right after apply.txt
 const expiredCode = evPrefix + JSON.stringify(evObj) + rawEvidence.slice(evSplit) +
  '\nfor (const f of Object.values(db.canal.facilities || {})) f.at = "2020-01-01";\n'
 const outExpired = path.join(tmpRoot, 'dist-expired')
 const resExp = generate({root: ROOT, outDir: outExpired, data: expiredCode})
 assert.ok(!fs.existsSync(path.join(outExpired, 'ko/fukuoka/spot/canal/index.html')), 'expired spot canal must be excluded')
 assert.ok(!fs.existsSync(path.join(outExpired, 'ko/fukuoka/area/hakata/index.html')), 'area-hakata with <3 passing spots after expiration must be excluded')
 for (const f of guideHtmlFiles(outExpired)) {
  const html = fs.readFileSync(path.join(outExpired, f), 'utf8')
  assert.ok(!html.includes('spot/canal/'), `stale link to expired canal remained in ${f}`)
  assert.ok(!html.includes('../canal/'), `stale relative link to expired canal remained in ${f}`)
  assert.ok(!html.includes('area/hakata/'), `stale link to dropped area-hakata remained in ${f}`)
 }
 assert.ok(resExp.skipped.some(s => s.slug === 'canal'), 'canal should be reported in skipped list')
 console.log('PASS expiration removal: expired spot (canal) & cascading area (area-hakata) and all links removed')

 // 6c. Regression checks for audit defects (P0-01..P0-04, P1-01..P1-04)
 const readDist = rel => fs.readFileSync(path.join(DIST, rel), 'utf8')
 // P0-01: bring-your-own-food spaces and chair-only shops must not be counted as kids-menu restaurants
 for (const rel of ['ko/fukuoka/spot/museum/index.html', 'ko/fukuoka/spot/aikuru/index.html']) {
  const h = readDist(rel)
  assert.ok(!h.includes('관내 확인 식당'), `${rel}: must not label bring-food space as confirmed restaurant`)
  assert.ok(!h.includes('어린이 메뉴가 공식 안내된 식당 1곳'), `${rel}: must not claim 1 kids-menu restaurant`)
  assert.ok(h.includes('관내 지참 음식 공간'), `${rel}: must keep bring-food space section`)
 }
 assert.ok(readDist('ko/fukuoka/spot/museum/index.html').includes('다실·담화실'), 'museum must keep 2F lounge info')
 assert.ok(readDist('ko/fukuoka/spot/aikuru/index.html').includes('식사·담화 코너'), 'aikuru must keep 6F corner info')
 assert.ok(readDist('ko/fukuoka/spot/aikuru/index.html').includes('전자레인지'), 'aikuru must keep microwave info')
 for (const rel of ['spot/tower', 'spot/art', 'spot/science', 'spot/lalaport', 'spot/canal', 'spot/faam']) {
  const h = readDist(`ko/fukuoka/${rel}/index.html`)
  const foodCard = h.match(/<h3>다른 건물의 확인 식당[\s\S]*?<\/div>/)?.[0] || ''
  assert.ok(foodCard, `${rel}: missing nearby restaurant card`)
  for (const bad of ['다실·담화실', '식사·담화 코너', '스타벅스', '교토 후쿠주엔']) {
   assert.ok(!foodCard.includes(bad), `${rel}: non-kids-menu item leaked into nearby restaurants: ${bad}`)
  }
 }
 const tenjinArea = readDist('ko/fukuoka/area/tenjin/index.html')
 const tenjinFoodSec = tenjinArea.match(/<h2>권역 안 확인 식당<\/h2>[\s\S]*?<\/section>/)?.[0] || ''
 const tenjinMainFood = tenjinFoodSec.split('<h3>어린이 의자')[0]
 assert.ok(tenjinMainFood.includes('솔라리아 플라자 (1곳)') && tenjinMainFood.includes('후쿠오카 호빵맨 어린이 뮤지엄 (1곳)'), 'tenjin must keep confirmed kids-menu venues')
 assert.ok(!tenjinMainFood.includes('식사·담화 코너') && !tenjinMainFood.includes('스타벅스'), 'tenjin kids-menu list must exclude bring-food and chair-only venues')
 assert.ok(tenjinFoodSec.includes('어린이 의자 등 아동 동반 조건 확인 매장 (어린이 메뉴 미확인)') && tenjinFoodSec.includes('텐진 지하상가 (3곳)'), 'tenjin must separate chair-only shops')
 assert.ok(tenjinFoodSec.includes('권역 안 지참 음식 공간 (식당 아님)') && tenjinFoodSec.includes('아이쿠루 어린이회관 (1곳)'), 'tenjin must separate bring-food spaces')
 assert.ok(readDist('ko/fukuoka/spot/hakata/index.html').includes('관내 확인 식당 (20곳)'), 'hakata 20 kids-menu restaurants preserved')
 assert.ok(readDist('ko/fukuoka/spot/marine/index.html').includes('관내 확인 식당 (1곳)'), 'marine 1 kids-menu restaurant preserved')
 assert.ok(readDist('ko/fukuoka/area/hakata/index.html').includes('JR 하카타시티 (20곳)') && readDist('ko/fukuoka/area/hakata/index.html').includes('후쿠오카 호빵맨 어린이 뮤지엄 (1곳)'), 'hakata area counts preserved')
 // P0-02: aikuru year-end closure parity + expired exception suppression + no duplicate
 const aikuruStates = JSON.parse(runEngine(`JSON.stringify(['2026-12-27','2026-12-28','2026-12-29','2027-01-01','2027-01-04','2027-01-05'].map(d => [d, closed(db.aikuru, d), dayInfo(db.aikuru, d).status]))`))
 assert.deepEqual(aikuruStates, [
  ['2026-12-27', false, 'scheduled'],
  ['2026-12-28', true, 'closed'],
  ['2026-12-29', true, 'closed'],
  ['2027-01-01', true, 'closed'],
  ['2027-01-04', true, 'closed'],
  ['2027-01-05', false, 'scheduled']
 ])
 const aikuruHtml = readDist('ko/fukuoka/spot/aikuru/index.html')
 assert.ok(aikuruHtml.includes('2026년 12월 28일~2027년 1월 4일'), 'aikuru guide must show full year-end closure')
 assert.ok(!aikuruHtml.includes('지정 휴관: 12-28'), 'aikuru guide must not duplicate 12-28 separately')
 assert.ok(!readDist('ko/fukuoka/spot/science/index.html').includes('2026년 11월 25일'), 'science guide must omit expired 2026-11-25 exception')
 const marineHtmlNow = readDist('ko/fukuoka/spot/marine/index.html')
 assert.equal(marineHtmlNow.split('2027년 1월 18일').length - 1, 1, 'marine 2027-01-18 closure must not duplicate')
 assert.ok(!marineHtmlNow.includes('2027년 1월 18~21일 휴관'), 'marine duplicate closedExtra text must be suppressed')
 // P0-02 after expiry (2027-01-05)
 const outAfterNewYear = path.join(tmpRoot, 'dist-20270105')
 generate({root: ROOT, outDir: outAfterNewYear, today: '2027-01-05'})
 const aikuruAfter = fs.readFileSync(path.join(outAfterNewYear, 'ko/fukuoka/spot/aikuru/index.html'), 'utf8')
 assert.ok(!aikuruAfter.includes('2026년 12월 28일~2027년 1월 4일'), 'expired aikuru year-end exception must not render on 2027-01-05')
 // P0-03: marine stand repair notice before/during/after + normal operating day stays open
 const marineMid = path.join(tmpRoot, 'dist-20270201')
 const marinePost = path.join(tmpRoot, 'dist-20270410')
 generate({root: ROOT, outDir: marineMid, today: '2027-02-01'})
 generate({root: ROOT, outDir: marinePost, today: '2027-04-10'})
 assert.ok(marineHtmlNow.includes('2027년 1월 12일~4월 9일은 쇼풀 보수공사로 관람석 출입 불가'), 'marine before-repair notice missing')
 const marineMidHtml = fs.readFileSync(path.join(marineMid, 'ko/fukuoka/spot/marine/index.html'), 'utf8')
 const marineMidFRow = marineMidHtml.match(/<tr data-fac-key="f"[\s\S]*?<\/tr>/)?.[0] || ''
 assert.ok(marineMidFRow.includes('2027년 1월 12일~4월 9일은 쇼풀 보수공사로 관람석 출입 불가'), 'marine during-repair notice missing in table')
 const marinePostHtml = fs.readFileSync(path.join(marinePost, 'ko/fukuoka/spot/marine/index.html'), 'utf8')
 const marinePostFRow = marinePostHtml.match(/<tr data-fac-key="f"[\s\S]*?<\/tr>/)?.[0] || ''
 assert.ok(!marinePostFRow.includes('관람석 출입 불가'), 'marine post-repair table must drop expired notice')
 assert.equal(runEngine("closed(db.marine, '2027-02-05')"), false, 'marine must stay open on 2027-02-05 during stand repair')
 assert.equal(runEngine("dayInfo(db.marine, '2027-02-05').windows[0].map(clock).join('-')"), '10:00-17:00')
 // P0-04: tower age fare scope
 const towerHtml = readDist('ko/fukuoka/spot/tower/index.html')
 assert.ok(towerHtml.includes('만 4세 이상 미취학 유아 200엔, 초·중학생 500엔, 고등학생 이상 1,000엔. 4세 미만 요금은 안내에 없음'))
 assert.ok(!towerHtml.includes('4세 이상 200엔.'))
 assert.ok(runEngine("db.tower.extra.age.note").includes('만 4세 이상 미취학 유아 200엔'))
 // P1-01..P1-04 wording checks
 assert.ok(!readDist('ko/fukuoka/spot/hakata/index.html').includes('악천후 때 닫히고') && readDist('ko/fukuoka/spot/hakata/index.html').includes('폐쇄될 수'))
 assert.ok(!readDist('ko/fukuoka/spot/canal/index.html').includes('실내 동선 안에서') && readDist('ko/fukuoka/spot/canal/index.html').includes('개방형 공용 통로'))
 assert.ok(!towerHtml.includes('오르고 내릴 때 모두 직원 안내') && towerHtml.includes('휠체어 이용자는 내려올 때도'))
 assert.ok(!readDist('ko/fukuoka/spot/faam/index.html').includes('작은 싱크와 분유용 온수가 갖춰져') && readDist('ko/fukuoka/spot/faam/index.html').includes('수유실 내부 비치 여부는 공식 안내에 없어'))
 for (const rel of ['hakata-4to6-rain', 'tenjin-2to3-dry', 'momochi-0to1-dry']) {
  const dh = readDist(`ko/fukuoka/day/${rel}/index.html`)
  assert.ok(!dh.includes('특별 휴관이 없는') && !dh.includes('특별 휴관이 모두 겹치지 않습니다'), `day/${rel}: overconfident special-closure wording`)
 }
 assert.ok(!marineHtmlNow.includes('가까운 확인 유아용품 매장') && marineHtmlNow.includes('직선 약 7.6km'))
 assert.ok(!marineHtmlNow.includes('기저귀·분유·물티슈 등을 살 수 있는'))
 console.log('PASS audit defect regressions (P0-01..P0-04, P1-01..P1-04)')
} finally {
 fs.rmSync(tmpRoot, {recursive: true, force: true})
}

// 7. Browser checks: JS-disabled 390/1440px overflow, axe-core accessibility, screenshots, and dist/app/ offline reload
const pyScript = `
import os, sys, json, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

dist_dir = os.environ['DIST_DIR']
axe_path = os.environ.get('AXE', '')
if not axe_path and os.path.exists('/tmp/tabion/node_modules/axe-core/axe.min.js'):
    axe_path = '/tmp/tabion/node_modules/axe-core/axe.min.js'
shots_dir = os.environ.get('SHOTS', '')
pages = json.loads(os.environ['PAGES_JSON'])

class DistHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=dist_dir, **kwargs)
    def log_message(self, *args): pass
    def copyfile(self, *args):
        try: super().copyfile(*args)
        except ConnectionError: pass

server = ThreadingHTTPServer(('127.0.0.1', 0), DistHandler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'

measure_js = """()=>{
 const out = [], w = document.documentElement.clientWidth
 if (document.documentElement.scrollWidth > innerWidth) out.push('page overflow ' + document.documentElement.scrollWidth + '>' + innerWidth)
 if (document.body.innerText.includes('undefined')) out.push('undefined text')
 if (document.body.innerText.trim().length < 150) out.push('too short text')
 const seen = e => e.checkVisibility({visibilityProperty: true})
 const label = e => (e.className || e.tagName) + ' ' + (e.innerText || '').slice(0, 24)
 const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
 while (walker.nextNode()) {
  const n = walker.currentNode, e = n.parentElement
  if (!n.data.trim() || ['SCRIPT', 'STYLE'].includes(e.tagName) || !seen(e)) continue
  const r = document.createRange(); r.selectNodeContents(n)
  for (const b of r.getClientRects()) {
   if (b.left < -1 || b.right > w + 1) out.push('outside ' + label(e))
  }
  const size = parseFloat(getComputedStyle(e).fontSize)
  if (size < 12.5) out.push('small ' + size + ' ' + label(e))
 }
 for (const e of document.querySelectorAll('a.primary, a.button, a.header-link, a.brand-word, a.dest, a.card-link')) {
  if (!seen(e)) continue
  const b = e.getBoundingClientRect()
  if (b.height < 43.5 || b.width < 43.5) out.push('target ' + Math.round(b.width) + 'x' + Math.round(b.height) + ' ' + label(e))
 }
 return [...new Set(out)]
}"""

rep_shots = {
    'index.html': 'root',
    'ko/fukuoka/index.html': 'hub',
    'ko/fukuoka/area/hakata/index.html': 'area',
    'ko/fukuoka/spot/hakata/index.html': 'spot',
    'ko/fukuoka/for/rain-indoor/index.html': 'for',
    'ko/fukuoka/day/hakata-4to6-rain/index.html': 'day',
}

problems = []
axe_checked = 0
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME') or None)
    # 7a. JS-disabled layout check at 390px and 1440px on all guide pages (+ screenshots if SHOTS set)
    for width, height in [(390, 844), (1440, 900)]:
        ctx = browser.new_context(viewport={'width': width, 'height': height}, locale='ko-KR', java_script_enabled=False)
        p = ctx.new_page()
        p.set_default_timeout(15000)
        for rel in pages:
            url_path = '/' if rel == 'index.html' else '/' + rel[:-len('index.html')]
            resp = p.goto(base + url_path, wait_until='load')
            if not resp or resp.status != 200:
                problems.append(('http', width, rel, resp.status if resp else None))
                continue
            for issue in p.evaluate(measure_js):
                problems.append(('layout-nojs', width, rel, issue))
            if shots_dir and rel in rep_shots:
                os.makedirs(shots_dir, exist_ok=True)
                p.screenshot(path=os.path.join(shots_dir, f'guide-{width}-{rep_shots[rel]}.png'), full_page=True)
        ctx.close()

    # 7b. axe-core accessibility check (light on all pages at 390/1440, dark on representative pages at 390)
    if axe_path and os.path.exists(axe_path):
        for scheme, widths, target_pages in [
            ('light', [390, 1440], pages),
            ('dark', [390], [f for f in rep_shots if f in pages]),
        ]:
            for width in widths:
                ctx = browser.new_context(viewport={'width': width, 'height': 900 if width >= 1024 else 844}, locale='ko-KR', color_scheme=scheme)
                p = ctx.new_page()
                p.set_default_timeout(15000)
                for rel in target_pages:
                    url_path = '/' if rel == 'index.html' else '/' + rel[:-len('index.html')]
                    p.goto(base + url_path, wait_until='load')
                    p.add_script_tag(path=axe_path)
                    res = p.evaluate("""async()=>{
                     const r = await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})
                     return r.violations.map(v => ({id: v.id, impact: v.impact, nodes: v.nodes.slice(0, 2).map(n => n.target)}))
                    }""")
                    axe_checked += 1
                    if res:
                        problems.append(('axe', scheme, width, rel, res))
                ctx.close()
    elif os.environ.get('REQUIRE_AXE') == '1':
        problems.append(('axe', 'AXE path not found'))

    # 7c. dist/app/ opens and reopens offline via Service Worker
    app_errors = []
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, locale='ko-KR')
    p = ctx.new_page()
    p.set_default_timeout(20000)
    p.on('pageerror', lambda e: app_errors.append('pageerror: ' + str(e)))
    p.on('console', lambda m: app_errors.append('console: ' + m.text) if m.type == 'error' else None)
    p.goto(base + '/app/?lang=ko', wait_until='load')
    p.wait_for_selector('.welcome')
    p.wait_for_function("async()=>{const reg=await navigator.serviceWorker.ready;const keys=await caches.keys();return !!reg.active && keys.some(k=>k.startsWith('tabion-fukuoka-'))}")
    # Reload once online so SW controls the client, then go offline and reload
    p.reload(wait_until='load')
    p.wait_for_selector('.welcome')
    p.wait_for_function("!!navigator.serviceWorker.controller")
    ctx.set_offline(True)
    p.reload(wait_until='load')
    p.wait_for_selector('.welcome')
    if not p.locator('[data-start]').count():
        app_errors.append('missing start button offline')
    if app_errors:
        problems.append(('dist-app-offline', app_errors))
    ctx.close()
    browser.close()

server.shutdown()
if problems:
    print(json.dumps(problems, ensure_ascii=False, indent=2), file=sys.stderr)
    sys.exit(1)
print(f'PASS browser checks: {len(pages)} pages x (390, 1440) JS-off, axe scans={axe_checked}, dist/app offline reload OK')
`

const pyBin = spawnSync('python', ['--version'], {encoding: 'utf8'}).status === 0 ? 'python' : 'python3'
const pyRun = spawnSync(pyBin, ['-c', pyScript], {
 cwd: ROOT,
 encoding: 'utf8',
 env: {
  ...process.env,
  DIST_DIR: DIST,
  PAGES_JSON: JSON.stringify(htmlFiles)
 }
})
if (pyRun.stdout) process.stdout.write(pyRun.stdout)
if (pyRun.stderr) process.stderr.write(pyRun.stderr)
assert.equal(pyRun.status, 0, 'Playwright/axe/offline verification failed')
