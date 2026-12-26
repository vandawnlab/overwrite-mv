// The same two pointers trade places, 73.970 to 103.581 s.
import {P,TAU,PI,cream,hot,pink,dark,blue,mono,serif,sans,R,sat,s,E,L,T,rect,spot,ring,star,line,path,txt,crop,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor,sqrt} from './draw.js';
import {noise} from './noise.js';
import {wardrobe} from './wardrobe.js';

const plum='#25132f',night='#160f22',apricot='#ffc083',mint='#c2ffc5';
function grad(g,x,y,X,Y,...colors){
 let p=g.createLinearGradient(x,y,X,Y);
 colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));
 return p
}
function plaque(g,x,y,w,h,r,c,d,l=2){
 g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(d){g.lineWidth=l;g.strokeStyle=d;g.stroke()}
}
function heart(g,x,y,k,c=pink){
 T(g,x,y,k);
 path(g,'M0 31 Q-37 7 -33 -10 C-31 -32 -8 -34 0 -19 C14 -37 36 -28 34 -9 Q32 9 0 31',c);
 g.restore();
}
function sky(ctx,t,f,x=960,hue='#643059'){
 fx(ctx,f,.06,0);
 const g=ctx.g;
 rect(g,0,0,1920,1080,night);
 spot(g,x,470,1060,hue,.84);
 dust(g,t,65,pink,.85);
 return g;
}
function boiler(g,x,y,r,u,c=pink){
 T(g,x,y,1,u*.18);
 ring(g,0,0,r,c,2,.45);
 ring(g,0,0,r-12,c,1,.61);
 for(let i=0;i<60;i++){
   g.rotate(TAU/60);
   if(i%15===0) star(g,r,0,18,cream);
   else line(g,r+6,0,r+(i%5===0?30:13),0,c,1.9,.74)
 }
 for(let i=0;i<3;i++)ring(g,0,0,r+31,cream,2,.59,.1+i*TAU/3,1.13+i*TAU/3);
 g.restore()
}
// Cut-away botanical prints. A moving split replaces the original unlit wire mesh with colour.
const aub='M92 -211 C174 -215 218 -143 181 -29 C156 49 84 162 -31 231 C-143 303 -273 233 -258 94 C-250 23 -194 -25 -92 -46 C30 -70 -25 -186 92 -211 Z';
const bell='M89 -241 Q118 -258 112 -314 Q153 -317 157 -295 L136 -239 Q202 -239 222 -158 Q193 -187 166 -178 L207 -77 Q134 -165 119 -155 L84 -86 L72 -167 L-12 -131 Q6 -206 58 -221 Z';
const tom='M3 -191 C143 -253 270 -158 260 -5 C251 148 118 234 11 215 C-110 245 -239 153 -257 10 C-281 -172 -115 -246 3 -191 Z';
function vegetable(g,u,id,v){
 let body=id?tom:aub, scan=E((u-.46)/.65);
 const wire=id?'#ffc0ab':'#fbb4f2';
 const y=-330+660*scan;
 path(g,body,plum,wire,3.4);
 g.save();g.clip(new Path2D(body));
 for(let j=-8;j<=8;j++){
   const yy=j*38;
   ring(g,0,yy,315,wire,1.9,.72,0,PI,55);
   ring(g,yy,0,65,wire,1.9,.66,-PI/2,PI/2,295)
 }
 g.restore();
 g.save();crop(g,-360,-340,720,340+y);
 if(!id){
   path(g,aub,grad(g,-155,-117,73,205,'#ffceed','#c56dec','#7845ac','#3f2056','#542047'),cream,4.5);
   path(g,'M176 -110 C178 -37 109 102 -10 166 Q-137 232 -220 163 Q-132 297 10 186 Q180 53 176 -110','#652963');
   path(g,'M151 -21 Q118 98 -67 218 Q60 168 151 -21','#d35bc4');
   path(g,'M-220 69 Q-205 15 -125 -2 Q6 -28 24 -110 C-2 21 -169 4 -220 69','#fff1fd');
   ring(g,-215,88,8,cream,0);ring(g,-199,68,5,cream,0);
   path(g,bell,grad(g,83,-300,121,-101,'#b4edae','#5eaba2','#195156'),mint,3.8);
   path(g,'M11 -155 Q80 -223 105 -216 L106 -131 L119 -208 Q167 -179 183 -111 Q167 -194 118 -230 Q72 -230 11 -155',mint);
   for(let j=0;j<14;j++){
    T(g,-156+j*11,212-j*2,1,-.36-j*.023);line(g,0,-22,0,-2,'#ebb2fb',2,.5);g.restore()
   }
 }else{
   path(g,tom,grad(g,-142,-163,25,229,'#ffbf79','#ff7151','#ce2452','#811238'),cream,4.6);
   path(g,'M-204 -68 Q-183 -173 -71 -165 Q-155 -148 -204 -68',cream);
   ring(g,-205,-43,9,cream,0);
   path(g,'M-159 123 Q-12 237 148 105 Q199 49 225 -18 Q191 155 36 185 Q-62 204 -159 123','#9e153e');
   T(g,0,-172,1-.35*v,.12*sin(u),1-v);
   path(g,'M-3 -14 Q-32 -28 -18 -96 L6 -103 Q-2 -55 20 -17 L113 -46 L54 -4 L151 49 L28 17 L-7 107 L-29 15 L-145 49 L-51 -3 L-103 -52 Z',grad(g,0,-100,14,65,'#b6edab','#419476','#224142'),mint,3);
   line(g,0,0,-6,76,mint,2);line(g,0,0,-101,32,mint,2);line(g,0,0,108,30,mint,2);
   g.restore();
   if(v>.001){
    T(g,0,0,1,.55*v,v);g.scale(1,.85);
    ring(g,0,0,248,'#ffe8b5',0);
    ring(g,0,0,239,'#f75a50',0);
    ring(g,0,0,205,'#ffba78',0);
    for(let j=0;j<5;j++){
     g.rotate(TAU/5);
     path(g,'M32 -37 C106 -197 169 -133 172 -21 Q181 54 117 83 Q87 71 34 17 Q54 -2 32 -37','#d72547','#f77945',9);
     path(g,'M24 -3 Q77 -64 120 -14 Q73 -30 36 3','#ffeb98');
     for(let j=0;j<6;j++){
      T(g,82+26*(j%3),j<3?-37-12*sin(j*.73):18+10*sin(j*.63),1,.47*j);ring(g,0,0,5,'#fff4ca',0,1,0,TAU,10);g.restore()
     }
    }
    ring(g,0,0,55,'#fff6ae',0);
    g.restore()
   }
 }g.restore();
 if(scan<.995&&scan>.001){
  line(g,-332,y,332,y,blue,3.3);star(g,300,y,20,cream);
 }
}
function produce(which){
 return (env,ctx,t,f)=>{
  const u=t-(which?77.582:73.97),q=s((u-1.08)/.75),v=sat((u-(which?2.3:2.26))/1.16);
  const m=which?-1:1,col=which?'#ffa888':'#dfabff';
  const x=960-m*(356+60*q),y=457+17*sin(u*3.9);
  const g=sky(ctx,t,f,x,which?'#894046':'#623871');
  T(g,x,y);
  for(let j=-6;j<=6;j++){
   line(g,j*120,-560,j*120,680,col,1,.125);
   line(g,-725,j*101,725,j*101,col,1,.125)
  }
  boiler(g,0,0,325+13*q,u,col);
  T(g,0,0,(.55+.53*E(u/.44)+.021*f.beatPulse),-.21+.11*sin(u*2.76)+.31*q);
  vegetable(g,u,which,q);
  g.restore();
  T(g,0,0,1,-.22*m);
  ring(g,0,0,415,col,1.4,.47,.06,3.07,105);
  star(g,415*cos(u*1.9),105*sin(u*1.9),13,cream);
  g.restore();g.restore();
  const ax=960+383*m;
  const word=which?'tomato()':'eggplant()';
  txt(g,'me = new',ax,253,33,col,mono,400,'center',E(u*4));
  T(g,ax,386+48*(1-E((u-.28)*3.3)),.93+.07*E(u),0,E((u-.22)*4.1));
  txt(g,word,0,0,which?137:122,cream,serif,900,'center');g.restore();
  const tx=ax+31*m,ty=726;
  let str='send(you, '+(which?'antioxidants':'nutrients')+');';
  let count=floor(str.length*sat((u-1.48)*1.53));
  txt(g,str.slice(0,count),ax-str.length*8.98,547,30,col,mono,700,'left',1);
  if(u>1.35&&count<str.length)rect(g,ax-str.length*8.98+count*18.05,525,4,40,cream);
  const move=s((u-1.13)/.86);
  const slide=s((u-1.71)/.4);
  let px=L(which?108:1724,tx,slide),py=179+547*move;
  for(let i=0;i<34;i++){
   let age=(u-2.08-i*.019)/.68;
   if(age<=0||age>=1)continue;
   let k=s(age),b=sin(PI*age),dx=L(x,tx,k),dy=L(y,ty,k)+(113+112*R(i))*b;
   let n=b*(.62+R(i)*.48);
   if(i%7===0)heart(g,dx,dy,n*.67,pink);
   else{
    T(g,dx,dy,n,age*PI*2);
    rect(g,-9,-9,18,18,i%2?col:blue);g.restore()
   }
  }
  if(which && t>80.66){
   const lift=smooth5((t-80.66)/.325);
   glint(g,tx,L(ty,675,lift),lift*(1+.35*sin((t-memStart)*8)),t-memStart)
  }
  click(g,tx,ty,u-2.898,.76);cursor(g,px,py,'YOU',blue,1.12,.05*cos(t*4));
  floorShade(g)
 }
}
// A single floating Mem. Both adjacent shots use the same path for the
// pointer and the moving glint, so that even the overlap has only one cursor.
const memStart=81.354, strokeBeat=83.576-memStart, memEnd=85.016-memStart;
const smooth5=v=>{v=sat(v);return v*v*v*(10+v*(6*v-15))};
function memMotion(u){
 const a=smooth5((u+.115)/1.03),h=max(0,u-strokeBeat);
 const release=smooth5((u-2.935)/.671);
 const sway=sin(3.32*u-.49);
 const answer=sin(h*9.8)*exp(-4.3*h);
 const bob=17*sin(4.65*u+.9);
 const lift=smooth5((u-.65)/.57);
 const hand=356.44+18*sin((u-memEnd)*1.9);
 let x=L(546,961+29*sway,a)+67*sin(a*PI)+14*answer;
 let y=L(675,423+bob,a)-131*sin(PI*a)+18*lift-44*answer+10*s((u-2.106)/.112)-25*s(h/.54);
 // A little anticipation before Mem springs back to Cyrene's fingertip.
 x-=32*s((u-2.79)/.22);
 y+=21*s((u-2.79)/.22);
 x=L(x,1462.76,release);y=L(y,hand,release)-99*sin(PI*release);
 const z=619*(.046+.954*E((u+.079)/.852)+.051*sin(a*PI)+.074*lift+.12*answer+.012*sin(4.65*u))*(1-.987*release);
 const angle=.31*(1-a)-.099*sin(3.12*u)+.135*answer+.31*sin(PI*release);
 const drift=s((u-1.26)/.96),catchUp=s((u-.23)/1.13),pet=s(h/.58);
 const tx=x+z*(-.028+.078*pet+.112*sin(angle));
 const ty=y+z*(-.105-.035*pet);
 const out=smooth5((u-2.793)/.858);
 const px=L(L(L(546,656,catchUp),tx,drift),1741,out);
 const py=L(L(L(726,246,catchUp)-41*sin(PI*catchUp),ty,drift)-103*sin(PI*drift),454,out)-110*sin(out*PI);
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
 const ribbon=s((u+.16)/.14)*(1-s((u-1.12)/.24))+s((u-2.98)/.31);
 if(ribbon>.002){
   for(let j=16;j>=1;j--){
     const old=memMotion(u-.015*j),tail=1-j/17;
     star(g,old.x+18*sin(j*.66),old.y+18*cos(j*.74),tail*9,j%3?pink:blue,ribbon*tail*.82,t+j)
   }
 }
 const img=env.art.mem;
 const alpha=s((u-.002)/.23)*(1-s((release-.7)/.29));
 if(alpha>.001){
  T(g,x,y,1,angle,alpha);
  g.imageSmoothingQuality='high';
  const sw=z*img.width/img.height;
  g.drawImage(img,-sw*.5,-z*.5,sw,z);
  // Small starlight catches the two highlights inside the printed eyes.
  for(let j of [-1,1]){
    const tw=.5+.5*cos(6.35*u+j*.74);
    star(g,z*(.027+.058*j),z*(.031-.021*j),2+tw*(3+5*effect),cream,.8*bright,angle+u*.71)
  }
  g.restore();
 }
 glint(g,x,y,(1-s((u-.034)/.33))*(1+.35*sin(u*8))+s((release-.52)/.43),u);
 click(g,m.tx,m.ty,u-strokeBeat,.91,pink);
 if(h>0)for(let i=0;i<14;i++){
  const b=sat((h-.067*i)/(.68+.22*R(119*i))),side=i%2?1:-1;
  if(b<=0||b>=1)continue;
  const p=sin(PI*b),sx=x+side*(100+R(i+59)*92+264*b),sy=y-69+62*R(i+1)-303*b;
  T(g,sx,sy,1,side*.27*cos(b*PI),1-release);
  if(i%3!==1){spot(g,0,0,57,pink,.41*p);heart(g,0,0,p*(.35+.46*R(90*i)),i%2?pink:cream)}
  else star(g,0,0,p*19,blue,.98,u);
  g.restore()
 }
 const cmd='mem.purr(you)',count=floor(cmd.length*sat((u-.37)/.84));
 T(g,960,836+24*(1-w),1,0,w);
 txt(g,cmd.slice(0,count),-156,0,40,h>0?cream:pink,mono,700);
 if(count<cmd.length)rect(g,-156+24*count,-22,3,42,cream);
 for(let k of [-1,1]){
  line(g,k*192,0,k*(236+162*w),0,pink,1.5,.45);
  star(g,k*(244+162*w),0,10+6*answer,cream,.8,u);
 }
 g.restore();
 memPointer(g,u,m);
 floorShade(g)
}

function proof(env,ctx,t,f){
 let g=sky(ctx,t,f,798,'#753764'),u=t-85.016,q=s((u-1.25)/1.11),a=E((u-1.04)/.43);
 let z=1.04+.108*E(u/3.59),x=611-847*z+48*q,y=345-307*z+18*sin(u*1.9);
 let tip=x+1666*z,ty=y+318*z;
 boiler(g,579,416,357,u*.53);
 T(g,603,410,1,-.31);ring(g,0,0,702,pink,1.5,.75,0,TAU,191);g.restore();
 T(g,853,0,1,0,1-s((u-1.1)/.67));
 txt(g,'GOD',521,568,409,pink,serif,900,'center',.36,0,3.1);g.restore();
 g.drawImage(env.art.hand,x,y,1672*z,941*z);
 let px=L(1741,tip,q),py=L(454,ty,q)-51*sin(q*PI);
 if(u<0){const m=memMotion(t-memStart);px=m.px;py=m.py}
 let pulse=E((u-2.32)/.46);
 line(g,tip,ty,px,py,pink,2,.7*s((u+.06)/.31));
 spot(g,tip,ty,195,blue,.52*pulse);
 for(let j=0;j<4;j++)ring(g,tip,ty,45+(pulse*180+27*j),pink,1,pulse*.66);
 star(g,tip,ty,12+24*pulse,cream,1,u);
 click(g,tip,ty,u-2.322,1.55,pink);
 let word='assert(you != null)';
 let shade=g.createLinearGradient(984,719,1320,725);shade.addColorStop(0,'#160f2200');shade.addColorStop(1,'#160f22ef');
 T(g);crop(g,972,584,936,337);rect(g,972,584,936,337,shade,.88);g.restore();
 txt(g,word.slice(0,floor(word.length*sat((u-.16)/.83))),1282,642,42,pink,mono,700);
 line(g,1282,700,1282+516*a,700,pink,2,.75);
 txt(g,'合成成功。',1273,792,72,cream,serif,900,'left',q,2);
 if(u<0){
   const m=memMotion(t-memStart);
   glint(g,m.x,m.y,s((m.release-.52)/.43),t-memStart);
   memPointer(g,t-memStart,m)
 }else{
   glint(g,tip,ty,1-s(u/.84),t-memStart);
   cursor(g,px,py,'YOU',blue,1.08)
 }
 floorShade(g)
}
function lever(g,x,y,z,q,id,t){
 T(g,x,y,z);let col=id?hot:pink,ax=-203+406*q;
 plaque(g,-338,-122,676,256,126,'#0e0715','#7b4560',4);
 plaque(g,-332,-125,664,236,120,grad(g,0,-125,0,125,'#fff2df','#d58ba6','#73465c'));
 plaque(g,-320,-111,640,210,104,grad(g,0,-114,0,114,'#150d24','#43243c','#201b32'),plum,5);
 line(g,-203,-5,203,-5,'#100815',58);line(g,-203,-5,ax,-5,col,8);
 for(let j=0;j<21;j++){
   let a=j/20;line(g,-203+a*406,55,-203+a*406,65+(j%5===0?12:0),a<=q?col:'#79556b',3)
 }
 T(g,ax,-3);
 ring(g,0,8,100,'#150612',0);ring(g,0,0,99,grad(g,-39,-80,35,94,cream,'#eca5b7','#b97393','#fccacd'),0);
 ring(g,0,0,84,grad(g,0,-90,0,90,'#612546','#100818'),0);
 ring(g,0,0,74,col,3,.96);
 for(let j=0;j<52;j++){
   g.rotate(TAU/52);line(g,0,-93,0,-88,plum,1,.67)
 }
 txt(g,id?(q<.5?'S':'M'):(q<.5?'F':'M'),0,-4,89,cream,serif,900,'center');
 g.restore();g.restore()
}
function swap(id){
 return (env,ctx,t,f)=>{
  const u=t-(id?95.632:88.674),first=id?2.465:2.042,second=id?3.375:2.952;
  const q=s((u-second+.39)/.39),amp=id?s((u-1.35)/2.02):0,shock=id?(u<second?0:exp(-(u-second)*6)):0;
  let g=sky(ctx,t,f,580,id?'#712245':'#6a3668');
  if(id)fx(ctx,f,amp*.68,.73*shock);
  const z=1.17+.076*sin(u),x=481-904*z,y=390-373*z;
  boiler(g,472,426,399,u,pink);
  T(g,0,0);crop(g,0,0,970,1080);
  g.drawImage(env.art.veilPrint,x,y,1586*z,992*z);
  if(id){
   for(let j=0;j<13;j++){
    const b=R(131+j),h=8+29*R(j*19);
    T(g,0,0,1,0,amp);crop(g,0,679-b*483,h+930,h*amp);
    g.drawImage(env.art.veilRed,x+16*sin(t*21+j*2),y,1586*z,992*z);g.restore()
   }
  }g.restore();
  let d=g.createLinearGradient(740,0,970,0);d.addColorStop(0,'#1b0e2100');d.addColorStop(1,'#1b0e21');
  rect(g,740,0,1180,1080,d);
  const axis=1376,cy=521;
  let label=id?'role':'gender';
  txt(g,'switch (me.'+label+')',axis,180,35,id?hot:pink,mono,700,'center',E(u/.45),1.7);
  txt(g,id?'S':'F',axis-233,314,134,cream,serif,900,'center',1-q*.72);
  txt(g,'M',axis+233,314,134,cream,serif,900,'center',.28+q*.72);
  line(g,axis-123,316,axis+123,316,id?hot:pink,2,.77);
  star(g,axis-123+246*q,316,15,cream);
  lever(g,axis,cy,1.15+.018*f.beatPulse,q,id,t);
  let px=axis+(-203+406*q)*1.15,py=cy+19;
  let age=s((u-.25)/(first-.25)), grab=s((u-1.38)/1.15);
  let xp=L(1024,px+34,age),yp=L(769,py,age);
  if(id){
   noise(g,t,33,.74,.56*amp,[25,0,890,879]);
   let r=s((u-2.34)/.39);
   xp=L(xp,axis-310,r);yp=L(yp,cy+162,r);
   let dx=L(1742,px+34,grab),dy=L(130,py,grab)+43*sin(PI*grab);
   if(grab>0)cursor(g,dx,dy,'???',hot,1.16,-.03,grab*1.17);
   click(g,px+34,py,u-second,.92,hot);
  }
  cursor(g,xp,yp,'YOU',blue,1.12,-.05-.23*amp,1-amp*.47);
  if(!id){click(g,px+34,py,u-first,.89);click(g,px+34,py,u-second,.8)}
  let a=id?'role.write(me)':'editable = true';
  txt(g,id&&q>.6?'permission lost':a,axis,810,36,id&&q>.6?hot:pink,mono,500,'center',E((u-.47)/.63));
  floorShade(g)
 }
}
function orbit(env,ctx,t,f){
 let g=sky(ctx,t,f,960,'#663169'),u=t-92.044,k=s((u-2.33)/.814);
 let cx=960,cy=556;
 let p=sat(u/3.59);
 let day=grad(g,0,60,0,807,'#ad5c94','#f4a58c','#ffe5a6');
 T(g,cx,cy,1+.027*E(u),0);
 ring(g,0,0,482,day,0);
 ring(g,0,0,482,grad(g,0,-485,0,300,'#19112f','#393370','#c16285'),0,k);
 T(g);g.beginPath();g.arc(0,0,478,0,TAU);g.clip();
 let xx=-159+322*k,yy=-194-81*sin(k*PI);
 ring(g,xx,yy,112,'#fff2b6',0,.95);
 if(k>.001)ring(g,xx+56*k,yy-41*k,105,'#292650',0,k);
 for(let i=0;i<74;i++)star(g,-480+R(i*33)*960,-433+R(64+i*55)*374,2+7*R(i),cream,k*(.44+.56*sin(i+u*3.5)));
 for(let j=0;j<5;j++){
  g.beginPath();g.moveTo(-505,490);
  for(let i=-500;i<=510;i+=8) {
   let q=i/190+u*.16*(j+1)/4;
   g.lineTo(i,-99+j*68+sin(6*q-j*7)*14+71*cos(2*q+j*.7)+12*sin(11*q));
  }
  g.lineTo(505,490);g.closePath();g.fillStyle=['#d9808b','#b76280','#793863','#462245','#200f27'][j];g.fill();
 }
 g.restore();
 ring(g,0,0,468,cream,1,.66);
 ring(g,0,0,494,pink,2,.64);
 for(let i=0;i<120;i++){
  T(g,0,0,1,TAU*i/120);
  line(g,0,-501,0,i%5===0?-525:-511,cream,i%5===0?2.5:1.25,.81);g.restore()
 }
 T(g,0,0,1,-1.61+u*.42+PI*k);
 line(g,0,42,0,-413,cream,4.2);star(g,0,-413,21,pink);g.restore();
 ring(g,0,0,26,plum,0);ring(g,0,0,20,cream,0);
 txt(g,k>.5?'PM':'AM',0,174,139,cream,serif,900,'center');
 g.restore();
 for(let i of [-1,1]){
  const x=960+i*704;
  txt(g,i<0?'AM':'PM',x,446,149,i<0?apricot:pink,serif,900,'center',i<0?1-.64*k:.36+.64*k);
  txt(g,i<0?'06:00':'18:00',x,570,40,cream,mono,400,'center',.86,2)
 }
 let a=s((u-1.14)/1.07),px=L(790,290,a)+1381*s((u-2.37)/.77),py=L(736,489,a)+173*sin(k*PI);
 cursor(g,px,py,'YOU',blue,1.12);click(g,px,py,u-2.266,.76);click(g,px,py,u-3.14,.76);
 if(u>2.52)cursor(g,1567+63*k,339-30*k,'',hot,1.09,.2,s((u-2.52)/.76));
 floorShade(g)
}
function trance(env,ctx,t,f){
 const u=t-99.35,q=s(u/4.231),k=s((u-.62)/1.51),b=s((u-2.06)/.87);
 let g=sky(ctx,t,f,875,'#762344');
 fx(ctx,f,.37+.35*q,.19*f.beatPulse+.29*exp(-13*abs(u-2.31)));
 let cx=960+92*sin(u),cy=461+46*cos(1.1*u);
 T(g,cx,cy,1,-.42+u*.28);
 // Repeated editor windows move toward the viewer. Selection is overwritten inside the tunnel.
 for(let j=0;j<16;j++){
  const age=(j/16+u*.29+1)%1;
  let z=.081*pow2(age*5.03);
  T(g,0,0,z,(age-.5)*(.75+.42*sin(u*2.53)),s(age*3.2)*(1-s((age-.91)/.09)));
  let c=(j%3===0||q>.63&&j%2)?hot:pink;
  g.strokeStyle=c;g.lineWidth=2.43;g.strokeRect(-710,-385,1420,770);
  rect(g,-710,-386,1420,48,c,.32);
  for(let i=0;i<3;i++)ring(g,-681+i*23,-361,6,cream,0,.84);
  txt(g,'cyrene / memory / '+String(j+1).padStart(2,'0'),-562,-359,26,cream,mono,400);
  txt(g,j%2?'me.role = null;':'ptr.access = denied;',-650,326,40,c,mono,800);
  g.restore()
 }
 g.restore();
 const z=2+.55*b;
 T(g,cx,cy,1,0,.62+.36*q);
 g.beginPath();g.arc(0,0,231+47*b,0,TAU);g.clip();
 g.drawImage(env.art.pink,-327*z,-222*z,env.art.pink.width*z,env.art.pink.height*z);
 T(g,0,0,1,0,b*.8);
 g.drawImage(env.art.red,-327*z,-222*z,env.art.red.width*z,env.art.red.height*z);
 g.restore();g.restore();
 ring(g,cx,cy,232+47*b,cream,2.1,.75);ring(g,cx,cy,241+47*b,hot,3,.85);
 const y=cy+5;
 rect(g,0,y-68,1920,133,'#100815',.95);
 let str=(u<1.18?'owner = "YOU"':u<1.86?'owner = "Y?%"':u<2.56?'owner = "???"':'owner = "ROOT"');
 txt(g,str,960,y,77,b>.34?hot:cream,mono,800,'center',1,3);
 const x=L(698,1268,k);
 cursor(g,796-258*k,y+23+161*k,'YOU',blue,1-.3*q,-.15*k,1-.85*q);
 cursor(g,x,y+28,'???',hot,1.28+.12*f.beatPulse,-.07);
 noise(g,t,79,.78,.26+.4*q);
 floorShade(g)
}
const pow2=x=>Math.pow(2,x);
export function objects(take){
 function cut(id,at,fn,index,moment,layout,type,dur=.16,more={}){
  take('virtual-'+id,at,fn,[index,index+1],moment,layout,index>=44?'error':'on',{type,dur,...more})
 }
 cut('aubergine',73.97,produce(0),32,'昔涟将模拟的茄子化成一串养分送往指针。','植物切面和传输轨迹','scan',.18,{dir:2});
 cut('tomato',77.582,produce(1),34,'切开番茄，内部的种子被送往你手中。','番茄剖面反打','push',.19,{dir:1});
 cut('mem',81.354,memFloat,36,'迷迷从光标上的星光跃起，受抚后化为昔涟指尖的星。','透明立绘和呼噜声波','fade',.41);
 cut('proof',85.016,proof,38,'指尖与光标互为存在的证明。','昔涟的指尖','fade',.34);
 cut('gender',88.674,wardrobe,40,'光标在两段记忆间滑动，玫瑰与麦穗交替。','短发旅装和长发礼服同眼位切换','fade',.26);
 cut('day',92.044,orbit,42,'时钟由晨至昏，陌生的光标在夜幕中亮起。','环形日夜时钟','circle',.153,{x:.83,y:.44});
 cut('role',95.632,swap(1),44,'红色指针抢先一步拨下了权限开关。','错版头像与第二枚机械拨片','zoom',.2);
 cut('ownership',99.35,trance,46,'终端里的 YOU 被陌生的 ROOT 覆盖。','递归编辑器与被涂抹的眼睛','glitch',.14)
}
