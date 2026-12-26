import {TAU,PI,T,L,E,s,sat,R,max,min,abs,sin,cos,exp,floor,ring,line,spot,star,path,blue,pink,cream} from '../src/scenes/draw.js';
import {heart,grad} from './botany.js';
const gold=['#be4c30','#ffaa39','#ffe88b','#fffbe2','#aafcff'];
const citrus=['#ab0831','#ff3b18','#ffad33','#fff7ad','#ff767c'];
const cubic=(x,a,b,c,u)=>x*(1-u)**3+3*a*(1-u)**2*u+3*b*(1-u)*u*u+c*u*u*u;
const bell=(v,c,w)=>exp(-(((v-c)/w)**2));
// Surface tension rounds the leading end of the jet while small beads split off.
function drop(g,x,y,r,angle,aspect,col,alpha=1){
 if(r<.16||alpha<=0)return;
 T(g,x,y,r/10,angle,alpha);g.scale(aspect,1);
 const gel=grad(g,0,-11,0,11,col[3],col[2],col[1],col[0]);
 path(g,'M-15 0 C-6 -7 0 -10 5 -9 Q14 -8 14 0 Q14 9 4 9 C-2 9 -7 4 -15 0Z',gel,col[2],1.5);
 path(g,'M-9 -1 Q1 -9 8 -5 Q1 -5 -9 -1',col[3]);ring(g,8,3,1.7,col[3],0,.88);
 g.restore();
}
function ribbon(g,arr,shift,base,fill,a){
 if(a<=.002||arr.length<2)return;
 T(g,0,0,1,0,a);
 g.beginPath();
 for(const p of arr)g.lineTo(p.x+p.nx*(shift+base)*p.w,p.y+p.ny*(shift+base)*p.w);
 for(let j=arr.length-1;j>=0;j--){
  const p=arr[j];g.lineTo(p.x+p.nx*(shift-base)*p.w,p.y+p.ny*(shift-base)*p.w);
 }
 g.closePath();g.fillStyle=fill;g.fill();g.restore()
}
function pour(g,id,src,tx,ty,m,d,t){
 const up=src.side<0,phi=(up?0:3.4)+.47*id,T0=up?.33:.418;
 const b=d-T0;
 if(b<-.091||b>1.67)return;
 const col=id?citrus:gold;
 const Bx=src.x+m*(up?28:61),By=src.y+(up?292:194);
 const Cx=tx-m*(up?309:245),Cy=up?620:879;
 function curve(p){
   const v=p*p*(3-2*p),cut=sin(PI*p);
   const a=20*p-8.8*b+phi;
   const x=cubic(src.x,Bx,Cx,tx,p)+m*cut*(6*cos(a)+3*sin(1.4*a));
   const y=cubic(src.y,By,Cy,ty,p)+cut*(9*sin(.67*a)+5*p*cos(1.7*a));
   return {x,y};
 }
 const start=s((b+.09)/.155),end=1-s((b-.798)/.275),flow=start*end;
 const leading=sat(b/.87),trailing=sat((b-.857)/.59);
 const reach=min(leading,.59+.082*sin(b*10+phi)+.052*sin(b*23));
 const r0=up?14:11,angle=up?1.38:1.19;
 // A reflective swelling at the pulp becomes a continuous pour, then droplets.
 if(flow>0){
  spot(g,src.x,src.y,78,col[1],flow*.65);
  for(let i=0;i<7;i++){
   const dx=(R(i+8)-.56)*49,dy=(R(i+14)-.49)*35;
   ring(g,src.x+dx,src.y+dy,flow*(1.5+3*R(i*88)),col[3],0,.92);
  }
  drop(g,src.x,src.y,flow*(r0+3+2*sin(15*t)),m>0?angle:PI-angle,.93,col);
 }
 if(reach>trailing){
  const arr=[];
  for(let k=0;k<=90;k++){
    const p=L(trailing,reach,k/90),point=curve(p),next=curve(p+.002);
    const dx=next.x-point.x,dy=next.y-point.y,n=Math.hypot(dx,dy)||1;
    const w=(r0*(1-.94*p))*(.94+.16*sin(53*p-b*37+phi)+.11*cos(27*p-b*20))+
          5*bell(p,.18+.11*sin(b*5),.041);
    const tail=s((reach-p)/.123),head=trailing>0?s((p-trailing)/.105):end+(1-end)*s(p/.135);
    arr.push({...point,p,w:w*(.20+.80*tail)*head*start,nx:-dy/n*m,ny:dx/n*m});
  }
  const a=1-s((b-1.01)/.31);
  T(g);g.globalCompositeOperation='screen';ribbon(g,arr,0,2.16,col[1],.12*a);g.restore();
  ribbon(g,arr,0,1.09,col[0],.85*a);
  ribbon(g,arr,-.04,.94,col[1],.96*a);
  ribbon(g,arr,-.26,.62,col[2],.97*a);
  ribbon(g,arr,-.49,.22,col[3],.99*a);
  ribbon(g,arr,.76,.083,col[3],.85*a);
  for(let j=0;j<arr.length;j+=7){
    const pt=arr[j];spot(g,pt.x,pt.y,pt.w*2.9,col[2],.21*a)
  }
  if(reach===leading){
   const pt=arr[arr.length-1];
   drop(g,pt.x,pt.y,11+3*sin(b*12),Math.atan2(-pt.nx*m,pt.ny*m),1.32,col,a);
  }
 }
 // Fast and slow parcels share the two changing attachment points. The
 // liquid stretches into illuminated seeds and a few of the original hearts.
 for(let j=0;j<43;j++){
  const n=j+61*(up?1:2);
  const age=(b-j*.0204)/(j===0?.87:.69+.236*R(n*103));
  if(age<=0||age>=1)continue;
  const p=age*(.70+.30*age),q=curve(p);
  const dx=m*sin(PI*p)*(R(78*n)-.5)*(22+63*p);
  const dy=sin(PI*p)*(R(24*n)-.52)*(33+75*p);
  const x=q.x+dx,y=q.y+dy;
  const next=curve(p+.005),theta=Math.atan2(next.y-q.y,next.x-q.x);
  const roll=sin(PI*p),alpha=s(p/.104)*(1-s((p-.94)/.06));
  const bead=(4.7+6.8*R(n*119))*alpha;
  if(p>.37){
   const trail=[];
   for(let h=0;h<=8;h++)trail.push(curve(p-h*(.0021+.004*R(n))));
   for(let h=1;h<=8;h++){
    const a=trail[h-1],c=trail[h];
    line(g,a.x+dx,a.y+dy,c.x+dx,c.y+dy,j%6?col[2]:col[4],(1-h/10)*bead*.53,.62*(1-h/10)*alpha)
   }
  }
  spot(g,x,y,bead*3.4,j%6===1?col[4]:col[2],.38*alpha);
  if(j%9===1&&p>.48)heart(g,x,y,bead*.041,pink);
  else if(j%6===0&&p>.36)star(g,x,y,bead*1.38,col[3],alpha,.6*p);
  else drop(g,x,y,bead*.82,theta,.9+.44*p,col,.94*alpha);
 }
 // Drops that escape the pull continue to accelerate downward.
 for(let i=0;i<18;i++){
  const n=i*73+27+id*17;
  const age=b-i*.049;
  if(age<0||age>.62)continue;
  const hw=age/.62,amp=sin(PI*hw);
  const vx=(R(n*11)-.46)*256,vy=-51+154*R(n*5);
  const x=src.x+m*(vx*age+97*age*age),y=src.y+age*(vy+539*age);
  drop(g,x,y,amp*(3+4*R(n*9)),Math.atan2(vy+1078*age,m*(vx+194*age)),.81+hw*.33,col,.92*amp);
 }
}
export function flow(g,id,d,t,roots,tx,ty,m){
 if(d<.15)return;
 const col=id?citrus:gold;
 for(const pt of roots)pour(g,id,pt,tx,ty,m,d,t);
 const lit=s((d-1.024)/.188)*(1-s((d-1.82)/.207));
 if(lit>0){
  T(g,tx,ty,1,0,lit);g.globalCompositeOperation='screen';
  spot(g,0,0,94,col[1],.49);spot(g,0,0,49,col[2],.78);
  star(g,0,0,22+6*sin(28*t),col[3],.97,.3);
  for(let i=0;i<15;i++){
    let p=(d*2.25+R(i*3))%1,r=19+63*p;
    const x=r*cos(i*24+p),y=r*sin(i*24+p);
    star(g,x,y,1+6*R(i*11),col[3],sin(p*PI),p*.55)
  }
  g.restore()
 }
}
