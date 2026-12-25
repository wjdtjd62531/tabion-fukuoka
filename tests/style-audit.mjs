// Fails when style.css uses a value outside the token list, or styles something no script renders.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const raw=fs.readFileSync('style.css','utf8'),css=raw.replace(/\/\*[\s\S]*?\*\//g,'')
const tokens={
 color:['#14253E','#5B6673','#135BB4','#183854','#F6F8FC','#FFFFFF','#D9E2ED','#EAF3FF','#8A4B00','#FFF4DF','#B3261E','#FDECEA','#E4EFFC','#183854B3','#1838541F'],
 // The colours a family can choose: main, wash and shortcut background. Blue is the default above.
 themes:{blue:['#135BB4','#EAF3FF','#E4EFFC'],sky:['#006C9E','#E8F2F6','#DEECF2'],navy:['#1B2F7A','#EAECF3','#E1E4EE'],violet:['#6A35B0','#F3EDFC','#EDE4FA'],magenta:['#9C2D9C','#FBECFB','#F6E3F6'],green:['#1B6E3C','#E8F5EC','#E1F1E6'],olive:['#4A6B00','#EFF2E8','#E7ECDE'],mono:['#1F2933','#EBECED','#E2E3E4']},
 // The dark screen: the same names with other values, and a lighter tone of each colour.
 dark:'--ink:#E6EBF2;--sub:#A3AFBD;--bg:#10161F;--surface:#1A222E;--line:#313C4A;--warn:#F2B866;--warn-bg:#3A2B12;--danger:#FF9C94;--danger-bg:#42201E;--scrim:0 0 0 200vmax #000000B3;--lift:0 4px 16px #00000066',
 darkThemes:{blue:['#7FB4FF','#28364B','#2E3F58'],sky:['#5CCBFA','#233A4B','#274457'],navy:['#93A5FF','#2B344B','#323C58'],violet:['#C4A1FF','#32344B','#3C3B58'],magenta:['#F08BF0','#383149','#453755'],green:['#6FD08F','#263A3C','#2B4541'],olive:['#C2DB6A','#323C36','#38433A'],mono:['#F2F5F9','#343B46','#3A424D']},
 // Japanese only: 16px text, 14px small print, line height 1.7, the body text values of Japan's Digital Agency design system. Kanji need the room.
 ja:'--base:16px;--xs:14px;--credit:14px;--lh:1.7',
 size:[12,13,15,17,20,24,30],weight:['400','600','700'],radius:['0','8px','12px','20px','999px'],space:[0,4,8,12,16,24,32],breakpoint:['640','1024','1280']
}
const rest=css.replace(/\[data-(?:color=\w+|mode=dark)\]\{[^}]*\}|:root:lang\(ja\)\{[^}]*\}/g,'')
const problems=[],bad=(what,value)=>problems.push(what+': '+value)
const root=css.match(/:root\{([\s\S]*?)\}/)[1],vars=Object.fromEntries([...root.matchAll(/(--[\w-]+):([^;]+)/g)].map(m=>[m[1],m[2].trim()]))
const flat=v=>v.replace(/var\((--[\w-]+)\)/g,(_,k)=>vars[k]??bad('unknown variable',k))
// The two exceptions to the list hold exactly the listed values.
const ja=[...css.matchAll(/:root:lang\(ja\)\{([^}]*)\}/g)].map(m=>m[1])
if(ja.join()!==tokens.ja)bad('Japanese text values',ja.join())
const listed=themes=>Object.entries(themes).map(([k,[a,b,c]])=>k+`{--brand:${a};--brand-wash:${b};--sky:${c}}`).join()
const styled=before=>[...css.matchAll(new RegExp(before+'\\[data-color=(\\w+)\\](\\{[^}]*\\})','g'))].map(m=>m[1]+m[2]).join()
if(styled('(?<=\\n)')!==listed(tokens.themes))bad('theme colours',styled('(?<=\\n)'))
if(styled(' \\*\\)')!==listed(tokens.darkThemes))bad('dark theme colours',styled(' \\*\\)'))
if(css.match(/\n\[data-mode=dark\]\{color-scheme:dark;([^}]*)\}/)?.[1]!==tokens.dark)bad('dark values','')
// A theme colour must read as text on white, on the page and on its own wash (4.5:1), and must not look like the grey of small text,
// also with red-green colour blindness (Machado 2009): a difference of 20 or more in CIE Lab.
const linear=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
const light=hex=>linear(hex).reduce((n,c,i)=>n+c*[.2126,.7152,.0722][i],0),contrast=(a,b)=>{const [x,y]=[light(a),light(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)}
const times=(m,v)=>m.map(r=>r.reduce((n,x,i)=>n+x*v[i],0))
const sight=[[[1,0,0],[0,1,0],[0,0,1]],[[.152286,1.052583,-.204868],[.114503,.786281,.099216],[-.003882,-.048116,1.051998]],[[.367322,.860646,-.227968],[.280085,.672501,.047413],[-.01182,.04294,.968881]]]
const lab=v=>{const [x,y,z]=times([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]],v.map(c=>Math.min(1,Math.max(0,c)))).map((c,i)=>c/[.95047,1,1.08883][i]).map(c=>c>.008856?Math.cbrt(c):7.787*c+16/116);return [116*y-16,500*(x-y),200*(y-z)]}
const dark=Object.fromEntries(tokens.dark.split(';').map(x=>x.split(/:(.*)/)))
for(const [screen,at,list] of [['light',vars,tokens.themes],['dark',dark,tokens.darkThemes]]){
 const reads=(what,a,b)=>{if(contrast(a,b)<4.5)bad(`contrast ${screen} ${what}`,contrast(a,b).toFixed(2))}
 for(const on of ['--bg','--surface'])for(const c of ['--ink','--sub','--warn','--danger'])reads(c+on,at[c],at[on])
 reads('warn',at['--warn'],at['--warn-bg']);reads('danger',at['--danger'],at['--danger-bg'])
 for(const [k,[brand,wash,sky]] of Object.entries(list)){
  for(const on of [at['--surface'],at['--bg'],wash,sky])reads(k+on,brand,on)
  for(const on of [wash,sky])for(const c of ['--ink','--sub'])reads(k+c,at[c],on)
  for(const m of sight){const [a,b]=[brand,at['--sub']].map(h=>lab(times(m,linear(h)))),d=Math.hypot(...a.map((x,i)=>x-b[i]));if(d<20)bad(`too close to grey ${screen} `+k,d.toFixed(1))}
 }
}
const names=fs.readFileSync('family.js','utf8').match(/const colors=\{([^}]*)\}/)[1];if([...names.matchAll(/(\w+):/g)].map(m=>m[1]).join()!==Object.keys(tokens.themes).join())bad('theme names',names);if(Object.keys(tokens.themes).length%2)bad('an odd number of themes',names)
// Colours: only the listed hex values, and only through :root.
for(const [hex] of rest.matchAll(/#[0-9a-f]{3,8}\b(?=[^{}]*[;}])/gi))if(!tokens.color.includes(hex))bad('colour',hex)
for(const [hex] of rest.replace(/:root\{[\s\S]*?\}/,'').matchAll(/:[^;{}]*#[0-9a-f]{3,8}\b/gi))bad('colour outside :root',hex)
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
