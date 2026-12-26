// A single half-twisted ribbon. Coordinates in native shot 10 pixels.
// Arc length drives both the warp yarns and the two travelling highlights.
import {P,R,s,T,TAU,PI,sin,cos,star,spot,ring} from '../src/scenes/draw.js';
const N=2048,W=804,H=474,D=1060;
const wrap=x=>x-Math.floor(x),unit=p=>{const r=Math.hypot(...p);return p.map(a=>a/r)};
const mix=(v,w,a,b)=>v.map((x,i)=>x*a+w[i]*b);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
function center(t){
 return [254*sin(t), -82*sin(t*2)/(1-.26*sin(t)**2), 58*cos(t)+14*sin(2*t)];
}
const arc=[0],centers=Array.from({length:N+1},(_,i)=>center(i/N*TAU));
for(let i=1;i<=N;i++)arc[i]=arc[i-1]+Math.hypot(...mix(centers[i],centers[i-1],1,-1));
const lengths=arc.map(x=>x/arc[N]);
function angleOf(x){
 const q=wrap(x);let i=1;while(lengths[i]<q)i++;
 return TAU*(i-1+(q-lengths[i-1])/(lengths[i]-lengths[i-1]))/N;
}
function curvePoint(x){return center(angleOf(x))}
function frames(){
 const a=new Float32Array(N*12);
 for(let i=0;i<N;i++){
  const t=angleOf(i/N),tangent=unit(mix(center(t+.001),center(t-.001),1,-1));
  const radial=unit(cross([0,0,1],tangent)),upright=cross(radial,tangent);
  a.set(center(t),4*i);a.set(radial,4*(i+N));a.set(upright,4*(i+2*N));
 }
 return a;
}
const shared=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D path;
uniform mat3 rot;
uniform float phase,clock;
const float pi=3.141592654,tau=6.283185307;
vec3 samplePath(float h,int row){
 float u=fract(h)*2048.; int i=int(u);
 return mix(texelFetch(path,ivec2(i%2048,row),0).xyz,texelFetch(path,ivec2((i+1)%2048,row),0).xyz,fract(u));
}
// Across and normal change sign after one turn. The geometry and its
// derivatives thus agree under (h+1,v) ~ (h,-v), including the soft pleats.
vec3 fabric(float h,float v,float lift){
 float t=h*tau;
 vec3 C=samplePath(h,0),r=normalize(samplePath(h,1)),b=normalize(samplePath(h,2));
 float a=pi*h+.72-.84*cos(t+.025)+.54*sin(2.*t-.5+.30*sin(clock))+.235*sin(clock)+.32*cos(3.*t-.28-.43*cos(clock));
 vec3 across=r*cos(a)+b*sin(a),n=b*cos(a)-r*sin(a);
 float w=36.2+2.5*sin(t*2.-clock);
 float bow=cos(.5*t-1.20*clock)*2.6*(1.-v*v);
 float pleat=sin(5.1*v+.61*sin(.5*t+clock))*(2.02+.65*cos(2.*t-clock));
 float hem=.93*sin(10.*v+1.2*cos(t*1.5-clock*2.));
 return rot*(C+across*w*v+n*(bow+pleat+hem*.35+lift));
}
vec4 project(vec3 p){
 float z=1060.-p.z;
 return vec4(p.x*1060./402.,-p.y*1060./237.,-p.z*1.9,z);
}
vec3 pigment(float h,float y){
 float val=sin(tau*(h-phase+.031*y))*.5+.5;
 vec3 base=mix(vec3(.065,.64,1.),vec3(.42,.22,1.),smoothstep(.08,.53,val));
 return mix(base,vec3(1.,.188,.58),smoothstep(.47,.92,val));
}
float lobe(float x,float width){float v=x/width;return exp(-v*v);}
`;
const silkV=shared+`
layout(location=0) in vec2 coord;
out vec3 pos,normal,thread;
out vec2 uv;
void main(){
 uv=coord;
 float h=uv.x,v=uv.y;
 pos=fabric(h,v,0.);
 vec3 T=fabric(h+.00055,v,0.)-fabric(h-.00055,v,0.);
 vec3 W=fabric(h,v+.006,0.)-fabric(h,v-.006,0.);
 normal=normalize(cross(T,W));thread=normalize(T);
 gl_Position=project(pos);
}`;
const silkF=shared+`
in vec3 pos,normal,thread;
in vec2 uv;
out vec4 color;
void main(){
 float h=uv.x,v=uv.y,t=tau*h,q=h-phase;
 float r=abs(v),y=v*cos(.5*t-.65);
 vec3 V=normalize(vec3(0.,0.,1060.)-pos),N=normalize(normal),T=normalize(thread);
 if(dot(V,N)<0.)N=-N;
 vec3 L=normalize(vec3(-.27,-.67,.68));
 float front=smoothstep(-178.,163.,pos.z);
 float rim=pow(clamp(1.-dot(V,N),0.,1.),2.1);
 float light=.49+.40*dot(N,L)+.17*front;
 // Long, soft iridescent streaks interrupted by fine warp threads.
 float k=pi*h-1.02*clock;
 float m=v+.094*sin(k)+.080*cos(3.*k)*v*v;
 float gleam=.50+.50*cos(2.*t-2.*clock);
 float grad=.5+.34*cos(6.6*m+.6*cos(k))+.19*cos(11.9*m-1.4*cos(k));
 vec3 dye=pigment(h,y);
 float satin=dot(T,normalize(V+L));
 float glint=lobe(satin,.18);
 float tail=fract(-2.*q+.047);
 float peak=exp(-8.*tail)*smoothstep(.0,.057,tail);
 float flow=sin(tau*(2.*q+.17*y)+.4*sin(t))*0.5+.5;
 float fibre=(cos(111.*m)+cos(166.*m)*.58+cos(67.*m-.34*cos(k))*.54);
 float aa=1.-smoothstep(.018,.055,fwidth(m));
 float wide=lobe(m-.51*cos(k),.38), narrow=lobe(m-.60*cos(k),.11);
 float pathLight=lobe(m-.77*sin(k),.048);
 float hem=lobe(1.-r,.040)+.39*lobe(.884-r,.017);
 vec3 silk=mix(dye*dye,dye,.77);
 vec3 col=silk*(.65+.45*grad+.095*flow+.097*fibre*aa)*light+vec3(.054,.019,.122);
 vec3 pearl=mix(vec3(1.,.84,.96),vec3(.69,.96,1.),.5+.5*sin(t+2.*clock));
 col+=pearl*(.023+.081*grad+.076*rim+.19*glint)*(.32+.68*front);
 col+=mix(vec3(1.),dye,.31)*(.24*wide+.35*narrow+.16*pathLight)*(.39+.29*flow+.42*front);
 col+=vec3(1.,.88,1.)*(.51+.26*gleam)*hem;
 col+=vec3(.83,.98,1.)*peak*(.25+.42*grad)+dye*.08*flow;
 // A few warp bundles catch the light lengthwise, with a soft change in nap.
 float threads=(.44*lobe(m-.37*sin(k),.043)+.34*lobe(m+.77*cos(k),.055)+.24*lobe(m-.48*cos(3.*k),.064));
 col+=pearl*(.50+.39*flow)*threads*(.3+.7*front);
 col+=vec3(.96,.75,1.)*.09*rim;
 col+=vec3(.98,.89,1.)*.27*lobe(r-.80,.025)*(.19+.81*gleam);
 col*=.87+.17*grad;
 col*=(.86+.14*front)*(1.-.41*(1.-smoothstep(23.,97.,length(pos.xy)))*(1.-smoothstep(-29.,36.,pos.z)));
 color=vec4(col,1.);
}`;
// The moving flecks ride the same double cover as the weave. Each returns
// to the opposite selvage at the seam, so a lap never pops across the band.
const count=112000;
const dustV=shared+`
layout(location=0) in vec4 sampleA;
layout(location=1) in vec4 sampleB;
uniform highp int pass;
out vec3 tint;
out float alpha;
void main(){
 vec4 a=sampleA,b=sampleB;
 float speed=.78+.022*floor(a.w*9.)+.012*b.w;
 float h=a.x+speed*phase+.00075*sin(phase*5.+6.28*b.x);
 bool loose=b.z>.957;
 float drift=step(.79,b.z);
 float age=fract(phase*(.92+.45*b.w)+b.y);
 float life=sin(age*pi);
 float side=a.y>.5?1.:-1., v=a.y*2.-1.;
 float lift=(a.z-.5)*2.;
 if(drift>.5){
  v=side*(.925+.205*a.z*a.z);
  lift=(b.x-.5)*6.;
 }
 if(loose){
  v=side*(.98+(.24+1.27*b.w*b.w)*age);
  lift=(a.z-.5)*(14.+115.*age);
 }
 vec3 p=fabric(h,v,lift);
 if(loose)p.y-=age*age*31.*b.w;
 gl_Position=project(p);gl_Position.z-=1.6;
 float front=smoothstep(-168.,152.,p.z);
 float twinkle=.5+.5*sin((10.+6.*b.w)*phase+50.*a.y);
 float flash=pow(twinkle,7.)*smoothstep(.84,1.,b.x);
 float shine=smoothstep(.90,1.,b.x)*(.55+.45*life);
 tint=mix(pigment(h,v*cos(pi*h-.65))*1.23,vec3(1.,.96,1.),.30+.28*shine+.37*flash);
 float rad=.65+.46*b.x+.78*flash;
 alpha=(.70+.30*front)*(.030+.065*shine+.058*twinkle+.23*flash+.13*drift);
 if(loose){
  rad=1.21+.76*b.x+1.25*flash;
  alpha=life*(.39+.56*b.x+.30*shine);
 }
 if(pass==0){
  rad*=5.8+2.7*shine;
  alpha*=loose?.26:(.024+.09*drift+.25*flash);
 }
 gl_PointSize=2.*rad*1060./(1060.-p.z);
}`;
const dustF=`#version 300 es
precision highp float;
uniform highp int pass;
in vec3 tint;
in float alpha;
out vec4 color;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float r=dot(p,p);
 if(r>1.)discard;
 float x=alpha*(pass==0?exp(-5.7*r):1.-smoothstep(.12,1.,r));
 color=vec4(x*tint,x);
}`;
function gpu(){
 const c=document.createElement('canvas');c.width=W*2;c.height=H*2;
 const gl=c.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,depth:true});
 if(!gl)throw Error('WebGL2 required for Mobius silk');
 function part(vert,frag,array,width){
  const p=gl.createProgram(),vao=gl.createVertexArray();
  for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
   const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh);
  }
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);gl.bindVertexArray(vao);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,array,gl.STATIC_DRAW);
  for(let i=0;i<width;i+=4){gl.enableVertexAttribArray(i/4);gl.vertexAttribPointer(i/4,Math.min(width,4),gl.FLOAT,false,width*4,4*i)}
  const loc=s=>gl.getUniformLocation(p,s);
  gl.uniform1i(loc('path'),0);
  const ar=loc('rot'),ap=loc('phase'),ac=loc('clock'),aa=loc('pass');
  return (M,phase,a,pass)=>{
   gl.useProgram(p);gl.bindVertexArray(vao);
   gl.uniformMatrix3fv(ar,false,M);gl.uniform1f(ap,phase);gl.uniform1f(ac,a);
   if(aa!==null)gl.uniform1i(aa,pass);
  };
 }
 const cols=640,lanes=54,coord=[],ix=[];
 for(let i=0;i<=cols;i++)for(let j=0;j<=lanes;j++){
  coord.push(i/cols,2*j/lanes-1);
  const u=i*(lanes+1)+j,v=u+lanes+1;
  if(i<cols&&j<lanes)ix.push(u,v,v+1,u,v+1,u+1);
 }
 const cloth=part(silkV,silkF,new Float32Array(coord),2);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 const data=new Float32Array(count*8);
 for(let i=0;i<data.length;i++)data[i]=R(71.087*i+233.896);
 const dust=part(dustV,dustF,data,8);
 const tex=gl.createTexture(),a=gl.TEXTURE_2D;
 gl.bindTexture(a,tex);
 gl.texImage2D(a,0,gl.RGBA32F,N,3,0,gl.RGBA,gl.FLOAT,frames());
 gl.texParameteri(a,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(a,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.clearColor(0,0,0,0);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 return (M,phase,time)=>{
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.BLEND);cloth(M,phase,time);
  gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);
  gl.enable(gl.BLEND);gl.depthMask(false);
  gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  for(let pass=0;pass<=1;pass++){
   dust(M,phase,time,pass);gl.drawArrays(gl.POINTS,0,count);
  }
  gl.depthMask(true);
  return c;
 }
}
function orientation(ax,ay,az){
 const rot=([x,y,z])=>{
  [y,z]=[y*cos(ax)-z*sin(ax),y*sin(ax)+z*cos(ax)];
  [x,z]=[x*cos(ay)+z*sin(ay),z*cos(ay)-x*sin(ay)];
  return [x*cos(az)-y*sin(az),y*cos(az)+x*sin(az),z];
 };
 return [...rot([1,0,0]),...rot([0,1,0]),...rot([0,0,1])];
}
function project([x,y,z],M){
 const [a,b,c]=[0,1,2].map(k=>M[k]*x+M[k+3]*y+M[k+6]*z);
 return [a*D/(D-c),b*D/(D-c),c]
}
// Diffuse the light printed on the source into an out-of-focus pool at the hand.
// The original plate stays untouched. This pass moves with the same camera.
function haze(art){
 let c=document.createElement('canvas');c.width=942;c.height=475;
 const g=c.getContext('2d');
 g.filter='blur(17px)';g.drawImage(art,-682,-795);g.filter='none';
 let q=g.createLinearGradient(176,78,786,331);
 q.addColorStop(0,'#463485');q.addColorStop(.44,'#2d2463');q.addColorStop(1,'#5f3176');
 g.fillStyle=q;g.globalAlpha=.26;g.fillRect(0,0,c.width,c.height);
 g.globalAlpha=1;g.globalCompositeOperation='destination-in';let mask=document.createElement('canvas');mask.width=c.width;mask.height=c.height;
 const h=mask.getContext('2d');
 h.filter='blur(12px)';h.lineJoin='round';h.lineCap='round';h.lineWidth=81;
 h.translate(-682,-795);h.stroke(new Path2D('M1165 1040 C1085 1073 993 1144 923 1108 C878 1083 912 1004 958 986 C1030 944 1098 1015 1165 1040 Q1430 1125 1400 1067 Q1330 1036 1165 1040 Z'));
 h.filter='none';h.lineWidth=47;
 h.stroke(new Path2D('M1165 1040 C1085 1073 993 1144 923 1108 C878 1083 912 1004 958 986 C1030 944 1098 1015 1165 1040 Q1430 1125 1400 1067 Q1330 1036 1165 1040 Z'));
 g.drawImage(mask,0,0);
 return c;
}
let draw,bg;
export function palmLight(g,u,f,art){
 if(!draw){draw=gpu();bg=haze(art)}
 const a=TAU*u/(10*P);
 const M=orientation(.24*sin(a*1.27+.60),.40*sin(a-.53),.086*sin(a*1.60+.7)+.015);
 const phase=.08+u/(4*P)-.007*sin(u*TAU/P),cx=1153+9*sin(a),cy=1018+11*cos(a*1.67)-7*sin(a);
 const particles=draw(M,phase,a);
 T(g);g.drawImage(bg,682,795);
 T(g,cx,cy);
 const track=q=>project(curvePoint(q),M);
 // A violet caustic on the fingers below and a softly shaded underside.
 g.globalCompositeOperation='multiply';
 T(g,8,101,1,.01);g.scale(1,.16);spot(g,0,0,297,'#32185f',.21);g.restore();
 g.globalCompositeOperation='screen';
 for(let i=0;i<31;i++){
   const q=i/31,[x,y,z]=track(q);
   spot(g,x,y,74+z*.08,sin(TAU*(q-phase))>0?'#ff46cf':'#38b4ff',.125);
 }
 spot(g,10,4,268,'#7859ff',.26);
 T(g,1154-cx,1043-cy,1,.060);
 for(let i=0;i<46;i++){
  const k=wrap(R(i*177)+u*.142),y=(R(i+89)-.5)*70+9*sin(6*k+u+i);
  const x=(k-.5)*594,sz=(1+2.3*R(i*129))*sin(PI*k);
  const alpha=(.53+.40*cos(i+3.0*u))*sin(k*PI);
  if(i%8===0)star(g,x,y,sz*2.4,'#fff7de',alpha,.1);
  else ring(g,x,y,sz*.76,i%2?'#a8f8ff':'#ffdbff',0,alpha);
 }
 const light=.17+.05*sin(2*a);
 T(g,0,0,1,0,1);g.scale(1,.185);
 spot(g,0,0,355,'#71cdff',light);spot(g,0,31,285,'#ffd3f9',light);
 g.restore();g.restore();
 for(let i=1;i<22;i++){
   const p=wrap(u*.23+R(3*i+12)),dx=539*(R(77*i)-.5),dy=-145*p+55+73*(R(12*i)-.25);
   const scale=sin(PI*p);ring(g,dx+12*sin(a+3*i),dy,1.1+1.7*R(16*i),i%2?'#edfaff':'#ffdaff',0,scale*.68);
 }
 spot(g,298,72,144,'#83bbff',.20+.13*sin(a*2.5)); spot(g,255,108,96,'#ffaaee',.32);
 g.globalCompositeOperation='source-over';
 g.drawImage(particles,-W/2,-H/2,W,H);
 g.globalCompositeOperation='screen';
 for(let j=0;j<2;j++){
   const h=phase+j*.5,[x,y,z]=track(h),c=j?'#8af1ff':'#ff93dc';
   const k=(1+.0014*z)*(j?.79:1)*(.98+.08*f.beatPulse);
   const vis=1-(1-s((Math.hypot(x,y)-21)/60))*(1-s((z+9)/30));
   T(g,0,0,1,0,vis);
   spot(g,x,y,89*k,c,.54);spot(g,x,y,30*k,'#fff1ff',.92);
   star(g,x,y,20*k,'#fffef3',1,.08+.17*sin(a));star(g,x,y,9*k,'#ebffff',1,-.37);
   for(let i=0;i<19;i++){
    const age=wrap(R(i*12+j*29)+u*.98),v=h-.22*age;
    let [px,py,depth]=track(v);px+=age*64*(R(4*i+1)-.5);
    py+=age*(R(7*i)-.63)*111;
    const opacity=sin(PI*age)*(.7+depth*.0011);
    spot(g,px,py,10+5*R(i+59),c,.42*opacity);if(i%4)ring(g,px,py,1+R(i*11+1)*1.55,c,0,opacity);
    else star(g,px,py,3+3*R(9*i+6),'#fffefa',opacity,.3+age);
   }
   g.restore()
 }
 g.restore();g.restore();
}
