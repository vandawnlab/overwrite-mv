// Two-tone intaglio. Run once per image. Preserve the original drawings' specular cuts.
// All silhouettes and joints use the coordinates of the supplied 2275 x 1280 plate.
import {T,R,rect,ring,spot,line,star,TAU,sat,L,E,s} from '../src/scenes/draw.js';
const {cos,sin,abs,min,max,sqrt,floor}=Math;
const cinnabar = [[4,1,8],[12,2,10],[38,2,11],[82,3,12],[133,4,18],[194,7,19],[232,20,23],[250,66,48],[255,182,140],[255,244,220]];
function print(img,colors){
 const c=document.createElement('canvas'),w=c.width=img.width,h=c.height=932;
 const g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,0,0);
 const frame=g.getImageData(0,0,w,h),data=frame.data,l=new Float32Array(w*h);
 for(let k=0,i=0;k<l.length;k++,i+=4){
   l[k]=(data[i]*.54+data[i+1]*.33+data[i+2]*.13)/255;
 }
 let seed=7731;
 for(let k=0,i=0;k<l.length;k++,i+=4){
   let x=k%w,y=floor(k/w),v=l[k],next=l[k+w+1]??v,prev=l[k-w-1]??v;
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   const grain=(seed/4294967296-.5);
   const etch=((x+2*y)%8<2?-.056:.016)*min(1,v*5)*(1-v);
   const relief=min(.31,abs(next-prev)*.6);
   let z=9*sat(v*(y<390?.92:1)+relief+etch+grain*(.023+.078*v));
   let a=min(8,floor(z)),p=z-a;
   p=L(p,s(p),.72);
   for(let j=0;j<3;j++)data[i+j]=L(colors[a][j],colors[a+1][j],p);
 }
 g.putImageData(frame,0,0);
 return c
}
let plates;
export function prepare(){
 if(!plates) plates={hull:print(window.tomb.mechanism,cinnabar)};
 return plates
}
// Paths follow the blade edges. Each hand, forearm and upper arm has its own pivot.
const parts=[
 [1036,563,.43,'M1047 562 L1007 525 988 550 933 532 901 549 924 577 900 612 937 599 1002 586 1038 599 1056 579Z M918 558 L875 560 840 551 823 578 842 620 886 584 916 573Z M855 549 L703 493 Q661 467 643 503 L645 519 Q657 507 746 576 L842 618 823 570Z'],
 [655,505,-.47,'M632 588 L630 480 606 439 595 391 598 486 588 416 589 349 580 314 593 304 608 324 619 375 624 342 648 311 650 281 664 299 655 336 637 358 624 390 652 342 681 326 684 345 666 380 698 396 684 414 680 454 656 473 648 543 639 581Z M622 502 L628 498 625 606 621 600Z'],
 [1011,740,.32,'M1079 703 Q1030 668 989 674 L1014 724 961 694 912 683 870 663 845 664 851 701 932 715 998 761 1035 761Z M868 664 L654 634 622 652 714 676 791 697 845 698Z M609 658 L619 634 598 623 570 577 557 590 567 623 554 637 475 714 539 679 503 744 556 703 578 686Z M598 668 L564 708 510 730 540 701Z'],
 [1000,805,.39,'M1059 777 L1027 788 1010 750 981 775 944 783 884 764 876 792 891 823 966 829 1020 819 1035 843Z M870 785 L824 785 719 814 677 811 695 858 721 844 848 815 871 819Z M693 829 L580 869 534 866 501 881 452 898 492 906 540 929 573 897 643 874 688 859Z']
].map(([x,y,r,d])=>({x,y,r,mask:new Path2D(d)}));
const crown=new Path2D('M147 26 H2127 V139 Q2057 273 1343 299 L1345 350 1313 373 1309 473 1244 570 1289 653 1268 700 1300 762 1373 930 H900 L972 807 1019 743 992 694 1010 658 1074 631 1041 561 997 530 980 428 951 340 930 303 Q244 274 147 140 Z');
const spur=new Path2D('M961 172 L909 215 911 247 749 284 685 331 718 362 735 428 757 423 843 341 952 296Z');
const emblem=new Path2D('M708 492 L1049 484 1140 376 1230 483 1587 492 1587 503 1240 510 1144 588 1041 511 709 502Z ');
function stamp(g,mask,img,dark,region){
 g.save(); g.clip(mask);
 if(region){const [x,y,w,h]=region;g.drawImage(img,x,y,w,h,x,y,w,h)}
 else g.drawImage(img,0,0);
 if(dark>.005)rect(g,0,0,2275,933,'#050108',dark);
 g.restore()
}
function arms(g,img,t,shade,beat,pressure){
 for(const d of [-1,1]){
  T(g,1141.5,0);g.scale(d,1);g.translate(-1141.5,0);
  stamp(g,spur,img,shade,[678,168,306,270]);
  // The first pair lock open. The lower pair are the last to unfold.
  for(const [i,m] of parts.entries()){
   const delay=[0,0,.071,.149][i]+d*.018;
   const phase=max(0,t-166.125-delay);
   const fold=1-E(phase/.36), weight=1-Math.exp(-phase*3);
   const jolt=.108*sin(phase*23)*Math.exp(-phase*6);
   const drag=weight*(.044*sin(t*2.9+i*.56+d*.24)+.023*beat);
   const angle=fold*m.r+jolt+drag*(i===3?-1:1)+pressure*(i<2?.18:-.26);
   g.save();
   if(i===1){ // inherit the elbow movement before rotating the wrist
     const a=parts[0];
     g.translate(a.x,a.y);g.rotate(fold*a.r+jolt+weight*(.044*sin(t*2.9+d*.24)+.023*beat)+pressure*.18);g.translate(-a.x,-a.y)
   }
   g.translate(m.x,m.y);g.rotate(angle);g.translate(-m.x,-m.y);
   g.strokeStyle='rgba(255,31,28,'+(.48+.31*beat)+')';g.lineWidth=1.3;g.stroke(m.mask);
   stamp(g,m.mask,img,shade,[445,278,635,654]);g.restore()
  }
  g.restore()
 }
}
// The turbine and the pupil move at different speeds. The spine sinks into an ink wash.
function iris(g,img,t,k,b,press){
 const u=t-166.35,rate=.46*u+.64*E(u/.47)+.81*press;
 T(g,1151,206);
 g.save();g.rotate(rate);
 g.beginPath();g.arc(0,0,108,0,TAU);g.clip();
 g.drawImage(img,1041,96,220,220,-110,-110,220,220);
 g.restore();
 for(let i=0;i<3;i++){
   const r=100+i*11;
   for(let j=0;j<5;j++){
    const a=TAU*j/5+(i%2?-1:1)*rate*(i+1);
    ring(g,0,0,r,i===1?'#ff3831':'#ffb794',i===1?2.2:.72,.28+.38*k,a,a+1.03)
   }
 }
 ring(g,0,0,44,'#34000a',0); ring(g,0,0,43,'#ff2327',2.2,.9);
 const open=1-s((t-165.825)/.21)+s((u+.29)/.36);
 g.scale(1,.025+.975*open);
 spot(g,0,0,115,'#ff0008',.51+.34*b);
 for(let j=0;j<108;j++){
   let a=j*TAU/108-rate*.63;
   let r=16+10*R(j+56),l=38+14*R(j);
   line(g,cos(a)*r,sin(a)*r,cos(a)*l,sin(a)*l,j%7?'#ff3a22':'#ffd1aa',j%4?1:2,.5)
 }
 // When the last orbit is absorbed the aperture goes black.
 const abyss=s((t-169.437)/.145)*press;
 const focus=(1-.37*press+.12*b)*(1+abyss*2.36);
 if(abyss>.01){
   ring(g,0,0,97*abyss,'#17000b',0,abyss*.66);
   ring(g,0,0,80*abyss,'#e01b16',1,.65*abyss);
   for(let j=0;j<96;j++){
     const r=63+R(j)*33,a=j*TAU/96-.26*rate;
     line(g,cos(a)*r,sin(a)*r,cos(a+.06)*36,sin(a+.06)*36,'#bd040c',.9,abyss)
   }
 }
 ring(g,0,0,29*focus,'#fff0d2',0,1-.68*abyss);
 ring(g,0,0,29*focus,'#ff4126',2.3);
 ring(g,0,0,25*focus,'#ff230f',0);
 ring(g,0,0,(20+3.6*abyss)*focus,'#15000a',0);
 ring(g,0,0,(15+7.7*abyss)*focus,'#030007',0);
 if(abyss>.05){
  T(g,0,0,1,0,abyss);
  for(let j=0;j<126;j++){
    const a=TAU*R(j*7)+rate*(.3+.9*R(2*j)),r=44*R(j*31);
    ring(g,r*cos(a),r*sin(a),.35+.53*R(j),j%13?'#a60927':'#ffaf96',0,.8)
  }
  ring(g,0,0,17-3*abyss,'#d61823',.68,.86);
  g.restore()
 }
 g.globalCompositeOperation='lighter';
 T(g,0,0,1);g.scale(.26+.07*abyss,1);star(g,0,0,29+22*b-9*abyss,'#ff5753');star(g,0,0,16+12*b-5*abyss,'#ffe4b4');g.restore();
 T(g,0,0,1);g.scale(1,.014);spot(g,0,0,216+366*b,'#ff1708',.7-.29*abyss);g.restore();
 g.restore()
}
export function body(g,t,k,beat,press,after){
 const img=prepare().hull;
 const shade=.17+.83*(1-k)+.19*after;
 arms(g,img,t,shade*.77,beat,press);
 stamp(g,crown,img,shade+.1+.16*press+.33*press*s((t-169.437)/.145)-.064*beat);
 stamp(g,emblem,img,shade*.84,[702,370,900,310]);
 for(let side of [-1,1])for(let j=1;j<6;j++){
  const h=j/6,px=1142+side*(265+sin(t*3-j*.52)*j*1.6),py=501+j*28-7*beat*h;
  star(g,px,py,21-2.1*j,'#38010d',1);
  star(g,px,py,17-1.6*j,j<=2?'#ffbb8c':'#ff191d',(.46+.35*k)+.15*cos(t*4-j));
 }
 // Under the ribs the heart is already a black sun.
 T(g,1142,500,1,0,k);
 spot(g,0,0,124+64*beat,'#ea0810',.61);
 star(g,0,0,67+16*beat,'#ffcc95',.89);
 ring(g,0,0,17+beat*5,'#06010a',0);
 ring(g,0,0,20+beat*5,'#fff1da',1.5);
 for(let i=0;i<16;i++){
   const a=TAU*i/16+t*.31;
   ring(g,0,0,39+3*sin(t*4),'#ff8a58',.85,.8,a,a+.29)
 }
 g.restore();
 iris(g,img,t,k,beat,press);
 const grad=g.createLinearGradient(0,780,0,932);
 grad.addColorStop(0,'#08010800');grad.addColorStop(.86,'#080108e5');grad.addColorStop(1,'#080108');
 rect(g,0,780,2275,158,grad);
}
