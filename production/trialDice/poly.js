import {solids,shards} from './solids.js';
// Six language beats. One coin and the five Platonic solids.
// All times relative to 158.989 s of the supplied recording.
export const cues = [0, .462, .923, 1.385, 1.846, 2.308, 2.769];
const {min,max,sin,cos,PI} = Math;
const unit = x => min(1,max(0,x));
const S = x => unit(x)**2*(3-2*unit(x));
const X = a => [1,0,0,0,cos(a),-sin(a),0,sin(a),cos(a)];
const Y = a => [cos(a),0,sin(a),0,1,0,-sin(a),0,cos(a)];
const Z = a => [cos(a),-sin(a),0,sin(a),cos(a),0,0,0,1];
const mul = (a,b) => a.map((_,i)=>{
  const j=i%3,k=i-j; return a[k]*b[j]+a[k+1]*b[j+3]+a[k+2]*b[j+6];
});

// Each object is posed in its own local coordinates. Face zero points toward
// the lens. A snap turn carries the angular velocity through the next accent.
export function motion(u) {
 let n=0;
 while(n<5 && u>=cues[n+1])n++;
 const a=max(0,u-cues[n]),p=unit(a/(cues[n+1]-cues[n]));
 const pre=1-S((u+.255)/.255),wrist=[.53,.54,.57,.55,.53,1][n];
 const turn=n===5?0:S((p-wrist)/(1-wrist));
 const arc=sin(PI*turn), weight=[1,.76,.64,1.23,.88,.68][n];
 const recoil=Math.exp(-a*13)*sin(29*a)*weight;
 const h=(x,decay=13)=>u<x?0:Math.exp(-(u-x)*decay);
 const bass=h(.700)+h(2.097)*1.08;
 const beat=u<0?0:weight*Math.exp(-a*15)+.79*bass;
 const lock=S((u-2.305)/.251),incoming=1-S(a/.101);
 const dir=n%2?1:-1;
 const ax=[-.11,-.70,.269,.145,.186,.094][n]+.193*recoil+.16*sin(a*12)-turn*.84+pre;
 const ay=[-.285,.72,-.475,.258,-.261,-.255][n]+.132*sin(a*13-.8)+dir*(turn*2.4+.22*recoil+(n===3?.16:.44)*incoming)-4.3*pre;
 const az=[.16,-.14,.157,-.18,.115,-.098][n]+.086*sin(11*a)+dir*(turn*.92+.156*incoming);
 const rot=mul(Z(az*(1-.87*lock)),mul(X(ax*(1-.78*lock)),Y(ay*(1-.89*lock))));
 const fracture=S((u-2.386)/.241),burst=unit((u-2.644)/.547);
 const zoom=([1.245,1.27,1.145,1.241,1.18,1.265][n]+.216*beat-.115*arc-.051*recoil)*(1-.54*pre)
       *(1-.245*fracture+.33*S((u-2.59)/.13));
 return {rot,zoom,n,a,p,turn,arc,beat,bass,fracture,burst,
   dx:(7*sin(u*8)+arc*dir*48+23*recoil)*(1-lock),
   dy:(5*sin(u*13)+30*recoil-47*arc+41*pre)*(1-lock),
   glow:beat+.32*arc+fracture*.76,stage:unit((n+turn)/5)};
}
const rand=i=>{let x=sin(i*43.271+3.57)*9234.213;return x-Math.floor(x)};
const minus=(a,b)=>a.map((v,i)=>v-b[i]);
const unit3=a=>a.map(x=>x/Math.hypot(...a));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>a.map((x,i)=>a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]);
const mean=ps=>[0,1,2].map(i=>ps.reduce((s,p)=>s+p[i],0)/ps.length);
// Give opposite faces complementary values. The coin has the same denomination on each side.
function numbers(faces,n){
 if(n===0)return faces.map((f,i)=>i<2?1:0);
 const marks=Array(faces.length).fill(0);
 marks[0]=n+1;
 const far=f=>faces.findIndex(g=>dot(f.normal,g.normal)<-.9999);
 const opp=far(faces[0]);
 if(opp>0)marks[opp]=faces.length-n;
 for(let i=1;i<marks.length;i++){
   if(marks[i])continue;
   const j=far(faces[i]);
   let x=1;
   while(marks.includes(x))x++;
   marks[i]=x;
   if(j>=0)marks[j]=faces.length+1-x;
 }
 return marks
}
function coords(f,num,id){
 const {normal,points}=f,c=mean(points);
 let axis=points.map((p,i)=>minus(c,mean([p,points[(i+1)%points.length]]))).sort((a,b)=>b[1]-a[1])[0];
 const radius=Math.hypot(...axis);
 let v=unit3(axis),h=cross(v,normal);
 if(points.length>20){v=[0,1,0];h=cross(v,normal)}
 return p=>[dot(minus(p,c),h)/radius,dot(minus(p,c),v)/radius,num,points.length];
}
function geometry(){
 const out=[],ranges=[];
 for(const [n,faces] of solids().entries()){
  const first=out.length/18,marks=numbers(faces,n);
  const uv=faces.map((f,i)=>coords(f,marks[i],i));
  const fragments=n===5?shards():[{center:[0,0,0],faces}];
  for(const [j,cell] of fragments.entries()){
   const seeds=[rand(91+j*137),rand(53+j*443),rand(67+j*73)];
   for(const [idx,face] of cell.faces.entries()){
     const {points:ps,outer,normal}=face,c=mean(ps);
     const project=outer?uv[n===5?face.id:idx]:()=>[0,0,0,0];
     const emit=(p,d)=>out.push(...p,d,...cell.center,outer?1:0,...normal,...seeds,...project(p));
     for(let i=0;i<ps.length;i++){
       const a=ps[i],b=ps[(i+1)%ps.length],d=minus(b,a),e=minus(c,a);
       const h=Math.hypot(...cross(d,e))/max(1e-8,Math.hypot(...d));
       emit(a,0);emit(b,0);emit(c,h)
     }
   }
  }
  ranges.push([first,out.length/18-first])
 }
 return {values:new Float32Array(out),ranges}
}
// Cyrene's supplied Eidolon shard is the die struck into the obverse.
// The relief combines a shallow sculpted oval, recessed brows and two
// frequency bands of the gold engraving. R/G store local surface slopes.
function mint(gl){
 const c=document.createElement('canvas'),N=768;
 c.width=c.height=N;
 const g=c.getContext('2d',{willReadFrequently:true});
 const im=window.finale.cyrene;
 g.imageSmoothingQuality='high';
 const z=im.width/400;
 g.drawImage(im,51*z,24*z,284*z,284*z,0,0,N,N);
 const frame=g.getImageData(0,0,N,N),pix=frame.data;
 const a=new Float32Array(N*N),h=new Float32Array(a.length);
 for(let j=0;j<a.length;j++){
   const x=(j%N)/N,y=Math.floor(j/N)/N;
   // Ignore the white backing beyond the upper left bevel on the source fragment.
   const bg=x<.42&&y<.44?S((min(pix[4*j],pix[4*j+1],pix[4*j+2])-217)/30):0;
   a[j]=(1-bg)*(pix[4*j]*.27+pix[4*j+1]*.56+pix[4*j+2]*.17)/255+.16*bg;
 }
 function smooth(input,r){
    let b=new Float32Array(N*N),d=new Float32Array(N*N),n=2*r+1;
    for(let y=0;y<N;y++){
       let j=y*N,sum=0;
       for(let x=-r;x<=r;x++)sum+=input[j+max(0,x)];
       for(let x=0;x<N;x++){
        b[j+x]=sum/n;sum+=input[j+min(N-1,x+r+1)]-input[j+max(0,x-r)]
       }
    }
    for(let x=0;x<N;x++){
       let sum=0;
       for(let y=-r;y<=r;y++)sum+=b[x+max(0,y)*N];
       for(let y=0;y<N;y++){
        d[x+y*N]=sum/n;sum+=b[x+min(N-1,y+r+1)*N]-b[x+max(0,y-r)*N]
       }
    }
    return d
 }
 const b=smooth(a,2),med=smooth(b,6),broad=smooth(smooth(med,13),16);
 for(let j=0;j<a.length;j++){
    const x=(j%N)/N*284+51,y=Math.floor(j/N)/N*284+24;
    const dome=(cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
    const skull=dome(196,148,112,108),face=dome(197,184,65,60),nose=dome(180,191,11,14);
    const cheeks=dome(161,184,21,17)+dome(225,195,24,16);
    const eyes=dome(166,161,18,9)+dome(224,176,16,9);
    h[j]=21*skull+10*face+4.9*nose+4*cheeks-3*eyes+27*broad[j]+12*med[j]+9.5*b[j]+2.5*(a[j]-b[j]);
 }
 for(let j=0;j<a.length;j++){
    const x=(h[max(0,j-2)]-h[min(h.length-1,j+2)])*.28;
    const y=(h[min(h.length-1,j+2*N)]-h[max(0,j-2*N)])*.28;
    const den=1/Math.hypot(1,x,y);
    pix[4*j]=127.5+127*x*den;pix[4*j+1]=127.5+127*y*den;
    pix[4*j+2]=255*unit((b[j]-.25)*1.28+.12+(b[j]-med[j])*.9);
    pix[4*j+3]=255;
 }
 g.putImageData(frame,0,0);
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE0);
 return tex;
}
function engravings(gl){
 const img=document.createElement('canvas'),S=320;
 img.width=img.height=6*S;
 const c=img.getContext('2d');
 c.fillStyle='#000';c.fillRect(0,0,img.width,img.height);
 c.fillStyle='#fff';c.textAlign='center';
 const roman=['I','II','III','IV','V','VI','VII','VIII'];
 for(let i=0;i<28;i++){
    const word=i<20?String(i+1):roman[i-20];
    const x=(i%6+.5)*S,y=(Math.floor(i/6)+.5)*S;
    c.font=(i<20?'900':'700')+' 272px "Source Serif 4", Georgia, serif';
    const m=c.measureText(word);
    const h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,w=m.actualBoundingBoxRight+m.actualBoundingBoxLeft;
    c.save();c.translate(x,y);
    const l=i<20?.66:.57;
    c.scale(min(S*l/h,S*.794/w),min(S*l/h,S*1.14/w));
    c.fillText(word,(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5);
    c.restore();
    if(i===5||i===8)c.fillRect(x-44,y+120,88,8)
 }
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);
 return tex
}
const vertex=`#version 300 es
precision highp float;
layout(location=0) in vec4 pos;
layout(location=1) in vec4 chunk;
layout(location=2) in vec3 face;
layout(location=3) in vec3 seed;
layout(location=4) in vec4 enamel;
out vec4 piece;
uniform mat3 local;
uniform float zoom,burst,fracture;
uniform vec2 offset;
out vec3 original, eyePos, norm, faceNormal;
flat out vec3 key;
out float edgeDistance, shell;
vec3 spin(vec3 v, vec3 a, float r){
 return v*cos(r)+cross(a,v)*sin(r)+a*dot(a,v)*(1.-cos(r));
}
void main(){
 vec3 p=pos.xyz, center=chunk.xyz;
 vec3 n=face;
 piece=enamel;
 original=pos.xyz;
 edgeDistance=pos.w;
 shell=chunk.w;
 key=seed;
 vec3 ax=normalize(seed-.5);
 float dt=max(0.,burst-.064*seed.z);
 float r=dt*(2.6+6.7*seed.y);
 vec3 w=(center+spin(p-center,ax,r))*local;
 vec3 c=center*local;
 vec2 dir=normalize(c.xy+(seed.yx-.5)*.29);
 float v=dt*(1.04-.32*dt);
 w.xy+=dir*(.012*fracture+(4.7+4.5*seed.x)*v)*vec2(1.28,1.);
 w.y-=1.9*dt*dt;
 w.z+=dt*(.6+6.4*seed.z+1.9*c.z);
 norm=spin(n,ax,r)*local;faceNormal=spin(face,ax,r)*local;
 float depth=7.8-w.z;
 eyePos=vec3(w.xy,-depth);
 vec2 proj=(w.xy*1475.*zoom+offset*depth)/vec2(960.,540.);
 gl_Position=vec4(proj,1.02*depth-.404,depth);
}`;
const shader = `#version 300 es
precision highp float;
out vec4 colour;
in vec3 original,eyePos,norm,faceNormal;
flat in vec3 key;
in float edgeDistance,shell;
uniform float glow, stage, burst, fracture;
uniform float splitLight,inkHit;
const vec3 blush = vec3(1.,.248,.47);
const vec3 cream = vec3(1.,.918,.808);
const vec3 ice = vec3(.448,.643,1.);
float spike(float x) { return 1./(1.+x*x); }
float contour(float d,float w,float f){ return 1.-smoothstep(w-f,w+f,abs(d)); }
uniform sampler2D stamps;
uniform float activeFace;
in vec4 piece;
uniform sampler2D relief;
uniform mat3 local;
float inscription(vec2 p,bool roman){
 float id=floor(piece.z+.5)-1.+(roman?20.:0.);
 vec2 tile=vec2(mod(id,6.),floor(id/6.));
 vec2 uv=p*vec2(.5,-.5)+.5;
 return texture(stamps,(clamp(uv,.01,.99)+tile)/6.).r*step(max(abs(p.x),abs(p.y)),.98);
}
vec3 medal(vec2 q,vec3 dw,vec3 normal,float r){
 vec3 field=texture(relief,vec2(.5)+vec2(q.x,-q.y)/1.358).rgb;
 vec2 slope=(field.rg-.5)*1.94;
 vec3 n=normalize(vec3(slope,sqrt(max(.032,1.-dot(slope,slope))))*local);
 vec3 lamp=normalize(vec3(-.44,.63,.86));
 float diff=max(.05,dot(n,lamp));
 vec3 ray=reflect(dw,n);
 float lum=field.b;
 float gleam=pow(max(0.,dot(ray,lamp)),23.);
 float edge=spike(6.*(ray.x+.68));
 float bar=spike(10.*(dot(ray,vec3(.54,.73,.4))-.64));
 float rough=fract(sin(dot(floor(q*294.),vec2(27.11,73.37)))*1869.);
 float lit=clamp(.04+.43*diff+.46*lum+.022*rough+.10*edge,0.,1.);
 vec3 shade=mix(vec3(.091,.021,.008),vec3(1.,.592,.181),lit*lit);
 shade+=vec3(1.,.854,.532)*(.40*gleam+.21*bar+.14*edge+.39*smoothstep(.65,.94,lit));
 shade*=mix(.38,1.,smoothstep(.0,.84,lum));
 shade+=vec3(.94,.38,.06)*.23*spike((r-.65)*65.);
 return shade;
}
vec3 socket(vec2 p,int value){
 if(value==1)return vec3(p,.262);
 if(value==2)return vec3(p-(p.x+p.y<0.?-1.:1.)*vec2(.322,.366),.236);
 if(value==3){
   vec2 q=p-clamp(floor(dot(p,vec2(1.))/.88+.5),-1.,1.)*.44;
   return vec3(q,.193);
 }
 if(value==4||value==5){
   vec2 q=p-sign(p+vec2(.00001))*(.422);
   if(value==5&&dot(p,p)<dot(q,q))q=p;
   return vec3(q,value==4?.196:.183);
 }
 if(value==6){
   vec2 q=p-vec2(p.x<0.?-.312:.312,clamp(floor(p.y/.421+.5),-1.,1.)*.421);
   return vec3(q,.172);
 }
 return vec3(1.);
}
void main() {
  vec3 p=original,dw=normalize(eyePos);
  vec3 a=abs(p);
  float seam=edgeDistance;
  if(shell<.5){
    vec3 cutNormal=normalize(faceNormal);
    vec3 reflection=reflect(dw,cutNormal);
    float edge=spike(70.*seam);
    float hotEdge=spike(8.5*(reflection.z-.72));
    float copper=clamp(.48+reflection.y*.43+.25*reflection.x,0.,1.);
    vec3 basalt=mix(vec3(.022,.005,.021),vec3(.41,.014,.049),copper*copper);
    basalt+=vec3(1.,.042,.017)*hotEdge*.88;
    basalt+=vec3(.94,.36,.23)*spike(67.*(reflection.x-.48));
    basalt+=vec3(1.,.10,.041)*edge*(.46+.71*key.y);
    basalt+=vec3(1.,.32,.21)*splitLight*.77;
    colour=vec4(basalt,1.);return;
  }
  vec2 q=piece.xy;
  vec3 normal=normalize(norm);
  vec3 refl=reflect(dw,normal);
  float front=clamp(-dot(dw,normal),0.,1.);
  float side=1.-front;
  float diag=dot(refl,vec3(.51,.77,.23));
  float gleam=spike(11.*(diag-.25))+.7*spike(18.*(diag+.71));
  float glint=spike(43.*(refl.x-.63))+.8*spike(39.*(refl.y-.55));
  float coin=1.-step(1.5,activeFace);
  float ridged=coin*(1.-step(.5,piece.z));
  vec3 hot=mix(vec3(.71,.35,1.),vec3(1.,.033,.07),smoothstep(.02,.7,stage));
  vec3 fire=mix(vec3(.75,.47,.93),vec3(1.,.091,.049),stage);
  vec3 gold=mix(vec3(1.,.53,.22),vec3(1.,.295,.175),stage);
  float reflection=.44+.18*normal.y+.32*front+.36*gleam+.75*glint;
  vec3 alloy=gold*reflection+cream*(.43*glint+.36*gleam+.53*pow(side,4.));
  if(ridged>.5){
   float rib=.58+.42*sin((atan(p.x,p.y)+3.141593)*96.);
   colour=vec4(alloy*(.29+rib*.73)+.26*cream*smoothstep(.088,.108,abs(p.z)),1.);return;
  }
  float sector=6.2831853/floor(piece.w+.5);
  float angle=atan(q.x,-q.y);
  float phi=floor(angle/sector+.5)*sector;
  float r=length(q);
  vec2 inPlane=vec2(sin(phi),-cos(phi));
  float peak=coin>.5?r:dot(q,inPlane);
  float tangent=abs(dot(q,vec2(-inPlane.y,inPlane.x)));
  float f=clamp(.59*fwidth(peak),.002,.013);
  float bevel=smoothstep(.90,.997,peak);
  float rim=spike(73.*(.964-peak));
  float fillet=contour(peak-.835,.007,f)+.75*contour(peak-.879,.004,f);
  float top=smoothstep(.94,.99,peak);
  float light=dot(q,vec2(.42,.31))+normal.x*.85+normal.y*.72-stage*.86;
  float sparkle=spike(27.*(light-.18));
  float primary=1.-step(.5,abs(piece.z-activeFace));
  vec3 base=vec3(.013,.006,.03)+hot*(.036+.081*normal.y+.12*front+.064*side+.044*glow);
  base+=vec3(.062,.017,.046)*front+.083*fire*gleam;
  base+=cream*(.14*sparkle+.086*spike(13.*(light-.26))+.14*glint);
  base+=hot*(.11+.06*glow)*spike(14.*(peak-.861));
  base*=.64+.36*primary;
  float jewel=abs(tangent)+abs(peak-.827)*1.74;
  float detail=contour(jewel-.087,.014,f);
  detail+=1.-smoothstep(.028,.039,jewel);
  float mark=0.;
  if(piece.w<3.5){
    mark=contour(tangent-.99,.014,f)*smoothstep(.663,.81,peak);
    mark+=contour(abs(q.x)+abs(q.y-1.26)-.099,.016,f);
  }
  if(coin>.5){
    // Two struck bands, milled edge, constellation and elliptic laurel leaves.
    detail=0.;
    float ticks=abs(fract(angle*15.278875+.5)-.5);
    fillet+=contour(r-.91,.006,f)+step(.844,r)*(1.-step(.9,r))*(1.-smoothstep(.08,.20,ticks));
    float th=abs(angle),leaves=0.;
    for(int i=0;i<10;i++){
       float a=.38+float(i)*.245;
       vec2 u=vec2(sin(a),-cos(a)),v=vec2(-u.y,u.x);
       vec2 z=vec2(abs(q.x),q.y)-.759*u;
       float x=dot(z,u),y=dot(z,v);
       float leaf=length(vec2((abs(x)-.031-.36*y)*2.5,y));
       leaves=max(leaves,1.-smoothstep(.064,.073,leaf));
    }
    detail=leaves*.91+contour(r-.759,.004,f);
    mark=contour(r-.578,.005,f);
    base=vec3(.138,.052,.028)+gold*(.22+.29*gleam+.32*glint+.12*normal.x+.075*sin(4.*angle)+.18*sparkle);
    base+=hot*.105*spike((r-.48)*17.);
    alloy+=vec3(.24,.157,.069);
  }
  vec3 col=mix(base,alloy*(.63+.42*rim+.4*top),bevel);
  col+=cream*(.73*contour(peak-.995,.005,f)+.27*rim)+hot*.55*contour(peak-.908,.011,f);
  float ink=clamp(fillet+mark+detail,0.,1.);
  col=mix(col,alloy+.18*cream,ink);
  float symbol=0.;
  if(coin>.5){
     vec3 bust=medal(q,dw,normal,r);
     col=mix(col,bust,1.-smoothstep(.662,.67,r));
     col+=cream*(.76*contour(r-.672,.006,f)+.36*contour(r-.695,.0025,f));
  }else if(abs(activeFace-3.)<.3){
     int value=int(floor(piece.z+.5));
     vec3 pit=socket(q/(.86+.14*primary),value);
     vec2 d=pit.xy/pit.z;
     float len=length(d),aa=clamp(.57*fwidth(len),.008,.15);
     vec2 L=normalize(vec2(-.4+.82*normal.x,.8+.47*normal.y));
     float keyLight=dot(d,L);
     col=mix(col,vec3(.04,.003,.014),1.-smoothstep(1.06-aa,1.07+aa,len));
     col=mix(col,(gold*.88+.33*cream)*(.72-.52*keyLight),contour(len-.965,.048,aa));
     symbol=1.-smoothstep(.787-aa,.799+aa,len);
     float shade=clamp(.79-.28*keyLight-.26*pow(len,4.)+.11*gleam,0.,1.);
     vec3 enamel=mix(gold*vec3(.46,.26,.35),vec3(.95,.806,.579),shade);
     enamel+=vec3(.22,.18,.12)*spike(6.*(keyLight+.34));
     col=mix(col,enamel*(.81+.43*primary)+.18*cream*primary,symbol);
  }else{
     bool roman=abs(activeFace-2.)<.3||abs(activeFace-4.)<.3;
     float size=(roman?.94:1.015)*(.73+.27*primary);
     vec2 pos=(q-vec2(0.,piece.w<3.5?(roman?-.078:.043):0.))/size;
     if(roman)pos.x*=1.24;
     symbol=inscription(pos,roman);
     float embossed=inscription(pos+vec2(.018,-.028),roman);
     float blackline=inscription(pos+vec2(.024,.048),roman);
     col=mix(col,vec3(.027,.002,.013),blackline*.93);
     col=mix(col,gold*.71,embossed);
     vec3 glyph=mix(alloy*.83,cream+.3*alloy,primary);
     glyph+=vec3(.21,.16,.13)*sparkle;
     col=mix(col,glyph,symbol);
  }
  col*=mix(.45,1.,sqrt(front))*(.70+.30*primary);
  if(inkHit>.5){
   col=mix(vec3(.01,0.,.016),vec3(.92,.005,.019),bevel+contour(peak-.992,.007,f));
   col+=vec3(1.,.87,.79)*min(1.,ink+primary*symbol+contour(peak-.965,.004,f));col+=vec3(.64,.015,.007)*(1.-primary)*symbol;
  }
  if(activeFace>5.5){
    float tension=smoothstep(.024,.98,fracture*1.43-.34*abs(original.y-original.x*.44)+key.y*.14);
    float flare=tension+.03*key.x;
    col+=vec3(1.,.048,.016)*flare*(.92*spike(seam*69.)+.22*spike(seam*18.));
    col+=vec3(.96,.65,.49)*flare*contour(seam,.0015+.003*fracture,.0034);
    col+=vec3(1.,.12,.05)*splitLight*.32;
  }
  colour=vec4(col,1.);
}`;
let cache;
function device(){
 const canvas=document.createElement('canvas');
 canvas.width=document.getElementById("pv").width;canvas.height=canvas.width*9/16;
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL 2 is required for the die.');
 const p=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,shader]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(p,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);
 const {values:data,ranges}=geometry(); const tex=engravings(gl),medal=mint(gl);
 gl.uniform1i(gl.getUniformLocation(p,'relief'),1);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 let offset=0;
 for(const [k,n] of [4,4,3,3,4].entries()){
   gl.enableVertexAttribArray(k);
   gl.vertexAttribPointer(k,n,gl.FLOAT,false,72,offset);
   offset+=4*n;
 }
 gl.enable(gl.DEPTH_TEST);
 gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
 const loc=Object.fromEntries(['zoom','glow','local','stage','burst','fracture','offset','splitLight','inkHit','activeFace'].map(name=>[name,gl.getUniformLocation(p,name)]));
 return {gl,canvas,loc,ranges,tex,medal};
}
export function dice(g,m,flash){
 if(!cache||cache.gl.isContextLost())cache=device();
 const {gl,canvas,loc,ranges}=cache;
 gl.uniform1f(loc.activeFace,m.n+1);
 gl.uniformMatrix3fv(loc.local,false,m.rot);
 for(const n of ['zoom','glow','stage','burst','fracture'])gl.uniform1f(loc[n],m[n]);
 gl.uniform1f(loc.splitLight,flash);gl.uniform1f(loc.inkHit,m.n===3 && m.a<.044?1:0);
 gl.uniform2f(loc.offset,m.dx,67-m.dy);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.drawArrays(gl.TRIANGLES,...ranges[m.n]);
 g.drawImage(canvas,0,0,1920,1080)
}
