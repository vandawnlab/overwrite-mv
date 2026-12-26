import {T,R,rect,spot,star,ring,line,TAU,s,E,sat,L} from '../src/scenes/draw.js';
import {tendrils} from './tendrils.js';
const {min,max,exp,sin,cos,abs,PI}=Math;
const hit=(u,b,r)=>u<b?0:exp(-(u-b)*r);
// A tunnel of physical black ribs converges above the viewer on the target.
// The foreground blades move more quickly than the machinery in the nave.
export function eclipse(g,t,ey,beat){
 const inTime=s((t-164.30)/.50),rise=s((t-165.83)/.50);
 const taking=s((t-168.15)/1.19),pull=s((t-168.64)/.86);
 const hidden=s((t-169.41)/.335), k=inTime*(1-hidden);
 if(k<.001)return;
 const acc=s((t-166.37)/2.18),rumble=hit(t,166.35,7)+.52*hit(t,167.276,13)+.85*hit(t,168.68,10);
 const y=L(401,ey,pull);
 // Drown the colour, then allow the one hot iris to pierce the eclipse.
 const hold=s((t-165.30)/.61)*(1-s((t-166.22)/.135));
 const gloom=g.createRadialGradient(960,ey,32,960,ey,1090);
 gloom.addColorStop(0,'#00000600');gloom.addColorStop(.27,'#04000661');
 gloom.addColorStop(.62,'#08000bb2');gloom.addColorStop(1,'#03000ac8');
 rect(g,0,0,1920,1080,gloom,k*(.38+.50*hold+.26*acc));
 if(hold>0)rect(g,0,0,1920,1080,'#030008',.81*hold);
 T(g,960,y,1,0,k);
 const sprint=1.6*pull+.29*rise-.12*hold;
 for(let j=0;j<63;j++){
   let a=j*TAU/63-.085*(t-165)+.067*R(j+109);
   let z=R(j+5), side=j%2===0?1:-1;
   let f=1+.24*cos((t-165.3)*2.52+z*9);
   let r=619+490*z+120*f-129*acc-286*pull-315*hold-102*rumble;
   let x=sin(a)*r,w=12+43*R(j+87);
   let off=side*(29+115*z)*f, q=1+.14*acc;
   T(g,0,0,q,a,.58+.39*z);
   g.beginPath();g.moveTo(0,-r);g.lineTo(off-w,-r-240);g.lineTo(off*.61-1.9*w,-r-315);
   g.lineTo(-146,-1720);g.lineTo(125,-1720);g.lineTo(off+w,-r-265);g.closePath();
   g.fillStyle='#050006';g.fill();g.lineWidth=.8+1.6*z;g.strokeStyle=j%4?'#430517':'#ad0816';g.stroke();
   line(g,0,-r,off+w,-r-265,'#ff2034',1.1,.45+.52*rumble);
   if(j%3===1)line(g,-4,-r-7,off-w-4,-r-229,'#ff6835',1.24,.42);
   g.restore()
 }
 g.restore();
 // The individual strands advance into the near plane; leave the name and
 // the central silhouette in open air long enough to read both.
 let slither=s((t-164.55)/.96)*(1-.45*rise)+.49*taking;
 const danger=(.73+.24*slither+.038*beat);
 T(g,0,0,1,0,k*(.46+.44*slither));
 tendrils(g,t,960,y,danger,293-158*taking+63*rise);
 g.restore();
 // Deep, projected splinters that accelerate through the viewer's plane.
 T(g,960,y,1,0,k*(.22+.78*rise));
 for(let i=0;i<810;i++){
   const a=TAU*R(i+66)+.27*acc+.076*sin(2.8*t+R(i)*11);
   const p=R(i*19)+(t-164.41)*(.108+.063*R(i+456))+sprint*.31;
   const d=p-Math.floor(p),r=(90+R(972+i)*210)/(1.09-d),w=.57+2.2*d*d;
   let x=cos(a)*r,z=sin(a)*r;
   if(abs(x)>1220||abs(z)>1000)continue;
   const m=1+.019*d+.051*rumble+(.076+.13*taking)*d*d;
   line(g,x,z,x*m,z*m,i%21?'#ff1031':'#ffbd96',w,(.29+.55*R(i*49))*s(d*5));
 }
 g.restore();
 // A single, narrow slit appears in the dark. It seals just before the first
 // downbeat, reopens on the beat and floods the lens as the camera dives.
 const shut=s((t-165.83)/.21)*(1-s((t-166.255)/.10));
 const stare=(.34+.60*hold+.46*rumble+.32*taking)*(1-shut);
 T(g,960,ey,1,0,k);
 g.globalCompositeOperation='lighter';
 spot(g,0,0,175+57*rumble,'#ff0714',stare*.62);
 const rays=hold+.48*rumble+.46*pull;
 T(g);g.scale(1,.009+.015*rumble);spot(g,0,0,273+602*rays,'#ff0916',.7*stare);g.restore();
 T(g);g.scale(.05,.86+.78*pull);spot(g,0,0,114+89*rays,'#ff4059',.69*stare);
 star(g,0,0,89+112*rumble,'#ffe4bb',stare);g.restore();
 g.restore();
 const cut=hit(t,166.35,14);
 if(cut>.009){
   T(g,960,ey,1,0,cut);g.globalCompositeOperation='lighter';
   g.scale(.08,1);spot(g,0,0,1200,'#ff2329',.58);g.restore();
   line(g,960,-30,960,1140,'#ffefc5',1+8*cut,cut*.93);
 }
 if(hidden>0){
   const seal=g.createRadialGradient(960,405,20,960,405,880);
   seal.addColorStop(0,'#00000400');seal.addColorStop(.49,'#010004a0');seal.addColorStop(1,'#010005f0');
   rect(g,0,0,1920,1080,seal,hidden*k);
 }
}
