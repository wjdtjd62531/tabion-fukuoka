import fs from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {check} from '../research/assets.mjs'
const root=fs.mkdtempSync(path.join(tmpdir(),'tabion-assets-'))
const at=f=>path.join(root,f)
const fails=(why,options)=>{const {errors}=check(root,options);assert.ok(errors.some(e=>e.includes(why)),why+' not reported: '+errors)}
try{
 for(const name of fs.readdirSync('.'))if(name==='research'||/\.(js|json|css|html|webmanifest|png|jpg|webp|woff2)$/.test(name))fs.cpSync(name,at(name),{recursive:true})
 const original=fs.readFileSync('assets.json','utf8'),list=JSON.parse(original)
 assert.deepEqual(check(root).errors,[])
 // Removing any single entry fails.
 for(let i=0;i<list.length;i++){
  fs.writeFileSync(at('assets.json'),JSON.stringify(list.toSpliced(i,1)));fails(list[i].file+': no entry')
 }
 const build=spawnSync(process.execPath,['research/build.mjs'],{cwd:root,encoding:'utf8'})
 assert.ok(build.status!==0&&build.stderr.includes('no entry in assets.json'),'the build must fail too')
 const photo=list.findIndex(a=>a.file==='place-hakata.webp')
 for(const [change,why] of [
  [{sha256:'0'.repeat(64)},'sha256 differs'],[{ai_generated:true},'ai_generated'],[{ai_generated:'unknown'},'ai_generated'],
  [{source_url:'unknown'},'source_url'],[{author:'unknown',credit:'unknown'},'author or credit'],[{license:'unknown'},'license'],
  [{license:''},'missing field license'],[{kind:'illustration'},'kind photo'],[{kind:'Photo'},'invalid kind'],[{commercial:'OK'},'invalid commercial'],[{restrictions:['no-overlay']},'invalid restrictions']
 ]){
  const copy=structuredClone(list);Object.assign(copy[photo],change)
  fs.writeFileSync(at('assets.json'),JSON.stringify(copy));fails(why)
 }
 fs.writeFileSync(at('assets.json'),original)
 fs.mkdirSync(at('img'));fs.copyFileSync('logo.png',at('img/bay.PNG'));fails('img/bay.PNG: no entry');fails('retired');fs.rmSync(at('img'),{recursive:true})
 const css=fs.readFileSync('style.css')
 for(const rule of ['.x{background:#fff url(place-noko.webp)}',".x{--scene:url( './place-noko.webp?v=2' )}"]){
  fs.writeFileSync(at('style.css'),css+rule);fails('used as a background')
 }
 fs.writeFileSync(at('style.css'),css)
 const family=fs.readFileSync('family.js','utf8')
 fs.writeFileSync(at('family.js'),family.replace('viewBox="0 0 200 172"','viewBox="0 0 200 173"'));fails('#mascot: sha256')
 fs.writeFileSync(at('family.js'),family.replace(/\r?\n/g,'\r\n'))
 assert.deepEqual(check(root).errors,[])
 fails('commercial ask',{paid:true});fails('commercial unknown',{paid:true})
 for(const [arg,status] of [['--release=paid',1],['--release=Paid',1]])assert.equal(spawnSync(process.execPath,['research/assets.mjs',arg],{cwd:root}).status,status)
 console.log('PASS asset rights: missing, altered, unlicensed, generated, overlaid, retired and paid release')
}finally{fs.rmSync(root,{recursive:true,force:true})}
