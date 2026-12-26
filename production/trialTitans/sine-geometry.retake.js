import {points} from '../src/scenes/stardimension.js';
// Geometric experiments — every demonstration begins as Cyrene's trace; each one ends under YOU.
import {P,TAU,cream,pink,hot,blue,dark,paper,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
const lilac='#be9be5',rose='#f782aa',ink='#201228', deep='#100b1b';
const ease=(t,a,d)=>s((t-a)/d),pop=(t,a,d=.5)=>E((t-a)/d),tap=(t,a,d=.4)=>t<a?0:exp(-(t-a)*5/d);
function chart(ctx,t,f,x=960,y=432,grid=0){
 let g=ctx.g;fx(ctx,f);ctx.fx.glow=.48+.1*f.lowEnv;
 rect(g,0,0,1920,1080,deep);spot(g,x,y,1210,'#562744',.8);
 spot(g,1800-x,815-y,826,'#322457',.75);
 if(grid>0){
   for(let i=-22;i<=22;i++)line(g,x+i*68,0,x+i*68,1080,lilac,1,(i%4===0?.14:.069)*grid);
   for(let i=-12;i<=12;i++)line(g,0,y+i*68,1920,y+i*68,lilac,1,(i%4===0?.14:.069)*grid);
 }
 dust(g,t,73,pink,.8);
 return g;
}
function stroke(g,samples,fn,color,w=2,a=1,from=0,to=1){
 if(to<=from||a<=0||w<=0)return;
 const A=g.globalAlpha;g.globalAlpha*=sat(a);g.lineWidth=w;g.strokeStyle=color;g.beginPath();
 for(let i=0;i<=samples;i++){
  const p=fn(L(from,to,i/samples));
  if(i===0)g.moveTo(p[0],p[1]);else g.lineTo(p[0],p[1]);
 }
 g.stroke();g.globalAlpha=A;
}
function beam(g,x,y,r,t,c=cream){
 spot(g,x,y,4.8*r,c,.38);star(g,x,y,r*1.18,c,.7,t*.52);
 star(g,x,y,r*1.6,cream,1,-t*.31);ring(g,x,y,r*.88,c,1.8,.9);
}
function scale(g,x,y,r,t,n,c,a=1,depth=1){
 T(g,x,y,1,t,a);
 for(let i=0;i<n;i++){
   g.rotate(TAU/n);let big=i%10===0;
   line(g,0,-r,0,-r-(big?22:i%5===0?12:6)*depth,c,big?2.4:1.5,big?.83:.47)
 }g.restore()
}
function signal(g,msg,x,y,t,a=1,c=pink,align='left'){
 txt(g,msg,x,y,26,c,mono,700,align,a,1.1);
 let w=g.measureText(msg).width+27;
 if(a<1)return;
 rect(g,x+(align==='left'?w+5:align==='center'?w/2+5:10),y-13,11,25,c,cos(t*13)>.1?.86:0)
}
function hero(g,img,fx,fy,dx,dy,z=1,opacity=1){
 T(g,dx,dy,z,0,opacity);g.drawImage(img,-fx,-fy);g.restore()
}
function push(g,x,y,z){T(g,x,y,z);g.translate(-x,-y)}
import {atlas} from './atlas.js';
import {dialFault} from './fault.js';
import {paintBadge} from './gems.js';

function medal(g,u,burst){
 const {closed,opened}=window.titanPhotos;
 const p=ease(u,.07,3.35),cropR=L(628,570,p),z=270/cropR;
 const awake=ease(u,2.908,.069),lift=ease(u,2.815,.255);
 const x=1345+lift*1.5,y=644+lift*5;
 T(g);g.beginPath();g.arc(0,0,269,0,TAU);g.clip();
 if(awake<1)hero(g,closed,x,y,0,0,z);
 if(awake>0)hero(g,opened,x+1,y-5,0,0,z,awake);
 const tint=g.createRadialGradient(2,-8,65,0,0,281);
 tint.addColorStop(0,'rgba(65,21,78,.055)');tint.addColorStop(.64,'rgba(80,32,108,.13)');
 tint.addColorStop(.88,'rgba(45,21,100,.25)');tint.addColorStop(1,'rgba(25,14,60,.47)');
 rect(g,-271,-271,542,542,tint);
 if(awake>0){
  T(g,0,0,z,0,awake);g.translate(-x-1,-y+5);
  g.globalCompositeOperation='screen';
  for(const [ix,iy] of [[1228,509],[1499,697]]){
    const fire=awake*Math.exp(-Math.pow((u-3.056)/.133,2));
    spot(g,ix,iy,41,'#af91ff',.26*fire);star(g,ix+4,iy-5,12*fire,'#fffbe4',.98,.21);
  }
  g.restore();
 }
 g.restore();
}
function metal(g,u){
 const t=.70+.25*sin(u*1.72),x=422*cos(t),y=422*sin(t);
 const p=g.createLinearGradient(-x,-y,x,y);
 for(const [a,c] of [[0,'#e69b7f'],[.08,'#fff9d7'],[.16,'#f3c087'],[.34,'#ae6371'],[.47,'#ffeac9'],[.55,'#fffce4'],[.76,'#ac637c'],[.95,'#fee8ba'],[1,'#bb7378']])p.addColorStop(a,c);
 return p;
}
function circle(env,ctx,t,f){
 const g=chart(ctx,t,f,1258,454,.39),u=t-33.37;
 const m=pop(t,33.37,.88),x=1258,y=456,r=410;
 const a0=-PI/2,phase=pop(t,33.49,.81),d=sat((t-34.44)/1.869),trace=L(d,s(d),.47);
 const now=trace*12,turn=a0-TAU*trace,div=TAU/12;
 const burst=t<36.309?0:exp(-(t-36.309)*5.4),seal=ease(t,36.275,.085);
 ctx.fx.glow=.30+.045*f.lowEnv+.039*burst;
 T(g,x,y,.72+.28*m,0,m);
 spot(g,0,0,716,'#8d3975',.32);spot(g,0,0,665,'#594ea8',.61*seal);
 const gold=metal(g,u);
 // Star trailing a long elliptical wire behind the dial.
 T(g,0,0,1,-.27+.076*u);
 ring(g,0,0,570,cream,1.5,.48,0,TAU,130);
 for(let i=0;i<2;i++){
  const p=3.88-.37*u+i*PI;
  star(g,570*cos(p),130*sin(p),12,i?blue:pink,.92,t*.24)
 }
 g.restore();
 const fill=g.createRadialGradient(-97,-109,130,0,0,r);
 fill.addColorStop(0,'#301c45');fill.addColorStop(.7,'#191631');fill.addColorStop(.91,'#0c0a1b');fill.addColorStop(1,'#321637');
 ring(g,0,0,r,fill,0);ring(g,0,0,403,gold,2.7,.87);ring(g,0,0,398,gold,1.2,.43);
 ring(g,0,0,284,gold,1.1,.58);ring(g,0,0,278,gold,3.2);
 medal(g,u,burst);
 ring(g,0,0,269,gold,4.2);ring(g,0,0,264,cream,1.4,.71);
 for(let i=0;i<12;i++){
  const angle=div*(i+.5)-TAU*trace,color='#ffc869',a=a0+angle;
  const delta=now-i-.5,lit=s((delta+.07)/.32),pulse=lit*exp(-max(0,delta-.25)*2.65-9*max(0,t-36.309));
  const xx=341*cos(a),yy=341*sin(a),on=lit*.65+.35*pulse;
  T(g,0,0,1,div*i-TAU*trace);
  line(g,0,-395,0,-288,gold,1.4,.64);
  path(g,'M0 -388 L3.4 -344 L0 -312 L-3.4 -344Z',gold);
  star(g,0,-282,6.4,cream,.93);
  ring(g,0,-395,2.8,cream,0,.84);
  g.restore();
  spot(g,xx,yy,88,color,.025+.16*lit+.17*pulse);
  ring(g,0,0,393,color,2.6,.85*on,a-.211,a+.211);
  ring(g,0,0,288,color,2.3,.81*on,a-.184,a+.184);
  if(pulse>.012){
   line(g,292*cos(a),292*sin(a),397*cos(a),397*sin(a),cream,1.4,.26*pulse);
   for(let j=0;j<8;j++){
    let size=39+R(j*37+i)*36,alpha=j*TAU/8+u*.51;
    star(g,xx+size*cos(alpha),yy+size*sin(alpha),2+R(j*67)*5,cream,.97*pulse,alpha)
   }
  }
  paintBadge(g,i,xx,yy,105+5*lit+4*pulse,angle,lit,pulse,t);
 }
 // A gilded fret band cut into the outer bezel of the dial.
 const engrave=TAU/96;
 T(g,0,0,1,-TAU*trace);
 for(let i=0;i<96;i++){
   const q=s((now-i/8)*4),tint=q>.05?'#ffde99':'#edbeda';
   T(g,0,-423,1,0,.24+.54*q);
   g.strokeStyle=tint;g.lineJoin='miter';g.lineWidth=1.52;
   g.stroke(new Path2D('M-13.9 -6 H8 V2 H-1 V-1 H3 M-4.8 -2 V6 H13.9 V-6'));
   g.restore();
   if(i%8===0){line(g,0,-432,0,-439,gold,1.7,.94);star(g,0,-440,4,cream,.82)}
   g.rotate(engrave);
 }
 g.restore();
 ring(g,0,0,433,gold,1.2,.53);
 ring(g,0,0,r,pink,6,.89,a0,a0+TAU*phase);ring(g,0,0,r,'#ffcb66',7,.99,turn,a0);
 ring(g,0,0,r,'#fff9dc',1.4,.91,turn,a0);
 ring(g,0,0,275,'#ffdd91',3.2,.91,turn,a0);
 if(burst>.001){
  ring(g,0,0,r+100*(1-burst),cream,2.4,.72*burst);
  for(let i=0;i<12;i++)star(g,r*cos(i*div),r*sin(i*div),14*burst,cream,.94,u*.44)
 }
 const mx=r*cos(turn),my=r*sin(turn);
 beam(g,mx,my,14,t,blue); if(d>0 && d<1){spot(g,0,-340,84,'#ffb840',.22);star(g,0,-407,14,cream,.94);}click(g,mx,my,t-36.309,.87,blue);
 g.restore();
 dialFault(g,x,y,t);
 const bx=x+mx,by=y+my;
 const k=ease(t,33.6,.837);
 const cx=L(638,bx,k),cy=L(696,by,k)-65*sin(PI*k);
 const arrowZoom=1-.24*ease(t,34.48,.31);
 cursor(g,cx,cy,'',blue,arrowZoom,.4+.04*sin(t*7));
 T(g,cx,cy,arrowZoom,0,(1-ease(cy,760,66))*(1-.93*ease(t,34.33,.13)*(1-ease(t,36.52,.22))));
 rect(g,-34,65,68,36,blue,.96);txt(g,'YOU',0,83,23,dark,mono,800,'center');g.restore();
 const h=pop(t,34.144,.56);
 T(g,129,0,1,0,m);
 signal(g,'circle(radius)',0,173,t,1,pink);line(g,0,228,389,228,pink,1.8,.74);star(g,402,228,10,pink);
 txt(g,'Circle',-8,355+38*(1-h),166,cream,serif,900,'left',h);
 txt(g,'C = 2πr',0,524,91,pink,serif,700,'left',h); 
 line(g,0,660,453,660,paper,1.5,.5);line(g,0,660,453*trace,660,blue,5);
 for(let i=0;i<=12;i++)line(g,i*453/12,660,i*453/12,i%3?675:688,i<=now?blue:cream,1.7,.76);
 txt(g,('00'+Math.floor(trace*360)).slice(-3)+'°',0,748,42,blue,mono,700,'left',h);
 g.restore();
 floorShade(g)
}
function wave(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-37.127),fixed=2.905;
 const grow=pop(u,.04,.48),draw=ease(u,.16,1.24);
 const sit=pop(u,1.45,.732),on=ease(u,2.04,.185);
 const close=ease(u,2.195,.710),jump=tap(u,fixed,.92);
 const fold=ease(u,2.992,.426),keep=1-ease(u,2.972,.31);
 const rot=1-ease(u,2.865,.28);
 const X=1096,Y=517,v=TAU/1016,amplitude=154,ox=231;
 const phase=(X-436)*v-.82-3.43*(1-sat(u/2.60))**1.46;
 const S=x=>Y+amplitude*sin(phase-(x-436)*v);
 const h=425*(1-close),a=S(X),b=S(X+h);
 const slope=h>.0001?(b-a)/h:-amplitude*v*cos(phase-(X-436)*v);
 const x=L(X,960,fold),y=L(a,461,fold),roseLight='#ff7fbe',cyanLight='#7ae9ff';
 fx(ctx,f);ctx.fx.glow=.42+.035*f.lowEnv;
 rect(g,0,0,1920,1080,'#08051b');
 if(window.land){T(g,0,0,1,0,.21+.11*fold);window.land(g,t,.07,-1.3+u*.085);g.restore()}
 rect(g,0,0,1920,1080,'#0b0920',.39);
 spot(g,410,474,840,'#a21e5a',.47);spot(g,1510,484,873,'#244e9d',.47);
 spot(g,981,454,710,'#653578',.19);dust(g,t,119,cream,.75);
 for(let i=0;i<340;i++){
   let w=R(i+91.15),d=.43+.31*cos(i+u*2.3);
   ring(g,(R(i+45.1)*2080+10*w*u)%2080-80,R(i*.37+9.6)*945-30-w*8*u,.55+1.2*w,cream,0,d*w)
 }
 // The dial is a unit circle enlarged by amplitude. Its ordinate equals S(436).
 T(g,0,0,1,0,rot);
 line(g,42,Y,1872,Y,cream,1.1,.41*draw);
 for(let i=0;i<=22;i++){
   const j=436+i*1016/16,k=i%4===0;
   line(g,j,Y-(k?10:4),j,Y+(k?10:4),cream,1.4,.73*draw);
   if(k)line(g,j,Y-198,j,Y+198,lilac,1,.13*draw)
 }
 const c=ox+amplitude*cos(phase),d=S(436);
 T(g,ox,Y,grow,0,grow);
 spot(g,0,0,288,'#fc7eab',.21);
 for(let j=0;j<3;j++)ring(g,0,0,amplitude+9*j,paper,j===0?2.8:1.1,j?.39:.92);
 scale(g,0,0,amplitude+13,-PI/2,96,'#ffdaa7',.86,.62);
 for(let i=0;i<12;i++)star(g,174*cos(i*TAU/12),174*sin(i*TAU/12),i%3?3:8,cream,.84,i*TAU/12);
 ring(g,0,0,amplitude,pink,5,.95,phase-1.22,phase);
 ring(g,0,0,amplitude+28,pink,1.3,.67,phase-1.61,phase);
 line(g,0,0,0,-amplitude,cream,1,.34);line(g,0,0,amplitude*cos(phase),amplitude*sin(phase),cream,2.1,.95);
 star(g,0,0,8,paper,.95);
 g.restore();
 line(g,c,d,436,d,roseLight,1.7,.89*grow);
 line(g,436,Y,436,d,pink,2.2,.65*grow);
 spot(g,c,d,93,roseLight,.86*grow);star(g,c,d,22,cream,grow,phase*.21);
 ring(g,436,d,5.3,cream,0,grow);
 g.restore();
 // Two connected branches. The tangent only starts to bend after the two samples coalesce.
 const arm=max(h+55,476/sqrt(1+slope*slope));
 function ribbon(q,bottom){
   const X0=X+q*(bottom?(q<0?L(176,365,close):arm):(q>0?753:660));
   const Y0=bottom?a+slope*(X0-X):S(X0);
   const th=bottom?PI-q*PI/2:q*PI/2;
   const sn=sin(th),rx=660*.89*sn,ry=-229*.89*sin(2*th)/(1.-.17*sn*sn);
   const pr=1660/(1660-129*cos(th)-34*sin(2*th));
   const X1=960+pr*(rx*cos(.087)+ry*sin(.087));
   const Y1=461+pr*(ry*cos(.087)-rx*sin(.087));
   const bow=(bottom?146:-88)*sin(PI*fold)*q*(1-abs(q));
   return [L(X0,X1,fold),L(Y0,Y1,fold)+bow];
 }
 const paint=g.createLinearGradient(272,0,1648,0);
 paint.addColorStop(0,'#fe4b9b');paint.addColorStop(.52,'#d899ff');paint.addColorStop(1,'#69ceff');
 
 for(let side=0;side<2;side++){
   if(side&&!on)continue;
   const k=side?on:grow,edge=side?on:1;
   const right=side?edge:draw*2-1;
   const hue=side?cyanLight:roseLight,fn=q=>ribbon(q,side);
   T(g,0,0,1,0,k);
   const width=side?3.5:6.5;
   for(const [w,vv] of [[65,.036],[32,.061],[16,.12],[width,.99],[1.8,.93]]){
    stroke(g,220,fn,w<3?cream:hue,w,vv*(1-fold),-edge,right);
    if(fold>.001)stroke(g,220,fn,paint,w*1.7,vv*fold*.76,-edge,right);
   }
   if(!side){
    for(let j=-4;j<=4;j++)if(j)stroke(g,166,q=>{const [l,r]=fn(q);return [l,r+sin((l-436)*.0061+u*2)*j*8.5]},pink,1.3,.21*(1-fold),-1,right);
   }
   const n=side?1280:2650;
   g.globalCompositeOperation='lighter';
   for(let i=0;i<n;i++){
    const q=2*((R(i*3.79)+u*(side?-.203:.286)+10)%1)-1;
    if(q< -edge||q>right)continue;
    let [l,r]=fn(q),w=R(i+.738);
    let spread=(side?10:19)*(1-.32*sin(6.28*q-u*2))+48*fold;
    l+=spread*w*w*cos(i*23.11+u*1.77);r+=spread*w*w*sin(i*18.11+u*1.9);
    const alpha=(.14+.67*R(i*.343))*(side?.52+.48*fold:1);
    ring(g,l,r,.56+2.2*R(i+7.3)**4,fold>.2?paint:i%3?hue:cream,0,alpha);
   }
   g.restore();
   if(!side&&draw<1){const [l,r]=fn(right);spot(g,l,r,105,pink,.57);star(g,l,r,22,cream,.97)}
   if(side)for(let q of [-edge,edge]){
    let [l,r]=fn(q);star(g,l,r,15+14*fold,cream,on*(1-.5*fold));spot(g,l,r,60,cyanLight,.58*on);
   }
 }
 // A compact readout leaves the wave and the lyric region clear.
 T(g,0,0,1,0,keep);
 const m=pop(u,.24,.55);
 signal(g,'wave(t) = sin(t)',112,112,t,m,pink);
 txt(g,'Sine',105,228,133,cream,serif,800,'left',pop(u,.55,.44));
 txt(g,'wave',435,228,133,pink,serif,800,'left',pop(u,.891,.38));
 T(g,X+h,b,1,0,on*(1-ease(u,2.81,.087)));
 spot(g,0,0,107,cyanLight,.62);star(g,0,0,22,cream);ring(g,0,0,19,blue,2,.86);
 g.restore();
 // The narrowing aperture shows the changing sample interval without adding labels.
 if(h>14&&on>0){
   const row=749;
   const al=on*min(1,h/185);
   line(g,X,a+20,X,row+8,blue,1.45,.43*al);
   line(g,X+h,b+12,X+h,row+8,blue,1.45,.43*al);
   line(g,X,row,X+h,row,blue,2,.7*al);
   star(g,X,row,8,blue,al);star(g,X+h,row,8,blue,al);
   txt(g,'Δx',X+h/2,row+35,33,blue,mono,600,'center',al);
 }
 let tx=L(1494,X,sit),ty=L(220,a,sit)-97*sin(sit*PI);
 spot(g,X,a,118,roseLight,.69*sat(sit*3));
 star(g,X,a,28,cream,sit,.1);
 click(g,X,a,u-2.18,.8,pink);
 cursor(g,tx+13,ty+16,'YOU',blue,1.03,.09*(1-sit),pop(u,1.416,.24));
 g.restore();
 const label=pop(u,2.736,.194)*(1-ease(u,3.062,.239));
 T(g,1273,736,1,0,label);
 txt(g,'TANGENT',0,12*(1-label),68,blue,mono,700,'left',1,4);
 line(g,2,61,334,61,blue,1.4,.55);star(g,344,61,9,cream);
 g.restore();
 T(g,x,y,1,0,(1-.86*fold)*sat(1.5*on));
 g.globalCompositeOperation='lighter';
 spot(g,0,0,359,blue,.35*jump);
 if(u>=fixed){
  const k=pop(u,fixed,.54);
  spot(g,0,0,133,cream,.25+.41*jump);star(g,0,0,31+44*jump,cream);
  ring(g,0,0,32+211*k,cream,1.8,.89*(1-k));
  for(let j=0;j<20;j++){
    let r=(46+R(j)*153)*k;
    star(g,r*cos(j*2.4),r*sin(j*2.4),6+7*R(j+.45),j%2?blue:pink,1-k,j);
  }
 }
 g.restore();
 floorShade(g,.95);
}

function eight(x,y,k=1){
 return u=>{let a=TAU*u,b=cos(a),c=sin(a);return [x+599*b*k,y+438*b*c*k]}
}
import {starlight} from '../trialInfinity/cloud.js';
let galaxy;
function limit(env,ctx,t,f){
 const u=max(0,t-40.695),g=ctx.g,clock=u,x=960,y=461,late=ease(u,2,.76),leave=.63*late;
  fx(ctx,f);ctx.fx.glow=.42+.04*f.lowEnv;
 rect(g,0,0,1920,1080,'#07051a');
 if(window.land){T(g,0,0,1,0,.31*(1-leave));window.land(g,t,.07,-1+1.6*s(clock/3.55));g.restore()}
 rect(g,0,0,1920,1080,'#0b0920',.37);
 spot(g,450,490,820,'#9c285c',.44);spot(g,1495,472,838,'#244e9d',.48);
 spot(g,x,y,800,'#6a4388',.105+.22*late);
 T(g,0,0,1,0,1-leave);
 for(let i=0;i<710;i++){
   let a=R(i+17.4),b=R(i*.37+9.6),r=R(6*i+.2)**3;
   const X=(a*2080+clock*(5+15*r))%2080-80,Y=b*1030-40-r*clock*4;
   let alpha=(.15+.76*r)*(.68+.31*sin(i+clock*(1.+r*4)));
   if(i%17===3)star(g,X,Y,2+5*r,i%2?paper:blue,alpha,.18);
   else ring(g,X,Y,.55+1.28*r,cream,0,alpha);
 }
 for(const side of [-1,1]){
   const hue=side<0?'#ffa1c9':'#a1dfff';
   T(g,x+side*421,452,1,-.23*side);
   for(let a of [328,340,466])ring(g,0,0,a,hue,1,a===340?.23:.12,0,TAU,a*.85);
   for(let i=0;i<108;i++){
     let a=TAU*i/108+clock*side*.066;
     if(i%27===0)star(g,340*cos(a),289*sin(a),10,cream,.83,.22*side);
     else ring(g,340*cos(a),289*sin(a),i%3?1:2,hue,0,i%3?.29:.6);
   }
   g.restore();
 }
 g.restore();

 if(!galaxy)galaxy=starlight(env.art.hand);
 const dispersal=ease(u,1.1,.8)*(1-ease(u,2.02,.79));
 const transition=1-ease(u,1.2,.44);
 T(g,0,0,1,0,transition);
 for(let i=0;i<43;i++){
  let a=TAU*i/43,b=sin(a),r=2.3;
  spot(g,x+655*b,y-224*sin(2*a)/(1-.17*b*b),157,i<22?'#397afa':'#f3369d',.126);
 }
 g.restore();
 const flare=exp(-(((u-1.41)/.18)**2));
 spot(g,x,y,411,'#daaeff',.43*flare);
 T(g,x,y,1,0,flare);g.scale(1,.025);spot(g,0,0,959,'#fec7ea',.86);g.restore();
 g.drawImage(galaxy(u),0,0,1920,1080);
 const tease=ease(u,1.59,.91);
 const reach=ease(u,2.64,.52);
 const tx=L(1668,1656,tease),ty=L(465,321,tease);
 let ready=ease(u,1.604,.31);
 spot(g,tx,ty,138,'#5ec7ff',.65*ready);spot(g,tx,ty,51,blue,.68*ready);
 star(g,tx,ty,29+10*reach,blue,ready,.14);star(g,tx,ty,18+8*reach,cream,ready);
 cursor(g,tx+18,ty+22,'YOU',blue,1.02,-.017,ready);
 
 for(let i=0;i<132;i++){
   let a=R(i*1.81)*TAU+u*.57;
   let len=R(i+.439),z=.21+len*.74;
   let v=pow(.5+.5*sin(7.*u+i*15.73),3);
   let X=960+1100*z*cos(a),Y=468+z*647*sin(a);
   let hue=i%3?cream:(i%2?pink:blue);
   star(g,X,Y,(3+10*v)*dispersal,hue,.84*v*dispersal+.04*dispersal,.35);
   spot(g,X,Y,33,hue,.33*v*dispersal);
 }
 const m=ease(u,0,.33)*transition;
 T(g,960,111,1,0,m);
 for(let i of [-1,1]){
   line(g,i*242,0,i*351,0,cream,1.3,.56);star(g,i*354,0,9,cream,.91);
   ring(g,i*377,0,2.8,cream,0,.73);
 }
 txt(g,'Infinity',0,-2,91,cream,serif,700,'center',1,3);
 g.restore();
 const title=pop(u,2.685,.33);
 T(g,1490,636,1,0,title);
 g.shadowColor='#0e051c';g.shadowBlur=12;
 txt(g,'Limit',0,17*(1-title),104,cream,serif,700,'center',1,4);
 line(g,-188,69,188,69,blue,1.4,.62);
 star(g,193,69,10,blue,.91);star(g,-193,69,10,blue,.91);
 g.restore();
 const phrase='命中！';
 for(let i=0;i<phrase.length;i++){
    let p=pop(u,2.25+i*.083,.14);
    if(p>0){
      g.save();g.shadowColor='#080317';g.shadowBlur=16;
      txt(g,phrase[i],1490+(i-(phrase.length-1)/2)*53,778+9*(1-p),45,cream,serif,700,'center',p);g.restore();
    }
 }
 floorShade(g,.95);
}

function toggle(g,x,y,w,h,phase,letters,c,opaque=.9){
 T(g,x,y,1,0,opaque);g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);
 g.fillStyle='#120c22';g.fill();g.strokeStyle=c;g.lineWidth=2.5;g.stroke();
 let r=h-14;g.beginPath();g.roundRect(-w/2+7+phase*(w/2-4),-h/2+7,w/2-10,r,r/2);g.fillStyle=c;g.fill();
 for(let j=0;j<2;j++)txt(g,letters[j],w*(j-.5)*.49,1,h*.52,(phase<.5?0:1)===j?deep:cream,mono,800,'center');
 g.restore()
}
function current(env,ctx,t,f){
 const g=chart(ctx,t,f,797,444,.8),u=t-44.419;
 let k=pop(t,44.419,.66),rise=ease(t,44.65,.8),change=ease(t,47.251,.234);
 const waveA=(115+20*f.beatPulse)*rise*(1-change),y=632;
 let w=x=>y+waveA*sin(x*.0124-u*5.24);
 let lineColor=g.createLinearGradient(0,0,1500,0);lineColor.addColorStop(0,'#845273');lineColor.addColorStop(.23,pink);lineColor.addColorStop(.7,cream);lineColor.addColorStop(.996,blue);
 for(let i=0;i<12;i++){
   let a=(i-6)*21,fn=v=>{let x=v*1920;return[x,w(x+a*.96)+a*.39]};
   stroke(g,183,fn,i===6?lineColor:lilac,i===6?6.4:1.35,i===6?1:.32,0,k);
 }
 for(let i=0;i<11;i++){let x=((u*.19+i/11)%1)*1920;beam(g,x,w(x),6+(i%3?0:7),t,blue)}
 
 T(g,1210,463,1,.068-.064*rise);
 for(let i=0;i<4;i++)ring(g,0,0,300+13*i,i===0?cream:pink,i===3?3:1,.5);
 scale(g,0,0,348,t*.16,100,pink,.85);
 T(g);g.beginPath();g.arc(0,0,304,0,TAU);g.clip();
 rect(g,-313,-311,630,630,'#ffcbb9');
 hero(g,env.art.rural,618,372,0,-51,1.04+.053*u);
 g.restore();
 T(g,0,0,1,-.37+rise*.14);ring(g,0,0,536,blue,1.77,.68,0,PI,108);
 let a=.29+.28*u;beam(g,536*cos(a),108*sin(a),17,t,blue);g.restore();
 g.restore();
 T(g,124,0);
 signal(g,'setCurrent(mode)',0,128,t,k);txt(g,'Current',-5,245,143,cream,serif,900,'left',k);
 toggle(g,229,422,448,126,change,['AC','DC'],blue,k);g.restore();
 let x=L(243,462, ease(t,46.58,.672)),yy=L(767,438,ease(t,44.994,1.363));
 click(g,243,438,t-46.364);click(g,462,438,t-47.251);cursor(g,x,yy,'YOU',blue,1.07);
 floorShade(g)
}
function lid(env,ctx,t,f){
 const g=chart(ctx,t,f,960,416,.35);
 const u=t-47.736,press=ease(t,48.145,.806),open=ease(t,49.65,.27);
 const spin=1.4*ease(t,49.67,.64)-2.48*ease(t,50.59,.72);
 const strength=.075+.925*(1-press+open*.62);
 const x=960,y=421,z=1.02+.074*sin(3.4*u)+.21*pop(t,48.13,.72);
 T(g,x,y,1,spin*.77);
 // Gold engraving on the iris continues through the blink.
 ring(g,0,0,481,pink,1.8,.29);ring(g,0,0,466,cream,1,.38);
 scale(g,0,0,463,t*.34+spin,120,lilac,.73);
 for(let i=0;i<5;i++){
   let m=i*.039;
   ring(g,0,0,819-39*i,i===1?blue:pink,i===1?2:1,.41+i*.07,0,TAU,277-23*i+45*cos(t+i))
 }
 let h=375*strength;
 let lid='M-825 0 Q 0 '+(-h*1.61)+' 825 0 Q 0 '+(h*1.61)+' -825 0Z';
 T(g);g.clip(new Path2D(lid));
 rect(g,-826,-450,1652,900,'#1b101d');
 let img=env.art.pink;
 hero(g,img,329,225,23*sin(t*2),-4,2.8*z);
 if(press>0){
  for(let j=0;j<48;j++){
   let yy=j*14-320;
   let xx=(R(16*j+floor(t*16))-.5)*185*press;
   if(j%3===0){T(g,xx,0,1,0,.69*press);crop(g,-940,yy,1921,12);
    hero(g,env.art.pink,329,225,0,0,2.8*z);g.restore()}
  }
 }
 g.restore();
 path(g,lid,null,cream,4.6);
 line(g,-903,0,-819,0,cream,2);line(g,819,0,903,0,cream,2);
 star(g,-825,0,24,pink);star(g,825,0,24,pink);
 if(open>0){
   for(let j=1;j<6;j++)ring(g,0,0,214+j*54,pink,1.7,.54*open,spin*4-j,spin*4-j+4.34);
 }
 g.restore();
 const vis=1-ease(t,48.145,.179);
 T(g,960,787,1,0,1-open*.9);
 txt(g,'VISION',-91,0,35,cream,mono,800,'right',1,5);
 toggle(g,108,0,278,85,vis,['OFF','ON'],pink,1);
 g.restore();
 const k=ease(t,47.736,.409),d=ease(t,49.45,1.02);
 let px=L(1326,1003,k)+416*d,py=L(689,790,k)-311*d;
 click(g,1003,790,t-48.145,.9);
 cursor(g,px,py,'YOU',blue,.96,spin*.24);
 const word=t<50.6?49.972:50.948,burst=tap(t,word,.92);
 if(open>.01){
   const b=t<50.6?-1:1;
   T(g,960,436,.92+.11*burst,-.07*b,open);
   txt(g,'dizzy',0,8,293,deep,serif,900,'center',.95,0,12);
   txt(g,'dizzy',0,0,293,cream,serif,900,'center');
   g.restore()
 }
 ctx.fx.rgbSplit=1.9*press+3*burst;ctx.fx.zoomBlur=.075*burst;
 floorShade(g)
}
function rewind(env,ctx,t,f){
 const g=chart(ctx,t,f,1193,445,.22),u=t-51.47;
 const rev=ease(t,51.96,2.662),fast=ease(t,53.724,.907);
 const angle=-.19-.68*rev-(TAU+.95)*fast;
 const cx=1261,cy=451;
 // A century hand pulls the same girl back into her childhood in the fields.
 const w=346;
 for(let i=1;i<4;i++)ring(g,cx,cy,w+11*i,pink,i===2?2.7:1,.74);
 scale(g,cx,cy,w+32,angle*.34,120,cream,.8,.8);
 T(g,cx,cy);
 g.beginPath();g.arc(0,0,w,0,TAU);g.clip();rect(g,-352,-352,704,704,'#f9d3bc');
 const advanced=ease(t,53.798,.62);
 T(g,0,0,1,-.19*fast,1-advanced*.67);
 hero(g,env.art.bloom,616,370,0,-52,1.16+.1*u);g.restore();
 // Memory is opened by a clock wipe fanning out from XII.
 if(advanced>0){
   T(g);g.beginPath();g.moveTo(0,0);g.arc(0,0,355,-PI/2,-PI/2-TAU*advanced,true);g.closePath();g.clip();
   let pic=env.art.pics[7];hero(g,pic,117,124,-34+38*(1-fast),-47,3.43-.33*fast);g.restore()
 }
 g.restore();
 for(let i=0;i<12;i++){
   let r=319,a=TAU*i/12-PI/2+angle*.14;
   ring(g,cx+r*cos(a),cy+r*sin(a),5.7,cream,0,.93);
 }
 T(g,cx,cy,1,angle);
 let needle='M-8 52 L-4 -253 L-12 -268 L0 -321 L12 -268 L4 -253 L8 52 Z';
 path(g,needle,cream,'#5e3759',2);
 beam(g,0,-321,13,t,pink);g.restore();
 T(g,cx,cy,1,1.4+angle*.18);path(g,'M0 -193 L11 -161 L4 48 L-4 48 L-11 -161 Z',pink,ink,2);g.restore();
 ring(g,cx,cy,16,ink,0);star(g,cx,cy,19,cream);
 // The cursor scrubs through years and lands on the reversed era.
 let year=2050-24*rev-2840*fast,tick=(2100-year)/15;
 const x=114,y=617;
 T(g,x,y);
 crop(g,0,-88,648,196);
 for(let i=-7;i<8;i++){
   let xx=318+(i+(tick%1))*51,idx=floor(tick)-i,r=idx%5===0;
   line(g,xx,-18,xx,r?21:4,cream,r?2.6:1.5,.85);
   if(r)txt(g,String(abs(2100-idx*15)),xx,57,24,cream,mono,400,'center',.8)
 }
 g.restore();
 let p=pop(t,51.47,.6);signal(g,'memory.seek(year)',119,173,t,p);
 txt(g,'Rewind',108,297,148,cream,serif,900,'left',p);
 let sign=year>0?'A.D.':'B.C.',num=max(1,Math.round(abs(year)));
 
 txt(g,sign,122,472,85,pink,serif,900,'left',p);txt(g,('0000'+num).slice(-4),379,474,83,paper,mono,700,'left',p);
 line(g,432,557,432,700,blue,4.9);beam(g,432,600,14,t,blue);
 let a=pop(t,51.47,.56);
 cursor(g,L(766,432,a),L(766,601,a),'YOU',blue,1.08);
 click(g,432,600,t-52.03,.9);click(g,432,600,t-54.621,.9);
 ctx.fx.zoomBlur=.06*4*fast*(1-fast);
 floorShade(g)
}
function unite(env,ctx,t,f){
 const g=chart(ctx,t,f,960,456,.17);
 const u=t-55.101,join=ease(t,55.517,.598),swell=pop(t,56.115,.89);
 let hit=tap(t,56.115,1.35),o1=tap(t,57.336,1.92),o2=tap(t,58.343,1.53);
 let fault=ease(t,58.72,.12)*(1-ease(t,58.92,.19));
 const y=453,dist=448*(1-join),z=.94+.07*swell+.069*o1+.105*o2;
 for(let i=0;i<2;i++){
  let sign=i===0?-1:1,x=960+sign*dist,c=i===0?pink:blue;
  spot(g,x,y,426,c,.25-.194*join);
  for(let j=0;j<4;j++){
   let r=233+j*24+join*39;
   ring(g,x,y,r,c,j===1?3:1.4,.58-.38*swell);
   let a=TAU*j/4+t*.57*sign;
   star(g,x+r*cos(a),y+r*sin(a),j===0?17:8,c,.9-.56*swell)
  }
  let cap=i===0?'me':'you';
  txt(g,cap,x,y,142,c,serif,900,'center',1-join);
  let p=i===0?'CYRENE':'USER';
  txt(g,p,x,y+121,26,cream,mono,700,'center',1-join,4)
 }
 const ptr=960+dist+95*(1-join);
 cursor(g,ptr,y+31*(1-join),'YOU',blue,1,0,1-swell);
 click(g,960,y,t-56.115,2.4);
 if(u>1.014){
  T(g,960,y,z,0,sat(swell*2));
  for(let k=0;k<3;k++){
   let age=[t-56.115,t-57.336,t-58.343][k];
   if(age>0&&age<1.5){
    let r=53+age*525;
    ring(g,0,0,r,k===0?paper:k===1?pink:blue,3,(1-age/1.5)**2)
   }
  }
  for(let j=0;j<2;j++){
   let idx=j===0?-1:1,c=j===0?pink:blue;
   for(let i=0;i<9;i++){
    let h=407*swell*(1-.023*i),w=545*swell;
    let curve=v=>{
     let a=(j===0?.25:.75)*TAU+v*PI;
     let b=cos(a),sc=sin(a);
     return [w*b+24*sin(2*a+i*.12+t),h*b*sc+26*sin(a*2+i*.26+u*4)]};
    stroke(g,112,curve,c,i===4?12:2,i===4?.84:.47);
    if(i===4){let [x,y]=curve((u*.65)%1);beam(g,x,y,18,t,c)}
   }
  }
  let rad=99+126*swell+41*hit;
  g.save();g.beginPath();g.arc(0,0,rad-5,0,TAU);g.clip();
  rect(g,-rad,-rad,rad*2,rad*2,'#fcbfcb');
  hero(g,env.art.hand,849,310,32,5,1.05+.063*u);
  g.restore();
  ring(g,0,0,rad,cream,2.5,.83);ring(g,0,0,rad+8,pink,1,.8);
  scale(g,0,0,rad+8,-t*.14,100,cream,.71,.65);
  txt(g,'UNITE',0,-330,97,cream,serif,900,'center',1,9);
  let eta='share(memory)';
  signal(g,fault>.38?'share(m#m0ry)':eta,0,337,t,1,fault>.38?hot:pink,'center');
  g.restore()
 }
 ctx.fx.zoomBlur=.22*hit+.085*o1+.085*o2;ctx.fx.zoomAt=[960,y];
 if(fault>.001){
  ctx.fx.rgbSplit=fault*9;ctx.fx.glitch=.42*fault;
  for(let i=0;i<14;i++){
   const yy=323+R(i*131+floor(t*24))*288;
   rect(g,626+R(i*21)*536,yy,75+R(i*53)*266,4+R(i*28)*11,i%2?hot:dark,.86*fault)
  }
 }
 floorShade(g)
}
export function geometry(take){
 const common=(id,at,fn,i,story,layout,transition)=>take('math-'+id,at,fn,[i,i+1],story,layout,'on',transition);
 common('points',29.752,points,8,'昔涟点亮星阵，光标把平面拉成三维，第四维随后打开。','指尖星阵、立方体、四维超立方体投影',{type:'scan',dir:2,dur:.16});
 common('circle',33.37,circle,10,'光标沿圆弧量完一圈。','肖像圆盘与量尺',{type:'circle',x:.65,y:.42,dur:.21});
 common('sine',37.127,wave,12,'旋转的点投影成波，切线托住你的光标。','正弦波与切线',{type:'push',dir:1,dur:.18});
 common('limit',40.695,limit,14,'无穷粒子在星海散开，汇成指向你的昔涟。','粒子双环、星海与指尖',{type:'fade',dur:.23});
 common('current',44.419,current,16,'你拨动电流开关，把交流切换成直流。','交流与直流的可视化',{type:'scan',dir:2,dur:.16});
 common('vision',47.736,lid,18,'眼睑合上，方向也开始颠倒。','肖像套印、镜头旋转',{type:'zoom',x:.63,y:.43,dur:.13});
 common('rewind',51.47,rewind,20,'时间倒行，指针下的她回到麦田。','钟面寻回早年的影像',{type:'fade',dur:.054});
 common('unite',55.101,unite,22,'两端的记忆合拢，藏着一瞬异常。','双环融为同一段记忆',{type:'circle',dur:.18});
}
