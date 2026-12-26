import {objects as base} from '../src/scenes/objects.js?original';
import {P,TAU,PI,cream,hot,pink,dark,blue,mono,serif,sans,R,sat,s,E,L,T,rect,spot,ring,star,line,path,txt,crop,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor,sqrt} from '../src/scenes/draw.js';
import {sky,boiler,vegetable,aub,tom,glint} from './botany.js';
import {impact,slash} from './impact.js';
import {flesh} from './flesh.js';
import {flow} from './sap.js';

const cuts=[75+25/60,79.10],memStart=81.354;
const smooth5=v=>{v=sat(v);return v*v*v*(10+v*(6*v-15))};
const pulse=(d,h,w)=>exp(-(((d-h)/w)**2));
const geom=[{x:-16,y:30,angle:.695},{x:0,y:4,angle:.606}];
// Intersect the original painted outline with the actual cutting plane once.
// The two halves then rotate about the chord and expose matching elliptical faces.
function chord(id){
 const p=geom[id];
 if(p.radius)return p;
 const ctx=document.createElement('canvas').getContext('2d'),outline=new Path2D(id?tom:aub);
 const intersect=sign=>{
   let lo=0,hi=386;
   for(let i=0;i<19;i++){
    const r=(lo+hi)*.5;
    if(ctx.isPointInPath(outline,p.x+sign*r*cos(p.angle),p.y+sign*r*sin(p.angle)))lo=r;
    else hi=r;
   }
   return sign*lo;
 };
 const l=intersect(-1),r=intersect(1),shift=(l+r)/2;
 return Object.assign(p,{x:p.x+shift*cos(p.angle),y:p.y+shift*sin(p.angle),radius:(r-l)*.5});
}
function body(g,id,p,u){
 T(g,0,0,1,-p.angle);g.translate(-p.x,-p.y);
 vegetable(g,u,id,0);g.restore()
}
function model(g,t,u,d,id,f,x,y,m){
 const p=chord(id),r=p.radius;
 const slide=E((d-.059)/.551),tilt=s((d-.072)/.426);
 const bounce=pulse(d,.389,.18);
 const life=sin(d*4.1)*slide;
 const roll=(-.17+.062*sin(3.1*u))*(1-s((u-.77)/.57));
 const z=(.54+.55*E(u/.42)+.013*f.beatPulse)*(1-.14*tilt);
 const angle=p.angle+roll;
 const roots=[];
 T(g,x,y,z);g.scale(m,1);g.rotate(angle);
 if(slide<=.0001)body(g,id,p,u);
 else for(const j of [-1,1]){
   const h=r*(id?.535:.67)*tilt;
   const open=h+(id?63:56)*slide+10*bounce+4*life;
   const drift=j*(23*slide+15*bounce)+life*5;
   const twist=j*(.116*slide+.059*bounce)+life*.027;
   const squash=sqrt(1-(h/r)**2)+(id?.05:0)*tilt;
   T(g,drift,j*open,1,twist);
   T(g);g.scale(1,squash);
   crop(g,-575,j<0?-550:0,1150,550);
   body(g,id,p,u);g.restore();
   T(g,0,0,1,0,s((d-.04)/.10));
   line(g,-r,0,r,0,'#ff433a',4+7*pulse(d,.13,.06));
   flesh(g,id,j,r,h,pulse(d,.212,.128),t);
   g.restore();
   const rx=r*(j<0?.55:.68),ry=h*(-j)*(j<0?.56:.40);
   const localX=rx*cos(twist)-ry*sin(twist)+drift;
   const localY=rx*sin(twist)+ry*cos(twist)+j*open;
   roots.push({x:x+m*z*(cos(angle)*localX-sin(angle)*localY),y:y+z*(sin(angle)*localX+cos(angle)*localY),side:j});
   g.restore();
 }
 slash(g,Math.round(d*60));
 g.restore();
 return roots;
}
function produce(id){
 return (env,ctx,t,f)=>{
  const u=t-(id?77.582:73.97),d=t-cuts[id],q=s((u-1.08)/.75),m=id?-1:1,col=id?'#ffa888':'#dfabff';
  const x=960-m*(356+60*q),y=457+14*sin(u*3.9)+(id?0:19)*s((d-.052)/.24);
  const g=sky(ctx,t,f,x,id?'#894046':'#623871');
  const F=Math.round(d*60);
  if(F>=0&&F<8) {
    const ax=960+383*m,tx=ax+31*m;
    const px=L(id?108:1724,tx,s((u-1.71)/.4)),py=179+547*s((u-1.13)/.86);
    return impact(ctx,id,t,u,F,chord(id),x,y,m,px,py)
  }
  const hit=pulse(d,.013,.038);
  ctx.fx.rgbSplit=.09+1.42*hit;ctx.fx.glow=.231+hit*.03;ctx.fx.scan=.28;
  ctx.fx.shake=[m*hit*6*sin(d*127),hit*4*cos(d*100)];ctx.fx.zoom=1+.009*hit;
  T(g,x,y);
  for(let j=-6;j<=6;j++){
   line(g,j*120,-560,j*120,680,col,1,.125);
   line(g,-725,j*101,725,j*101,col,1,.125)
  }
  spot(g,0,0,494,'#bf0018',hit*.39);
  boiler(g,0,0,325+13*q+26*E(d/.52),u,col);
  T(g,0,0,1,-.22*m);
  ring(g,0,0,415,col,1.4,.47,.06,3.07,105);
  star(g,415*cos(u*1.9),105*sin(u*1.9),13,cream);
  g.restore();g.restore();
  const roots=model(g,t,u,d,id,f,x,y,m);
  const ax=960+383*m;
  const word=id?'tomato()':'eggplant()';
  txt(g,'me = new',ax,253,33,col,mono,400,'center',E(u*4));
  T(g,ax,386+48*(1-E((u-.28)*3.3)),.93+.07*E(u),0,E((u-.22)*4.1));
  txt(g,word,0,0,id?137:122,cream,serif,900,'center');g.restore();
  const tx=ax+31*m,ty=726;
  const str='send(you, '+(id?'antioxidants':'nutrients')+');';
  const count=floor(str.length*sat((u-1.48)*1.53));
  txt(g,str.slice(0,count),ax-str.length*8.98,547,30,col,mono,700,'left',1);
  if(u>1.35&&count<str.length)rect(g,ax-str.length*8.98+count*18.05,525,4,40,cream);
  const move=s((u-1.13)/.86),slide=s((u-1.71)/.4);
  const px=L(id?108:1724,tx,slide),py=179+547*move;
  flow(g,id,d,t,roots,tx,ty,m);
  if(id && t>80.66){
   const lift=smooth5((t-80.66)/.325);
   glint(g,tx,L(ty,675,lift),lift*(1+.35*sin((t-memStart)*8)),t-memStart)
  }
  click(g,tx,ty,u-2.898,.76);cursor(g,px,py,'YOU',blue,1.12,.05*cos(t*4));
  floorShade(g)
 }
}
export function objects(take){
 base((id,at,fn,lines,moment,layout,...rest)=>{
  if(id==='virtual-aubergine'||id==='virtual-tomato'){
   const tomato=+(id==='virtual-tomato');
   take(id,at,produce(tomato),lines,tomato?'赤红反斩，西红柿内闪过含泪的昔涟线框，金橙色抗氧化物随果汁流向光标。':'赤刃掠过，微笑的昔涟在茄子内闪回，切面翻开，浅金色养分流向你。','赤红瞬斩、昔涟线框、切面与养分',...rest);
  }else take(id,at,fn,lines,moment,layout,...rest)
 });
}
