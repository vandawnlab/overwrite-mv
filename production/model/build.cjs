'use strict'
const {root,out,all}=require('./sources.cjs')
const fs=require('fs'),path=require('path'),{PNG}=require('pngjs'),cv=require('@napi-rs/canvas'),ps=require('ag-psd')
ps.initializeCanvas(cv.createCanvas)
const {join}=path, mk=p=>fs.mkdirSync(p,{recursive:true}), put=(f,d)=>fs.writeFileSync(f,d)
function bake(w,h,paint) {
  const c=cv.createCanvas(w,h),ctx=c.getContext('2d')
  paint(ctx)
  const data=ctx.getImageData(0,0,w,h).data
  c.width=c.height=1
  return {width:w,height:h,data}
}
async function art(f){
 if(f.endsWith('.png')){let {width,height,data}=PNG.sync.read(fs.readFileSync(f));return {width,height,data:new Uint8ClampedArray(data.buffer,data.byteOffset,data.length)}}
 let i=await cv.loadImage(f)
 return bake(i.width,i.height,g=>g.drawImage(i,0,0))
}
function save(f,a){put(f,PNG.sync.write(a,{deflateLevel:4,filterType:4}))}
const clamp=(v,m)=>Math.max(0,Math.min(m,v))
function clipPart(source,occupied,ref,d,margin,under=0){
 const {width:W,height:H,data:base}=source,rx=W/ref.w,ry=H/ref.h
 const p=d?new cv.Path2D(d):null
 let [x0,y0,x1,y1]=p?p.computeTightBounds():[0,0,ref.w,ref.h]
 const x=clamp(Math.floor(x0*rx)-margin-1,W),y=clamp(Math.floor(y0*ry)-margin-1,H)
 const w=clamp(Math.ceil(x1*rx)+margin+1,W)-x,h=clamp(Math.ceil(y1*ry)+margin+1,H)-y
 if(w<1||h<1)return
 const a=p?bake(w,h,g=>{g.setTransform(rx,0,0,ry,-x,-y);g.fill(p)}).data:null
 const data=new Uint8ClampedArray(w*h*4),covered=margin?new Uint8Array(w*h):null
 let l=w,r=-1,t=h,b=-1,count=0
 for(let j=0,u=0;j<h;j++)for(let i=0,s=(j+y)*W+x;i<w;i++,s++,u++){
   const sa=base[s*4+3],o=occupied[s]
   if(!sa)continue
   if(o>=1){if(margin && sa>=250)covered[u]=1;continue}
   const m=a?a[u*4+3]/255:1
   if(!m)continue
   // The same RGB sample underlies both sides of an antialiased division.
   // Adjust the lower alpha to preserve the plate's original transparency.
   const alpha=Math.round(255*(1-o)*m*sa/(255-o*sa))
   occupied[s]=o+(1-o)*m
   if(alpha<=0)continue
   data[u*4]=base[s*4];data[u*4+1]=base[s*4+1];data[u*4+2]=base[s*4+2];data[u*4+3]=alpha
   l=Math.min(l,i);r=Math.max(r,i);t=Math.min(t,j);b=Math.max(b,j);count++
 }
 if(!count)return
 if(under && a){require("./support.cjs")(data,a,covered,w,h,under);l=0;t=0;r=w-1;b=h-1}
 // Grow lower textures only in the opaque or near-opaque interior. Never fill a transparent silhouette.
 if(margin&&!under){
  const work=new Int32Array(w*h)
  let head=0,tail=0
  for(let j=t;j<=b;j++)for(let i=l,u=t*w+l+(j-t)*w;i<=r;i++,u++)
   if(data[4*u+3]>=216&&((i&&covered[u-1])||(i+1<w&&covered[u+1])||covered[u+w]||covered[u-w]))work[tail++]=u
  const extend=(v,u)=>{
    if(covered[v]!==1)return
    const k=4*v,z=4*u
    data[k]=data[z];data[k+1]=data[z+1];data[k+2]=data[z+2];data[k+3]=255
    covered[v]=2;work[tail++]=v
  }
  for(let step=1;step<=margin&&head<tail;step++){
   const end=tail
   for(;head<end;head++){
    const u=work[head],col=u%w
    if(col)extend(u-1,u);if(col<w-1)extend(u+1,u)
    extend(u-w,u);extend(u+w,u)
    if(step%3===1){if(col){extend(u-w-1,u);extend(u+w-1,u)}if(col<w-1){extend(u-w+1,u);extend(u+w+1,u)}}
   }
  }
  l=Math.max(0,l-margin);r=Math.min(w-1,r+margin);t=Math.max(0,t-margin);b=Math.min(h-1,b+margin)
 }
 const width=r-l+1,height=b-t+1,trim=new Uint8ClampedArray(width*height*4)
 for(let j=0;j<height;j++)trim.set(data.subarray(4*((j+t)*w+l),4*((j+t)*w+r+1)),j*width*4)
 return {left:l+x,top:t+y,imageData:{width,height,data:trim},visiblePixels:count}
}
// Recover long, separate light or ink strands inside authored locks by tracing
// local contrast normal to the strokes. Use neighbouring fibres for the overlap.
function detail(layer,cutoff) {
 const {width:w,height:h,data:D}=layer.imageData
 if(w<18||h<18||w*h<2300)return []
 const val=new Int16Array(w*h),feature=new Int8Array(w*h),seen=new Uint8Array(w*h)
 for(let i=0;i<w*h;i++)val[i]=D[4*i+3]>=250?(D[4*i]*3+D[4*i+1]*5+D[4*i+2]*2)/10:-1024
 const dirs=[0,1,w,w+1,w-1]
 for(let y=4;y<h-4;y++)for(let x=4,i=y*w+4;x<w-4;x++,i++){
  if(val[i]<32||D[i*4+1]>D[i*4]+35)continue
  let best=17
  for(let d=1;d<=4;d++){
   let off=dirs[d]*3
   if(val[i+off]<0||val[i-off]<0)continue
   let p=val[i]-val[i+off],q=val[i]-val[i-off],score=Math.min(Math.abs(p),Math.abs(q))
   if(p*q>0&&score>best){feature[i]=p>0?d:-d;best=score}
  }
 }
 let hits=[]
 for(let i=0;i<w*h;i++){
  if(!feature[i]||seen[i])continue
  const stack=[i];seen[i]=1;let x0=w,y0=h,x1=0,y1=0
  for(let j=0;j<stack.length;j++){
   const u=stack[j],x=u%w,y=(u-x)/w
   if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y
   for(let v=u-w;v<=u+w;v+=w)for(let k=v-1;k<=v+1;k++){
    if(!seen[k]&&feature[k]*feature[u]>0){seen[k]=1;stack.push(k)}
   }
  }
  const length=Math.hypot(x1-x0,y1-y0)
  if(length>=cutoff&&stack.length<length*4.7)hits.push({x0,y0,x1,y1,stack,length})
 }
 return hits.sort((a,b)=>b.length-a.length).slice(0,7).map(({x0,y0,x1,y1,stack},index)=>{
  const width=x1-x0+1,height=y1-y0+1,data=new Uint8ClampedArray(width*height*4)
  for(let u of stack){
   let ix=u%w-x0,iy=Math.floor(u/w)-y0,j=4*(iy*width+ix),o=dirs[Math.abs(feature[u])]*3
   for(let c=0;c<3;c++){data[j+c]=D[4*u+c];D[4*u+c]=(D[4*(u+o)+c]+D[4*(u-o)+c])/2}
   data[j+3]=255
  }
  return {left:layer.left+x0,top:layer.top+y0,imageData:{width,height,data},visiblePixels:stack.length,group:layer.group,title:layer.title+'·'+(feature[stack[0]]>0?'亮丝':'暗丝')+String(index+1).padStart(2,'0'),fiber:true}
 })
}

function check(file,source){
 const doc=ps.readPsd(fs.readFileSync(file),{useImageData:true,skipCompositeImageData:true,skipThumbnail:true})
 const W=source.width,H=source.height,b=source.data,A=new Float32Array(W*H*4)
 let count=0,visible=0,missing=0
 function walk(children,show){
  for(let l of children){
   if(l.children){walk(l.children,show&&!l.hidden);continue}
   count++
   if(!l.imageData)throw Error('empty '+l.name)
   if(l.hidden||!show)continue
   visible++
   const {width:w,height:h,data:D}=l.imageData
   for(let j=0,u=0;j<h;j++)for(let x=0,i=4*((l.top+j)*W+l.left);x<w;x++,i+=4,u+=4){
    if(!D[u+3])continue
    const t=D[u+3]/255,s=1-t
    A[i]=t*D[u]+A[i]*s;A[i+1]=t*D[u+1]+A[i+1]*s;A[i+2]=t*D[u+2]+A[i+2]*s;A[i+3]=D[u+3]+A[i+3]*s
   }
  }
 }
 walk(doc.children,true)
 let err=0,max=0,bad=0
 for(let i=0;i<A.length;i+=4){
  const a=b[i+3]/255
  let diff=Math.max(Math.abs(b[i+3]-A[i+3]),Math.abs(b[i]*a-A[i]),Math.abs(b[i+1]*a-A[i+1]),Math.abs(b[i+2]*a-A[i+2]))
  if(diff>6)bad++
  if(a>0.5&&!A[i+3])missing++
  max=Math.max(max,diff);err+=diff
 }
 return {count,visible,missing,bad,mean:+(err/(W*H)).toFixed(7),max:+max.toFixed(3)}
}
async function build(rec,ref){
 const {k,base,file}=rec,source=await art(join(root,file)),{width:W,height:H}=source,occupied=new Float32Array(W*H),layers=[],empty=[]
 const dst=join(out,'部件',k),psdir=join(out,'PSD',rec.section),vecdir=join(out,'蒙版')
 for(const p of [dst,psdir,vecdir])mk(p)
 const pic=await cv.loadImage(join(root,file)),thumb=cv.createCanvas(384,248)
 const ratio=Math.min(384/W,248/H)
 const tg=thumb.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(pic,(384-W*ratio)/2,(248-H*ratio)/2,W*ratio,H*ratio)
 put(join(dst,'index.png'),thumb.toBuffer('image/png'))
 const transp=source.data.some((a,i)=>i%4===3&&a===0)
 const steps=[...ref.parts,['底层',transp?'未覆盖的轮廓与细节':'场景底色与余景',null]]
 if(!ref.parts.length)throw Error('no paths')
 for(const [group,title,d] of steps){
  let mm= /瞳|睫|眼|高光|星芒|泪|游丝|细丝|发丝|细线|鼻|嘴|眉|唇/.test(title)?2:/脸|面部|肤|底层|背景|远景|余景|裙/.test(title)?22:9
  const margin=Math.max(1,Math.round(mm*Math.min(W/1200,1.6)))
  const under=/眼白$/.test(title)?1:/(虹膜|虹膜主色|瞳仁|瞳孔)$/.test(title)?2:/(脸部|脸颊|面部|脸底|面底|脸|底肤)$/.test(title)?3:0
  const item=clipPart(source,occupied,ref,d,margin,under)
  if(!item){if(d)empty.push(title);continue}
  const layer={...item,title,group}
  if(k!=='iris'&&W>610&&/前发|后发|头发|发束|长发|顶发|头顶|髮|刘海|鬓|长卷|发梢|发尾|额发|侧发|散发|长辫/.test(group+title)&&!/发丝|游丝|细丝|眉|发饰|头饰|蝴蝶|花|眼|羽冠|蕾丝|线条/.test(group+title)){
   layers.push(...detail(layer,Math.max(23,Math.round(W/45))))
  }
  layers.push(layer)
 }
 if(k==='bloom' && fs.existsSync(join(__dirname,'face.png'))){
  const face=await cv.loadImage(join(__dirname,'face.png'))
  layers.splice(layers.findIndex(a=>a.title==='面部'),0,{group:'补绘备选',title:'五官下方净面 · 可选',left:380,top:103,hidden:true,imageData:bake(487,472,g=>g.drawImage(face,0,0,487,472))})
 }
 for(const alt of ref.alts||[]){
   let src=await art(join(root,alt.file))
   let item=clipPart(src,new Float32Array(W*H),ref,alt.d,0)
   if(item){
    item.left+=Math.round((alt.dx||0)*W/ref.w);item.top+=Math.round((alt.dy||0)*H/ref.h)
    layers.splice(layers.findIndex(z=>z.group===alt.before),0,{...item,title:alt.name,group:alt.group,hidden:true})
   }
 }

 if(k==='crowd'){
   const layer={group:'备用背景',title:'独守书页 · 隐去两侧人物',left:0,top:0,hidden:true,imageData:await art(join(root,'trialCurrent/03.jpg'))}
   layers.splice(layers.findIndex(a=>a.group==='巨书'),0,layer)
 }
 if(k==='gallery'){
   const stage=await require('./stage.cjs')()
   const light=stage.light.getContext('2d')
   light.drawImage(stage.fixed,0,990,W,H-990,0,990,W,H-990)
   const idx=layers.findIndex(a=>a.group==='五扇亮窗')
   const support=[],base=bake(W,H,g=>g.drawImage(stage.light,0,0))
   for(const [i,d] of ref.portals.entries()){
     const item=clipPart(base,new Float32Array(W*H),ref,d,0)
     support.push({...item,group:'备用亮窗',title:['星月','时钟','金线','森林','秋千'][i]+' · 去残影',hidden:true})
   }
   support.push({group:'备用背景',title:'亮窗与补齐的地面',left:0,top:0,imageData:base,hidden:true},
    {group:'备用背景',title:'暗窗回廊 · 无人物',left:0,top:0,imageData:bake(W,H,g=>g.drawImage(stage.fixed,0,0)),hidden:true})
   layers.splice(idx,0,...support)
 }

 let idx=0,meta=[],tree=[],folder
 for(const item of layers){
   let {left,top,imageData,title,group,hidden=false,fiber=false,visiblePixels}=item
   const {width:w,height:h}=imageData, num=String(++idx).padStart(3,'0')
   if(!folder||folder.id!==group){folder={name:String(tree.length+1).padStart(2,'0')+' '+group,children:[],opened:false,id:group};tree.unshift(folder)}
   const name=num+' '+title
   folder.children.unshift({name,left,top,imageData,hidden})
   const png=num+'.png';save(join(dst,png),imageData)
   meta.push({name,group:folder.name,png,left,top,w,h,hidden,fiber,visiblePixels})
 }
 for(const g of tree)delete g.id
 const psfile=join(psdir,base+'.psd')
 const buffer=ps.writePsdBuffer({width:W,height:H,imageData:source,children:tree},{noBackground:true,generateThumbnail:false})
 put(psfile,buffer)
 const qa=check(psfile,source)
 if(qa.count!==layers.length||qa.missing)throw Error(k+' invalid layers '+JSON.stringify(qa))
 const info={...rec,width:W,height:H,groups:tree.length,qa,empty,meta,psd:'PSD/'+rec.section+'/'+base+'.psd',bytes:buffer.length}
 put(join(dst,'图层.json'),JSON.stringify(info,null,2))
 const svg=['<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+ref.w+' '+ref.h+'" preserveAspectRatio="none">']
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 for(const [g,n,d]of ref.parts.slice().reverse())svg.push('<path fill="none" stroke="#b36d9c" stroke-width="0.6" id="'+esc(g+'_'+n)+'" d="'+d+'"><title>'+esc(n)+'</title></path>')
 put(join(vecdir,base+'.svg'),svg.join('\n')+'\n</svg>')
 console.log(k,W,H,JSON.stringify(qa),'fibers',meta.filter(a=>a.fiber).length,'empty',empty.join(' '))
}
async function run(){
 const keys=process.argv.slice(2)
 for(const rec of all){
  if(keys.length&&!keys.includes(rec.k))continue
  let ref
  for(const f of ['layouts']){
   if(!fs.existsSync(join(__dirname,f+'.cjs')))continue
   ref=require('./'+f+'.cjs')[rec.k];if(ref)break
  }
  if(!ref){console.log('skip',rec.k);continue}
  await build(rec,ref)
  if(global.gc)global.gc()
 }
}
run().catch(e=>{console.error(e);process.exitCode=1})
