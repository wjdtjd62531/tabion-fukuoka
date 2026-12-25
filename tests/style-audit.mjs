// Fails when style.css uses a value outside the token list, or styles something no script renders.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const raw=fs.readFileSync('style.css','utf8'),css=raw.replace(/\/\*[\s\S]*?\*\//g,'')
const tokens={
 color:['#14253E','#5B6673','#135BB4','#183854','#F6F8FC','#FFFFFF','#D9E2ED','#EAF3FF','#8A4B00','#FFF4DF','#B3261E','#FDECEA','#E4EFFC','#183854B3','#1838541F'],
 size:[12,13,15,17,20,24,30],weight:['400','600','700'],radius:['0','8px','12px','20px','999px'],space:[0,4,8,12,16,24,32],breakpoint:['640','1024','1280']
}
const problems=[],bad=(what,value)=>problems.push(what+': '+value)
const root=css.match(/:root\{([\s\S]*?)\}/)[1],vars=Object.fromEntries([...root.matchAll(/(--[\w-]+):([^;]+)/g)].map(m=>[m[1],m[2].trim()]))
const flat=v=>v.replace(/var\((--[\w-]+)\)/g,(_,k)=>vars[k]??bad('unknown variable',k))
// Colours: only the listed hex values, and only through :root.
for(const [hex] of css.matchAll(/#[0-9a-f]{3,8}\b(?=[^{}]*[;}])/gi))if(!tokens.color.includes(hex))bad('colour',hex)
for(const [hex] of css.replace(/:root\{[\s\S]*?\}/,'').matchAll(/:[^;{}]*#[0-9a-f]{3,8}\b/gi))bad('colour outside :root',hex)
for(const [fn] of css.matchAll(/\b(?:rgba?|hsla?|oklch|color-mix|linear-gradient|radial-gradient|text-shadow)\b/g))bad('colour or shadow',fn)
for(const [,body] of css.replace(/@font-face\{[^}]*\}/g,'').matchAll(/\{([^{}]*)\}/g))for(const part of body.split(';')){
 const at=part.indexOf(':');if(at<0)continue
 const key=part.slice(0,at).trim(),value=flat(part.slice(at+1).trim())
 if(key==='color'||key.startsWith('background')||key.startsWith('border')||key==='fill')for(const w of value.match(/\b(?:white|black|red|gray|grey|blue|green|yellow|orange)\b/g)||[])bad('named colour',w)
 if(key==='box-shadow'&&!['var(--lift)','var(--scrim)'].includes(part.slice(at+1).trim()))bad('shadow',value)
 if(key==='font-size'&&!tokens.size.some(n=>value===n+'px'))bad('font-size',value)
 if(key==='font'&&value!=='inherit'){
  const m=value.match(/^(\d+) (\d+)px\/([\d.]+) /)
  if(!m||!tokens.weight.includes(m[1])||!tokens.size.includes(+m[2])||!['1.6','1.35'].includes(m[3]))bad('font',value)
 }
 if(key==='font-weight'&&!tokens.weight.includes(value))bad('font-weight',value)
 if(key==='line-height'&&!['1.6','1.35'].includes(value))bad('line-height',value)
 if(key==='letter-spacing'&&!['0','-.01em','inherit'].includes(value))bad('letter-spacing',value)
 if(/^border(-\w+)*-radius$/.test(key)&&value.split(' ').some(v=>!tokens.radius.includes(v)))bad('border-radius',value)
 if(/^(padding|margin|gap|row-gap|column-gap)/.test(key))for(const [,n] of value.replace(/calc\((?:[^()]|\([^()]*\))*\)/g,'').matchAll(/(-?[\d.]+)px/g))if(!tokens.space.includes(Math.abs(n)))bad(key,value)
}
for(const [,n] of css.matchAll(/@media[^{]*?-width:(\d+)px/g))if(!tokens.breakpoint.includes(n))bad('breakpoint',n)
// Colours the scripts hand to the map must come from the same list.
for(const [hex] of fs.readFileSync('app.js','utf8').matchAll(/#[0-9a-f]{6}\b/gi))if(!tokens.color.includes(hex))bad('app.js colour',hex)
// Replaced palettes must not come back. See "Colors" in AGENTS.md.
const retired=/#(0B7468|0B3157|E6F5F2|E3F1F8|D9E2EA|F6F8FA|51606F)/i
for(const f of execFileSync('git',['ls-files'],{encoding:'utf8'}).split('\n'))
 if(/\.(css|js|mjs|html|json|webmanifest|md|py|yml)$/.test(f)&&!/^research\/|^evidence\.js$|^tests\/style-audit\.mjs$/.test(f)&&fs.existsSync(f)&&retired.test(fs.readFileSync(f,'utf8')))bad('retired colour',f)
// Every class and id in the sheet must be rendered by some script.
const source=['index.html','app.js','family.js','availability.js','planner.js','pilot.js','leaflet.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')
const selectors=css.replace(/@font-face\{[^}]*\}/g,'').replace(/\{[^{}]*\}/g,' ')
for(const name of new Set([...selectors.matchAll(/[.#]([a-z][\w-]*)/gi)].map(m=>m[1])))if(!new RegExp('(?<![\\w-])'+name+'(?![\\w-])').test(source))bad('unused selector',name)
if(problems.length){console.error([...new Set(problems)].join('\n'));process.exit(1)}
console.log('PASS style tokens',css.length,'bytes')
