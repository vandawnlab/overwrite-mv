import {T,s,sat,min,max,sin,cos,exp,line,rect,star,spot,txt,mono} from '../src/scenes/draw.js';
import {plates} from './finish.js';
import {fault} from './fault.js';
import {loadCode,code,rain} from './code.js';

function scan(g,old,next,f,start,x,y,z){
 const show=im=>g.drawImage(im,x,y,1672*z,941*z);
 if(f<start){show(old);return}
 if(f>=start+7){show(next);return}
 const cut=1080-1120*(f-start+.6)/7;
 T(g);g.beginPath();g.rect(0,0,1920,cut);g.clip();show(old);g.restore();
 T(g);g.beginPath();g.rect(0,cut,1920,1080-cut);g.clip();show(next);g.restore();
 const l=g.createLinearGradient(0,cut-36,0,cut+18);
 l.addColorStop(0,'#edc3ff00');l.addColorStop(.585,'#ebc7ff6b');
 l.addColorStop(.68,'#f6edffbd');l.addColorStop(1,'#eabaff00');
 rect(g,0,cut-36,1920,54,l);
 line(g,0,cut,1920,cut,'#160c37',6);
 line(g,0,cut+2,1920,cut+2,'#ffdfff',2.2);
 line(g,0,cut-7,1920,cut-7,'#a381fb',1.1);
}
export function touch(g,art,F,x,y,z,tip,ty){
 if(F<0 || (F>=44 && F<55)){
   g.drawImage(art,x,y,1672*z,941*z);
   return
 }
 if(F<44){
   const [neg,paint,clay,wire]=plates(art);
   if(F<17)scan(g,neg,paint,F,9,x,y,z);
   else if(F<30)scan(g,paint,clay,F,21,x,y,z);
   else scan(g,clay,wire,F,33,x,y,z);
   return
 }
 loadCode(art);
 const cover=s((F-54)/3);
 rain(g,F,cover*(1-s((F-91)/16)));
 if(F<57){T(g,0,0,1,0,1-cover);g.drawImage(art,x,y,1672*z,941*z);g.restore()}
 T(g,0,0,1,0,cover);
 code(g,art,F,x,y,z);
 g.restore()
}
export function finish(ctx,F,x,y) {
 const g=ctx.g;
 if(F<0)return;
 if(F<12){
   ctx.fx.glitch=.11*(1-s(F/11));ctx.fx.shake=[sin(37*F+2)*13,cos(F*15)*7].map(n=>n*(1-s(F/11)));
   ctx.fx.rgbSplit=2*(1-s(F/12));
   fault(g,F,x,y)
 }else if(F>=44&&F<51){
   spot(g,x,y,101,'#ffd9f9',.47*(1-s((F-44)/6)));
 }else if(F>=51&&F<59){
   const k=F-51;
   ctx.fx.glitch=.45*(1-s(k/8));ctx.fx.rgbSplit=4.2*(1-s(k/8));
   fault(g,[2,0,4,1,3,6,7,10][k],x,y)
 }
 if(F>=55){
   const a=s((F-55)/4)*(1-s((F-87)/14));
   T(g,0,0,1,0,a);
   rect(g,1270,96,475,47,'#0d0a1c',.82);
   txt(g,'02   /   DISCONNECTED',1283,120,26,'#ffaae5',mono,700);
   line(g,1273,154,1749,154,'#bdb0ff',1,.7);
   txt(g,'U+6614    U+6D9F       209 × 105',1283,177,21,'#c4b7ff',mono,500);
   g.restore();
 }
}
