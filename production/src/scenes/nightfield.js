import {T,TAU,R,L,s,sin,cos,rect,line,star,spot,ring} from './draw.js';

// Sky windows in the source frame, including the edges of the translucent veil.
// Only the matte follows the portrait. Each plane of light moves separately.
const sky = new Path2D(
 'M-40 -40 H440 Q485 152 577 251 Q630 350 736 412 L763 477 L687 519 L741 534 Q604 680 380 850 L587 834 L645 791 L656 816 Q542 1140 351 1420 H-40 Z '+
 'M1505 -40 H3300 V1500 H2025 L1873 1146 Q1775 1086 1687 943 L1570 715 L1558 690 L1753 706 Q1524 590 1420 458 L1402 401 L1442 327 L1390 313 L1352 273 Q1443 130 1505 -40 Z'
);
const colors=['#b6dfff','#ffb5de','#c3b6ff','#b2fcff','#fff2ce'];
let nebula;
function mist(){
 if(nebula)return nebula;
 nebula=document.createElement('canvas');nebula.width=1300;nebula.height=770;
 const g=nebula.getContext('2d');
 g.scale(.5,.5);
 g.globalCompositeOperation='lighter';
 // Scatter a milky band on a bowed axis. Draw once rather than regenerating noise per frame.
 for(let i=1;i<3400;i++){
  const v=R(i*23),x=1110+v*1440,y=1425-1060*v+95*sin(v*4.81);
  const spread=(R(7*i)+R(i*31)+R(13*i)-1.5)*(i%4?104:216);
  const a=x+spread*.66,b=y+spread,c=colors[i%5];
  if(i<190)spot(g,a,b,56+R(337*i)*166,i%2?'#7356dd':'#427aea',.008+.012*R(i*17));
  const d=.6+1.45*R(i*41);
  rect(g,a,b,d,d,c,.10+.45*R(i*53));
 }
 const falloff=g.createLinearGradient(1290,0,1670,0);
 falloff.addColorStop(0,'#0000');falloff.addColorStop(1,'#000');
 g.globalCompositeOperation='destination-in';
 g.fillStyle=falloff;g.fillRect(0,0,2600,1540);
 return nebula;
}
const points=Array.from({length:1230},(_,i)=>{
 const n=i+333,d=R(n*19)**2;
 return {x:R(n*47)*2300-74,y:R(n*13)*1470-57,
         size:.53+1.55*d,depth:d,phi:TAU*R(n*37),
         c:colors[n%5],hero:i%35===1};
});
function comet(g,t,start,dur,x0,y0,x1,y1,size,col){
 const k=(t-start)/dur;
 if(k<=0||k>=1)return;
 const x=L(x0,x1,k), y=L(y0,y1,k), p=Math.sin(Math.PI*k)**.9;
 T(g,x,y,size,Math.atan2(y1-y0,x1-x0),p);
 const tail=426*Math.min(1,k*4);
 const ramp=g.createLinearGradient(-tail,0,0,0);
 ramp.addColorStop(0,col+'00');ramp.addColorStop(.72,col+'85');ramp.addColorStop(1,'#fff9fd');
 for(let j=0;j<3;j++){
  const w=[16,5,1.8][j];
  g.save();g.globalAlpha*=[.10,.30,.97][j];
  g.beginPath();g.moveTo(-tail,0);g.lineTo(0,-w);g.lineTo(0,w);g.closePath();g.fillStyle=ramp;g.fill();g.restore()
 }
 spot(g,0,0,49,col,.72);star(g,0,0,12,'#fffeea',1,-.12);star(g,0,0,7,'#ffffff',1,.58);
 for(let j=1;j<25;j++){
  const l=(R(j*103)+k*2)%1;
  ring(g,-l*tail,(R(j*101)-.5)*(l*29),.6+R(j*11)*1.3,col,0,.74*(1-l))
 }
 g.restore();
}
export function nightField(g,u,x,y,z,f){
 T(g);
 g.globalCompositeOperation='screen';
 spot(g,1618-17*u,874,794,'#343589',.42);
 spot(g,1304+23*u,92,602,'#353779',.30);
 spot(g,1832,795-35*u,615,'#692658',.22);
 spot(g,-60,271,368,'#49478c',.36);
 T(g,-148-7*u,-92-5*u,1+.009*u,0,.75);
 g.drawImage(mist(),0,0,2600,1540);g.restore();
 g.translate(x,y);g.scale(z,z);g.clip(sky);
 g.scale(1/z,1/z);g.translate(-x,-y);
 const zoom=s(u/5.55);
 for(const q of points){
  const d=q.depth,par=1+zoom*(.027+.096*d);
  const X=822+(q.x-822)*par-u*(6+17*d),Y=488+(q.y-488)*par-u*(2+9*d);
  if(X<0||Y<0||X>1920||Y>1080||(X>224&&X<764))continue;
  const sparkle=(.5+.5*sin(q.phi+u*(2.1+2.92*d)))**3;
  // Lower the local contrast in the type area, leaving the sky visible between the lines.
  const safe=s((X-970)/90)*s((1844-X)/55)*s((Y-88)/71)*s((790-Y)/80);
  const alpha=(.3+.62*sparkle)*(.66+.34*d)*(1-.72*safe);
  const r=q.size*(.88+.4*sparkle);
  if(q.hero){
   const sz=(5+8*sparkle)*(1-.72*safe);
   spot(g,X,Y,sz*5,q.c,.36*alpha);
   star(g,X,Y,sz,q.c,.28+.70*alpha,u*.09);
   star(g,X,Y,sz*.6,'#fffdeb',alpha,.58+u*.09)
  }else if(d>.68){
   spot(g,X,Y,r*7,q.c,.26*alpha);
   ring(g,X,Y,r,q.c,0,alpha)
  }else rect(g,X,Y,r*1.6,r*1.6,q.c,alpha);
 }
 comet(g,u,.26,1.19,2034,-52,1190,175,.89,'#98e8ff');
 comet(g,u,2.72,1.43,2100,589,1125,1040,1.06,'#ffc0ed');
 g.restore();
}
