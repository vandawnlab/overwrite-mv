// The last pull reaches its stop before this break. Frame numbers use the
// source clock at 60 fps, including when the review starts partway through.
const intensity = [.19,.51,.84,.95,1,.91,.66,.54,.79,.71,.42,.16];
const drag = [14,38,67,54,86,48,-19,-32,-63,-39,-16,-6];
const bytes = '03/01.00//1×0101][0x00_NULL/01001101*1010.00#0xA1!01]01÷00101010[0000:01111000?///10_0001'.repeat(3);
const random = i => { const k=Math.sin(37.179*i+23.85)*6541.38;return k-Math.floor(k) };
let proof;

// Make a high-contrast two-ink impression of the entire uncropped stage.
// Its immutable pixels feed every later tear, so adjacent cuts never recurse.
function print(source,phase){
  if(!proof)proof=document.createElement('canvas');
  const {width:w,height:h}=source;
  if(proof.width!==w||proof.height!==h){proof.width=w;proof.height=h}
  const p=proof.getContext('2d',{alpha:false});
  p.save();
  p.drawImage(source,0,0);
  p.globalCompositeOperation='saturation';
  p.fillStyle='#000';p.fillRect(0,0,w,h);
  p.globalCompositeOperation='overlay';
  p.drawImage(proof,0,0);
  // The first crest reverses two narrow sections of the architecture.
  if(phase>=3 && phase<=5){
    p.globalCompositeOperation='difference';p.fillStyle='#fff';
    p.globalAlpha=phase===4?1:.71;
    p.fillRect(.205*w,.112*h,.265*w,.072*h);
    p.fillRect(.476*w,.491*h,.325*w,.038*h);
    p.fillRect(.159*w,.536*h,.254*w,.011*h);
  }
  p.globalCompositeOperation='multiply';p.globalAlpha=1;
  p.fillStyle=phase===4?'#ff291b':'#e11718';p.fillRect(0,0,w,h);
  p.globalCompositeOperation='lighter';p.fillStyle='#080309';
  p.fillRect(0,0,w,h);p.restore();
  return proof;
}

// x, top, horizontal spread, row count, direction. Keep the central figure
// and the middle of each odometer digit readable underneath the broken rows.
const bands=[
  [ 181, 37,505,4, 1],[1045, 89,623,6, 1],[ 414,159,429,4,-1],
  [  29,230,682,8,-1],[1230,291,641,6, 1],[ 706,356,495,3, 1],
  [ 262,420,563,5, 1],[1076,481,702,8, 1],[  90,532,555,6,-1],
  [ 486,636,484,4,-1],[1272,674,514,3, 1],
  [ 118,792,476,3,-1],[ 861,806,438,2, 1],[1421,861,395,3, 1]
];
export function damage(g,t){
  const frame=Math.round(t*60);
  const short=frame>=3223&&frame<3229;
  const f=short?[0,2,4,6,9,11][frame-3223]:frame-3284;
  if(f<0||f>=intensity.length)return;
  const page=print(g.canvas,f), sx=page.width/1920,sy=page.height/1080;
  const a=intensity[f]*(short?.89:1), step=Math.floor(f/2)+(short?17:0), dx=drag[f]*(short?-.77:1);
  g.save();
  g.setTransform(sx,0,0,sy,0,0);
  g.globalCompositeOperation='source-over';
  g.globalAlpha=Math.min(1,a*1.18);
  g.drawImage(page,0,0,1920,1080);
  g.beginPath();g.rect(0,0,1920,903);g.clip();
  g.textAlign='left';g.textBaseline='middle';g.letterSpacing='0px';
  const ink=(x,y,w,h,c,k)=>{
    g.globalAlpha=k*a;g.fillStyle=c;g.fillRect(x,y,w,h);
  };
  const slip=(x,y,w,h,d,k)=>{
    const lo=Math.max(x,d,0),end=Math.min(x+w,1920,1920+d);
    if(end<=lo)return;
    g.globalAlpha=a*k;
    g.drawImage(page,(lo-d)*sx,y*sy,(end-lo)*sx,h*sy,lo,y,end-lo,h);
  };
  // One displaced scan sweeps the screen while the short tears stutter.
  const scan=short?791-61*f:58+f*68;
  slip(0,scan,1920,22,dx,.84);
  slip(0,scan+23,1920,6,-dx,.9);
  ink(0,scan+22,1920,1.5,'#ff6745',.64);
  for(let i=0;i<bands.length;i++){
    const [start,top,spread,count,dir]=bands[i];
    const label=top>770;
    if(short && top===806)continue;
    let y=top+Math.round((random(i+step*22)-.5)*(label?4:17));
    for(let j=0;j<count;j++){
      const seed=71*i+13*j+3,r=random(seed),q=random(seed+61),v=random(seed+27);
      const skip=random(seed+step*81)-.5;
      const row=(j+i)%4,code=row===1;
      const h=code?(label?13:17+Math.floor(4*q)):Math.round(3+q*(label?5:10));
      const w=Math.round(spread*(.29+.58*r)*(.76+.24*a));
      const shift=Math.round(dx*dir*(row===3?-.82:.56+v*.72)*(label?.6:1));
      const x=start+Math.round((spread-w)*v+skip*63+shift*.37);
      slip(x,y,w,h,shift,.99);
      slip(x+dir*6,y+h,w*.66,2,-shift,.94);
      if(code||row===3){
        ink(x-dir*11,y-1,w+15,h+2,'#30030d',.69);
        ink(x,y,w,h,'#0a030b',code?.94:.73);
        if(code){
          g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
          const pos=Math.floor(r*70)+f*3;
          g.globalAlpha=a*(.68+.31*v);g.font='700 '+(h-2)+'px "JetBrains Mono",monospace';
          g.fillStyle=q>.82?'#ff8a68':'#ff3826';
          g.fillText(bytes.slice(pos,pos+90),x-5,y+h*.53);
          ink(x+w*.46*r,y,w*q*.48,h,'#08020a',.72);
          g.restore();
        }
      }
      ink(x+dir*4,y-1,w*(.4+.48*v),1.5,'#ff4124',.9);
      if(row===0)ink(x+w*r*.37,y+h-2,w*.31,2,'#ffbb92',.83);
      const end=dir>0?x+w:x;
      for(let k=0;k<4;k++){
        const m=seed+149*k+step*4;
        ink(end+dir*(random(m)*77-31),y+Math.floor(h*random(m+3)),
          dir*(7+44*random(m+39)),1+k,k===0?'#ff8352':k%2?'#fb2d17':'#0a0409',.82);
      }
      y+=h+Math.round(2+5*v);
    }
  }
  g.restore();
}
