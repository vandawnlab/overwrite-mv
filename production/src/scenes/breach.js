import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {noise,erode,gate} from './noise.js';
import {orchid,wheat,lilac,sky,soft,bg,tag,write,bracket,wordBar,sprout,orbit,petal,glyphs,flood} from './signals.js';

import {jaws,tendrils,spiral} from './pressure.js';
import {abyss,ridge} from './abyss.js';
import {lens} from './iron.js';
function inference(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-133.98),p=s((u-1.03)/1.5),snap=exp(-abs(u-1.98)*8);
 fx(ctx,f,.75,snap*.9);rect(g,0,0,1920,1080,'#0f0711');
 spot(g,647,392,1092,'#581527',.81);
 let z=1.21+.19*p,cx=585-36*p,cy=403;
 g.drawImage(glyphs(env.art.bloom,'red'),cx-618*z,cy-370*z,1254*z,1254*z);
 T(g);let r=490-p*257;
 g.beginPath();g.arc(cx,cy,r,0,TAU);g.clip();erode(g,env.art.bloom,env.art.bloomRed,t,.408+.44*p,618,370,cx-618*z,cy-370*z,z,.95);g.restore();
 orbit(g,t*4,cx,cy,r,hot,.81);tendrils(g,t,cx,cy,p*.81,90);
 let d=g.createLinearGradient(703,0,1102,0);d.addColorStop(0,'#0b061000');d.addColorStop(1,'#0b0610');
 rect(g,703,0,1218,1080,d);
 T(g,1049,0);tag(g,'CYRENE  /  NEXT WORD',0,148,p>.5?hot:pink);
 write(g,'我会',-6,296,86,cream,serif,900,u*2);
 let end=p>.51;
 txt(g,end?'毁灭':'铭记',183,296,95,end?hot:blue,serif,900,'left',E((u-.37)*3));
 txt(g,'翁法罗斯。',386,296,83,cream,serif,900,'left',E((u-.58)*3));
 if(p>.05&&p<.51)line(g,177,296,178+p*404,296,hot,9);
 let rows=[['铭记',.992-.991*p,blue],['毁灭',.008+.991*p,hot]];
 rows.forEach(([name,v,c],i)=>{
   let y=477+i*116;
   txt(g,name,0,y,36,c,sans,700);rect(g,113,y-18,415,36,'#341427');
   rect(g,113,y-18,415*v,36,c,.91);
   for(let j=1;j<32;j++)rect(g,113+j*13,y-18,2.5,36,'#090716',.56);
   txt(g,(100*v).toFixed(1)+'%',734,y,47,c,mono,800,'right')
 });
 line(g,0,710,744,710,hot,1.5,.68);
 write(g,'overwrite( my_words )',0,768,36,hot,mono,700,(u-1.24)*1.2);
 g.restore();noise(g,t,44,1,.28+snap*.42);
 cursor(g,1327+245*p,723-91*p,'ROOT',hot,.92);floorShade(g)
}
function takeover(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-137.144),k=s(u/3.54),p=E((u-.34)/2.38);
 fx(ctx,f,.81,.19*f.beatPulse);
 window.land(g,t,.34-.29*k,.85-k*1.67);rect(g,0,0,1920,1080,'#160619',.16+.4*p);
 const m=1.1-.14*k;
 let x=960,y=413,r=46+189*p;
 gate(g,t,k,()=>{abyss(g,u,m);ridge(g,u,m);rect(g,0,0,1920,1080,'#150113',.25)});
 T(g,x,y,1,0,s(u/.68));ring(g,0,0,r,'#07020b',0);ring(g,0,0,r+9,hot,5,.8);
 for(let j=0;j<16;j++){
   T(g,0,0,1,(j%2?-1:1)*u*.78+j*.94);ring(g,0,0,r+16+j*12,j%4?hot:cream,j%2?1:2,.62,0,1.37+j*.033);
   g.restore()
 }g.restore();
 spiral(g,t,x,y,.81*p);tendrils(g,t,x,y,.88*p,132);
 lens(g,x,y,17+68*p,t,f.beatPulse,s((u-.64)*1.4));
 let j=E((u-.78)*2);
 T(g,0,0,1,0,j);wordBar(g,960,800,'world.owner = IRONTOMB',paper,dark,1,817,51);
 g.restore();
 noise(g,t,42,1.38,.33+.39*k);
 ctx.fx.zoomBlur=k*.006+f.beatPulse*.014;
 ctx.fx.raysAt=[960,405];ctx.fx.rays=.095;ctx.fx.glow=.34;floorShade(g)
}
function safe(env,ctx,t,f){
 let g=ctx.g,u=max(0,t-140.562),z=1+.3*s(u/3.656),a=s((u-1.22)/1.05);
 fx(ctx,f,.84-.78*a,.34*f.beatPulse*(1-a));bg(g,t,0,1);
 spiral(g,t,960,434,.85);jaws(g,960,452,t,.93-.7*a,41,5,.94);
 let w=415+968*a,h=110+596*a;
 T(g,960,465);
 rect(g,-w/2-13,-h/2-14,w+26,h+28,'#150c1e');bracket(g,-w/2-11,-h/2-10,w+22,h+20,a>.5?blue:hot,.96,54);
 T(g);crop(g,-w/2,-h/2,w,h);
 let gpic=env.art.eye,Z=2.37-.19*a;
 g.drawImage(gpic,-334*Z,-226*Z,gpic.width*Z,gpic.height*Z);
 noise(g,t,57,.8,.82*(1-a),[-w/2,-h/2,w,h]);
 g.restore();g.restore();
 let q=s((u-.21)/1.14);
 if(u<2.6){
  T(g,0,0,1,0,1-s((u-1.26)/.58));
  tag(g,'unread  /  01',806,283,blue);
  write(g,'收件箱有新消息',785,644,50,cream,sans,700,u/.59);
  g.restore()
 }
 let X=L(1569,994,q),Y=L(747,496,q)-91*sin(q*PI);click(g,X,Y,u-1.32,1.54,blue);
 cursor(g,X+182*a,Y+228*a,'YOU',blue,1.03);
 let m=s((u-2.31)/.4);
 wordBar(g,960,778,'CYRENE  /  加密消息。',blue,dark,m,749,35);
 noise(g,t,47,.98,.39*(1-a));floorShade(g)
}
export function breach(take){
 take('breach-infer',133.98,inference,null,'下一个词的概率被改写。','铭记变为毁灭','error',{type:'glitch',dur:.19});
 take('breach-city',137.144,takeover,null,'红日吞没翁法罗斯。','世界覆写','error',{type:'zoom',dur:.19});
 take('breach-safe',140.562,safe,null,'从程序中找回最后一条消息。','下沉、眼神、光标','error',{type:'slices',dur:.18,bands:9})
}
