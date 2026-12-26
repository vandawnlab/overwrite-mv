import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {noise,erode,gate} from './noise.js';
import {orchid,wheat,lilac,sky,soft,bg,tag,write,bracket,wordBar,sprout,orbit,petal,glyphs,flood} from './signals.js';

function gallery(env,ctx,t,f){
 const u=max(0,t-59.265),g=ctx.g;
 fx(ctx,f,.04,0);ctx.fx.glow=.22;ctx.fx.rays=.07;ctx.fx.raysAt=[960,540];
 window.passage(g,u*5.52/4.877,env.art.pics);
 // A dusk tint on the rushing frames dampens luminance changes before the lyric pass.
 rect(g,0,0,1920,1080,'#210d30',.284*s(u/.32)*s((4.877-u)/.48));
 floorShade(g,.82)
}
function heart(env,ctx,t,f){
 const u=max(0,t-64.142),g=ctx.g,q=E(u/1.1),z=1+.12*s(u/2.34);
 fx(ctx,f,0,0);ctx.fx.glow=.34;
 T(g,960,496,z);g.translate(-960,-496);window.land(g,t,.95-.39*s(u/2.31),.85-u*.67);g.restore();
 rect(g,0,0,1920,1080,'#430e41',.26);
 orbit(g,t*1.45,960,446,344+146*(1-q),cream,.75);petal(g,t,64);
 let p=.82+.15*s(u/2.5);
 T(g,958,584+(1-q)*243,p,0,.58+.42*q);
 g.drawImage(env.art.back,-761,-551);
 g.restore();
 let ax=958+(705-761)*p,ay=584+(1-q)*243-87*p;
 let x=L(1642,ax,q),y=L(309,ay,q)+207*sin(q*PI);
 for(let j=0;j<63;j++){
  let h=PI*(j*2/63+.3*t),r=(1+f.beatPulse*.07)*15;
  let xx=16*r*sin(h)**3,yy=-r*(13*cos(h)-5*cos(2*h)-2*cos(3*h)-cos(4*h));
  T(g,ax,ay,1,0,s((u-.95)/.4));star(g,xx,yy,4+8*R(j),j%2?cream:pink,.96);g.restore()
 }
 click(g,ax,ay,u-1.03,1.3);cursor(g,x,y,'YOU',blue,.96);
 spot(g,x,y,178,pink,.41);star(g,x,y,16+11*f.beatPulse,cream);floorShade(g)
}
function button(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-66.441),p=s((u-1.09)/1.33),hit=exp(-max(0,u-2.59)*6)*(u>=2.59);
 fx(ctx,f,.07+.27*p,hit*.4);bg(g,t);
 let z=1.62+.19*s(u/3.61);
 T(g);g.translate(1920,0);g.scale(-1,1);
 let x=554-852*z,y=422-309*z;
 T(g);g.beginPath();g.arc(500,512,496,0,TAU);g.clip();
 rect(g,0,0,1083,1080,'#eaa6b1');g.drawImage(env.art.winkPrint,x+39*z,y-14*z,1672*z,941*z);g.restore();orbit(g,t,500,512,489,pink);g.restore();
 T(g,125,0);tag(g,'CYRENE',16,176,pink,u);
 write(g,'再放一遍？',-1,329,88,cream,serif,900,u/.96);
 let k=E((u-1.27)/.55);
 T(g,350,578,1-hit*.07,0,k);
 g.beginPath();g.roundRect(-336,-89,672,178,15);g.fillStyle=hit>.25?hot:pink;g.fill();
 txt(g,'run( me )',0,0,84,dark,mono,800,'center');
 g.restore();
 if(u>2.56){txt(g,'replay  =  true',21,765,35,hot,mono,700,'left',E((u-2.56)/.2));noise(g,t,13,1,.6,[878,175,1008,681])}
 let px=L(757,511,p),py=L(771,589,p)-87*sin(p*PI);
 cursor(g,px,py,'YOU',blue);click(g,511,589,u-2.59,1.8,pink);
 g.restore();floorShade(g)
}
function trapped(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-70.056),q=s(u/3.914),z=1+q*.5;
 bg(g,t,0,0);fx(ctx,f,.18,.065*f.beatPulse);
 let a=sin(u*.94)*.41,cam=u*1.07;
 T(g,960,479,1,-a*.5);
 for(let i=12;i>=-1;i--){
   let A=i-(cam-floor(cam)),b=pow(.756,A),r=b*553;
   T(g,0,0,b,a*A*.38,sat((13-A)*.65));
   ring(g,0,0,551,orchid,3,.6);
   for(let j=0;j<6;j++){
    g.rotate(PI/3);
    let K=(j+i+48+floor(cam))%6;
    let c=K%2?pink:blue;
    line(g,-215,-499,215,-499,c,3,.91);
    txt(g,K%2?'simulate(you)':'simulate(me)',0,-454,38,c,mono,700,'center',.88);
    star(g,282,-487,21,cream,.84)
   }g.restore();
 }
 g.restore();
 spot(g,960,474,404,dark,.99);
 T(g,960,476,1+.05*f.lowEnv,0);
 ring(g,0,0,220,'#191123',0);ring(g,0,0,225,cream,3);
 T(g);g.beginPath();g.arc(0,0,218,0,TAU);g.clip();g.drawImage(env.art.iris,-560,-298,1102,620);g.restore();
 let theta=5*u,b=259+40*sin(u*1.14);
 cursor(g,b*cos(theta),b*sin(theta),'YOU',blue,.86,theta+.2);g.restore();
 flood(g,u*.29,98,960,477,.75,cream,.71);
 const e=s((u-1.6)/.73);
 wordBar(g,960,813,'while (true)',cream,dark,e,454,48);
 if(e>0){rect(g,754,858,412*e,4,pink);if(u>3.07)noise(g,t,32,1,.59*E((u-3.07)/.63),[75,198,1835,601])}
 floorShade(g)
}
export function chorus(take){
 take('sim-gallery',59.265,gallery,[24,26],'昔涟给你看每一个模拟中的世界。','穿过六道记忆门','on',{type:'circle',dur:.21});
 take('sim-heart',64.142,heart,[27,27],'像一颗心那样亮起来。','掌心与星轨','on',{type:'fade',dur:.18});
 take('sim-again',66.441,button,[28,29],'为你再运行一次。','版画立绘和按钮','on',{type:'slices',bands:6,dur:.22});
 take('sim-trap',70.056,trapped,[30,31],'执行循环已无法停止。','六边形递归','on',{type:'zoom',x:.31,y:.55,dur:.22})
}
