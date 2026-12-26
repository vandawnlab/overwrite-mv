// Render all four exposures in the same camera registration. RGB, alpha and
// the relief gradients are sampled once from the user's original hand plate.
import {s,sat,min,max,abs,sin,cos,exp} from '../src/scenes/draw.js';
const W=1672,H=941,N=W*H;
function smooth(a,r){
 const t=new Float32Array(N),o=new Float32Array(N),k=1/(2*r+1);
 for(let y=0;y<H;y++){
    const i=y*W;let sum=a[i]*r;
    for(let x=0;x<=r;x++)sum+=a[i+x];
    for(let x=0;x<W;x++){t[i+x]=sum*k;sum+=a[i+min(W-1,x+r+1)]-a[i+max(0,x-r)]}
 }
 for(let x=0;x<W;x++){
    let sum=t[x]*r;
    for(let y=0;y<=r;y++)sum+=t[y*W+x];
    for(let y=0;y<H;y++){o[y*W+x]=sum*k;sum+=t[min(H-1,y+r+1)*W+x]-t[max(0,y-r)*W+x]}
 }
 return o;
}
function layer(){let c=document.createElement('canvas');c.width=W;c.height=H;return c}
let images;
const trig=x=>abs(x-Math.round(x));
export function plates(art){
 if(images)return images;
 const raw=layer().getContext('2d',{willReadFrequently:true});
 raw.drawImage(art,0,0);
 const d=raw.getImageData(0,0,W,H).data;
 const L=new Float32Array(N),alpha=new Float32Array(N),depth=new Float32Array(N);
 for(let i=0;i<N;i++){
   const j=i*4;alpha[i]=d[j+3]/255;
   L[i]=.25*d[j]+.64*d[j+1]+.11*d[j+2];
 }
 const a=smooth(L,1),b=smooth(a,3),c=smooth(b,8),h=smooth(c,18),m=smooth(alpha,2),v=smooth(m,12);
 for(let i=0;i<N;i++) {
   depth[i]=.045*a[i]+.084*b[i]+.145*c[i]+.248*h[i]+39*v[i]+5*m[i];
 }
 const plates=[0,1,2,3].map(()=>new ImageData(W,H));
 const [negative,paint,clay,wire]=plates.map(x=>x.data);
 for(let i=0;i<N;i++){
   if(alpha[i]<.015)continue;
   const p=i*4,r=d[p],g=d[p+1],blue=d[p+2],l=L[i],x=i%W,y=(i/W)|0;
   const a0=d[p+3],stroke=s((max(.9*(b[i]-l),.66*(c[i]-l),.41*(h[i]-l))-2.9)/22);
   const contour=s((.97-m[i])/.41)*s((alpha[i]-.16)/.72);
   // Tonal inversion beneath the crimson channel, with rose-lit blacks.
   const inv=sat((251-l)/174);
   negative[p]=9+228*inv+47*stroke+42*contour;
   negative[p+1]=2+max(0,231-g)*.46+99*inv**5;
   negative[p+2]=16+max(0,239-r)*.68+84*inv**4;
   negative[p+3]=a0;

   const warm=s((r-blue+9)/52),violet=s((blue-r+8)/75);
   const paper=((x*79+y*37+(x*y%239))%41)/41-.5;
   const wash=1.17*(l-152)+121+33*s((l-225)/27)+paper*14;
   const pigment=1.58+.36*(1-stroke);
   const outline=sat(.72*stroke+.66*contour);
   paint[p]=(wash+(r-l)*pigment+29*warm+22-42*violet)*(1-outline)+66*outline;
   paint[p+1]=(wash+(g-l)*pigment-12+16*warm)*(1-outline)+25*outline;
   paint[p+2]=(wash+(blue-l)*pigment+22-41*warm)*(1-outline)+81*outline;
   paint[p+3]=a0;

   // Three scales of relief soften into a pearl-white diffuse surface.
   const nx=(depth[i-(x>1?2:0)]-depth[i+(x<W-2?2:0)])*.116;
   const ny=(depth[i-(y>1?W*2:0)]-depth[i+(y<H-2?W*2:0)])*.116;
   const nz=1/Math.sqrt(1+nx*nx+ny*ny);
   const lambert=sat((.79-.42*nx-.49*ny)*nz);
   const spec=sat((.93-.23*nx-.284*ny)*nz)**19;
   const occlusion=22*(1-v[i])+sat((h[i]-a[i])/46)*39+stroke*39+max(0,189-c[i])*.23;
   const value=162+89*lambert+9*spec-occlusion;
   clay[p]=value+4;clay[p+1]=value+2;clay[p+2]=value+10+(1-lambert)*7;clay[p+3]=a0;

   const U=(x+.45*h[i]+.3*c[i])*.036,V=(y+.26*h[i]-.21*c[i]+4*sin(x*.064))*.036;
   const grid=(1-s((min(trig(U),trig(V),trig(U+V))-.006)/.047))*(.38-.26*s((l-201)/37));
   const trace=max(contour,.98*stroke,s((abs(a[i]-c[i])-7)/31)*.5,grid);
   const light=trace**.81;
   wire[p]=15+202*light;wire[p+1]=11+179*light+19*grid;wire[p+2]=28+227*light;
   wire[p+3]=a0*(.68+.32*sat(light*5));
 }
 images=plates.map(p=>{const can=layer();can.getContext('2d').putImageData(p,0,0);return can});
 return images
}
