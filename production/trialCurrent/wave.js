// The end of the sweep lands on DC, 47.251 s. The transcription,
 // the click and the next camera transition stay on their original beats.
import {geometry as base} from '../trialTitans/geometry.js';
import {P,TAU,cream,pink,blue,dark,paper,mono,serif,cos,sin,PI,abs,min,max,exp,floor,R,s,L,E,T,rect,line,ring,spot,txt,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
const ac=46.364,dc=47.251,BASE=644;
const ease=(t,x,d)=>s((t-x)/d),wrap=x=>x-Math.floor(x);
const ping=(t,x,decay=8)=>t<x?0:exp(-(t-x)*decay);
const ice='#9df8ff',rose='#ff95c7',snow='#fffaf0';
function spark(g,x,y,a,c,turn=0){
 spot(g,x,y,a*4.6,c,.30);spot(g,x,y,a*2,c,.54);
 star(g,x,y,a,snow,.99,turn);star(g,x,y,a*.61,'#eeffff',1,-turn*.7);
}
function gradient(g,x1,x2,colors){
 const l=g.createLinearGradient(x1,0,x2,0);
 colors.forEach(([a,c])=>l.addColorStop(a,c));
 return l;
}
function room(ctx,t,f,flash){
 const g=ctx.g;fx(ctx,f,.08,.012*f.beatPulse);
 ctx.fx.glow=.34+.04*f.lowEnv;
 rect(g,0,0,1920,1080,'#110c20');
 spot(g,762,457,1110,'#55335d',.72);spot(g,1500,435,920,'#491a44',.66);
 spot(g,270,650,740,'#382450',.66);spot(g,1215,426,618,'#c4518a',.32);
 spot(g,1207,581,721,'#439ad2',flash*.34);
 T(g,0,0,1,0,.62);
 for(let i=0;i<22;i++)line(g,47+i*90,0,47+i*90,1040,'#ce9eb8',1,.09);
 for(let j=0;j<12;j++)line(g,0,27+j*90,1920,27+j*90,'#ce9eb8',1,.09);
 g.restore();dust(g,t,75,pink,.89);return g;
}
function flow(g,t,f,k,dcMix){
 const u=t-44.419;
 const amp=(113+8*f.beatPulse+21*ping(t,ac,4))*(.51+.49*ease(t,44.43,.39));
 const y0=BASE,drop=1-dcMix;
 const osc=x=>x*.01198-4.13*u;
 const trace=(x,j=0)=>y0+amp*drop*sin(osc(x)+j*.93)+j*(32*drop+5);
 const grad=gradient(g,0,1920,[[0,'#c66399'],[.18,rose],[.35,'#ffd0e0'],[.55,'#fcf2f2'],[.78,ice],[1,'#83cdff']]);
 const path=(j=0)=>{
   const p=new Path2D();for(let i=0;i<=272;i++){
    const x=i*1920/272;
    if(!i)p.moveTo(x,trace(x,j));else p.lineTo(x,trace(x,j));
   }
   return p;
 };
 const stroke=(p,c,a,w)=>{
   T(g,0,0,1,0,a);g.strokeStyle=c;g.lineWidth=w;g.stroke(p);g.restore();
 };
 const mid=path();
 book(g,t,f,k,dcMix,mid);
 T(g,0,0,1,0,.54+.46*k);
 stroke(mid,'#10082c',.35,14);
 for(let j=-6;j<=6;j++){
  if(!j)continue;
  stroke(path(j/6),grad,(.15+.18*(1-abs(j)/7))*(1-.75*dcMix),1.65);
 }
 const blip=ping(t,dc,9)+.27*ping(t,ac);
 stroke(mid,grad,.059+blip*.15,48);stroke(mid,grad,.12+blip*.31,20);
 stroke(mid,grad,.97,6.4);stroke(mid,snow,.70,2.2);
 for(let j=0;j<112;j++){
   const x=wrap(R(j*197)+u*.059+max(0,t-dc)*.43)*1920;
   const dev=(R(j*178+7)-.5)*1.9;
   let h=trace(x,dev),e=R(17*j+4);
   ring(g,x,h,1.1+1.5*e,x<955?'#ffcada':'#befaff',0,.5+.3*sin(j+u*6));
 }
 // AC alternates the motion of the charges. After the switch, all sparks
 // advance at the same velocity on the line, maintaining their spacing.
 const offset=54*sin(6.15*min(u,dc-44.419))+max(0,t-dc)*712;
 for(let i=0;i<12;i++){
   const x=wrap((i*160+offset+41)/1920)*1920;
   const h=trace(x),c=x<985?'#ff99cf':ice;
   let a=i%3?7.5:15;
   if(dcMix>0)line(g,x-48*dcMix,h,x+1,h,c,3,.73*dcMix);
   spark(g,x,h,a+2*sin(i+t*6)+blip*3,c,.1+.29*sin(.6*i+u*2))
 }
 if(t>=dc){
   const q=(t-dc)/.37,light=exp(-4*q),x=461+q*1742;
   T(g,0,0,1,0,light);
   for(let i=0;i<17;i++){
    let dx=R(31*i+47)*308;let y=y0+(R(i+1)-.5)*78;
    line(g,x-dx-175,y,x-dx,y,i%4?ice:cream,1.5,.48);
   }
   spark(g,x,y0,36,ice);g.restore();
 }
 g.restore()
}
function controls(g,t,k,dcMix){
 const u=t-44.419;
 T(g,128,0,1,0,k);
 T(g);g.shadowColor='#100822';g.shadowBlur=13;
 txt(g,'setCurrent(mode)',0,130,26,pink,mono,700);
 txt(g,'Current',-7,247,143,cream,serif,900);g.restore();
 const knobX=228,knobY=425;
 T(g,knobX,knobY,1-.042*(ping(t,ac,19)+ping(t,dc,19)));
 function capsule(x,y,w,h,col,st=0,a=1){
   g.save();g.globalAlpha*=a;g.beginPath();g.roundRect(x,y,w,h,h/2);
   if(st){g.lineWidth=st;g.strokeStyle=col;g.stroke()}else{g.fillStyle=col;g.fill()}
   g.restore()
 }
 const p=dcMix,xb=-216+220*p;
 capsule(-225,-61,450,130,'#080514',0,.72);
 capsule(-226,-65,452,130,'#110e24');
 capsule(-226,-65,452,130,gradient(g,-225,225,[[0,rose],[.4,'#ecf6fe'],[1,ice]]),2.7);
 capsule(-220,-59,440,118,'#9baccd',1.1,.46);
 const gloss=g.createLinearGradient(0,-57,0,54);
 gloss.addColorStop(0,'#eafffc');gloss.addColorStop(.24,'#bafaff');gloss.addColorStop(.92,'#84e6f6');gloss.addColorStop(1,'#6cbdde');
 T(g);g.shadowColor='#35c8fd55';g.shadowBlur=19;capsule(xb,-56,212,112,gloss);g.restore();
 capsule(xb+1,-55,210,109,'#fcffff',1.35,.83);
 const labels=c=>{for(let j=0;j<2;j++)txt(g,j?'DC':'AC',(j-.5)*220,2,66,c,mono,800,'center')};
 labels(cream);g.save();g.beginPath();g.roundRect(xb,-56,212,112,56);g.clip();labels('#151627');g.restore();
 g.restore();g.restore();
 const x0=246,x1=466,y0=446;
 const travel=ease(t,46.73,.521);
 const x=L(x0,x1,travel),y=L(758,y0,ease(t,44.87,1.34))-24*sin(PI*travel);
 T(g,0,0,1,0,.58);click(g,x0,y0,t-ac,.75,ice);click(g,x1,y0,t-dc,.82,ice);g.restore();
 cursor(g,x,y,'YOU',blue,1.05-.09*max(ping(t,ac,18),ping(t,dc,19)),.05*sin(PI*travel));
}
// Use the actual electrical trace for both complementary apertures. Only
// the masks move with the AC pass. No displacement is applied to the cast.
function windowSide(g,path,top){
 const mask=new Path2D(path);
 const edge=top?-4:1084;
 mask.lineTo(1920,edge);mask.lineTo(0,edge);mask.closePath();
 g.clip(mask);
}
function skyShade(g,top){
 if(top){
  const l=gradient(g,0,1920,[[0,'#0c0723b9'],[.17,'#190d329e'],[.28,'#18092f8e'],[.426,'#180e2d27'],[.57,'#200a2604'],[.92,'#12071e2a'],[1,'#0f092943']]);
  rect(g,0,0,1920,1080,l);
  rect(g,0,0,585,1080,gradient(g,0,585,[[0,'#0f0c28b4'],[.66,'#1a092e99'],[1,'#0b052000']]));
 }else{
  rect(g,0,0,1920,1080,gradient(g,0,1920,[[0,'#15123eb1'],[.35,'#211c522e'],[.64,'#18083902'],[1,'#28135448']]));
  const m=g.createLinearGradient(0,848,0,1080);
  m.addColorStop(0,'#0c061a00');m.addColorStop(.31,'#150b3034');m.addColorStop(.65,'#10081dcf');m.addColorStop(1,'#0c061bee');
  rect(g,0,838,1920,242,m);
 }
}
// A fixed stage extension in the dark title margin only. For the entire
// group, the aspect ratio stays native, including Cyrene and the book.
// Build once in source coordinates so the stage has no moving seams.
const stage=new WeakMap();
function mount(img){
 if(stage.has(img))return stage.get(img);
 const pad=730,end=258,len=pad+end;
 const board=document.createElement('canvas');board.width=img.width+pad;board.height=img.height;
 const b=board.getContext('2d');
 b.drawImage(img,pad,0);
 // The leftmost sky fades into the UI. Match both pixel position and
 // derivative at the join with the unscaled illustration.
 const q=x=>end*Math.pow(x/len,len/end);
 for(let i=0;i<len;i++){
  const x=q(i+.5);
  b.drawImage(img,Math.max(0,x-.5),0,1,img.height,i,0,1,img.height);
 }
 const result={board,pad};stage.set(img,result);return result;
}
function art(g,top,t){
 const img=top?window.currentPhotos.crowd:window.currentPhotos.alone;
 const u=ease(t,44.31,3.54);
 const z=.648+.012*u;
 const h=top?428-4*u:796-2*u;
 const {board,pad}=mount(img);
 const x=1200-z*(pad+1137.5),y=h-z*710;
 g.drawImage(board,x,y,z*board.width,z*board.height);
 skyShade(g,top);
}
function book(g,t,f,k,d,mid){
 const anticipate=ease(t,46.73,.51);
 const faint=.344*anticipate;
 const down=faint+(1-faint)*ease(t,47.045,.216);
 const up=(1-.26*anticipate)*(1-ease(t,47.03,.253));
 if(up>.0001){
   T(g,0,0,1,0,up);
   windowSide(g,mid,true);
   art(g,true,t);
   g.restore()
 }
 if(down>.0001){
   T(g,0,0,1,0,down);
   windowSide(g,mid,false);
   art(g,false,t);
   g.restore()
 }
}
function current(env,ctx,t,f){
 const k=E((t-44.36)/.54);
 const dcMix=ease(t,47.15,dc-47.15);
 const g=room(ctx,t,f,ping(t,dc,8));
 flow(g,t,f,k,dcMix);
 controls(g,t,k,dcMix);
 floorShade(g,.70)
}
// Only substitute the fourth review item. The approved portrait/tears,
// 4D cube and the next eye close-up still come from their original modules.
export function geometry(take){
 base((id,at,fn,...args)=>take(id,at,id==='math-current'?current:fn,...args))
}
