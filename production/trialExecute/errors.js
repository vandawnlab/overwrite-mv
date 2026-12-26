import {PI,T,mono,cos,sin,abs,sat,s,L,E,R,floor,max,min,rect,spot,line,txt} from '../src/scenes/draw.js';
export const black='#0b030f',rose='#ff9fbf',blood='#ff1028',scar='#810215',ice='#a1f9ff',gold='#ffcd62';
export function plane(w=1920,h=1080){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
export function blit(g,img,x=0,y=0,alpha=1){
 if(alpha<=0)return;
 const a=g.globalAlpha;g.globalAlpha*=sat(alpha);g.drawImage(img,x,y);g.globalAlpha=a;
}
export const pulse=(d,c,w)=>Math.exp(-(((d-c)/w)**2));
export function band(g,img,x,y,w,h,dx,dy,a=1){
 const old=g.globalAlpha;g.globalAlpha*=sat(a);
 g.drawImage(img,x,y,w,h,x+dx,y+dy,w,h);
 g.globalAlpha=old;
}
export function glyphs(i,n){
 const chars="1000/01_101≠00F?/0110x#=1";let word="";
 for(let j=0;j<n;j++)word+=chars[floor(R((i+3)*911+j*17)*chars.length)];
 return word;
}
// Separate data registers for the button and the portrait. No full-frame strobe.
export function data(g,k,x,y,len,h,alpha,red=true){
 T(g,x,y,1,0,alpha);const r=i=>R(781*k+i);
 const base=red?blood:'#eaa4e5',under=red?black:'#23122e';
 if(r(5)>.26){
  rect(g,0,0,len,h,r(2)>.14?under:base,.93);
  if(r(31)>.47)rect(g,-18,-1,len+26,1.4,base,.82);
  if(r(33)>.61)rect(g,len+3,0,5+r(25)*16,h,base,.98);
  if(h>9)txt(g,glyphs(k,floor(len/(h*.51))),4,h*.52,h*.84,r(2)>.14?(r(3)>.77?'#fff1eb':base):under,mono,800,'left',.96);
 }else{
  rect(g,-3,0,len,2,base,.96);rect(g,len*.24,3,len*.5,3,under,.92)
 }
 g.restore();
}
