import {T,R,E,s,L,sat,cos,sin,floor,PI,TAU,abs,max,min,rect,spot,ring,line,txt,mono,star,crop} from '../src/scenes/draw.js';
import {orbit} from '../src/scenes/signals.js';
import {silhouette} from '../trialExecute/profile.js';
import {plane,data,band,blit,pulse,black,rose,blood,ice,gold,scar} from '../trialExecute/errors.js';

const W=1920,H=1080,cx=1421,cy=490;
let face,lilac,ember,screen,photo,head,hard,aurora;
let core,edgeMask;
// Keep the hand-drawn holdout through the disintegration. The outermost hair
// strands in this model share a white backdrop plate. Feather the native face,
// bangs and inner hair onto that original rim before splitting the silhouette.
function actingPlate(t){
 const picture=window.cyLive?.(19,min(69.031,max(t,3981/60)));
 if(!picture)return null;
 if(!core){
  core=plane(face.width,face.height);
  edgeMask=plane(face.width,face.height);
  const a=edgeMask.getContext('2d');
  a.save();
  a.translate(690,458);
  a.scale(471,507);
  const ramp=a.createRadialGradient(0,0,0,0,0,1);
  ramp.addColorStop(0,'#fff');
  ramp.addColorStop(.69,'#fff');
  ramp.addColorStop(.82,'#ffffffe0');
  ramp.addColorStop(.94,'#ffffff2e');
  ramp.addColorStop(1,'#fff0');
  a.fillStyle=ramp;a.fillRect(-1,-1,2,2);
  a.restore();
  // Protect the small occlusions where sharpened locks cross the lashes
  // and chin. These are in the illustrated source's 1440 x 954 coordinates.
  a.globalCompositeOperation='destination-out';
  function protect(x,y,w,h,angle,strength){
   a.save();a.translate(x,y);a.rotate(angle);a.scale(w,h);
   const rim=a.createRadialGradient(0,0,0,0,0,1);
   rim.addColorStop(0,'#fff');rim.addColorStop(.54,'#fff');rim.addColorStop(1,'#fff0');
   a.globalAlpha=strength;a.fillStyle=rim;a.fillRect(-1,-1,2,2);
   a.restore();
  }
  protect(915,405,49,156,.029,.98);
  protect(829,323,97,74,-.37,.85);
  protect(537,406,42,109,-.28,.9);
  protect(457,495,29,111,.48,.81);
  protect(593,728,112,50,.34,.89);
  protect(977,550,40,136,.24,.84);
 }
 const f=core.getContext('2d');
 f.globalCompositeOperation='copy';
 f.drawImage(picture,0,0,core.width,core.height);
 f.globalCompositeOperation='destination-in';f.drawImage(edgeMask,0,0);
 f.drawImage(face,0,0);
 f.globalCompositeOperation='destination-over';f.drawImage(face,0,0);
 f.globalCompositeOperation='source-over';
 return core;
}
function wrapimg(p,c){
 const dst=plane(p.width,p.height),g=dst.getContext('2d');g.drawImage(p,0,0);
 g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,dst.width,dst.height);return dst;
}
function prep(){
 const {young,split}=window.executionFrames;
 face=plane(young.naturalWidth,young.naturalHeight);
 const f=face.getContext('2d');
 // Use the supplied pixels through a live vector mask including the small gaps in the hair.
 f.save();silhouette(f);f.drawImage(young,0,0);f.restore();
 const shade=f.createLinearGradient(0,772,0,952);
 shade.addColorStop(0,'#fff');shade.addColorStop(.46,'#ffffffec');shade.addColorStop(1,'#fff0');
 f.globalCompositeOperation='destination-in';rect(f,0,0,1440,954,shade);
 lilac=wrapimg(face,'#a5f8ff');ember=wrapimg(face,'#ff1d53');
 head=plane();screen=plane();hard=plane();
 photo=split;
 aurora=plane();
 const sky=aurora.getContext('2d');
 spot(sky,cx,442,737,'#c364cf',.49);
 spot(sky,1235,659,485,'#6648fb',.36);
 ring(sky,cx,cy,477,'#1c102b',0,.48);
 for(let i=1;i<480;i++){
   const a=R(i*190)*TAU,r=475*R(i)**.5;
   ring(sky,cx+cos(a)*r,cy+sin(a)*r,1.8*R(i*77)+.3,i%4?'#ee9ced':'#aaedff',0,.18+.48*R(i*8));
 }
}
function live(t,u,d){
 const g=head.getContext('2d'),k=floor(t*60+.0001);
 g.clearRect(0,0,W,H);
 const native=actingPlate(t);
 const clock=native?min(2.59,u):u;
 const ease=s(clock/3.0),z=1.066+.055*ease;
 const jit=R(k*584),pressure=s((u-1.56)/1.11);
 const loose=pulse(u,.49,.064)+pulse(u,1.37,.039)+pulse(u,2.31,.077);
 const drop=.947+.023*sin(u*39)+.031*jit-.086*loose;
 T(g,1457-z*681+3*sin(clock*2.32),491-z*478-9*ease+1.5*cos(clock*4),z);
 if(native){
   // The rigid rim, strands, RGB ghosts and neck pivot follow the same arc.
   const tilt=pose(19,t).ParamAngleZ;
   g.translate(694,800);g.rotate(tilt*PI/180*1.84);g.translate(-694,-800);
 }
 blit(g,lilac,-4-5*loose,1,.52);blit(g,ember,5+5*loose,0,.68);
 blit(g,native||face,0,0,drop);
 g.globalCompositeOperation='source-atop';
 for(let y=0;y<954;y+=4)rect(g,0,y,1440,.82,'#482443',.093);
 const y=(u*262+203)%1184-112;
 rect(g,0,y,1440,2,ice,.14);
 const scan=g.createLinearGradient(0,y-80,0,y);scan.addColorStop(0,'#fff0');scan.addColorStop(1,'#c2efff1f');
 rect(g,0,y-80,1440,80,scan);
 g.restore();
 const o=screen.getContext('2d');o.clearRect(0,0,W,H);blit(o,head);
 // Fine discontinuities stay in the image signal even between the short bursts.
 const n=9+floor(pressure*4+loose*12);
 for(let i=0;i<n;i++){
  const b=floor(t*(13+i%4*4)+.11*i)*43+i,r=j=>R(b*773+j*181);
  const y=17+floor(r(8)*929),x=855+floor(r(2)*986);
  let dx=(r(3)-.5)*(11+pressure*8+loose*37);
  const w=84+floor(r(4)*490),h=1+floor(r(5)*5+loose*5);
  band(o,head,x,y,w,h,dx,0,.88);
 }
 o.globalCompositeOperation='source-atop';
 for(let i=0;i<11;i++){
  const rand=j=>R(floor(t*14)*117+i*64+j*91);
  const a=rand(4),y=36+floor(rand(7)*878);
  // Leave her gaze legible, most broken bytes live at the temples and hair tips.
  const x=i%2?1540+314*rand(3):831+rand(3)*283;
  data(o,i+floor(t*21)*12,x,y,35+159*rand(6),i%3===0?3:10+8*a,(.12+.21*a+.24*loose)*(.82+.4*pressure),false);
 }
 o.globalCompositeOperation='source-over';
}
// The main seam passes through the bridge of the nose. Both halves and all five
// fissures use the same coordinates, so the first gap contains no double exposure.
const seam=[[1348,-90],[1386,71],[1374,132],[1440,247],[1412,316],[1454,383],[1421,432],[1437,500],[1401,574],[1445,647],[1431,708],[1486,822],[1450,894],[1518,1100]];
const forks=[
 [[1412,316],[1330,338],[1277,322],[1209,366],[1144,351],[1101,380],[1029,358],[966,371],[889,330]],
 [[1421,432],[1501,389],[1549,405],[1582,351],[1674,316],[1712,267],[1789,279],[1860,228],[1951,230]],
 [[1401,574],[1339,580],[1301,627],[1231,614],[1143,680],[1063,679],[1022,750],[886,798]],
 [[1445,647],[1540,686],[1576,672],[1659,731],[1711,723],[1798,806],[1928,813]],
 [[1431,708],[1382,773],[1397,822],[1307,914],[1321,994],[1278,1100]]
];
function crack(g,points,k,width,c,glow=0){
 if(k<=0)return;
 const n=sat(k)*(points.length-1);
 T(g);g.lineJoin='miter';g.miterLimit=4;
 if(glow>0){g.shadowColor=c;g.shadowBlur=glow}
 for(let j=0;j<n;j++){
  const [x,y]=points[j],[X,Y]=points[j+1],a=sat(n-j),w=width*(1-.79*j/n);
  g.beginPath();g.moveTo(x,y);g.lineTo(L(x,X,a),L(y,Y,a));
  g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 g.restore();
}
function half(g,i,p,tail,t){
 const edge=i<0?-50:1990;
 T(g,i*(393*p+227*p*p),-54*p,1,0,tail);
 g.translate(1422,477);g.rotate(i*p*.137);g.translate(-1422,-477);
 T(g);g.beginPath();g.moveTo(edge,-90);for(const pt of seam)g.lineTo(...pt);g.lineTo(edge,1100);g.closePath();g.clip();
 blit(g,screen);g.restore();
 T(g,0,0,1,0,s(t/.06));
 crack(g,seam,(t-.018)/.103,32,black);
 crack(g,seam,(t-.018)/.103,14,blood,14);
 crack(g,seam,(t-.03)/.109,4.4,gold,6);
 for(let j=0;j<forks.length;j++){
  const start=j===0?.049:j===1?.061:.078;
  const side=[-1,1,-1,1,-1][j];if(side!==i)continue;
  const q=(t-start)/.113;
  crack(g,forks[j],q,13,black);crack(g,forks[j],q,4.6,blood);
  crack(g,forks[j],q-.12,1.66,'#ffd37e');
 }
 g.restore();g.restore();
}
function splinters(g,t,d){
 const q=sat((d-.112)/.44);
 if(q<=0||q>=1)return;
 for(let i=1;i<=74;i++){
  const j=i*71,side=i%2?1:-1,age=sat((q-R(j)*.2)/.8),a=R(j+61);
  if(!age||age>=1)continue;
  const z=880/(880-390*age*a),x=1420+side*(18+R(j*4)*309),y=R(j+44)*967;
  const w=9+R(j+77)**2*91,h=w*(.22+R(j+9)*1.83);
  const move=(.22*age+.78*age*age)*z;
  const X=x+move*side*(191+R(j+23)*652),Y=y+move*((y-554)*.78-121);
  T(g,X,Y,z,age*(a-.47)*9,(1-s((age-.38)/.61))*s(age*9));
  g.scale(.28+.72*abs(cos(4*age+R(i+7))),1);
  g.beginPath();g.moveTo(-w*.52,-h*.64);g.lineTo(w*.49,-h*.24);g.lineTo(w*.32,h*.13);g.lineTo(-w*.29,h*.68);g.closePath();
  g.clip();rect(g,-w,-h,w*2,h*2,i%5===0?blood:black);
  if(i%4!==0)blit(g,screen,-x,-y,.93);
  rect(g,-w,-h,w*2,h*2,i%6?scar:gold,.23);
  g.lineWidth=1.75;g.strokeStyle=i%3?blood:gold;g.stroke();
  g.restore();
 }
}
 

// The second source is revealed behind the break. Its own painted gold fissure
// takes over from the animated one and remains the anchor of the last two beats.
function broken(g,t,d){
 const a=s((d-.102)/.099);
 if(!a)return;
 const decay=s((d-.15)/.7),hit=pulse(d,.233,.057);
 const k=floor(t*60+.001);
 const z=.875+.058*(1-decay)+.023*hit;
 const x=1436-972*z-64*E((d-.19)/.53)+10*hit*sin(100*t),y=533-620*z;
 const h=hard.getContext('2d');
 h.clearRect(0,0,W,H);
 h.drawImage(photo,x,y,photo.width*z,photo.height*z);
 // Two localized dropouts with disjoint scan strips, leaving the word readable.
 const flash=pulse(d,.465,.040)+pulse(d,.692,.039);
 const attack=pulse(d,.407,.026)+pulse(d,.626,.032);
 h.globalCompositeOperation='source-atop';
 rect(h,0,0,W,H,'#3e0011',.05+.12*hit);
 rect(h,0,0,W,H,'#11000b',flash*.66);
 h.globalCompositeOperation='screen';
 spot(h,1433,555,606,'#ff3208',.17+attack*.39);
 h.globalCompositeOperation='source-over';
 for(let i=0;i<50;i++){
  const j=i*827+floor(t*34)*113;
  const y=floor(R(j+64)*1080);
  rect(h,714,y,1350,1+R(j)*5,i%3===1?blood:black,.079+flash*.19);
 }
 for(let i=0;i<4;i++){
  const j=83*k+i*14,b=R(j+52)*921;
  rect(h,798,b,1160,19+R(j)*34,i%2?black:'#ba000f',flash*.34);
 }
 const m=h.createLinearGradient(622,0,1045,0);
 m.addColorStop(0,'#0000');m.addColorStop(.46,'#0003');m.addColorStop(1,'#000');
 h.globalCompositeOperation='destination-in';rect(h,0,0,W,H,m);h.globalCompositeOperation='source-over';
 blit(g,hard,0,0,a);
 if(attack>.004){
  T(g,0,0,1,0,a*attack*.44);
  g.globalCompositeOperation='screen';blit(g,hard,8,0);g.restore()
 }
 // The warm side of the torn print breaks up into drifting incandescent motes.
 T(g,0,0,1,0,a);g.globalCompositeOperation='screen';
 for(let i=1;i<=82;i++){
  const u=(R(i+45)+max(d,0)*(.31+R(i+43)*.49))%1;
  const x=1036+R(i*89)*913+47*sin(i+u*4),y=961-u*993;
  const r=R(i*53),A=sin(PI*u)*(.28+.56*r);
  if(i%5===0)spot(g,x,y,13+r*17,'#ff6a12',.66*A);
  line(g,x,y,x+3*r,y-11*r, i%5?'#ff9152':'#fff994',.95+r*2,A);
 }
 g.restore();
}
function tears(g,t,d){
 if(d<.028)return;
 const peak=s((d-.024)/.077)*(1-s((d-.18)/.204));
 const echo=pulse(d,.46,.039)+pulse(d,.691,.039);
 const a=peak+.72*echo+.10*s((d-.14)/.20),k=floor(t*44),r=i=>R(719*k+27*i+.27);
 const n=6+floor(32*peak+19*echo);
 const src=d<.222?screen:hard;
 T(g);crop(g,758,0,1162,1058);
 for(let j=0;j<n;j++){
  const y=30+floor(r(j+16)*924),x=924+r(j+416)*710;
  const h=2+floor(r(j+236)**2*27);
  const w=129+floor(r(j+60)*541);
  const dx=(r(j+125)-.5)*335*a;
  rect(g,x+dx,y,w,h,j%4?black:scar,.72*a);
  band(g,src,x,y,w,h,dx,0,.91*a);
  if(j%5===3)rect(g,x+dx+40,y-3,w,2,ice,.83*a);
  if(j%4===1)rect(g,x+dx-80,y+4,w*.56,6,blood,.84*a);
 }
 for(let i=0;i<21+floor(peak*20);i++){
   const y=floor(r(i+201)*913),x=822+r(i+696)*1060;
   const w=27+r(27+i)*278,h=3+floor(r(31+i)*20);
   data(g,i+7*k,x,y,w,h,(.71+.29*r(881+i))*min(1,.22+a));
 }
 g.restore();
}
export function portrait(g,t,u,d){
 if(!face)prep();
 const fade=s((d-.113)/.256),spread=s((d-.12)/.30),tail=1-s((d-.225)/.156);
 T(g,0,0,1,0,1-fade);
 blit(g,aurora);orbit(g,t,1421,490,474,d>.025?blood:rose,.91);
 g.restore();
 broken(g,t,d);
 if(d<.565)live(t,u,d);
 if(d<.023){
   blit(g,screen);
 }else if(tail>.001){
   half(g,-1,spread,tail,d);half(g,1,spread,tail,d);
 }
 splinters(g,t,d);
 tears(g,t,d);
 if(d>.04&&d<.27){
   T(g,0,0,1,0,pulse(d,.142,.06));g.globalCompositeOperation='screen';
   spot(g,1430,450,231,'#ff2133',.82);
   star(g,1421,437,66,'#fff4aa',.93,.16);
   g.restore();
 }
}

// POSE
// 66.441 young portrait, 67.531 cursor moves, 67.711 button rises,
// 68.391 hover, 69.031 click. All channels stop at the same instant.
export function pose(id,t){
 const u=Math.min(2.59,Math.max(0,t-66.441));
 const step=(from,to,v=u)=>{
   const x=Math.max(0,Math.min(1,(v-from)/(to-from)));
   return x*x*(3-2*x);
 };
 const lift=step(.035,.79),settle=step(.80,1.26);
 const notice=step(1.21,1.385),turn=step(1.34,1.984);
 const hover=step(1.96,2.45);
 const track=step(1.16,2.49);
 const tilt=.37-1.21*lift+.46*settle+.82*turn-.55*hover;
 // Her smile narrows the eyes briefly. Full closure opens gaps between
 // the very pale layered highlights of this illustration.
 const lids=offset=>1-.19*(step(.755,.85,u-offset)-step(.857,1.039,u-offset))-.048*notice+.038*hover;
 const air=.20+.61*step(0,.914)-.64*step(1.04,2.15)+.29*step(2.20,2.92);
 const hair=delay=>{
   const v=u-delay;
   return .14*Math.sin(4.87*v+.36)
      +.45*(step(.13,.67,v)-step(.67,1.08,v))
      -.39*(step(1.30,1.74,v)-step(1.74,2.18,v))
      +.21*step(2.22,2.61,v);
 };
 return {
   ParamAngleX:2.1+1.58*lift-1.22*settle-8.09*turn+.61*hover,
   ParamAngleY:-.57+2.24*lift-.81*settle-2.34*turn+.4*hover,
   ParamAngleZ:tilt,ParamBreath:air,
   ParamBodyAngleX:.38+.46*lift-1.33*turn,
   ParamBodyAngleY:1.14*(air-.48),ParamBodyAngleZ:.31*tilt,
   ParamHairFront:hair(.055)*.68,ParamHairBack:hair(.195)*.81,
   ParamEyeBallX:.058-.356*notice-.115*track+.044*hover,
   ParamEyeBallY:.01-.20*notice+.121*Math.sin(Math.PI*track)+.031*track,
   ParamEyeLOpen:lids(0),ParamEyeROpen:lids(.006)
 };
}
