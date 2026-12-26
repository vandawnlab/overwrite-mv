// Hold every colour, paper and key line on the same registration pins.
// Exposures are calculated once, on the original artwork's canvas coordinates.
import {s,sat} from '../src/scenes/draw.js';
const W=1920,H=1080;
export function layer(w=W,h=H){
 const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
function matte(){
 const c=layer(),g=c.getContext('2d',{willReadFrequently:true});
 g.scale(W/1672,H/941);
 g.fillStyle='white';
 // The transparent veil is on the plate, the orbits stay behind it.
 g.globalAlpha=.32;
 g.fill(new Path2D('M0 678Q112 620 201 552Q256 421 562 293L894 190 1031 273Q1095 345 1259 404Q1393 444 1447 535L1325 471L1197 459 1672 693V941H0Z'));
 g.globalAlpha=1;
 const body=new Path2D(`M493 -4 L981 -4 973 28 Q1034 65 1058 16 Q1054 87 997 69 L1041 121 1065 117 1048 140 Q1081 200 1060 228 Q1117 293 1191 258 Q1156 322 1061 265 Q1106 311 1160 294 Q1138 318 1080 305 Q1012 307 1031 263 Q1056 358 1139 386 L1152 359 1164 396 Q1293 448 1346 489 Q1380 526 1414 536 C1515 529 1547 491 1674 445 L1674 468 Q1574 483 1500 533 L1443 553 1460 569 Q1623 576 1674 624 L1674 722 1610 718 Q1580 686 1502 626 L1452 616 Q1465 617 1472 626 Q1493 630 1475 678 L1544 738 Q1591 718 1615 718 L1675 720 1675 752 Q1545 755 1605 794 L1674 828 1674 941 1636 927 Q1565 913 1554 919 Q1516 914 1445 870 Q1444 898 1411 918 L1407 895 1357 899 Q1373 891 1376 875 Q1280 864 1250 844 L1169 861 1264 943 H1188 L1138 864 1008 887 1092 907 1112 943 H540 Q556 906 644 914 L665 884 492 856 435 944 H324 L279 867 Q254 890 180 922 L86 929 52 943 -3 943 -3 893 Q89 832 139 790 Q143 765 89 757 Q31 763 21 727 L32 721 60 721 Q101 670 176 620 Q55 641 -4 632 L-4 570 Q130 605 390 488 Q454 455 507 395 L510 354 526 371 538 350 536 338 Q516 317 516 277 Q408 341 438 397 Q375 313 551 211 Q449 272 406 217 Q444 267 557 174 L534 132 533 91 550 73 Q524 81 494 48 L551 57 Z`);
 body.addPath(new Path2D('M0 731 Q61 661 195 605 Q259 573 403 548 Q453 534 503 483 Q455 583 405 598 Q281 600 256 617 L244 673 164 685 174 732 64 720 0 867Z M1163 448 Q1238 516 1381 535 L1415 562 1300 552 1168 502 Q1265 581 1454 596 L1450 615 1334 615 Q1227 591 1163 491Z'));
 g.fill(body);
 // Retain the fine leaves above the hair.
 g.fill(new Path2D('M383 0 L424 0 420 40 Q449 2 451 76 L456 90 Q475 50 501 138 Q522 99 555 176 L541 192 Q540 178 550 179 Q461 160 496 137 Q407 110 454 90 Q375 49 422 37Z M1084 0 L1110 0 1088 24 Q1135 32 1054 81 Q1103 76 1032 118 L1022 110 Q1031 47 1054 81 Q1063 -7 1082 22Z'));
 return g.getImageData(0,0,W,H).data;
}
// Two separable passes. Subtract local means for ink with variable stroke widths.
function box(a,r){
 const b=new Float32Array(a.length),c=new Float32Array(a.length),k=1/(2*r+1);
 for(let j=0;j<H;j++){
  const p=j*W;let v=a[p]*r;
  for(let x=0;x<=r;x++)v+=a[p+x];
  for(let x=0;x<W;x++){b[p+x]=v*k;v+=a[p+Math.min(x+r+1,W-1)]-a[p+Math.max(0,x-r)]}
 }
 for(let i=0;i<W;i++){
  let v=b[i]*r;
  for(let y=0;y<=r;y++)v+=b[i+y*W];
  for(let y=0;y<H;y++){c[i+y*W]=v*k;v+=b[i+Math.min(y+r+1,H-1)*W]-b[i+Math.max(y-r,0)*W]}
 }
 return c;
}
export function plates(photo){
 const art=layer(),key=layer(),paper=layer(),violet=layer();
 const g=art.getContext('2d',{willReadFrequently:true});
 g.drawImage(photo,0,0,W,H);
 const src=g.getImageData(0,0,W,H).data,stencil=matte();
 const L=new Float32Array(W*H),mask=new Float32Array(W*H);
 for(let j=0;j<L.length;j++){
   const p=4*j;
   L[j]=(.30*src[p]+.53*src[p+1]+.17*src[p+2]);
   mask[j]=stencil[p+3]/255;
 }
 const a=box(L,1),b=box(a,2),c=box(b,5),d=box(c,10),m=box(mask,4),fringe=box(m,13);
 const A=new ImageData(W,H),B=new ImageData(W,H),C=new ImageData(W,H);
 const ka=A.data,pa=B.data,va=C.data;
 for(let j=0;j<L.length;j++){
   const p=4*j,x=j%W,y=Math.floor(j/W),l=L[j];
   // Backlit stray strands, pages and ribbons need finer keys than the face.
   const grain=.23*Math.max(0,src[p+2]-src[p]-30);
   const outside=1-s((l-58-grain)/61);
   let mat=m[j]*(1-.85*outside*(1-mask[j]));
   // Follow the pale leaves and fingertips without picking up detached orbit segments.
   const nearby=s((fringe[j]-.07)/.36);
   mat=Math.max(mat,s((src[p]-85)/72)*nearby);
   mat*=1-.86*s((66-l)/48)*s((.92-fringe[j])/.66);
   const stray=s((src[p+2]-src[p]-51)/31)*s((src[p+2]-src[p+1]-37)/36)*s((l-64)/66);
   mat*=1-.53*stray*s((y-515)/112)*s((Math.abs(x-960)-481)/252);
   const edge=Math.max(b[j]-l,(c[j]-l)*.70,(d[j]-l)*.44);
   const v=s((edge-2.4)/(19+Math.max(0,175-c[j])*.044));
   const fine=s((a[j]-l-1.6)/7.5);
   const k=Math.max(.86*fine,v);
   const shadow=s((170-l)/105),dark=s((87-l)/53);
   const ink=sat(Math.max(k,.50*dark));
   const shade=6*(1-l/255)+30*shadow+8*s((d[j]-l-1)/9);
   const t=sat((x-600)/880);
   ka[p]=204+41*t+10*k;ka[p+1]=176+36*k;ka[p+2]=255;
   ka[p+3]=255*mat*sat(k*1.17);
   pa[p]=251-shade-(218-shade)*ink;
   pa[p+1]=249-shade-(227-shade)*ink;
   pa[p+2]=255-shade*.49-(196-shade*.49)*ink;
   pa[p+3]=255*mat;
   va[p]=134+38*t-50*shadow+88*k;
   va[p+1]=88-44*shadow+104*k;
   va[p+2]=192+23*(l/255)-37*shadow+64*k;
   va[p+3]=255*mat;
 }
 key.getContext('2d').putImageData(A,0,0);
 paper.getContext('2d').putImageData(B,0,0);
 violet.getContext('2d').putImageData(C,0,0);
 return {art,key,paper,violet};
}
