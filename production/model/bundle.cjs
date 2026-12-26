'use strict'
// Lossless RGBA atlas writer for the local WebGL reader. No rotation or resampling.
// Reserve a transparent gutter on all four sides of every original texture.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs')
const {dest}=require('./rigfiles.cjs'),{all}=require('./sources.cjs')
const edge=4096,pad=2
const dirFor=k=>path.join(dest,'实时',k)
const dataFor=k=>JSON.parse(fs.readFileSync(path.join(__dirname,'jobs',k,'map.json'),'utf8'))
const prefix=k=>'window.RIGS=window.RIGS||{};window.RIGS.'+k+'='
const uri='data:image/png;base64,'
function check(x,msg){if(!x)throw Error(msg)}
function overlaps(a,b){
  return a.x<b.x+b.w&&a.y<b.y+b.h&&a.x+a.w>b.x&&a.y+a.h>b.y
}
function contains(a,b){
  return b.x>=a.x&&b.y>=a.y&&b.x+b.w<=a.x+a.w&&b.y+b.h<=a.y+a.h
}
function take(s,r) {
 const f=[]
 for(const a of s.free){
  if(!overlaps(a,r)){f.push(a);continue}
  if(a.x<r.x)f.push({...a,w:r.x-a.x})
  if(a.y<r.y)f.push({...a,h:r.y-a.y})
  if(a.x+a.w>r.x+r.w)f.push({...a,x:r.x+r.w,w:a.x+a.w-r.x-r.w})
  if(a.y+a.h>r.y+r.h)f.push({...a,y:r.y+r.h,h:a.y+a.h-r.y-r.h})
 }
 for(let i=f.length-1;i>=0;i--){
  const rect=f[i]
  for(let j=0;j<f.length;j++)if(i!==j&&contains(f[j],rect)){f.splice(i,1);break}
 }
 s.free=f
 s.w=Math.max(s.w,r.x+r.w)
 s.h=Math.max(s.h,r.y+r.h)
 s.placed.push(r)
}
function plan(items,order,mode,width){
 const list=items.map(({w,h},i)=>({i,w:w+pad*2,h:h+pad*2})).sort((a,b)=>order(b)-order(a)||b.w*b.h-a.w*a.h)
 const sheets=[]
 for(const a of list){
   check(a.w<=width&&a.h<=edge,'texture exceeds page')
   let best=null
   for(const s of sheets){
    for(const b of s.free){
     if(b.w<a.w||b.h<a.h)continue
     const dx=b.w-a.w,dy=b.h-a.h
     const cost=mode===0?Math.min(dx,dy)*edge+Math.max(dx,dy):mode===1?(b.y+a.h)*edge+b.x:Math.max(s.w,b.x+a.w)*Math.max(s.h,b.y+a.h)-s.w*s.h+Math.min(dx,dy)
     if(!best||best.cost>cost)best={s,x:b.x,y:b.y,cost}
    }
    if(best)break
   }
   if(!best){
     const s={w:0,h:0,placed:[],free:[{x:0,y:0,w:width,h:edge}]}
     sheets.push(s)
     best={s,x:0,y:0}
   }
   take(best.s,{...a,x:best.x,y:best.y})
 }
 return {sheets,cost:sheets.reduce((sum,a)=>sum+a.w*a.h,0)+sheets.length*200000}
}
function pack(items){
 const width=Math.min(edge,Math.max(...items.map(a=>a.w+2*pad),Math.ceil(Math.sqrt(items.reduce((v,a)=>v+(a.w+2*pad)*(a.h+2*pad),0))*1.08)))
 let best
 for(const [sort,mode,limit] of [[a=>a.w*a.h,0,width],[a=>a.h,1,edge],[a=>a.w*a.h,2,edge],[a=>Math.max(a.w,a.h),0,edge]]){
  const result=plan(items,sort,mode,limit)
  if(!best||best.cost>result.cost)best=result
 }
 return best.sheets
}
function buildPage(s,items,dir){
 const data=Buffer.alloc(s.w*s.h*4)
 for(const r of s.placed){
   const a=items[r.i],src=PNG.sync.read(fs.readFileSync(path.join(dir,a.png)))
   check(src.width===a.w&&src.height===a.h,'wrong source dimensions '+a.png)
   const row=a.w*4
   for(let j=0;j<a.h;j++)src.data.copy(data,((r.y+pad+j)*s.w+r.x+pad)*4,j*row,(j+1)*row)
 }
 const compressed=PNG.sync.write({width:s.w,height:s.h,data},{filterType:4,deflateLevel:4})
 const decoded=PNG.sync.read(compressed)
 check(decoded.width===s.w&&decoded.height===s.h&&decoded.data.equals(data),'RGBA mismatch')
 return uri+compressed.toString('base64')
}
function write(k){
 const {items,...model}=dataFor(k),dir=dirFor(k),file=path.join(dir,'纹理.js')
 if(fs.existsSync(file))return
 const sheets=pack(items)
 sheets.forEach((s,i)=>s.placed.forEach(r=>{
   const a=items[r.i]
   a.atlas=[i,r.x+pad,r.y+pad,a.w,a.h]
 }))
 const fd=fs.openSync(file,'wx')
 try{
   fs.writeFileSync(fd,prefix(k)+JSON.stringify({...model,items}).slice(0,-1)+',"pages":[')
   for(const [i,s] of sheets.entries()){
      fs.writeFileSync(fd,(i?',':'')+'"'+buildPage(s,items,dir)+'"')
   }
   fs.writeFileSync(fd,']};')
 }finally{fs.closeSync(fd)}
}
function verify(k){
 const source=dataFor(k),file=path.join(dirFor(k),'纹理.js')
 const js=fs.readFileSync(file,'utf8')
 check(js.startsWith(prefix(k))&&js.endsWith('};'),'wrapper '+k)
 const {pages,items,...body}=JSON.parse(js.slice(prefix(k).length,-1))
 check(items.length===source.items.length&&JSON.stringify(body)===JSON.stringify((({items,...m})=>m)(source)),'metadata '+k)
 const dims=pages.map(str=>{
   check(str.startsWith(uri),'page URI')
   const png=Buffer.from(str.slice(uri.length,uri.length+48),'base64')
   const w=png.readUInt32BE(16),h=png.readUInt32BE(20)
   check(w>0&&h>0&&w<=edge&&h<=edge,'dimensions '+k)
   check(Buffer.from(str.slice(-24),'base64').subarray(-8).toString('hex')==='49454e44ae426082','page terminator '+k)
   return {x:0,y:0,w,h,used:[]}
 })
 for(const [i,{atlas,...a}] of items.entries()){
   check(JSON.stringify(a)===JSON.stringify(source.items[i]),'order or source '+k)
   const [idx,x,y,w,h]=atlas,s=dims[idx]
   const r={x:x-pad,y:y-pad,w:w+pad*2,h:h+pad*2}
   check(w===a.w&&h===a.h&&s&&contains(s,r)&&!s.used.some(b=>overlaps(b,r)),'padding '+k+'/'+i)
   s.used.push(r)
 }
 return [items.length,pages.length,dims.reduce((v,a)=>v+a.w*a.h,0),fs.statSync(file).size]
}
module.exports={write,verify}
if(require.main===module){
 const chosen=process.argv.slice(2).filter(k=>!k.startsWith('--'))
 const keys=chosen.length?chosen:all.map(a=>a.k)
 let totals=[0,0,0,0]
 for(const k of keys){
   check(all.some(a=>a.k===k),'unknown key '+k)
   if(!process.argv.includes('--verify'))write(k)
   const result=verify(k)
   console.log(k,...result)
   totals=totals.map((a,i)=>a+result[i])
   if(global.gc)global.gc()
 }
 console.log('verified',keys.length,...totals)
}
