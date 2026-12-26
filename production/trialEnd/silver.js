// A second rendering of the last exposure, in white pencil. Work at delivery
// resolution, in the same coordinate system as the camera and the two shards.
import {R,sat,s,star} from '../src/scenes/draw.js';
const W=1920,H=1080;
let plate;
function blur(src,k){
 const tmp=new Float32Array(W*H),dst=new Float32Array(W*H),n=2*k+1;
 for(let y=0;y<H;y++){
   let a=y*W,sum=0;
   for(let j=-k;j<=k;j++)sum+=src[a+Math.max(j,0)];
   for(let x=0;x<W;x++){
     tmp[a+x]=sum/n;sum+=src[a+Math.min(x+k+1,W-1)]-src[a+Math.max(x-k,0)];
   }
 }
 for(let x=0;x<W;x++){
   let sum=0;
   for(let j=-k;j<=k;j++)sum+=tmp[x+Math.max(j,0)*W];
   for(let y=0;y<H;y++){
     dst[x+y*W]=sum/n;sum+=tmp[x+Math.min(y+k+1,H-1)*W]-tmp[x+Math.max(y-k,0)*W];
   }
 }
 return dst;
}
export function silver(){
 if(plate)return plate;
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(window.finale.smile,0,0,W,H);
 const data=g.getImageData(0,0,W,H),d=data.data,l=new Float32Array(W*H);
 for(let i=0;i<l.length;i++)l[i]=d[4*i]*.24+d[4*i+1]*.52+d[4*i+2]*.24;
 const a=blur(l,1),b=blur(a,3),broad=blur(b,5);
 const {min,max,abs,sqrt}=Math;
 let seed=3907;
 for(let y=0;y<H;y++)for(let x=0,i=y*W;x<W;x++,i++){
   let v=0;
   if(x>4&&x<W-5&&y>4&&y<H-5){
     const gx=a[i+1]-a[i-1],gy=a[i+W]-a[i-W],mag=sqrt(gx*gx+gy*gy);
     // One compact ridge along each contour plus thinner interior construction strokes.
     const j=abs(gx)>abs(gy)?1:W;
     const rise=abs(a[i+2*j]-a[i]),fall=abs(a[i-2*j]-a[i]);
     const ridge=s((mag-2.6)/19)*max(.16,sat(1.83-1.29*max(rise,fall)/max(1,abs(a[i+j]-a[i-j]))));
     const pencil=s((b[i]-a[i]-.55)/8.3);
     const soft=s((broad[i]-a[i]-1.8)/14.6);
     // Let the details of the face dominate the hotter flame contours.
     const face=1-s((abs(x-1005)-395)/355);
     seed=(Math.imul(1664525,seed)+1013904223)>>>0;
     const grain=.81+.19*seed/4294967296;
     const hatch=((x+2*y)%10<2 || (3*x-y)%19===0)?.2:0;
     v=sat(max(ridge*1.2,pencil*.78,soft*.25)+hatch*soft+.12*pencil)*grain*(.48+.62*face);
   }
   d[4*i]=d[4*i+1]=d[4*i+2]=v*255;d[4*i+3]=255;
 }
 g.putImageData(data,0,0);
 g.scale(W/2276,H/1280);
 g.lineCap=g.lineJoin='round';g.strokeStyle='#fff';
 function nib(str,width,opacity=1){
   const stroke=new Path2D(str);
   g.lineWidth=width;g.globalAlpha=opacity;g.stroke(stroke);
   g.save();g.translate(-2.5,3);g.lineWidth=.9;g.globalAlpha=opacity*.53;g.stroke(stroke);g.restore();
 }
 // Fine secondary pencil marks following the eyelids, irises, mouth and jawline.
 nib('M940 512 Q1029 455 1134 532 M1298 533 Q1386 469 1502 532',3.3);
 nib('M960 556 Q1000 575 1088 563 M1342 572 Q1416 588 1455 576',2.3);
 nib('M1044 511 L1058 530 1044 550 1031 530Z M1384 525 L1398 544 1384 564 1370 544Z',3.7);
 nib('M1149 770 Q1170 772 1195 777 Q1223 777 1259 772 M1209 640 L1209 677',2.7,.95);
 nib('M1100 855 L1193 913 Q1202 917 1213 911 L1319 854 M1379 700 L1419 679 M1059 800 L1079 787',2,.8);
 nib('M553 627 Q601 642 633 630 M1727 463 Q1817 552 1909 521 M1029 199 Q1072 106 1165 0 M1175 510 Q1285 372 1318 198',1.4,.72);
 g.globalAlpha=1;
 star(g,1008,515,9,'#ffffff');star(g,1353,531,8,'#ffffff');
 plate=c;return c;
}
