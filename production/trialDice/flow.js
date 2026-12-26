import {stardust} from './stardust.js';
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

// Rotate through the spoken beat. Use one smooth centre, camera and light clock throughout.
const flavor=window.rollFlavor||'A';
// Index by the incoming pair, not the number already shown in the captions.
// Keep each mode fixed through its final 49 ms of settling on the new die.
const sequence=['A','A','B','B','C'];
export function motion(u){
  let n=0;
  while(n<5 && u>=cues[n+1])n++;
  const a=max(0,u-cues[n]),p=unit(a/(cues[n+1]-cues[n]));
  const pre=1-S((u+.24)/.24), lock=S((u-2.32)/.221);
  let to=1;
  while(to<5 && u>=cues[to]+.049)to++;
  const from=to-1,version=flavor==='ABC'?sequence[from]:flavor;
  const span=version==='B'?.298:version==='C'?.286:.291;
  const linear=unit(1+(u-cues[to]-.049)/span),blend=S(linear);
  const smooth=from+blend,stage=smooth/5,arc=4*blend*(1-blend);
  const w=2*PI*u/.46154;
  let beat=0,recoil=0;
  for(let i=0;i<6;i++){
    const d=u-cues[i],b=[.94,.79,.76,1,.86,.92][i];
    beat+=b*Math.exp(-(((d-.014)/.062)**2));
    if(d>=0)recoil+=Math.exp(-d*15)*sin(29*d)*b;
  }
  const bass=Math.exp(-(((u-.70)/.045)**2))+Math.exp(-(((u-2.097)/.045)**2));
  beat+=.36*bass;
  const lerp=v=>v[from]+(v[to]-v[from])*blend;
  const ax=lerp([-.05,-.328,.13,.115,.238,.092])+.109*sin(w-.46)+pre*.74-.18*arc;
  const ay=lerp([-.118,.075,-.11,-.024,-.161,-.104])+.34*sin(w+1.995)-2.32*pre;
  const az=lerp([.062,-.086,.118,-.14,.095,-.082])+.121*sin(w*.5)+.126*arc;
  const rot=mul(Z(az*(1-.94*lock)),mul(X(ax*(1-.82*lock)),Y(ay*(1-.95*lock))));
  const fracture=S((u-2.386)/.241),burst=unit((u-2.644)/.547);
  const zoom=(lerp([1.24,1.265,1.112,1.198,1.14,1.245])+.085*beat-.025*recoil+
    (version==='B'?-.12:version==='C'?-.033:.013)*arc)*(1-.5*pre)*(1-.245*fracture+.33*S((u-2.59)/.13));
  return {u,n,from,to,version,linear,blend,rot,zoom,a,p,turn:smooth-n,arc,beat,bass,fracture,burst,
    dx:(22*sin(w*.5-.22)+5*sin(8*u)+6*recoil)*(1-lock),
    dy:(7*sin(u*11)+12*recoil-31*arc+41*pre)*(1-lock),glow:.8*beat+.36*arc+fracture*.76,stage};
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
uniform float progress,layerSign,activeFace;
// Rotate a whole engraved plate, including the normals used by the lighting pass.
void plateTurn(inout vec3 p, inout vec3 a, inout vec3 b, vec3 axis, float angle) {
    p = spin(p, axis, angle);
    a = spin(a, axis, angle);
    b = spin(b, axis, angle);
}

void panels(inout vec3 w, inout vec3 normalA, inout vec3 normalB) {
    if (abs(layerSign) < 0.5) return;
    float t = clamp(progress, 0.0, 1.0);
    bool exiting = layerSign < 0.0;
    if ((exiting && t <= 0.0) || (!exiting && t >= 1.0)) return;
    if ((exiting && t >= 1.0) || (!exiting && t <= 0.0)) {
        w = vec3(0.0);
        return;
    }

    // The d20's 129 Voronoi cells share just 20 exterior support planes.
    // Use the plane, never the cell seed, to drive every vertex of a plate.
    vec3 f = normalize(face);
    float radius = dot(pos.xyz, f);
    bool coin = activeFace < 1.5;
    bool collar = coin && abs(f.z) < 0.5;
    if (collar) {
        // Keep eight adjacent milled edges rigidly attached as one curved key.
        const float pitch = 0.5235987755983;
        float theta = pitch * (floor(atan(f.y, f.x) / pitch) + 0.5);
        f = vec3(cos(theta), sin(theta), 0.0);
        radius = 1.37;
    }
    vec3 axis = normalize(f * local);
    vec3 hinge = abs(f.z) > 0.98 ? vec3(0.28, 0.96, 0.0) : cross(vec3(0.0,0.0,1.0), f);
    hinge = normalize(hinge * local);
    float pair = floor(activeFace + 0.5) - (exiting ? 0.0 : 1.0);
    float hand = mod(pair, 2.0) < 0.5 ? 1.0 : -1.0;
    float bias = dot(f, vec3(0.36, 0.48, 0.8));

    float reach, size, tilt, twist, orbit;
    if (exiting) {
        // Lift the plates clear before opening the hinges. At full extension
        // they turn edge-first and retract into the outer ring of glints.
        float lift = smoothstep(0.0, 0.565, t);
        float open = smoothstep(0.16, 0.75, t);
        float retract = smoothstep(0.346, 0.975, t);
        reach = mix(radius, 2.12 + 0.047*bias, lift);
        size = (1.0 - 0.31*lift) * (1.0 - retract);
        tilt = (1.33 + 0.13*bias) * open;
        twist = (0.57 + 0.11*bias) * open;
        orbit = 0.48*lift + 0.28*retract;
        if (collar) {
            // A counter-rotating ring, clear of the emerging tetrahedron.
            orbit *= -0.77;
            tilt *= -1.19;
            size = (1.0 - 0.21*lift) * (1.0 - smoothstep(0.49,1.0,t));
        }
    } else {
        // The inner hub leads the plates. Last to unfold are the engraved
        // edges, so adjoining corners arrive together at their true vertices.
        float grow = smoothstep(0.1, 0.926, t);
        float fold = 1.0 - grow;
        float lock = smoothstep(0.765, 1.0, t);
        float recoil = 1.0 + 0.020*sin(3.14159265359*lock);
        reach = grow * (radius + 0.92*fold) * recoil;
        size = grow * (1.0 - 0.68*fold) * recoil;
        tilt = -(1.16 - 0.11*bias) * fold * sqrt(fold);
        twist = -(0.74 + 0.1*bias) * fold * fold;
        orbit = -0.79*fold + 0.027*sin(3.14159265359*lock);
    }

    w = (w - axis*radius) * size;
    plateTurn(w, normalA, normalB, axis, hand*twist);
    plateTurn(w, normalA, normalB, hinge, hand*tilt);
    w += axis*reach;
    plateTurn(w, normalA, normalB, vec3(0.0,0.28,0.96), hand*orbit);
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
 panels(w,norm,faceNormal);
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
uniform float splitLight,inkHit,layerSign,progress,joining;
const vec3 blush = vec3(1.,.248,.47);
const vec3 cream = vec3(1.,.918,.808);
const vec3 ice = vec3(.448,.643,1.);
float spike(float x) { return 1./(1.+x*x); }
float contour(float d,float w,float f){ return 1.-smoothstep(w-f,w+f,abs(d)); }
uniform sampler2D stamps;
uniform float activeFace;
in vec4 piece;
uniform sampler2D relief; uniform mat3 strike;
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
 vec3 n=normalize(vec3(slope,sqrt(max(.032,1.-dot(slope,slope))))*strike);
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
  if(abs(layerSign)>.5 && shell<.5)discard;
  if(shell>1.5 || (abs(layerSign)>.5&&!gl_FrontFacing)){
    vec3 m=normalize(faceNormal);
    float k=dot(m,vec3(.38,.67,.55))*.5+.5;
    float sweep=spike(16.*(dot(p,vec3(.57,.67,.38))-3.4*progress+1.64));
    float rim=spike(seam*75.)+.11*spike(seam*18.);
    vec3 garnet=mix(vec3(.057,.003,.028),vec3(.44,.067,.046),k*k);
    vec3 edge=vec3(1.,.56,.16)*(1.01+.91*sweep)+vec3(.8,.11,.15)*joining;
    colour=vec4(garnet+edge*(.36*sweep+rim*(.5+.4*k))+.10*cream*spike(39.*(seam-.038)),1.);return;
  }
  if(shell<.5){
    if(abs(layerSign)>.5)discard;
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
  float micro = abs(layerSign)>.5?sin(progress*3.14159):joining;
  col+=vec3(1.,.38,.092)*micro*(.37*ink+.38*spike(37.*seam));
  if(joining>0.)col+=vec3(1.,.63,.239)*.25*joining*spike(14.*(dot(p,vec3(.57,.67,.38))-3.4*progress+1.64));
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
 const loc=Object.fromEntries(['strike','progress','layerSign','joining','zoom','glow','local','stage','burst','fracture','offset','splitLight','inkHit','activeFace'].map(name=>[name,gl.getUniformLocation(p,name)]));
 return {gl,canvas,loc,ranges,tex,medal,data};
}
// Minkowski interpolation between each pair of convex solids. Every panel in
// the middle is an original face or the span of a pair of support edges.
const cast = (m,p)=>[0,3,6].map(i=>m[i]*p[0]+m[i+1]*p[1]+m[i+2]*p[2]);
const scaled = (a,s)=>a.map(v=>v*s);
const blend3 = (a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
const offsetAngles=[.642,-.642], prepared=new Map();
function shellData(faces,n,orientation){
  const marks=numbers(faces,n);
  const points=[],edges=[],keys=new Set();
  const F=faces.map((f,i)=>{
    const uv=coords(f,marks[i],i);
    const indices=f.points.map(p=>{
      let index=points.findIndex(o=>dot(minus(o.raw,p),minus(o.raw,p))<1e-13);
      if(index<0){index=points.length;points.push({raw:p,xyz:cast(orientation,p)})}
      return index;
    });
    indices.forEach((a,i)=>{
      const b=indices[(i+1)%indices.length],key=min(a,b)*1024+max(a,b);
      if(!keys.has(key)){
        keys.add(key);
        edges.push({a,b,v:unit3(minus(points[a].xyz,points[b].xyz))});
      }
    });
    return {indices,uv,normal:cast(orientation,f.normal)}
  });
  function support(normal) {
    const d=points.map(q=>dot(normal,q.xyz)),h=max(...d);
    return d.map((v,i)=>h-v<1e-7?i:-1).filter(i=>i>=0)
  }
  return {F,edges,points,support};
}
function pairs(n){
 if(prepared.has(n))return prepared.get(n);
 const whole=solids();
 const X1=shellData(whole[n],n,Y(offsetAngles[0]));
 const X2=shellData(whole[n+1],n+1,Y(offsetAngles[1]));
 const panels=[[],[],[]],unique=new Set();
 function append(norm,tag,f){
   const A=X1.support(norm), B=X2.support(norm);
   if(A.length*B.length<3)return;
   const key=A.join(',')+'|'+B.join(',');
   if(unique.has(key))return;
   unique.add(key);
   const poly=[];
   for(const i of A)for(const j of B){
     const a=X1.points[i],b=X2.points[j];
     poly.push({a:a.xyz,b:b.xyz,p:blend3(a.xyz,b.xyz,.5),
       uv:f?f.uv(tag===0?a.raw:b.raw):[0,0,0,0]});
   }
   const ctr=mean(poly.map(o=>o.p)), t1=unit3(minus(poly[0].p,ctr)), t2=cross(norm,t1);
   const angle=o=>Math.atan2(dot(minus(o.p,ctr),t2),dot(minus(o.p,ctr),t1));
   poly.sort((a,b)=>angle(a)-angle(b));
   panels[tag].push({norm,poly});
 }
 for(const f of X1.F)append(f.normal,0,f);
 for(const f of X2.F)append(f.normal,1,f);
 for(const e of X1.edges)for(const g of X2.edges){
   let norm=cross(e.v,g.v);
   if(dot(norm,norm)<1e-12)continue;
   norm=unit3(norm);
   for(const d of [norm,scaled(norm,-1)]){
     const d0=dot(d,X1.points[e.a].xyz),d1=dot(d,X2.points[g.a].xyz);
     if(X1.points.some(q=>dot(d,q.xyz)>d0+1e-7)||X2.points.some(q=>dot(d,q.xyz)>d1+1e-7))continue;
     append(d,2,null);
   }
 }
 prepared.set(n,panels);
 return panels;
}
function crystalBuffer(m){
 const out=[],ranges=[];
 pairs(m.from).forEach((list,tag)=>{
   const start=out.length/18;
   for(const {norm,poly} of list){
     const ps=poly.map(o=>blend3(o.a,o.b,m.blend)),c=mean(ps);
     const uv=[0,1,2,3].map(k=>poly.reduce((a,o)=>a+o.uv[k],0)/ps.length);
     function push(p,v,l){
       out.push(...p,l,0,0,0,tag===2?2:1,...norm,.25,.66,.87,...v);
     }
     for(let i=0;i<ps.length;i++){
       let j=(i+1)%ps.length,d=minus(ps[j],ps[i]);
       const h=Math.hypot(...cross(d,minus(c,ps[i])))/max(1e-9,Math.hypot(...d));
       push(ps[i],poly[i].uv,0);push(ps[j],poly[j].uv,0);push(c,uv,h);
     }
   }
   ranges.push([start,out.length/18-start]);
 });
 return {data:new Float32Array(out),ranges};
}

function arcLight(g,m,k) {
 const t=m.blend,d=4*t*(1-t);
 g.save();g.translate(960+m.dx,473+m.dy);
 g.globalCompositeOperation='lighter';
 const color=m.from<1?'246,148,79':'255,64,39';
 const r=325*k,rad=g.createRadialGradient(0,0,0,0,0,r*1.55);
 rad.addColorStop(0,'rgba(255,191,126,'+.68*d+')');rad.addColorStop(.4,'rgba('+color+','+.32*d+')');rad.addColorStop(1,'rgba('+color+',0)');
 g.fillStyle=rad;g.fillRect(-700,-700,1400,1400);
 for(let j=0;j<176;j++){
   const a=2*PI*rand(j+91)+t*(.3+rand(j+32)*1.27);
   const x=(.12+.89*rand(37+j)*d)*r;
   g.beginPath();g.arc(0,0,x,a,a+.008+rand(j)*.093*d);
   g.lineWidth=.5+2*rand(j*5);g.strokeStyle='rgba(255,186,100,'+rand(j*31)*d*.82+')';g.stroke();
 }
 g.restore();
}
export function dice(g,m,flash){
 if(!cache||cache.gl.isContextLost())cache=device();
 const {gl,canvas,loc,ranges,data}=cache;
 const {version}=m;
 const active=m.blend>0&&m.blend<1;
 const flap=active&&version==='B',casted=active&&version==='A';
 function finish(opacity=1){
   g.save();g.globalAlpha*=opacity;g.drawImage(canvas,0,0,1920,1080);g.restore()
 }
 gl.uniform1f(loc.progress,flap?m.linear:m.blend);
 gl.uniform1f(loc.joining,casted?m.arc:0);
 gl.uniform1f(loc.layerSign,0);
 for(const n of ['glow','stage','burst','fracture'])gl.uniform1f(loc[n],m[n]);
 gl.uniform1f(loc.splitLight,flash);gl.uniform1f(loc.inkHit,0);
 function set(n,opts={}){
   gl.uniform1f(loc.activeFace,n+1);
   gl.uniform1f(loc.zoom,opts.zoom??m.zoom);
   gl.uniform2f(loc.offset,opts.dx??m.dx,67-(opts.dy??m.dy));
   gl.uniformMatrix3fv(loc.local,false,opts.rot??m.rot);
   gl.uniformMatrix3fv(loc.strike,false,casted?mul(opts.rot,Y(offsetAngles[0])):(opts.rot??m.rot));
 }
 function clear(){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 function draw(n,opts={}){
   set(n,opts);clear();
   gl.drawArrays(gl.TRIANGLES,...ranges[n]);
   if(opts.capture)return canvas;
   finish(opts.opacity);
 }
 if(casted){
   const {data:bridge,ranges:areas}=crystalBuffer(m);
   gl.bufferData(gl.ARRAY_BUFFER,bridge,gl.DYNAMIC_DRAW);
   clear();
   const rot=mul(m.rot,Y((2*m.blend-1)*offsetAngles[0]));
   for(let i=0;i<3;i++){
      set(i===1?m.to:m.from,{rot});
      gl.drawArrays(gl.TRIANGLES,...areas[i]);
   }
   cache.dynamic=true;
   finish();
   return;
 }
 if(cache.dynamic){gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);cache.dynamic=false}
 if(flap){
   arcLight(g,m,1.28);clear();
   gl.disable(gl.CULL_FACE);
   for(const n of [m.from,m.to]){
     set(n);
     gl.uniform1f(loc.layerSign,n===m.from?-1:1);
     gl.drawArrays(gl.TRIANGLES,...ranges[n]);
   }
   gl.enable(gl.CULL_FACE);finish();return;
 }
 if(active&&version==='C'){stardust(g,m,draw);return}
 draw(m.n);
}
