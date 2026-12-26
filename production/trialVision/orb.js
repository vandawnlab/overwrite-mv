// VISION / camera travels from the left half of a frontal face into the pupil.
// The portrait gives way to a free-standing cornea; the iris and pupil have separate axes of rotation.
import {geometry as base} from '../trialCurrent/wave.js';
import {rupture} from './rupture.js';
import {TAU,PI,pink,cream,blue,serif,mono,cos,sin,exp,T,L,s,rect,line,ring,txt,click,cursor,fx,dust,star,spot,floorShade} from '../src/scenes/draw.js';
const ease=(t,a,d)=>s((t-a)/d),pulse=(t,a,d)=>exp(-(((t-a)/d)**2));
const plum='#110c20',pearl='#fff6ed',frost='#9af5ff';
const camX=960,camY=392;
function scene(g,ctx,t,f,m,b){
 fx(ctx,f);ctx.fx.glow=.28+.05*f.lowEnv;
 rect(g,0,0,1920,1080,plum);
 spot(g,654,375,1120,'#502e60',.77);
 spot(g,1374,371,900,'#672242',.60);
 spot(g,960,404,803,'#922c5a',.14+.13*m);
 spot(g,960,409,570,'#802947',.20*b);
 for(let i=0;i<=21;i++)line(g,i*96,0,i*96,940,'#dba6cf',1,.037);
 for(let j=0;j<=9;j++)line(g,0,28+j*96,1920,28+j*96,'#dba6cf',1,.037);
 dust(g,t,76,pink,.84);
}
function trace(g,a,c,width,v=1){
 g.save();g.lineJoin='round';g.globalAlpha*=v;g.strokeStyle=c;g.lineWidth=width;g.stroke(a);g.restore()
}
function portraitTicks(g,t){
 const w=312,h=312,p=0,roll=0,hide=0,flash=0;
 const r=353+105*p;
 const faint=.63-.24*hide;
 ring(g,0,0,r-11,pink,1.5,faint);
 ring(g,0,0,r+12,cream,1,.64*faint);
 T(g,0,0,1,t*.145+roll*.48);
 for(let i=0;i<144;i++){
   g.rotate(TAU/144);
   const major=i%12===0,minor=i%3===0;
   line(g,0,-r,0,-r-(major?19:minor?9:4),major?cream:pink,major?2.5:1.3,(major?.89:.61)*faint);
   if(major)star(g,0,-r-21,i%36===0?7:4,i%36===0?blue:pink,faint);
 }
 g.restore();
 for(let j=0;j<5;j++){
   const a=j===1?frost:pink;
   const rw=w+(j+1)*L(17,13,p)+32*p, rh=h+12+j*L(16,19,p)+7*p*sin(t*3+j*.67);
   const alpha=.28+.16*(j===1)-.024*j;
   ring(g,0,0,rw,a,j===1?1.8:1.2,alpha,0,TAU,rh);
   if(j===1||j===3){
     const arg=(j===3?PI:0)+(t-47.72)*.95+1.01+roll*1.1;
     ring(g,0,0,rw,a,2.2,.84,arg-.48,arg,rh);
     const x=rw*cos(arg),y=rh*sin(arg);
     star(g,x,y,8+3*flash,pearl,1,-roll);
     spot(g,x,y,23,a,.56)
   }
 }
}
function drawPlate(g,im,progress,t,diz,hit){
 const px=871.5,py=548;
 const aligned=ease(progress,.53,.40);
 const anchorX=111*(1-progress)*(1-aligned),anchorY=-68*(1-progress)*(1-aligned);
 // Native plate first. Register the close-up to (1044,533) on source #09,
 // then transfer detail while the eye is rapidly growing inside the aperture.
 const z=.390*Math.pow(2.6634/.390,progress)*(1+.24*sin(PI*progress))*(1+.025*ease(t,47.71,.53)+.06*diz+.045*hit);
 const sharpen=ease(progress,.515,.213);
 T(g,anchorX,anchorY,z);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 if (sharpen<1){
   T(g,0,0,2.32);g.drawImage(window.frontOriginal,-1044,-533);
   spot(g,-32,-20,22,'#ffcdfc',.18);
   star(g,-32,-20,6,'#fffdf3',.76,t*.18);
   g.restore()
 }
 g.translate(-px,-py);
 if(sharpen>0){T(g,0,0,1,0,sharpen);g.drawImage(im,0,0);g.restore()}
 g.globalAlpha*=sharpen*(1-ease(progress,.69,.22));
 // Corneal catchlights follow the source painting in its own coordinate space.
 const a=.52+.41*cos((t-47.79)*5.62),b=.54+.42*sin(t*5.28);
 g.globalCompositeOperation='screen';
 spot(g,866,605,79,'#ffbb70',.12+.13*b);
 spot(g,784,509,34,'#b5edff',.26*a+.17*hit);
 spot(g,956,564,30,'#fbb6ec',.28*b);
 const glints=[[784,509,16,a],[917,516,8,b],[960,565,10,a],[812,541,5,b],[762,668,4,a]];
 for(const [x0,y0,r,l] of glints)star(g,x0,y0,r*(.48+.67*l),pearl,.68+.25*l,.04*sin(t*4));
 const edge=new Path2D('M866 501 L896 549 L866 595 L837 549 Z');
 trace(g,edge,'#ffd5f7',1.3,.32+.45*hit);
 let offset=((t-47.59)*1.06+.55*diz)%1*4,n=Math.floor(offset),q=offset-n;
 const pts=[[866,501],[896,549],[866,595],[837,549],[866,501]];
 const dx=L(pts[n][0],pts[n+1][0],q),dy=L(pts[n][1],pts[n+1][1],q);
 spot(g,dx,dy,18,'#ffdee7',.55);star(g,dx,dy,4.1+4*hit,pearl,.86,t*.19);
 g.restore()
}
function controls(g,t,diz,roll){
 const off=ease(t,48.145,.18);
 T(g,960,805,1,0,1-diz);
 txt(g,'VISION',-91,0,35,cream,mono,800,'right',1,5);
 const tab=(c)=>{txt(g,'OFF',40,0,42,c,mono,800,'center');txt(g,'ON',176,0,42,c,mono,800,'center')};
 const shell=new Path2D();shell.roundRect(-31,-42.5,278,85,43);
 g.fillStyle='#120c22';g.fill(shell);trace(g,shell,pink,2.5);tab(cream);
 const key=new Path2D();key.roundRect(L(111,-24,off),-35.5,129,71,36);
 T(g);g.fillStyle=pink;g.fill(key);g.clip(key);tab('#120c22');g.restore();
 g.restore();
 const k=ease(t,47.736,.409),d=ease(t,49.45,1.02);
 const x=L(1326,1003,k)+535*d,y=L(689,805,k)-337*d;
 click(g,1003,805,t-48.145,.9);
 cursor(g,x,y,'YOU',blue,.96,roll*.29)
}
import {R,sat,E} from '../src/scenes/draw.js';
const mix=L,magenta='#ff599c',ice='#81f6ff',lilac='#c0a3ff';
function kin(t){
 const A=pulse(t,49.972,.105),B=pulse(t,50.948,.112),hit=A+B;
 const open=ease(t,49.59,.237);
 const tilt=.56*ease(t,49.683,.355)-.834*ease(t,50.015,.397)+.189*ease(t,50.383,.24);
 const spin=ease(t,50.589,.592),dive=ease(t,51.028,.396);
 const fast=pulse(t,50.874,.217);
 const roll=0;
 const kick=pulse(t,50.064,.193)-.60*pulse(t,50.362,.161);
 const sway=115*kick-124*fast+49*pulse(t,51.128,.132);
 const x=960+.13*sway*(1-dive);
 const y=392-24*ease(t,48.21,1.03)+12*kick+8*fast+145*dive;
 const scale=1-.081*pulse(t,49.647,.128)+.102*A-.065*pulse(t,50.424,.161)+.19*B+.275*spin+1.21*dive;
 return {A,B,hit,open,tilt,spin,dive,fast,roll,kick,x,y,scale};
}
function cometSky(g,t,j){
 const {x,y,tilt,spin,dive,hit,open,fast,kick}=j;
 const az=-tilt*1.62+spin*3.61+.25*(t-49.58);
 T(g,x,y,1,az,open*(1-dive));g.globalCompositeOperation='screen';
 for(let i=0;i<17;i++){
   let a=TAU*R(4+i),r=238+i*52;
   ring(g,0,0,r,i%3?pink:ice,i%4?1.4:3,.15+.15*hit,a,a+2.5+R(i),r*(.91+.068*cos(i+az)));
 }
 for(let i=0;i<490;i++){
   const k=R(45.72*i),p=R(12.42*i),q=R(i+.014);
   const d=(.21+.78*k)*(1+.22*fast+.15*dive);
   const r=124+d*1040,ang=q*TAU+t*(.03+.16*p)+az*(.16+.24*p);
   const extent=.009+(.045+.28*p)*(.77*fast+.52*Math.abs(kick)+hit*.49)*k;
   const c=i%4===0?ice:i%2?pearl:pink;
   ring(g,0,0,r,c,(.44+1.8*p)*d,.16+.52*p,ang-extent,ang);
   if(i%9===0)star(g,r*cos(ang),r*sin(ang),3+8*k,c,.61+.25*hit,ang);
 }
 g.restore();
}
// A different inertia for each character. All positions use the source clock.
function type(g,t,j){
 const letters='dizzy',{A,B,hit,roll,spin,fast}=j;
 let recede=ease(t,51.014,.213);
 g.save();g.font='900 216px '+serif;
 let widths=[...letters].map(ch=>g.measureText(ch).width),pen=-.5*widths.reduce((a,b)=>a+b,0);
 for(let i=0;i<5;i++){
   const x0=pen+widths[i]/2;pen+=widths[i];
   const delay=.028*i,local=t-delay;
   const reveal=ease(local,49.692,.165);
   if(!reveal)continue;
   const phase=(i-2)*.59;
   const one=pulse(local,49.912,.14),two=pulse(local,50.894,.125);
   const fall=ease(local,50.252,.19),lift=ease(local,50.568,.215);
   const opacity=reveal*(1-.82*fall+.82*lift)*(1-recede);
   const dislodge=fall-lift;
   let sway=sin((t-49.972)*9-phase);
   const X=960+x0*(1+.08*one+.29*dislodge+.17*two)+51*sin((t-49.762)*6)-.46*x0*recede-130*pulse(t,49.867,.15);
   const Y=756+50*(1-reveal)+33*sway-41*one-52*two+57*dislodge-220*recede;
   const z=(.88+.27*one+.34*two-.32*dislodge)*(1-.56*recede);
   const ang=.14*cos((t-49.972)*9-phase)-.13*one+.16*two+.36*dislodge*phase-.7*recede;
   T(g,X,Y,z,ang,opacity);
   const draw=(x,y,c,a=1,w=0)=>txt(g,letters[i],x,y,216,c,serif,900,'center',a,0,w);
   draw(2,8,'#180b25',.80,11);
   let d=9*(one+two)+12*dislodge+8*fast;
   draw(-d,6,ice,.48);draw(d+2,5,'#fb356e',.72);
   draw(0,0,pearl);
   g.restore();
 }
 g.restore()
}
let tomorrow;
function portal(g,t,j,f){
 if(t<50.96)return;
 if(!tomorrow){
   tomorrow=document.createElement('canvas');tomorrow.width=g.canvas.width;tomorrow.height=g.canvas.height;
   const h=tomorrow.getContext('2d');h.scale(tomorrow.width/1920,tomorrow.height/1080);
   window.dizzyExit(h,f);
 }
 const opening=ease(t,50.99,.39),visible=ease(t,50.976,.19);
 const w=17+1577*opening**3.12,h=24+1824*opening**3.12;
 T(g,j.x,j.y,1,0,visible);
 g.rotate((-1.37)*(1-opening));
 const gap=new Path2D();gap.moveTo(0,-h);gap.lineTo(w,0);gap.lineTo(0,h);gap.lineTo(-w,0);gap.closePath();
 T(g);g.clip(gap);g.rotate(-(-1.37)*(1-opening));g.translate(-j.x,-j.y);
 rect(g,0,0,1920,1080,'#180821');
 const z=1.42-.42*opening;
 T(g,960,504,z,0,1);g.drawImage(tomorrow,-960,-504,1920,1080);g.restore();
 g.restore();
 for(let i=3;i>=0;i--){
   T(g,0,0,1+.098*i,.033*i*(1-opening));
   trace(g,gap,i%2?ice:magenta,13,.14);trace(g,gap,i%2?pink:cream,4,.99-.22*i);g.restore()
 }
 g.restore();
}
import {vortex} from './sphere.js';
let simulation;
function iris(env,ctx,t,f){
 const g=ctx.g,j=kin(t);
 const morph=ease(t,48.145,1.06),focus=ease(t,48.10,.991),diz=ease(t,49.53,.205);
 const {A,B,hit,open,roll,spin,fast,dive}=j;
 const lost=ease(t,50.29,.89),night=ease(t,48.7,.84);
 const toOrb=ease(t,48.84,.34),shade=pulse(t,49.52,.098);
 scene(g,ctx,t,f,morph,hit);
 rect(g,0,0,1920,1080,'#080516',night*(.82-.36*open+.46*lost));
 if(t>49.54)cometSky(g,t,j);
 T(g,j.x,j.y,j.scale*(1-.043*shade),0);
 if(toOrb<1){
   const ticks=1-ease(t,48.15,.41);
   if(ticks){T(g,0,0,1,0,ticks);portraitTicks(g,t);g.restore()}
   T(g,0,0,1,0,1-ease(t,49.14,.04));
   g.beginPath();g.arc(0,0,312,0,TAU);g.clip();
   rect(g,-312,-312,624,624,'#241132');
   drawPlate(g,window.visionFront,focus,t,diz,hit);
   const radial=g.createRadialGradient(0,0,75,0,0,312);
   radial.addColorStop(0,'#3e082100');radial.addColorStop(.69,'#29133308');radial.addColorStop(1,'#3706234b');
   rect(g,-312,-312,624,624,radial);
   g.restore();
   if(ticks){
     T(g,0,0,1,0,ticks);
     ring(g,0,0,312,'#2b152b',7,.64);ring(g,0,0,312,cream,3.6);
     for(const k of [-1,1]){
       line(g,k*312,0,k*811,0,cream,1.6,.72);
       star(g,k*312,0,18,pink);star(g,k*312,0,9,cream);spot(g,k*312,0,47,pink,.42)
     }
     g.restore();
   }
 }
 if(toOrb>0){
   if(!simulation)simulation=vortex(window.visionFront);
   if(t<51.14){
     T(g,0,0,1,0,toOrb*(1-.66*shade)*(1-ease(t,50.68,.46)));
     spot(g,0,0,500,'#aa50fe',.34);
     g.drawImage(simulation(t,false),-960,-540,1920,1080);
     g.restore();
   }
 }
 if(t>49.59){
    const haze=ease(t,49.71,.59);
    spot(g,0,0,352,'#8838ca',.19*haze);
    g.drawImage(simulation(t,true),-960,-540,1920,1080);
    const hole=ease(t,50.36,.64);
    spot(g,0,0,79+114*hole,'#110923',.62*hole);
    const spark=ease(t,50.52,.36)*(1-ease(t,51.02,.15));
    spot(g,0,0,117,'#bc53f6',.35*spark);
    spot(g,0,0,61,'#ff9bca',.42*spark);
    star(g,0,0,15+20*B,cream,spark,.79*spin);
    star(g,0,0,22+23*B,ice,spark*.68,.78+.79*spin);
 }
 g.restore();
 if(diz<.999)controls(g,t,diz,roll);
 else{
   const act=ease(t,49.733,.215),spinAway=ease(t,50.245,.64);
   for(let n=3;n>=0;n--){
     const phi=.24+spinAway*3.57-n*.12*spinAway;
     const r=1-.77*spinAway;
     const X=1114+act*508-80*spinAway,Y=736-act*344;
     cursor(g,L(X,960+645*r*cos(phi),ease(t,50.18,.31)),L(Y,412+246*r*sin(phi),ease(t,50.18,.31)),n?'':'YOU',n?pink:blue,.96*r,.06+phi-.23,(n?.31*spinAway:1)*(1-ease(t,50.53,.152)))
   }
 }
 type(g,t,j);
 portal(g,t,j,f);
 rupture(g,t);
 ctx.fx.rgbSplit=.18+.55*fast+3.1*hit;
 ctx.fx.zoomAt=[j.x,j.y];ctx.fx.zoomBlur=.004*sin(PI*focus)+.013*hit+.006*fast+.035*pulse(t,51.281,.072);
 ctx.fx.glow=.28+.046*f.lowEnv+.032*hit;
 floorShade(g,.9*(1-ease(t,51.179,.165)))
}

export function geometry(take){
 base((id,at,fn,lines,moment,layout,...rest)=>id==='math-vision'?
   take(id,at,iris,lines,'关闭视觉，昔涟的眼球逆时针旋转，菱形瞳孔顺时针解体成漩涡。','正脸半幅、独立眼球、反向瞳光与粒子漩涡',rest[0],{type:'circle',x:.5,y:camY/1080,dur:.13}):
   take(id,at,fn,lines,moment,layout,...rest));
}
