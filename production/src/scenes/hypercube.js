// Two successive projections. Tiles are indexed by their four sign bits, XYZW.
// Each edge changes one sign. W grows out of the original lattice without a cut.
import {TAU,PI,R,T,cos,sin,L,E,s,sat,min,max,abs,pow,exp,floor,ring,txt,spot,line,star,mono,serif} from './draw.js';
const ivory='#fff8f2',pink='#ff6bb3',sky='#6bedff',violet='#c4a3ff';
const ramp=(x,a,b)=>s((x-a)/(b-a)), bump=(x,a,w)=>exp(-(((x-a)/w)**2));
export const axes=[0,1,2,3],links=[],quads=[];
for(let i=0;i<16;i++)for(const a of axes)if(!(i & 1<<a)){
 links.push([i,i | 1<<a,a]);
 for(let b=a+1;b<4;b++)if(!(i & 1<<b))quads.push([i, i|1<<a, i|1<<a|1<<b, i|1<<b,b]);
}
export function camera(t){
 const pull=ramp(t,31.095,31.244),release=E((t-31.244)/.347);
 const squeeze=pull*(1-release);
 const orbit=ramp(t,31.225,31.835),load=bump(t,31.404,.097);
 const unfold=ramp(t,31.821,32.255),shift=ramp(t,31.812,32.276);
 const travel=ramp(t,32.43,32.852);
 const impact=bump(t,32.753,.081),end=ramp(t,32.755,33.435);
 
 const x=1340-20*release-360*shift+44*travel+28*end;
 const y=425-28*release+8*unfold+5*travel+4*end;
 const pitch=.424*release+.082*orbit+.116*load-.274*unfold+.109*travel+.022*end;
 const yaw=-.097*pull-.379*release-.294*orbit+.195*unfold-.593*travel-.103*end;
 const roll=-.05*pull+.055*release+.125*load-.149*unfold+.034*travel+.079*end;
 const stretch=release*(1+.48*load);
 const lens=.090-.031*unfold-.042*travel;
 const wLens=.379+.14*travel;
 const outer=236-69*squeeze-28*release+9*load+18*unfold;
 const size=outer*(1-wLens*unfold)*(1+2.39*travel+.127*impact+.039*end);
 const ax=unfold*(.04-.018*travel-.1*end);
 const ay=unfold*(-.019-.069*travel+.041*end);
 const az=unfold*(.091+.008*travel-.141*end);
 return {x,y,release,shift,squeeze,stretch,roll,load,pitch,yaw,lens,size,unfold,travel,ax,ay,az,wLens,impact,end}
}
export function project(c,a,b,d,w=0){
 // Rotate in XW, YW and ZW before the 4D pinhole. In the original 3D stage w=0.
 let x=a,y=b,z=d*c.stretch,v=w*c.unfold;
 if(c.unfold>0){
  [x,v]=[x*cos(c.ax)-v*sin(c.ax),x*sin(c.ax)+v*cos(c.ax)];
  [y,v]=[y*cos(c.ay)-v*sin(c.ay),y*sin(c.ay)+v*cos(c.ay)];
  [z,v]=[z*cos(c.az)-v*sin(c.az),z*sin(c.az)+v*cos(c.az)]
 }
 const zoom4=1/(1-c.wLens*v);
 const X=(x*cos(c.yaw)+z*sin(c.yaw))*zoom4;
 const zz=(-x*sin(c.yaw)+z*cos(c.yaw))*zoom4;
 const Y=y*zoom4*cos(c.pitch)-zz*sin(c.pitch);
 const Z=y*zoom4*sin(c.pitch)+zz*cos(c.pitch);
 const k=1/(1+Z*c.lens);
 return [c.x+(X*cos(c.roll)-Y*sin(c.roll))*c.size*k,
 c.y+(X*sin(c.roll)+Y*cos(c.roll))*c.size*k,k,Z,zoom4]
}
export function corners(c){
 return Array.from({length:16},(_,i)=>project(c,...axes.map(a=>i & 1<<a ? 1:-1)))
}
function gleam(g,x,y,w,col,k,r=0){
 spot(g,x,y,w*4.4,col,.52*k);
 star(g,x,y,w*1.24,col,.97*k,r);
 star(g,x,y,w,ivory,k,r);
 ring(g,x,y,w*.26,ivory,0,k)
}
function crystalFace(g,vs,op,color,pass){
 let [a,b,c,d]=vs;
 const grad=g.createLinearGradient(a[0],a[1],c[0],c[1]);
 grad.addColorStop(0,color);
 grad.addColorStop(.42,color+'1f');
 grad.addColorStop(.65,color+'37');
 grad.addColorStop(1,color+'dd');
 T(g,0,0,1,0,op);
 g.beginPath();
 for(let p of vs)g.lineTo(p[0],p[1]);
 g.closePath();
 g.fillStyle=grad;
 g.fill();
 if(pass>0&&pass<1){
  g.beginPath();
  for(let [k,h] of [[a,d],[b,c]]){
   g.lineTo(L(k[0],h[0],pass),L(k[1],h[1],pass));
  }
  g.lineTo(L(b[0],c[0],max(0,pass-.043)),L(b[1],c[1],max(0,pass-.043)));
  g.lineTo(L(a[0],d[0],max(0,pass-.23)),L(a[1],d[1],max(0,pass-.23)));
  g.closePath();g.fillStyle=ivory;g.fill();
 }
 g.restore()
}
// In the near layer the twelve supporting edges cross the borders. The far cube
// stays visible as the secondary outline, and the eight W rails preserve depth.
export function tesseract(g,c,t){
 if(t<31.755)return;
 const k=c.unfold,zoom=c.travel,live=ramp(t,31.77,31.948),spark=bump(t,32.26,.079)+bump(t,32.68,.092);
 const v=corners(c),last=corners(camera(t-.015));
 const bright=.91+.21*spark;
 T(g,0,0,1,0,live);
 g.lineCap='round';g.lineJoin='round';
 spot(g,c.x,c.y,433+345*zoom,'#140f47',.49*k);
 
 const quadsZ=quads.map(([a,b,d,e,axis])=>{
  const vs=[v[a],v[b],v[d],v[e]];
  return {vs,axis,z:vs.reduce((p,n)=>p+n[3],0)/4,w:a>=8}
 }).sort((a,b)=>b.z-a.z);
 for(let i=0;i<quadsZ.length;i++){
  const {vs,axis,z,w}=quadsZ[i],bridge=axis===3;
  const col=bridge?(i%2?'#8577ff':'#c490ff'):w?'#fa579d':'#2dbaff';
  const op=bridge?.129:.194;
  crystalFace(g,vs,op*k*(z>0?.64:1)*(1-.17*zoom),col,bridge?(t-31.908)*2.05:-1)
 }
 // Dim moving sections of the fourth coordinate keep the zoom readable
 // even after the closest 3-cell has left the frame.
 if(zoom>.005){
  T(g,0,0,1,0,zoom);g.globalCompositeOperation='screen';
  for(let s=0;s<5;s++){
    const u=((t-32.24)*.51+s*.20)%1, w=2*u-1;
    const sect=Array.from({length:8},(_,i)=>project(c,i&1?1:-1,i&2?1:-1,i&4?1:-1,w));
    for(const [i,j,ax] of links){
      if(j>=8)continue;
      const [a,b]=sect[i],[x,y]=sect[j];
      const col=u>.58?'#ff92cb':'#83eeff';
      const A=.29*sin(PI*u)**1.2;
      line(g,a,b,x,y,col,1.85,A);
      line(g,a,b,x,y,col,6,A*.17);
      if(ax===0)for(const [m,n] of [sect[i],sect[j]])star(g,m,n,8,col,A*1.8,.03)
    }
  }
  g.restore()
 }
 // Slow-moving dust along the fourth axis. Each mote uses the same projection as the cube.
 if(k>.02){
  T(g,0,0,1,0,k*(.52+.47*zoom));g.globalCompositeOperation='screen';
  for(let i=1;i<=492;i++){
   let a=R(i*83)*2-1,b=R(i*77.1)*2-1,d=R(43*i)*2-1;
   const key=i%3,wall=i%7<3?-1:1;
   if(key===0)a=wall;else if(key===1)b=wall;else d=wall;
   let w=R(i*157)+.45*(t-32.25)+zoom*.34;w-=floor(w);
   const [x,y,h,z,mag]=project(c,a,b,d,w*2-1);
   const col=i%3===0?ivory:i%3===1?pink:sky;
   const A=sin(PI*w)*.90,r=(.54+R(i*44))*mag*h;
   if(i%9===0)star(g,x,y,4*r,col,A,t*.17);
   else ring(g,x,y,r,col,0,A);
   if(zoom>.01){
     const [u,q]=project(c,a,b,d,w*2-1-.11*zoom);
     line(g,u,q,x,y,col,max(.5,r*.65),.55*A)
   }
  }
  g.restore()
 }
 // Compensate for the lens by sorting the edges, then colouring the two cubes.
 const edges=links.map(([i,j,axis])=>({i,j,axis,z:(v[i][3]+v[j][3])*.5})).sort((a,b)=>b.z-a.z);
 for(const {i,j,axis,z} of edges){
  const [x,y]=v[i],[X,Y]=v[j],len=Math.hypot(X-x,Y-y);
  if(len<.25)continue;
  const link=axis===3,near=i>=8;
  const a=link?ramp(k,0,.36):near?1:ramp(k,.013,.27);
  if(a<.001)continue;
  const dep=sat(.57-z*.32);
  const p=near?.89+.41*zoom:.82+.16*zoom;
  const wide=(link?1.96:2.69)*(p+.29*dep)*bright;
  const A=(.49+dep*.51)*a;
  let tint=link?violet:near?pink:sky;
  let ink=g.createLinearGradient(x,y,X,Y);
  ink.addColorStop(0,link?sky:near?'#f579ff':'#75c9ff');
  ink.addColorStop(.48,link?'#ffe4fa':near?'#ffd8bf':'#b9ffff');
  ink.addColorStop(1,link?'#ff96df':near?'#ff77b7':'#58e2ff');
  T(g);g.globalCompositeOperation='screen';
  const dx=-(Y-y)/len,dy=(X-x)/len;
  if(zoom>.04&&zoom<.998){
   // A short shutter sweep fastens the blur to the expanding outer edges.
   const [x0,y0]=last[i],[X0,Y0]=last[j];
   for(let f=.25;f<=1;f+=.25)line(g,L(x,x0,f),L(y,y0,f),L(X,X0,f),L(Y,Y0,f),tint,wide*1.4,.126*A*(1-f+.25)*sin(PI*zoom));
  }
  line(g,x,y,X,Y,tint,wide*10,.065*A);
  if(link&&zoom>.01)line(g,x,y,X,Y,ink,wide*24,.032*zoom*A);
  line(g,x,y,X,Y,tint,wide*3.25,.24*A);
  line(g,x,y,X,Y,ink,wide*1.53,.86*A);
  line(g,x,y,X,Y,ivory,wide*.55,A);
  if(len>94){
   const off=(near?7.1:4.45)*(1+zoom*.5);
   line(g,x+off*dx,y+off*dy,X+off*dx,Y+off*dy,tint,1.15,.5*A);
   for(let m=1;m<8;m++){
    const p=m/8,mx=L(x,X,p),my=L(y,Y,p);
    const w=(m%2===0?4:2.1)*(1+.7*zoom);
    line(g,mx+dx*off,my+dy*off,mx+dx*(off+w),my+dy*(off+w),tint,1.4,.68*A);
   }
  }
  let u=link?(t-31.87)*2.13:(t-31.8)*(i%3===0?.83:1.24)+R(i*41+j*23);
  u-=floor(u);
  const q=L(x,X,u),r=L(y,Y,u);
  const lead=min(.44,87/len),f=max(0,u-lead);
  let shine=g.createLinearGradient(L(x,X,f),L(y,Y,f),q,r);
  shine.addColorStop(0,tint+'00');shine.addColorStop(1,ivory);
  line(g,L(x,X,f),L(y,Y,f),q,r,shine,wide*1.83,A*min(1,4*u));
  gleam(g,q,r,(link?7:5.4)*(1+.37*zoom),tint,A*sin(PI*u)**.55,.12);
  g.restore()
 }
 for(let i=0;i<16;i++){
  const [x,y,mag,z]=v[i],near=i>7;
  const tint=near?pink:sky;
  const a=near?1:ramp(k,.02,.23),radius=mag*(near?12.5:9.05)*(1+.26*zoom+.36*spark);
  T(g,x,y,1,0,a);
  g.globalCompositeOperation='screen';
  spot(g,0,0,radius*4.3,tint,.6);
  ring(g,0,0,radius*1.03,tint,1.45,.88);
  ring(g,0,0,radius*1.38,ivory,.82,.54);
  gleam(g,0,0,radius*1.47,tint,.98,.13*t+.32);
  if(near&&z<0){
   T(g,0,0,1,-.086);g.scale(1,.052);
   spot(g,0,0,radius*8,tint,.93);g.restore()
  }
  g.restore()
 }
 g.restore()
}
