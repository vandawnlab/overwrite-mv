import {turnHalf} from './volume.js';
import {objects as base} from '../trialSwitch/role.js';
import {P,TAU,PI,cream,hot,pink,dark,blue,mono,serif,sans,R,sat,s,E,L,T,rect,spot,ring,star,line,path,txt,crop,click,cursor,fx,dust,floorShade,exp,sin,cos,min,max,abs,floor,sqrt} from '../src/scenes/draw.js';
import {sky,boiler,vegetable,aub,tom,glint} from '../trialHarvest/botany.js';
import {impact,slash} from '../trialHarvest/impact.js';
import {flesh} from '../trialHarvest/flesh.js';
import {flow} from '../trialHarvest/sap.js';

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
 const slide=E((d-.059)/.55),flip=s((d-.067)/.512);
 const rise=pulse(d,.499,.149),ebb=pulse(d,.808,.185);
 const roll=(-.17+.062*sin(3.1*u))*(1-s((u-.77)/.57));
 const z=(.54+.55*E(u/.42)+.013*f.beatPulse)*(1-(id?.174:.145)*flip);
 const angle=p.angle+roll;
 const roots=[];
 T(g,x,y,z);g.scale(m,1);g.rotate(angle);
 if(slide<=.0001)body(g,id,p,u);
 else for(const j of [-1,1]){
   const pitch=flip*((id?.734:.89)+.19*rise-.105*ebb+.084*sin(d*4+j*.44));
   const yaw=flip*(.247*sin(d*3.45-.48+j*.8)+j*.064);
   const open=r*(id?.843:1)*sin(pitch)+(id?52:50)*slide+12*rise+3*sin(4*d)*flip;
   const drift=j*(28*slide+12*rise)+flip*17*sin(d*3.45-.29);
   const twist=flip*(j*(.32+.175*rise-.10*ebb)+.144*sin(d*3.72+j*.65));
   T(g,drift,j*open,1,twist);
   const [rx,ry]=turnHalf(g,id,p,j,pitch,yaw,pulse(d,.212,.128),t);
   const localX=rx*cos(twist)-ry*sin(twist)+drift;
   const localY=rx*sin(twist)+ry*cos(twist)+j*open;
   roots.push({x:x+m*z*(cos(angle)*localX-sin(angle)*localY),y:y+z*(sin(angle)*localX+cos(angle)*localY),side:j});
   g.restore()
 }
 slash(g,Math.round(d*60));g.restore();return roots;
}

let layer;
function graded(g,t,u,d,id,f,x,y,m){
 // The liquid starts at 0.24/0.33 s after the blade. Both fruit surfaces fade with the outflow.
 const power=sat((d-.244)/1.353);
 const value=power*.49+.51*s(power);
 if(!value)return model(g,t,u,d,id,f,x,y,m);
 const res=g.canvas.width>=3000?2:1;
 if(!layer||layer.width!==1056*res){
   layer=document.createElement('canvas');layer.width=1056*res;layer.height=1080*res;
 }
 const left=id?864:0,fg=layer.getContext('2d');
 fg.setTransform(res,0,0,res,-left*res,0);
 fg.clearRect(left,0,1056,1080);
 const roots=model(fg,t,u,d,id,f,x,y,m);
 g.save();
 g.filter='saturate('+(1-.986*value)+') brightness('+(1-.404*value)+') contrast('+(1-.348*value)+')';
 g.drawImage(layer,left,0,1056,1080);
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
  const roots=graded(g,t,u,d,id,f,x,y,m);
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
   take(id,at,produce(tomato),lines,tomato?'赤红反斩，西红柿内闪过含泪的昔涟线框，金橙色抗氧化物随果汁流向光标。':'赤刃掠过，微笑的昔涟在茄子内闪回，切面翻开，浅金色养分流向你。','赤红瞬斩、昔涟线框、养分流出，切面逐渐失色',...rest);
  }else take(id,at,fn,lines,moment,layout,...rest)
 });
}
