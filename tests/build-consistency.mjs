import fs from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const root=fs.mkdtempSync(path.join(tmpdir(),'tabion-'))
try{
 for(const name of fs.readdirSync('.'))if(name==='research'||/\.(js|json|css|html|webmanifest|png|jpg|webp|woff2)$/.test(name))fs.cpSync(name,path.join(root,name),{recursive:true})
 const build=()=>spawnSync(process.execPath,['research/build.mjs'],{cwd:root,encoding:'utf8'})
 const files=['evidence.js','sw.js']
 const check=()=>{for(const f of files)assert.ok(fs.readFileSync(f).equals(fs.readFileSync(path.join(root,f))),f+' needs rebuilding')}
 for(let i=0;i<2;i++){const r=build();assert.equal(r.status,0,r.stderr);check()}
 for(const [name,change] of [
  ['calendar',c=>c.exceptions.push(c.exceptions[0])],
  ['calendar',c=>c.exceptions[0].windows=['19:00-18:00']],
  ['field',c=>c.push({approved:false})],
  ['public',c=>c.push(c.at(-1))],
  ['reviews',c=>c['canal.s']={index:1,digest:'outdated'}],
  ['food',c=>c[0].parent='nonexistent'],
  ['nearby',c=>c.play[0][0]=35.6],
  ['nearby',c=>c.seats.push(c.seats[0])]
 ]){
  const file='research/'+name+'.json',temp=path.join(root,file),value=JSON.parse(fs.readFileSync(file))
  change(value);fs.writeFileSync(temp,JSON.stringify(value));assert.notEqual(build().status,0,name);check();fs.copyFileSync(file,temp)
 }
 for(const [from,to] of [["access:'women_only'","access:'men_only'"],["d:{s:'yes',","d:{s:'yes',access:'shared',"]]){
  const temp=path.join(root,'data.js'),source=fs.readFileSync('data.js','utf8')
  assert.ok(source.includes(from));fs.writeFileSync(temp,source.replace(from,to));assert.notEqual(build().status,0,to);check();fs.copyFileSync('data.js',temp)
 }
 fs.appendFileSync(path.join(root,'pilot.js'),'\n// cache-test')
 assert.equal(build().status,0)
 assert.notEqual(fs.readFileSync('sw.js','utf8'),fs.readFileSync(path.join(root,'sw.js'),'utf8'))
 console.log('PASS reproducible clean build, rollback, stale review and cache invalidation')
}finally{fs.rmSync(root,{recursive:true,force:true})}
