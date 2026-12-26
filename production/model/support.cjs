'use strict'
// Extend the intended socket, iris and skin masks beneath foreground parts.
// Derive the underlap solely from pixels belonging to that part.
module.exports=function support(D,a,covered,w,h,mode){
 let n=w*h,queue=new Int32Array(n),done=new Uint8Array(n),head=0,tail=0
 for(let i=0;i<n;i++){
  const u=4*i
  if(D[u+3]<210)continue
  const r=D[u],g=D[u+1],b=D[u+2]
  if(mode===1&&(g<115||r+g+b<485||g+68<r||g+65<b))continue
  if(mode===3&&(r<117||g<94||r+g+b<380||g+80<r||b>r+15))continue
  queue[tail++]=i;done[i]=1
 }
 if(!tail)return
 const buf=new Uint8ClampedArray(D)
 function grow(i,j){
  if(done[i]||!a[4*i+3])return
  let k=4*i,z=4*j
  buf[k]=buf[z];buf[k+1]=buf[z+1];buf[k+2]=buf[z+2]
  done[i]=2;queue[tail++]=i
 }
 const start=tail
 while(head<tail){
  const j=queue[head++],x=j%w
  if(x>0)grow(j-1,j);if(x<w-1)grow(j+1,j)
  if(j>=w)grow(j-w,j);if(j<n-w)grow(j+w,j)
 }
 const radius=4
 for(let sweep=0;sweep<radius;sweep++){
  for(let z=start;z<tail;z++){
   const i=queue[z],pos=i*4
   if(!covered[i]&&D[pos+3]>200)continue
   let left=done[i-1]?pos-4:pos,right=done[i+1]?pos+4:pos,top=done[i-w]?pos-4*w:pos,bottom=done[i+w]?pos+4*w:pos
   for(let c=0;c<3;c++)buf[pos+c]=(buf[left+c]+buf[right+c]+buf[top+c]+buf[bottom+c])/4
  }
 }
 // A broad local colour estimate softens Voronoi boundaries behind large masks.
 const blurred=new Uint8ClampedArray(buf)
 const rad=Math.max(2,Math.round(Math.min(w,h)*(mode===2?.094:mode===3?.105:.24)))
 for(let c=0;c<3;c++){
  const tmp=new Float32Array(n)
  for(let y=0;y<h;y++){
   let sum=0,cnt=0
   for(let x=-rad;x<w;x++){
    const i=y*w+x
    if(x+rad<w&&done[i+rad]){sum+=buf[4*(i+rad)+c];cnt++}
    if(x>rad&&done[i-rad-1]){sum-=buf[4*(i-rad-1)+c];cnt--}
    if(x>=0)tmp[i]=cnt?sum/cnt:0
   }
  }
  for(let x=0;x<w;x++){
   let sum=0,cnt=0
   for(let y=-rad;y<h;y++){
    const i=y*w+x
    if(y+rad<h&&tmp[i+w*rad]){sum+=tmp[i+w*rad];cnt++}
    if(y>rad&&tmp[i-w*(rad+1)]){sum-=tmp[i-w*(rad+1)];cnt--}
    if(y>=0&&cnt)blurred[4*i+c]=sum/cnt
   }
  }
 }
 buf.set(blurred); for(let j=start;j<tail;j++){
  const i=queue[j],s=i*4
  if(covered[i]!==1||!a[s+3])continue
  D[s]=buf[s];D[s+1]=buf[s+1];D[s+2]=buf[s+2];D[s+3]=a[s+3];covered[i]=0
 }
}
