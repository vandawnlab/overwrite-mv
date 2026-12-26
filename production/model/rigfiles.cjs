'use strict'
const fs=require('fs'),path=require('path'),cv=require('@napi-rs/canvas'),ps=require('ag-psd'),{PNG}=require('pngjs')
ps.initializeCanvas(cv.createCanvas)
const {all,out,root}=require('./sources.cjs'),poses=require('./poses.cjs'),{join}=path
const dest=join(out,'../runtime'),mkdir=f=>fs.mkdirSync(f,{recursive:true}),save=(f,b)=>fs.writeFileSync(f,b)
const scaled=(n,l,h)=>Math.max(l,Math.min(h,n))
const source=k=>join(out,'部件',k)
const info=k=>JSON.parse(fs.readFileSync(join(source(k),'图层.json'),'utf8'))
const clean=['bloom','hand','back','rural','wink','sleep','veil','mem','ink']
const field={star:0,horizon:1,unite:2,flames:7,smile:3,tears:3,open:4,shut:4,together:5,art4:0,art5:3}
function classify(k,a,j){
 let pose=poses[k],n=a.name.slice(4),g=a.group.slice(3),h=pose.head,cx=a.left+.5*a.w,cy=a.top+.5*a.h,side=cx<h[0]?'L_':'R_'
 const tag=z=>[z,z]
 if(g==='底层'||g==='底纸'||/星空|廊柱|标题|顶框|远景|光窗|星环|光影|花树|明暗|风景|星海|夜景|背景|地面|夜幕|夜色|图标/.test(g))return ['prop','bg']
 if(pose.style==='machine'){
  if(/眼球|眼核/.test(g))return [/眼心|光瞳|虹膜/.test(n)?'facedetail':'face','gear']
  if(/臂|机关|悬坠|轨道|悬浮|飘带|环轨/.test(g))return [/悬坠|飘带/.test(g)?'backhair':'handwear','mech']
  return [/人|机身|胸甲|天体/.test(g)?'topwear':'prop',/天体|雷光|头冠/.test(g)?'gear':'bg']
 }
 if(k==='gallery'&&!/长发|后发|翘发|长鬓|鬓发|飘带/.test(n))return [/残影/.test(g)?'topwear':'prop',/残影/.test(g)?'cast':'bg']
 if((k==='crowd'||k==='alone')&& !/昔涟/.test(g)){
  if(/巨书/.test(g))return ['prop','book']
  if(!/发|鬓|头纱|马尾|辫/.test(n))return ['topwear','cast']
 }
 if(/头饰|头冠|发饰|发冠|花饰|羽冠/.test(g))return ['headwear','crown']
 if(/后发|长发|发带|头发|侧发|头纱|长纱|披纱|纱幕|背发|外围发丝/.test(g)||/后发|尾发|发尾|长发|鬓后|头纱|发梢|尾巴|长鬓/.test(n))return [/刘海/.test(n)?'fronthair':'backhair','back']
 if(a.fiber||/刘海|前发|额发|眉前|发丝|游丝|飞发|发束|额前|鬓发/.test(g)||/刘海|额发|鬓|发束|马尾|碎发|发丝|飘丝|翘发|发卷|发辫|细发|发缕/.test(n))return ['fronthair','front']
 if(g==='耳羽'||/飘带|飘纱|披风|长袖|薄纱|绸带|袖带|纱带|纱尾|长绸|飘动/.test(n))return ['backhair','cloth']
 if(/眉/.test(n))return [side+'eyebrow','brow']
 if(/泪|闭睫|闭目|眼尾|眼褶|卧蚕/.test(n+g))return ['facedetail','detail']
 if(/下睫|下眼线/.test(n+g))return ['facedetail','lid']
 if(/睫|眼线/.test(n+g))return [side+'eyelash','lash']
 if(/眼白/.test(n))return [side+'eyewhite','white']
 if(/瞳|眼底|虹膜|星点|眼眸|眸光|眼光|反光|星光|瞳仁|主高光|流光|眼星|眸星|眼高|眸高/.test(n+g)&&!/手|身体|夜|星空|书|前景|花束|衣/.test(g))return [side+'irides','pupil']
 if(/嘴|唇|笑|口腔|舌/.test(n))return ['mouth_close','mouth']
 if(/鼻/.test(n))return ['nose','nose']
 if(/耳坠|耳环|耳饰/.test(n+g))return ['earwear','detail']
 if(/耳/.test(n))return ['ears','detail']
 if(/脸|面部|面底|面盘|面颊|面庞|面容|肤色/.test(n)&&!/手|划痕|擦痕|红/.test(n))return ['face','face']
 if(/五官|面部|脸部|耳颈|脸与耳|眼|泪|头部|光冠|腮红/.test(g+n))return ['facedetail','detail']
 if(/颈|脖/.test(n))return ['neck','body']
 if(/手|指|臂|腕|掌|爪|前肢/.test(n+g))return ['handwear','arm']
 if(/书|羽毛笔|页|笔尖/.test(n+g))return ['prop','book']
 if(/裙|腿|足|鞋|下摆/.test(n+g))return ['bottomwear','skirt']
 if(/饰|胸|肩|衣|领|身体|袖|服|躯干|腰/.test(g+n))return ['topwear','body']
 return ['prop','prop']
}
// Add texture overlap only under other layers. The exterior follows the alpha
// of the original silhouette. Fine fibres have a replacement in the parent lock.
function extend(layer,seen,W,H,span){
 const {data:D,width:w,height:h}=layer.imageData,ox=layer.left,oy=layer.top
 const L=Math.max(0,ox-span),T=Math.max(0,oy-span),rw=Math.min(W,ox+w+span)-L,rh=Math.min(H,oy+h+span)-T
 const N=rw*rh,buf=new Uint8ClampedArray(4*N),Q=new Int32Array(N),depth=new Uint8Array(N)
 let tail=0,head=0
 for(let j=0;j<h;j++){
   const v=(j+oy-T)*rw+ox-L
   buf.set(D.subarray(j*w*4,(j+1)*w*4),v*4)
   for(let x=0,i=v;x<w;x++,i++){
    if(buf[i*4+3]>=215){depth[i]=1;Q[tail++]=i}
   }
 }
 if(!tail)return 0
 const orig=tail
 function add(i,s){
   if(depth[i]||!Number.isFinite(depth[i]))return
   const v=Math.floor(i/rw),p=(T+v)*W+L+(i-v*rw)
   if(seen[p]<248)return
   depth[i]=depth[s]+1;Q[tail++]=i
   let u=i*4,z=s*4
   for(let c=0;c<3;c++)buf[u+c]=buf[z+c]
   buf[u+3]=255
 }
 for(let t=0;t<span&&head<tail;t++){
  let last=tail
  for(;head<last;head++){
   let j=Q[head],col=j%rw
   if(col)add(j-1,j);if(col<rw-1)add(j+1,j)
   add(j-rw,j);add(j+rw,j)
   if(t%3===0){if(col){add(j-rw-1,j);add(j+rw-1,j)}if(col<rw-1){add(j-rw+1,j);add(j+rw+1,j)}}
  }
 }
 if(tail===orig)return 0
 for(let p=0;p<6;p++)for(let j=orig;j<tail;j++){
  const i=Q[j],l=i-1,r=i+1,t=i-rw,b=i+rw
  let count=2+(depth[l]?1:0)+(depth[r]?1:0)+(depth[t]?1:0)+(depth[b]?1:0)
  for(let c=0;c<3;c++)buf[i*4+c]=(buf[i*4+c]*2+(depth[l]?buf[4*l+c]:0)+(depth[r]?buf[4*r+c]:0)+(depth[t]?buf[4*t+c]:0)+(depth[b]?buf[4*b+c]:0))/count
 }
 layer.top=T;layer.left=L;layer.imageData={width:rw,height:rh,data:buf}
 return tail-orig
}
function mark(layer,seen,W){
 const {data:D,width:w,height:h}=layer.imageData
 for(let j=0;j<h;j++)for(let i=0,t=(j+layer.top)*W+layer.left;i<w;i++,t++){
   const a=D[4*(i+j*w)+3]
   seen[t]=Math.round(a+seen[t]*(1-a/255))
 }
}
module.exports={dest,source,info,classify,clean,field}


async function make(k){
 const rec=info(k),W=rec.width,H=rec.height,pose=poses[k],seen=new Uint8Array(W*H),id=rec.base.slice(0,2)
 const folders=join(dest,'模型',rec.base),local=join(__dirname,'jobs',k),runtime=join(dest,'实时',k)
 for(let p of [folders,runtime,local,join(dest,'补绘绑定稿'),join(dest,'预览')])mkdir(p)
 const fixed=k==='gallery'||k==='crowd',map=[],layers=[]
 let added=0
 const original=ps.readPsd(fs.readFileSync(join(out,rec.psd)),{useImageData:true,skipThumbnail:true})
 let outline
 if(k==='cyrene'||k==='you'){
   const gc=cv.createCanvas(W,H).getContext('2d')
   const p=new cv.Path2D(require('./layouts.cjs')[k].parts[0][2])
   gc.fill(p,'evenodd');gc.lineWidth=7;gc.stroke(p)
   outline=gc.getImageData(0,0,W,H).data
 }
 const raw=original.children.reverse().flatMap(g=>g.children.reverse())
 let back=null
 for(const [j,a] of rec.meta.entries()){
  const layer=raw[j]
  if(layer.name!==a.name)throw Error('order')
  if(a.hidden||a.group.endsWith('底纸')){
    if(fixed&&/亮窗与补齐|独守书页/.test(a.name))back=layer.imageData
    continue
  }
  let [kind,type]=classify(k,a,j)
  const name=kind+'_'+String(j+1).padStart(4,'0')
  let span=a.fiber?0:/white|lash|lid|brow|pupil|mouth|nose|detail/.test(type)?3:/face|bg|body|skirt/.test(type)?22:12
  if(a.w*a.h<250)span=Math.min(span,2)
  span=span?scaled(Math.round(span*Math.min(W,H)/1120),2,35):0
  let pad=0
  if(span)pad=extend(layer,seen,W,H,span)
  if(outline){
    if(a.group.endsWith('底层'))continue
    const {width:w,height:h,data:buf}=layer.imageData
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const o=4*((y+layer.top)*W+x+layer.left)+3,i=4*(y*w+x)+3
      buf[i]=buf[i]*(255-outline[o])/255
    }
  }
  mark(layer,seen,W);added+=pad
  const {imageData,left,top}=layer
  const {width:w,height:h}=imageData
  const file=String(j+1).padStart(3,'0')+'.png'
  save(join(runtime,file),PNG.sync.write(imageData,{deflateLevel:3,filterType:4}))
  map.push({...a,tag:name,type,kind,left,top,w,h,pad,png:file,idx:j})
  layers.push({name,left,top,imageData})
 }
 const isFlat=!clean.includes(k)&&k!=='cyrene'&&k!=='you'
 let plate=''
 if(isFlat){
   let src
   if(back){src=back;plate='原工程空景'}
   else if(k in field||k==='young'){
    let num=field[k]??6, tile=num%4, img=await cv.loadImage(join(__dirname,num<4?'bg1.png':'bg2.png'))
    const cc=cv.createCanvas(W,H),g=cc.getContext('2d')
    const x=img.width/2,y=img.height/2
    g.imageSmoothingQuality='high'
    g.drawImage(img,(tile%2)*x+3,Math.floor(tile/2)*y+3,x-6,y-6,0,0,W,H)
    src=g.getImageData(0,0,W,H);plate='生成补景'
   }else{
    const cc=cv.createCanvas(W,H),g=cc.getContext('2d')
    const img=await cv.loadImage(join(root,rec.file))
    g.filter='blur('+Math.max(3,Math.round(.025*Math.min(W,H)))+'px)'
    g.drawImage(img,-W*.10,-H*.10,W*1.2,H*1.2)
    src=g.getImageData(0,0,W,H);plate='原稿色场衬底'
   }
   const imageData={data:src.data,width:W,height:H}
   layers.push({name:'prop_9000',left:0,top:0,imageData})
   map.push({name:'900 '+plate,group:'衬底',tag:'prop_9000',type:'matte',kind:'prop',left:0,top:0,w:W,h:H,png:'900.png',idx:9000})
   save(join(runtime,'900.png'),PNG.sync.write(imageData,{deflateLevel:2,filterType:4}))
 }
 const modelData={k,id:rec.id,name:rec.name,width:W,height:H,base:rec.base,section:rec.section,groups:rec.groups,layers:map.length,hairs:map.filter(p=>p.type==='back'||p.type==='front').length,fibers:map.filter(p=>p.fiber).length,plate,added,pose,items:map}
 save(join(local,'map.json'),JSON.stringify(modelData))
 save(join(runtime,'分件.js'),'window.PAINT=window.PAINT||{};window.PAINT.'+k+'='+JSON.stringify(modelData))
 save(join(folders,'图层映射.csv'),'\ufeff标记,分组,部件,运动类别,补边像素\r\n'+map.map(a=>[a.tag,a.group,a.name,a.type,a.pad||0].join(',')).join('\r\n'))
 const short=join(local,k+'.psd')
 const named=layers.map((a,i)=>({...a,name:map[i].name+'  ['+map[i].type+']'}))
 const nested=[]
 for(let i=0;i<named.length;i++){
   const g=map[i].group
   if(!nested.length||nested[0].name!==g)nested.unshift({name:g,opened:false,children:[]})
   nested[0].children.unshift(named[i])
 }
 const doc={width:W,height:H,imageData:original.imageData}
 if(k==='cyrene'||k==='you'){
  const c=cv.createCanvas(W,H),g=c.getContext('2d')
  for(const l of layers.slice().reverse()){
   const {data,width,height}=l.imageData,cc=cv.createCanvas(width,height)
   cc.getContext('2d').putImageData(new cv.ImageData(new Uint8ClampedArray(data),width,height),0,0)
   g.drawImage(cc,l.left,l.top)
  }
  doc.imageData=g.getImageData(0,0,W,H)
 }
 save(join(dest,'补绘绑定稿',rec.base+'.psd'),ps.writePsdBuffer({...doc,children:nested},{noBackground:true}))
 save(short,ps.writePsdBuffer({...doc,children:layers.reverse()},{noBackground:true}))
 console.log('PSD',k,map.length,added,plate)
}
if(require.main===module)(async()=>{for(const k of process.argv.slice(2)){await make(k);if(global.gc)global.gc()}})().catch(e=>{console.error(e);process.exitCode=1})
