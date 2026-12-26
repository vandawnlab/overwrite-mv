import {P,TAU,D,H,cream,pink,hot,mono,serif,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,fx,floorShade} from '../src/scenes/draw.js';
import {noise} from '../src/scenes/noise.js';
import {motion,dice,cues} from './flow.js';
const shapes=['COIN','D4','D6','D8','D12','D20'];
const codes=['DE','ES','FR','KO','SV','ZH'];
const counts=['1','2','3','4','5','6'];
const losses=['VOICE','SIGHT','TOUCH','MEMORY','NAME','SELF'];
const palette=['#cb9dff','#fa9bb8','#ff5965','#ff2538','#ff1428','#ff081e'];
const accents=[0,.70,1.396,2.097,2.676];
const hit=(x,r=13)=>x<0?0:exp(-x*r);
function event(u){
 let j=0;
 while(j+1<accents.length&&u>=accents[j+1])j++;
 return {j,dt:u-accents[j],w:[.92,.67,1.19,.87,1.24][j]}
}
// Three inked frames on the fourth lock, right as memory is crossed out.
function impactPlate(g,u,m){
 const weight=hit(u-1.393,14);
 if(weight<.018)return;
 T(g,960,473,1,0,weight);
 rect(g,-990,-574,2000,1260,'#05020a',.99);
 for(let i=0;i<116;i++){
   let a=TAU*(i+.4*R(i))/116;
   T(g,0,0,1,a);
   let k=R(i*57),r=321+310*k;
   g.fillStyle=i%6===0?'#fff5ed':i%2?'#ba0017':'#ff1921';
   g.beginPath();g.moveTo(r,0);g.lineTo(r+52,3);g.lineTo(1350,36+k*33);g.lineTo(990,-10);g.closePath();g.fill();
   line(g,r-46,0,1300,1,cream,.55+1.9*R(i*3),.92);
   g.restore()
 }
 for(let j=0;j<7;j++){
   let r=335+j*14;
   for(let i=0;i<9;i++){
    const a=TAU*i/9+.11*j;
    ring(g,0,0,r,i%3?hot:cream,1+R(j*7+i*31)*6,.76,a,a+.49)
   }
 }
 g.restore()
}
function gradient(m,colors){
 const a=parseInt(colors[m.from].slice(1),16),b=parseInt(colors[m.to].slice(1),16);
 return '#'+[16,8,0].map(x=>Math.round(L((a>>x)&255,(b>>x)&255,m.blend)).toString(16).padStart(2,'0')).join('');
}
function back(g,u,m){
 const {n,stage:k,arc,beat,turn,fracture}=m;
 const {j,dt,w}=event(u),imp=.72*w*hit(dt,9),c=gradient(m,palette);
 const dark=1-.85*fracture;
 rect(g,0,0,1920,1080,'#05030c');
 T(g,960,473,1,0,dark);
 spot(g,0,0,1060,gradient(m,['#441546','#681335','#6c1128','#700615','#730211','#6c0010']),.7);
 spot(g,0,0,639,c,.16+.44*imp);
 // Shattered radial shutters, fixed in depth while the die tumbles towards camera.
 T(g,0,0,1+.036*beat,u*.21+.13*(n+turn));
 for(let i=0;i<84;i++){
  const a=TAU*i/84,r=320+R(37*i)*122+55*arc;
  T(g,0,0,1,a);
  g.beginPath();g.moveTo(r,0);g.lineTo(1310,56+40*R(i*62));g.lineTo(1290,-37);g.closePath();
  g.fillStyle=i%3?'#07020a99':'#1f071870';g.fill();
  line(g,r,0,1300,56,c,1+(i%7===0?2:0),.06+.27*R(i*8)*imp);
  if(i%7===0){
   line(g,r,0,r+250,15,c,2,.4);
   line(g,r+250,15,r+276,42,c,1,.48)
  }
  g.restore()
 }
 g.restore();
 // Pair of counter-rotating metal annuli; a sector dies on each new count.
 for(let j=0;j<2;j++){
   let r=(j?432:390)+11*k-25*arc+13*beat;
   T(g,0,0,1,(j?1:-1)*(.13*u+(n+turn)*PI/3));
   ring(g,0,0,r,c,1.12,.6);
   ring(g,0,0,r-4,c,.72,.41);
   for(let h=0;h<6;h++){
     const a=h*PI/3;
     ring(g,0,0,r+6,h<=n?c:'#ffede1',j?3:6,.74,a+.03,a+.94);
     ring(g,0,0,r+16,c,1.3,.77,a+.46,a+.975);
     T(g,0,0,1,a);
     star(g,r+8,0,j?11:22,h<n?c:cream,.91);
     if(!j){
      for(let q=1;q<20;q++){
       g.rotate(PI/60);line(g,r+4,0,r+(q%5===0?27:12),0,q%5?c:cream,q%5?1.35:2,.62)
      }
     }
     g.restore();
   }
   g.restore()
 }
 // Pressure wave follows the drum, with a second narrow rim a few frames behind.
 for(let i=0;i<3;i++){
   const a=dt-.022*i;
   if(a<0||a>.43)continue;
   const alpha=(1-a/.43)**1.8;
   const r=233+822*E(a/.53);
   ring(g,0,0,r,c,16-4*i,.24*alpha);
   ring(g,0,0,r+9,i===0?cream:c,2.1,alpha);
 }
 const clock=(u+1)*.69+.37*(n+turn);
 for(let i=0;i<400;i++){
    const a=TAU*R(i*41),v=R(i*13)+clock*(.28+.49*R(i*97));
    const q=v-floor(v),r=257+q*q*968;
    const l=r*(.018+.20*arc+.38*imp)*R(i*53);
    line(g,r*cos(a),r*sin(a),(r+l)*cos(a),(r+l)*sin(a),i%9?c:cream,i%12?1:2.7,(.13+.69*imp+.24*arc)*q);
 }
 g.restore();
 // Actively emit chips from the last impact, never resetting at the next language cue.
 if(dt<0)return;
 T(g,960,473,1,0,dark);
 for(let i=1;i<=154;i++){
   const h=i+j*47,life=dt*(1.6+1.38*R(h));
   if(life>1)continue;
   const a=TAU*R(h*345),dist=198+life*(450+592*R(h*341));
   const x=dist*cos(a),y=dist*sin(a)+life*life*155;
   const scale=(1+R(h*22)**4*26)*w*(1+life);
   T(g,x,y,scale,a+(R(h*132)-.5)*life*6,1-s((life-.46)/.5));
   path(g,'M-1 -.2 L1.24 0 L.26 .46 L-.84 .18Z',i%4?'#14030f':c);
   line(g,-1,-.2,1.24,0,i%3?c:cream,.09,.93);
   g.restore()
 }
 g.restore()
}
function captions(g,u,m){
 const {n,a,beat,fracture}=m,c=palette[n],arrive=E(a/.118);
 T(g,0,0,1,0,1-fracture);
 for(let d of [-1,1]){
  const x=960+d*708;
  T(g,x,477,1,0,1);
  spot(g,0,0,445,'#08040d',.98);
  for(let y of [-229,235]){
    line(g,-169,y,169,y,c,1.7,.63);
    line(g,-169,y,-135,y,cream,2.6,.9);
    line(g,135,y,169,y,cream,2.6,.9);
  }
  if(d<0){
   txt(g,shapes[n]+'  /  '+codes[n],0,-276,26,c,mono,700,'center',1,4);
   const word=counts[n],cjk=n===3||n===5;
   const face=n===3?'"Malgun Gothic", "Noto Sans KR", sans-serif':serif;
   g.font='900 200px '+face;
   const mtr=g.measureText(word);
   const size=min(cjk?292:211,200*(cjk?278:362)/mtr.width);
   g.font='900 '+size+'px '+face;g.textBaseline='middle';g.textAlign='center';
   const lineBox=g.measureText(word);
   const cy=(lineBox.actualBoundingBoxAscent-lineBox.actualBoundingBoxDescent)*.5;
   T(g,0,0,1+.064*beat,0,1);
   if(!cjk)g.scale(1,n===2?1.54:1.23);
   const h=(lineBox.actualBoundingBoxAscent+lineBox.actualBoundingBoxDescent)*.5;
   const ink=g.createLinearGradient(0,-h,0,h+8);
   ink.addColorStop(0,'#fff6f0');ink.addColorStop(.62,'#ffe6d8');ink.addColorStop(1,c);
   txt(g,word,-4,cy+6,size,c,face,900,'center',.85,0,2.7);
   txt(g,word,0,cy,size,'#14000a',face,900,'center',.99,0,4.7);
   txt(g,word,0,cy,size,ink,face,900,'center',1);
   if(a<.045){
     for(let i=1;i<=6;i++){
      let y=(R(i*3+floor(60*u))*2-1)*h;
      T(g);crop(g,-205,y,410,3+8*R(i*3));
      txt(g,word,(R(i*27)-.5)*(1-arrive)*151,cy,size,c,face,900,'center',.96);g.restore()
     }
   }
   g.restore();
   for(let j=0;j<6;j++){
     T(g,-120+48*j,287,1,PI*.25);
     rect(g,-6,-6,12,12,j<=n?c:'#553044');
     if(j===n)rect(g,-4,-4,8,8,cream);
     g.restore()
   }
  }else{
   txt(g,'ACCESS',0,-276,26,c,mono,700,'center',1,5.5);
   for(let j=0;j<6;j++){
    const y=-164+j*66;
    if(j===n){
      rect(g,-173,y-25,346,52,'#9c001e',.28+.48*beat);
      rect(g,-174,y-25,4,52,c);
    }
    txt(g,'0'+(j+1),-148,y,24,j===n?cream:c,mono,500);
    txt(g,losses[j],-84,y,32,j>n?'#b49bad':j===n?cream:'#e64261',mono,800);
    if(j<=n){
      const end=-92+(j===n?arrive:1)*245;
      line(g,-92,y+2,end,y+2,'#ff102d',4.4);
      if(j===n)star(g,end,y+2,20*(1-arrive)+7,cream)
    }
   }
   txt(g,(5-n)+' / 6',0,286,34,n===5?c:cream,mono,700,'center',1,6)
  }
  g.restore()
 }
 g.restore()
}

// Under the breaking shell the last remnant of Cyrene is still looking out.
function breakThrough(env,ctx,t,m){
 const g=ctx.g,u=t-D,b=m.burst,after=t-H,split=hit(u-2.659,19);
 if(b>0){
   const z=1.385+.32*E(b*1.7)+.28*s((after+.04)/.22);
   T(g,960,473,z,0,(1-s((after-.01)/.167))*E(b*19));
   // The iris stays inside the aperture until the central shards pass the lens.
   if(b<.238){
     const aperture=(99+4800*b)/z;
     g.beginPath();
     for(let i=0;i<74;i++){
       const a=i*TAU/74,r=aperture*(.87+.37*R(i*827));
       g.lineTo(1.38*r*cos(a),r*sin(a))
     }
     g.closePath();g.clip()
   }
   rect(g,-1540,-1100,3080,2200,'#06030c');
   g.drawImage(env.art.irisRed,-851,-452);
   T(g,0,0,1,0,.63*(1-s(b/.53)));g.drawImage(env.art.iris,-851,-452);g.restore();
   star(g,0,0,19+split*42,cream);g.restore();
 }
 T(g,0,0,1,0,1-s((after-.10)/.19));
 dice(g,m,split);
 if(m.fracture>0){
  T(g,960,473,1,0,m.fracture*(1-s((after+.006)/.143)));
  g.globalCompositeOperation='lighter';
  T(g,0,0,1,-.235);g.scale(1,.025);
  spot(g,0,0,620+480*split,'#ff1421',.61*split+.31);
  g.restore();
  spot(g,0,0,452,'#ff3930',.46*split);
  if(b>0)for(let i=1;i<=282;i++){
    const a=R(i*23)*TAU,r=42+R(i*3)*112+b*(580+R(i)*1721),l=R(i*5)*r*.26;
    line(g,cos(a)*r,sin(a)*r,cos(a)*(r+l),sin(a)*(r+l),i%3?'#ff2329':'#ffbe87',1+2*R(i),.84*exp(-b*3))
  }
  g.restore()
 }
 g.restore()
}
export function fallout(env,ctx,t,f){
 const m=motion(t-D);
 breakThrough(env,ctx,t,m);floorShade(ctx.g,1);
 ctx.fx.raysAt=ctx.fx.zoomAt=[960,473];
 ctx.fx.zoomBlur=.054*hit(t-H,15);ctx.fx.rays=.11*hit(t-H,8)
}
export function count(env,ctx,t,f){
 const u=t-D,g=ctx.g,m=motion(u);
 const {w,dt,j}=event(u),p=w*hit(dt,14),light=hit(u-2.674,17);
 const shock=.24*p+.27*m.beat;
 fx(ctx,f,.63,shock*.55);
 back(g,u,m);
 // Keep the background plate continuous.
 noise(g,t,33,.56,.065+.10*shock);
 captions(g,u,m);
 breakThrough(env,ctx,t,m);
 floorShade(g,1);
 const q=ctx.fx;
 q.glow=.22+.083*light;q.streak=.17+.156*shock;
 q.shake=[4*sin(u*87)*shock,-5*cos(u*82)*shock];
 q.zoom=1+.023*shock+.007*m.arc;
 q.rot=.0025*sin(u*14)*shock;
 q.glitch=.16*light;
 q.rgbSplit=1.04+shock*3.15;
 q.raysAt=q.zoomAt=[960+m.dx,473+m.dy];
 q.rays=.041+.063*p;

 q.zoomBlur=.009*p+.005*m.arc**2+.031*light;
}
