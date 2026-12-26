// The two glyphs share the same cut. Outlines are drawn at the film's full
// resolution, with splinters and pools following each stroke's direction.
import {T,R,s,rect,spot,line,serif} from '../src/scenes/draw.js';
let print;
const chu=[
'M24 1L32 4 42 9Q31 36 8 54L3 56Q23 26 24 1Z',
'M22 29L49 20 52 17 65 25Q58 31 56 41C48 72 25 96 -8 107L-1 101Q24 85 37 62L42 49 46 31 24 39Z',
'M12 44Q31 52 49 71C71 86 87 80 123 85L116 87 124 91 109 98C63 101 47 85 29 64L13 50Z',
'M63 2L79 5 82 11 79 19 76 54 72 73 68 79 62 68 65 61 68 15Z',
'M78 34Q104 36 106 46L102 57 98 55 91 45 79 39Z',
'M18 90Q2 104 -17 110L8 97ZM59 79L102 85 119 83 85 91Z'];
const jue=[
'M6 16Q20 14 29 23L28 34 22 36 17 31Z',
'M-5 68L6 66 29 42Q18 66 15 78L12 94 6 91Z',
'M32 29L82 19 88 14 100 21 96 30 89 47 78 51 82 27 41 36Z',
'M21 54Q41 50 73 47L101 42 111 47 107 52 59 56 29 63Z',
'M49 2L68 7 65 17C62 46 64 90 9 110L4 109C38 88 50 72 53 25L53 11Z',
'M61 52C73 63 97 84 127 90L112 93 111 98 96 99Q76 90 61 58ZM74 64L111 87 129 90 92 85Z'];
function paint(){
 let canvas=document.createElement('canvas');canvas.width=1200;canvas.height=570;
 const g=canvas.getContext('2d');g.scale(2,2);g.translate(300,0);
 const drop=(x,y,w,h,a,col,k)=>{g.save();g.globalAlpha=k;g.fillStyle=col;g.translate(x,y);g.rotate(a);g.beginPath();g.ellipse(0,0,w,h,0,0,2*Math.PI);g.fill();g.restore()};
 // A broken diagonal splash sits behind the legible faces of the type.
 for(let i=0;i<296;i++){
   const side=i%2?1:-1, d=R(i*43+441),x=side*(46+207*d);
   let y=118-.253*x+(R(4001+i)-.5)*118*(.35+d);
   const z=(1-R(i+52)**.34)*(1.09+.65*d);
   drop(x,y,1+21*z**2,.64+3.42*z,-.29+.24*(R(819+i)-.5),i%4?'#b90016':'#ff1732',.36+.55*R(i+105))
 }
 for(let i=1;i<48;i++){
   let side=i%2?1:-1,x=side*(79+84*R(i+12)),y=88-.2*x+62*R(i+5);
   line(g,x,y,x+side*(17+77*R(i+2)),y-side*(9+17*R(i+33)),i%4?'#b40011':'#fa1b22',.48+1.7*R(i*20),.68);
 }
 const ink=g.createLinearGradient(-36,44,0,177);
 ink.addColorStop(0,'#ff3043');ink.addColorStop(.32,'#fb0619');ink.addColorStop(.65,'#e90114');ink.addColorStop(1,'#9d000f');
 g.save();g.translate(-99,46);g.transform(.96,-.041,-.145,.96,0,0);
 for(const paths of [chu,jue]){
   for(let [i,path] of paths.entries()){
     const p=new Path2D(path);
     g.fillStyle='#520004';g.save();g.translate(-.6,2.1);g.fill(p);g.restore();
     g.fillStyle=ink;g.fill(p);
     g.save();g.clip(p);
     for(let j=1;j<113;j++){
       let x=R(i*317+j)*120,y=R(i*45+37*j)*108;
       const vertical=paths===chu?i===3||i===0:i===4||i===1;
       let angle=vertical?1.77:i===2&&paths===chu||i===5?.46:-.23;
       drop(x,y,2+R(i*53+j)**2*12,.17+R(i*52+j)*.48,angle,j%4?'#31000a':'#fff1c9',j%4?.45+.39*R(i+j):.39)
     }
     g.restore();
   }
   g.translate(112,-3);
 }
 g.restore();
 for(const [x,y,h,r] of [[-119,133,26,1.6],[-40,132,21,1.4],[-21,134,26,2],[25,108,33,1.6],[85,121,29,2],[125,112,14,1.2],[144,115,38,1.3]]){
   let a=y+h;
   g.fillStyle='#ae0012';g.beginPath();g.moveTo(x-r*2,y);g.bezierCurveTo(x+r*.5,y+5,x-.7,a-6,x-r,a);g.lineTo(x+r,a);g.lineTo(x+r*1.4,y);g.fill();
   drop(x,a,r*1.13,r*1.85,0,'#ef021a',.98)
 }
 g.save();g.transform(1,0,-.145,1,3,0);
 g.font='900 46px '+serif;g.textBaseline='middle';g.textAlign='center';g.letterSpacing='1.8px';
 g.fillStyle='#82000e';g.fillText('Overwrite',26,198);
 g.fillStyle='#ff0d25';g.fillText('Overwrite',26,196);
 g.restore();
 for(let i=0;i<60;i++){
   const x=135+R(i+634)*65,side=i%2?1:-1;
   drop(x*side,197-.11*side*(x-132)+11*(R(i+99)-.5),1+7*R(i+8)**4,.45+1.6*R(i+557)**4,-.18,'#d0001c',.81)
 }
 for(let i=0;i<15;i++){
    let x=(R(i*79)-.5)*217;
    drop(x,215+R(i+415)*24,.5+1.05*R(i+53),.93+2.56*R(i+16),-.07,i%3?'#990014':'#ed0022',.78)
 }
 return canvas;
}
export function verdict(g,age){
 if(age<0)return;
 if(!print)print=paint();
 T(g,960,900,1+.07*Math.exp(-age*27));
 spot(g,0,-5,274,'#970010',.13+.24*Math.exp(-age*14));
 g.drawImage(print,-300,-122,600,285);
 // Wet drops continue below the impact, never a delayed second title.
 const travel=s(age/.72);
 for(let i=0;i<19;i++){
   const x=(R(i+16)-.5)*254,y=72+travel*(14+R(i+61)*55);
   g.fillStyle=i%3?'#c40111':'#ff2032';
   g.beginPath();g.ellipse(x,y,.67+R(i+55)*1.7,1.26+R(i+8)*2.91,0,0,Math.PI*2);g.fill()
 }
 g.restore()
}
