// Evaluates public guide-page eligibility from the shipped app engine and research/pages.json.
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import {engine} from '../tests/engine.mjs'

export const RULES = {
 spotMinItems: 5,
 spotMinKoChars: 150,
 areaMinSpots: 3,
 forMinPlaces: 5,
 forMaxOverlap: 0.6,
 dayMinStops: 2,
 dayMaxOverlap: 1 / 3,
 introMinChars: 150,
 hubMinAreas: 1,
 hubMinSpots: 1,
 slugPattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
 pilotAreas: ['hakata', 'tenjin', 'momochi'],
 allowedTypes: ['hub', 'area', 'spot', 'for', 'day'],
 excludedTypes: ['hotel', 'transport', 'medical', 'restaurant']
}

const overlapJaccard = (a, b) => {
 const sa = new Set(a), sb = new Set(b)
 const inter = [...sa].filter(x => sb.has(x)).length
 const union = new Set([...sa, ...sb]).size
 return {inter, union, ratio: union ? inter / union : 0}
}

export function evaluate(root = '.', opts = {}) {
 const pages = opts.pages ?? JSON.parse(fs.readFileSync(path.join(root, 'research', 'pages.json'), 'utf8'))
 const run = engine(root, opts.data)
 const dayTargets = pages.filter(p => p.type === 'day').map(p => ({slug: p.slug, target: p.target}))
 const todayOverride = opts.today ? JSON.stringify(opts.today) : 'today'

 const snap = JSON.parse(run(`(()=>{
  const nowDay = ${todayOverride}
  const excluded = new Set(${JSON.stringify(RULES.excludedTypes)})
  const visitable = Object.values(db).filter(p => !excluded.has(p.type))
  const conflictBanner = '시설 정보 불일치'

  const spotInfo = p => {
   const entries = [...Object.entries(p.facilities || {}), ...Object.entries(p.extra || {})]
   const valid = entries.filter(([k, f]) => {
    if (!f || !['yes', 'cond', 'no'].includes(f.s)) return false
    if (f.conflict || evidence.conflicts.includes(p.id + '.' + k)) return false
    const src = f.source || f.u || (!f.kind && !f.by ? p.urls?.[0] : '')
    const at = f.at || (!f.kind && !f.by ? checkedOn : '')
    if (!src || !at) return false
    const freshDays = ['field', 'observation', 'interview'].includes(f.by || f.kind) ? rules.fresh.field : rules.fresh.official
    return addDays(at, freshDays) >= nowDay
   })
   const noteKo = valid.reduce((sum, [, f]) => sum + (f.note ? (f.note.split('|')[1] || '').length : 0), 0)
   const infoKo = p.info && !p.info.includes(conflictBanner) ? (p.info.split('|')[1] || '').length : 0
   return {
    id: p.id,
    name: p.names[1],
    items: valid.length,
    koChars: noteKo + infoKo,
    keys: valid.map(([k]) => k),
    sources: [...new Set(valid.map(([, f]) => f.source || f.u || p.urls?.[0]).filter(Boolean))],
    dates: [...new Set(valid.map(([, f]) => f.at || checkedOn).filter(Boolean))].sort()
   }
  }

  const allSpots = Object.fromEntries(visitable.map(p => [p.id, spotInfo(p)]))
  const passingSpots = Object.values(allSpots)
   .filter(s => s.items >= ${RULES.spotMinItems} && s.koChars >= ${RULES.spotMinKoChars})
   .map(s => s.id)
  const passingSet = new Set(passingSpots)

  const areas = {}
  for (const [z, pt] of Object.entries(evidence.zones.zones)) {
   const inside = visitable.filter(p => distance(p, {point: pt}) <= evidence.zones.radius)
   const pass = inside.filter(p => passingSet.has(p.id)).map(p => p.id)
   areas[z] = {zone: z, total: inside.length, passing: pass}
  }

  const filters = withPlan({...defaults, age: 0}, () => ({
   rain_indoor: visitable.filter(p => rainReady(p) && level(p, 'n') > 0 && level(p, 'd') > 0).map(p => p.id),
   nursing_open: visitable.filter(p => level(p, 'n') === 2).map(p => p.id),
   formula_water: visitable.filter(p => needPlaces.water(p)).map(p => p.id),
   stroller_loan: visitable.filter(p => level(p, 's') > 0).map(p => p.id)
  }))

  const days = {}
  for (const item of ${JSON.stringify(dayTargets)}) {
   const t = item.target
   withPlan({...defaults, ...t}, () => {
    const r = recommend(), d = schedule(r.stops)
    const exc = evidence.calendar.exceptions.filter(e => e.from <= t.date && t.date <= e.to)
    days[item.slug] = {
     stops: r.stops.map(p => p.id),
     stopNames: r.stops.map(p => p.names[1]),
     start: clock(d.start),
     end: clock(d.end),
     rest: d.rest ? {at: clock(d.rest.at), end: clock(d.rest.end)} : null,
     rows: d.rows.map(row => ({id: row.p.id, name: row.p.names[1], arrive: clock(row.arrive), leave: clock(row.leave)})),
     holiday: jpDays.has(t.date),
     weekday: dayOf(t.date),
     exceptions: exc.length
    }
   })
  }

  return JSON.stringify({today: nowDay, allSpots, passingSpots, areas, filters, days})
 })()`))

 // Duplicate slug and intro checks across the entire list
 const slugCount = new Map(), introCount = new Map()
 for (const p of pages) {
  slugCount.set(p.slug, (slugCount.get(p.slug) || 0) + 1)
  const norm = (p.intro || '').trim()
  introCount.set(norm, (introCount.get(norm) || 0) + 1)
 }

 // Precompute condition and day sets for pairwise overlap checks
 const forPages = pages.filter(p => p.type === 'for')
 const forSets = Object.fromEntries(forPages.map(p => [p.slug, snap.filters[p.target?.filter] || []]))
 const forOverlaps = []
 for (let i = 0; i < forPages.length; i++) {
  for (let j = i + 1; j < forPages.length; j++) {
   const a = forPages[i].slug, b = forPages[j].slug
   const o = overlapJaccard(forSets[a], forSets[b])
   forOverlaps.push({a, b, ...o})
  }
 }

 const dayPages = pages.filter(p => p.type === 'day')
 const daySets = Object.fromEntries(dayPages.map(p => [p.slug, snap.days[p.slug]?.stops || []]))
 const dayOverlaps = []
 for (let i = 0; i < dayPages.length; i++) {
  for (let j = i + 1; j < dayPages.length; j++) {
   const a = dayPages[i].slug, b = dayPages[j].slug
   const o = overlapJaccard(daySets[a], daySets[b])
   dayOverlaps.push({a, b, ...o})
  }
 }

 const passingAreaSlugs = pages
  .filter(p => p.type === 'area' && (snap.areas[p.target?.zone]?.passing.length || 0) >= RULES.areaMinSpots)
  .map(p => p.slug)

 const results = pages.map(p => {
  const reasons = []
  let metric = ''
  let detail = null

  if (!RULES.allowedTypes.includes(p.type)) reasons.push(`알 수 없는 type(${p.type})`)
  if (!RULES.slugPattern.test(p.slug || '')) reasons.push('slug 형식 오류(영문 소문자·숫자·하이픈만 허용)')
  if ((slugCount.get(p.slug) || 0) > 1) reasons.push('중복 slug')
  if (typeof p.approved !== 'boolean') reasons.push('approved 불리언 누락')
  const introLen = (p.intro || '').trim().length
  if (introLen < RULES.introMinChars) reasons.push(`소개글 ${introLen}자 (기준 ${RULES.introMinChars}자 이상)`)
  if ((introCount.get((p.intro || '').trim()) || 0) > 1) reasons.push('소개글 중복')

  if (p.type === 'hub') {
   metric = `충족 지역 ${passingAreaSlugs.length}곳 · 충족 장소 ${snap.passingSpots.length}곳`
   detail = {areas: passingAreaSlugs.length, spots: snap.passingSpots.length}
   if (passingAreaSlugs.length < RULES.hubMinAreas) reasons.push(`기준 충족 지역 부족(${passingAreaSlugs.length})`)
   if (snap.passingSpots.length < RULES.hubMinSpots) reasons.push(`기준 충족 장소 부족(${snap.passingSpots.length})`)
  } else if (p.type === 'area') {
   const a = snap.areas[p.target?.zone]
   if (!a) {
    reasons.push(`미등록 지역(${p.target?.zone})`)
   } else {
    metric = `충족 장소 ${a.passing.length}곳 (${a.passing.join(', ') || '없음'})`
    detail = a
    if (a.passing.length < RULES.areaMinSpots) {
     reasons.push(`기준 충족 장소 ${a.passing.length}곳 (기준 ${RULES.areaMinSpots}곳 이상)`)
    }
   }
  } else if (p.type === 'spot') {
   const s = snap.allSpots[p.target?.id]
   if (!s) {
    reasons.push(`미등록 장소(${p.target?.id})`)
   } else {
    metric = `확인 항목 ${s.items}개 · 한국어 ${s.koChars}자`
    detail = s
    if (s.items < RULES.spotMinItems) reasons.push(`확인 항목 ${s.items}개 (기준 ${RULES.spotMinItems}개 이상)`)
    if (s.koChars < RULES.spotMinKoChars) reasons.push(`한국어 설명 ${s.koChars}자 (기준 ${RULES.spotMinKoChars}자 이상)`)
   }
  } else if (p.type === 'for') {
   const list = forSets[p.slug]
   if (!snap.filters[p.target?.filter]) {
    reasons.push(`미등록 조건(${p.target?.filter})`)
   } else {
    const pairs = forOverlaps.filter(o => o.a === p.slug || o.b === p.slug)
    const maxO = pairs.reduce((m, o) => (o.ratio > m.ratio ? o : m), {ratio: 0, inter: 0, union: 0, a: '', b: ''})
    metric = `해당 ${list.length}곳 · 최대 겹침 ${(maxO.ratio * 100).toFixed(1)}%`
    detail = {places: list, maxOverlap: maxO}
    if (list.length < RULES.forMinPlaces) reasons.push(`해당 장소 ${list.length}곳 (기준 ${RULES.forMinPlaces}곳 이상)`)
    for (const o of pairs) {
     if (o.ratio >= RULES.forMaxOverlap) {
      const other = o.a === p.slug ? o.b : o.a
      reasons.push(`${other}와 겹침 ${(o.ratio * 100).toFixed(1)}% (기준 60% 미만)`)
     }
    }
   }
  } else if (p.type === 'day') {
   const d = snap.days[p.slug]
   if (!d) {
    reasons.push('하루 계산 실패')
   } else {
    const pairs = dayOverlaps.filter(o => o.a === p.slug || o.b === p.slug)
    const maxO = pairs.reduce((m, o) => (o.ratio > m.ratio ? o : m), {ratio: 0, inter: 0, union: 0, a: '', b: ''})
    metric = `방문 ${d.stops.length}곳 (${d.stops.join('→')}) · 최대 겹침 ${maxO.inter}/${maxO.union}`
    detail = {...d, maxOverlap: maxO}
    if (d.stops.length < RULES.dayMinStops) reasons.push(`방문 ${d.stops.length}곳 (기준 ${RULES.dayMinStops}곳 이상)`)
    if (d.weekday === 0 || d.weekday === 6 || d.holiday) reasons.push('고정 날짜가 평일이 아니거나 공휴일')
    if (d.exceptions > 0) reasons.push(`고정 날짜에 특별 운영 ${d.exceptions}건 존재`)
    for (const o of pairs) {
     if (o.ratio > RULES.dayMaxOverlap + 1e-9) {
      const other = o.a === p.slug ? o.b : o.a
      reasons.push(`${other}와 겹침 ${o.inter}/${o.union} (기준 1/3 이하)`)
     }
    }
   }
  }

  return {
   type: p.type,
   slug: p.slug,
   title: p.title,
   introLen,
   approved: p.approved,
   pass: reasons.length === 0,
   metric,
   reasons,
   detail,
   page: p
  }
 })

 return {today: snap.today, rules: RULES, snap, results, forOverlaps, dayOverlaps}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
 const out = evaluate('.')
 console.log(`# TABION 안내 페이지 판정 · ${out.today} JST`)
 console.log(`전체 등록 목록: ${out.results.length}개 | 통과: ${out.results.filter(r => r.pass).length}개 | 탈락: ${out.results.filter(r => !r.pass).length}개 | 승인(approved:true): ${out.results.filter(r => r.approved).length}개`)
 console.log(`전체 장소 기준 통과: ${out.snap.passingSpots.length}곳 (${out.snap.passingSpots.join(', ')})`)
 console.log(`조건 모음 집계: 실내+수유·교환 ${out.snap.filters.rain_indoor.length}곳 / 수유실(조건없음) ${out.snap.filters.nursing_open.length}곳 / 분유용 온수 ${out.snap.filters.formula_water.length}곳 / 유모차 대여 ${out.snap.filters.stroller_loan.length}곳\n`)

 console.table(out.results.map(r => ({
  type: r.type,
  slug: r.slug,
  pass: r.pass ? '통과' : '탈락',
  approved: r.approved,
  intro: r.introLen + '자',
  metric: r.metric,
  reason: r.reasons.join('; ') || '-'
 })))

 console.log('\n## 지역 판정 (하카타·텐진·모모치 우선)')
 for (const z of [...RULES.pilotAreas, ...Object.keys(out.snap.areas).filter(k => !RULES.pilotAreas.includes(k))]) {
  const a = out.snap.areas[z]
  console.log(`- ${z.padEnd(10)}: ${a.passing.length >= RULES.areaMinSpots ? '통과' : '탈락'} | 충족 ${a.passing.length}곳 (${a.passing.join(', ') || '없음'}) / 반경 내 등록 ${a.total}곳`)
 }

 console.log('\n## 조건 모음 쌍별 겹침 (기준 60% 미만)')
 for (const o of out.forOverlaps) {
  console.log(`- ${o.a} vs ${o.b}: ${o.inter}/${o.union} (${(o.ratio * 100).toFixed(1)}%) -> ${o.ratio < RULES.forMaxOverlap ? '통과' : '탈락'}`)
 }

 console.log('\n## 하루 예시 쌍별 겹침 (기준 1/3 이하)')
 for (const o of out.dayOverlaps) {
  console.log(`- ${o.a} vs ${o.b}: ${o.inter}/${o.union} (${(o.ratio * 100).toFixed(1)}%) -> ${o.ratio <= RULES.dayMaxOverlap + 1e-9 ? '통과' : '탈락'}`)
 }
}
