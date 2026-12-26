import {P,TAU,O,S,D,H,END,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {noise,erode,gate} from './noise.js';
import {orchid,wheat,lilac,sky,soft,bg,tag,write,bracket,wordBar,sprout,orbit,petal,glyphs,flood} from './signals.js';

// Segmented hard edges travel toward an iris on the rhythm of the call loop.
export function jaws(g,x,y,t,intensity,rad=117,seed=0,alpha=1){
 let k=sat(intensity);if(k<.001)return;
 T(g,x,y,1,0,alpha);
 for(let i=0;i<50;i++){
  let h=R(600+i+seed),w=R(237+i),b=i*TAU/50+sin(t*.46+i)*.018;
  let offset=sin(t*3.5+i)*17;
  let reach=(1-k)*(i%3===0?880:1310)+rad+60*w+133*h+offset;
  let width=13+76*pow(R(i*83),2),edge=i%3===0;
  T(g,0,0,1,b);
  g.translate(reach,0);
  const l=width*.39;
  path(g,'M0 0 L68 '+(-l)+' L144 '+(-l)+' L199 '+(-width)+' L1531 '+(-width*1.54)+' L1613 '+(width*1.3)+' L214 '+width+' L150 '+l+' L97 '+l+'Z','#08020b',i%3?'#7c111f':'#ee1227',1.7);
  path(g,'M3 0 L154 '+(l*.65)+' L210 '+(.76*width)+' L620 '+(.82*width)+' L173 0 Z',i%3?'#470917':'#99031d');
  line(g,4,0,375,0,i%4===0?'#ff6860':'#ce0718',2.15);
  if(edge){
   line(g,15,-10,162,-10,'#fa4f3c',1.2);
   line(g,47,-17,258,-17,'#aa0a21',2);
   for(let j=0;j<17;j++)rect(g,183+20*j,-l,5,j%4===0?-16:-7,hot,.66);
   if(i%2===0)spot(g,7,0,72,'#ff081b',.33)
  }
  if(width>32){
   let idx=R(i)*144+71*t;
   txt(g,'0x'+((floor(idx)*419021)>>>0).toString(16).toUpperCase()+' // '+(i%2?'STACK UNDERFLOW':'WRITE FAILED'),248,-15,16,'#ff2741',mono,700,'left',.67,1)
  }
  g.restore()
 }
 g.restore()
}
export function tendrils(g,t,x,y,k,r=115){
 if(k<=0)return;
 T(g,x,y,1,t*.08,s(k*4));
 for(let i=0;i<17;i++){
  let a=TAU*i/17;
  let edge=r+(1-sat(k))*1190+R(10+i)*172+12*sin(t*5+i);
  T(g,0,0,1,a);g.translate(edge,0);
  let amp=30+R(i)*110;
  function pt(j){let x=j*37,y=(sin(i+t*1.86+j*.29)*amp+24*sin(t*4.7+j))*sat(j/8);return [x,y]}
  g.beginPath();for(let j=0;j<45;j++)g.lineTo(...pt(j));
  g.strokeStyle='#13010f';g.lineWidth=17;g.stroke();g.strokeStyle='#e51122';g.lineWidth=2.5;g.stroke();
  for(let j=1;j<27;j+=3){
   let [x1,y1]=pt(j),[x2,y2]=pt(j+1);T(g,x1,y1,1,Math.atan2(y2-y1,x2-x1));
   rect(g,-14,-8,27,16,'#490012');rect(g,-8,-3,13,6,hot);g.restore()
  }
  star(g,0,0,19,hot);g.restore()
 }
 g.restore()
}
export function spiral(g,t,x,y,k){
 T(g,x,y,1,0,k);
 for(let i=0;i<12;i++){
  let p=(i/12+t*.27)%1,r=130+1270*p*p;
  T(g,0,0,1,t*.28+i*1.04,sin(PI*p));
  ring(g,0,0,r,hot,1.8,.54,.1,3.6);
  for(let j=0;j<24;j++){
   g.rotate(PI/12);let word=j%4?'0x'+floor(R(i+j)*256).toString(16):'ERR';
   txt(g,word,0,-r,11+28*p,j%4?'#ff3655':'#ffb5ac',mono,700,'center')
  }
  g.restore()
 }
 g.restore()
}
