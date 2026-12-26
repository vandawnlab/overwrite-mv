import {T,R,sat,s,L,PI,TAU,min,max,cos,sin,abs,rect,txt,mono,line} from '../src/scenes/draw.js';
// Each printed character has a grid address in the original transparent hand plate.
// Glyphs keep that address as the camera moves. When the link is lost the columns
// shear apart and individual glyphs pick up their own downward acceleration.
const glyphs='.:;!+*>?/=1tYxwW#%@M0&8Q~4ABDEF><';
const ramp=['#211b39','#392e5b','#554983','#805cbc','#a079e8','#b69bff','#cbb6ff','#d6cdff','#e7deff','#fff6ff'];
const layer=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
let sheet,page,sky,grid;
const cell=8,step=9,cols=209,rows=105;
function prepare(art){
 const raw=layer(cols*3,rows*3),ctx=raw.getContext('2d',{willReadFrequently:true});
 ctx.imageSmoothingQuality='high';ctx.drawImage(art,0,0,raw.width,raw.height);
 const p=ctx.getImageData(0,0,raw.width,raw.height).data;
 sheet=layer(12*glyphs.length,13*ramp.length);
 const ink=sheet.getContext('2d');
 ink.textAlign='center';ink.textBaseline='middle';
 for(let k=0;k<ramp.length;k++){
   ink.fillStyle=ramp[k];ink.font=(k>4?'800 ':'600 ')+'11px "JetBrains Mono", monospace';
   for(let i=0;i<glyphs.length;i++)ink.fillText(glyphs[i],i*12+6,k*13+6.7);
 }
 sky=layer(1920,1080);const bg=sky.getContext('2d');
 rect(bg,0,0,1920,1080,'#090714');
 bg.font='600 10px "JetBrains Mono", monospace';
 for(let j=0;j<120;j++){
   let st='';
   for(let i=0;i<324;i++)st+=glyphs[Math.floor(R(j*3629+73*i)*glyphs.length)];
   bg.fillStyle=j%3?'#201935':'#1a152e';bg.fillText(st,0,9+j*9);
 }
 page=layer(1672,945);const out=page.getContext('2d');grid=[];
 const lum=new Float32Array(rows*cols),edge=new Float32Array(rows*cols),mask=new Float32Array(rows*cols);
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const n=j*cols+i;let lo=255,hi=0,tot=0,alpha=0;
   for(let k=0;k<9;k++){
     const h=4*((3*j+Math.floor(k/3))*3*cols+3*i+(k%3)),a=p[h+3]/255;
     const v=p[h]*.217+p[h+1]*.68+p[h+2]*.103-.13*max(0,p[h+2]-p[h+1]);
     if(a>.3){lo=min(lo,v);hi=max(hi,v)}
     alpha+=a;tot+=v*a;
   }
   lum[n]=tot/max(.001,alpha);mask[n]=alpha/9;edge[n]=max(0,hi-lo);
 }
 for(let i=0;i<cols;i++){
   const speed=R(i*199+33),lag=speed*8+2.8*sin(i*.143);
   for(let j=0;j<rows;j++){
     const n=j*cols+i,a=mask[n]; if(a<.28)continue;
     const mid=lum[n];
     const contrast=mid-.25*((lum[n+cols]||mid)+(lum[n-cols]||mid)+(lum[n+1]||mid)+(lum[n-1]||mid));
     const val=sat(((mid-84)*.00598+.0087*contrast-.0029*edge[n])*.988+.074)*Math.sqrt(a);
     let k=min(9,Math.floor(val*10));
     if(a<.81)k=6;
     const ix=min(23,Math.floor(val*16.4+6.4*R(n*9)));
     const x=i*cell,y=j*step;
     const start=72+lag+5.5*R(31*n)+5*(1-j/rows);
     const vx=(R(n*95)-.5)*6.6+sin(i*.13)*2.6;
     const vy=2+R(n*848)*9+3*speed;
     grid.push({x,y,k,ix,start,vx,vy,acc:.61+R(776*n)*.65,noise:R(n*23),n});
     out.drawImage(sheet,ix*12,k*13,12,13,x-2,y-2,12,13);
   }
 }
}
export function rain(g,frame,alpha){
 if(!sky||alpha<=0)return;
 T(g,0,0,1,0,alpha);g.drawImage(sky,0,0);
 const advance=max(0,frame-69);
 for(let j=0;j<137;j++){
   const x=8*Math.floor(R(j*57)*240),v=R(j*65+91);
   const y=(R(j*11)*1680+(frame-53)*(1.6+4.2*v)+advance*advance*.24)%1680-180;
   for(let h=0;h<20;h++){
     const idx=Math.floor(R(819*j+h*13+Math.floor(frame/4))*glyphs.length);
     g.globalAlpha=alpha*(1-h/20)**2*(.27+.49*v);
     g.drawImage(sheet,12*idx,13*(h===0?9:h<3?6:4),12,13,x,y-h*10,12,13)
   }
 }
 g.restore()
}
export function code(g,art,frame,x,y,z){
 if(!sheet)prepare(art);
 T(g,x,y,z);
 const f=frame-55;
 const fade=1-s((frame-98)/10);
 g.globalAlpha*=fade;
 if(frame<71){
    g.drawImage(page,0,0);
 }else{
   const base=g.globalAlpha;
   for(const b of grid){
     const t=max(0,frame-b.start),q=t*t;
     const yy=b.y+t*b.vy+q*b.acc;
     if(yy>1024)continue;
     const xx=b.x+b.vx*t+.11*q*sin(.079*b.x+b.noise);
     const ix=t<1?b.ix:Math.floor(R(b.n+Math.floor(t*.34))*glyphs.length);
     const k=t<1?b.k:t<3?9:max(1,Math.floor(b.k-t*.069));
     g.globalAlpha=base*(1-s((t-8)/21)*.82);
     g.drawImage(sheet,ix*12,k*13,12,13,xx-2,yy-2,12,13)
     if(t>1&&t<17&&b.noise<.084){
        g.globalAlpha*=.38;
        g.drawImage(sheet,ix*12,k*13,12,13,xx-2,yy-14,12,13)
     }
   }
 }
 if(frame<79){
   const b=1645-(f+4)*86;
   g.beginPath();g.moveTo(b,-10);g.lineTo(b+194,-10);g.lineTo(b+84,947);g.lineTo(b-110,947);g.closePath();g.clip();
   g.globalCompositeOperation='lighter';g.globalAlpha=.38;
   g.drawImage(page,0,0)
 }
 g.restore();
}
export function loadCode(art){if(!sheet)prepare(art)}
