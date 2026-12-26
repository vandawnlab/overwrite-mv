// Negative already exposed by the caller. Copy it once, before any slices
// are displaced, to keep every sample independent of the playback direction.
let plate;
const random=i=>{const h=Math.sin(71.223*i+51.119)*14363.467;return h-Math.floor(h)};
const amp=[.92,1,1,.97,.78,.94,.81,.70,.56,.39,.22,.09];
const slip=[.86,-1,.93,.65,-.39,-.88,.67,-.44,-.36,.24,-.16,.09];
// Main fissures and their forks, relative to the fingertip.
const seams=[
 [[0,0],[-39,-35],[-128,-53],[-160,-109],[-211,-120],[-286,-255],[-420,-392]],
 [[0,0],[48,-71],[73,-81],[147,-219],[199,-245],[224,-358]],
 [[0,0],[121,21],[166,2],[304,29],[476,12]],
 [[0,0],[48,52],[98,181],[153,213],[162,264],[316,455],[435,729]],
 [[0,0],[-123,72],[-154,108],[-301,163],[-352,229],[-431,264],[-533,394],[-709,493]],
 [[0,0],[-173,-7],[-235,17],[-420,9],[-473,42],[-640,27],[-797,84]],
 [[-160,-109],[-173,-180],[-220,-223],[-211,-301]],
 [[147,-219],[222,-221],[369,-309]],
 [[-301,163],[-319,271],[-380,361],[-364,436]],
 [[-420,9],[-497,-46],[-645,-58],[-706,-99]],
 [[98,181],[87,227],[125,324],[129,416]]
];
function fracture(g,x,y,f){
  g.save();g.translate(x,y);g.lineJoin='miter';g.miterLimit=4;
  for(let i=0;i<seams.length;i++){
    const p=seams[i],branch=i>5;
    const limit=Math.min(1,(f+(branch?-.76:1.21))/3.7)*(p.length-1);
    if(limit<=0)continue;
    g.beginPath();g.moveTo(0+p[0][0],p[0][1]);
    for(let j=0;j<limit;j++){
      const [a,b]=p[j],[c,d]=p[j+1],u=Math.min(1,limit-j);
      g.lineTo(a+u*(c-a),b+u*(d-b));
    }
    g.lineWidth=branch?3:6;g.strokeStyle='#160008bd';g.stroke();
    g.lineWidth=branch?1:2.2;g.strokeStyle=branch?'#e11928':'#ff1428';g.stroke();
    if(!branch){
      g.save();g.translate(0,-1.3);g.lineWidth=.94;g.strokeStyle='#ffd4c9e0';g.stroke();g.restore();
      const [a,b]=p[1],[c,d]=p[2];
      g.beginPath();g.moveTo(0,0);g.lineTo(a,b);g.lineTo(c*.8,d*.8);
      g.lineTo(a-(i%2?7:-4),b+9);g.closePath();g.fillStyle='#e1051fc4';g.fill();
    }
  }
  g.restore();
}
const bytes='00100111 00001110 11001101 / 01001101 01000101 01001101 / 1011_1010 01X01110 00F0 00011100 00011111 11000011 ';
// X, Y, width, number of interrupted lines, direction. Leave the eyes clear.
const groups=[
  [-559,-207,319,4,1],[-307,-108,371,5,-1],[-174,-43,287,3,1],
  [-616,12,518,6,1],[-449,95,437,5,-1],[-770,154,470,6,1],
  [-597,252,262,4,-1],[-884,344,546,5,-1],[-1350,218,563,5,1],
  [-1695,-64,442,4,-1],[-1496,-203,564,4,1],[-1618,397,448,4,-1],
  [87,-119,345,5,1],[67,134,334,5,-1],[-56,444,525,4,1]
];
export function fault(g,frame,x,y){
  const f=Math.floor(frame+1e-4);
  if(f<0||f>=12)return;
  const W=g.canvas.width,H=g.canvas.height,sx=W/1920,sy=H/1080;
  if(!plate)plate=document.createElement('canvas');
  if(plate.width!==W||plate.height!==H){plate.width=W;plate.height=H}
  plate.getContext('2d',{alpha:false}).drawImage(g.canvas,0,0);
  g.save();g.imageSmoothingEnabled=false;
  g.textAlign='left';g.textBaseline='middle';g.letterSpacing='0px';
  const A=g.globalAlpha*amp[f],step=Math.floor(f*.51);
  const bar=(X,Y,w,h,c,a=1)=>{
    g.fillStyle=c;g.globalAlpha=A*a;g.fillRect(Math.round(X),Math.round(Y),Math.round(w),h);
  };
  const slice=(X,Y,w,h,d,a)=>{
    g.globalAlpha=A*a;g.drawImage(plate,(X-d)*sx,Y*sy,w*sx,h*sy,X,Y,w,h);
  };
  for(let i=0;i<groups.length;i++){
    const [ox,oy,len,n,dir]=groups[i];
    if(f>6&&random(i*237)<(f-6)*.13)continue;
    let Y=Math.round(y+oy+12*(random(i*91+step)-.5));
    for(let k=0;k<n;k++){
      const seed=1131*i+k*131,r=j=>random(seed+19*j);
      const h=k===1?17+Math.floor(r(2)*10):2+Math.floor(r(5)**2*15);
      const d=Math.round(slip[f]*dir*(26+r(7)*140)*(k===0?1.38:1));
      const w=Math.round(len*(.42+.58*r(11))*(.64+.36*amp[f]));
      const X=Math.round(x+ox+d*.47+(len-w)*r(4)+43*(random(seed+step*38)-.5));
      const scar=k===1||k===4;
      slice(X,Y,w,h,d,.97);
      if(h>6)slice(X+15,Y+h,w>>1,2,-d,.90);
      bar(X-7,Y,w,h,scar?'#2a010a':k%2?'#ed001c':'#09000c',scar?.79:.26);
      if(scar){
        const fire=(i+k)%4===0;
        bar(X+5,Y,w*.63,h,fire?'#cd001c':'#0b0006',.76);
        bar(X-14,Y,w*.39,2,'#fa1435',.86);
        g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();
        const start=Math.floor(78*r(12)+6*f);
        const msg=(i===3||i===7||i===2?'ERROR  ':'')+(bytes+bytes).slice(start%bytes.length);
        g.fillStyle=fire?'#190006':'#ff384b';g.globalAlpha=A*(i===3||i===2?.99:.66);
        g.font='700 '+Math.max(9,h-3)+'px "JetBrains Mono",monospace';
        g.fillText(msg,X+9,Y+h*.53);g.restore();
      }else if(k===0||k===n-1){
        bar(X+w*.32,Y-1,w*.51,1,'#ff2940',.79);
        bar(X+w*.68,Y+1,w*.17,2,'#ffddd3',.78);
      }
      for(let j=0;j<4;j++){
        bar(X+w+(r(17+j)-.22)*106,Y+r(46+j)*h,3+39*r(21+j),1+Math.floor(4*r(28+j)),j%2?'#ff1428':'#0d000b',.75);
      }
      Y+=h+Math.floor(7*r(33));
    }
  }
  g.globalAlpha=A;fracture(g,x,y,f);
  // A final horizontal break through the point of contact.
  bar(x-237,y-1,449,2,'#f71331',.83);
  bar(x-78,y-2,127,3,'#ffe6db',.97);
  bar(x-1,y-31,2,66,'#ffb3aa',.9);
  g.restore();
}
