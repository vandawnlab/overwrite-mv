import {eclipse} from './abyss.js';
import {T,rect,line,star,ring,txt,spot,fx,floorShade,serif,mono,cream,hot,R,E,s,sat,L,TAU} from '../src/scenes/draw.js';
import {noise} from '../src/scenes/noise.js';
import {flow} from '../trialDirect/flow.js';
import {body} from '../trialDirect/plate.js';
const {abs,max,min,floor,pow,sqrt,cos,sin,PI,exp}=Math;
const hit=(t,at,decay=10)=>t<at?0:exp(-(t-at)*decay);
function nave(g,t,k,pressure,echo,beat){
 // Orbiting shards of a collapsed rose window, behind the machine.
 T(g,1142,480,1,t*.056,k);
 const col='#dc1524';
 spot(g,0,0,833,'#630412',.42+.16*beat);
 spot(g,0,-170,541,'#cc160f',.29+.21*beat);
 for(const radius of [354,370,492,664,676,690,812,1104]){
  ring(g,0,0,radius,col,radius===676?2:1.1,.53)
 }
 const angle=t*.12+.17*pressure+.06*echo;
 for(let i=0;i<72;i++){
   const a=angle+i*TAU/72;
   const l=i%6?9:70;
   line(g,cos(a)*660,sin(a)*660,cos(a)*(660+l),sin(a)*(660+l),'#ff4523',1,.7);
   if(i%3)continue;
   T(g,0,0,1,a);
   g.beginPath();g.moveTo(0,-526);g.lineTo(-17,-682);g.lineTo(0,-992);g.lineTo(2,-745);g.closePath();
   g.fillStyle='#38010d';g.fill();line(g,0,-526,-17,-682,col,1.25,.6);line(g,-17,-682,0,-992,col,.8,.45);
   g.restore()
 }
 for(let j=0;j<23;j++){
  T(g,0,0,1,j*TAU/23+t*.067);
  let r=463+R(j*29)*380,off=57+R(j+86)*335;
  line(g,0,-r,0,-r-off,'#ef0d15',.65,.4);
  line(g,0,-r-off,13,-r-off-27,'#ef0d15',.87,.54);
  star(g,0,-r,5+R(j)*13,'#d32218',.67);g.restore()
 }
 g.restore()
}
function debris(g,t,near,pressure,beat,alpha){
 T(g,0,0,1,0,alpha);
 const drift=(t-164.98)+.56*E((t-166.35)/.45)+.49*pressure;
 const n=near?49:450;
 for(let i=1;i<=n;i++){
   const j=near?641+i:i;
   const size=R(591*j);
   const phase=R(j)*TAU;
   const h=R(j*9)+drift*(.035+.11*size)*(near?1.45:.74);
   const y=1270-1550*(h-floor(h));
   const x=960+(i%2?1:-1)*((near?418:85)+R(j*134)*(near?740:979)+70*sin(phase+t*.76))*(1-.72*pressure);
   let r=near?2+size**5*39:.62+size*2;
   let ax=pressure*(960-x),ay=pressure*(405-y);
   const qx=x+ax*.98,qy=y+ay*.98;
   if(!near) {
    line(g,qx,qy,qx-ax*.095+1,qy-ay*.095+size*6+2,i%9?'#fa1125':'#ffc897',r*.77,.25+.59*R(j*326));continue
   }
   T(g,qx,qy,r,phase+drift*(.73+R(i)));
   g.beginPath();g.moveTo(-.78,-.53);g.lineTo(1.21,-.15);g.lineTo(.4,.76);g.lineTo(-1,.54);g.closePath();
   g.fillStyle=i%6?'#080008':'#93020c';g.fill();line(g,-.78,-.53,1.21,-.15,'#ff2d17',.094,.7+beat*.3);
   line(g,1.21,-.15,.4,.76,'#cd0613',.078,.87);g.restore()
 }
 g.restore()
}
// Keep the mechanical iris aligned with Cyrene's eye as the frame tears.
function pull(t){return .77*s((t-164.62)/.75)+.23*s((t-164.92)/1.22)}
function pulse(t){
 let b=0;
 for(let i=0;i<15;i++) b=max(b,hit(t,166.349+i*60/130,10.6));
 return b
}
export function world(g,t,f){
 const u=t-164.966,fly=1-pull(t),anticipation=1-s((t-165.73)/.39);
 const b=pulse(t)+anticipation*(.56*hit(t,164.975,9)+.43*hit(t,165.417,10));
 const intro=(.46+.23*s((t-164.75)/.28))*anticipation+s((t-166.305)/.08);
 const suction=s((t-168.68)/.9),reply=E((t-172.685)/1.37);
 const tunnel=suction*(1-reply),dark=s((t-169.76)/.6)*(1-reply);
 rect(g,0,0,1920,1080,'#060108');
 const dim=1-.64*dark-.33*reply;
 const echo=hit(t,166.349,7.4);
 const advance=.118*s((t-166.35)/2.35)+.042*E((t-166.82)/.32)+.051*E((t-167.75)/.41);
 const seize=s((t-164.28)/.48)*(1-s((t-165.15)/.66));
 const close=s((t-166.71)/1.82)*(1-s((t-169.39)/.38));
 const leap=hit(t,168.69,9);
 const z=1.032+advance*(1-reply)+2.97*fly+3.63*seize+.245*echo+.023*b+1.36*tunnel+.37*close+.32*leap+.64*s((t-169.802)/1.16)*(1-reply);
 const eyeY=L(L(174+13*advance+39*echo+231*fly,409,seize)+25*close,405,tunnel);
 // Large source axes remain registered as we move through the eye.
 T(g,960,eyeY,z);g.translate(-1151,-206);
 nave(g,t,1-.23*reply,tunnel,echo,b);
 g.restore();
 debris(g,t,false,tunnel,b,dim*(1-tunnel));
 T(g,960,eyeY,z);g.translate(-1151,-206);
 const opt={strength:(.79+intro*.98)*dim,collapse:tunnel,beat:b};
 flow(g,u,'back',opt);
 body(g,t,intro,b,tunnel,reply);
 flow(g,u,'front',opt);
 g.restore();
 debris(g,t,true,tunnel,b,dim*(1-tunnel));
 eclipse(g,t,eyeY,b);
 // Shutter-like obstructions close from the sides; leave the orbit readable.
 const shade=g.createRadialGradient(960,433,220,960,458,1096);
 shade.addColorStop(0,'#06000900');shade.addColorStop(.71,'#08000b29');shade.addColorStop(1,'#040008e3');
 rect(g,0,0,1920,1080,shade);
 const blackout=s((t-169.437)/.145)*tunnel;
 if(blackout>0){
  const closing=g.createRadialGradient(960,405,140,960,405,830);
  closing.addColorStop(0,'#03000500');closing.addColorStop(.8,'#07000ad0');closing.addColorStop(1,'#020002f5');
  rect(g,0,0,1920,1080,closing,blackout)
 }
 if(reply>.01)rect(g,0,0,1920,1080,'#10010b',reply*.16);
 let black=g.createLinearGradient(0,836,0,1018);black.addColorStop(0,'#08010800');black.addColorStop(1,'#080108');rect(g,0,836,1920,250,black);
}
function title(g,t,b){
 const leave=s((t-168.101)/.39);
 if(t<166.306||leave>=1)return;
 for(let j=0;j<2;j++){
   const u=t-166.307-.183*j,k=E(u/.41),side=j?1:-1;
   if(k<=0)continue;
   T(g,960+side*(1+leave*.57)*(721+94*(1-k)+55*s(u/2)),458,1+(1-k)*.33+.047*s(u/1.83),0,k*(1-leave));
   spot(g,0,0,351,'#0b0109',.87);
   const word=j?'墓':'铁';
   // Lacquer edge, hot chipped enamel and a condensed, restrained caption.
   let ink=g.createLinearGradient(0,-161,0,168);
   ink.addColorStop(0,'#fff4dc');ink.addColorStop(.55,'#ffddbf');ink.addColorStop(.88,'#ff845e');ink.addColorStop(1,'#b60016');
   g.scale(.81,1.02);g.lineJoin='round';
   txt(g,word,side*(4+6*b),4,276,'#9e000e',serif,900,'center',1,0,4);
   txt(g,word,0,0,276,'#280008',serif,900,'center',1,0,6);
   txt(g,word,0,0,276,ink,serif,900,'center',1);
   if(k<.99||leave>0){
     for(let i=1;i<=11;i++){
       let y=R(i*37+floor(t*30))*300-155;
       T(g);g.beginPath();g.rect(-230,y,460,3+R(i)*15);g.clip();
       txt(g,word,side*(R(i*18)-.47)*188*(1-k+leave),0,276,hot,serif,900,'center',.81);
       g.restore()
     }
   }
   line(g,-95,-189,95,-189,'#e8191d',1.6,.87);star(g,0,-189,11,'#ffbd87');
   txt(g,j?'TOMB':'IRON',6,192,24,'#ffcab5',mono,600,'center',.94,10);
   for(const d of [-1,1])line(g,d*70,192,d*128,192,'#ff3425',1.7,.88);
   g.restore()
 }
}
export function arrival(env,ctx,t,f){
 const g=ctx.g,b=pulse(t),boom=hit(t,166.349,9.7),breach=hit(t,164.975,10),sink=hit(t,168.684,11),thrust=hit(t,169.135,10);
 const energy=boom+breach*.73+sink*.56+thrust*.55;
 fx(ctx,f,.58,energy*.63+.12*b);world(g,t,f);
 title(g,t,b);
 if(energy>.025)noise(g,t,68,1.17,.78*energy);
 const y=t<166.35?L(405,174,pull(t)):L(176,405,s((t-168.68)/.9));
 ctx.fx.raysAt=ctx.fx.zoomAt=[960,y];
 ctx.fx.glow=.245+.06*b;ctx.fx.rays=.082+.11*energy;ctx.fx.streak=.24+.3*energy;
 ctx.fx.zoomBlur=energy*.132+.077*hit(t,165.417,17)+.034*b;
 ctx.fx.shake=[15*energy*sin(t*174),-26*energy*cos(t*124)];
 ctx.fx.glitch+=.11*boom;
 floorShade(g)
}
