import {arrival as awaken,arrival as throne,world} from './dominion.js';
import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
import {noise,erode,gate} from '../src/scenes/noise.js';
import {jaws,spiral,tendrils} from '../src/scenes/pressure.js';
import {glyphs,wordBar,flood} from '../src/scenes/signals.js';
import {lens} from '../src/scenes/iron.js';
function lastWord(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-H),h=exp(-u*11);fx(ctx,f,1,h);
 rect(g,0,0,1920,1080,'#10070f');
 let k=s((u-.44)/.36);
 const img=env.art.red, z=3.18+k*1.42;
 T(g,960,460,1+.035*u+.40*k);
 for(let j=0;j<2;j++){
   const str=j?'TION':'EXECU',n=j?496:448,y=j?207:-186;
   T(g,0,y);g.font='900 '+n+'px '+sans;g.textAlign='center';g.textBaseline='middle';
   g.scale(1731/g.measureText(str).width,1);
   g.strokeStyle=hot;g.lineWidth=5;g.strokeText(str,0,0);
   g.restore()
 }
 g.restore();
 let cvs=lastWord.layer??=document.createElement('canvas');if(cvs.width!==1920){cvs.width=1920;cvs.height=1080}
 let c=cvs.getContext('2d');c.reset();
 T(c,960,460,1+.035*u+.40*k);
 for(let j=0;j<2;j++){
   const str=j?'TION':'EXECU',n=j?496:448,y=j?207:-186;
   T(c,0,y);c.font='900 '+n+'px '+sans;c.textAlign='center';c.textBaseline='middle';
   c.scale(1731/c.measureText(str).width,1);c.fillStyle=cream;c.fillText(str,0,0);c.restore()
 }
 c.restore();
 c.globalCompositeOperation='source-in';c.drawImage(img,960-z*327,425-z*213,z*img.width,z*img.height);
 T(g);let part=sat((u+.04)/.68)*2;
 crop(g,0,0,1920*(part>1?1:part),part>1?1080:455);
 if(part>1){g.restore();T(g);g.beginPath();g.rect(0,0,1920,461);g.rect(0,461,1920*(part-1),619);g.clip()}
 g.drawImage(cvs,0,0);g.restore();
 noise(g,t,60,.97,.56);floorShade(g);
}
function alignEye(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-162.554),k=s(u/2.412),a=sat(u/.52),h=exp(-a*5);
 fx(ctx,f,1,h*.5+.17*f.beatPulse);
 let z=1.49+.16*E(a)+.57*k+.03*f.beatPulse;
 rect(g,0,0,1920,1080,'#0e050c');
 // The remaining colour retreats to the left pupil, matching the iron lens.
 const ax=960,ay=405;
 const pic=env.art.iris;
 let p=.899+.125*s((u-.17)/2.25);
 erode(g,pic,env.art.irisRed,t,p-.062*(1-k),851,452,ax-851*z,ay-452*z,z,.7+.32*k);
 let mask=g.createLinearGradient(0,0,0,1080);mask.addColorStop(0,'#1204118f');mask.addColorStop(.37,'#14081000');mask.addColorStop(.89,'#100510ce');rect(g,0,0,1920,1080,mask);
 noise(g,t,98,1.31,.58+.22*k);
 tendrils(g,t,ax,ay,.89+.108*k,76);
 jaws(g,ax,ay,t,.61+.397*k+.013*f.beatPulse,16,68,.95);
 flood(g,t*.25,112,ax,ay,k*.68,hot,1.25);
 let ps=s((u-.44)/1.64);
 const aperture=296-135*s(u/1.9)+9*f.beatPulse;
 T(g,ax,ay,1,-u*.3);
 for(let j=0;j<3;j++){
  ring(g,0,0,aperture+7*j,j===1?hot:cream,j===1?3:1.15,j===1?.86:.53,j*1.2,j*1.2+4.8);
 }
 for(let i=0;i<36;i++){g.rotate(PI/18);line(g,0,-aperture-14,0,-aperture-(i%9?19:45),cream,1.3,.64)}
 g.restore();
 lens(g,ax,ay,14+55*ps,t,.38+f.beatPulse*.38,s((u-.36)/.69));
 let b=E((u-.2)/.56),x=102;
 rect(g,0,710,1920,178,'#0b030b',.89);
 txt(g,'me.name',x,799,55,pink,mono,700);
 txt(g,'=',392,799,61,cream,mono,400);
 let name=['CYRENE','CYRE#E','C#R&0E','I?#0ME','IR0#T_B','IRONTOMB'][min(5,floor(6*sat((u-.18)/1.65)))];
 txt(g,name,482,795,95,k<.3?cream:'#ff4c57',mono,800,'left',1,3);
 txt(g,'昔涟',1462,794,67,paper,serif,900,'right',1-ps*.57);line(g,1309,798,1309+165*ps,798,hot,6);
 txt(g,'铁墓',1792,795,78,hot,serif,900,'right',ps);
 if(ps>.06)line(g,1523,798,1523+102*ps,798,hot,2.8);
 cursor(g,1506+134*ps+18*sin(3*u),639-54*sin(PI*b),'ROOT',hot,.85,.01);
 const q=s((u-1.71)/.721);
 if(q>0)gate(g,t,q,()=>world(g,t,f));
 ctx.fx.glitch+=.09*ps*(1-q);ctx.fx.zoomBlur=.018*q;ctx.fx.zoomAt=[960,405];
}
function recall(env,ctx,t,f){
 const g=ctx.g,u=t-169.802,k=E(u/.68),h=exp(-max(0,u)*8);
 fx(ctx,f,1,.54*h);
 // Echo in the pupil. The cyan pointer is now dwarfed by the eye.
 world(g,t,f);
 rect(g,0,0,1920,1080,'#0b020e',.34*k);
 jaws(g,960,405,t,.64*k,115,53,.65);
 let cx=663+558*s((u-.3)/1.32),cy=974-223*E(u/.76)-70*sin(PI*s(u/1.68));
 T(g,960,723+76*(1-k),1,0,k);
 g.beginPath();g.roundRect(-490,-73,980,146,28);g.fillStyle='#110811f5';g.fill();g.strokeStyle='#ff8ca7';g.lineWidth=2.4;g.stroke();
 const call='输入要显示的文字。';let typing=sat((u-.48)/1.16),phrase=call.slice(0,floor(typing*call.length));
 txt(g,phrase,-422,0,52,cream,sans,600);
 if(u<1.77||floor(u*4)%2===0)rect(g,-418+g.measureText(phrase).width,-29,3,58,blue);
 ring(g,405,0,46,typing===1?blue:'#685269',0);
 line(g,405,-20,405,20,dark,5);line(g,405,-20,388,-3,dark,5);line(g,405,-20,422,-3,dark,5);
 txt(g,'YOU',-466,-114,26,blue,mono,800,'left',1,5);g.restore();
 let v=s((u-1.72)/.81);
 cursor(g,L(cx,1367,v),L(cy,729,v),'YOU',blue,1.08,0,k);
 click(g,1367,729,u-2.66,.78);
 ctx.fx.zoomBlur=.3*h;ctx.fx.raysAt=[960,405];ctx.fx.rays=.13;floorShade(g)
}
function residue(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-172.685),h=exp(-u*7),b=s((u-.51)/.82),n=s((u-2.43)/1.17);
 fx(ctx,f,.88,.85*h);
 let z=3.99-2.88*E(u/1.18)-.14*s((u-1.17)/2.64);
 world(g,t,f);
 const resume=E(u/.74);
 let ax=L(1367,960,resume),ay=L(729,405,resume)-87*sin(PI*resume);
 cursor(g,ax,ay,'YOU',blue,1-.53*resume,0,1-s((u-.74)/.22));
 click(g,960,405,u-.71,1.54,blue);
 noise(g,t,52,.98,.5*h+.17);
 // Hold the black-red world. One small strip of full colour survives in its chest.
 if(u>.57){
   let k=s((u-.57)/.72),w=744*k-233*n;
   let y=637-34*k;T(g,960,y,1,0,k);
   rect(g,-w/2-14,-83,w+28,166,'#060108',.95);
   line(g,-w/2-8,-81,w/2+8,-81,hot,2.15);line(g,-w/2-8,81,w/2+8,81,hot,2.15);
   let r=env.art.eye;
   T(g);crop(g,-w/2,-71,w,142);
   const zz=1.49+.11*k;
   g.drawImage(r,-334*zz,-226*zz,r.width*zz,r.height*zz);
   if(n>.05)noise(g,t,35,.55,.68*n,[-w/2,-72,w,145]);
   g.restore();g.restore();
   let q=sat((u-1.1)/.89);
   const text=env.script.reply.slice(0,floor(q*env.script.reply.length+.54));
   T(g,960,765,1,0,q*4);
   rect(g,-336,-49,672,98,'#08030e',.95);
   line(g,-336,-49,-294,-49,pink,2.4);line(g,336,49,294,49,pink,2.4);
   txt(g,'CYRENE',-170,0,26,pink,mono,700,'right',1,3);star(g,-135,0,12,pink);
   txt(g,text,-96,0,50,cream,serif,900,'left',1,2);
   g.restore();
 }
 ctx.fx.glow=.35;ctx.fx.zoomBlur=.39*h;ctx.fx.streak=.31*h;
 floorShade(g);
 noise(g,t,42,1.05,.45*s((u-3.61)/.58))
}
export function after(take){
 take('last-word',H,lastWord,[15,15],'第六面破开，眼睛嵌进最后一次执行。','双排人像镂空字');
 take('match-pupil',162.554,alignEye,[16,17],'彩色眼睛对齐毁灭核心。','侵蚀与零点重合','error',{type:'slices',dur:.126,bands:13});
 take('release',164.966,awaken,[18,18],'昔涟的名字完全被覆写。','瞳孔直切机械独眼，镜头拉至铁墓全身','errWarm');
 take('throne',166.086,throne,[19,20],'铁墓接管，画面渐渐被压满。','六臂、独眼与血色粒子','errWarm');
 take('call',169.802,recall,[21,22],'你遵守了约定，再一次叫她的名字。','用户输入框','errWarm');
 take('memory',172.685,residue,[23,25],'被吞噬的名字下，留下唯一可以唤回的记忆。','余色与红色主体','errWarm')
}
