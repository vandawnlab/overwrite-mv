import {objects as previous} from '../trialProof/halves.js';
import {TAU,PI,cream,hot,blue,mono,serif,R,s,E,L,T,rect,spot,ring,star,line,path,txt,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor} from '../src/scenes/draw.js';
import {world} from './engraving.js';
import {clockFault} from './fault.js';

const sun='#ffc879',moon='#a1d9ff',pale='#ffeacf',cool='#e0f5ff';
const start=92.044,am=94.31,pm=95.184;
const step=v=>max(0,min(v,1));
function mix(a,b,k){
  const c=[1,3,5].map(n=>Math.round(L(parseInt(a.slice(n,n+2),16),parseInt(b.slice(n,n+2),16),k)));
  return '#'+c.map(x=>x.toString(16).padStart(2,'0')).join('');
}
function pulse(t,w){return exp(-((t/w)**2))}
function sky(g,u,k,accent){
  const c=mix('#834044','#32479b',k);
  const grad=g.createLinearGradient(0,0,0,1080);
  grad.addColorStop(0,mix('#201126','#0c0c21',k));grad.addColorStop(.63,mix('#241127','#14132e',k));grad.addColorStop(1,'#090713');
  rect(g,0,0,1920,1080,grad);
  spot(g,960,484,1003,c,.86);
  spot(g,239,490,432,'#ff9844',.115*(1-k));
  spot(g,1684,490,432,'#688fff',.16*k);
  dust(g,u+3,130,accent,.97);
  // Thin orbital arcs pass behind the engraved clock.
  for(let j=0;j<2;j++){
    T(g,960,495,1,(j?1:-1)*(.41+.019*u));
    ring(g,0,0,1163,accent,1.35,.23,0,TAU,262);
    ring(g,0,0,1163,accent,.9,.17,0,TAU,271);
    for(let i=0;i<10;i++){
      const a=i*.677+u*.058+j*.9;
      star(g,1163*cos(a),262*sin(a),3.4+6.5*R(i*84),cream,.77);
    }g.restore();
  }
}
function dial(g,u,accent,ice,angle,drive,charge){
  for(let i=0;i<120;i++){
    const a=TAU*i/120,c=cos(a),b=sin(a),big=i%10===0,medium=i%5===0;
    let n=big?481:medium?468:457;
    const h=Math.pow(max(0,cos(angle-a)),38);
    line(g,446*c,446*b,n*c,n*b,big?ice:accent,big?3.1:medium?2.1:1.3,(big?.91:.51)+.45*h);
    if(big){
      T(g,471*c,471*b,1,a);
      path(g,'M17 0 L0 -6 L-17 0 L0 6Z','#180e1e',ice,1.7);
      path(g,'M10 0 L0 -3 L-10 0 L0 3Z',accent);
      g.restore();
    }
  }
  ring(g,0,0,436,accent,2.3,.89);ring(g,0,0,431,ice,1.05,.63);
  ring(g,0,0,441,accent,.91,.52);ring(g,0,0,463,accent,.82,.38);
  for(let a=angle-.24;a<angle+TAU-.26;a+=PI/2){
    ring(g,0,0,465,accent,2,.83,a,a+.55);
    star(g,465*cos(a),465*sin(a),6,ice,.95);
  }
  // A travelling sweep and the rotating brass needle share the same axis.
  for(let j=0;j<8;j++)ring(g,0,0,438-j*.45,ice,2.8,(1-j/8)*.76,angle-.32-.037*j,angle);
  if(drive>.01){
    T(g);g.globalCompositeOperation='screen';
    for(let j=0;j<10;j++){
      const a=angle-(j+1)*.043;
      line(g,0,0,429*cos(a),429*sin(a),moon,13,.087*drive*(1-j/10));
    }
    g.restore();
  }
  T(g,0,0,1,angle);
  g.shadowColor='#0a0411';g.shadowBlur=7;
  path(g,'M-48 0 L-22 -6 L347 -1.5 L386 -8 L426 0 L386 8 L347 1.5 L-22 6Z',accent,'#2d1c27',1.2);
  g.shadowBlur=0;line(g,-29,-2,368,-1.4,ice,1.7,.97);
  path(g,'M384 -4 L417 0 L384 4 L371 0Z',ice);spot(g,427,0,80,accent,.66);
  star(g,429,0,17+charge*10,ice,1,-angle);
  g.restore();
  ring(g,0,0,26,'#1e1123',0);ring(g,0,0,25,accent,2.6);
  ring(g,0,0,17,ice,1.25);star(g,0,0,14,ice);
  spot(g,0,0,54,ice,.26+charge*.33);
}
function readout(g,u,i,k,charge){
  const col=i?moon:sun,c=i?cool:pale;
  const h=i?k:1-k;
  T(g,i?1670:250,455,1+.023*charge,0,.39+.61*h);
  T(g,0,-149);
  if(!i){
    ring(g,0,0,19,c,0);
    for(let j=0;j<16;j++){
      g.rotate(PI/8);line(g,0,25,0,j%2===0?41:32,col,2);
    }
  }else{
    path(g,'M10 -32 A34 34 0 1 0 33 13 Q12 25 -1 9 Q-18 -13 10 -32Z',c);
    star(g,17,-11,10,col,1,u*.42);star(g,36,-29,4,c);
  }
  for(const j of [-1,1]){
    line(g,56*j,0,135*j,0,col,1.2,.71);
    star(g,136*j,0,5.5,col);
  }
  spot(g,0,0,91,col,.215*h+.15*charge);
  g.restore();
  txt(g,i?'PM':'AM',0,0,153,col,serif,900,'center');
  txt(g,i?'18:00':'06:00',0,133,41,c,mono,500,'center',1,3);
  g.restore();
}

// Short losses of sync. The time switch carries the deepest tear.
const events=[
 [92.479,'hint',[.22,.44,.32,.13]],
 [92.953,'hint',[.32,.50,.63,.48,.24,.12]],
 [93.949,'echo',[.22,.45,.37,.14]],
 [94.310,'hint',[.63,.46,.26,.11]],
 [94.833,'shift',[.15,.27,.48,.65,.41,.89,1,.94,.64,.78,.51,.25,.14]],
 [95.184,'echo',[.59,.63,.45,.21,.12]]
];
function timecode(t){
  const now=Math.round(t*60);
  for(const [at,mode,env] of events){
    let num=now-Math.round(at*60);
    if(num>=0 && num<env.length)return {mode,power:env[num]};
  }
  return {mode:'',power:0};
}
function day(env,ctx,t,f){
  const g=ctx.g,u=t-start;
  const {mode,power}=timecode(t),heavy=mode==='shift';
  const a=pulse(t-am,.086),b=pulse(t-pm,.083),drive=pulse(t-94.842,.203);
  const k=s((t-94.53)/.572);
  const angle=PI*(1+k)-.319*(1-s(u/2.31))+.061*sin(PI*k)*sin(11*(t-94.52))*drive-.026*power*sin(PI*k)+.19*E((t-95.184)/.79);
  const accent=mix(sun,moon,k),ice=mix(pale,cool,k);
  const turn=.112*u-.176+.278*k;
  fx(ctx,f,.047,.017*(a+b));
  ctx.fx.glow=.225+.098*(a+b);ctx.fx.streak=.025+.045*drive;
  ctx.fx.glitch=power*(heavy?.42:.12);
  ctx.fx.rgbSplit=.12+power*(heavy?4.5:1.95);
  ctx.fx.shake=[power*(heavy?10:3)*sin(271*t),power*(heavy?6:1.7)*cos(101*t)];
  sky(g,u,k,accent);
  T(g,960,497,.946+.054*E((u+.032)/.66)+.012*a+.016*b+.017*drive);
  spot(g,0,0,565,accent,.27+.18*(a+b));
  T(g);g.beginPath();g.arc(0,0,435,0,TAU);g.clip();
  ring(g,0,0,445,'#090917',0);
  if(k<1) world(g,0,u,drive,turn,a);
  if(k>0){
    T(g);
    if(k<1){
      // The two fronts meet on the right-hand rim. Keep the helmet in register.
      const theta=min(PI,max(0,angle-PI));
      g.beginPath();g.moveTo(0,0);g.arc(0,0,449,PI-theta,PI+theta);g.closePath();g.clip();
    }
    world(g,1,u,drive,turn,b);g.restore();
  }
  if(k>0&&k<1){
    const c=cos(angle),h=sin(angle);
    line(g,0,0,435*c,-435*h,cool,1.8,.96*drive);
    spot(g,435*c,-435*h,61,moon,.77*drive);
  }
  const rim=g.createRadialGradient(0,0,342,0,0,437);
  rim.addColorStop(0,'#09041200');rim.addColorStop(.77,'#09041225');rim.addColorStop(1,'#090412c7');
  rect(g,-440,-440,880,880,rim);
  g.restore();
  dial(g,u,accent,ice,angle,drive,a+b);
  g.restore();
  readout(g,u,0,k,a);readout(g,u,1,k,b);
  const pick=s((u-1.14)/1.07),cross=s((t-94.415)/.758);
  const px=L(706,308,pick)+1431*cross,py=L(670,478,pick)+330*sin(PI*cross);
  click(g,308,478,t-am,.92,sun);click(g,1739,478,t-pm,.92,moon);
  cursor(g,px,py,'YOU',blue,1.12-.193*(a+b));
  if(u>2.52)cursor(g,1554+33*k,354-45*k,'',hot,1.09,.2,s((u-2.52)/.74));
  floorShade(g,.88);
  clockFault(g,Math.round(60*t)-5523,power,mode);
}
export function objects(take){
  previous((id,at,fn,lines,moment,layout,...args)=>{
    if(id==='virtual-day')take(id,at,day,lines,'负世托举世界。表针划过球心，金色转为冰蓝，红黑故障中混入损坏的时间码。','AM 与 PM 两幅负世图、独立星盘与日夜指针',...args);
    else take(id,at,fn,lines,moment,layout,...args)
  });
}
