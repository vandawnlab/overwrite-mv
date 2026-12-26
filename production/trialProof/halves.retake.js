import {objects as previous} from '../trialHarvest/sever.js';
import {P,TAU,PI,cream,hot,pink,dark,blue,mono,serif,sans,R,sat,s,E,L,T,rect,spot,ring,star,line,path,txt,crop,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor,sqrt} from '../src/scenes/draw.js';
import {sky,boiler} from '../trialHarvest/botany.js';
import {particles,vanish} from './particles.js';
import {touch,finish,mesh,restore,encode} from './split.js';

// A single floating Mem. Both adjacent shots use the same path for the
// pointer and the moving glint, so that even the overlap has only one cursor.
const memStart=81.354, strokeBeat=83.576-memStart, memEnd=85.016-memStart;
const smooth5=v=>{v=sat(v);return v*v*v*(10+v*(6*v-15))};
function memMotion(u){
 const a=smooth5((u+.115)/1.03),h=max(0,u-strokeBeat);
 const release=smooth5((u-strokeBeat-.03)/.78);
 const sway=sin(3.32*u-.49);
 const answer=sin(h*9.8)*exp(-4.3*h);
 const bob=17*sin(4.65*u+.9);
 const lift=smooth5((u-.65)/.57);
 let x=L(546,961+29*sway,a)+67*sin(a*PI)+14*answer;
 let y=L(675,423+bob,a)-131*sin(PI*a)+18*lift-44*answer+10*s((u-2.106)/.112)-25*s(h/.54);
 const z=619*(.046+.954*E((u+.079)/.852)+.051*sin(a*PI)+.074*lift+.12*answer+.012*sin(4.65*u));
 const angle=.31*(1-a)-.099*sin(3.12*u)+.135*answer;
 const drift=s((u-1.26)/.96),catchUp=s((u-.23)/1.13),pet=s(h/.58);
 const tx=x+z*(-.028+.078*pet+.112*sin(angle));
 const ty=y+z*(-.105-.035*pet);
 const out=smooth5((u-strokeBeat-.085)/1.309);
 const px=L(L(L(546,656,catchUp),tx,drift),1741,out);
 const py=L(L(L(726,246,catchUp)-41*sin(PI*catchUp),ty,drift)-103*sin(PI*drift),454,out)-225*sin(out*PI);
 return {x,y,z,angle,px,py,tx,ty,a,release,h,answer,pet};
}
function memPointer(g,u,m){
 const hide=s((u-1.44)/.34)*(1-s((u-3.08)/.33));
 const z=L(1.12,1.08,s(u/3.5))-.19*hide;
 const rot=.05*cos((memStart+u)*4)*(1-s(u/.6))-.64*hide;
 cursor(g,m.px,m.py,'',blue,z,rot);
 T(g,m.px,m.py,z,rot,1-hide);
 rect(g,36,52,70.1,37,blue);txt(g,'YOU',49,71,23,dark,mono,800);g.restore()
}
function glint(g,x,y,k,t){
 if(k<.001)return;
 spot(g,x,y,114*k,pink,.63);spot(g,x,y,58*k,cream,.78);
 star(g,x,y,34*k,cream,1,.17*sin(4*t));
 star(g,x,y,17*k,blue,.89,.778);
}
function memFloat(env,ctx,t,f){
 const u=t-memStart,m=memMotion(u),{x,y,z,angle,a,release,h,answer}=m;
 const g=sky(ctx,t,f,x,'#603568');
 const arrive=E((u+.075)/.91),bright=arrive*(1-release);
 const effect=E(h/.24)*(1-s((u-2.94)/.39));
 const w=E((u+.07)/.81)*(1-s((u-2.981)/.43));
 spot(g,x,y-23,605*bright,'#ff82a1',(.43+.091*f.beatPulse+.21*effect)*bright);
 // A fine tilted orbit and two concentric trails enter at the same point
 // as the last seed from the previous verse.
 T(g,x,y+28,(.28+.72*a)*(1-.72*release),-.091+.06*sin(u*2.4),bright);
 for(let j=0;j<3;j++){
   const r=619+j*58,ry=137+j*41;
   ring(g,0,0,r,j===1?blue:pink,j===0?1.8:1.15,.46-j*.08,0,TAU,ry);
   for(let i=0;i<6;i++){
    const th=i*PI/3+j*1.46+u*(.52-j*.11);
    star(g,r*cos(th),ry*sin(th),4+12*R(i+8*j),i%3===0?blue:cream,.76,u*.4)
   }
 }
 g.restore();
 // The stereo signal opens out from her brooch on the sung "purr".
 for(let k of [-1,1]){
   T(g,959,471,1,0,w);
   for(let j=0;j<93;j++){
     const d=j/92,xx=k*(283+j*6.49),v=s((h-.0035*j)/.137),phase=24*d-u*9.7;
     const amp=sin(PI*d)**1.47;
     const center=16*sin(5*d+2*u+k*.34)+3*cos(phase);
     const l=1.5+amp*(7+7*cos(phase)+v*(21+67*(.5+.5*cos(phase))**2)*(.73+f.beatPulse*.41));
     line(g,xx,center-l,xx,center+l,j%7===0?blue:pink,2.5,(.16+v*.69)*(.65+.35*amp));
   }
   g.restore()
 }
 for(let j=0;j<34;j++){
   let id=71+j,p=(u*.32+R(id*44)+2)%1,rr=285+425*R(id)+80*p;
   let xx=x+cos(id*2.4+u*.33)*rr,yy=y+sin(id*2.4+u*.33)*rr*.57-64*p;
   star(g,xx,yy,(4+R(51*id)*8)*sin(p*PI),j%2?pink:cream,.91*bright,u*.537);
 }
 const ribbon=s((u+.16)/.14)*(1-s((u-1.12)/.24));
 if(ribbon>.002){
   for(let j=16;j>=1;j--){
     const old=memMotion(u-.015*j),tail=1-j/17;
     star(g,old.x+18*sin(j*.66),old.y+18*cos(j*.74),tail*9,j%3?pink:blue,ribbon*tail*.82,t+j)
   }
 }
 const img=env.art.mem;
 const alpha=s((u-.002)/.23);
 if(alpha>.001&&h<.49){
  T(g,x,y,1,angle,alpha);
  g.imageSmoothingQuality='high';
  const sw=z*img.width/img.height;
  vanish(g,img,sw,z,h);
  // Small starlight catches the two highlights inside the printed eyes.
  for(let j of [-1,1]){
    const tw=.5+.5*cos(6.35*u+j*.74);
    if(h<=.05)star(g,z*(.027+.058*j),z*(.031-.021*j),2+tw*(3+5*effect),cream,.8*bright,angle+u*.71)
  }
  g.restore();
 }
 glint(g,x,y,(1-s((u-.034)/.33))*(1+.35*sin(u*8)),u);
 const tap=memMotion(strokeBeat);
 click(g,tap.tx,tap.ty,u-strokeBeat,.91,pink);
 const cmd='mem.purr(you)',count=floor(cmd.length*sat((u-.37)/.84));
 T(g,960,836+24*(1-w),1,0,w);
 txt(g,cmd.slice(0,count),-156,0,40,h>0?cream:pink,mono,700);
 if(count<cmd.length)rect(g,-156+24*count,-22,3,42,cream);
 for(let k of [-1,1]){
  line(g,k*192,0,k*(236+162*w),0,pink,1.5,.45);
  star(g,k*(244+162*w),0,10+6*answer,cream,.8,u);
 }
 g.restore();
 shower(g,env,t);
 memPointer(g,u,m);
 floorShade(g)
}

// Both crossfading cameras evaluate one world-space flock and one moving fingertip.
function pose(u) {
 const q=s((u-1.005)/.745),z=1.04+.108*E(u/3.59);
 const x=611-847*z+48*q,y=345-307*z+18*sin(u*1.9);
 return {x,y,z,q,tip:x+1666*z,ty:y+318*z}
}
function shower(g,env,t){
 const h=t-83.576;
 if(h<0||h>2.52)return;
 const {tip,ty}=pose(t-85.016);
 particles(g,env.art.mem,memMotion(strokeBeat),h,tip,ty);
}
function proof(env,ctx,t,f){
 const u=t-85.016,frame=Math.floor((u-1.75)*60+.0001);
 const g=sky(ctx,t,f,798,'#753764'),a=E((u-1.04)/.43);
 const {x,y,z,q,tip,ty}=pose(u);
 if(frame>=0 && frame<19)rect(g,0,0,1920,1080,'#130008',.9*(1-s((frame-8)/10)));
 if(frame>=mesh&&frame<restore)rect(g,0,0,1920,1080,'#060a1c',.67);
 T(g,0,0,1,0,1-s((frame-46)/20));
 boiler(g,579,416,357,u*.53);
 T(g,603,410,1,-.31);ring(g,0,0,702,pink,1.5,.75,0,TAU,191);g.restore();
 T(g,853,0,1,0,1-s((u-1.1)/.67));
 txt(g,'GOD',521,568,409,pink,serif,900,'center',.36,0,3.1);g.restore();
 g.restore();
 touch(g,env.art.hand,frame,x,y,z,tip,ty);
 let px=L(1741,tip,q),py=L(454,ty,q)-51*sin(q*PI);
 if(u<0){const m=memMotion(t-memStart);px=m.px;py=m.py}
 const fade=1-s((frame-68)/22);
 T(g,0,0,1,0,fade);
 let pulse=E((u-1.75)/.355);
 line(g,tip,ty,px,py,pink,2,.7*s((u+.06)/.31));
 spot(g,tip,ty,195,blue,.52*pulse);
 for(let j=0;j<4;j++)ring(g,tip,ty,45+(pulse*180+27*j),pink,1,pulse*.66);
 star(g,tip,ty,12+24*pulse,cream,1,u);
 click(g,tip,ty,u-1.75,1.55,pink);
 let word='assert(you != null)';
 let shade=g.createLinearGradient(984,719,1320,725);shade.addColorStop(0,'#160f2200');shade.addColorStop(1,'#160f22ef');
 T(g);crop(g,972,584,936,337);rect(g,972,584,936,337,shade,.88);g.restore();
 txt(g,word.slice(0,floor(word.length*sat((u-.16)/.83))),1282,642,42,pink,mono,700);
 line(g,1282,700,1282+516*a,700,pink,2,.75);
 txt(g,'填写你的约定。',1232,792,51,cream,serif,900,'left',q,1);
 shower(g,env,t);
 if(u<0)memPointer(g,t-memStart,memMotion(t-memStart));
 else {
   glint(g,tip,ty,s((u+.028)/.50)*(1-s((u-.74)/.66)),t-memStart);
   cursor(g,px,py,'YOU',blue,1.08-.21*exp(-(((u-1.779)/.066)**2)))
 }
 g.restore();
 floorShade(g,frame>=encode?.68:.90);
 finish(ctx,frame,tip,ty)
}

export function objects(take) {
 previous((id,at,fn,lines,moment,layout,...args)=>{
   if(id==='virtual-mem')take(id,at,memFloat,lines,'点击后迷迷化为星星与爱心，飞向下一镜的指尖。','迷迷与声波、星光轨迹',...args);
   else if(id==='virtual-proof')take(id,at,proof,lines,'星光汇聚在昔涟指尖。负片报错后，左侧向下扫出彩绘，右侧向上扫出白模，两侧同时切成线框，瞬间复原。随后再次报错，紫白字符构成的昔涟逐列散落。','昔涟的指尖与光标',...args);
   else take(id,at,fn,lines,moment,layout,...args);
 })
}
