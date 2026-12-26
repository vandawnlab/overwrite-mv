import {T, rect, path, s, PI, sin, cos, ring, line, sat} from '../src/scenes/draw.js';
import {aub,tom} from './botany.js';

// Live contour pass. Keep thin highlights, shadows around the eyes, and the
// character's original hair ink at different widths. One cache per shot.
const wire=[];
function exposure(id) {
 if (wire[id]) return wire[id];
 const art=id?window.frontOriginal:window.titanPhotos.opened;
 const canvas=document.createElement('canvas'),w=canvas.width=1120,h=canvas.height=1024;
 const g=canvas.getContext('2d',{willReadFrequently:true});
 const cx=id?1204:1375,cy=id?559:620;
 g.drawImage(art,cx-765,cy-665,1530,1399,0,0,w,h);
 const data=g.getImageData(0,0,w,h),p=data.data,l=new Float32Array(w*h);
 for(let i=0;i<l.length;i++)l[i]=.26*p[4*i]+.64*p[4*i+1]+.10*p[4*i+2];
 function smooth(a,r){
  const t=new Float32Array(w*h),o=new Float32Array(w*h),k=1/(2*r+1);
  for(let y=0;y<h;y++){
    const i=y*w;let sum=a[i]*r;
    for(let x=0;x<=r;x++)sum+=a[i+x];
    for(let x=0;x<w;x++){t[i+x]=sum*k;sum+=a[i+Math.min(w-1,x+r+1)]-a[i+Math.max(0,x-r)]}
  }
  for(let x=0;x<w;x++){
    let sum=t[x]*r;
    for(let y=0;y<=r;y++)sum+=t[y*w+x];
    for(let y=0;y<h;y++){o[y*w+x]=sum*k;sum+=t[Math.min(h-1,y+r+1)*w+x]-t[Math.max(0,y-r)*w+x]}
  }
  return o;
 }
 const a=smooth(l,1),b=smooth(a,4),c=smooth(b,11);
 const key=new Float32Array(w*h);
 for(let j=w+1;j<l.length-w-1;j++){
   const edge=Math.max((b[j]-a[j])*.97,(c[j]-a[j])*.66,(a[j]-l[j])*1.1);
   const slope=Math.hypot(a[j+1]-a[j-1],a[j+w]-a[j-w]);
   key[j]=Math.max(s((edge-1.35)/12),s((slope-10)/34)*.72,s((125-l[j])/70)*.95);
 }
 for(let j=w+1;j<l.length-w-1;j++){
   const v=Math.max(key[j],.79*Math.max(key[j+1],key[j-1],key[j-w],key[j+w]));
   const hatch=((j%w+Math.floor(j/w)*.65)%11)<1.5?.33*s((190-l[j])/82):0;
   const ink=255*sat(v*1.29+hatch);
   p[4*j]=p[4*j+1]=p[4*j+2]=ink;p[4*j+3]=255;
 }
 g.putImageData(data,0,0);
 return wire[id]=canvas;
}
const bell='M89 -241 Q118 -258 112 -314 Q153 -317 157 -295 L136 -239 Q202 -239 222 -158 Q193 -187 166 -178 L207 -77 Q134 -165 119 -155 L84 -86 L72 -167 L-12 -131 Q6 -206 58 -221 Z';
const calyx='M-3 -14 Q-32 -28 -18 -96 L6 -103 Q-2 -55 20 -17 L113 -46 L54 -4 L151 49 L28 17 L-7 107 L-29 15 L-145 49 L-51 -3 L-103 -52 Z';

export function witness(g,id,u,frame) {
 const body=id?tom:aub;
 const silhouette=new Path2D(body);
 g.save();g.clip(silhouette);rect(g,-400,-400,800,800,'#000');
 const a=exposure(id),zoom=(id?.544:.444)*(1+.009*frame);
 // Her eyes lie across the narrowest part of the eggplant. Counter the
 // tomato's mirror so that the rose stays on the same side of the face.
 T(g,id?3:-25,id?1:30,zoom,id?0:-.09);
 if(id)g.scale(-1,1);
 g.drawImage(a,-560,-487);
 g.globalCompositeOperation='lighter';g.globalAlpha=.235;
 g.drawImage(a,-558,-487);g.drawImage(a,-560,-485);
 // The rhombus in each iris needs its own negative space at video size.
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 const eyes=id?[[1043,532,.02],[1385,543,.02]]:[[1237,513,.63],[1499,704,.57]];
 for(const [xx,yy,tilt] of eyes) {
   T(g,(xx-(id?1204:1375))*.732,(yy-(id?559:620))*.732,id?1:.84,tilt);
   ring(g,0,0,26,'#070707',0,1,0,2*PI,21);
   ring(g,0,0,26,'white',2.1,1,.22,PI-.22,21);
   path(g,'M0 -17 L12 0 L0 17 L-12 0 Z','#fff');
   path(g,'M0 -9 L6 0 L0 9 L-6 0 Z','#000');
   ring(g,-17,-7,4.6,'white',0);ring(g,16,6,3.2,'white',0);
   g.restore();
 }
 g.restore();
 // A bowed coordinate net recedes around her eyes.
 T(g,id?0:-30,id?0:28,1,id?0:.48);
 for(let j=-9;j<=9;j++){
   const v=j*28,alpha=.083+.45*s((Math.abs(v)-63)/132);
   g.beginPath();g.moveTo(v*.6,-380);g.quadraticCurveTo(v*1.51,0,v*.6,380);
   g.moveTo(-355,v*.76);g.quadraticCurveTo(0,v*1.42,355,v*.76);
   g.strokeStyle='rgba(250,250,250,'+alpha+')';g.lineWidth=1.15;g.stroke();
 }
 g.restore();g.restore();
 g.lineJoin='round';
 path(g,body,null,'#fff',4.55);
 T(g,0,0,.977,0,.7);path(g,body,null,'#fff',1.1);g.restore();
 if(id){
  T(g,0,-172,1,.12*sin(u));
  path(g,calyx,'#000','#fff',3.7);
  for(let [x,y] of [[0,76],[-101,32],[108,30],[-7,-78]])line(g,0,0,x,y,'#fff',1.8);
  g.restore();
 }else{
  path(g,bell,'#000','#fff',3.6);
  path(g,'M11 -155 Q80 -223 105 -216 L106 -131 L119 -208 Q167 -179 183 -111 Q167 -194 118 -230 Q72 -230 11 -155','#fff');
 }
}
