// Source clock shared by all six pulls. The fourth stroke reaches zero.
import {geometry as previous} from '../trialVision/iris.js';
import {damage} from './damage.js';
import {leftMask} from './left.js';
import {runnerMask} from './runner.js';
import {rightMask} from './right.js';
import {P,PI,TAU,pink,blue,cream,mono,serif,T,L,s,E,sat,R,cos,sin,exp,abs,min,max,floor,rect,line,ring,star,spot,txt,path,crop,fx,dust,cursor,click,floorShade} from '../src/scenes/draw.js';
const start=.220+112*P,cross=start+4*P,end=start+6*P,release=end+.25*P;
const ice='#aaf9ff',gold='#ffdc9b',milk='#fff4df',rose='#ff9fc5',iris='#a6a6f8',night='#100b1d',rail=804;
const when=(t,a,d)=>s((t-a)/d),after=(t,a,b=9)=>t<a?0:exp(-b*(t-a));
const stops=[1340,1191,1034,863,682,519,369];
const panels=[[1720,2048,1910,'#e2baff'],[1282,1720,1508,'#9cdcff'],[805,1282,1040,'#ffe4b5'],[337,805,579,'#affffc'],[0,337,147,'#ffe09a']];
const pull=k=>.80*E(k)+.20*sat(k);
const zeroIn=53.632,zeroOut=53.897,arrival=54.571;
export function yearAt(t){
 if(t<=start)return 2026;
 if(t<start+P)return L(2026,2000,pull((t-start)/P));
 if(t<start+2*P)return L(2000,1500,pull((t-start-P)/P));
 if(t<start+3*P)return L(1500,700,pull((t-start-2*P)/P));
 if(t<zeroIn)return 700*(1-s((t-start-3*P)/(zeroIn-start-3*P)))**2;
 if(t<=zeroOut)return 0;
 if(t<start+5*P){const k=(t-zeroOut)/(start+5*P-zeroOut);return 8388608*pow7(k)}
 if(t<arrival)return L(8388608,33550336,1-(1-(t-start-5*P)/(arrival-start-5*P))**3.6);
 return 33550336
}
function pow7(k){return k**7*(8-7*k)}
function state(t){
 const u=max(0,min(5.999999999,(t-start)/P)), i=floor(u),p=u-i;
 const q=pull(p),a=arr=>L(arr[i],arr[i+1],q);
 const jerk=t<=start||t>=end?0:p<.16?E(p/.16):1-s((p-.16)/.84);
 const x=a(stops)-22*jerk;
 return {t,u,x,year:yearAt(t)}
}
function grad(g,x,y,X,Y,col){
 const a=g.createLinearGradient(x,y,X,Y);for(const [i,c] of col)a.addColorStop(i,c);return a
}
function spark(g,x,y,r,c,t){
 spot(g,x,y,r*5,c,.39);spot(g,x,y,r*2.25,c,.61);
 star(g,x,y,r,c,.97,-t*.7);star(g,x,y,.71*r,milk,1,0)
}

// In source space the fixed corridor, the five illustrations, and the five
// foreground cut-outs have separate exposures and transforms. No full-frame cuts.
const portals=[
 'M1730 848 V246 Q1760 222 1764 186 H1738 Q1757 69 1860 22 H2011 V149 H2048 V639 Q1950 759 1730 848Z',
 'M1292 933 V246 Q1323 227 1325 186 H1304 Q1320 91 1423 22 H1582 Q1685 82 1704 186 H1678 Q1680 219 1712 246 V856 Q1641 890 1575 919 L1548 933Z',
 'M815 933 V246 Q847 228 848 186 H827 Q840 90 940 22 H1143 Q1255 85 1265 186 H1241 Q1247 222 1274 246 V933Z',
 'M346 933 V246 Q379 220 380 186 H357 Q374 77 473 22 H675 Q770 82 787 186 H763 Q764 221 797 246 V933Z',
 'M0 933 V149 H39 V22 H201 Q298 82 315 186 H294 Q294 218 328 246 V933Z'
].map(d=>new Path2D(d));
const creature=()=>new Path2D(`M951 851 Q946 825 995 806 C1038 746 1150 806 1231 768 Q1235 799 1135 819 Q1164 823 1194 815 Q1172 837 1117 835 Q1090 866 1030 830 Q1054 867 1013 896
 L1020 906 Q1032 906 1036 916 L1075 924 L1084 929 C1101 916 1097 856 1155 848 Q1201 842 1213 866 Q1263 896 1246 914 Q1235 923 1228 921 Q1240 891 1200 905 Q1184 928 1166 966 L1156 964 L1161 971 Q1123 1004 1067 961 L1075 971 L1052 964 L1047 977 L1058 984 L1056 1005 L1041 997 Q1015 997 1008 963 L997 945 L996 933 Q993 955 974 955 L987 919 L987 899 Q948 891 961 871 L960 852 Q958 866 951 851Z`);
const prism=()=>new Path2D('M486 961 L540 869 L644 823 L651 820 L726 935 L677 1045 L581 1060Z');
const shards=['M513 817 L529 791 L560 773 L577 793 L568 833 L531 839Z','M624 751 L650 724 L674 751 L644 771Z','M570 715 L578 706 L588 725 L579 729Z'].map(p=>new Path2D(p));
const anchor=[[1930,1234],[1455,1227],[1080,929],[606,943],[153,1236]];
const bounds=[[1715,475,333,767],[1297,615,425,622],[942,760,321,253],[478,812,255,255],[0,449,526,799]];
const cloud=(g,lit)=>{
 // Continue the flowering trees behind the entrant. No empty view of
 // this window is present in the set. Keep the star and the dome intact.
 T(g);g.clip(portals[0]);
 const palette=lit?['#948dd0','#a59cdb','#c7b9ef','#dfccf7','#fbe1fd','#fff5ed']:['#40385c','#47405d','#534969','#62577b','#706080','#86748f'];
 const [dark,med,light,pale,petals,points]=palette;
 rect(g,1728,417,320,532,grad(g,0,417,0,879,[[0,dark+'00'],[.11,dark],[.60,med],[1,pale]]));
 path(g,'M1729 430 Q1782 493 1881 557 Q1948 597 2050 480 V949 H1729Z',light);
 path(g,'M1729 676 Q1795 603 1875 609 Q1975 620 2050 537 V946 H1729Z',pale);
 for(let i=0;i<340;i++){
   const n=floor(i/85),f=i%85/85,seq=i*17+5;
   const x=1725+335*f+25*(R(seq)-.5),y=426+123*sin(f*2.78)+n*103+62*(R(seq+1)-.5);
   const rad=7+R(seq+6)*24;
   const shade=palette[Math.min(5,2+floor(R(seq+13)*2.29)+n%2)];
   ring(g,x,y,rad,shade,0,.94,0,TAU,rad*.81);
   if(R(seq+11)>.42)continue;
   const size=3+9*R(seq+10);
   T(g,x-4,y-7,1,R(seq+2)*6,.93);
   for(let j=0;j<5;j++){
      g.rotate(TAU/5);ring(g,size*.9,0,size,petals,0,.97,0,TAU,size*.59);
   }
   ring(g,0,0,size*.5,points,0,.96);g.restore()
 }
 g.restore()
}
function stairs(g){
 // The right balustrade is painted on the fixed layer, outside the exposures.
 const edge=new Path2D('M1498 966 Q1889 821 2050 637 V992 H1498Z');
 g.fillStyle='#a4a9e0';g.fill(edge);
 T(g);g.clip(edge);
 for(let i=0;i<8;i++){
   const x=1546+70*i,y=947-27*i-i*i*2.28;
   T(g,x,y,1,-.26);
   path(g,'M0 0 Q36 40 0 101 Q-36 42 0 0Z','#d3bfeb','#f9d8eb',2.6);
   path(g,'M0 14 Q22 39 0 85 Q-21 41 0 14Z',i%2?'#8e9ee1':'#e699cf');
   g.restore()
 }
 g.restore();
 for(const [n,c,w] of [[9,'#edd3ff',9],[1,'#fff5e8',12],[-5,'#e6b8ea',2]]){
   g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(1498,966+n);g.quadraticCurveTo(1889,821+n,2050,637+n);g.stroke()
 }
}
function plate(){
 const c=document.createElement('canvas');c.width=2048;c.height=1280;return c.getContext('2d')
}
let stage;
function build(){
 const photos=window.rewindPhotos,base=photos[0];
 const fixed=plate(),bright=plate(),back=plate(),a=plate();
 const masks=[rightMask(),runnerMask(),creature(),prism(),leftMask()];
 fixed.drawImage(base,0,0);
 cloud(fixed,false);
 // Repeat the unobstructed frieze and floor, independent of the window lighting.
 fixed.drawImage(base,1120,933,416,57,1632,933,416,57);
 fixed.drawImage(base,765,990,458,290,1590,990,458,290);
 stairs(fixed);
 // One registered exposure per window. Each is isolated within the original
 // tracery, so neither columns nor the floor can inherit a shadow or a fade.
 bright.drawImage(base,0,0);
 for(let k=0;k<5;k++){
   T(bright);bright.clip(portals[k]);bright.drawImage(photos[k+1],0,0);
   if(k===0)cloud(bright,true);
   bright.restore()
 }
 // Restore the backlit artwork hidden behind each moving form, using the
 // unobstructed dark exposure and the measured channel gains of the glass.
 back.drawImage(base,0,0);const lit=back.getImageData(0,450,1732,500);
 const pix=lit.data;
 for(let off=0;off<pix.length;off+=4){pix[off]=2.54*pix[off]+3;pix[off+1]=2.61*pix[off+1]+3;pix[off+2]=2.26*pix[off+2]+2}
 back.putImageData(lit,0,450);
 for(let k=1;k<5;k++){
   T(a);a.fillStyle='#fff';a.strokeStyle='#fff';a.lineWidth=12;a.lineJoin='round';
   for(const sh of k===3?[masks[k],...shards]:[masks[k]]){a.fill(sh,'evenodd');a.stroke(sh)}
   a.restore()
 }
 a.globalCompositeOperation='source-in';a.drawImage(back.canvas,0,0);bright.drawImage(a.canvas,0,0);
 stairs(bright);
 const cut=(p,src,box)=>{
   const [x,y,w,h]=box;
   const c=document.createElement('canvas');c.width=w;c.height=h;
   const g=c.getContext('2d');g.translate(-x,-y);g.clip(p,'evenodd');
   g.drawImage(src,0,0);return {img:c,x,y}
 };
 const cast=masks.map((p,k)=>cut(p,photos[k+1],bounds[k]));
 const bits=shards.map(p=>cut(p,photos[4],[509,700,172,144]));
 stage={fixed:fixed.canvas,light:bright.canvas,cast,bits}
}


function glowPanel(g,n,t){
 const [x0,x1,x,color]=panels[n],time=start+n*P-.057,l=t-time,k=s(l/.411);
 if(k<=0)return;
 const w=x1-x0;
 T(g);g.clip(portals[n]);
 T(g,0,0,1,0,k);g.drawImage(stage.light,x0-2,0,w+4,940,x0-2,0,w+4,940);g.restore();
 if(k<1){
   g.globalCompositeOperation='screen';
   const h=-140+1287*k;
   spot(g,x,h,475,color,.36*sin(PI*k));
   rect(g,x0,0,w,934,grad(g,0,h-235,0,h+250,[[0,'#fff9e500'],[.52,color],[1,'#fff9e500']]),.39*sin(PI*k));
   for(let j=0;j<24;j++){
     const f=R(n*49+j),xx=x0+w*f;
     star(g,xx,h+(R(j*99+71)-.5)*409,3+13*R(j+2),milk,sin(k*PI),j+t*2)
   }
 }
 g.restore();
 const glow=sin(k*PI);
 if(glow>.001){
   T(g);crop(g,x0,0,x1-x0,608);g.globalAlpha*=glow*.68;g.strokeStyle=milk;g.lineWidth=3;g.stroke(portals[n]);g.restore();
 }
}
// The first four silhouettes have different trajectories and timings
// from the exposure curve of the portraits behind them.
const hops=[.495,.449,.505,.466],launch=[-.024,-.014,.005,-.025];
function pose(k,t){
 const cue=start+k*P+launch[k],age=t-cue,u=sat(age/hops[k]),ease=E(u);
 const air=4*u*(1-u),enter=1-u,settle=max(0,age-hops[k]);
 const bob=(k===2?11:k===3?7:0)*sin(5.4*settle)*s(settle/.26);
 const x=anchor[k][0]+[238,343,196,-38][k]*(1-ease)+[9,47,33,32][k]*air;
 const y=anchor[k][1]+[153,201,244,312][k]*(1-ease)-[75,145,137,106][k]*air+bob;
 const angle=[.032,.15,.27,-.92][k]*enter+[.006,-.144,-.29,-.31][k]*air+(k===3?.067*sin(4.7*settle):k===2?.046*sin(settle*5):0);
 return {age,x,y,angle,alpha:s((u-.014)/.555),zoom:1-[.017,.166,.46,.39][k]*(1-ease)+[.041,.08,.12,.10][k]*air}
}
function drop(g,n,t){
 const p=pose(n,t),[x,y]=anchor[n];
 if(p.alpha<=0)return;
 const c=panels[n][3],a=p.age-hops[n],air=1-s(abs(a)/.245);
 if(n===0||n===1){
   T(g,x,1226,1,0,p.alpha*.45);
   g.scale(1,.105);spot(g,0,0,n===1?144:212,'#3f0947',.83);g.restore()
 }
 if(air>0){
   T(g,x,y-5,1,0,air*.85);g.scale(1,.233);
   spot(g,0,0,176,milk,.94);ring(g,0,0,65+149*E((a+.14)/.34),milk,3.9,.88);g.restore()
 }
 const draw=(obj,p,a,trace=false)=>{
   T(g,p.x,p.y,p.zoom,p.angle,a);const ox=obj.x-x,oy=obj.y-y;
   if(trace)g.globalCompositeOperation='screen';
   else {g.shadowColor='rgba(32,8,54,.39)';g.shadowOffsetY=5;g.shadowBlur=8}
   g.drawImage(obj.img,ox,oy);g.restore()
 };
 const obj=stage.cast[n];
 for(let j=2;j>=1;j--){
   const v=pose(n,t-.037*j);
   if(a<0&&v.alpha>0)draw(obj,v,(3-j)*.123*v.alpha*sat(-a/.18),true)
 }
 draw(obj,p,p.alpha);
 if(n===3){
   stage.bits.forEach((el,j)=>{
     const f=sat((p.age-.06*j)/.49);
     T(g,606+100*(1-E(f)),945+270*(1-E(f))-92*4*f*(1-f)+(13+2*j)*sin(t*4+j),.48+.52*E(f),-.52*(1-f)+.042*cos(t*4+j),s(f/.55));
     g.drawImage(el.img,el.x-x,el.y-y);g.restore()
   })
 }
 if(abs(a)<.33){
   for(let i=0;i<15;i++){
     const u=sat((a+.08)/.37),f=R(64*n+i);
     star(g,x+(f-.5)*(220+185*E(u)),y-21-(24+127*R(i+6))*E(u),3+10*R(112+i),i%2?milk:c,sin(PI*u),t*2+i)
   }
 }
}

// The source plate is 16:10. Fit the glass to the frame by width. Each
// silhouette is uniformly scaled around its own pivot so the feet fit in 16:9.
const placement=[
  [1920-(2048-1930)*.859,1041,.859],
  [1452,1042,.806],
  [975,661,.908],
  [536,652,.863]
];
function stillFigure(g,t){
 // This form appears after the zero break. Its silhouette, cast shadow and
 // reflection share one opacity ramp. No trajectory or contact animation.
 const opacity=when(t,53.819,.562);
 if(!opacity)return;
 const o=stage.cast[4];
 T(g,0,1042-1236*.848,.848,0,opacity);
 T(g,180,1231);g.scale(1,.083);
 spot(g,0,0,229,'#30102d',.43);g.restore();
 g.shadowColor='rgba(36,11,51,.35)';g.shadowOffsetY=5;g.shadowBlur=9;
 g.drawImage(o.img,o.x,o.y);
 g.restore()
}
function gallery(g,d){
 if(!stage)build();
 const {t,u}=d;
 T(g);crop(g,0,0,1920,1080);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 T(g,0,-11,1920/2048);
 g.drawImage(stage.fixed,0,0);
 for(let n=0;n<5;n++)glowPanel(g,n,t);
 for(const mid of [337,805,1283,1721]){
   const k=1-sat(abs((mid-1870)/435+u)*1.2);
   if(k>0)spot(g,mid,204,110,milk,k*.45)
 }
 g.restore();
 // Keep the masonry continuous under the transport. Only a soft shade
 // behind the controls is needed. The actors are composited in front.
 T(g,861,961);
 g.scale(1,.355);
 const pool=g.createRadialGradient(0,0,0,0,0,827);
 for(const [f,c] of [[0,'#110b21ee'],[.51,'#18102cde'],[.72,'#26163dba'],[.86,'#1f0c2849'],[1,'#180a1e00']])pool.addColorStop(f,c);
 rect(g,-827,-827,1654,1654,pool);g.restore();
 for(let n=0;n<4;n++){
    const [x,y,z]=placement[n],a=anchor[n];
    T(g,x-a[0]*z,y-a[1]*z,z);
    drop(g,n,t);g.restore()
 }
 stillFigure(g,t);
 g.restore()
}

function wheels(g,d){
 const {t,year}=d, bc=when(t,cross+.013,.107),zero=when(t,zeroIn-.079,.091)*(1-when(t,zeroOut-.049,.071));
 const rate=abs(yearAt(t+.003)-yearAt(t-.003))/.006;
 const v=after(t,cross,8),settled=after(t,arrival,8),adHit=after(t,53.49,12),bcHit=after(t,54.595,12);
 const y=873;
 const opacity=when(t,51.33,.31);
 T(g,0,13*(1-opacity),1,0,opacity);
 g.shadowColor='#13091d';g.shadowBlur=10;
 txt(g,'memory.seek(year)',353,841,17,rose,mono,700,'left',.98,1);
 txt(g,'Rewind',350,884,60,cream,serif,900,'left',1,-2);
 g.restore();
 for(let k=0;k<3;k++){
   T(g,583+k*17,880,.52,0,.16+.62*(.5+.5*cos(TAU*(d.u+.20*k))));
   path(g,'M-14 0 L12 -19 L12 19 Z',k===2?iris:rose);g.restore()
 }
 const sign=(x,label,active,beat,c)=>{
   T(g,x,y,1+.055*active*beat);
   spot(g,0,1,113,c,.12*active+.13*beat);
   g.shadowColor='#0f0419';g.shadowBlur=11;
   txt(g,label,0,0,61,c,serif,900,'center',.69+.31*active,0,1.35);
   txt(g,label,0,0,61,c,serif,900,'center',active);
   g.restore()
 };
 const mid=1010,row=75,w=49;
 const collapse=when(t,zeroIn-.173,.176),expand=when(t,zeroOut-.006,.181);
 const count=4-3*collapse+7*expand;
 const dx=w*count*.5+107;
 sign(mid-dx,'A.D.',(1-bc)*(1-zero*.93),adHit,rose);sign(mid+dx,'B.C.',bc*(1-zero*.93),bcHit,gold);
 T(g,mid,y,1+.044*settled+.125*zero);
 const color=zero>.25?milk:bc>.5?gold:rose;
 const val=year;
 for(let k=0;k<8;k++){
   const visible=sat(count-k);
   if(!visible)continue;
   const x=w*((count-1)*.5-k),step=10**k,digit=floor(val/step)%10,lost=val%step;
   const fast=s((rate/step-6)/18),offset=L(sat(lost-(step-1)),lost/step,fast*.68);
   T(g,x,0,1,0,visible);crop(g,-w*.482,-row/2,w*.964,row);
   rect(g,-w*.5,-row/2,w,row,'#0c0814',.92);
   for(let r=-1;r<=2;r++){
     const cy=(r-offset)*row,num=String((digit+r+10)%10);
     if(abs(cy)>row)continue;
     if(fast>.05){
       for(let j=-2;j<=2;j++)if(j)txt(g,num,0,cy+5*j,66,color,mono,800,'center',fast*.15)
     }
     txt(g,num,0,cy,66,milk,mono,800,'center',1-.31*fast)
   }
   rect(g,-w*.5,-row/2,w,row,grad(g,0,-row/2,0,row/2,[[0,'#130d22eb'],[.24,'#08041900'],[.76,'#08041900'],[1,'#130d22ef']]));
   g.restore()
 }
 for(const a of [-1,1]){
   line(g,-w*count*.5,a*39,w*count*.5,a*39,color,1.6,.71);
   star(g,a*(w*count*.5+12),0,8+v*5,color,1,PI/4)
 }
 g.restore()
}
function railhead(g,d){
 const {t,x}=d,c=t<cross?ice:gold;
 const y=rail;
 T(g);g.shadowColor='#180621';g.shadowBlur=7;
 line(g,332,y,1374,y,'#190d28',5.7,.56);
 line(g,332,y,1374,y,cream,2.3,.84);
 line(g,x,y,1374,y,c,3.3,.98);
 for(const end of [332,1374])star(g,end,y,9,cream,.96,PI/4);
 for(let j=0;j<6;j++){
   const count=Math.round((stops[j]-stops[j+1])/17);
   for(let n=1;n<count;n++){
     const sx=L(stops[j],stops[j+1],n/count);
     line(g,sx,y-1,sx,y-(n%4===0?19:10),cream,1.7,.7)
   }
 }
 for(let j=0;j<7;j++){
   const sx=stops[j],last=j===4;
   line(g,sx,y-23,sx,y+8,cream,last?3:1.8,.9);
   star(g,sx,y,last?13:9,sx<x?cream:c,1,0)
 }
 g.restore();
 for(let j=11;j>0;j--){
   const tail=state(t-.013*j),a=1-j/12;
   if(tail.x-x<6)continue;
   ring(g,tail.x,y,18,c,1.4,a*.72);
   star(g,tail.x,y,20*a,c,.36*a)
 }
 const press=when(t,start-.18,.17)*(1-when(t,release,.16));
 ring(g,x,y,24,night,0,.96);ring(g,x,y,25,cream,2.15,.96);
 ring(g,x,y,19,c,1.4,.76);
 spark(g,x,y,18,c,t);
 click(g,stops[0],rail,t-start,.56,ice);click(g,stops[4],rail,t-cross,.57,gold);
 click(g,stops[6],rail,t-end,.55,gold);
 const approach=1-E((t-51.387)/.52),out=E((t-end)/.28),ty=y+5-112*approach-66*out;
 const tx=x-190*approach+51*out;
 const lift=1-approach;
 cursor(g,tx,ty-8*lift,'',blue,.72-.07*press,-.28-1.36*lift,.98*(1-out));
}
function rewind(env,ctx,t,f){
 const g=ctx.g,d=state(t);fx(ctx,f);
 ctx.fx.scan=.29;
 ctx.fx.zoom=1;ctx.fx.glow=.16;ctx.fx.vignette=.40;
 gallery(g,d);wheels(g,d);railhead(g,d);damage(g,t)
}
export function geometry(take){
 window.dizzyExit=(g,f)=>rewind(null,{g,fx:{}},51.47,f);
 previous((id,at,fn,lines,moment,layout,...rest)=>id==='math-rewind'?
   take(id,at,rewind,lines,'拱窗中的画像依次亮起，前四个剪影跃入，持矛的身影在原处渐显。时间从 A.D. 2026 穿过 0，定在 B.C. 33550336，两次红黑闪动。','全屏回廊、分层剪影、星形滑块与滚动年份',...rest):
   take(id,at,fn,lines,moment,layout,...rest));
}
