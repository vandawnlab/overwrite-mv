// Clock desynchronisation. All offsets are evaluated from the frame, including
// the two-frame holds in the broken timecode, so scrubbing never leaves trails.
const noise=n=>{const a=Math.sin(n*34.431+79.93)*7251.134;return a-Math.floor(a)};
const W=1920,H=900;
let src;
function capture(canvas,split){
  if(!src){
    const c=document.createElement('canvas');
    c.width=W;c.height=H*2;
    src=c.getContext('2d',{alpha:false});
  }
  // Separate red from blue-green. The two plates added together recover the
  // input image. Offsetting them in opposite directions colours edges only.
  src.drawImage(canvas,0,0,canvas.width,canvas.height*H/1080,0,0,W,H);
  if(split){
    src.drawImage(src.canvas,0,0,W,H,0,H,W,H);
    src.globalCompositeOperation='multiply';
    src.fillStyle='#ff0000';src.fillRect(0,0,W,H);
    src.fillStyle='#00ffff';src.fillRect(0,H,W,H);
    src.globalCompositeOperation='source-over';
  }
  return src.canvas;
}

// Origin, row length and direction. The long breaks bracket the raised globe
// and run around the head of its bearer rather than covering the face.
const fields={
  hint:[[394,268,388,1],[103,486,295,-1],[887,326,373,-1],[1074,657,313,1]],
  shift:[[489,163,454,-1],[1051,244,537,1],[272,357,510,-1],[755,414,584,1],
         [93,475,364,1],[1451,521,395,-1],[561,603,301,1],[1143,654,455,-1],
         [738,767,505,-1],[92,704,365,1]],
  echo:[[1149,219,404,-1],[1289,506,468,1],[882,372,406,-1],[550,697,352,-1]]
};
const heads=['06:00:00','18:00:00','0x01FFF000','06:00:XX','18:00:??'];
const bits='0110.0000  0012  1X10.0F   //   33550336   1101  0000:0011   ';
const red='#ff2145',pink='#ff7496',black='#11000c';

export function clockFault(g,frame,power,mode='shift'){
  if(!(power>0))return;
  const p=Math.min(1,power),f=Math.floor(frame),tick=Math.floor(f/2);
  const heavy=mode==='shift',split=heavy||p>.53;
  const rows=fields[mode]||fields.shift,plate=capture(g.canvas,split);
  const A=g.globalAlpha*Math.sqrt(p);
  g.save();
  g.beginPath();g.rect(0,0,W,H);g.clip();
  g.imageSmoothingEnabled=false;g.globalCompositeOperation='source-over';
  g.textAlign='left';g.textBaseline='middle';g.letterSpacing='0px';
  const bar=(x,y,w,h,col,a=1)=>{
    g.fillStyle=col;g.globalAlpha=A*a;g.fillRect(Math.round(x),y,Math.round(w),h);
  };
  const tear=(x,y,w,h,d,fringe)=>{
    // Both plates use the same alpha, so only the original scene fades.
    g.globalAlpha=A;
    g.drawImage(plate,x-d-fringe,y,w,h,x,y,w,h);
    if(split){
      g.globalCompositeOperation='lighter';
      g.drawImage(plate,x-d+fringe,y+H,w,h,x,y,w,h);
      g.globalCompositeOperation='source-over';
    }
  };
  rows.forEach(([x0,y0,len,dir],i)=>{
    const seed=791*i+101*tick;
    if(i>1&&noise(seed+5)>.31+.69*p)return;
    const y=Math.round(y0+29*(noise(seed)-.5));
    const sign=dir*(noise(f*41+i)>.72?-1:1);
    const d=Math.round(sign*(heavy?98:37)*(.42+noise(seed+1))*(.12+.88*p));
    const x=Math.round(x0+d*.35+(noise(seed+2)-.5)*77);
    const w=Math.round(len*(.54+.33*p+.13*noise(seed+6)));
    const h=heavy?18+Math.floor(noise(seed+3)*14):10+Math.floor(noise(seed+3)*8);
    const edge=split?Math.ceil((heavy?10:5)*p)*sign:0;
    tear(x,y,w,h,d,edge);
    tear(x-27,y-7,w-56,5,-Math.round(d*.6),-edge);
    tear(x+38,y+h+4,w-17,2,2*d,0);
    bar(x,y-2,w*.5,1,red,.84);
    bar(x+5,y+h,w*.81,2,black,.85);
    bar(x+w*.55,y+h+2,w*.36,1,pink,.88);
    const coded=(heavy?i%3!==2:i<2);
    if(coded){
      const ht=heavy?22:17,ty=y+h+7;
      const left=x+Math.round(.04*w),span=Math.round(w*.84);
      bar(left,ty,span,ht,black,.86);
      bar(left-12,ty,7,ht,red);
      bar(left+1,ty+ht,span*.42,1,red,.81);
      g.save();g.beginPath();g.rect(left,ty,span,ht);g.clip();
      g.font='700 '+(ht-4)+'px "JetBrains Mono", monospace';
      const time=heads[(i+(mode==='echo'?1:0))%heads.length];
      const j=Math.floor(noise(seed+44)*25);
      g.globalAlpha=A;g.fillStyle=pink;g.fillText(time,left+6,ty+ht*.52);
      g.fillStyle=red;g.fillText('  /  '+(bits+bits).slice(j),left+9+Math.ceil(time.length*(ht-4)*.6),ty+ht*.52);
      g.restore();
    }
    // Flecks and missing second marks torn loose from each cut.
    for(let k=0;k<10;k++){
      const n=seed+67*k;
      const tx=dir>0?x+w-34+k*11:x+33-k*11;
      const ty=y+Math.floor(noise(n+52)*(h+17))-5;
      bar(tx,ty,3+noise(n+71)*22,1+Math.floor(5*noise(n+72)),k%4?red:black,.7);
      if(k%3===0)bar(tx,ty-7,2,11,k?pink:'#adf1ff',.84);
    }
  });
  g.restore();
}
