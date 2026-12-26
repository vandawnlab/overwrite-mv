import {R,s,sat,T,rect,ring,txt,crop,mono,pink,hot,cream,TAU,dark,PI,abs,sin,cos,min,max,floor,L,spot,line,exp} from './draw.js';
const stream="0xFA1&¥%#?~7<961!&/>+@*|=:23-¥/?>}[$ABCDEF10001110*%@&//\\#F7B9C26D";
let sheets,look;
function sheet(){
 const c=document.createElement('canvas');c.width=2048;c.height=1024;
 let g=c.getContext('2d');rect(g,0,0,c.width,c.height,'#080209');
 for(let i=0;i<43;i++){
  const y=24*i;
  for(let j=0;j<15;j++){
   const id=i+43*j,ii=floor(R(700+id)*(stream.length-11));
   const col=['#ff3840','#73111f','#ee2218','#340918','#440712','#ff6149','#a60a20'][floor(R(id+57)*7)];
   if(R(2+id)>.88){rect(g,j*139,y+2,136,20,col,.7);continue}
   txt(g,stream.slice(ii,ii+11),139*j,y+12,20,col,mono,700,'left',.55+R(id*321)*.43)
  }
 }
 return c;
}
export function noise(g,t,n,scale=1,A=1,area=[0,0,1920,1080],flow=1){
 if(!sheets)sheets=sheet();
 let [x,y,w,h]=area;
 for(let i=0;i<n;i++){
  let e=t*(.9+R(i)*2),m=floor(e+R(i*76)),f=(e+R(i*76))-m,j=m*257+i;
  let X=x+w*R(j*13)+flow*(f-.5)*(50+R(j+65)*245),Y=y+24*floor(h/24*R(j+33));
  let W=28+R(91+j)**2*243,H=R(973+j)<.64?24:4;
  let u=g.globalAlpha;g.globalAlpha*=sat(A*(.17+.83*sin(PI*f))*(.3+R(j)*.7));
  if(R(95+j)>.4&&H>5)g.drawImage(sheets,floor(1280*R(j*91)),floor(41*R(63+j))*24,W,H,X,Y,W*scale,H*scale);
  else rect(g,X,Y,W*scale,H*scale,['#ff2037','#ff4b54','#090711','#8a021c'][i%4],.72);
  g.globalAlpha=u
 }
}
function buffer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const cache=new Map();
// Erase the colour image from the ends of the hair and the hem inwards.
// The inner eye survives last. All passes share the same deterministic wave.
export function erode(g,base,red,t,p,eyeX,eyeY,x,y,z,force=1,alpha=1){
 if(p<=0){T(g,x,y,z,0,alpha);g.drawImage(base,0,0);g.restore();return}
 if(!sheets)sheets=sheet();let w=base.width,h=base.height;
 if(!cache.has(base))cache.set(base,buffer(w,h));
 const layer=cache.get(base),q=layer.getContext('2d');q.reset();q.drawImage(base,0,0);
 let center=eyeX/w,hh=eyeY/h;
 const step=base.width>1000?12:6;
 const seed=floor(t*10);
 const edges=[];
 q.globalCompositeOperation='source-atop';
 q.save();q.beginPath();
 for(let iy=0;iy<h;iy+=step){
  const j=iy/step,y0=iy/h;
  const d=abs(y0-hh),r=1.24*(1-p)-.36*d-.33*max(0,y0-hh);
  const jitter=(R(155+j)-.48)*.092+(R(seed+999*j)-.5)*.035 +.025*sin(iy*.052+4*t);
  const x1=w*(center-r*.65+jitter+.014*sin(iy*.124)),x2=w*(center+r*.72-jitter+.017*sin(iy*.06+1.6*t));
  const a=max(0,min(w,x1)),b=min(w,max(0,x2));
  if(a>0)q.rect(0,iy,a,step+.02);
  if(b<w&&x1<x2)q.rect(b,iy,w-b,step+.02);
  if(x1>=x2)q.rect(a,iy,w-a,step+.02);
  if(a>0)edges.push([a,iy,-1,j]);
  if(b<w)edges.push([b,iy,1,j+43]);
 }
 q.clip();q.drawImage(red,0,0);
 const big=w>1000?1:.5;
 for(let iy=0;iy<h;iy+=step){
  let j=iy/step,ii=R(seed*219+j),x0=R(45+j)*190,y0=24*floor(R(2*j+seed)*41);
  let a=.04+force*(.09+.47*ii**2);
  q.globalAlpha=sat(a);
  q.drawImage(sheets,x0,y0,w,24,0,iy,w,step);
  if(R(seed+j*67)>.79){q.globalAlpha=.55*force;q.drawImage(sheets,300,y0,250,24,R(j+seed)*w,iy,240*big,step*2)}
 }
 q.restore();
 for(const [px,py,dir,j] of edges){
  let r=R(j+seed),w0=(.04+r*r*.14)*w;
  rect(q,px+(dir<0?-w0*.89:-w0*.11),py,w0,step,r>.7?'#090009':'#da131f',.67*force);
  if(r>.4){
   q.globalAlpha=.95*force;q.drawImage(sheets,floor(1550*R(seed+j*2)),floor(41*R(seed+j*11))*24,277,24,px-(dir<0?w0:0),py,w0,step*1.82);q.globalAlpha=1;
  }
  if(j%3===2)rect(q,px-r*50,py,70*r,step*.27,'#ff9e84',.85);
 }
 q.globalCompositeOperation='source-over';
 T(g,x,y,z,0,alpha);
 g.drawImage(layer,0,0);
 for(let i=0;i<max(0,26*p);i++){
  const a=seed+i*41,b=R(a),iy=floor((h-24)*R(67+a)),height=1+floor(R(i+3961)*step*1.44);
  const dist=(i%2?1:-1)*((22+160*b*b)*p*force);
  g.globalAlpha=alpha*.76;g.drawImage(layer,0,iy,w,height,dist,iy,w,height);
 }
 g.restore()
}
// A broken, advancing gate used to change subject without a dissolve.
export function gate(g,t,p,fill){
 if(p<=0)return;if(p>=1){fill();return}
 const pts=[];g.save();g.beginPath();
 for(let y=0;y<1080;y+=12){
  const j=y/12;
  let r=1420*p-190-abs(y-405)*.25+R(j*71)*180+R(j*678+floor(t*12))*76;
  let left=max(0,min(960,960-r)),right=min(1920,max(960,960+r));
  g.rect(left,y,right-left,12.01);
  if(r>0&&r<970)pts.push([left,y],[right,y])
 }
 g.clip();fill();g.restore();
 for(let i=0;i<pts.length;i++){
  let [x,y]=pts[i],w=22+190*R(i*23);
  if(i%3===0)rect(g,x-w*.5,y,w,5,hot,.82);
  else if(sheets)g.drawImage(sheets,240,floor(R(i+floor(t*24))*39)*24,225,24,x-w*.5,y,w,15);
 }
}
