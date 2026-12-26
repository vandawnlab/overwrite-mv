import {T,s,PI,TAU,sat,cos,sin,R,rect,ring,line,star,spot,txt,path,serif,mono} from '../src/scenes/draw.js';
import {witness} from './wire.js';
import {spatter} from './spatter.js';

const jolts=[[29,-21,.031,1.065],[-41,29,-.044,1.105],[26,18,.022,1.081],[-25,-24,-.019,1.072],[21,13,.014,1.058],[-19,-10,-.012,1.05],[13,9,.008,1.038],[-8,-5,-.004,1.021]];
// A long taper, like the blade's arc drawn in a single brush stroke. Its
// leading point accelerates past the face in just over two exposures.
export function slash(g,F) {
 if(F< -2.01||F>2.01)return;
 const tip=[-362,-107,300,868,1590][F+2];
 T(g,tip,0,1,0,F===2?.72:1);
 const len=tip+1080;
 g.scale(len/1350,F===-2?.62:F===2?.51:1);
 const c=g.createLinearGradient(0,-100,0,19);
 [[0,'#49000d'],[.38,'#ac0018'],[.67,'#e60016'],[.88,'#ff1425'],[1,'#86000d']].forEach(([v,col])=>c.addColorStop(v,col));
 g.shadowColor='#ff001e';g.shadowBlur=27;
 path(g,'M10 -1 Q-184 -103 -572 -86 Q-916 -72 -1390 94 L-1330 172 Q-760 -20 10 -1Z',c);
 g.shadowBlur=0;
 path(g,'M9 -1 Q-225 -86 -561 -61 Q-951 -31 -1349 131 Q-920 -13 -521 -22 Q-243 -46 9 -1Z','#5f0012');
 path(g,'M10 -1 Q-303 -54 -733 8 Q-1038 53 -1353 143 L-1340 185 Q-733 -12 10 -1Z','#ff0021');
 path(g,'M10 -1 C-254 -17 -763 7 -1354 184 Q-699 -20 10 -1Z','#ffd0ab');
 path(g,'M10 -1 Q-115 -27 -344 -15 Q-248 -12 10 -1Z','#fffdec');
 path(g,'M-99 -39 Q-396 -173 -1190 25 Q-631 -106 -99 -39Z','#ed0018');
 path(g,'M-150 -3 Q-570 -13 -1239 184 Q-717 -5 -150 -3Z','#fffbfb');
 path(g,'M-198 19 Q-632 9 -1187 186 Q-747 24 -198 19Z','#e80020');
 for(let i=0;i<17;i++){
   const u=R(991*i)*1035+73,v=(R(63*i)-.61)*112+.000084*u*u;
   const h=124+R(i*31)*286;
   line(g,-u,v,-u-h,v+h*(u*.00025),i%4?'#ff062a':'#ff9689',.92+R(56*i)*4.1,.72)
 }
 g.restore();
 if(F<2){
  spot(g,tip,0,115,'#ff0013',.68);
  star(g,tip,0,36,'#ffebe1',1,.1);
  T(g,tip,0);g.scale(1,.042);spot(g,0,0,249,'#fffced');g.restore()
 }
}
function charge(g,id,F) {
 const seed=id*167;
 for(let i=1;i<=118;i++){
   const a=R(seed+5*i)*TAU,out=1390+R(i*109)*694;
   const r=(i%6===0?378:467)+R(i*82)*692+F*12;
   const spread=(.9+R(i*267)**5*13.8)*(1-.024*F);
   T(g,0,0,1,a,(.06+.72*R(i*83))*(1-.11*F));
   path(g,'M'+r+' 0L'+out+' '+(-spread)+'L'+(out-24)+' '+spread+'Z','#fff');
   g.restore();
 }
}
function schematic(g,id,u,x,y,m,F,px,py) {
 const ax=960+m*383;
 const col='#fff',word=id?'tomato()':'eggplant()';
 T(g,x,y,1,u*.18);
 for(let i=0;i<3;i++)ring(g,0,0,344+i*12,col,i===1?2.25:1.22,.7);
 for(let i=0;i<60;i++){
   g.rotate(TAU/60);
   line(g,348,0,i%5?361:387,0,col,i%5?1.45:3,.8);
   if(i%15===0)star(g,357,0,19,col);
 }
 ring(g,0,0,412,col,1.55,.83,0,TAU,99);
 g.restore();
 txt(g,'me = new',ax,253,33,col,mono,400,'center',.87);
 txt(g,word,ax,386,id?137:122,col,serif,900,'center',1,0,2.7);
 const str='send(you, '+(id?'antioxidants':'nutrients')+');';
 const count=Math.floor(str.length*sat((u-1.48)*1.53));
 const tx=ax-str.length*8.98;
 txt(g,str.slice(0,count),tx,547,30,col,mono,700,'left',.97);
 rect(g,tx+count*18.05,525,4,40,col);
 T(g,px,py,1.12);
 path(g,'M0 0L14 63L29 44L50 40Z M36 52H104V89H36Z','#000','#fff',2.6);
 txt(g,'YOU',49,71,23,col,mono,800);
 g.restore()
}
export function impact(ctx,id,t,u,F,p,x,y,m,px,py) {
 const g=ctx.g, bw=F>=3;
 if(!id)y+=Math.max(0,39-5.5*F);
 const [dx,dy,rot,zoom]=jolts[F];
 Object.assign(ctx.fx,{rgbSplit:0,aberration:0,glow:bw?0:.19,desat:bw?1:0,
  shake:[m*dx,dy],rot:m*rot,zoom,scan:.13,vignette:.39,glitch:0,hud:0});
 rect(g,0,0,1920,1080,'#000');
 T(g,x,y);g.scale(m,1);
 charge(g,id,F);g.restore();
 schematic(g,id,u,x,y,m,F,px,py);
 const angle=p.angle;
 T(g,x,y);g.scale(m,1);g.rotate(angle);
 T(g,0,0,1,0,bw?[.24,.16,.093,.045,0][F-3]:1);
 spatter(g,F,id,bw);g.restore();
 // The same clipping plane is used for her outline and the coloured halves.
 const z=(id?1.23:1.25)-.017*F;
 const gap=[0,0,0,0,2,5,11,20][F];
 for(const side of [-1,1]){
   T(g,side*gap*.25,side*gap,z);
   g.beginPath();g.rect(-570,side===-1?-556:0,1140,556);g.clip();
   g.rotate(-angle);g.translate(-p.x,-p.y);
   witness(g,id,u,F);g.restore()
 }
 if(!bw)slash(g,F);
 else{
   T(g,0,0,1,0,.95-(F-3)*.188);
   path(g,'M-1185 74 Q-510 -18 -207 -5 L-43 0 Q-614 -4 -1185 74Z M115 0 Q646 -9 1447 -161 Q772 1 115 0Z','#fff');
   for(let j=0;j<14;j++){
     const k=j%2?-1:1,r=247+R(13*j)*521+F*14;
     const y=R(91*j)*62-29;
     line(g,k*r,y,k*r+k*R(18*j)*421,y-4,'#fff',j%3===1?3:1.5,.72)
   }
   g.restore();
 }
 g.restore()
}
