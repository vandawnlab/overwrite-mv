// S uses the unprinted layer. A pulse released by the moving switch exposes the
// underlying M print. All positions are computed from the song clock, no history.
import {objects as previous} from '../trialDay/day.js';
import {sky,boiler} from '../trialHarvest/botany.js';
import {T,rect,line,ring,spot,star,R,s,crop,cream,pink,hot,PI,TAU,floorShade} from '../src/scenes/draw.js';

const ox=1142.55,oy=517.55,drag=98.617,land=99.007;
const {sin,cos,exp,max}=Math;

function portrait(g,art,t,f,wave){
  const u=t-95.632,z=1.17+.076*sin(u),x=481-904*z,y=390-373*z;
  const image=(p,dx=0)=>g.drawImage(p,x+dx,y,1586*z,992*z);
  T(g);crop(g,0,0,970,1080);
  // Same camera and astrolabe as the print under this layer.
  T(g);
  if(wave>0){
    g.beginPath();g.rect(0,0,970,1080);
    g.moveTo(ox+wave,oy);g.arc(ox,oy,wave,0,TAU);g.clip('evenodd');
  }
  sky({g,fx:{}},t,f,580,'#712245');
  boiler(g,472,426,399,u,pink);
  image(art.veil);
  const d=g.createLinearGradient(740,0,970,0);
  d.addColorStop(0,'#1b0e2100');d.addColorStop(1,'#1b0e21');
  rect(g,740,0,230,1080,d);floorShade(g);
  g.restore();
  if(wave>170 && wave<1480){
    // A narrow red print at the leading edge. A second, offset image survives in glass slivers.
    T(g);g.beginPath();g.arc(ox,oy,wave,0,TAU);
    g.moveTo(ox+wave-134,oy);g.arc(ox,oy,wave-134,0,TAU);g.clip('evenodd');
    rect(g,0,0,970,1080,'#170410');image(art.veilRed,-28);
    g.restore();
    for(let i=1;i<=44;i++){
      const a=PI+(R(122+i)-.5)*2.27, delay=R(314+i), r=wave+105-294*delay;
      const px=ox+cos(a)*r,py=oy+sin(a)*r;
      if(px>970||px< -80||py< -120||py>1040)continue;
      const l=26+R(914+i)**2*150, h=4+R(i*17)**3*40;
      T(g);g.beginPath();g.moveTo(px-l,py);
      g.lineTo(px+.32*l,py-h);g.lineTo(px+.43*l,py+h*.25);
      g.lineTo(px-l*.74,py+h*.48);g.closePath();g.clip();
      rect(g,px-l,py-h,l*1.5,h*1.5,i%3?'#250317':'#ed123e');
      if(i%3)image(i%4===1?art.veilRed:art.veil,21+delay*88);
      line(g,px-l,py,px+.32*l,py-h,cream,2.6,.85);
      g.restore();
    }
  }
  g.restore();
}

function pulse(ctx,t,q,n,wave){
  const g=ctx.g,fx=ctx.fx,kx=ox+466.9*q;
  const hit=exp(-((n-12)**2)/6.4),force=s(n/6)*(1-s((n-13)/10));
  const decay=s((n-11)/1.5)*(1-s((n-13)/9));
  // Charge the slipping contact, sweep into the eye, release in the opposite direction.
  T(g);g.globalCompositeOperation='lighter';
  spot(g,kx,oy,236,hot,(.14+.23*hit)*force);
  ring(g,kx,oy,116+3*sin(n*.85),hot,6,.82*force);
  for(let i=0;i<4;i++){
    const a=i*PI*.5+n*.12;
    ring(g,kx,oy,123+i*3,cream,1.9,force,a,a+.79);
  }
  // Streaks stay behind the knob. Keep the letter and cursor visible.
  for(let i=0;i<42;i++){
    const yy=(R(i+219)*2-1)*113, x=kx-Math.sqrt(116**2-yy**2)-R(76+i)*q*195;
    const run=(40+R(i*41)**3*570)*force;
    line(g,x,oy+yy,x-run,oy+yy,i%6?hot:'#ffdfbd',.7+R(i*17)*3.6,force*(.27+.63*R(i+90)));
  }
  if(wave<1450){
    const a=.85*s(n/3);
    for(const [offset,c,w,alpha] of [[-10,'#ff0638',42,.32],[-4,hot,17,.9],[0,cream,4,1],[8,pink,2,.9],[-46,hot,2,.8]]){
      ring(g,ox,oy,wave+offset,c,w,alpha*a,PI*.61,PI*1.39);
      for(let j=0;j<10;j++){
        const e=j*.012*PI;
        for(const dir of [-1,1]){
          const angle=PI+dir*(.39*PI+e);
          ring(g,ox,oy,wave+offset,c,w*(1-j/10),alpha*a*(1-j/10),angle-.0065*PI,angle+.0065*PI);
        }
      }
    }
    for(let i=1;i<=95;i++){
      const angle=PI+(R(15+i)-.5)*2.7;
      const radius=wave-70+R(712+i)*142;
      const l=13+145*R(28*i)**3;
      const dx=cos(angle),dy=sin(angle);
      line(g,ox+dx*radius,oy+dy*radius,ox+dx*(radius+l),oy+dy*(radius+l),i%4?hot:cream,.75+2.8*R(i*13),a);
    }
  }
  // A single contact flash. No repeated full-field white frames.
  const x=ox-wave,y=402;
  if(hit>.005){
    spot(g,x,y,293,'#ff2142',hit*.61);
    star(g,x,y,75*hit,cream,1,.1);
    T(g,x,y,1,-.025,hit);g.scale(9,.13);star(g,0,0,74,cream);g.restore();
  }
  g.restore();
  // Impact first, then the small elastic recoil. The M landing owns its original click.
  fx.zoom+=.028*force+.093*hit+.022*decay;
  fx.shake=[(sin(1.81*n)*14-14)*hit+13*decay,7*cos(2*n)*(hit+decay)];
  fx.rot=.012*hit-.004*decay;
  fx.glitch=.28*hit+.055*decay;
  fx.rgbSplit+=6.6*hit+2*decay;
  if(n===10||n===11||n===14){fx.zoomBlur=n===11?.058:.027;fx.zoomAt=[650,429]}
  fx.streak=.32*hit+.08*force;
  fx.rays=.24*hit;fx.raysAt=[420,402];
  fx.bright*=1-.22*s(n/6)*(1-s((n-8)/3))+.06*hit;
}
function role(original){
  return (env,ctx,t,f)=>{
    original(env,ctx,t,f);
    if(t>=land)return;
    const n=Math.round(t*60)-5917,q=s((t-drag)/(land-drag));
    const wave=n<=0?0:110+640*(max(0,n-2)/10)**1.67;
    if(wave<1480)portrait(ctx.g,env.art,t,f,wave);
    if(n>0&&n<23)pulse(ctx,t,q,n,wave);
  };
}
export function objects(take){
  previous((id,at,fn,lines,moment,layout,...args)=>{
    if(id==='virtual-role')take(id,at,role(fn),lines,'红色指针夺过开关，冲击波扫过全彩昔涟的眼睛，落到 M 时只剩错版印刷。','全彩原画、红色波前与原版 M 拨片',...args);
    else take(id,at,fn,lines,moment,layout,...args);
  })
}
