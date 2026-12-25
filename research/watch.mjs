// Compares the hours the data files record with the pages they cite. Reports only; it never changes data.
//   node research/watch.mjs                  what needs a look
//   node research/watch.mjs --accept <url>…  these pages were read and compared (never accept a page unread)
// Needs the network, so it is not part of the build or the tests. How to act on a report: research/VERIFY.md
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

// Times written as 9:30, ９：３０, 9時30分, 午後7時半 or 6:00 PM, in minutes. "1時間" is a length, not a time.
function times(text){
 const out=new Set()
 for(const m of text.normalize('NFKC').replaceAll('正午','12:00').matchAll(/(午前|午後|오전|오후|上午|下午)?\s*(?<!\d)(\d{1,2})(?::(\d{2})|時(?!間)(?:(\d{1,2})分|(半))?)(?:\s*([ap])\.?m\b)?/gi)){
  let h=+m[2]
  const min=+(m[3]??m[4]??(m[5]?30:0))
  if((/午後|오후|下午/.test(m[1]||'')||/p/i.test(m[6]||''))&&h<12)h+=12
  if(h<=29&&min<60)out.add(h*60+min)
 }
 return out
}
assert.deepEqual([...times('９：３０～18時 午後7時半 1時間 6:00 PM')],[570,1080,1170])
assert.deepEqual([...times('正午～翌朝7時00分')],[720,420])

const file=name=>new URL(name,import.meta.url)
const json=name=>JSON.parse(fs.readFileSync(file(name)))
const today=new Date(Date.now()+9*3600000).toISOString().slice(0,10)
const calendar=json('calendar.json')
const facts=[]
const add=(id,url,ranges)=>url&&facts.push({id,url,values:ranges.filter(Boolean).flatMap(r=>r.split('-'))})
for(const [id,r] of Object.entries(calendar.policies))add(id+' 규칙',r.source,[r.food,r.loan,r.winter])
for(const r of calendar.exceptions)if(r.to>=today)add(`${r.id} ${r.from}~${r.to}`,r.source,r.windows||[])
add('공휴일 목록',calendar.holidays.source,[])
add('급환진료 접수 시간',calendar.clinics.source,Object.values(calendar.clinics.places).flatMap(r=>Object.values(r).filter(v=>typeof v==='string')))
const line=calendar.clinics.child
add('소아 전화 상담 시간',line.source,line.hours.split('|')[0].match(/\d{1,2}:\d\d/g))
for(const r of json('public.json'))if(r.key==='hours'||r.key==='closed')add(r.id+'.'+r.key,r.source,r.key==='hours'&&r.value?[r.value]:[])

const agent={'user-agent':'Mozilla/5.0 (compatible; source-check)'}
async function read(url){
 try{
  const res=await fetch(url,{headers:agent,signal:AbortSignal.timeout(30000)})
  if(!res.ok)return {error:'HTTP '+res.status}
  const bytes=await res.arrayBuffer(),head=new TextDecoder('latin1').decode(bytes.slice(0,4000))
  const charset=/charset=["']?([\w-]+)/i.exec(res.headers.get('content-type')||'')?.[1]||/charset=["']?([\w-]+)/i.exec(head)?.[1]||'utf-8'
  const html=new TextDecoder(charset).decode(bytes)
  // Inline tags go without a space: "9時30</span><span>分" is one time.
  const text=html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi,' ').replace(/<\/?(span|b|strong|em|i|u|font)\b[^>]*>/gi,'').replace(/<[^>]+>/g,' ').normalize('NFKC')
  const found=times(text)
  // Only times, dates and dated file names, so a new banner does not count as a change.
  const dates=text.match(/\d{1,2}月\d{1,2}日|\d{4}[/.]\d{1,2}[/.]\d{1,2}/g)||[]
  const files=[...html.matchAll(/(?:src|href)=["'][^"'?]*?([^/"'?]*(?<![0-9a-f])20\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(?![0-9a-f])[^/"'?]*\.(?:jpe?g|png|pdf))/gi)].map(m=>m[1])
  const mark=createHash('sha256').update(JSON.stringify([[...found].sort((a,b)=>a-b),[...new Set(dates)].sort(),[...new Set(files)].sort()])).digest('hex').slice(0,16)
  return {found,mark}
 }catch(e){return {error:e.cause?.code||e.name}}
}

const urls=[...new Set(facts.map(f=>f.url))]
const pages=new Map()
for(let i=0;i<urls.length;i+=6)await Promise.all(urls.slice(i,i+6).map(async url=>pages.set(url,await read(url))))
const minutes=v=>{const [h,m]=v.split(':');return h*60+ +m}
const known=fs.existsSync(file('watch.json'))?json('watch.json'):{}
// Every other cited page only has to exist. Map points are left out.
const others=[...new Set(['../data.js','public.json','food.json'].flatMap(f=>fs.readFileSync(file(f),'utf8').match(/https:\/\/[^\s'"\\<>)]+/g)||[]))]
 .filter(u=>!pages.has(u)&&!/msearch\.gsi\.go\.jp|openstreetmap\.org/.test(u))
const gone=[]
for(let i=0;i<others.length;i+=6)await Promise.all(others.slice(i,i+6).map(async url=>{
 try{
  const res=await fetch(url,{headers:agent,signal:AbortSignal.timeout(30000)})
  await res.body?.cancel()
  if(res.status===404||res.status===410)gone.push(url)
 }catch{}
}))
const report={'없어진 링크 (404)':gone.sort(),'열리지 않음':[],'기록한 시각이 원문 글자에 없음 (그림·PDF일 수 있으니 눈으로 확인)':[],'지난 대조 뒤 원문의 시각·날짜가 바뀜':[],'아직 대조하지 않음':[]}
const now={}
for(const url of urls){
 const page=pages.get(url),mine=facts.filter(f=>f.url===url),ids=mine.map(f=>f.id).join(', ')
 if(page.error){
  // A site that refuses scripts is read by hand, then asked about again after 30 days.
  if(page.error==='HTTP 403')now[url]={mark:'refused',missing:[],at:today}
  const seen=known[url]?.mark==='refused'&&Date.parse(today)-Date.parse(known[url].at)<30*864e5
  if(!(page.error==='HTTP 403'&&seen))report['열리지 않음'].push(`${ids} · ${page.error} · ${url}`)
  continue
 }
 const absent=mine.map(f=>[f.id,f.values.filter(v=>!page.found.has(minutes(v)))]).filter(([,v])=>v.length)
 const missing=absent.flatMap(([id,v])=>v.map(x=>id+' '+x)).sort()
 now[url]={mark:page.mark,missing,at:today}
 const last=known[url]
 if(last&&last.mark===page.mark&&String(last.missing)===String(missing))continue
 if(missing.length&&String(last?.missing)!==String(missing))report['기록한 시각이 원문 글자에 없음 (그림·PDF일 수 있으니 눈으로 확인)'].push(`${absent.map(([id,v])=>id+': '+v.join(', ')).join(' / ')} · ${url}`)
 if(last&&last.mark!==page.mark)report['지난 대조 뒤 원문의 시각·날짜가 바뀜'].push(`${ids} · ${url}`)
 if(!last)report['아직 대조하지 않음'].push(`${ids} · ${url}`)
}

const accept=process.argv.indexOf('--accept')
if(accept>0){
 const chosen=process.argv.slice(accept+1)
 const unread=chosen.filter(u=>!now[u])
 assert.ok(chosen.length&&!unread.length,'읽지 못했거나 자료에 없는 주소: '+unread.join(' '))
 for(const u of chosen)known[u]=now[u]
 fs.writeFileSync(file('watch.json'),JSON.stringify(Object.fromEntries(Object.entries(known).filter(([u])=>urls.includes(u)).sort()),null,1)+'\n')
 console.log('대조 기록',chosen.length,'건')
}else{
 console.log(`# TABION 원문 대조 · ${today} · 원문 ${urls.length}곳`)
 for(const [title,lines] of Object.entries(report))if(lines.length)console.log(`\n## ${title} (${lines.length})\n`+lines.map(l=>'- '+l).join('\n'))
 if(!Object.values(report).some(l=>l.length))console.log('\n볼 것 없음')
}
