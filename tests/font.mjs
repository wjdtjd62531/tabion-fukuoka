// Every Japanese character the app ships must be in TabionJP, or weights mix on devices that fall back.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {brotliDecompressSync} from 'node:zlib'

// Code points of a WOFF2 font's cmap. The cmap table is stored untransformed.
function covered(path){
 const b=fs.readFileSync(path),tags=['cmap','head','hhea','hmtx','maxp','name','OS/2','post','cvt ','fpgm','glyf','loca']
 let at=48,offset=0,cmap
 const num=()=>{let v=0,x;do{x=b[at++];v=v*128+(x&127)}while(x&128);return v}
 for(let i=b.readUInt16BE(12);i>0;i--){
  const flags=b[at++],known=flags&63
  const tag=known===63?b.toString('latin1',at,at+=4):tags[known]
  const length=num(),transformed=known===10||known===11?flags>>6!==3:flags>>6!==0
  const stored=transformed?num():length
  if(tag==='cmap')cmap=[offset,length]
  offset+=stored
 }
 const data=brotliDecompressSync(b.subarray(at,at+b.readUInt32BE(20))).subarray(cmap[0],cmap[0]+cmap[1])
 const set=new Set()
 for(let i=0;i<data.readUInt16BE(2);i++){
  const t=data.readUInt32BE(8+i*8),format=data.readUInt16BE(t)
  if(format===12)for(let g=0;g<data.readUInt32BE(t+12);g++){
   const r=t+16+g*12
   for(let c=data.readUInt32BE(r);c<=data.readUInt32BE(r+4);c++)set.add(c)
  }
  if(format===4){
   const n=data.readUInt16BE(t+6),ends=t+14,starts=ends+n+2,deltas=starts+n,offsets=deltas+n
   for(let s=0;s<n;s+=2){
    const first=data.readUInt16BE(starts+s),last=data.readUInt16BE(ends+s),range=data.readUInt16BE(offsets+s)
    for(let c=first;c<=last&&c<0xffff;c++){
     let glyph=range?data.readUInt16BE(offsets+s+range+(c-first)*2):c
     if(!range||glyph)glyph=(glyph+data.readUInt16BE(deltas+s))&0xffff
     if(glyph)set.add(c)
    }
   }
  }
 }
 return set
}
const font=covered('TabionJP.woff2'),zh=new Set(fs.readFileSync('research/font-zh.txt','utf8').trim())
// The same files and ranges as research/font.py.
const tracked=execFileSync('git',['ls-files','*.js','*.html'],{encoding:'utf8'}).split('\n').filter(f=>f&&!f.includes('/')&&f!=='leaflet.js')
const files=[...tracked,'assets.json','manifest.webmanifest']
const used=new Set(files.flatMap(f=>fs.readFileSync(f,'utf8').match(/[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/g)??[]))
const missing=[...used].filter(c=>!zh.has(c)&&!font.has(c.codePointAt(0)))
assert.equal(missing.join(''),'','characters missing from TabionJP.woff2 (python research/font.py)')
// Japanese must never be excused as Chinese-only.
for(const c of '午木方法福岡博多授乳室館')assert.ok(!zh.has(c)&&font.has(c.codePointAt(0)),c)
console.log('PASS Japanese font',used.size,'characters,',zh.size,'Chinese-only')
