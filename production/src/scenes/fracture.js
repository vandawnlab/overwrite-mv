// The signal is a promise. Six syllables tear out the six wires, leaving one protected image.
import {P,TAU,PI,sin,cos,abs,floor,exp,max,min,R,E,s,sat,L,T,txt,rect,star,cursor,ring,spot,path,line,click,crop,dust,fx,floorShade,mono,serif,sans,blue,pink,cream,hot,dark} from './draw.js';
import {erode,noise} from './noise.js';
const plum='#231532',wine='#53112b',night='#0b0816',coral='#ff4561';
const cut=[111.835,112.724,113.647,114.580,115.513,116.417],erase=[119.419,119.945,120.157,120.406,120.792];
function pulse(t,h,d=7){return t<h?0:exp(-d*(t-h))}
function peaks(t,hs,d=7){return max(...hs.map(h=>pulse(t,h,d)))}
function glow(g,x,y,c,width,a){
 T(g,x,y,1,0,a);g.scale(1,.057);spot(g,0,0,width,c);g.restore();
}
function spire(g,t,x,y,z,k=1){
 T(g,x,y,z,.09*t,k);
 for(let j=0;j<2;j++){
   g.rotate(.14+t*(j%2?-.3:.06));ring(g,0,0,306+11*j,j?pink:cream,1.2,.61);
   for(let n=0;n<12;n++){g.rotate(PI/6);let c=j?blue:pink;star(g,310,0,9,c,.92);ring(g,0,0,327+j*12,c,n%3===0?4:1,.74,.04,.23)}
 }
 g.restore()
}
function gradient(g,l,r,x1,x2){const c=g.createLinearGradient(x1,0,x2,0);c.addColorStop(0,l);c.addColorStop(1,r);return c}
function wave(g,t,x0,x1,y0,y1,a,c,k,offset=0,taper=true,alpha=1){
  if(x1<=x0)return;
  let w=x1-x0,n=max(32,floor(w/7));
  T(g,0,0,1,0,alpha);g.strokeStyle=c;g.lineWidth=k;g.beginPath();
  for(let i=0;i<=n;i++){
    let d=i/n,theta=TAU*(d*2.4-t*.88)+offset;
    let h=(taper?sin(d*PI):1)*a*(sin(theta)+.24*cos(theta*2+.4));
    let y=L(y0,y1,d)+h,x=x0+w*d;i?g.lineTo(x,y):g.moveTo(x,y)
  }
  g.stroke();g.restore()
}
function reply(env,ctx,t,f){
 const g=ctx.g,u=t-103.581,q=s((u-.5)/2.35),b=peaks(t,[103.581,104.283,104.99,105.481,106.026],6);
 fx(ctx,f,.09,.14*b);rect(g,0,0,1920,1080,night);
 spot(g,280,490,861,'#ad3c87',.46);spot(g,1620,490,902,'#196685',.64);dust(g,t,159);
 const left=270+537*q,right=1920-left,fy=476;
 for(let i=0;i<2;i++){
  const x=i?right:left,c=i?blue:pink;
  for(let j=0;j<4;j++){
   const phase=(u*.66+1.05+j*.25)%1;
   ring(g,x,fy,135+phase*477,c,1.5,(1-phase)*.34);
  }
 }
 // Two stems answer, then become two linked light paths.
 const z=s((t-105.05)/1.38);
 for(let j=0;j<2;j++){
  const col=j?blue:pink,center=j?right:left;
  for(let i=6;i>=0;i--){
    T(g,center,fy,1,0,(i===0?.97:.41-i*.035)*(1-z));
    if(j)g.scale(-1,1);
    wave(g,u,-570,1850,0,0,145*(.69+.35*f.lowEnv+f.high*.41)*(1-.095*i),col,i===0?4.8:1.6,i*.11+(j?PI:0),false);
    g.restore()
  }
 }
 if(z>0){
  T(g,960,fy,1+.08*f.lowEnv,.24*(1-z),z);
  for(let j=8;j>=0;j--){
    let pen=gradient(g,pink,blue,-460,460);
    g.strokeStyle=pen;g.globalAlpha=z*(j===0?.97:.42-.04*j);g.lineWidth=j?1.6:5.4;
    g.beginPath();
    for(let i=0;i<=160;i++){let a=i*TAU/160,x=(558+j*5)*sin(a),y=(210+j*11)*sin(2*a)+cos(a)*48*sin(u*5+j*.122);i?g.lineTo(x,y):g.moveTo(x,y)}
    g.stroke()
  }
  g.globalAlpha=z;
  for(let j=0;j<28;j++){
    let a=j*TAU/28+u*.98;star(g,558*sin(a),210*sin(2*a)+cos(a)*48*sin(u*5),4+(j%7===0?16:0),cream)
  }
  g.restore()
 }
 let rr=178-75*q+12*b;
 T(g,left,fy,1,0,1-.74*z);
 ring(g,0,0,rr,'#230e26',0);g.save();g.beginPath();g.arc(0,0,rr,0,TAU);g.clip();let k=rr/194;g.drawImage(env.art.bloom,-576*k,-378*k,1160*k,1160*k);g.restore();
 ring(g,0,0,rr,pink,2,.95);spire(g,u,0,0,rr/298,.85);g.restore();
 T(g,right,fy,1,0,1-.74*z);
 ring(g,0,0,rr,'#0f2030',0);spire(g,-u,0,0,rr/298,.85);
 cursor(g,-53,-66,'',blue,2.43,-.2);g.restore();
 T(g,0,-4,1,0,1-s((u-1.72)/.48));txt(g,'CYRENE',left,fy+rr+72,29,pink,mono,700,'center',1,7);txt(g,'YOU',right,fy+rr+72,29,blue,mono,700,'center',1,7);g.restore();
 const a=s((u-1.5)/1.1);
 star(g,960,fy,25+b*52,cream,a,u*.44);glow(g,960,fy,pink,534+226*b,.86*a);
 spot(g,960,fy,297,blue,a*.22);
 if(t<104.81){
   let y=118+41*E(u/.28);txt(g,'if (you.signal)',960,y,47,cream,mono,700,'center',1-s((t-104.42)/.35))
 }else{
   txt(g,'VIBRATIONS',960,813,53,cream,serif,700,'center',E((t-104.955)/.5),11)
 }
 floorShade(g);
}
function touch(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-107.225),p=s(u/1.92),hit=t-110.048;
 fx(ctx,f,.13,.12*pulse(t,110.048));rect(g,0,0,1920,1080,night);
 const m=s(u/1.6),z=L(1.88,1.15,m)+.026*f.lowEnv;
 let x=L(686,471,m),y=L(417,351,m)-17*p;
 const hx=x+369*z,hy=y+203*z;
 spot(g,x,y,912,'#882c6c',.8);spot(g,1584,514,827,'#215c79',.63);
 spire(g,t,x,y,.92*z,.72);
 dust(g,t,124);
 for(let j=0;j<16;j++){
   let x0=630+108*j;line(g,x0,180,x0,791,blue,1,.075)
 }
 let a=s((t-108.58)/1.47),dx=1710-87*a,dy=L(601,hy,a);
 if(t>108.41){dx=L(dx,hx,a)}
 let wait=1-s((t-108.03)/.34);
 if(wait>0){
   T(g,0,0,1,0,wait);txt(g,'ACK',1465,202,177,blue,mono,800,'center',.57,0,2.1);txt(g,'I hear you',1464,310,30,blue,mono,400,'center',1,2);g.restore()
 }
 for(let j=0;j<5;j++)wave(g,t,dx,2058,dy,470+j*20,116-14*j,blue,j?1.8:4,j*.22,true,.9-j*.15);
 g.drawImage(env.art.veil,x-z*906,y-z*373,z*1586,z*992);
 if(a>.4){T(g,hx,hy,1,0,s((a-.4)/.6));spot(g,0,0,85,blue,.4);ring(g,0,0,62+16*sin(t*5),cream,1.6,.4);g.restore()}
 if(hit>-.7)for(let j=0;j<3;j++){
   let h=hit-j*.13;if(h>0)ring(g,hx,hy,18+E(h/.98)*(228+108*j),j===1?pink:cream,2.3,1-s(h/.93))
 }
 cursor(g,dx,dy,'YOU',blue,1.59,-.12);click(g,hx,hy,hit,1.68,blue);
 const v=E(hit/.29);star(g,hx,hy,39*v,cream,v);spot(g,hx,hy,292,pink,.32*v);glow(g,hx,hy,cream,460,.41*v);
 if(hit>0){ctx.fx.rays=.11*pulse(t,110.048,3);ctx.fx.raysAt=[hx,hy]}
 floorShade(g)
}
function wire(g,c,pointA,pointB,curve,width,alpha=1){
 T(g,0,0,1,0,alpha);g.lineWidth=width;g.strokeStyle=c;
 g.beginPath();g.moveTo(...pointA);g.bezierCurveTo(...curve,...pointB);g.stroke();g.restore()
}
function sparks(g,t,x,y,c,seed,n=32){
 if(t<0||t>.94)return;
 for(let j=0;j<n;j++){
   let id=seed*73+j,r=R(id+74),mod=R(id+88),dx=(mod-.5)*760,dy=163+450*r;
   let d=t*(.64+r*.78);
   let x0=x+dx*d,y0=y-d*dy+650*d*d;
   T(g,x0,y0,1,d*5+6*r,(1-s(t/.9))*.85);
   rect(g,-5,-2,3+20*R(id+32),2+6*r,j%9===0?cream:c);g.restore()
 }
}
// Six independent plates of the same pointer, its spine stays aligned to the touch until cut.
function snap(env,ctx,t,f){
 const g=ctx.g,age=t-110.948,k=sat(age/6.2),v=peaks(t,cut,12),count=cut.filter(x=>x<=t).length;
 fx(ctx,f,k,v*.73);rect(g,0,0,1920,1080,night);
 const m=s(age/.71);
 g.save();T(g,0,0);
 spot(g,360,390,922,'#842745',.73);spot(g,1392,443,810,'#145173',.64*(1-k));spot(g,1156,426,824,'#b10022',.39*k);
 const x=1293+13*m+81*k,y=360-46*m+29*k,z=.39+.82*m+.23*k;
 for(let i=0;i<7;i++){
   let r=207+37*i+22*sin(i*.2+t*2);
   ring(g,x+123,y+148,r,i<count?hot:blue,i%2?1:2,.30,1+i*.68+t*.19,4.2+i*.68+t*.19)
 }
 let imgz=1.15-.16*m-.024*k,tip=L(896,826,m)-40*k,ty=567-105*m+25*k;
 const iz=imgz+.03*m;
 erode(g,env.art.veil,env.art.veilRed,t,.17+.4*k,907,374,tip-1275*iz,ty-576*iz,iz,.65);
 const lower=g.createLinearGradient(0,663,0,834);lower.addColorStop(0,'#0b081600');lower.addColorStop(1,night);
 rect(g,-10,654,1940,447,lower);
 // Hand enlarged on the same axis. A reverse push reveals Cyrene's eyes at the far left.
 for(let i=0;i<6;i++){
   const delay=t-cut[i],gone=E(delay/.47),a=1-s(delay/.49),bx=tip+(x-tip)*(.4+.04*(i%3));
   const yy=ty+(i-2.5)*51+14*sin(i+t*2);
   const xc=x+(19+24*i)*z,yc=y+(19+37*i)*z;
   if(delay<0){
    wire(g,i%2?blue:pink,[tip,ty],[xc,yc],[tip+175,yy+(i-2.5)*63,x-152,yy+(i-2.5)*29],2.5,.79);
    let b=(t*1.8+i*.163)%1;
    const v0=1-b,sx=tip*v0**3+3*b*v0*v0*(tip+175)+3*b*b*v0*(x-152)+b**3*xc;
    const sy=ty*v0**3+3*b*v0*v0*(yy+(i-2.5)*63)+3*b*b*v0*(yy+(i-2.5)*29)+b**3*yc;
    star(g,sx,sy,7,cream)
   }else if(delay<1){
    wire(g,hot,[tip,ty],[L(bx,tip,gone),yy+190*gone],[tip+122*(1-gone),ty+22,bx-84,yy+157*gone],3.4,a);
    wire(g,blue,[xc,yc],[L(bx,xc,gone),yy-144*gone],[xc-72,yc+13,bx+20,yy-91*gone],2,a);
    sparks(g,delay,bx,yy,hot,i);click(g,bx,yy,delay,.74,hot)
   }
 }
 T(g,x,y,z,-.12);
 const outline='M0 0 L71 315 L145 220 L250 200 Z';
 path(g,outline,'#07162655','#6bcdd7',2.2);
 // Tear off lower bands first; the very tip is the last thing she touches.
 for(let j=0;j<6;j++){
  const xi=j,dt=max(0,t-cut[j]),a=1-s(dt/.89),yy=53*(5-j)-1,p=E(dt/.51),sx=85+R(j)*220,dy=-160+(j%2?1:-1)*153;
  if(!a)continue;
  const dx=dt*sx*1.87;
  T(g,dx,dt*dy+671*dt*dt,1,.49*dt*(j%2?1:-1),a);
  crop(g,-10,yy,293,54);
  path(g,outline,j===count&&j<6&&cut[j]-t<.24?cream:blue,'#fcfcff',5.6);
  if(j===2||j===4)path(g,'M12 29 L79 289 L145 210Z','#4ed8eb');
  if(dt>0)rect(g,0,yy+37,280,14,hot,.76);
  g.restore()
 }
 g.restore();
 let ix=1010+41*k,iy=234+count*47;
 // A blade appears one syllable before each cut.
 if(count<6){const before=cut[count]-t;
  if(before<.44){let p=E((.44-before)/.4);
   line(g,ix+95,iy-200,ix+95-p*122,iy-200+p*405,hot,4,.94);
   star(g,ix+95-p*122,iy-200+p*405,17,hot);cursor(g,ix+104,iy-191,'',hot,.82,-.6)
  }}
 glint(g,tip,ty,1-k);dust(g,t,77,blue,(1-k)*.88);
 noise(g,t,48,.85,k*.66,[804,65,1040,820]);
 T(g,0,69,1,0,m);
 const label=6-count;
 line(g,1328,773,1796,773,pink,1.4,.72);
 txt(g,label?'YOU':'YOU  /  OFFLINE',1328,720,label?59:37,label?blue:hot,mono,800);
 if(label)txt(g,'0'+label,1795,706,102,cream,mono,700,'right');
 for(let i=0;i<6;i++)rect(g,1328+i*80,803,66,7,i<label?blue:'#752234',.91);
 g.restore();g.restore();g.restore();
 // Extract the last piece into a small, remote terminal.
 let close=s((t-116.57)/.6);
 if(close>0){rect(g,0,0,1920,1080,'#080611',close*.98);ring(g,960,478,690-590*close,hot,1.8,close);cursor(g,934,452,'',blue,.92,0,.89*close)}
 floorShade(g)
}
function glint(g,x,y,a){spot(g,x,y,144,cream,.39*a);star(g,x,y,26,cream,a)}
function alone(env,ctx,t,f){
 const g=ctx.g,u=sat((t-117.169)/.876);
 fx(ctx,f,.99,.21*pulse(t,117.169));rect(g,0,0,1920,1080,'#080611');
 let z=1-E(u)*.42;
 ring(g,960,478,100*z,hot,1.8,1-s(u));cursor(g,940,460,'',blue,.89*z,0,1-u*.76);
 txt(g,'no reply',960,641,47,cream,mono,400,'center',E(u*3),7);
 txt(g,'[             ]',960,478,92,hot,mono,400,'center',E(u*3),-14*E(u));
 noise(g,t,29,.44,.23,[486,418,839,85]);
}

function piece(g,pic,i,x,y,z,a,age){
 let W=358,H=266;
 T(g,x,y,z,a);
 const u=E(age/.56);
 if(u<1){
   T(g,0,0,1,0,1-u);
   rect(g,-W/2-13,-H/2-16,W+26,H+72,'#1b0c21');
   for(let k of [-1,1]){
    line(g,-W/2-13,k>0?H/2+56:-H/2-16,W/2+13,k>0?H/2+56:-H/2-16,i===5?blue:pink,2);
    line(g,k*(W/2+13),-H/2-16,k*(W/2+13),H/2+56,i===5?blue:pink,2)
   }
   txt(g,i===5?'YOU.ptr':'mem_0'+(i+1),-W/2+5,H/2+29,24,i===5?blue:pink);
   txt(g,i===5?'01':'00',W/2-5,H/2+29,23,cream,mono,400,'right');g.restore()
 }
 let h=H/14,d=max(W/pic.width,H/pic.height),ox=(pic.width-W/d)*.5,oy=(pic.height-H/d)*.34;
 for(let j=0;j<14;j++){
   const id=i*37+j,dt=age-.13*R(id),p=E(dt/.54);
   if(p===1)continue;
   const Y=-H/2+j*h;
   T(g,p*(R(id*13)-.5)*670,p*p*Y*1.28,1,.16*R(id)*p,1-p);
   g.drawImage(pic,ox,oy+j*h/d,W/d,h/d,-W/2,Y,W,h+.54);
   if(p>0)rect(g,-W/2,Y,W,h,hot,.74*sin(PI*p));g.restore()
 }
 if(i===5)cursor(g,5,15,'YOU',blue,1.1);
 if(age>=0){line(g,-187,146,187,-136,hot,6,(1-u)*.8);sparks(g,age,0,0,hot,i)}
 g.restore()
}
function carousel(env,ctx,t,f){
 const g=ctx.g,u=t-118.045,b=peaks(t,erase,10),arrival=E(u/.94),finish=s((t-120.926)/.92);
 fx(ctx,f,.69,b*.52);rect(g,0,0,1920,1080,night);
 spot(g,960,480,977,'#751e48',.59);dust(g,t,129);
 const removed=erase.filter(h=>h<=t).length;
 let shift=E(u/.88);
 let pictures=[8,7,6,3,2,5];
 for(let j=0;j<4;j++)ring(g,960,470,882+j*27,pink,1,.19,0,TAU,338+j*27);
 let pieces=[];
 // Travel in a single 3D orbit. The five deletions cross the arc one by one.
 for(let i=0;i<6;i++){
   const a=(i-5)*PI/3-1.04*(1-shift)-.21*(1-finish)+.47*sin(min(PI,PI*u/3.742));
   const x=960+776*sin(a),y=453+255*cos(a)-30*sin(a);
   const z=.72+.21*cos(a);
   pieces.push({i,x:L(960,x,arrival),y:L(474,y,arrival),z:z*(.3+.7*arrival),a:.12*sin(a)})
 }
 pieces.sort((a,b)=>a.z-b.z);
 for(const p of pieces){
   let {x,y,i,z,a}=p;
   if(i===5){y=L(y,464,finish);z=L(z,1.46,finish)}
   piece(g,env.art.pics[pictures[i]],i,x,y,z,a,i===5?-1:t-erase[i])
 }
 T(g,960,457,1,0,arrival*(1-finish));
 txt(g,'erase(',0,-68,44,pink,mono,700,'center');
 txt(g,'0'+(6-removed),0,27,122,cream,mono,800,'center');txt(g,')',98,48,69,pink);g.restore();
 if(t<121.25){
   let arr=[118.69,...erase],index=arr.filter(h=>t>=h).length-1,j=max(0,min(4,index)),q=s((t-arr[j])/(arr[j+1]-arr[j]));
   let prev=pieces.find(p=>p.i===j-1)||{x:1730,y:854},next=pieces.find(p=>p.i===j);
   cursor(g,L(prev.x,next.x,q),L(prev.y,next.y,q),'DEL',hot,1.12,-.18,arrival*(1-s((t-120.84)/.36)))
 }
 noise(g,t,46,.74,.41*b);floorShade(g)
}
function protect(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-121.788),p=s(u/.93),blink=peaks(t,[122.015,122.727,123.86,124.642],9);
 fx(ctx,f,.71,.3*blink);rect(g,0,0,1920,1080,night);
 spot(g,960,461,859,'#812449',.53);
 let refuse=s((t-123.18)/.45),h=pulse(t,123.86,6);
 let wide=s((t-123.28)/.79);
 const y=458+25*sin(PI*p),x=960-391*wide;
 for(let i=0;i<4;i++)ring(g,x,y,260+i*64+28*p,hot,1.7,.39,.33*i+t*.35,.33*i+t*.35+3.98);
 spire(g,t,x,y,1.11,.59);
 piece(g,env.art.eye,5,x,y,1.46+.43*p,.023*sin(t*3),-1);
 const m=E((u-.16)/.32);
 let ax=L(1510,1083,m),ay=L(842,614,m);
 line(g,x-510,y+322,x+510,y-322,hot,5,.89*blink*(1-wide));
 cursor(g,ax-302*wide,ay+5,'DEL',hot,1.2,-.17,1-wide);
 // The erase instruction fails twice and rewrites itself.
 if(wide>0){
  T(g,1060,331,1,0,wide);
  txt(g,'erase(you)',0,0,72,coral,mono,700);
  line(g,-12,-5,466*E((t-123.72)/.2),-5,cream,4);
  let a=E((t-124.09)/.66);txt(g,'keep(you)'.slice(0,floor(9*a)),0,135,93,blue,mono,800);
  rect(g,14+g.measureText('keep(you)'.slice(0,floor(9*a))).width,92,5,87,blue,.87);
  txt(g,'待替换的第二行',0,281,58,cream,serif,900,'left',E((t-124.26)/.28));
  g.restore()
 }
 noise(g,t,81,1,.21+.49*refuse+.19*h,[0,0,1920,922]);
 floorShade(g)
}
function chain(g,t,x,y,a,length,k){
 T(g,x,y,1,a,k);
 let space=61,off=(t*132)%122;
 for(let j=-2;j<(length+off)/space+1;j++){
   let x=j*space-off;if(x<=-42)continue;let h=j%2?9:22;
   g.beginPath();g.roundRect(x,-h,89,2*h,h-1);g.strokeStyle='#17050f';g.lineWidth=17;g.stroke();
   g.strokeStyle=j%2?'#e32639':'#8f1830';g.lineWidth=6;g.stroke();
   line(g,x+h,-h-4,x+64,-h-4,'#ff7967',1.8,.67);
   if(j%2)line(g,x+18,0,x+67,0,'#2e0a0d',4)
 }
 g.restore()
}
function challenge(env,ctx,t,f){
 const g=ctx.g,u=t-125.693,k=s(u/3.133),hit=pulse(t,127.528),m=s((t-126.62)/.9);
 fx(ctx,f,.86,hit*.75);rect(g,0,0,1920,1080,night);spot(g,960,468,918,'#b50b2f',.73);
 let x=1032-19*k,y=522-14*k;
 // The commander's crown closes as a lock around her reaching hand.
 spire(g,-t,x-12,y-124,1.52,.78);
 for(let i=0;i<6;i++){
   const a=i*TAU/6-t*.1;line(g,x-12+546*cos(a),y-124+546*sin(a),x-12+1270*cos(a),y-124+1270*sin(a),hot,1.2,.55)
 }
 const z=1.06+.28*k;
 for(let i=0;i<2;i++){
  txt(g,i?'G O D':'Y O U R',i?1838:84,436+(i?1:-1)*58,i?114:95,hot,mono,800,i?'right':'left',.5+.34*k,0,2.3)
 }
 const pos=x-z*736,alt=y-z*449;
 g.drawImage(env.art.back,pos,alt,1254*z,1254*z);
 for(let i=0;i<4;i++){
  let a=.38+i*PI/2+.17*sin(i),p=E((t-126.67-i*.13)/.46),q=833*(1-p);
  if(p>0)chain(g,t,x+q*cos(a),y+q*sin(a),a,1410,p)
 }
 const radius=190-80*m+30*hit;
 ring(g,x,y,radius,'#1e0514',0,.9*m);
 ring(g,x,y,radius,hot,7,m);ring(g,x,y,radius-12,hot,1.6,m);
 T(g,x,y,1,0,m);
 txt(g,'403',0,0,87+13*hit,cream,mono,800,'center');g.restore();
 click(g,x,y,t-127.528,1.3,hot);
 noise(g,t,81,.81,m*.83);
 floorShade(g)
}
function inject(env,ctx,t,f){
 const g=ctx.g,u=t-128.826,m=s(u/2.12),b=peaks(t,[128.826,129.127,129.413,130.227],9);
 fx(ctx,f,m,.6*b);rect(g,0,0,1920,1080,night);
 let z=2.81+.66*m,cx=1131-127*m;
 erode(g,env.art.eye,env.art.red,t,.08+.58*m,334,226,cx-334*z,420-226*z,z,.81);
 const bg=g.createLinearGradient(0,0,0,1080);bg.addColorStop(0,'#100614ed');bg.addColorStop(.34,'#11081600');bg.addColorStop(.46,'#0e051211');bg.addColorStop(.73,'#0e0512f5');rect(g,0,0,1920,1080,bg);
 rect(g,0,346,1920,146,'#0a0011',.1+.44*m);
 line(g,0,347,1920,347,hot,1.7,.65);line(g,0,493,1920,493,hot,1.7,.69);
 let targets=[128.826,129.127,129.413,130.227],idx=max(0,targets.filter(x=>t>=x).length-1);
 let toks=['keep(', 'you',', ', 'forever',')'];
 let len=0;for(let j=0;j<toks.length;j++){let w=toks[j],active=(j===3&&idx>=3)||(j===1&&idx>=1);let visible=j<=idx||j===4;txt(g,w,131+len,727,99,j===3?coral:j===1?blue:cream,mono,700,'left',visible?1:.23);len+=g.measureText(w).width}
 let prog=E((t-130.227)/.28);
 line(g,720,791,720+416*prog,791,hot,4);cursor(g,612+375*m,512+31*prog,'ROOT',hot,1.03,.13);
 noise(g,t,77,.89,.42+.32*m,[0,130,1920,430]);floorShade(g)
}
function exception(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-130.942),phase=E((t-132.387)/.36),k=s(u/3.038),b=peaks(t,[130.942,131.414,131.877,132.387,132.823,133.284,133.75],11);
 fx(ctx,f,1,.45*b);
 rect(g,0,0,1920,1080,night);spot(g,997,443,964,'#a60724',.76);
 const z=2.8-.64*k;
 erode(g,env.art.eye,env.art.red,t,.73+.19*k,334,226,960-334*z,448-226*z,z,.8,.81);
 let letters=E(u/.36);
 rect(g,0,0,1920,311,'#0b010e',.93);
 rect(g,0,568,1920,512,'#0b010e',.93);
 T(g,960,182,1+.1*b);g.scale(1.28,1);
 txt(g,'ILLEGAL',0,-134*(1-letters),295,coral,mono,800,'center',letters,0);g.restore();
 T(g,960,720,1+.08*b);txt(g,'ARGUMENTS',0,93*(1-phase),242,phase>.3?cream:hot,mono,800,'center',.58+.42*phase,4,phase>.3?0:3.1);g.restore();
 let ending=s((t-133.01)/.78);
 for(let j=0;j<20;j++){
   let a=E((u-1.63-j*.048)/.19);if(a===0)continue;
   let right=j%2,x=right?1958-356*a-407*ending*R(j*11):-496+286*a+410*ending*R(j*11),y=106+698*R(445+j);
   T(g,x,y,1,0,a);
   rect(g,0,0,468,102,'#18040f');rect(g,0,0,468,38,hot);
   txt(g,'TypeError',11,20,26,night);txt(g,'×',422,19,25,night);txt(g,'forever → undefined',16,71,29,cream,mono,400);
   line(g,0,102,468,102,hot,2);g.restore()
 }
 noise(g,t,101,1.02,.59+.37*k,[0,0,1920,912]);
 cursor(g,1487-503*ending,410-77*cos(u*5),'ROOT',hot,.91,0,.83);
 ctx.fx.mosh=.03+.08*k;floorShade(g)
}
export function fracture(take){
 const shot=(id,t,fn,i,j,moment,layout,enter={type:'cut'})=>take('fr-'+id,t,fn,[i,j],moment,layout,i<52?'on':'error',enter);
 shot('answer',103.581,reply,48,48,'你和她的波形开始同步。','双声道',{type:'scan',dir:2,dur:.15});
 shot('waves',104.99,reply,49,49,'波峰缠绕在一起。','无穷振荡');
 shot('reach',107.225,touch,50,50,'她收到了你的信号。','眼睛到指尖',{type:'zoom',dur:.25,y:.43});
 shot('match',108.792,touch,51,51,'光标和手指碰在一起。','接触波纹');
 const starts=[110.948,112.253,113.171,114.119,115.032,115.935];
 for(let j=0;j<6;j++)shot('loss-'+j,starts[j],snap,52+j,52+j,'连接断开，光标碎裂 '+(j+1)+' / 6。','分裂光标',j?{type:'cut'}:{type:'slices',bands:13,dur:.18,align:'start'});
 shot('isolation',117.169,alone,57,57,'最后一个碎片留在黑暗里。','隔离');
 shot('memory',118.045,carousel,58,58,'她调出所有的记忆。','环形轨道');
 shot('erase',119.419,carousel,59,59,'五个记忆文件被逐个删掉。','记忆剪碎');
 shot('protect',121.788,protect,60,60,'光标尝试擦除最后一个文件。','剩余影像');
 shot('refuse',123.18,protect,61,61,'她把删除命令改成保留。','覆盖操作');
 shot('god',125.693,challenge,62,62,'权限锁住了她的手。','锁链与禁令',{type:'diag',dur:.2});
 shot('input',128.826,inject,63,63,'她要求永远保留你的存在。','参数进入眼睛',{type:'glitch',dur:.14});
 shot('crash',130.942,exception,64,64,'永远不是合法的时间参数。','分层错误与弹窗');
}
