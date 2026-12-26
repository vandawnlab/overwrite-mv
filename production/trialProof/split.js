import {T,s,rect,line,star,spot,crop} from '../src/scenes/draw.js';
import {plates} from './finish.js';
import {touch as previousTouch,finish as previousFinish} from './touch.js';

// Integer exposures at 60 Hz, referenced to the fingertip click.
// Both sweeps reuse the same transform. No second copy of the character is offset.
const start=8, sweep=11, done=start+sweep, height=1080;
export const mesh=25, restore=32, encode=43, clean=47, fall=71;

// The first 12 clean frames of the old portrait now play over 24. This clock
// drives only the code sheen and rain; the hand and cursor keep real time.
export function phase(f){
 if(f<restore||f>=fall)return f;
 if(f<clean)return f+12;
 return 59+(f-clean)*.5;
}
function beam(g,left,y,progress,midpoint,half){
 const x=left?midpoint-half:midpoint,dir=left?1:-1;
 const hue=left?'#ff87c7':'#94eaff';
 T(g,x,y);
 g.scale(1,dir);
 const glow=g.createLinearGradient(0,-43,0,14);
 glow.addColorStop(0,hue+'00');glow.addColorStop(.64,hue+'39');
 glow.addColorStop(.79,hue+'8e');glow.addColorStop(1,hue+'00');
 rect(g,0,-43,half,57,glow);
 const mid=left?half:0;
 g.lineCap='butt';
 line(g,0,0,half,0,'#1c0e32',7);
 line(g,0,-1,half,-1,hue,3.7);
 line(g,0,-1,half,-1,'#fff9ff',1.8);
 line(g,0,-8,half,-8,hue,1.25,.87);
 // Twin bright leads touch once, precisely on the centre line.
 spot(g,mid,0,35,hue,.77);
 star(g,mid,0,11,'#fff5ff',1,0);
 const glint=left?half*progress:half*(1-progress);
 T(g,glint,0);g.scale(1,.048);spot(g,0,0,206,'#fff5ff',.88);g.restore();
 g.restore();
}
function dual(g,layers,f,show,x,z) {
 // Anchor the divide between her eyes, with enough coverage on both sides.
 const half=Math.ceil(886*z),midpoint=Math.round(x+886*z);
 const [negative,paint,clay]=layers;
 const u=Math.min(1,(f-start+.5)/sweep);
 const p=.62*u+.38*s(u);
 const cut=Math.round(height*p),lower=height-cut;
 // The masks are disjoint even on translucent hair and the veil.
 function band(im,x,y,h){
   if(!h)return;
   T(g);crop(g,x,y,half,h);show(im);g.restore();
 }
 band(paint,midpoint-half,0,cut);
 band(negative,midpoint-half,cut,lower);
 band(negative,midpoint,0,lower);
 band(clay,midpoint,lower,cut);
 const lo=Math.min(cut,lower),hi=height-lo;
 const split=f<done?1:1-s((f-done+1)/(mesh-done+1));
 if(split>0){
   line(g,midpoint,0,midpoint,lo,'#ffd4f0',1.7,.85*split);
   line(g,midpoint,hi,midpoint,height,'#c8ebff',1.7,.85*split);
 }
 if(f>=done)return;
 beam(g,true,cut,p,midpoint,half);beam(g,false,lower,p,midpoint,half);
 if(cut===lower){
   T(g,midpoint,cut);g.globalCompositeOperation='screen';
   spot(g,0,0,71,'#e9a6ff',.79);star(g,0,0,29,'#fffaff');
   g.restore();
 }
}
export function touch(g,art,f,x,y,z,tx,ty) {
 if(f<start || f>=restore) {
   previousTouch(g,art,phase(f),x,y,z,tx,ty);
   return;
 }
 const layers=plates(art),show=im=>g.drawImage(im,x,y,1672*z,941*z);
 if(f<mesh){dual(g,layers,f,show,x,z);return}
 // The entire wire is a single exposure. A fine white trace falls off on both sides together.
 show(layers[3]);
 if(f<mesh+3){
   T(g,0,0,1,0,[.55,.27,.12][f-mesh]);g.globalCompositeOperation='screen';
   show(layers[3]);g.restore();
 }
}
export function finish(ctx,f,tx,ty){
 if(f<start)previousFinish(ctx,[0,1,2,4,6,7,9,11][f]??f,tx,ty);
 else if(f>=restore)previousFinish(ctx,phase(f),tx,ty);
}
