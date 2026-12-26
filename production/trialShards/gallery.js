import {T,TAU,PI,cos,sin,R,exp,L,s,sat,rect,spot,star,line,fx,floorShade} from '../src/scenes/draw.js';

// Nearest 60p frame to each attack. First picture already in flight at the incoming cut.
const beats=[3556,3586,3613,3641,3669,3696,3724,3752,3779,3807,3835].map(n=>n/60);
const white='#fff8ee',iris='#9be3ff',rose='#ff94cc',ice='#caf8ff';
const vectors=[[-1,-.5],[.86,.80],[-.23,1.1],[.42,-1.08],[-1,.02],[.88,-.78],[-.84,.82],[1,.13],[-.59,-.96],[.14,.99],[1,-.30]];
// Different broken silhouettes. A negative index means a right-handed fracture.
const facets=[
 [[-1,-.18],[-.73,-.83],[.26,-1],[.98,-.61],[.83,.35],[.88,.55],[.30,.91],[-.66,.75]],
 [[-.90,-.66],[-.29,-1],[.83,-.68],[.67,-.14],[.97,.29],[.46,.67],[-.23,1],[-.95,.40]],
 [[-.98,.08],[-.61,-.87],[.15,-.99],[.75,-.48],[1,.33],[.57,.82],[.40,.73],[-.09,.99],[-.66,.68]],
 [[-.97,-.48],[-.18,-.87],[.61,-.98],[.99,.08],[.68,.75],[-.32,.97],[-.88,.21],[-.79,-.03]],
 [[-1,.39],[-.75,-.54],[-.23,-.98],[.92,-.69],[.73,-.28],[.98,.20],[.33,.97],[-.52,.79]],
 [[-.84,-.4],[-.46,-.99],[.47,-.81],[.99,-.07],[.69,.91],[.30,.82],[.07,.98],[-.64,.52]],
];
const cuts=[1,2,-3,4,-5,6,-1,3,-2,-4,5];
const rotations=[-.043,.087,-.066,-.055,.045,-.084,.039,.024,-.062,.059,-.047];
const cold=['#213668','#6464a0','#fcafca','#fff9d8'];
const warm=['#2a2049','#983c67','#e787a9','#fff7ce'];
const shades=['#a4faff','#ffa9db','#fff5ce','#c2b4ff'];
const linear=(g,x0,y0,x1,y1,arr)=>{
 const d=g.createLinearGradient(x0,y0,x1,y1);
 arr.forEach((c,i)=>d.addColorStop(i/(arr.length-1),c));return d
};
function poly(points){
 const v=new Path2D();v.moveTo(...points[0]);
 for(let i=1;i<points.length;i++)v.lineTo(...points[i]);
 v.closePath();return v
}
function lay(g,p,c,k){
 const a=g.globalAlpha;g.globalAlpha*=sat(k);g.fillStyle=c;g.fill(p);g.globalAlpha=a
}
function bank(env){
 const a=env.art;
 // x,y describe the point (of the original, unmodified picture) placed at the centre of a facet.
 return [[window.lanternPicture,.54,.49,1.38],[a.wink,.477,.461,1.12],[a.user_star,.515,.52,1.36],
   [a.rural,.541,.387,1.10],[window.currentPhotos.crowd,.49,.53,1.32],[window.finale.smile,.531,.49,1.32],
   [window.titanPhotos.opened,.543,.54,1.35],[a.horizon,.644,.386,1.30],[a.bloom,.511,.423,1.12],
   [window.finale.together,.465,.486,1.44],[a.veil,.568,.407,1.16]]
}
function selection(meta,index){
 const a=cuts[index],flip=Math.sign(a),w=[701,614,689,533,736,638,688,718,514,712,598][index],h=[423,450,433,441,434,431,425,442,437,395,439][index];
 const points=facets[Math.abs(a)-1].map(([x,y])=>[x*flip*w,y*h]);
 const inset=points.map(([x,y],i)=>{
   let l=.946+.036*R(i+index*12);
   return [x*l,y*(.903+.073*R(i*9+index))]
 });
 const [im,fx,fy,z]=meta,ratio=im.width/im.height;
 const width=im.src.endsWith('.png')?Math.max(w*2,h*2*ratio)*z:Math.max(w*2/(1-2*Math.abs(fx-.5)),h*2*ratio/(1-2*Math.abs(fy-.5)),w*2*z*.815);
 const height=width/ratio;
 return {index,im,points,inset,path:poly(points),x:-fx*width,y:-fy*height,width,height,w,h}
}
function glass(g,obj,state,u){
 const {index:i,im,points:pts,inset,path,x,y,width,height,w,h}=obj;
 const {k,alpha,cx,cy,roll,yaw,pitch,shine,close}=state;
 T(g,cx,cy,k,roll,alpha);
 // Orthographic projection of a rolling, yawing and pitching shard.
 g.transform(cos(yaw),sin(pitch)*sin(yaw),0,cos(pitch),0,0);
 const coldTone=i%3!==0;
 g.lineJoin='round';
 if(k>.38){
   spot(g,0,0,800,'#150a33',.48);
   T(g,-8,12);
   lay(g,path,linear(g,-w,-h,w,h,['#d6baf3','#241635','#e599c0','#614694','#a0ddff']),.89);
   g.restore()
 }
 T(g);g.clip(path);
 rect(g,-w,-h,2*w,2*h,linear(g,-w,-h,w,h,coldTone?cold:warm));
 if(im.src.endsWith('.png')){
   spot(g,-w*.2,35,w,'#ffcbe4',.63);
   for(let j=0;j<59;j++){
     const px=(R(j+21)*2-1)*w,py=(R(j*13.68)*2-1)*h;
     star(g,px,py,(j%9===1?13:4)*(.5+R(j*6.7)),white,.71);
   }
 }
 g.drawImage(im,x,y,width,height);
 const contrast=linear(g,-w,-h,w,h,['#b3fbff5a','#4134870b','#1d114100','#4e00571c','#ff9fbb52']);
 rect(g,-w,-h,2*w,2*h,contrast);
 const edge=g.createRadialGradient(0,0,240,0,0,w);
 edge.addColorStop(0,'#12061400');edge.addColorStop(1,'#15053491');
 rect(g,-w,-h,2*w,2*h,edge);
 // Partly mirrored chips and varying thickness along the broken glass.
 for(let j=0;j<pts.length;j++){
   const l=(j+1)%pts.length,a=pts[j],b=pts[l],c=inset[l],d=inset[j];
   const hot=.5+.5*cos(.93*j+i+u*5.9),col=shades[(i+j)%4];
   const face=poly([a,b,c,d]);
   if(k>.48){
     T(g,0,0,1,0,.53);g.clip(face);
     g.drawImage(im,x+(a[0]+b[0])*.047,y-39,width,height);g.restore()
   }
   lay(g,face,linear(g,...a,...b,[col+'de',white+'32','#614898a2',ice+'cc']),.44+.39*hot);
   lay(g,poly([a,d,b]),j%2?white:'#634194',.15+.37*hot);
   line(g,...c,...d,white,.9,.66*hot);
   let e=[L(a[0],b[0],.72),L(a[1],b[1],.72)];
   if((i+j)%3===0)lay(g,poly([a,e,[d[0]*.75,d[1]*.74]]),col,.135);
 }
 if(shine>0){
   const at=w*(1.33-2.38*shine);
   rect(g,-w,-h,2*w,2*h,linear(g,at-128,-70,at+170,35,['#ffeced00','#fff7fa14','#fff5de47','#b7eeff0a','#ffeafd00']),.83);
 }
 rect(g,-w,-h,2*w,2*h,'#1b0c3a',.52*(1-close));
 g.restore();
 g.strokeStyle=linear(g,-w,-h,w,h,[ice,'#fff3ce','#eeacfa','#defaff']);g.lineWidth=2.9;g.stroke(path);
 for(let j=0;j<pts.length;j++){
   const hot=Math.pow(.5+.5*Math.sin(j*13.48+u*7.3+i),6);
   if(hot<.048)continue;
   let a=pts[j],b=pts[(j+1)%pts.length],p=(.5+.5*cos(1.9*u+j));
   let hx=L(a[0],b[0],p),hy=L(a[1],b[1],p);
   spot(g,hx,hy,86,shades[j%4],.67*hot);
   star(g,hx,hy,28*hot,white,.98,roll*.5);
   line(g,hx-93*hot,hy,hx+93*hot,hy,white,1.5,hot)
 }
 g.restore()
}
function pose(i,t){
 const d=t-beats[i],end=i===10?64.26:beats[i+1],q=t-end;
 const h=1-s((d+.208)/.208),ex=s((q+.148)/.204);
 const side=1-s((d+.52)/.32),after=s((q-.012)/.67);
 const isFirst=i===0;
 const [dx,dy]=vectors[i],dir=dx<0?-1:1;
 const drift=29*sin(.89*i+4*d);
 const left=ex*(1+.4*after);
 const x0=dir*32+drift,y0=-12*cos(i+.89)+sin(i*1.61+d*3.1)*13;
 const cx=957+x0+h*dx*(810+464*side)+left*(-dx*844+dy*355);
 const cy=461+y0+h*dy*(486+367*side)+left*(-dy*475-dx*287);
 const close=(1-h)*(1-ex);
 const k=(1-h*(.7+.17*side))*(1-ex*(.71+.14*after))*(1+.044*exp(-Math.pow((d-.022)/.059,2))+.093*Math.max(0,d));
 const yaw=dir*(-h*(.71+.61*side)+left*.83)+.1*sin(i*2.34+d*5.32);
 const pitch=(dy*.66+.22)*h+.45*left+.086*sin(i+d*4);
 const roll=rotations[i]+.113*d*dir+(.38+.75*side)*h*dir-.62*left*dir;
 const alpha=s((d+(isFirst?.204:.568))/(isFirst?.152:.154))*(1-s((q-.14)/.42))*(.58+.42*close);
 return {i,k,alpha,cx,cy,roll,yaw,pitch,close,shine:1-s((d+.101)/.262)}
}
function flecks(g,u,p,fg,list){
 const N=fg?26:68;
 for(let i=0;i<N;i++){
   const id=i+57*fg,seed=R(id*37.21+5);
   const t=(R(id*.84+1)+12+u*(.134+.14*seed))%1;
   const r=(fg?610:338)+t*t*(fg?709:817);
   const angle=R(3.49*id+71)*TAU+u*(.113+.14*seed)+.08*sin(t*5.67);
   const a=(.48+.3*cos(2.482*i+u*4.31))*s(t/.15)*(1-s((t-.83)/.17));
   const q=(.28+t)*(.37+.66*seed)*(i%4===1?71:i%8===0?157:25)*(fg?1.42:1);
   const x=960+1.14*r*cos(angle),y=469+.706*r*sin(angle);
   if(x<-180||x>2100||y<-130||y>1044||a<.02||fg&&y>855&&Math.abs(x-960)<513)continue;
   T(g,x,y,q,angle+t*2+9.1*seed,a);
   const m=.40+.60*Math.abs(cos(t*6.4+seed));
   g.scale(m,1);
   const tri=poly([[-.93,-.34],[.61,-.47],[1,.49],[-.565,.176]]);
   if(i%4===0){
     T(g);g.clip(tri);
     let img=list[(i+3)%11].im;
     g.drawImage(img,-1.24,-.76,2.48,1.52);
     g.restore()
   }
   lay(g,tri,linear(g,-1,-.4,1,.55,[white,shades[id%4]+'3d','#6c77bd67',ice]),.85);
   lay(g,poly([[-.93,-.34],[.61,-.47],[-.565,.176]]),shades[id%4],.39);
   g.strokeStyle=white;g.lineWidth=1.07/q;g.stroke(tri);g.restore();
 }
}
let pictures;
export function gallery(env,ctx,t,f){
 const g=ctx.g,u=t-59.265;
 if(!pictures)pictures=bank(env).map(selection);
 const phase=(t-59.297)*130/60;
 const stack=pictures.map((_,i)=>pose(i,t)).filter(p=>p.alpha>.001).sort((a,b)=>a.k-b.k);
 const beat=Math.max(...beats.map(b=>exp(-Math.pow((t-b)/.067,2))));
 fx(ctx,f);ctx.fx.glow=.22;ctx.fx.rays=.048;ctx.fx.raysAt=[960,464];
 ctx.fx.zoomBlur=.0047*beat;ctx.fx.zoomAt=[960,465];
 window.memorySky(g,Math.max(0,u)*1.12,phase);
 rect(g,0,0,1920,1080,'#110626',.48-.07*beat);
 flecks(g,u,phase,0,pictures);
 for(const state of stack)glass(g,pictures[state.i],state,u);
 flecks(g,u,phase,1,pictures);
 floorShade(g,.96);
}
