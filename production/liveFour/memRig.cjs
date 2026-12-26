'use strict';
// Post-Cubism secondary animation. All joints share the same surface.
// Sample the inverse deformation. No independently moving cut edges.
const fs=require('node:fs'), path=require('node:path');
const {PNG}=require('pngjs');
const {sin,cos,min,max,abs,exp,round,floor}=Math;
const file=(dir,n)=>path.join(__dirname,'plates',dir,String(n).padStart(5,'0')+'.png');
const ease=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
function joint(x,y,ox,oy,a){const c=cos(a),s=sin(a);return [(x-ox)*(c-1)-(y-oy)*s,(x-ox)*s+(y-oy)*(c-1)]}
function rig(x,y,u){
 const click=83.576-81.354, gain=ease(u/.32)*ease((click-u)/.197);
 const breathe=sin(5.96*u),lean=sin(4*u), nod=sin(5.27*u)+.7*exp(-(((u-click+.105)/.079)**2));
 const head=ease((958-y)/167)*ease((x-310)/136);
 const tail=ease((553-x)/245)*ease((y-628)/198);
 const [hx,hy]=joint(x,y,572,882,.029*sin(4.36*u-1.62));
 const [tx,ty]=joint(x,y,461,1049,.076*sin(5.4*u-1.48)*tail);
 const right=ease((x-386)/237);
 const [ex,ey]=joint(x,y,416+229*right,648-53*right,(right*2-1)*.058*sin(6.64*u+right*.42)*ease((592-y)/262));
 const [fx,fy]=joint(x,y,603,1054,.061*cos(5.2*u)*ease((y-1074)/158));
 const [ax,ay]=joint(x,y,592,962,.015*lean);
 return [x+gain*(ax+head*(hx+5*sin(3.63*u))+tx+ex+fx), y+gain*(ay+head*(hy-6*nod)+ty+ey+fy+3.8*breathe*ease((1080-y)/196))];
}
function animate(src,n){
 const {width:w,height:h,data:inbuf}=src,out=new PNG({width:w,height:h}),d=out.data;
 const u=n/60-81.354,step=8;
 let jac=1;
 for(let y=120;y<1344;y+=step)for(let x=64;x<992;x+=step){
  const [x0,y0]=rig(x,y,u),[x1,y1]=rig(x+step,y,u),[x2,y2]=rig(x,y+step,u),[x3,y3]=rig(x+step,y+step,u);
  const edge=(a,b,c,d)=>(a*d-b*c)/(step*step);
  jac=min(jac,edge(x1-x0,y1-y0,x2-x0,y2-y0),edge(x3-x2,y3-y2,x2-x0,y2-y0),edge(x3-x2,y3-y2,x3-x1,y3-y1),edge(x1-x0,y1-y0,x3-x1,y3-y1));
  for(let row=0;row<step;row++){
   const v=row/step,xl=x0+(x2-x0)*v,yl=y0+(y2-y0)*v;
   const dx=(x1+(x3-x1)*v-xl)/step,dy=(y1+(y3-y1)*v-yl)/step;
   for(let col=0;col<step;col++){
    let a=xl+col*dx,b=yl+col*dy,i=floor(a),j=floor(b),p=(j*w+i)*4,q=p+4*w;
    a-=i;b-=j;
    const A=(1-a)*(1-b)*inbuf[p+3],B=a*(1-b)*inbuf[p+7],C=b*(1-a)*inbuf[q+3],D=b*a*inbuf[q+7],total=A+B+C+D;
    if(total<.5)continue;
    const k=((y+row)*w+x+col)*4;
    for(let c=0;c<3;c++)d[k+c]=round((A*inbuf[p+c]+B*inbuf[p+c+4]+C*inbuf[q+c]+D*inbuf[q+c+4])/total);
    d[k+3]=round(total);
   }
  }
 }
 if(jac<.55)throw Error('Fold at '+n+' '+jac);
 return {out,jac};
}
async function main(){
 const {isMainThread,workerData,Worker}=require('node:worker_threads');
 if(isMainThread){
  fs.mkdirSync(path.dirname(file('memAttached',4877)),{recursive:true});
  await Promise.all([0,1,2,3].map(slot=>new Promise((res,rej)=>new Worker(__filename,{workerData:slot}).on('error',rej).on('exit',c=>c?rej(Error('worker '+slot)):res()))));
  return;
 }
 let worst=1,missing=0,done=0;
 for(let n=4877+workerData;n<=5050;n+=4){
  const from=file('memFace',n),to=file('memAttached',n);
  if(n>=5015||n/60<=81.354){fs.copyFileSync(from,to);continue}
  const {out,jac}=animate(PNG.sync.read(fs.readFileSync(from)),n);
  for(let y=1030;y<1100;y++)for(let x=365;x<435;x++)if(out.data[(y*out.width+x)*4+3]<128)missing++;
  worst=min(worst,jac);done++;
  fs.writeFileSync(to,PNG.sync.write(out,{deflateLevel:2,filterType:1}));
 }
 console.log({workerData,done,worst,missing});
}
main().catch(e=>{console.error(e);process.exitCode=1});
