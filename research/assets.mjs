// Rights gate: every shipped image and font needs a verified entry in assets.json.
// node research/assets.mjs [--release=paid]
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
const media=/\.(avif|bmp|gif|ico|jpe?g|png|svg|webp|eot|otf|ttf|woff2?)$/i
const retired=/^(bay|places|dining|menus|ocean|stay|venues|harbor)\.[^.]+$/i
// Pictures drawn in code have no file to find, so they are named here.
const drawn=['family.js#mascot','family.js#shortcutArt']
const kinds=['photo','map','logo','icon','illustration','font']
const limits=['no_overlay','no_text','no_recolor']
const text='file kind place title author source_url license license_url credit changes retrieved_at sha256'.split(' ')
const known=v=>typeof v==='string'&&v.trim()!==''&&v!=='unknown'
const link=v=>known(v)&&v.startsWith('https://')
function walk(root,dir=''){
 return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{
  if(['.git','node_modules','private','review','dist'].includes(e.name))return []
  const file=dir+e.name
  return e.isDirectory()?walk(root,file+'/'):[file]
 })
}
// "family.js#mascot" is a picture drawn in code: hash that function's source, whatever the line endings.
function content(root,file){
 const [name,fn]=file.split('#')
 if(!fs.existsSync(path.join(root,name)))return null
 const data=fs.readFileSync(path.join(root,name))
 if(!fn)return data
 const source=data.toString('utf8').replace(/\r\n/g,'\n'),at=source.indexOf('\nfunction '+fn+'()')
 return at<0?null:source.slice(at+1,source.indexOf('\n}',at)+2)
}
export const sha256=(root,file)=>{
 const data=content(root,file)
 return data===null?null:createHash('sha256').update(data).digest('hex')
}
export function check(root='.',{paid=false}={}){
 const errors=[],warnings=[],seen=new Set(),files=walk(root)
 const list=JSON.parse(fs.readFileSync(path.join(root,'assets.json'),'utf8'))
 for(const a of list){
  const fail=why=>errors.push(a.file+': '+why)
  if(seen.has(a.file))fail('duplicate entry')
  seen.add(a.file)
  for(const k of text)if(typeof a[k]!=='string'||!a[k])fail('missing field '+k)
  // A misspelt value must not slip past the rules below.
  if(!kinds.includes(a.kind))fail('invalid kind')
  if(![true,false,'unknown'].includes(a.ai_generated))fail('invalid ai_generated')
  if(!['ok','ask','unknown'].includes(a.commercial))fail('invalid commercial')
  if(!Array.isArray(a.restrictions)||a.restrictions.some(r=>!limits.includes(r)))fail('invalid restrictions')
  const hash=sha256(root,String(a.file))
  if(!hash)fail('entry without a file')
  else if(hash!==a.sha256)fail('sha256 differs')
  if(/^place-/.test(a.file)&&a.kind!=='photo')fail('place pictures must be kind photo')
  if(a.kind==='photo'){
   if(a.ai_generated!==false)fail('photo with ai_generated '+a.ai_generated)
   if(!link(a.source_url))fail('photo without source_url')
   if(!known(a.author)&&!known(a.credit))fail('photo without author or credit')
   if(!known(a.license))fail('photo without license')
  }
  if(a.commercial!=='ok')(paid?errors:warnings).push(a.file+': commercial '+a.commercial)
 }
 for(const f of [...files.filter(f=>media.test(f)),...drawn]){
  if(!seen.has(f))errors.push(f+': no entry in assets.json')
  if(retired.test(path.basename(f)))errors.push(f+': retired image must not return')
 }
 // Any url() counts, including one kept in a custom property. Credits need an <img> with nothing on top.
 const locked=new Set(list.filter(a=>a.restrictions?.includes('no_overlay')).map(a=>path.basename(a.file)))
 for(const f of files.filter(f=>/\.(css|html|js)$/.test(f)))for(const [,quoted,plain] of fs.readFileSync(path.join(root,f),'utf8').matchAll(/url\(\s*(?:["']([^"']*)["']|([^)"']*))\s*\)/g)){
  const url=quoted??plain
  if(locked.has(path.basename(url.trim().split(/[?#]/)[0])))errors.push(f+': no_overlay photo used as a background '+url)
  if(/place-.*\$\{/.test(url))errors.push(f+': place photo background built in code '+url)
 }
 return {errors,warnings,count:list.length}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2)
 if(args.some(a=>a!=='--release=paid'))throw Error('Unknown option '+args.join(' '))
 const paid=args.length>0,{errors,warnings,count}=check('.',{paid})
 if(warnings.length)console.log('WARNING: ask the owner before commercial use\n'+warnings.map(w=>' - '+w).join('\n'))
 if(errors.length)console.error('FAIL'+(paid?' (paid release)':'')+'\n'+errors.map(e=>' - '+e).join('\n'))
 else console.log('PASS '+count+' assets')
 process.exitCode=errors.length?1:0
}
