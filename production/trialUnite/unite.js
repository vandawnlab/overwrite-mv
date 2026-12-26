import {geometry as previous} from '../trialRewind/fullscreen.js';
import {P,PI,TAU,cream,T,L,s,E,sat,R,cos,sin,exp,abs,min,max,floor,rect,line,ring,star,spot,fx,floorShade} from '../src/scenes/draw.js';
import {plates,layer} from './plates.js';
import {scatter} from './scatter.js';
import {signal} from './signal.js';

const W=1920,H=1080,off=56.36,part=57.57;
let art,aux,soft,night;
function backdrop(g,t,d){
 if(!night){
  night=layer();
  const n=night.getContext('2d');
  rect(n,0,0,W,H,'#07051a');
  spot(n,355,815,928,'#461e85',.5);
  spot(n,1382,771,1041,'#183b94',.49);
  spot(n,888,253,719,'#58296b',.25);
  for(let j=1;j<=3700;j++){
   let x=R(8*j)*W,y=R(21*j)*H;
   if(j%3===0)y=560+93*sin(x/408)+(R(j*11)+R(j*3)-1)*505;
   ring(n,x,y,.19+1.04*R(6*j)**3,j%2?'#e6e2ff':'#ffdadf',0,.08+.56*R(37*j));
  }
  const arcs=['M-5 580 Q140 115 862 -146','M-12 238 Q115 108 276 -21','M-9 245 Q115 117 286 -21','M1196 -170 Q1748 167 1930 610','M1590 -26 Q1903 174 1964 353','M-136 918 Q602 -464 1684 273'];
  n.lineWidth=1.15;n.strokeStyle='#ceaaff60';
  arcs.forEach(a=>n.stroke(new Path2D(a)));
 }
 g.drawImage(night,0,0);
 T(g,0,0,1,0,d);g.globalCompositeOperation='screen';
 const u=t-55.10;
 for(let i=1;i<=168;i++){
  const z=R(i*36),x=R(13*i)*1950-15+(R(i*12)-.5)*u*24*z;
  const y=R(i*31)*1160-u*(7+12*z);
  const a=.58+.39*cos(i*62+u*(1+z*2.8));
  const c=i%5===0?'#ffd9b6':i%2?'#e0bbff':'#b1dcff';
  if(i%4===1){spot(g,x,y,z*24+9,c,.21*a);star(g,x,y,2+z*6,c,a,.14)}
  else ring(g,x,y,.66+z*1.07,c,0,a*.82);
 }
 g.restore();
}
function wash(g,plate,amount,angle,slide=false){
 if(amount<.001)return;
 if(amount>=.999&&!slide){g.drawImage(plate,0,0);return}
 const h=aux.getContext('2d');
 h.clearRect(0,0,W,H);h.drawImage(plate,0,0);
 if(amount<.999){
  const x=amount*(W+1820)-1600;
  const gradient=h.createLinearGradient(x,0,x+1590,angle*363);
  gradient.addColorStop(0,'#fff');gradient.addColorStop(.34,'#fffd');gradient.addColorStop(1,'#fff0');
  h.globalCompositeOperation='destination-in';h.fillStyle=gradient;h.fillRect(0,0,W,H);
 }
 if(slide){
   let m=h.createLinearGradient(0,0,455,0);
   m.addColorStop(0,'#fff0');m.addColorStop(1,'#fff');
   h.globalCompositeOperation='destination-in';h.fillStyle=m;h.fillRect(0,0,W,H);
 }
 h.globalCompositeOperation='source-over';
 g.drawImage(aux,0,0);
}
function trace(g,q,alpha){
 if(q>.56||alpha<=.0001)return;
 const h=aux.getContext('2d');h.clearRect(0,0,W,H);h.drawImage(art.key,0,0);
 if(q>.027){
   const r=(q-.065)*1250/.34;
   const m=h.createRadialGradient(960,740,0,960,740,Math.max(1,r+303));
   m.addColorStop(0,'rgba(255,255,255,'+s((q-.026)/.115)+')');
   m.addColorStop(sat((r-195)/(r+303)),'white');m.addColorStop(1,'#fff0');
   h.globalCompositeOperation='destination-out';h.fillStyle=m;h.fillRect(0,0,W,H);h.globalCompositeOperation='source-over';
 }
 T(g,0,0,1,0,alpha);g.globalCompositeOperation='screen';
 g.drawImage(aux,0,0);
 const b=soft.getContext('2d');b.clearRect(0,0,480,270);b.drawImage(aux,0,0,480,270);
 g.globalAlpha*=.45;g.filter='blur(6px)';g.drawImage(soft,0,0,W,H);
 g.restore();
}
function swipe(g,t){
 // Move only the white print. The key, the violet and the starfield stay pinned.
 const p=sat((t-off)/(2*P)),v=p<.5?4*p**3:1-4*(1-p)**3;
 const dx=666*v,fade=1-s((p-.64)/.37),q=sat((t-part)/1.07);
 const fill=1-s((t-56.81)/.46);
 trace(g,q,1-fill);
 if(fill>0){T(g,0,0,1,0,fill*s(p/.18));g.drawImage(art.violet,0,0);g.restore()}
 if(fade>0){
   T(g,dx,0,1,0,fade);
   g.shadowBlur=0;g.shadowOffsetX=-11*s(p*4);g.shadowOffsetY=9*s(p*4);g.shadowColor='#120825c7';
   if(p<.004)g.drawImage(art.paper,0,0);
   else {
    // Soften the cropped edge of the lifted print as soon as it separates.
    let m=s(p/.29);
    const h=aux.getContext('2d');h.clearRect(0,0,W,H);h.drawImage(art.paper,0,0);
    h.globalCompositeOperation='destination-in';
    const f=h.createLinearGradient(0,0,438,0);
    f.addColorStop(0,'rgba(255,255,255,'+(1-m)+')');f.addColorStop(1,'white');
    h.fillStyle=f;h.fillRect(0,0,W,H);h.globalCompositeOperation='source-over';
    g.drawImage(aux,0,0);
   }
   g.restore();
 }
 scatter(g,art.key,q);
}
function unite(env,ctx,t,f){
 if(!art){art=plates(window.unitePhoto);aux=layer();soft=layer(480,270)}
 const g=ctx.g;
 fx(ctx,f);ctx.fx.scan=.17;ctx.fx.zoom=1;ctx.fx.glow=.18;ctx.fx.vignette=.36;
 const u=t-55.101,erase=s((t-55.45)/.68);
 backdrop(g,t,erase);
 if(t<=off){
  T(g,960,530,1+.028*(1-s((u+.18)/.96)));
  g.translate(-960,-530);
  T(g,0,0,1,0,1-s((erase-.26)/.74));g.drawImage(art.art,0,0);g.restore();
  if(erase>.001){
   T(g,0,0,1,0,s(erase*3.9));wash(g,art.paper,erase,-1);g.restore();
  }
  if(erase<.96){
   T(g,0,0,1,0,1-erase);g.globalCompositeOperation='screen';
   const glint=.5+.4*cos(8*u);
   spot(g,964,748,235,'#ffd595',.26+.2*glint);
   star(g,967,753,13+16*glint,'#fff5e2',.90);
   [[303,98],[342,213],[1369,105],[1628,253],[1560,349]].forEach(([x,y],i)=>star(g,x,y,7+6*sin(i+u*7),'#fff4cc',.78,.08));
   g.restore();
  }
  g.restore();
 }else swipe(g,t);
 signal(g,t);
 floorShade(g,.94);
}
export function geometry(take){
 previous((id,at,fn,lines,moment,layout,...rest)=>id==='math-unite'?
   take(id,at,unite,lines,'书页褪成白稿，白稿向右抽出。留在原地的紫色线条散入星空，粒子丝带在中央显现。','全屏重绘、白稿移版、线稿散开与四次局部红黑乱码',...rest):
   take(id,at,fn,lines,moment,layout,...rest));
}
