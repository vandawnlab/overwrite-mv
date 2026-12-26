// Two illustrations share the same vertical glyph streams. All motion is seekable at 60 fps.
import {T,R,s,sat,L,spot,star,rect,line,mono} from '../src/scenes/draw.js';
const {floor,max,min,abs,hypot,pow,sin,cos,PI}=Math;
const saved=new WeakMap();
const sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const rgb=(r,g,b)=>'rgb('+[r|0,g|0,b|0].join(',')+')';
const ramp=['. :','-/;','i!l','+tf','vrj','x27','C3Y','U46','81K','D$W','#@M'];
// The key light crosses several locks on the palm portrait. Suppress its edge
// only in this ink pass, in plate coordinates, so it follows both camera and wipe.
function fringeInk(g){
 const arc=new Path2D('M916 374 Q929 359 939 353 C958 344 957 338 970 332 Q1018 305 1081 292 Q1106 285 1130 292 Q1151 290 1168 293 L1176 297 Q1192 296 1212 303 L1226 315 L1234 317 Q1246 312 1260 328 L1278 347');
 g.save();g.lineCap='round';g.lineJoin='round';
 const paper=g.createLinearGradient(0,265,0,378);
 paper.addColorStop(0,'#ebe7f3');paper.addColorStop(.5,'#eeeaf6');paper.addColorStop(1,'#f2ecfa');
 g.strokeStyle=paper;
 for(const [width,alpha] of [[24,.13],[20,.25],[16,.55],[12,1]]){
   g.lineWidth=width;g.globalAlpha=alpha;g.stroke(arc)
 }
 // Rejoin the natural line weight of the locks at the crossing points.
 const fibres=[
   'M1122.5 279 Q1130.5 291 1137.1 306',
   'M1206 289 Q1222 310 1226 327',
   'M1222 307 Q1233 319 1236.3 327',
   'M1274 330 Q1281 346 1285.5 359'
 ];
 for(const d of fibres){
   const path=new Path2D(d);
   for(const [width,alpha] of [[4.4,.23],[2.6,.57],[1.35,.86]]){
     g.strokeStyle='#2d1d4d';g.lineWidth=width;g.globalAlpha=alpha;g.stroke(path)
   }
 }
 g.restore()
}
function develop(pic,portrait){
 if(saved.has(pic))return saved.get(pic);
 const W=pic.width,H=pic.height,dx=portrait?9:6,dy=portrait?13:9;
 const src=sheet(W,H),c=src.getContext('2d',{willReadFrequently:true});
 c.drawImage(pic,0,0);
 const orig=c.getImageData(0,0,W,H).data,lum=new Float32Array(W*H);
 for(let i=0;i<lum.length;i++)lum[i]=.27*orig[4*i]+.55*orig[4*i+1]+.18*orig[4*i+2];
 const pen=sheet(W,H),g=pen.getContext('2d'),ink=g.createImageData(W,H),d=ink.data;
 // Filter a narrow dark valley and a wider brightness step separately: hair, eyes, veil, book.
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const j=y*W+x,i=4*j,l=lum[j];
    const mid=max(4,min(H-5,y))*W+max(4,min(W-5,x));
    const slope=hypot(lum[mid+2]-lum[mid-2],lum[mid+2*W]-lum[mid-2*W]);
    const lake=(lum[mid+4]+lum[mid-4]+lum[mid+4*W]+lum[mid-4*W])*.25-l;
    const line=s((lake+min(40,slope)*.10-1.8)/(portrait?16:27));
    const edge=s((slope-7)/(portrait?40:60));
    const a=max(line,edge*(portrait?.60:.82));
    if(portrait){
      // Leave the night sky in darkness and keep a little violet ink in the shadow of the veil.
      const k=s((l-28)/37),light=min(1,l/217);
      const v=k*(.88+.12*light);
      d[i]=L(8+v*244,45,a);d[i+1]=L(7+v*239,29,a);d[i+2]=L(26+v*229,77,a);
    }else{
      const t=.043*l;
      d[i]=10+.86*t+a*(201+.17*orig[i]);d[i+1]=8+t+a*(171+.29*orig[i+1]);
      d[i+2]=31+2*t+a*228;
    }
    d[i+3]=255;
 }
 g.putImageData(ink,0,0);
 if(portrait&&W===2275&&H===1280)fringeInk(g);
 const letter=sheet(2*W,2*H),q=letter.getContext('2d');
 q.scale(2,2);q.textAlign='center';q.textBaseline='middle';
 q.font='800 '+(dy*1.015)+'px '+mono;
 const columns=[];
 for(let x=0;x<W;x+=dx){
   const k=x/dx,v=R(k*313+8);
   columns.push({x,k,v,delay:.52*v+.26*R(k*59)+.11*(1+sin(k*.13+2))});
   for(let y=0;y<H;y+=dy){
     const i=min(H-1,y+floor(dy/2))*W+min(W-1,x+floor(dx/2)),ix=i*4;
     const around=(lum[max(0,i-3)]+lum[min(lum.length-1,i+3)]+lum[max(0,i-3*W)]+lum[min(lum.length-1,i+3*W)])*.25;
     const l=sat((lum[i]*1.24-around*.24-14)/227);
     const key=(k+1)*1771+y*73.3;
     const b=R(key*5);
     if(l<.03&&b<.72)continue;
     const a=sat((l-.15)*1.21+.07*(b-.5));
     const tint=(orig[ix]-orig[ix+2])/255;
     const w=min(1,1.12*l**1.46);
     const set=ramp[min(10,floor(a*10.5+R(key+1)*.65))];
     q.fillStyle=rgb(min(255,15+265*w+121*tint*l),min(255,15+245*w),min(255,42+209*l**.8-60*tint*l));
     q.fillText(set[floor(R(key)*set.length)],x+dx/2,y+dy*.48);
   }
 }
 const view={pic,W,H,dx,dy,pen,letter,columns,portrait};saved.set(pic,view);
 return view;
}
// Alternate tall and short strands, and split each column into packets as the image loses cohesion.
function cascade(g,data,progress,out){
 const {W,H,dx,dy,columns,letter}=data;
 if((out&&progress<=0)||(!out&&progress>=1)){
   g.drawImage(letter,0,0,W,H);return;
 }
 if((out&&progress>=1)||(!out&&progress<=0))return;
 const count=out?12:7;
 for(const {x,k,v,delay} of columns){
   const width=min(dx,W-x);
   for(let j=0;j<count;j++){
     const y=floor(H*j/count/dy)*dy;
     const h=(j===count-1?H:floor(H*(j+1)/count/dy)*dy)-y;
     const order=(count-1-j)/(count-1);
     const t=sat((progress-.33*delay-.16*order-.046*R(k*231+j*5))/(.365+.095*v));
     if((out&&t>=1)||(!out&&t<=0))continue;
     const distance=out?(H+40)*t*t:-(H+40)*(1-t)**1.42;
     const iy=y+distance;
     if(iy+h<=0||iy>=H)continue;
     const x0=x+(out?t*t*34*(R(j*34+k)-.5):0);
     g.drawImage(letter,2*x,2*y,2*width,2*h,x0,iy,width,h);
   }
 }
}
// A broad luminous, uneven front runs down the image. The two plates share local coordinates.
function wipe(g,under,over,w,h,k,sense,scale=1){
 const stamp=(a)=>g.drawImage(a,0,0,w,h);
 if(k<=0||k>=1){stamp(k<=0?under:over);return}
 stamp(under);
 const front=(k*1.44-.22)*h;
 const yy=x=>front+sense*(x/w-.5)*h*.28+h*(.021*sin(x*.013+k*3)+.016*sin(x*.004+k*7));
 const border=new Path2D();border.moveTo(0,-10);for(let x=0;x<=w+12;x+=10)border.lineTo(x,yy(x));
 border.lineTo(w+10,-10);border.closePath();
 g.save();g.clip(border);if(over.width===2*w)rect(g,0,0,w,h,"#09071b");stamp(over);g.restore();
 g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<4;i++){
    g.strokeStyle=['#ad5fff1c','#ff9ac649','#afeaff90','#fff9f8'][i];g.lineWidth=[38,11,3,1][i]*scale;g.stroke(border)
 }
 for(let i=0;i<115;i++){
    const x=w*R(5*i+24),y=yy(x),age=(k*1.96+R(73*i))%1;
    const a=sin(PI*age),iy=y-age**1.6*93;
    if(i%15===0)star(g,x,iy,(2+4*R(i))*scale,'#fffeff',a);
    else rect(g,x,iy,scale,scale*(2+5*R(i)),'#cdefff',a)
 }
 g.restore()
}
export function illustration(g,pic,t,portrait=false){
 const q=develop(pic,portrait),{W,H,pen,letter}=q;
 const dark='#09071b';
 rect(g,0,0,W,H,dark);
 if(portrait){
   if(t<25.56)cascade(g,q,(t-24.03)/1.10,false);
   else if(t<26.47)wipe(g,letter,pen,W,H,sat((t-25.56)/.49),1,1.35);
   else wipe(g,pen,pic,W,H,sat((t-26.47)/.525),-1,1.35)
 }else{
   if(t<19.41)cascade(g,q,(t-18.33)/.92,false);
   else if(t<20.965)wipe(g,letter,pic,W,H,sat((t-19.41)/.52),-1);
   else if(t<21.87)wipe(g,pic,pen,W,H,sat((t-20.965)/.48),1);
   else if(t<23.26)wipe(g,pen,letter,W,H,sat((t-21.87)/.465),-1);
   else cascade(g,q,(t-23.26)/1.018,true)
 }
}
// Foreground strands cross the edit without restarting or shifting horizontally.
export function rain(g,t){
 const strength=(1-s((t-19.04)/.71))*s((t-18.26)/.33)+s((t-21.97)/1.54)*(1-s((t-24.54)/1.13));
 if(!strength)return;
 T(g,0,0,1,0,strength);
 g.globalCompositeOperation='screen';
 const glyphs='CYRENE01$@*+/:0123456789{}><';
 const head=floor(t*14);
 for(let j=1;j<169;j++){
   const z=R(j+432),x=(j*38.4+R(j*49)*163)%1920,speed=1.2+1.33*z;
   const fade=1-.97*s((x-772)/326)*s((t-23.96)/.47);
   const h=8+floor(z*11),count=6+floor(R(j)*15);
   const y=((R(j*15)+t*speed*.46)%1)*1590-150;
   if(fade<.04||y<0||y>1080+h*count)continue;
   T(g,x,y,1,0,(.21+.79*z*z)*fade);
   g.textAlign='center';g.textBaseline='middle';g.font='700 '+h+'px '+mono;
   line(g,.5,-4,.5,-h*count,'#aa83ff',.66,.28);
   if(z>.64)spot(g,0,0,18,'#8deaff',.53);
   const a=g.globalAlpha;
   for(let n=0;n<count;n++){
     g.globalAlpha=a*(1-n/count)**1.4;
     g.fillStyle=n===0?'#fffef6':n<3?'#ceefff':j%3===0?'#ff97dc':'#a59bff';
     g.fillText(glyphs[(j*71+n*103+floor((head+n)/3))%glyphs.length],0,-n*h);
   }
   g.restore()
 }
 g.restore()
}
