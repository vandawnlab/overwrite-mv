import {TAU,PI,T,s,E,R,cos,sin,ring,path,line,spot,star,cream} from '../src/scenes/draw.js';
import {grad} from './botany.js';

// Seed chambers are drawn in the plane of the freshly opened fruit. The
// opposing faces share coordinates, so every seed on the blade has a mate.
function seed(g,x,y,a,k,red){
 T(g,x,y,k,a);
 const body='M0 -12 C-3 -9 -8 0 -7 6 Q-5 13 0 13 Q6 12 7 6 C8 -1 4 -9 0 -12 Z';
 T(g,1,2);path(g,body,red?'#aa2543':'#bc9162');g.restore();
 path(g,body,red?'#ffe093':'#c99349',red?'#ffc878':'#f0c474',1.7);
 path(g,'M0 -9 C-3 -4 -7 6 -2 9 Q-5 4 0 -9',red?'#fffed5':'#fff8d5');
 ring(g,1,6,1.8,'#ffffdb',0,.92);
 g.restore()
}
function aubergine(g,side){
 ring(g,0,0,239,grad(g,-183,-181,149,176,'#fff4cc','#ffdc9a','#fff4c0','#f9b581'),0);
 ring(g,0,0,222,'#fefff5',3,.87);
 for(let k=0;k<3;k++){
   T(g,0,0,1,k*TAU/3+.34);
   path(g,'M27 0 C35 -93 127 -150 169 -104 C206 -64 210 30 157 98 Q98 154 31 59 C86 93 135 66 141 20 Q110 -63 27 0Z',grad(g,18,-54,189,48,'#ffca7a','#e59c63','#f9d986'),'#fff6b1',4);
   path(g,'M40 0 C62 -64 129 -115 161 -86 Q204 -37 174 32 Q183 -64 122 -68 Q83 -60 40 0','#ffeead');
   path(g,'M142 -43 Q167 -5 145 43 Q177 15 142 -43','#fffcce');
   for(let j=0;j<12;j++){
     let a=(j/11-.53)*1.85,r=144+31*cos(a*2.8);
     seed(g,r*cos(a),r*sin(a),a+PI*.5+.30*cos(j*7),.83+.19*R(k*31+j),false);
   }
   for(let j=0;j<7;j++){
    let a=(j/6-.5)*1.65,r=108+20*cos(a*2.8);
    seed(g,r*cos(a),r*sin(a),a+PI*.49+.40*sin(j),.62+.13*R(j*9),false);
   }
   path(g,'M28 8 Q64 -30 84 -26 Q63 -11 57 -2 Z','#fffad2');
   g.restore()
 }
 for(let j=0;j<111;j++){
   let a=R(61*j+5)*TAU,r=200+R(j*31)*28;
   ring(g,r*cos(a),r*sin(a),.6+2*R(j+11),j%3?'#d59354':'#fffdeb',0,.45);
 }
 star(g,0,0,34,'#fffdec',.92,.33);
}
function tomato(g,side){
 ring(g,0,0,238,grad(g,-103,-224,33,208,'#ff7355','#ff472a','#dd1339','#f95235'),0);
 ring(g,0,0,216,'#ff8a64',4,.90);
 ring(g,0,0,207,'#ffc586',0);
 for(let j=0;j<5;j++){
   T(g,0,0,1,j*TAU/5+.05);
   path(g,'M38 2 Q80 -38 140 -102 C199 -87 215 -31 210 14 Q201 86 162 103 Q90 48 38 2 Z','#ffac68');
   path(g,'M34 2 C85 -29 106 -90 149 -87 C204 -85 218 74 156 88 C113 98 73 32 34 2Z',grad(g,59,-54,181,45,'#ab0733','#6f092b','#d02030'),'#f45637',7);
   path(g,'M45 -4 C100 -20 125 -85 156 -70 Q203 -48 174 62 Q187 -9 137 -31 Q121 -40 45 4','#ff4842');
   path(g,'M30 -22 Q72 -32 115 -7 Q125 8 86 20 Q66 20 36 39 L24 8Z',grad(g,22,0,117,0,'#ffe493','#ff993d'));
   path(g,'M56 1 Q88 -8 107 0 L73 9 Z','#fff2b0');
   for(let n=0;n<9;n++){
    const a=(n/8-.5)*1.13;
    const r=139+19*cos(a*4);
    seed(g,r*cos(a),r*sin(a)*.89,a+PI*.5+.4*sin(n*2),.82+.17*R(n*28+j),true)
   }
   for(let n=0;n<4;n++){
     seed(g,88+n*13,-31+58*(n%2),1.65+.7*(n%2),.79,true)
   }
   path(g,'M137 -83 C181 -86 194 -28 192 -5 Q175 -67 137 -83','#ffcf96');
   g.restore();
 }
 ring(g,0,0,52,'#ffde84',0);
 for(let i=0;i<5;i++){
  T(g,0,0,1,i*TAU/5);
  path(g,'M-12 -24 L0 -64 12 -27 4 -7 Z','#fff5b1');g.restore()
 }
 ring(g,0,0,29,'#ffeaaa',0);
}
const bank=new Map();
function plate(id,side){
 const key=id*4+side;
 if(bank.has(key))return bank.get(key);
 const c=document.createElement('canvas');c.width=592;c.height=592;
 const g=c.getContext('2d');T(g,296,296,1.12);
 ring(g,0,0,253,id?'#a90630':'#4a165c',0);
 ring(g,0,0,249,id?'#ff9053':'#ac58cd',0);
 ring(g,0,0,241,'#fff0b2',0);
 T(g);g.scale(1,-side);(id?tomato:aubergine)(g,side);g.restore();
 ring(g,0,0,238,'#fffbd2',2.5,.84,.1,2.85);
 ring(g,0,0,239,'#ffe992',4,.95,3.7,5.73);
 ring(g,0,0,253,'#fff4df',4.9,.97);
 ring(g,0,0,254,id?'#ff655d':'#be5def',3,.9,0,2.45);
 g.restore();bank.set(key,c);return c;
}
export function flesh(g,id,side,r,h,light,t){
 if(h<.001)return;
 T(g);g.scale(r/255,h/255);
 const a=296/1.12;
 g.drawImage(plate(id,side),-a,-a,2*a,2*a);
 const angle=.82*t+side*1.23;
 ring(g,0,0,246,'#fffccb',6,.92,angle,angle+.55);
 ring(g,0,0,245,'#fffde4',3,.83,angle+.68,angle+.92);
 g.restore();
 T(g);g.globalCompositeOperation='screen';
 if(light>.005){
  g.scale(1,h/r);
  spot(g,0,0,r*1.27,'#ffa558',.68*light);
  spot(g,r*.43,0,r*.55,'#fff494',.90*light);
 }
 g.restore()
}
