// All distances in 1920x1080 shot coordinates. x=0 along each strand is
// the needle. The packets move inward regardless of the camera orientation.
import {R,s,sat,spot,mono,TAU} from '../src/scenes/draw.js';
const {sin,cos,floor,ceil,exp,abs,min,max,atan2,hypot}=Math;
const STEP=8, cells=64, tw=96, th=44;
let letters;
function atlas(){
  if(letters)return letters;
  const c=document.createElement('canvas');
  c.width=8*tw;c.height=32*th;
  const a=c.getContext('2d');
  a.font='bold 34px '+mono+',Consolas,monospace';
  a.textAlign='center';a.textBaseline='middle';
  const palette=['#d40826','#ff1030','#ff5763','#ffe0c6'];
  for(let i=0;i<cells;i++){
    const str=i%7===0?['0xE4','KILL','0xFF','NULL','0x16','0x00','HALT','0xF1','0x13','0x9A'][i/7]:
      (i%5===0?floor(R(i*37)*65536).toString(16).padStart(4,'0').toUpperCase():floor(R(i*43+5)*16).toString(2).padStart(4,'0'));
    for(let j=0;j<4;j++){
      a.fillStyle=palette[j];a.fillText(str,tw*(i%8+.5),th*(8*j+floor(i/8)+.5),tw-5);
    }
  }
  letters=c;
  return c;
}
function colour(g,reach,list){
  const f=g.createLinearGradient(0,0,reach,0);
  for(let j=0;j<list.length;j+=2)f.addColorStop(list[j],list[j+1]);
  return f;
}
// Fixed seeds keep the same arms and barbs alive across edits. The large
// foreground limbs peak on separate pulses, with two beats of recoil.
const limbs=Array.from({length:17},(_,i)=>{
  const seed=i*6971+79,z=[.84,.31,.67,.20,.46,1,.37,.66,.24,.9,.45,.79,.28,.56,1,.27,.62][i];
  return {i,seed,z,angle:TAU*(i+.36*(R(seed)-.5))/17,
    phase:TAU*R(seed+1),wave:TAU*R(seed+2),dir:i%2?1:-1,
    bend:(78+66*R(seed+4))*(.79+.25*z),period:126+64*R(seed+8),
    strike:floor(R(seed+11)*4)+.17*R(seed+13),
    offset:24+R(seed+12)*97,width:10+z*z*49+z*17,
    spikes:Array.from({length:7},(_,j)=>[136+188*j+96*R(j+seed),j%2?-1:1,.48+.51*R(seed+j*3)]),
    lanes:Array.from({length:9},(_,j)=>[R(seed+j*7)*32,158+R(seed+j*13)*211,TAU*R(seed+j*17)])};
}).sort((a,b)=>a.z-b.z);

function strand(g,t,b,force,travel,screen){
  const {z,seed,dir,width,period,bend,wave,phase}=b;
  const count=max(2,ceil(screen/STEP)),yy=new Float32Array(count+1),ww=new Float32Array(count+1);
  const lit=new Float32Array(count+1),outer=new Float32Array(count+1);
  // The root twists against the hook. Its smaller capillaries oscillate at
  // higher frequencies while the last few pixels merge into a single point.
  const sweep=1.69*t+phase, kink=2.84*t+wave, front=.45+.55*force;
  for(let j=0;j<=count;j++){
    const d=j*STEP,lift=1-exp(-d/157),wave1=sweep+d/period;
    yy[j]=dir*lift*(bend*sin(wave1)+24*sin(kink+d/69)+10*sin(sweep*.64+d/51))*(1-.25*force*exp(-d/300));
    const swell=.84+.108*sin(wave1*1.7)+.064*sin(kink+d*.037)+.073*cos(8*t+d*.024);
    ww[j]=width*(1-exp(-d/(403-143*z)))*swell*(1+front*.12);
    lit[j]=sin(d*.0123+wave+t*2.9)*.3;
    outer[j]=lift*(19+13*z)*sin(wave1*1.38+kink);
  }
  const N=count*STEP;
  const base=g.globalAlpha;
  function band(from,to,col,p=1,wobble=0,start=0,end=count){
    g.globalAlpha=base*p;g.beginPath();
    for(let j=start;j<=end;j++)g.lineTo(STEP*j,yy[j]+ww[j]*(from+wobble*lit[j]));
    for(let j=end;j>=start;j--)g.lineTo(STEP*j,yy[j]+ww[j]*(to+wobble*lit[j]));
    g.closePath();g.fillStyle=col;g.fill();
  }
  function strandLine(d1,d2,y,col,width,op,twist=0,loose=0){
    const start=max(0,floor(d1/STEP)),end=min(count,ceil(d2/STEP));
    if(end<=start)return;
    g.globalAlpha=base*op;
    g.beginPath();g.lineWidth=width;g.strokeStyle=col;
    for(let j=start;j<=end;j++)g.lineTo(j*STEP,yy[j]+ww[j]*(y+twist*lit[j])+loose*outer[j]);
    g.stroke();
  }
  function at(d){
    const q=max(0,min(count-1,floor(d/STEP))),f=d/STEP-q;
    return [yy[q]+f*(yy[q+1]-yy[q]),ww[q]+f*(ww[q+1]-ww[q]),(yy[q+1]-yy[q])/STEP];
  }
  // Widely separated veils in the distance read as predatory feelers.
  const rim=colour(g,650,[0,'#ffdfc1',.11,'#ff4251',.37,'#ff001f',1,'#97091e']);
  band(-1.57,1.57,'#fb001b',.065);
  band(-1.26,1.26,'#d50018',.15);
  for(const h of [-1,1]){
    strandLine(7,N,h*1.23,'#ff1933',.51+.69*z,.58,h*.71,h*1.13);
    strandLine(2,N,h*1.52,'#ce001b',.7+.53*z,.72,h*.5,-h*.63);
  }
  band(-1.04,1.04,colour(g,490,[0,'#ff3240',.13,'#8f0009',.45,'#240007',1,'#0a0007']),.97);
  band(-1,-.76,'#a30015',.66,.4);
  band(-.78,-.17,'#19000b',.84,.65);
  band(-.035,.52,'#980014',.64,.52);
  band(.48,.99,'#1a0009',.83,.5);
  for(const h of [-1,1]){
    strandLine(0,N,h*1.018,rim,1.1+z*1.47,.88);
    strandLine(10,N,h*.78,'#e2001b',.98+z*.8,.88,h*.76);
  }
  // Long, backwards-swept hooks and arcing stray fibres. They are attached
  // to individual sections and not to a point travelling down the stream.
  for(const [d,h,scale] of b.spikes){
    if(d+24>N)break;
    const [y,w,slope]=at(d);
    const length=(36+108*z)*scale*(.89+.19*sin(phase+t*3+d*.06));
    g.save();g.translate(d,y+h*w*.76);g.rotate(atan2(slope,1));g.scale(-length,h*length);
    g.globalAlpha=base*.96;g.beginPath();g.moveTo(-.21,-.09);
    g.bezierCurveTo(.06,.23,.46,.23,1,.74);g.quadraticCurveTo(.54,.11,.24,-.09);
    g.closePath();g.fillStyle='#300008';g.fill();
    g.beginPath();g.moveTo(-.2,-.08);g.bezierCurveTo(.09,.24,.46,.23,1,.74);
    g.quadraticCurveTo(.49,.12,.15,.015);g.fillStyle='#ef0823';g.fill();
    g.beginPath();g.moveTo(.22,.104);g.quadraticCurveTo(.64,.32,1,.74);
    g.lineWidth=(.76+z*.55)/length;g.strokeStyle='#ff9784';g.stroke();
    g.restore();
  }

  const source=atlas(),laneCount=z>.76?7:(z>.43?5:3);
  const tangent=g.getTransform();
  const A=tangent.a,B=tangent.b,C=tangent.c,D=tangent.d,X=tangent.e,Y=tangent.f;
  const margin=44*max(hypot(A,B),hypot(C,D)),right=g.canvas.width+margin,bottom=g.canvas.height+margin;
  for(let lane=0;lane<laneCount;lane++){
    const [shift,speed,v]=b.lanes[lane],offset=(2*lane/(laneCount-1)-1)*.85;
    const step=14+13*z+1.4*sin(v);
    const amount=t*speed+shift+travel*(.55+.43*sin(v));
    let cell=ceil(amount/step);
    for(let x=cell*step-amount;x<N;x+=step,cell++){
      if(x<31)continue;
      const j=floor(x/STEP),f=x/STEP-j;
      const w=ww[j]+f*(ww[j+1]-ww[j]);
      const factor=offset+.145*sin(t*2.3+v+x*.012);
      const y=yy[j]+f*(yy[j+1]-yy[j])+w*factor;
      const px=X+A*x+C*y,py=Y+B*x+D*y;
      if(px < -margin||py < -margin||px > right||py > bottom)continue;
      const slope=(yy[j+1]-yy[j]+factor*(ww[j+1]-ww[j]))/STEP;
      const height=min(step*.49,2.23*w/laneCount);
      if(height<1.9)continue;
      const q=(cell*13571+seed+lane*73)>>>0;
      const m=(q^(q>>>7))&63;
      const gleam=cos(v+amount*.022+x*.022);
      const level=gleam>.963&&lane%2===0?3:gleam>.47||m%11===2?2:gleam>-.53?1:0;
      const flip=A+C*slope<0?-1:1;
      const sc=flip/hypot(1,slope);
      g.globalAlpha=base*(.72+.24*cos(v+q))*min(1,(x-31)/45);
      g.setTransform((A+C*slope)*flip,(B+D*slope)*flip,(C-A*slope)*sc,(D-B*slope)*sc,px,py);
      g.drawImage(source,(m%8)*tw,(8*level+(m>>3))*th,tw,th,-step*.49,-height*.53,step*.98,height*1.06);
    }
  }
  g.setTransform(A,B,C,D,X,Y);
  // The fragment field contracts into the edge. The same packet number
  // retains its shape, speed and lane while crossing the whole image.
  for(let j=0;j<(z>.52?4:2);j++){
    const sign=j%2?-1:1,velocity=b.lanes[j][1]*1.34;
    const d=t*velocity+travel;
    for(let q=ceil(d/68),x=q*68-d;x<N;q++,x+=68){
      const seed2=seed+q*41+j*732,fx=x+R(seed2)*33;
      if(fx<27||fx>=N)continue;
      const [cy,w,slope]=at(fx),dist=sign*(w*(1+R(seed2+1)*.77)+5+23*R(seed2+2))*min(1,fx/127);
      const size=.82+(z+.3)*R(seed2+4)*2.18,len=1.7+20*R(seed2+5)**4;
      g.globalAlpha=base*(.35+.61*R(seed2+7));
      g.fillStyle=q%9?'#ff1636':'#ffd1a5';
      g.setTransform(A+C*slope,B+D*slope,C,D,X+A*fx+C*(cy+dist),Y+B*fx+D*(cy+dist));
      g.fillRect(0,0,len,size);
    }
  }
  g.setTransform(A,B,C,D,X,Y);
  // Red glass, dark arteries, and a smooth, incandescent piercing point.
  band(-.36,-.23,'#0c0006',.83,.73);
  strandLine(15,N,-.19,'#ff1a2d',.8+z*.9,.9,.75);
  strandLine(3,N,.58,'#080009',1.45+z*1.1,.92,-.54);
  strandLine(1,N,.53,'#ff2034',.73+z*.85,.69,-.51);
  const needle=82+49*z+27*force;
  const blade=colour(g,needle,[0,'#ffefd5',.27,'#ff6560',.63,'#fa0019ba',1,'#e5001e00']);
  band(-.91,.38,blade,.91,.34,0,min(count,ceil(needle/STEP)));
  strandLine(0,needle*1.43,-.24,blade,1.2+z*1.58,1,.1);
  g.globalAlpha=base;
  const a=atan2(yy[2],16);
  g.rotate(a);
  g.beginPath();g.moveTo(-5,0);g.lineTo(14+z*12,-.9-z*.42);g.lineTo(23+18*z,.7+z*.5);g.closePath();
  g.fillStyle='#fff1d7';g.fill();
  spot(g,6,0,18+z*19+13*force,'#ff0020',.39+.15*force);
  spot(g,6,0,5.1+5.4*z,'#ffb591',.51+.34*force);
}

export function tendrils(g,t,x,y,k,r=115){
  if(k<=.001)return;
  const pressure=sat(k),beat=(t-137.144)*130/60;
  const angle=.087*t+.076*sin(t*.79);
  g.save();g.translate(x,y);g.globalAlpha*=s(pressure*3.13);
  for(const b of limbs){
    const {z,phase,i}=b;
    const pulse=(beat+b.strike)%4, h=pulse<0?pulse+4:pulse;
    const lunge=s(h/.21)*(1-s((h-.27)/1.9));
    const preload=s((h-3.52)/.48);
    const reach=48+76*z;
    const stroke=reach*(lunge-.29*(preload+1-s(h/.21)));
    const tip=r+1012*(1-pressure)+b.offset+(1-z)*91+reach-stroke+18*sin(3.6*t+phase);
    const a=angle+b.angle+.092*sin(t*1.25+phase)+.074*sin(.76*t+i);
    // Cull in local ray space. Leave enough room for all disconnected fibres.
    const ax=cos(a),ay=sin(a),pad=145+128*z;
    const limitX=(ax>0?1920+pad-x:x+pad)/max(.0001,abs(ax));
    const limitY=(ay>0?1080+pad-y:y+pad)/max(.0001,abs(ay));
    const length=min(limitX,limitY)-tip;
    if(length<6)continue;
    g.save();g.rotate(a);g.translate(tip,0);
    g.globalAlpha*=.35+.65*z**.68;
    // Integrated pulse speed remains monotonic through the retract.
    const travel=(floor((beat+b.strike)/4)+s(h/.55))*79;
    strand(g,t,b,lunge,travel,length);
    g.restore();
  }
  g.restore();
}
