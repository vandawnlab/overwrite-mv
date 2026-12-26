// The paired signals share the timing of the original answer → waves take.
// Masks follow the two supplied 447 px stones in their native texture space.
import {TAU,PI,sin,cos,floor,exp,max,min,R,E,s,L,T,txt,rect,star,ring,spot,line,dust,fx,floorShade,mono,serif,blue,pink,cream,hot} from '../src/scenes/draw.js';
const night='#0b0816';
const outlines=[
 new Path2D('M30 204 L52 182 77 161 101 138 122 115 150 77 168 59 204 46 271 39 322 34 355 32 389 32 397 37 414 55 415 62 415 97 403 180 384 202 366 229 353 258 347 284 340 337 321 356 292 367 263 384 220 424 210 425 172 425 143 421 106 419 85 397 81 391 73 369 52 328 34 299 29 248 29 212Z'),
 new Path2D('M54 63 L72 45 80 44 111 44 154 56 180 59 204 56 239 56 284 89 336 112 354 130 365 142 365 184 372 228 380 263 401 324 404 344 404 378 385 395 353 395 307 392 285 381 256 368 232 359 184 346 166 336 144 314 137 307 119 295 103 279 85 229 67 184 50 145 50 108Z')
];
const vertices=[[[30,204],[168,59],[389,32],[403,180],[340,337],[220,424],[106,419],[34,299]],[[54,63],[111,44],[239,56],[365,142],[404,378],[385,395],[184,346],[103,279]]];
const tint=['#ff76ac','#6ad9fd'];
const buffers=[];
function make(){
 const c=document.createElement('canvas');c.width=c.height=447;
 return c.getContext('2d');
}
function stone(i,u){
 const g=buffers[i]??(buffers[i]=make());
 const shape=outlines[i],img=i?window.finale.you:window.finale.cyrene;
 g.clearRect(0,0,447,447);
 const phase=(i?-1:1)*u, shade=i?'#14233e':'#5c1636';
 const bx=(i?1:-1)*(4.3+3.1*cos(phase*1.75));
 g.save();g.lineJoin='round';
 for(let n=7;n>0;n--){
   g.save();g.translate(bx*n/7,n);g.fillStyle=n===7?tint[i]:shade;g.fill(shape);g.restore()
 }
 g.save();g.clip(shape);g.drawImage(img,0,0,447,447);
 const plane=vertices[i];
 for(let j=0;j<plane.length;j++){
   const [x,y]=plane[j],[a,b]=plane[(j+1)%plane.length];
   const k=.045+.14*Math.pow(max(0,cos(phase*2.23+j*2.77)),4);
   g.fillStyle=j%3===1?shade:'#f9faff';g.globalAlpha=k;
   g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineTo((x+a)*.41+38,(y+b)*.41+38);g.fill()
 }
 const pos=-200+((u*.4+(i?.32:.08))%1)*846;
 const shine=g.createLinearGradient(pos-50,0,pos+57,44);
 shine.addColorStop(0,'#f5fcff00');shine.addColorStop(.43,'#f5fcff44');
 shine.addColorStop(.51,'#f5fcff79');shine.addColorStop(.54,'#f5fcff21');
 shine.addColorStop(.61,'#f5fcff40');shine.addColorStop(1,'#f5fcff00');
 g.globalAlpha=.58;g.fillStyle=shine;g.fillRect(0,0,447,447);
 g.globalAlpha=.14;g.lineWidth=16;g.strokeStyle=tint[i];g.stroke(shape);
 g.restore();
 const rim=g.createLinearGradient(0,0,396+50*sin(phase),360);
 for(let k=0;k<=6;k++)rim.addColorStop(k/6,k%2?cream:tint[i]);
 g.strokeStyle=rim;g.lineWidth=3.1;g.stroke(shape);
 for(let j=0;j<plane.length;j++){
   const power=max(0,cos(phase*3.11+2.4*j))**12;
   if(power>.1){const [x,y]=plane[j];spot(g,x,y,29,tint[i],power*.7);star(g,x,y,19*power,cream,power,phase*.38)}
 }
 g.restore();return g.canvas
}
// Displace only horizontal spans intersecting CYRENE's glass. Registration
// errors grow on voiced accents. No screen-wide post effect touches YOU.
function fray(g,src,u){
 const wear=s((u-.53)/2.36);
 if(wear<.025){g.drawImage(src,0,0);return}
 const burst=peaks(u,[1.08,1.409,1.9,2.445,2.873,3.16,3.358],9.4);
 const energy=wear*(.69+.31*burst);
 const age=floor(u*18);
 const red=buffers[2]??(buffers[2]=make());
 red.clearRect(0,0,447,447);red.drawImage(src,0,0);
 red.save();red.globalCompositeOperation='source-in';red.fillStyle='#fb002a';red.fillRect(0,0,447,447);red.restore();
 let prev=0;
 const amount=12+energy*75;
 for(let k=0;k<20;k++){
   const yy=18+21*k+floor(9*R(231+k));
   const bias=R(713+k+floor(age/2)*97);
   if(bias>energy*.8)continue;
   const h=2+floor((1+R(k*141)*14)*energy);
   const dx=Math.round(amount*(R(381+k+age*74)*2-1));
   g.drawImage(src,0,prev,447,yy-prev,0,prev,447,yy-prev);
   g.save();g.globalAlpha*=min(1,energy*2);
   g.drawImage(red.canvas,0,yy,447,h,-.36*dx,yy,447,h);
   g.restore();
   g.drawImage(src,0,yy,447,h,dx,yy,447,h);
   if(bias<energy*.27){
     g.save();g.globalAlpha*=.85;
     g.drawImage(red.canvas,0,yy,447,h,dx,yy,447,h);g.restore();
     const x=20+R(age*11+k)*182;
     line(g,x+dx,yy,x+dx+170,yy,hot,2.4,.9);
     rect(g,x+dx-19,yy,12,h,'#26000c',.92);
   }
   prev=yy+h;
 }
 g.drawImage(src,0,prev,447,447-prev,0,prev,447,447-prev);
 for(let j=0;j<15*energy;j++){
   const x=R(301+j+age*9)*455-28,y=R(753+j+age*19)*307+63;
   rect(g,x,y,14+R(j+30)*102,1.3+3.2*R(age+j),j%3?'#ff0836':cream,.79*energy);
 }
}
function crystal(g,i,x,y,rr,u,z){
 const phase=i?-u:u, k=(2.04*rr)/(i?359:393),c=i?blue:pink;
 T(g,x,y,1,0,1-.66*z);
 spot(g,0,0,rr*1.53,tint[i],.31);
 spire(g,phase,0,0,rr/279,.51);
 T(g,0,0,k,.043*sin(phase*1.97+i));
 g.transform(1-.047*cos(phase*2.07+i),.015*sin(phase),.039*sin(phase*1.45+i),.978+.018*cos(phase),0,0);
 g.translate(-223,-228);
 const src=stone(i,u);
 if(i)g.drawImage(src,0,0);else fray(g,src,u);
 g.restore();g.restore();
}

function pulse(t,h,d=7){return t<h?0:exp(-d*(t-h))}
function peaks(t,hs,d=7){return max(...hs.map(h=>pulse(t,h,d)))}
function glow(g,x,y,c,width,a){
 T(g,x,y,1,0,a);g.scale(1,.057);spot(g,0,0,width,c);g.restore();
}
function spire(g,t,x,y,z,k=1){
 T(g,x,y,z,.09*t,k);
 for(let j=0;j<2;j++){
   g.rotate(.14+t*(j%2?-.3:.06));ring(g,0,0,306+11*j,j?pink:cream,1.2,.61);
   for(let n=0;n<12;n++){g.rotate(PI/6);let c=j?blue:pink;star(g,310,0,9,c,.92);ring(g,0,0,327+j*12,c,n%3===0?4:1,.74,.04,.23)}
 }
 g.restore()
}
function gradient(g,l,r,x1,x2){const c=g.createLinearGradient(x1,0,x2,0);c.addColorStop(0,l);c.addColorStop(1,r);return c}
function wave(g,t,x0,x1,y0,y1,a,c,k,offset=0,taper=true,alpha=1){
  if(x1<=x0)return;
  let w=x1-x0,n=max(32,floor(w/7));
  T(g,0,0,1,0,alpha);g.strokeStyle=c;g.lineWidth=k;g.beginPath();
  const first=taper?0:-42;
  for(let i=first;i<=n;i++){
    let d=i/n,theta=TAU*(d*2.4-t*.88)+offset;
    let h=(taper?sin(d*PI):1)*a*(sin(theta)+.24*cos(theta*2+.4));
    let y=L(y0,y1,d)+h,x=x0+w*d;i!==first?g.lineTo(x,y):g.moveTo(x,y)
  }
  g.stroke();g.restore()
}
export function waves(env,ctx,t,f){
 const g=ctx.g,u=t-103.581,q=s((u-.5)/2.35),b=peaks(t,[103.581,104.283,104.99,105.481,106.026],6);
 fx(ctx,f,.09,.14*b);ctx.fx.glitch=0;rect(g,0,0,1920,1080,night);
 spot(g,280,490,861,'#ad3c87',.46);spot(g,1620,490,902,'#196685',.64);dust(g,t,159);
 const left=270+537*q,right=1920-left,fy=476;
 for(let i=0;i<2;i++){
  const x=i?right:left,c=i?blue:pink;
  for(let j=0;j<4;j++){
   const phase=(u*.66+1.05+j*.25)%1;
   ring(g,x,fy,135+phase*477,c,1.5,(1-phase)*.34);
  }
 }
 // Two stems answer, then become two linked light paths.
 const z=s((t-105.05)/1.38);
 for(let j=0;j<2;j++){
  const col=j?blue:pink,center=j?right:left;
  for(let i=6;i>=0;i--){
    T(g,center,fy,1,0,(i===0?.97:.41-i*.035)*(1-z));
    if(j)g.scale(-1,1);
    wave(g,u,-570,1850,0,0,145*(.69+.35*f.lowEnv+f.high*.41)*(1-.095*i),col,i===0?4.8:1.6,i*.11+(j?PI:0),false);
    g.restore()
  }
 }
 if(z>0){
  T(g,960,fy,1+.08*f.lowEnv,.24*(1-z),z);
  for(let j=8;j>=0;j--){
    let pen=gradient(g,pink,blue,-460,460);
    g.strokeStyle=pen;g.globalAlpha=z*(j===0?.97:.42-.04*j);g.lineWidth=j?1.6:5.4;
    g.beginPath();
    for(let i=0;i<=160;i++){let a=i*TAU/160,x=(558+j*5)*sin(a),y=(210+j*11)*sin(2*a)+cos(a)*48*sin(u*5+j*.122);i?g.lineTo(x,y):g.moveTo(x,y)}
    g.stroke()
  }
  g.globalAlpha=z;
  for(let j=0;j<28;j++){
    let a=j*TAU/28+u*.98;star(g,558*sin(a),210*sin(2*a)+cos(a)*48*sin(u*5),4+(j%7===0?16:0),cream)
  }
  g.restore()
 }

 const rr=178-75*q+12*b;
 crystal(g,0,left,fy,rr,u,z);
 crystal(g,1,right,fy,rr,u,z);

 T(g,0,-4,1,0,1-s((u-1.72)/.48));txt(g,'CYRENE',left,fy+rr+72,29,pink,mono,700,'center',1,7);txt(g,'YOU',right,fy+rr+72,29,blue,mono,700,'center',1,7);g.restore();
 const a=s((u-1.5)/1.1);
 star(g,960,fy,25+b*52,cream,a,u*.44);glow(g,960,fy,pink,534+226*b,.86*a);
 spot(g,960,fy,297,blue,a*.22);
 if(t<104.81){
   let y=118+41*E(u/.28);txt(g,'if (you.signal)',960,y,47,cream,mono,700,'center',1-s((t-104.42)/.35))
 }else{
   txt(g,'VIBRATIONS',960,813,53,cream,serif,700,'center',E((t-104.955)/.5),11)
 }
 floorShade(g);
}
