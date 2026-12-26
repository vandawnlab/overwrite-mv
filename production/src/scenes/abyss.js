// Infernal amphitheatre. The negative space around (960,405) is reserved for
// the eye and the figure. All rock, light and relief is drawn from scratch.
const X = 960, Y = 405, W = 2480, H = 1460, PX = 280, PY = 130;
const pi = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
const clamp = a => Math.min(1, Math.max(0, a));
let seed = 337187;
const rand = () => ((seed = Math.imul(seed,1664525) + 1013904223 >>> 0) / 4294967296);
const R = (a,b) => a+(b-a)*rand();
const table = Float32Array.from({length:65536}, () => R(-1,1));
function noise(x,y) {
  let a=Math.floor(x), b=Math.floor(y), f=x-a, h=y-b;
  f=f*f*(3-2*f); h=h*h*(3-2*h);
  const p=(a+b*239)&65535;
  return (table[p]*(1-f)+table[(p+1)&65535]*f)*(1-h)
        +(table[(p+239)&65535]*(1-f)+table[(p+240)&65535]*f)*h;
}
function rock(x,y) {
  return noise(x,y)+.46*noise(2.14*x,2.14*y)+.23*noise(4.6*x,4.6*y)+.11*noise(x*9,y*9);
}
function grad(a,...c) {
  c.forEach((v,k) => a.addColorStop(k/(c.length-1),v)); return a;
}
const vert = (g,a,b,...c) => grad(g.createLinearGradient(0,a,0,b),...c);
function shape(g,p,c,w=0) {
  g.beginPath(); g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]);
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke();}
  else {g.closePath(); g.fillStyle=c; g.fill();}
}
function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
function flare(g,x,y,w,h,...c) {
  g.save(); g.translate(x,y); g.scale(w,h);
  box(g,-1,-1,2,2,grad(g.createRadialGradient(0,0,0,0,0,1),...c));
  g.restore();
}
function sheet(y=-PY,h=H) {
  const c = document.createElement('canvas'); c.width = W; c.height = h;
  const g = c.getContext('2d'); g.translate(PX,-y); g.lineJoin='round';
  return {g,c,y};
}
function furnace() {
  const layer = sheet(), {g} = layer;
  // A hot rim seen through a cold, soot-filled sky.
  box(g,-PX,-PY,W,H,vert(g,-PY,912,'#09050c','#17060e','#280812','#520812','#c2201b','#ff823a'));
  flare(g,X,664,957,857,'#ffae35','#fe501bba','#e720254e','#84082200');
  flare(g,X,692,677,409,'#ffffae','#ffac40cd','#ff602a9a','#ff241e00');
  flare(g,X,510,435,435,'#ea254300','#b610220a','#ff1538a6','#ec103600');
  flare(g,X,510,395,395,'#e01a1a00','#e01a1a00','#e01a1a00','#ed1727b7','#ec103600');
  g.save();g.beginPath();g.arc(X,510,363,0,2*pi);g.clip();
  box(g,X-365,145,730,730,vert(g,147,813,'#7f101b','#b71c1b','#d72f1a','#ff702e','#fff4a5','#ffce68'));
  flare(g,X-35,766,442,296,'#fff6d2','#ffeb9aaf','#ffa24453','#ff751600');
  g.restore();
  g.lineWidth=2;g.strokeStyle='#ff61434e';g.stroke();
  // Atmospheric soot. Mottling is generated once in world space to avoid
  // temporal shimmer when the camera pushes through the intervening dust.
  const cloud=document.createElement('canvas');cloud.width=W/2;cloud.height=H/2;
  const cg=cloud.getContext('2d'), im=cg.createImageData(W/2,H/2), d=im.data;
  for(let j=0,p=0;j<H/2;j++) for(let i=0;i<W/2;i++,p+=4){
    const a=i/85,b=j/48, w=noise(a*.83,b);
    const n=rock(a+w,b-.55*w)+.38*rock(a*2.2,b*4.1+w)+R(-.23,.23);
    d[p]=n>0?255:37; d[p+1]=n>0?92:3; d[p+2]=n>0?31:19;
    d[p+3]=abs(n)*(18+18*clamp(abs(i-620)/300));
  }
  cg.putImageData(im,0,0); g.drawImage(cloud,-PX,-PY,W,H);
  // Thin streaks of wind-blown dust. No flares are drawn across the eye.
  for(let k=0;k<720;k++){
    const x=R(230,1690), y=R(28,754), w=R(4,190);
    box(g,x,y,w,R(.25,1.3),grad(g.createLinearGradient(x,0,x+w,0),'#ff892000','#ff74240f','#ff521300'));
  }
  for(let k=0;k<34;k++) {
    const x=R(355,1610), y=R(570,845);
    flare(g,x,y,R(40,261),R(20,95),'#ffefa71e','#ff9b1900');
  }
  return layer;
}

// Jagged ridges and cut faces, each with two different incidence angles.
function range(g,points,k,top,lo,light,ink,amplitude) {
  const p=[],heights=[];let i=0;
  for(let x=-PX;x<=W-PX;x+=2) {
    while(i+2<points.length && x>points[i+1][0])i++;
    const [a,ya]=points[i],[b,yb]=points[i+1], u=clamp((x-a)/(b-a));
    const y=ya+(yb-ya)*u + amplitude*(.62*rock(x/90,k)+.17*rock(x/17,k+9)+R(-.05,.05))
          * (k===77?clamp(abs(x-X)/42):1);
    heights.push(y);p.push(x,y);
  }
  const minY=Math.min(...heights), n=heights.length;
  shape(g,p,light,3);
  shape(g,[...p,W-PX,H,-PX,H],vert(g,minY,minY+219,top,lo));
  g.save();g.clip();
  for(let pass=0;pass<3;pass++) {
    const width=[57,20,6][pass];
    for(let j=0;j<n;j+=Math.ceil(R(.25,1.4)*width)) {
      const x=j*2-PX, y=heights[j], end=Math.min(n-1,j+Math.round(width*R(.6,1.9)));
      const slope=heights[end]-y;
      const side=x<X ? 1:-1;
      const a=x+R(-68,58)-side*42, b=y+R(50,259);
      const l=(end-j)*2;
      g.globalAlpha=R(.14,.78)/(1+pass*.44);
      shape(g,[x-4,y-5,x+l,heights[end]-4,a+l*.62,b-62,a-17,b+10,a-33,b-39],
          (slope*side>0)?light:ink);
      if(pass===2) {
        const tx=x+R(-16,16),ty=y+R(14,134);
        shape(g,[x,y,tx,ty,tx+R(-28,28),ty+49],ink,R(.2,2));
      }
    }
  }
  for(let k=0;k<3100;k++) {
    const i=rand()*n|0,x=i*2-PX,y=heights[i]+rand()**2*157;
    g.globalAlpha=R(.14,.5);
    shape(g,[x,y,x+R(-9,8),y+R(3,36),x+R(-6,6),y+R(-1,8)],k%3?ink:light);
  }
  g.restore();
  // Drawing state has a stack, the current canvas path does not. Leave the
  // entire mountain as the clip for the reflected light in foreground().
  g.beginPath();
  for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);
  g.lineTo(W-PX,H);g.lineTo(-PX,H);g.closePath();
}
function far() {
  const layer=sheet(495,850),{g}=layer;
  range(g,[[-280,713],[342,533],[573,621],[676,735],[744,706],[847,793],[938,818],[1163,772],[1298,682],[1396,703],[1568,549],[2200,658]],15,'#c0331b','#ff632a','#ff9f4290','#6914238c',24);
  flare(g,X,800,579,149,'#ffecacde','#ffa42a8b','#ff8f2900');
  range(g,[[-280,700],[508,651],[712,788],[779,758],[869,815],[984,848],[1107,805],[1351,731],[1548,630],[2200,700]],36,'#751020','#ff3f16','#fe5a2480','#36081793',20);
  flare(g,944,824,523,85,'#ffeb93d6','#ffa32a8f','#fa541000');
  return layer;
}
function foreground() {
  const layer=sheet(585,750),{g}=layer;
  range(g,[[-280,709],[88,660],[302,745],[501,789],[682,833],[805,869],[960,825],[1013,788],[1081,781],[1188,705],[1263,770],[1319,761],[1402,816],[1548,750],[1808,682],[2200,900]],77,'#43101a','#08040b','#b52c1a64','#07030bdb',20);
  g.save();g.clip();
  box(g,-PX,697,W,644,vert(g,702,974,'#12021000','#0e0409b5','#05030a'));
  for(let n=0;n<48;n++){
    const x=R(467,1460), y=R(698,939);
    let px=x,py=y;
    for(let i=0;i<8;i++) {
      const nx=px+R(-25,14),ny=py+R(3,26);
      shape(g,[px,py,nx,ny],i<4?'#f337223d':'#e31e231e',R(.4,1.7));
      px=nx;py=ny;
    }
  }
  flare(g,528,982,432,255,'#ed2d1194','#af101000');
  flare(g,1420,905,477,203,'#f22b1e5e','#d7001b00');
  g.restore();
  return layer;
}

// Columns are viewed edge-on. The two walls respond to the same waveform
// with a different phase, so they never close like mirrored curtains.
function fold(y,d,side) {
  return 492 - d*222 + sin(y*.0069+side*2.2+d*2.1)*64
    + 37*cos(y*.0103+.68*side-d*2.6) + 26*sin(y*.0034+side*3-d);
}
function canyon() {
  const layer=sheet(),{g}=layer;
  for(let side=0;side<2;side++){
    g.save();
    if(side){g.translate(1920,0);g.scale(-1,1);}
    for(let z=0;z<4;z++){
      const d=z/3;
      const p=[-PX,-PY];
      for(let y=-PY;y<1400;y+=6) {
        const x=fold(y,d,side)+R(-1.75,1.75)+noise(y/70,64*z+side)*13;
        p.push(x,y);
      }
      p.push(-PX,1400);
      shape(g,p,'#ff411d4e',6);
      shape(g,p,vert(g,-56,1022,z===0?'#26050b':'#120812','#1a060f','#07050b','#290710','#590918'));
      g.save();g.clip();
      for(let i=0;i<159;i++) {
        const y=R(-PY,1240),x=fold(y,d,side)-R(-22,205),w=R(1,47),h=R(17,469),dx=R(-48,48);
        g.globalAlpha=R(.08,.47);
        shape(g,[x,y,x+w,y+R(-31,53),x+w*.2+dx,y+h*.83,x+dx-8,y+h],
          i%3===0?'#530922':'#08040e');
        if(i%3===0) shape(g,[x,y,x+dx,y+h*.72],'#91091c',R(.3,1.1));
      }
      for(let i=0;i<8;i++) {
        const y=R(-120,1260),x=fold(y,d,side),w=R(83,215);
        flare(g,x,y,w,R(179,335),'#ff281391','#b61b2c00');
      }
      g.restore();
    }
    // The damaged surface catches long reflections from the fire below it.
    const y=side?866:707,x=side?151:354;
    flare(g,x,y,360,603,'#ff7228dc','#fa0e0695','#fd0b1800');
    flare(g,328,207,310,341,'#de022146','#d7082200');
    flare(g,129,1021,247,395,'#e01c218f','#ec383e10','#cc0b2200');
    g.restore();
  }
  return layer;
}
function contours(g,t,side) {
  g.save();
  if(side){g.translate(1920,0);g.scale(-1,1);}
  const phase=t*.88+side*4;
  // Dense luminous contours wrap around the serrated planes of the rock.
  for(let i=0;i<3;i++) {
    const d=i*.485;
    const step=9+i*1.85;
    const red=grad(g.createLinearGradient(0,-89,0,1130),
      '#d71c4510','#ed0e375d','#ff1e2aaa','#d505404c','#f93f23e3','#ff222900');
    g.beginPath();
    for(let j=-24;j<175;j++) {
      const y=j*step-((t*22)%step);
      const h=.67+.32*sin(y*.0082+phase*.34+i);
      const x=fold(y,d,side)+11*sin(phase+y*.011+i);
      const bend=37*sin(y*.012+phase*.47)+42*cos(y*.008+side*2+i);
      const n=16*sin(y/77+side+phase*.46),w=(123+i*72)*h;
      g.moveTo(x+28,y);
      g.bezierCurveTo(x-w*.35,y-n,x-w*.61,y+bend*.48,x-w,y+bend);
    }
    g.lineWidth=1.48+i*.52;g.strokeStyle=red;g.stroke();
    g.strokeStyle='#e91a2613';g.lineWidth=6;g.stroke();
  }
  // A fracture filled with incandescent material. Its seam moves continuously
  // through the depth of the column, opening into fire near the base.
  const hotY=(side?651:773)+53*sin(phase);
  const pick=y=>fold(y,side?1.32:1.13,side)+21*sin(y*.018+phase*.27);
  const hx=pick(hotY);
  flare(g,hx,hotY,239,413,'#ffac23ae','#ff43168b','#ff133600');
  const spine=[];
  for(let y=-144;y<=1360;y+=7)spine.push(pick(y),y);
  const lava=vert(g,hotY-452,hotY+363,'#ff442300','#f923184a','#ff3319c9','#ffb92ad7','#ff412400');
  shape(g,spine,lava,58+22*sin(phase));
  shape(g,spine,vert(g,hotY-279,hotY+263,'#ff652100','#ffc632be','#fff275d9','#ff2a2000'),24);
  for(let i=0;i<14;i++) {
    const line=[];
    for(let y=-130;y<=1360;y+=12)line.push(pick(y)+i*6-34+sin(y*.024+i*.25+phase)*7,y);
    shape(g,line,vert(g,hotY-402,hotY+310,'#ff2a2400','#f2132986','#ffe73ee2','#ff522c00'),i%5===0?2.1:.9);
  }
  g.restore();
}
const ash = Array.from({length:490},()=>[R(-248,2168),R(0,1400),R(0,2*pi),R(13,104),R(.49,2.53)]);
function drift(g,t,close) {
  g.save();
  const a=g.globalAlpha;
  for(let i=close?395:0;i<(close?490:395);i++){
    const [u,v,phase,s,r]=ash[i];
    const x=u+(close?80:29)*sin(phase+t*.68)+s*sin(phase+t*.42);
    const y=1202-(v+t*s*(close?1.87:1))%1400;
    if(y<-130||y>1260)continue;
    const q=.53+.46*sin(t*3+phase);
    g.globalAlpha=a*q*(close?.81:.58)*clamp((abs(x-X)+abs(y-Y)-91)/354);
    if(close && i%5===0) flare(g,x,y,12*r,12*r,'#ff742994','#ff1f1700');
    if(close) {
      const k=4*r*cos(t*1.8+phase);
      shape(g,[x,y,x-1.8*r,y+5*r,x+k,y+7*r,x+1.6*r,y+3*r],i%4?'#fe4b22':'#ffb950');
    } else {
      box(g,x,y,r,r*1.38,i%3?'#ff652e':'#ffe584');
    }
  }
  g.restore();
}
let set;
function setup() {
  if(!set) set={sky:furnace(),far:far(),wall:canyon(),near:foreground()};
  return set;
}
function zoom(g,z) {
  g.translate(X,Y);g.scale(z,z);g.translate(-X,-Y);
}
function paint(g,layer) {
  g.drawImage(layer.c,-PX,layer.y);
}
export function abyss(g,t,z=1) {
  const l=setup();
  g.save();zoom(g,1+(z-1)*.65);
  paint(g,l.sky);
  flare(g,X,756,501+23*sin(t*2.5),255+24*sin(t*1.6),'#fff3a65d','#ff8f1f2d','#ff5c1100');
  g.restore();
  g.save();zoom(g,1+(z-1)*.78); paint(g,l.far);
  drift(g,t,false);g.restore();
  g.save();zoom(g,1+(z-1)*.89);paint(g,l.wall);
  contours(g,t,0);contours(g,t,1);g.restore();
}
export function ridge(g,t,z=1) {
  g.save();zoom(g,z);paint(g,setup().near);
  for(let side=0;side<2;side++){
    g.save();
    if(side){g.translate(1920,0);g.scale(-1,1);}
    // Hot material carried right past the lens on both sides of the valley.
    const p=t*.87+side*4,mid=(side?153:357)+25*cos(p);
    flare(g,mid,945,256,364,'#ff621e96','#d51e146a','#f3001000');
    flare(g,mid,1112,149,348,'#ffcc3259','#f33d0900');
    const lava=vert(g,720,1275,'#f4101800','#ff6b123e','#ffbe319a','#ffcc4172','#fe0d2600');
    const line=[];
    for(let j=0;j<18;j++) {
      line.length=0;
      for(let y=680;y<1360;y+=9){
        const x=mid+sin(y*.011+p+j*.035)*75+24*cos(y*.022+p)+j*11-98;
        line.push(x,y);
      }
      shape(g,line,lava,j===9?37:j%3===0?4.2:1.4);
    }
    g.restore();
  }
  drift(g,t,true);g.restore();
}
