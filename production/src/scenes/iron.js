// Constructed about the red lens in the supplied 597 x 335 image.
// Separate articulated shoulders, talons, lower lattice, rotating index and lens.
import {TAU,PI,s,cos,sin,sat,max,min,abs,R,T,rect,ring,line,path,star,hot,cream,spot,E} from './draw.js';
import {abyss,ridge} from './abyss.js';
const tar='#10070d', ink='#210a11', dark='#390e15', metal='#681919', rim='#ba3222', red='#fe321d', lit='#ff984a';
function slab(g,points,c=ink,r=metal,w=.9){
 path(g,'M'+points+'Z',c,r,w)
}
function both(g,fn){for(const k of [-1,1]){g.save();g.scale(k,1);fn(k);g.restore()}}
function axis(g,t,p){
 const k=t*.12;
 ring(g,0,-9,173,dark,4.6,.93);ring(g,0,-9,181,tar,1.3,.7);
 ring(g,0,-9,167,rim,1.3,.77);
 T(g,0,-9,1,k);
 for(let j=0;j<72;j++){
   g.rotate(TAU/72);let a=j%6===0,b=j%3===0;
   line(g,0,-171,0,-(a?193:b?182:176),a?tar:dark,b?2.3:1.4,.94);
   if(a){
     slab(g,'-6 -174 0 -183 6 -174 0 -159',ink,rim);
     ring(g,0,-173,2,red,0,1)
   }
 }
 g.restore();
 T(g,0,-9,1,-t*.16);
 for(let i=0;i<4;i++){
  g.rotate(PI/2);ring(g,0,0,159,ink,2,.88,.19,1.18);ring(g,0,0,187,rim,1.1,.95,.47,1.13);
 }
 g.restore();
 both(g,m=>{
  slab(g,'0 -231 5 -176 13 -152 7 -119 18 -76 46 -34 86 -16 162 -17 180 -12 210 -20 248 -9 295 0 188 13 128 9 70 19 0 74',tar,dark);
  slab(g,'1 -189 4 -137 8 -107 2 -53 0 -34',metal,rim);
  slab(g,'9 -90 28 -40 65 -13 25 -29',rim,tar);
  slab(g,'61 -12 169 -14 185 -7 270 -3 76 -2',metal,ink);
  for(let j=0;j<3;j++){
   T(g,160+24*j,0,1-j*.12);
   slab(g,'0 -76 5 -55 3 -32 7 -23 5 29 0 55 -5 28 -4 -32',ink,dark);
   for(let i=-2;i<=2;i++){
    let y=i*19;
    slab(g,(-15)+' '+y+' -5 '+(y-4)+' 8 '+(y-3)+' 17 '+y+' 0 '+(y+4),tar,dark);
    if(i!==0)rect(g,0,y-2,4,3,red,.71);
   }
   g.restore()
  }
  line(g,240,-29,212,-10,dark,1.2);line(g,201,-26,231,-16,dark,2);
  slab(g,'198 0 269 -6 319 -23 290 -5 361 0 284 7 313 20 255 7',ink);
  slab(g,'98 0 222 -2 321 0 198 3',red,red,.5);
  line(g,0,0,360+24*p,0,lit,1.7,.62);
 })
}
function limb(g,t,k,u){
 const kick=sin(t*1.4+k)*.027;
 T(g,68,78,1,.21*(1-u)+kick);
 // Ribbed cables loop around both segments.
 path(g,'M-8 12 Q43 23 46 77 T86 140',null,dark,2.1);
 path(g,'M7 2 Q38 12 41 58 L78 126',null,tar,1.3);
 slab(g,'-26 -14 -21 -43 -3 -26 9 -30 19 -5 16 11 31 33 8 19 0 34 -6 12 -18 25',tar);
 slab(g,'-17 -29 2 -16 14 2 7 -4 -2 3',metal,rim);
 ring(g,0,0,11,tar,0);ring(g,0,0,9,rim,1.4);
 slab(g,'-8 7 2 4 16 14 29 48 46 61 44 80 29 67 23 49 8 41',tar);
 slab(g,'1 11 9 12 32 60 21 37',rim,rim);
 for(let j=0;j<5;j++)line(g,3+j*6,22+j*10,18+j*5,14+j*10,metal,1.6);
 T(g,39,66,1,.14*(1-u)+sin(t*1.05+k)*.031);
 ring(g,0,0,9,tar,0);ring(g,0,0,6,metal,1.8);
 slab(g,'0 -4 23 8 35 34 31 38 48 70 36 61 32 66 12 32 -4 24',tar);
 slab(g,'5 3 20 11 36 49 20 36 13 18',dark,metal);
 slab(g,'5 15 15 25 28 47 13 33',rim);
 line(g,28,64,48,53,tar,4);
 T(g,42,62,1,.1*cos(t*1.2));
 slab(g,'-9 -6 8 -7 28 16 15 27 -3 17',ink);
 for(let j=0;j<5;j++){
   let a=j*.245-.83+.14*(1-u),l=(j===0?45:70)-abs(2-j)*8;
   T(g,19-j*5,13+j*1.6,1,a-.14*u);
   slab(g,'-5 -3 5 -3 7 16 5 '+(l*.52)+' 1 '+l+' -3 27 -6 14',j%2===0?tar:ink,metal);
   line(g,-3,6,-3,l*.45,rim,1.15);g.restore()
 }
 g.restore();g.restore();g.restore()
}
function figure(g,t,rise){
 let w=.04*sin(.9*t);
 both(g,k=>{
  // Secondary arms and the six cut iron steles.
  T(g,55,157,1,-.06*k*sin(1.7*t));
  slab(g,'-16 -2 0 -28 19 18 23 57 41 107 53 109 58 127 55 137 71 191 94 216 61 197 38 146 21 119 -8 95',dark,metal);
  line(g,26,93,70,188,tar,5);
  for(let j=0;j<4;j++){
    T(g,68+j*6,184,1,-.12*j);slab(g,'-4 1 1 0 9 20 0 54 -2 19',ink,metal);g.restore()
  }
  g.restore();
  for(let j=0;j<6;j++){
   let h=305+141*R(j+8),dx=R(j*23)*60;
   T(g,14+j*9,114+j*4,1,-j*.047+.018*sin(t*.89+j*.96));
   slab(g,'-16 34 -10 3 8 4 11 66 22 132 9 161 2 '+h+' -5 '+(h-54)+' -19 160',j%2===0?ink:tar,metal);
   slab(g,'-5 30 2 57 6 135 0 '+(h-39)+' -4 125',j%2?metal:dark,dark);
   line(g,5,141,4,h-48,red,.65,.83);g.restore()
  }
  // Suspended carapace plates and open rib cage.
  slab(g,'-5 31 44 17 56 46 75 67 49 67 64 114 47 105 34 124 44 145 72 142 86 184 105 207 113 247 98 235 112 282 84 264 77 308 52 280 22 278 -5 339',tar,metal);
  slab(g,'7 60 38 39 52 72 37 63 49 102 32 91 24 109 36 124 19 150 15 212 5 188',dark,metal);
  slab(g,'50 144 76 161 91 209 89 229 96 260 69 227 57 239 51 198 28 178',dark,rim);
  slab(g,'56 159 78 181 82 207 65 187 71 224 43 183',ink,metal);
  slab(g,'33 178 50 207 66 300 46 269 31 306 39 234',ink,metal);
  path(g,'M32 40 Q47 88 93 82 M31 80 Q44 139 93 136 M22 94 Q-1 128 29 157',null,tar,4);
  line(g,25,101,42,138,red,1.1,.95);
  for(let j=0;j<5;j++){
   T(g,18+j*1.3,43+j*10,1,.08*j);
   slab(g,'0 1 17 1 39 16 18 10 7 17',ink,rim,1);g.restore()
  }
  for(let j=0;j<8;j++){
   T(g,86+j*6,247,1);let y=7+12*R(j);
   line(g,-8,0,13,0,tar,2);line(g,1,-y,1,y,ink,1.8);g.restore()
  }
  limb(g,t,k,rise)
 });
 slab(g,'0 -88 23 -29 12 122 24 149 0 312 -24 149 -12 122 -23 -29',tar,metal);
 slab(g,'0 -54 7 87 0 273 -7 87',rim,red);
 line(g,0,-72,0,218,'#ff4832',2.3);
 for(let j=0;j<7;j++){
  T(g,0,90+j*18,1);slab(g,'-11 -5 0 3 11 -5 0 13',dark,red,.9);g.restore()
 }
}
export function lens(g,x,y,r,t,p,a=1){
 T(g,x,y,r/32,0,a);
 g.globalCompositeOperation='lighter';
 spot(g,0,0,126,'#f9271c',.65+.28*p);
 T(g,0,0);g.scale(1,.057);spot(g,0,0,342+77*p,'#ff3b21',.93);g.restore();
 g.globalCompositeOperation='source-over';
 for(let i=0;i<4;i++){
  g.rotate(PI/2);
  path(g,'M-45 0 Q-5 -4 0 -98 Q8 -10 48 0 L0 36Z','#c0181c','#f4321a',1.5);
 }
 path(g,'M-200 0 Q-38 -6 -23 -24 Q-5 -30 0 -99 Q8 -28 29 -23 Q47 -4 200 0 Q42 6 25 24 Q4 32 0 133 Q-4 34 -27 24 Q-35 7 -200 0Z','#ff4425','#f52024',2);
 path(g,'M-133 0 Q-27 -4 -18 -19 Q-4 -26 0 -74 Q5 -25 21 -18 Q31 -4 133 0 Q27 5 20 17 Q3 25 0 92 Q-5 24 -23 17 Q-31 5 -133 0Z','#fff3b8');
 ring(g,0,0,24.5,'#ffcdb9',0);ring(g,0,0,21.5,red,0);
 ring(g,0,0,18.4,tar,0);ring(g,0,0,16,'#8e1616',1.1,.83,.1+t,t+3.82);
 star(g,.3*sin(t),0,4+2*p,red,.9,t*.32);
 ring(g,0,0,25+12*p,'#ffdb92',.86,.56);
 g.restore()
}
export function realm(g,t,z,p=0,extent=1){
 abyss(g,t,z);
 // Stop the horizon from spilling into the black edges of the engraving.
 let v=g.createRadialGradient(960,526,186,960,489,989);
 v.addColorStop(0,'#07000b0c');v.addColorStop(.47,'#1100145f');v.addColorStop(.97,'#05010bb8');
 rect(g,0,0,1920,1080,v);
 const screen=g.createLinearGradient(0,0,0,810);screen.addColorStop(0,'#09000777');screen.addColorStop(.45,'#17001425');screen.addColorStop(1,'#13030c00');
 rect(g,0,0,1920,820,screen);
 const y=-4*sin(1.15*t);
 T(g,960,405+y,z);
 if(extent<1){g.globalAlpha*=E(extent*2)}
 axis(g,t,p);
 figure(g,t,s(t/2));
 g.globalCompositeOperation='lighter';
 spot(g,0,317,254,'#ff410f',.17);spot(g,0,446,205,'#ff822b',.56);
 g.globalCompositeOperation='source-over';
 lens(g,0,0,32+4*p,t,p);
 g.restore();ridge(g,t,z);
 // Vertical pressure at the frame edge. Narrow bands of the horizon turn into falling slag.
 for(let j=0;j<100;j++){
  let m=R(16+j),a=R(53+j),x=(j%2?1920:0)+(j%2?-1:1)*(R(j*99)*321+17*sin(t+8*m));
  let h=(12+142*a*a),y=((R(j*17)*1480+t*(30+125*m))%1480)-235;
  T(g,x,y,1,.08*sin(t+j),.24+.60*a);
  if(j%5===1){
   slab(g,'0 0 9 '+(h*.41)+' 3 '+h+' -5 '+(h*.65),tar,dark);
  }else rect(g,-1,0,1.6+m,h,j%3?tar:'#fa1b27',.7);
  g.restore()
 }
 let shade=g.createLinearGradient(0,0,1920,0);
 for(const [k,w] of [[0,'bb'],[.1,'44'],[.27,'00'],[.74,'00'],[.9,'44'],[1,'bb']])shade.addColorStop(k,'#030008'+w);
 rect(g,0,0,1920,1080,shade)
}
