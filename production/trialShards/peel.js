// Original botanical plates from src/scenes/objects.js. The new faces are drawn separately.
import {P,TAU,PI,cream,hot,pink,dark,blue,mono,serif,sans,R,sat,s,E,L,T,rect,spot,ring,star,line,path,txt,crop,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor,sqrt} from '../src/scenes/draw.js';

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
   for(let j=0;j<14;j++){
    T(g,-156+j*11,212-j*2,1,-.36-j*.023);line(g,0,-22,0,-2,'#ebb2fb',2,.5);g.restore()
   }
 }else{
   path(g,tom,grad(g,-142,-163,25,229,'#ffbf79','#ff7151','#ce2452','#811238'),cream,4.6);
   path(g,'M-204 -68 Q-183 -173 -71 -165 Q-155 -148 -204 -68',cream);
   ring(g,-205,-43,9,cream,0);
   path(g,'M-159 123 Q-12 237 148 105 Q199 49 225 -18 Q191 155 36 185 Q-62 204 -159 123','#9e153e');
 }g.restore();
 if(scan<.995&&scan>.001){
  line(g,-332,y,332,y,blue,3.3);star(g,300,y,20,cream);
 }
}
function glint(g,x,y,k,t){
 if(k<.001)return;
 spot(g,x,y,114*k,pink,.63);spot(g,x,y,58*k,cream,.78);
 star(g,x,y,34*k,cream,1,.17*sin(4*t));
 star(g,x,y,17*k,blue,.89,.778);
}
export {sky,boiler,vegetable,aub,tom,grad,heart,glint};

export function leaves(g,id,u=1.6,v=0){ if(id){
   T(g,0,-172,1-.35*v,.12*sin(u),1-v);
   path(g,'M-3 -14 Q-32 -28 -18 -96 L6 -103 Q-2 -55 20 -17 L113 -46 L54 -4 L151 49 L28 17 L-7 107 L-29 15 L-145 49 L-51 -3 L-103 -52 Z',grad(g,0,-100,14,65,'#b6edab','#419476','#224142'),mint,3);
   line(g,0,0,-6,76,mint,2);line(g,0,0,-101,32,mint,2);line(g,0,0,108,30,mint,2);
   g.restore();

}else{
   path(g,bell,grad(g,83,-300,121,-101,'#b4edae','#5eaba2','#195156'),mint,3.8);
   path(g,'M11 -155 Q80 -223 105 -216 L106 -131 L119 -208 Q167 -179 183 -111 Q167 -194 118 -230 Q72 -230 11 -155',mint);

}}
