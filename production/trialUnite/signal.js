import {P,R,s,E,T,PI,TAU,sat,sin,cos,star,rect,ring,spot,txt,mono} from '../src/scenes/draw.js';
import {ribbon} from './ribbon.js';
import {layer} from './plates.js';
let temp,red,ash;
const W=804,H=474;
// The four breaks are local to the loop. Keep the drawing and the lyric still.
const strikes=[56.115,57.12,57.65,58.343];
function band(g,img,y,h,dx=0,dy=0){
 g.drawImage(img,0,2*y+H,2*W,2*h,-W/2+dx,y+dy,W,h);
}
function stamp(c,tex,color){
 const m=c.getContext('2d');m.clearRect(0,0,W*2,H*2);
 m.drawImage(tex,0,0);m.globalCompositeOperation='source-in';
 m.fillStyle=color;m.fillRect(0,0,W*2,H*2);
 m.globalCompositeOperation='source-over';
}
function scrambled(g,tex,track,k,index){
 if(!red){red=layer(2*W,2*H);ash=layer(2*W,2*H)}
 stamp(red,tex,'#ff122b');stamp(ash,tex,'#0b000a');
 const seed=index*661+Math.floor(k*6)*459,rand=i=>R(seed+i*37);
 const peak=.47+.53*sin(k*PI);
 const direction=index%2?-1:1;
 // Misregistered vermilion edges against black, followed by mixed horizontal slices.
 g.drawImage(red,-W/2-5,-H/2+1,W,H);
 g.drawImage(red,-W/2+4,-H/2-3,W,H);
 g.drawImage(ash,-W/2,-H/2,W,H);
 for(let i=0,y=-147;y<149;i++){
  const h=2+Math.floor(rand(2*i)*13),dx=(rand(i+555)-.5)*peak*(i%6===4?151:42);
  band(g,i%5===1?tex:i%5===2?ash:red,y,h,dx*direction);
  if(i%3===1)band(g,ash,y+.5,h*.66,dx*direction+2);
  y+=h;
 }
 for(let i=0;i<32;i++){
  const [x,y]=track(rand(i*61+10)),len=25+rand(i*8+3)*115;
  const left=x-len*(.15+.68*rand(i*93)),h=2+rand(140+i)*11;
  rect(g,left,y-2,len,h,i%3?'#130308':'#b80719',.60+.38*rand(i+166));
  if(i%4===0)rect(g,left-10,y-4,len+38,.8,'#ff4451',.91);
  if(i%3===1){
    let str='';const chars='1101010X0#0∕1∑?';
    for(let j=0;j<len/6;j++)str+=chars[Math.floor(rand(j*109+i*17)*chars.length)];
    txt(g,str,left+1,y+h*.5-2,9.8,i%2?'#ff5060':'#ffbdc9',mono,700,'left',.92);
  }
 }
}
function clean(g,tex,track,phase,t,light){
 T(g);g.globalCompositeOperation='screen';
 for(let i=0;i<55;i++){
   const q=i/55,[x,y,z]=track(q);
   spot(g,x,y,82+z*.07,sin(TAU*(q-phase))>0?'#fa219f':'#278cff',.135);
 }
 spot(g,0,0,281,'#7059ff',.25);
 g.restore();
 g.drawImage(tex,-W/2,-H/2,W,H);
 T(g);g.globalCompositeOperation='screen';
 for(let i=0;i<2;i++){
   const q=phase+i*.5,[x,y,z]=track(q),c=i?'#83eaff':'#ff79ce';
   const zvis=1-(1-s((Math.hypot(x,y)-19)/63))*(1-s((z+2)/35));
   T(g,0,0,1,0,zvis);
   spot(g,x,y,77,c,.57);spot(g,x,y,32,'#fff5fe',.85);
   star(g,x,y,16+5*cos(t*6),'#fffafc',1,.09*sin(t*3));
   for(let j=1;j<54;j++){
     const p=(R(j*134+i*8)+t*.82)%1,[sx,sy]=track(q-.26*p);
     const u=sx+(R(j*55)-.5)*93*p,v=sy+(R(j*6)-.61)*119*p;
     ring(g,u,v,.44+R(j+175)*1.1,c,0,sin(p*PI)*.91);
     if(j%5===0)star(g,u,v,1+4*R(j*4),'#ffefff',sin(p*PI),.2);
   }
   g.restore();
 }
 const [x,y]=track(.002);
 spot(g,x,y,74,'#ff85cd',light*.9);
 T(g,x,y,1,0,light);g.scale(1,.08);spot(g,0,0,331,'#ffeaff',.84);g.restore();
 star(g,x,y,17+light*12,'#fff4ff',light);
 g.restore();
}
export function signal(g,t){
 const u=t-58.343,index=strikes.findIndex(h=>t>=h-.060&&t<h+.090);
 if(index===-1&&u<0)return;
 const {tex,track,phase}=ribbon(t);
 if(index!==-1){
   const k=sat((t-strikes[index]+.060)/.150);
   T(g,960,[721,696,604,456][index],[1.33,1.58,1.84,2.40][index]*(1+.046*sin(k*PI)),0,Math.min(1,.54+sin(k*PI)));
   for(let j=0;j<28;j++){const [x,y]=track(j/28);spot(g,x,y,68,'#cb001f',.31)}
   scrambled(g,tex,track,k,index);
   g.restore();
   if(index<3||k<.76)return;
 }
 if(u<0)return;
 const a=s((u-.054)/.054),k=E((u-.036)/.45);
 T(g,960,456,2.34+.18*k+.048*sin(PI*k),0,a);
 clean(g,tex,track,phase,t,.48+.52*Math.exp(-7*Math.max(0,u-.09)));
 g.restore();
}
