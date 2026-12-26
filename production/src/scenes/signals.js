import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {noise,erode,gate} from './noise.js';
export const orchid='#b7a2ff',wheat='#ffcf94',lilac='#8276ab',sky='#141125',soft='#edb1d0';
export function bg(g,t,shift=0,A=0){
 rect(g,0,0,1920,1080,sky);
 spot(g,680+shift,453,1166,A?'#57102b':'#573160',.64);
 spot(g,1310-shift,770,950,A?'#a22030':'#242a60',.48);
 dust(g,t,114,A?hot:pink,.62)
}
export function tag(g,t,x,y,c=blue,b=0){
 T(g,x,y,1,0,1);star(g,0,0,13,c,1,b);txt(g,t,28,0,24,c,mono,700,'left',1,2);g.restore()
}
export function write(g,t,x,y,n,c=cream,face=serif,b=900,k=1,caret=0){
 let a=t.slice(0,floor((t.length+.8)*sat(k)));
 txt(g,a,x,y,n,c,face,b);
 const w=g.measureText(a).width;
 if(k>=0&&(k<1||caret))rect(g,x+w+5,y-n*.38,3.7,n*.79,c);
 return w
}
export function bracket(g,x,y,w,h,col=cream,k=1,d=24){
 for(let i=0;i<4;i++){let a=i%2?-1:1,b=i<2?1:-1,X=i%2?x+w:x,Y=i<2?y:y+h;
 line(g,X,Y,X+a*d,Y,col,2.4,k);line(g,X,Y,X,Y+b*d,col,2.4,k)}
}
export function wordBar(g,x,y,msg,col,bg,alpha=1,w=0,n=32){
 T(g,x,y,1,0,alpha);g.font='800 '+n+'px '+mono;
 let W=w||g.measureText(msg).width+39;
 rect(g,-W/2,-n*.87,W,n*1.74,bg);txt(g,msg,0,0,n,col,mono,800,'center');g.restore()
}
export function sprout(g,x,y,r,t,col,alpha=1){
 T(g,x,y,r/56,t,alpha);
 for(let j=0;j<6;j++){
  g.rotate(PI/3);path(g,'M0 -4 C-9 -19 -24 -35 -3 -54 Q0 -56 4 -50 C19 -33 14 -17 0 -4Z',j%2===0?col:cream);
  line(g,0,-9,1,-41,'#ab567c',1.1,.72)
 }
 star(g,0,0,13,wheat);g.restore()
}
export function orbit(g,t,x,y,r,col=pink,a=1){
 T(g,x,y,r/380,t*.074,a);
 for(let j=0;j<2;j++){ring(g,0,0,375+j*12,col,1.15,.66);ring(g,0,0,381,col,3,.44,j*PI,j*PI+2.2)}
 for(let i=0;i<120;i++){
  g.rotate(TAU/120);let m=i%10===0;
  line(g,0,-392,0,m?-419:-397,col,m?2:1,m?.88:.6);
  if(m)star(g,0,-380,11,cream);
 }
 g.restore()
}
export function petal(g,t,N=42,ox=0,k=1){
 for(let i=0;i<N;i++){
   let d=R(i*19),x=((R(i*21)*2350+ox+t*(124+d*152))%2350)-190,y=(1320*R(i*72)+t*(37+85*d))%1320-134+54*sin(t*1.54+i);
   T(g,x,y,.16+d*d*.6,t*(.5+d)+i,(.41+.56*R(i*52))*k);g.scale(.26+.84*abs(cos(t*1.7+i)),1);
   path(g,'M0 0 Q-21 -21 -5 -44 Q8 -39 9 -29 Q14 -14 0 0',i%3===0?pink:cream);g.restore()
 }
}
let alphabet='0x1A#<>!?$%[8].:;+=@/{}1010love.Cyrene()';
const atlases=new Map();
export function glyphs(pic,mode='rose'){
 const name=pic.src+mode;if(atlases.has(name))return atlases.get(name);
 // Rasterize the program as a silhouette using the local portrait as a density map.
 const canvas=Object.assign(document.createElement('canvas'),{width:2380,height:1344});
 const g=canvas.getContext('2d'),w=238,h=84;
 const data=Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d',{willReadFrequently:true});
 data.drawImage(pic,0,0,w,h);const d=data.getImageData(0,0,w,h).data;
 g.textBaseline='middle';g.font='800 16.5px '+mono;
 let colors=mode==='red'?['#5f0116','#af0517','#f00222','#ff3f63','#ff9986','#fffde0']:['#392c56','#6d4fa8','#d565a5','#ff99b6','#ffd6d9','#fffdf3'];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let i=(y*w+x)*4;if(d[i+3]<95)continue;
  let q=(.2*d[i]+.65*d[i+1]+.15*d[i+2])/255;
  let level=min(5,floor(q*q*6.2));
  if(mode==='red'&&R(i)>q+.37)continue;
  g.fillStyle=colors[level];g.globalAlpha=sat(.2+q*.93);
  const row=alphabet[(x+y*29+floor(R(y)*8))%alphabet.length];
  g.fillText(R(i)<.23&&q>.75?'#':row,x*10,y*16+8);
 }
 atlases.set(name,canvas);return canvas
}
export function flood(g,t,M,x,y,k,col,scale=1){
 for(let i=0;i<M;i++){
  let j=t*(.35+.54*R(i))+R(i*277),q=j-floor(j),b=TAU*R(i*261),r=32+1350*q*q;
  let X=x+r*cos(b)*1.48,Y=y+r*sin(b);
  let a=sin(PI*q)*k;
  if(i%5)line(g,X,Y,x+(r+q*q*161)*cos(b)*1.48,y+(r+q*q*161)*sin(b),col,1.5*q*scale,a*.6);
  else txt(g,['0xE','1','null','ERR','101','{}','??'][i%7],X,Y,11+28*q*scale,col,mono,700,'center',a)
 }
}
