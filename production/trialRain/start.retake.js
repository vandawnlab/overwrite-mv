import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
import {noise,erode,gate} from '../src/scenes/noise.js';
import {orchid,wheat,lilac,sky,soft,bg,tag,write,bracket,wordBar,sprout,orbit,petal,glyphs,flood} from '../src/scenes/signals.js';

import {ignition,birth} from '../src/scenes/aperture.js';
import {palmLight} from '../trialInfinity/silk.js';
import {nightField} from '../src/scenes/nightfield.js';
import {illustration,rain} from './rain.js';
const gold='#ffd59e',ice='#a5faff',ink='#080519';
function light(g,x,y,n,m,hue,a){
 T(g,x,y,1,0,a);g.scale(n/100,m/100);spot(g,0,0,100,hue);g.restore()
}
function shower(g,t){
 for(let j=0;j<13;j++){
  let a=(j*.628+t*(.24+.11*R(23+j)))%1,dd=a*PI;
  let x=1495+R(71*j)*900-a*2145,y=R(j*23)*314-291+a*745;
  let al=sin(dd)*(.44+.32*R(j));
  const brush=g.createLinearGradient(x,y,x+422,y-146);brush.addColorStop(0,cream);brush.addColorStop(.34,'#f188ac94');brush.addColorStop(1,'#f787ec00');
  line(g,x,y,x+423,y-146,brush,1.4+j%3*.54,al);
  spot(g,x,y,26,cream,al*.42);star(g,x,y,8.4,cream,al,.25)
 }
}
function keyart(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-18.707),a=E(u/1.6),p=s(u/5.45);
 const z=1.165+.209*(1-E(u/1.35))+.109*p;
 fx(ctx,f,.019,.015);ctx.fx.glow=.152;ctx.fx.vignette=.94;
 T(g,1390-36*p,327+21*p,z);g.translate(-1220,-288);illustration(g,env.art.horizon,t);g.restore();
 const shield=g.createLinearGradient(0,0,1150,104);
 shield.addColorStop(0,'#070b29ba');shield.addColorStop(.47,'#12113780');shield.addColorStop(1,'#1b104000');
 rect(g,0,0,1210,1080,shield,.94);rain(g,t);T(g,0,0,1,0,1-s((u-4.49)/.78));shower(g,u);
 light(g,770-190*p,669+36*p,661,12,gold,.47+.12*f.lowEnv);
 spot(g,767,666,249,gold,.23);dust(g,t,107,cream,.81);
 // Engraved type, with the pink glyph and the broken halo on the same axis.
 T(g,115+31*p,0);
 txt(g,'C Y R E N E',9,138,28,gold,serif,600,'left',a,6);
 line(g,275,138,275+222*a,138,gold,1.46,.82*a);
 star(g,508,138,11*a,cream,.93,u);
 txt(g,'覆  写',556,139,30,cream,serif,600,'left',a,4);
 for(let j=0;j<6;j++){
   const k=E((u-j*.109)/.77),col=j%3,row=floor(j/3);
   const xx=106+col*217,yy=300+222*row;
   if(!k)continue;
   T(g,xx+86*(1-k),yy+128*(1-k),.75+.25*k,-.095*(1-k),k);
   g.shadowBlur=15;g.shadowColor='#0d081fbb';g.shadowOffsetY=5;
   const shine=g.createLinearGradient(-27,-96,14,104);shine.addColorStop(0,'#fffdfa');shine.addColorStop(.54,j===1?'#ffadca':'#fff4dc');shine.addColorStop(1,j===1?'#ff84a3':'#ffcd9c');
   txt(g,'你眼中的世界'[j],0,0,209,shine,serif,900,'center');
   g.restore()
 }
 T(g,0,0,1,0,a);g.shadowColor='#090724';g.shadowBlur=7;
 txt(g,'THE WORLD IN YOUR EYES',10,687,29,cream,serif,700,'left',.97,5);
 g.restore();g.restore();
 T(g,1376,805,1,0,s((u-3.2)/.51));g.shadowColor=ink;g.shadowBlur=9;
 rect(g,-274,-45,548,90,'#0a1028',.76);
 txt(g,'「信号已接通。」',0,0,49,cream,serif,800,'center',1,3);
 g.restore();
 petal(g,t,54,140,.85);g.restore();floorShade(g,.72)
}
function inference(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-7.506),phase=s((u-2.37)/.92);fx(ctx,f,.12,.06*f.beatPulse);bg(g,t);
 let size=1+phase*.19;
 T(g,0,0,1,0,1-.78*phase);
 let pic=glyphs(env.art.ink);g.drawImage(pic,-286,-12,1704,959);
 T(g);crop(g,0,0,1211-531*s(u/2.7),1080);g.drawImage(env.art.ink,-286,-12,1704,959);g.restore();
 let d=g.createLinearGradient(585,0,1230,0);d.addColorStop(0,'#17102500');d.addColorStop(1,'#100b20');rect(g,524,0,1410,1080,d);
 g.restore();
 const N=6;let arr=[];
 const penX=666,penY=694;
 spot(g,penX,penY,117,blue,.53*(1-phase));star(g,penX,penY,22+12*f.beatPulse,cream,1-phase,t*.48);
 for(let i=0;i<74;i++){
   const h=(R(37*i)+u*.6)%1;
   const xx=penX+h*(180+R(89*i)*50)+74*sin(PI*h);
   const yy=penY-h*(R(i*29)*523+40)-87*sin(PI*h);
   txt(g,'01010110'[i%8],xx,yy,15+8*R(i),i%3?blue:cream,mono,600,'center',sin(PI*h)*.81*(1-phase))
 }
 T(g,1257-271*phase,431,size);
 for(let j=0;j<=N;j++){
  let col=[];for(let i=0;i<9;i++){let h=1-abs(j-3)*.13,z=1+.038*sin(u*2+j);
    col.push([(j-3)*150*z,(i-4)*70*h+13*sin(t*2+j+i*.4)])}
  arr.push(col)
 }
 for(let j=0;j<N;j++){
   let e=s((u-j*.31)/.39);
   for(let i=0;i<9;i++){
    let [x,y]=arr[j][i];for(let d=0;d<9;d++)if(R(d+98*j+17*i)>.5){
     let [X,Y]=arr[j+1][d];line(g,x,y,X,Y,pink,1,.14+.15*e);
     if(e){let k=(2.2*u+.8*R(i*5)-.57*j+18)%1;line(g,L(x,X,k*.84),L(y,Y,k*.84),L(x,X,k),L(y,Y,k),j%2?blue:pink,1.6,.74*e)}
    }
   }
 }
 for(let j=0;j<=N;j++)for(let [x,y] of arr[j]){let q=s((u-j*.31)/.39);ring(g,x,y,5+6*q,sky,0);ring(g,x,y,6+5*q,j%2?blue:pink,1.7);ring(g,x,y,6,cream,0,q)}
 txt(g,'book.bind( our_memories )',0,-339,39,cream,mono,700,'center',1,1);
 const calc=Math.round(100*sat(u/2.46));
 wordBar(g,0,353,phase>.32?'BOOK READY':'PAGES   '+String(calc).padStart(3,'0')+'%',dark,phase>.32?blue:pink);
 g.restore();floorShade(g)
}
function sim(env,ctx,t,f){
 const u=max(0,t-11.166),m=s((u-1.75)/1.58),g=ctx.g;fx(ctx,f,.18,.07*f.beatPulse);
 bg(g,t);T(g,960,470,1+m*1.6);
 let r=382+12*sin(2*u);
 ring(g,0,0,r,'#110c20',0);orbit(g,t*2,0,0,r,pink,.9);T(g);g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
 T(g,0,0,1.13-m*.27);g.translate(-960,-550);
 window.land(g,t,.17,-1+2*s(u/3.6));g.restore();
 const count=26;
 for(let i=0;i<count;i++){let b=i/count*TAU+t*.31;ring(g,0,0,abs(r*sin(b)),blue,1.32,.28*(1-m),0,TAU,r);ring(g,0,r*cos(b),r*abs(sin(b)),blue,1.12,.22*(1-m),0,TAU,26)}
 g.restore();g.restore();
 T(g,0,0,1,0,1-E((u-2.12)/.77));tag(g,'PAGE  /  01',107,264,pink);txt(g,'翁法罗斯',94,396,93,cream,serif,900);txt(g,'Amphoreus',98,499,39,orchid,mono,400);
 wordBar(g,1590,495,'open( world )',dark,blue,1,389,40);
 let k=s((u-.46)/1.227);
 cursor(g,1208+k*410,810-k*306-42*sin(k*PI),'YOU');click(g,1618,504,u-1.72,1.21);g.restore();
 ctx.fx.zoomBlur=.29*m;ctx.fx.rays=.12*m;ctx.fx.raysAt=[960,439];floorShade(g)
}
function coast(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-15.02),z=1+.38*(1-E(u/2.45)),reveal=E((u-1.8)/1.66);
 fx(ctx,f,.07,.056*f.beatPulse);
 T(g,960,482,z);g.translate(-960,-482);window.land(g,t,.14+.81*s(u/3.64),-1+u*.47);g.restore();
 ctx.fx.raysAt=[963,450];ctx.fx.rays=.22*s(u/3.67);ctx.fx.glow=.33;
 flood(g,u,146,960,538,.57*(1-s(u/1.74)),cream,1.02);
 T(g,960,462,1,0,1-reveal);
 g.shadowColor=dark;g.shadowBlur=13;txt(g,'A M P H O R E U S',0,0,36,cream,mono,700,'center',.99,7);
 line(g,-409,0,-288,0,cream,1.25);line(g,290,0,410,0,cream,1.25);g.restore();
 T(g,1031,460,1,0,reveal);g.drawImage(env.art.back,-545,-438+259*(1-reveal),1045,1045);g.restore();petal(g,t,65);floorShade(g,.6)
}
function firstChat(env,ctx,t,f){
 let u=max(0,t-24.196),g=ctx.g;fx(ctx,f,.1,.03*f.beatPulse);
 bg(g,t);
 // The sky, the hand and the luminous ribbon share a single camera matrix.
 const p=s(u/5.55),z=.886+.058*p;
 const x=485-1106*z,y=462-556*z-18*p;
 T(g,x,y,z);
 illustration(g,env.art.user_star,t,true);
 g.restore();
 const lower=g.createLinearGradient(0,807,0,1096);
 lower.addColorStop(0,'#08050c00');lower.addColorStop(.63,'#08050c35');lower.addColorStop(1,'#08050c96');
 rect(g,0,807,1920,300,lower);
 T(g,x,y,z,0,s((t-26.51)/.46));
 palmLight(g,u,f,env.art.user_star);
 g.restore();
 let grd=g.createLinearGradient(728,0,1367,0);
 grd.addColorStop(0,'#100b1b00');grd.addColorStop(.21,'#100b1b18');
 grd.addColorStop(.48,'#100b1bbf');grd.addColorStop(.72,'#100b1bf0');grd.addColorStop(1,'#100b1b');
 rect(g,725,0,1200,1080,grd);
 nightField(g,u,x,y,z,f);rain(g,t);
 T(g,1066,0);tag(g,'YOU',0,196,blue);write(g,'你的回应。',-3,289,64,cream,sans,700,u/.86);
 const name=s((u-1.39)/.45);
 T(g,0,0,1,0,name);tag(g,'CYRENE',0,450,pink);write(g,'第一行，',-2,555,76,cream,serif,900,(u-1.46)/.88);
 write(g,'第二行。',-2,667,63,pink,serif,900,(u-2.41)/1.45);
 g.restore();g.restore();
 let k=s((u-3.18)/1.86),px=1416-445*k-196*sin(k*PI),py=372-22*k+29*sin(k*PI)+230*(sin(PI*max(0,(k-.46)/.54))**2);
 cursor(g,px,py,'YOU',blue,1.04,0,1-s((u-4.44)/.72));star(g,px,py,41*s((u-3.88)/1.4),blue,1,t);click(g,px,py,u-5.05);

}
export function start(take){
 take('boot-power',0,ignition,[0,1],'瞳孔里闪过铁墓的红光，光标点亮记忆。','铁墓星核、瞳孔与记忆环','on');
 take('boot-object',3.899,birth,[2,3],'数据碎片聚合成沉睡的昔涟。','星环与悬空人像','on',{type:'fade',dur:.19});
 take('boot-weights',7.506,inference,[4,5],'加载记忆参数','神经网络','on',{type:'scan',dir:3,dur:.2});
 take('boot-sim',11.166,sim,[6,7],'运行翁法罗斯','轨道与海岸','on',{type:'circle',dur:.21});
 take('boot-bay',15.02,coast,null,'世界启动','晨光海湾','on',{type:'zoom',dur:.26});
 take('title',18.707,keyart,null,'你眼中的世界','日环下的回眸与书','on',{type:'fade',dur:.43});
 take('first-chat',24.196,firstChat,null,'她把光标认作了一颗星星','对话','on',{type:'fade',dur:.34})
}
