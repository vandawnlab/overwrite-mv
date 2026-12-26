// Screen-space ink pass. All trajectories use the cut as their time origin,
// so a scrub or a render worker starting halfway through sees the same drops.
import {R,s,sat,TAU} from '../src/scenes/draw.js';
const {sin,cos,atan2,hypot,exp}=Math;
const ink=['#52000e','#830012','#a80013','#c60017','#ed0722','#ff2334'];

// The cut lifts fluid along two opposing fans. Each fan starts at a different
// letter, with a heavy leading jet and small satellites sharing its direction.
const fans=[
  [814,485,-455,-111,-63,19],[853,504,-396,172,-28,27],
  [941,475,-183,-246,48,17],[892,506,-128,103,25,12],
  [1131,476,237,-113,-64,22],[1202,488,474,-227,38,28],
  [1249,495,332,-43,-37,14],[1253,511,302,163,-17,15],
  [1064,511,104,101,-36,8]
];
const jets=[],beads=[];
for(let i=0;i<fans.length;i++){
  const [x,y,dx,dy,bend,width]=fans[i];
  const angle=atan2(dy,dx),length=hypot(dx,dy);
  for(let j=0;j<4;j++){
    const seed=81+i*151+j*29,r=k=>R(seed+k);
    const a=angle+(j?(r(3)-.5)*.54:0),d=length*(j?.34+.7*r(9):1);
    jets.push([x+21*r(8),y+14*r(7)-7,a,d,bend*(.41+r(1)),width*(j?.13+.44*r(6):1),r(4),seed]);
  }
  for(let j=0;j<36;j++){
    const key=906+i*1013+j*23,r=k=>R(key+k);
    const a=angle+(r(1)+r(2)-1)*.83,d=length*(.16+1.34*r(3));
    const radius=(.79+6.6*r(4)**4)*(.67+width/46);
    beads.push([x+r(5)*77-38,y+r(6)*27-13,cos(a)*d,sin(a)*d,
      radius,.07*r(7),7.7+r(8)*13,143+321*r(9),r(10),r(11),ink[1+Math.floor(5*r(14))]]);
  }
}

// A narrow ligament behind a fast droplet, rounded and heavier at the tip.
function bead(g,x,y,a,r,len,c){
  g.save();g.translate(x,y);g.rotate(a);
  g.fillStyle=c;g.beginPath();g.moveTo(-len,0);
  g.bezierCurveTo(-len*.23,.15*r,-1.6*r,1.31*r,.1*r,.86*r);
  g.bezierCurveTo(1.5*r,.68*r,1.16*r,-.87*r,.16*r,-.92*r);
  g.bezierCurveTo(-1.63*r,-1.11*r,-.19*len,-.12*r,-len,0);
  g.fill();g.restore();
}
function blot(g,x,y,size,seed){
  g.save();g.translate(x,y);g.rotate((R(seed+7)-.5)*1.5);g.scale(size,size*.67);
  g.beginPath();
  for(let j=0;j<=54;j++){
    const a=j*TAU/54,r=.79+.22*sin(3*a)+.15*sin(a*8+seed)+.7*R(seed*100+j)**6;
    g.lineTo(cos(a)*r,sin(a)*r);
  }
  g.closePath();g.fillStyle=ink[1+seed%3];g.fill();
  g.beginPath();g.ellipse(.17,-.22,.54,.19,-.14,3.4,5.1);
  g.lineWidth=.055;g.strokeStyle='#ff334865';g.stroke();g.restore();
}

export function splatter(g,age){
  if(age<0)return;
  g.save();
  const alpha=g.globalAlpha;
  for(const [x,y,a,d,b,w,k,seed] of jets){
    const t=age+.014-k*.024;if(t<0)continue;
    const reach=1-exp(-t*(12+6*k)),loss=s((t-.095)/.78),l=d*reach*(1-.32*loss);
    const girth=w*(1-.62*loss),dy=b*reach;
    g.save();g.translate(x,y);g.rotate(a);
    g.globalAlpha=alpha*(.94-.39*loss);
    g.beginPath();g.moveTo(0,0);
    // Two independent ragged edges, tapering into small rivulets.
    for(const side of [1,-1]){
      for(let j=0;j<=34;j++){
        const p=side===1?j/34:1-j/34;
        const thick=girth*(.05+1.2*(1-p)**2)*(.52+.48*sin(p*13+k*6)**2+R(seed+j*side)**6);
        const y=dy*p*(1-p)*2+side*thick;
        g.lineTo(l*p,y);
      }
    }
    g.closePath();g.fillStyle=ink[1+seed%3];g.fill();
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.38*l,dy,l,0);
    g.lineWidth=.62+girth*.082;g.strokeStyle=ink[4];g.stroke();
    if(l>3)blot(g,l,0,.3*girth+1,seed);
    g.restore();
  }
  // Small, irregular pools stick to the plane; only a few run vertically.
  for(let i=0;i<47;i++){
    const n=1801+i*12,r=k=>R(n+k);
    const [x,y,dx,dy]=fans[i%fans.length],z=.07+.62*r(4);
    const t=age+.01-.17*z;if(t<0)continue;
    const X=x+dx*z+r(3)*22,Y=y+dy*z+45*r(5)-22;
    const radius=(1-exp(-t*35))*(2+19*r(6)**3);
    g.globalAlpha=alpha*(.82-.31*s(t/.81));blot(g,X,Y,radius,n);
    if(i%5===1){
      const p=sat((t-.092-r(7)*.23)/1.35);
      if(p>0){
        const l=(35+121*r(8))*p**1.52,w=1.6+3.6*r(9);
        g.beginPath();g.moveTo(X,Y);
        g.bezierCurveTo(X+2,Y+l*.4,X-1.5,Y+l*.75,X,Y+l);
        g.lineWidth=w*.67;g.strokeStyle=ink[3];g.stroke();
        bead(g,X,Y+l,Math.PI/2,w,2.4*w,ink[3]);
      }
    }
  }
  for(const [x,y,dx,dy,r,delay,drag,gravity,stick,phase,c] of beads){
    const t=age-delay+.014;if(t<=0)continue;
    const film=stick<.43,flight=film?Math.min(t,.095+.12*phase):t;
    const e=exp(-drag*flight);
    const X=x+dx*(1-e),Y=y+dy*(1-e)+gravity*flight*flight;
    const vx=dx*drag*e,vy=dy*drag*e+2*gravity*flight;
    const opacity=film?1-.56*s((t-.22)/.55):(1-s((t-.33)/(.48+.43*phase)));
    if(opacity<.015||Y>855||X<0||X>1920)continue;
    g.globalAlpha=alpha*opacity*(1-s((Y-739)/116));
    const len=1.35*r+(film?1.6*r:0)+Math.min(88,hypot(vx,vy)*.009)*(film?1-s((t-.09)/.12):1);
    bead(g,X,Y,atan2(vy,vx),r,len,c);
  }
  g.restore();
}
