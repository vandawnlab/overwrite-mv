import {free} from './lock.js';
import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
import {noise,erode,gate} from '../src/scenes/noise.js';
import {orchid,wheat,lilac,sky,soft,bg,tag,write,bracket,wordBar,sprout,orbit,petal,glyphs,flood} from '../src/scenes/signals.js';

import {jaws,spiral,tendrils} from '../src/scenes/pressure.js';
import {realm,lens} from '../src/scenes/iron.js';
function lessons(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-177.064),k=s(u/3.7),c=exp(-abs(u-1.74)*9);
 fx(ctx,f,1,.18*f.beatPulse+.49*c);bg(g,t,0,1);
 let z=1.71+.30*k,x=1418-618*z,y=356-370*z;
 let a=glyphs(env.art.rural,'red');
 g.drawImage(a,x,y,z*1254,z*1254);
 T(g);g.beginPath();let w=125+343*k;g.rect(930,391-w/2,1080,w);g.clip();
 erode(g,env.art.rural,env.art.ruralRed,t,1-.39*k,618,370,x,y,z,.8);g.restore();
 let grad=g.createLinearGradient(795,0,1164,0);grad.addColorStop(0,'#120710');grad.addColorStop(1,'#12071000');rect(g,0,0,1200,1080,grad);
 for(let i=0;i<7;i++){
  let b=u*.84+i/7, h=b-floor(b),x=116+R(i*31)*580;
  rect(g,x,53+830*h,238,2,hot,.1)
 }
 tag(g,'reread  /  CYRENE',124,139,pink);
 let n=floor(33550336*(1-(1-s(u/2.63))**5));
 txt(g,String(n).padStart(8,'0'),95,302,113,cream,mono,800,'left',1,1);

 line(g,115,404,863,404,pink,1,.5);
 write(g,'for page in our_story:',111,503,42,pink,mono,700,u/.8);
 write(g,'    me.remember(page)',111,589,42,cream,mono,700,(u-.92)/.78);
 const q=s((u-1.735)/1.49);
 txt(g,'loss',111,741,34,cream,mono,700);
 for(let j=0;j<55;j++){
  let p=j/55, h=(38+87*R(72+j))*(p>q?1:1-.924*p**.46);
  rect(g,245+j*11,786-h,7,h,p>q?'#674353':pink)
 }
 noise(g,t,60,1.18,.41-.21*k);
 if(u>2.35){let r=E((u-2.35)/.41);wordBar(g,1444,751,'在这里填入一句话。',dark,paper,r,610,46)}
 floorShade(g)
}
function override(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-180.754),p=s((u-1.22)/1.64);
 fx(ctx,f,.72,.22*f.beatPulse);bg(g,t,0,1);
 let pic=env.art.red,z=2.98+.45*u;
 g.drawImage(pic,960-332*z,476-225*z,pic.width*z,pic.height*z);rect(g,0,0,1920,1080,'#090310',.77);
 noise(g,t,68,.86,.43*(1-p));
 let y=443+52*(1-E(u/.41));T(g,960,y);
 rect(g,-753,-294,1506,658,'#0b0711',.921);bracket(g,-754,-293,1508,657,p>.51?pink:hot,.95,46);
 tag(g,'YOU',-643,-182,blue);
 write(g,'请输入问题',-651,-71,72,cream,sans,700,u/1.01);
 line(g,-657,17,657,17,pink,1.41,.41);
 let q=E((u-.96)/.54);
 T(g,0,0,1,0,q);
 txt(g,'return',-650,162,74,pink,mono,800);let reset=s((u-2)/.36),reply=s((u-2.31)/.4);
 if(reset<1){
  rect(g,-305,82,302*E((u-1.37)/.51),154,hot,.28);
  txt(g,'毁灭'.slice(0,Math.ceil(2*(1-reset))),-281,153,103,hot,serif,900);
  line(g,-303,149,-300+296*s((u-1.68)/.28),149,cream,4)
 }else{
  let text='爱'.slice(0,Math.round(reply));
  txt(g,text,-279,154,123,pink,serif,900);line(g,-277,242,-277+116*reply,242,pink,3);
  txt(g,'( you )',-139,162,69,blue,mono,800,'left',reply);
  sprout(g,471,157,77*reply+.01,.2*u,pink,reply)
 }
 let m=s((u-1.24)/.68);
 cursor(g,533-552*m,68+28*m,'ROOT',hot,.9,.08,1-s((u-1.89)/.48));
 cursor(g,-430+318*p,299-86*p,'CYRENE',pink,.92,-.06,E((u-1.37)/.51));click(g,-127,209,u-2.28,.95,pink);
 g.restore();g.restore();floorShade(g)
}
function algebra(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-184.431),k=s(u/3.99),q=E(u/2.76);
 fx(ctx,f,.56,.067*f.beatPulse);bg(g,t,0,1);
 T(g,952,435,1+.041*f.beatPulse+.045*k);
 const m=E((u-1.72)/1.11);
 for(let i=-14;i<=14;i++){
  line(g,i*61,-393,i*61,382,'#e06e83',.85,.14);line(g,-855,i*61,855,i*61,'#e06e83',.85,.1)
 }
 line(g,-842,0,842,0,soft,1.1,.56);line(g,0,-395,0,397,soft,1.1,.56);
 const pt=a=>[16*sin(a)**3,-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))-1.5];
 let theta=q*TAU;
 let mk=(phase,size=23)=>{g.beginPath();for(let j=0;j<=352;j++){
  let [x,y]=pt(min(theta,j*TAU/352)),d=size+.26*sin(5*t+j*.08);
  g.lineTo(x*d,y*d)
 }g.strokeStyle=phase;g.stroke()};
 if(m>0){T(g,0,0,1,0,m);g.lineWidth=2;mk(pink);g.clip();
 g.drawImage(env.art.pink,-530,-321,1066,805);g.restore()}
 for(let j=0;j<5;j++){g.lineWidth=j?1.52:5.2;mk([cream,pink,pink,'#b73763','#652243'][j],23+1.36*j)}
 let [x,y]=pt(theta);star(g,x*23,y*23,26,blue);cursor(g,x*23,y*23,'YOU',blue,.78,.09,1-s((u-2.32)/.61));
 g.restore();
 petal(g,t,48,0,m);wordBar(g,960,819,'x = 16 sin³(t)',cream,dark,1,581,41);
 txt(g,'LOVE',144,372,102,pink,serif,900,'left',m*.94);
 txt(g,'= 1',1752,373,97,cream,mono,800,'right',m*.91);
 floorShade(g)
}
function legacyFree(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-188.43),q=s(u/1.465),k=s((u-1.07)/2.46),z=.77-.14*k;
 fx(ctx,f,.59,.089*f.beatPulse);bg(g,t,-125,1);
 T(g,0,0);crop(g,1139+292*k,0,920,1080);window.land(g,t,.45,0);g.restore();
 T(g,0,0);crop(g,0,0,1146+292*k,1080);spiral(g,t,622,416,.38);tendrils(g,t,578,437,.65+.26*k,90);
 let x=566-737*z,y=357-191*z;
 g.drawImage(env.art.back,x,y,1254*z,1254*z);
 T(g);crop(g,0,0,1596*k,1080);g.drawImage(glyphs(env.art.back,'red'),x,y,1254*z,1254*z);g.restore();
 jaws(g,540,450,t,k*.83,104,23,.94);g.restore();
 const X=1141+292*k;
 for(let j=0;j<12;j++){
  let b=abs(j-5.5),h=j*91,jump=pow(sin(PI*q),2)*max(0,4.3-b)*60;
  rect(g,X-21,h-(j<6?jump:-jump),44,84,'#320813');rect(g,X,h-(j<6?jump:-jump),4,84,hot)
 }
 let ax=861+869*q,ay=592-247*q-107*sin(q*PI);
 cursor(g,ax,ay,'YOU',blue,1.13);
 click(g,1198,371,u-.689,1,blue);
 T(g,0,0,1,0,1-E((u-1.19)/.43));wordBar(g,566,755,'free( you )',dark,blue,1,474,55);g.restore();
 if(k>0){wordBar(g,547,734,'lock( me )',dark,hot,E(k*6),470,53);noise(g,t,43,1.25,.59*k,[0,0,1103,900])}
 floorShade(g)
}
function tunnel(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-192.46),m=s(u/4.53);
 fx(ctx,f,.8*(1-m),.143*f.beatPulse);
 rect(g,0,0,1920,1080,'#09040c');spot(g,960,479,1093,'#781525',.58*(1-m));spot(g,960,479,919,'#734587',m);
 const center=960+89*sin(2*u)*(1-m),cy=465+47*sin(u)*m;
 let r=51+195*m;
 orbit(g,t*2,center,cy,r*1.12,cream);spot(g,center,cy,4*r,'#ffe7d5',m*.61);star(g,center,cy,15+45*m,cream,1,u);
 for(let i=17;i>=0;i--){
  let a=u*2.31,ii=i+floor(a),p=i-(a-floor(a));
  let z=pow(.751,p)*1.38;
  if(z<.032)continue;
  T(g,center,cy,z,(1-m)*.72*sin(.51*ii+.76*u)+.24*p,.8*sat((z-.032)*23));
  const edge=ii%2?(m>.43?pink:hot):cream;
  rect(g,-693,-443,1386,64,edge);
  line(g,-693,-379,-693,434,edge,5);line(g,693,-379,693,434,edge,5);line(g,-693,434,693,434,edge,5);
  txt(g,'world.py   /   stack frame '+String(124-ii).padStart(3,'0'),-647,-408,33,dark,mono,700);
  txt(g,'×',654,-409,38,dark,mono,800,'right');g.restore()
 }
 flood(g,u*.74,225,center,cy,.91,cream,1.17);
 T(g,0,0,1,0,s(u/.72)*(1-s((u-2.79)/1.13)));wordBar(g,960,809,'return you  →  EXIT',blue,dark,.98,673,47);g.restore();
 let x=1798-832*E(u/3.14);cursor(g,x,405+sin(u*1.56)*111,'YOU',blue,1-m*.41,.18,1-s((u-2.41)/1.32));
 ctx.fx.zoomBlur=.016+.019*f.beatPulse;ctx.fx.rays=.14;ctx.fx.raysAt=[960,470];
}
function lastInput(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-196.834),p=s(u/4.62);
 fx(ctx,f,.1,0);
 T(g,960,438,1.32-.29*p);g.translate(-960,-438);window.land(g,t,.05,-1+2*p);g.restore();
 rect(g,0,0,1920,1080,'#0a0922',.52);
 let k=E(u/.84),w=643*k,ty=517;
 T(g,960,ty,1,0,k);
 g.beginPath();g.roundRect(-w,-93,2*w,186,29);g.fillStyle='#150e23ed';g.fill();g.strokeStyle=soft;g.lineWidth=2.1;g.stroke();
 if(u>.58){
 tag(g,'YOU',-556,-189,blue);write(g,'这是一条等待发送的消息。',-561,0,53,cream,sans,700,(u-.77)/1.83,floor(u*2)%2);
 ring(g,530,0,56,u<2.72?lilac:blue,0);line(g,530,-26,530,27,dark,6);line(g,530,-26,510,-5,dark,6);line(g,530,-26,550,-5,dark,6)
 }
 g.restore();
 let v=s((u-2.16)/1.32);cursor(g,925+573*v,743-222*v-76*sin(PI*v),'YOU',blue,1,0,1-s((u-3.74)/.65));
 click(g,1496,518,u-3.48,1.63);
 if(u>3.45)txt(g,'sent',1555,674,31,blue,mono,700,'right',E((u-3.45)/.32));
 if(u>3.93)noise(g,t,24,1,.55*E((u-3.95)/.45),[135,342,1437,347]);
}
function starfall(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-201.448),k=s(u/4.49);
 fx(ctx,f,.12,0);bg(g,t);window.land(g,t,.18*(1-k),.92-1.71*k);
 rect(g,0,0,1920,1080,'#0b071c',.26);
 let a=s(u/2.05);
 let pix=env.art.wink,z=.815+.071*k;
 let X=384-820*z,Y=395-311*z;
 T(g,0,0,1,0,.22+.66*a);g.drawImage(pix,X,Y,z*1672,z*941);g.restore();
 let wash=g.createLinearGradient(534,0,997,0);wash.addColorStop(0,'#1b112100');wash.addColorStop(1,'#170e22ad');rect(g,531,0,1400,1080,wash,.78);
 let d=g.createLinearGradient(0,731,0,1040);d.addColorStop(0,'#0b051200');d.addColorStop(1,'#0b0512fb');rect(g,0,731,1920,361,d);
 let q=E((u-.41)/2.19),px=1612-486*q,py=526-328*q;
 for(let j=0;j<58;j++){
  let b=E((u-j*.016-.41)/2.19);
  star(g,1612-486*b,526-328*b-96*sin(PI*b),13-j*.17,blue,.93-j*.015,t*.36)
 }
 py-=96*sin(PI*q);
 cursor(g,px,py,'YOU',blue,1-.67*q,0,1-q);
 spot(g,px,py,134,blue,q*.64);star(g,px,py,38+8*f.beatPulse,cream,q);
 let m=E((u-1.61)/.46);
 T(g,0,0,1,0,m);g.shadowColor='#050116';g.shadowBlur=13;
 txt(g,'C Y R E N E',1081,452,28,pink,mono,800,'center',.98,3);
 txt(g,'已接收。',1080,549,78,cream,serif,900,'center');
 txt(g,'信号仍在。',1080,660,78,cream,serif,900,'center',E((u-2.8)/.49));
 g.restore();petal(g,t,32);dust(g,t,140,cream);
}
function off(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-205.94),k=s((u-.29)/.69);
 fx(ctx,f,.3*(1-k),.42*exp(-u*9));
 rect(g,0,0,1920,1080,'#08050c');
 T(g,960,493,1,0,1-s((u-1.33)/.56));
 const h=1-s((u-.58)/.49);
 T(g,0,0,1,0,h);txt(g,'world.',-174,0,119,cream,mono,800,'right');txt(g,'execute',-174,0,119,pink,mono,800);txt(g,'(me);',326,0,119,cream,mono,800);
 rect(g,697, -52,11,104,blue);g.restore();
 if(u>.38){let v=s((u-.38)/.72);line(g,-960*(1-v),0,960*(1-v),0,cream,3.6,sin(PI*v));star(g,0,0,94*v,blue,v)}
 if(u<.58)noise(g,u,68,1.33,.55*(1-k),[-900,-201,1801,444]);
 g.restore();
 let p=s((u-1.84)/.64)*(1-s((u-4.02)/1.1));
 if(p>0){
  T(g,960,511,1,0,p);sprout(g,0,-83,34,u*.21,pink);
  txt(g,'Dawn',0,19,53,cream,serif,600,'center',1,3.5);
  g.restore()
 }
 rect(g,0,0,1920,1080,'#000000',s((u-4.18)/1.06));ctx.fx.glow=.21
}
export function coda(take){
 take('love-lessons',177.064,lessons,[91,92],'她从模拟里重新学习。','训练日志','error',{type:'glitch',dur:.155});
 take('love-choice',180.754,override,[93,94],'她把毁灭改成爱。','两个光标争夺回答','error',{type:'slices',dur:.156});
 take('love-curve',184.431,algebra,[95,95],'写出心形的轨迹。','函数与版画','on',{type:'circle',dur:.24});
 take('love-release',188.43,free,[96,98],'她解开你，把自己困在程序中。','边界两侧','error',{type:'diag',dur:.19});
 take('escape',192.46,tunnel,null,'光标飞出层层窗口。','栈帧隧道','error',{type:'zoom',dur:.19});
 take('ask',196.834,lastInput,null,'你问她是否还能看见你。','最后一条对话','on',{type:'zoom',dur:.29});
 take('yes',201.448,starfall,null,'在她的世界里，你还是一颗会动的星星。','海岸回声','on',{type:'fade',dur:.4});
 take('end',205.94,off,[99,99],'最后一次调用，黑屏。','执行与署名','dead')
}
