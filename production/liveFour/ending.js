import {R,s,sat,E,T,rect,spot,star,line,txt,crop,serif,mono,cream,pink,fx} from '../src/scenes/draw.js';
import {noise} from '../src/scenes/noise.js';
import {silver} from '../trialEnd/silver.js';

const {max,min,abs,sin,cos,PI,exp,floor}=Math;
const STOPS=[12090,12156,12211],QUESTION=12280,CUT=12322;
const CUTANGLE=-.425,blade='#ed0017';

// Render the active actor once. A burst samples the same frame repeatedly,
// and uses the still of a neighbouring exposure for the corrupted blocks.
function exposure(g,key,n,live){
  const still=[window.finale.flames,window.finale.tears,window.finale.smile][key];
  const handoff=key===2?s((n-QUESTION+8)/8):0;
  const m=sat((n-STOPS[key])/([66,55,111][key]));
  // Hold the last look steady before the cut. Her eyes remain in register.
  const z=key===0?1+.1*E(m):key===1?1+.045*s(m):1.041+.031*s((n-STOPS[2])/(QUESTION-STOPS[2]));
  const cx=1011,cy=key===0?390:450;
  const x=cx*(1-z),y=cy*(1-z);
  g.drawImage(live||still,x,y,1920*z,1080*z);
  // Register the final frame to the exact plate used to derive silver().
  if(live && handoff>0){
    g.save(); g.globalAlpha*=handoff;
    g.drawImage(still,x,y,1920*z,1080*z); g.restore();
  }
}
function burst(g,ctx,n,i,dt,active,live){
  const k=[.14,.24,.45,.89,1,.81,.59,.39,.49,.18,.1][dt+4]||0;
  if(!k)return;
  const id=137*n;
  T(g);
  // A failing frame buffer: strips of the adjacent exposure and small missing blocks.
  for(let j=0;j<26;j++){
    const r=id+j*5,y=floor(R(r)*142)*8,h=4+floor(R(r+1)**2*18)*4;
    const x=R(r+2)*1980-420,w=160+R(r+3)*1280;
    const dx=(R(r+4)-.5)*580*k;
    T(g,0,0,1,0,min(1,k*1.64));crop(g,x,y,w,h);
    rect(g,x,y,w,h,j%3?'#13010b':'#93051d');
    if(j%4||dt>=1){
      T(g,dx,0);
      const adjacent=j%4===1?i:max(0,min(2,i+(dt<0?0:-1)));
      exposure(g,adjacent,n,adjacent===active?live:null);
      g.restore();
      if(j%3===0){g.globalCompositeOperation='multiply';rect(g,x,y,w,h,'#f01c39')}
    }
    g.restore();
    if(j%4===0)line(g,x,y+h,x+w*.76,y+h,j%8?'#fff8ee':'#ff1a36',2,k);
  }
  if(dt===0||dt===-1){
    g.globalCompositeOperation='multiply';
    rect(g,0,0,1920,1080,dt===0?'#f50e25':'#83172a',.86);
    g.globalCompositeOperation='source-over';
  }
  noise(g,n/60,76,1.2,.91*k,[0,30,1920,960]);
  g.restore();
  ctx.fx.rgbSplit=10*k;ctx.fx.streak=.17*k;ctx.fx.glitch=.4*k;
  ctx.fx.shake=[k*14*sin(n*2.5),5*k*cos(n*.64)];
  ctx.fx.zoom+=k*.043;ctx.fx.bright*=1-.15*k;
}
function ash(g,n){
  const u=(n-STOPS[0])/60;
  T(g);g.globalCompositeOperation='lighter';
  for(let j=1;j<97;j++){
    const x0=R(j)*1980;
    const v=(u*(.14+.24*R(j+40))+R(j+170))%1;
    const x=x0+81*v+34*sin(6*v+6*R(j*81)),y=1125-v*1190,r=.8+R(j*45)**4*4;
    let a=sin(v*PI)*(.27+.4*R(j*1001))*(1-.75*(1-s((abs(x-1010)-215)/270)));
    spot(g,x,y,r*4.4,'#ff6618',a*.56);
    line(g,x,y,x+1.8*cos(v*3),y+r*1.5,'#ffb34e',r*.92,a);
  }
  g.restore();
}
function reply(g,n){
  const t=n-STOPS[0],a=s((t-14)/10),q=n-QUESTION;
  if(!a)return;
  const appear=s(q/3), y=932;
  T(g,0,0,1,0,a);
  const shade=g.createLinearGradient(0,655,0,1090);
  shade.addColorStop(0,'#12010b00');shade.addColorStop(.76,'#100009db');shade.addColorStop(1,'#070008fa');
  rect(g,0,655,1920,435,shade);
  const nodes=[['我',0,0],['.',10,94],['.',18,128],['.',26,162],['看',56,204],['见',72,300],['了',92,396]];
  const width=488+104*s((q+10)/12);
  const left=960-width*.5;
  // Each stop is a deliberate pause. Keep the ellipsis literal.
  g.shadowColor='#06010d';g.shadowBlur=10;
  txt(g,'CYRENE',962,833,24,'#ffbdc9',mono,700,'center',.96,7);
  for(const dir of [-1,1]){
    const x=960+dir*115;
    line(g,x,833,x+dir*92,833,'#ffb5b6',1.45,.72);
    star(g,x,833,5,cream,.95);
  }
  for(const [letter,d,x] of nodes){
    const k=s((t-14-d)/7);if(k>0)txt(g,letter,left+x,y+9*(1-k),86,cream,serif,900,'left',k);
  }
  if(q>=0){
    const x=left+546;
    g.shadowColor='#98000b';g.shadowBlur=20;
    const pulse=exp(-max(0,q)/4.6);
    T(g,x,y,1+.24*pulse,0,.38+.62*appear);
    txt(g,'吗',0,0,92,'#ec0018',serif,900,'center');
    if(q<6){
      for(let j=0;j<5;j++){
        T(g);crop(g,-120,-44+j*20,240,7);
        txt(g,'吗',(j%2?1:-1)*76*pulse,0,92,'#fb1222',serif,900,'center',.8);g.restore();
      }
    }
    g.restore();
  }
  g.restore();
}

// Coordinates of both fragments are measured in the same cut plane.
// The pencil strokes stay pinned to the plates as they move apart.
function sever(ctx,g,age){
  const sketch=silver();
  const hit=exp(-age*.26),p=sat(age/34),drift=E((age-.5)/20);
  const gap=1.5+27*drift+32*p*p;
  const light=(1-s((age-24)/10));
  rect(g,0,0,1920,1080,'#000000');
  ctx.fx.glow=.08*hit;ctx.fx.aberration=0;ctx.fx.scan=.04;
  ctx.fx.vignette=.39;ctx.fx.bright=1;ctx.fx.rgbSplit=0;
  ctx.fx.zoom=1+.035*hit;
  ctx.fx.shake=[10*hit*sin(age*2),8*hit*cos(age*2.3)];
  T(g,1009,532,1,CUTANGLE);
  for(const sign of [-1,1]){
    T(g,sign*(34*drift+75*p*p),sign*gap,1,sign*(.003*drift+.004*p),light);
    crop(g,-1600,sign>0?0:-1450,3200,1450);
    T(g,0,0,1,-CUTANGLE);
    const z=1.072;
    g.drawImage(sketch,-1009+1011*(1-z),-532+450*(1-z),1920*z,1080*z);
    g.restore();
    g.shadowColor='#eeeeff';g.shadowBlur=10;
    line(g,-1390,sign*1,1390,sign*1,'#ffffff',3.7+.9*hit,.98);
    g.restore();
  }
  const power=1-s((age-1.5)/8);
  if(power>0){
    T(g,0,0,1,0,power);
    const end=age===0?125:age===1?842:1490;
    const taper=(1-s(age/11)*.73);
    g.shadowColor='#ff001b';g.shadowBlur=35;
    g.fillStyle=blade;g.beginPath();g.moveTo(-1450,4);g.lineTo(-130,-21*taper);
    g.lineTo(end,0);g.lineTo(-370,16*taper);g.closePath();g.fill();
    line(g,-1390,0,end,0,'#fc0013',8*power);
    line(g,end-720,0,end,0,'#ffe1da',1.6,.96);
    for(let j=0;j<29;j++){
      const x=-1400+2550*R(j+310),b=(R(j*73+18)-.5)*95;
      if(x>end)continue;
      line(g,x,b,min(x+120+R(j+93)*748,end),b*.66,j%5?blade:cream,1+R(j+335)*2.8,.8);
    }
    g.shadowBlur=0;
    spot(g,end,0,186,'#ff0014',.98);star(g,end,0,54,cream);
    g.restore();
  }
  if(age<15){
    for(let i=1;i<=94;i++){
      const x=R(i+90)*2300-1150,y=(R(i*18)-.5)*(age*37+17);
      line(g,x,y,x+14+R(78+i)*51,y*.89,i%5?'#f5031e':'#ffffff',1.2+2.3*R(i*36),1-s(age/14));
    }
  }
  g.restore();
}
export function lastLook(env,ctx,t,f){
  const g=ctx.g,n=Math.round(60*t);
  fx(ctx,f,0,0);
  if(n>=CUT){sever(ctx,g,n-CUT);return}
  const k=n>=STOPS[2]?2:n>=STOPS[1]?1:0;
  ctx.fx.glow=.15;ctx.fx.scan=.14;ctx.fx.vignette=.63;
  ctx.fx.zoom=1;ctx.fx.aberration=0;
  const live=n>=12086 && n<QUESTION ? window.cyLive?.([18,16,17][k],n/60) : null;
  exposure(g,k,n,live);ash(g,n);
  for(let i=0;i<STOPS.length;i++){
    const dt=n-STOPS[i];if(dt>=-4&&dt<=6)burst(g,ctx,n,i,dt,k,live);
  }
  reply(g,n);
}

// POSE
// Absolute MV seconds. The close-ups share one movement, so the change
// from tears to a smile doesn't restart the air, breath or focus.
export function pose(id,t){
  const frame=t*60, {sin,exp,min,max}=Math;
  const ramp=(a,b)=>{const k=min(1,max(0,(frame-a)/(b-a)));return k*k*(3-2*k)};
  const pulse=(at,width)=>exp(-(((frame-at)/width)**2));
  const p={
    ParamAngleX:0,ParamAngleY:0,ParamAngleZ:0,
    ParamBodyAngleX:0,ParamBodyAngleY:0,ParamBodyAngleZ:0,ParamBreath:0,
    ParamHairFront:0,ParamHairBack:0,
    ParamEyeLOpen:1,ParamEyeROpen:1,ParamEyeBallX:0,ParamEyeBallY:0,
    ParamBrowLY:0,ParamBrowRY:0,ParamMouthForm:0,ParamMouthOpenY:0
  };
  if(frame>=12280)return p;
  const u=(frame-12156)/60;
  // The heat lifts the long back locks later than the fringe. A single
  // intake of breath starts below the halo and continues into the close-up.
  const air=ramp(12093,12173)*(1-ramp(12191,12265));
  if(id===18){
    const raise=ramp(12092,12152),tremor=pulse(12130,12)*sin(40*u);
    p.ParamAngleX=-4.4+6.6*raise+.21*tremor;
    p.ParamAngleY=-3.2+4.3*raise+.14*tremor;
    p.ParamAngleZ=.76*sin(4.1*u+.9);
    p.ParamBodyAngleX=-1.65+2.42*ramp(12098,12158);
    p.ParamBodyAngleY=-1.32+2.23*air+.13*tremor;
    p.ParamBodyAngleZ=.42*sin(4.1*u+.15);
    p.ParamBreath=.06+.67*air;
    p.ParamHairFront=.44*sin(6.6*u+.68)+.17*sin(13.4*u+2.9);
    p.ParamHairBack=.68*sin(5.3*u+.08)+.16*sin(10.3*u+1.4);
    return p;
  }
  // An interrupted glance resolves directly into camera. Two small,
  // asymmetric eyelid tremors leave the tear and both highlights visible.
  const focus=ramp(12166,12181),ease=ramp(12174,12212);
  const fade=1-ramp(12214,12274),settle=1-ramp(12220,12279);
  const shiver=sin(40*u)*pulse(12179,13);
  const release=pulse(12228,15);
  p.ParamAngleX=(2.2-4.05*ease+.12*shiver)*fade;
  p.ParamAngleY=(.98+1.55*focus-3.75*ease+.14*shiver-.64*release)*fade;
  p.ParamAngleZ=(.6*sin(3.5*u+.9)+.045*shiver)*fade;
  p.ParamBodyAngleX=(.8-1.15*ease)*fade;
  p.ParamBodyAngleY=(.91*air-.36*release+.07*shiver)*fade;
  p.ParamBodyAngleZ=.23*sin(3*u+.12)*fade;
  p.ParamBreath=.06*fade+.67*air;
  p.ParamEyeBallX=(-.17*(1-focus)+.021*pulse(12182,5))*fade;
  p.ParamEyeBallY=(-.12*(1-ramp(12168,12183))+.026*shiver)*fade;
  p.ParamEyeLOpen=1-.089*pulse(12177,3.1)-.04*pulse(12185,2.9)-.048*release;
  p.ParamEyeROpen=1-.076*pulse(12177.8,3.4)-.036*pulse(12186,3)-.045*release;
  p.ParamBrowLY=(.086*air-.03*release)*fade;
  p.ParamBrowRY=(.067*air-.025*release)*fade;
  p.ParamHairFront=(.285*sin(6.6*u+.68)+.083*sin(13.4*u+2.9))*fade;
  p.ParamHairBack=(.42*sin(5.3*u+.08)+.103*sin(10.3*u+1.4))*settle;
  return p;
}
