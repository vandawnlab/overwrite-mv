// Generated with node tools/build-lab.cjs from the MIT sources in production/.
// Nyankomint / adaptation by Dawn. See LICENSE. No art or audio is embedded.
(() => { "use strict";
// Coordinate space at full HD. Shot time is the source-song clock.
const P=60/130, TAU=Math.PI*2, O=8653/60, END=212.3166666667, S=147.912,D=158.989,H=161.758;
const cream='#fff0e4',pink='#ff93bd',hot='#ff304d',blue='#94faff',dark='#100a17',rust='#ae3141', paper='#ffe5da';
const mono='"JetBrains Mono", "Microsoft YaHei"',serif='"Source Serif 4","Noto Serif SC","SimSun"',sans='"Inter","Microsoft YaHei"';
const {cos,sin,abs,PI,min,max,pow,exp,floor,sqrt}=Math;
function R(i){let x=Math.sin(i*43.271+3.57)*9234.213;return x-floor(x)}
function sat(x){return max(0,min(1,x))}
function s(x){x=sat(x);return x*x*(3-2*x)}
function L(a,b,k){return a+(b-a)*k}
function E(x){return 1-(1-sat(x))**3}
function T(g,x=0,y=0,z=1,r=0,a=1){g.save();g.translate(x,y);if(r)g.rotate(r);if(z!==1)g.scale(z,z);g.globalAlpha*=sat(a)}
function rect(g,x,y,w,h,c,a=1){let u=g.globalAlpha;g.globalAlpha*=sat(a);g.fillStyle=c;g.fillRect(x,y,w,h);g.globalAlpha=u}
function line(g,x,y,X,Y,c,w=1,a=1){let u=g.globalAlpha;g.globalAlpha*=sat(a);g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.globalAlpha=u}
function ring(g,x,y,r,c,w=1,a=1,b=0,e=TAU,ry=r){if(r<=0||ry<=0)return;let u=g.globalAlpha;g.globalAlpha*=sat(a);g.beginPath();g.ellipse(x,y,r,ry,0,b,e);if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}g.globalAlpha=u}
function spot(g,x,y,r,c,a=1){if(!a||r<1)return;let d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,c.slice(0,7)+'00');rect(g,x-r,y-r,r*2,r*2,d,a)}
function path(g,str,col,edge,w=1){let p=new Path2D(str);if(col){g.fillStyle=col;g.fill(p)}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}}
function txt(g,word,x,y,n,c=cream,font=mono,b=700,align='left',a=1,track=0,stroke=0){
 if(a<=0)return;let u=g.globalAlpha;g.globalAlpha*=sat(a);g.font=b+' '+n+'px '+font;g.letterSpacing=track+'px';g.textAlign=align;g.textBaseline='middle';
 if(stroke){g.lineWidth=stroke;g.strokeStyle=c;g.strokeText(word,x,y)}else{g.fillStyle=c;g.fillText(word,x,y)}g.globalAlpha=u;g.letterSpacing='0px';
}
function crop(g,x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
function star(g,x,y,r,c,a=1,spin=0){T(g,x,y,r/20,spin,a);path(g,'M0 -23 Q2 -3 20 0 Q2 3 0 23 Q-2 3 -20 0 Q-2 -3 0 -23',c);g.restore()}
function click(g,x,y,delay,k=1,col=blue){
 if(delay<0||delay>.67)return;let f=delay/.67;ring(g,x,y,(8+108*E(f))*k,col,3*(1-f)+.6,(1-f)**2);spot(g,x,y,(142-55*f)*k,col,(1-f)*.44);star(g,x,y,61*(1-f)**2*k,cream,1-f);
 for(let i=0;i<14;i++){let a=i*TAU/14,t=k*(53+105*R(i))*E(f);star(g,x+t*cos(a),y+t*sin(a),8*k*(1-f),col,1-f,a)}
}
function cursor(g,x,y,label='YOU',c=blue,z=1,r=0,a=1){
 T(g,x,y,z,r,a);g.shadowColor='#05000e';g.shadowBlur=7;
 path(g,'M0 0 L14 63 L29 44 L50 40 Z',c,'#091222',3.3);g.shadowBlur=0;
 if(label){let w=label.length*14.7+26;rect(g,36,52,w,37,c);txt(g,label,49,71,23,dark,mono,800)}
 g.restore()
}
function fx(ctx,f,k=0,h=0){
 let q=ctx.fx;q.glow=.38+f.lowEnv*.08;q.vignette=.85;q.rgbSplit=k*1.25+h*4.4;q.shake=[h*5.4*sin(f.t*114),h*4*cos(f.t*76)];q.scan=.43+.64*k;q.glitch=h*.28;q.zoom=1+.003*f.lowEnv+h*.016;
}
function dust(g,t,N=78,c=pink,k=1){
 for(let i=1;i<=N;i++){
 let z=R(i*42),x=(R(i*21)*2100+t*(8+39*z))%2110-105,y=(R(i*33)*1200-t*(3+z*18)+4800)%1200-60;
 let a=(.5+.34*sin(t*2+R(i*57)*30))*k;
 if(i%6===1)star(g,x,y,4+z*7,c,a,t*.1);else ring(g,x,y,z*2+.6,c,0,a)
 }}
function floorShade(g,opacity=.9){
 let d=g.createLinearGradient(0,840,0,1090);d.addColorStop(0,'#08050c00');d.addColorStop(1,'#08050c');rect(g,0,840,1920,260,d,opacity)
}

function silkDemo(){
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

let draw;
    return (g,u)=>{
      draw??=gpu();
      const a=TAU*u/(10*P), phase=.08+u/(4*P)-.007*sin(u*TAU/P);
      const M=orientation(.24*sin(a*1.27+.60),.40*sin(a-.53),.086*sin(a*1.60+.7)+.015);
      T(g,960,537,2.48);
      for(let i=0;i<38;i++){
        const q=i/38, [x,y]=project(curvePoint(q),M);
        spot(g,x,y,94,sin(TAU*(q-phase))>0?'#ff41b4':'#477bff',.155);
      }
      g.drawImage(draw(M,phase,a),-W/2,-H/2,W,H);
      for(let j=0;j<2;j++){
        const [x,y,z]=project(curvePoint(phase+j*.5),M);
        const strength=1-(1-s((Math.hypot(x,y)-21)/60))*(1-s((z+9)/30));
        spot(g,x,y,54,'#f8ddff',.5*strength);
        star(g,x,y,16,'#fff7ff',strength,.1);
      }
      g.restore();
    };
  }
const lilac='#be9be5',rose='#f782aa',ink='#201228', deep='#100b1b';
const ease=(t,a,d)=>s((t-a)/d),pop=(t,a,d=.5)=>E((t-a)/d),tap=(t,a,d=.4)=>t<a?0:exp(-(t-a)*5/d);

function stroke(g,samples,fn,color,w=2,a=1,from=0,to=1){
 if(to<=from||a<=0||w<=0)return;
 const A=g.globalAlpha;g.globalAlpha*=sat(a);g.lineWidth=w;g.strokeStyle=color;g.beginPath();
 for(let i=0;i<=samples;i++){
  const p=fn(L(from,to,i/samples));
  if(i===0)g.moveTo(p[0],p[1]);else g.lineTo(p[0],p[1]);
 }
 g.stroke();g.globalAlpha=A;
}
function beam(g,x,y,r,t,c=cream){
 spot(g,x,y,4.8*r,c,.38);star(g,x,y,r*1.18,c,.7,t*.52);
 star(g,x,y,r*1.6,cream,1,-t*.31);ring(g,x,y,r*.88,c,1.8,.9);
}
function scale(g,x,y,r,t,n,c,a=1,depth=1){
 T(g,x,y,1,t,a);
 for(let i=0;i<n;i++){
   g.rotate(TAU/n);let big=i%10===0;
   line(g,0,-r,0,-r-(big?22:i%5===0?12:6)*depth,c,big?2.4:1.5,big?.83:.47)
 }g.restore()
}
function signal(g,msg,x,y,t,a=1,c=pink,align='left'){
 txt(g,msg,x,y,26,c,mono,700,align,a,1.1);
 let w=g.measureText(msg).width+27;
 if(a<1)return;
 rect(g,x+(align==='left'?w+5:align==='center'?w/2+5:10),y-13,11,25,c,cos(t*13)>.1?.86:0)
}

function wave(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-37.127),fixed=2.905;
 const grow=pop(u,.04,.48),draw=ease(u,.16,1.24);
 const sit=pop(u,1.45,.732),on=ease(u,2.04,.185);
 const close=ease(u,2.195,.710),jump=tap(u,fixed,.92);
 const fold=ease(u,2.992,.426),keep=1-ease(u,2.972,.31);
 const rot=1-ease(u,2.865,.28);
 const X=1096,Y=517,v=TAU/1016,amplitude=154,ox=231;
 const phase=(X-436)*v-.82-3.43*(1-sat(u/2.60))**1.46;
 const S=x=>Y+amplitude*sin(phase-(x-436)*v);
 const h=425*(1-close),a=S(X),b=S(X+h);
 const slope=h>.0001?(b-a)/h:-amplitude*v*cos(phase-(X-436)*v);
 const x=L(X,960,fold),y=L(a,461,fold),roseLight='#ff7fbe',cyanLight='#7ae9ff';
 fx(ctx,f);ctx.fx.glow=.42+.035*f.lowEnv;
 rect(g,0,0,1920,1080,'#08051b');
 if(window.land){T(g,0,0,1,0,.21+.11*fold);window.land(g,t,.07,-1.3+u*.085);g.restore()}
 rect(g,0,0,1920,1080,'#0b0920',.39);
 spot(g,410,474,840,'#a21e5a',.47);spot(g,1510,484,873,'#244e9d',.47);
 spot(g,981,454,710,'#653578',.19);dust(g,t,119,cream,.75);
 for(let i=0;i<340;i++){
   let w=R(i+91.15),d=.43+.31*cos(i+u*2.3);
   ring(g,(R(i+45.1)*2080+10*w*u)%2080-80,R(i*.37+9.6)*945-30-w*8*u,.55+1.2*w,cream,0,d*w)
 }
 // The dial is a unit circle enlarged by amplitude. Its ordinate equals S(436).
 T(g,0,0,1,0,rot);
 line(g,42,Y,1872,Y,cream,1.1,.41*draw);
 for(let i=0;i<=22;i++){
   const j=436+i*1016/16,k=i%4===0;
   line(g,j,Y-(k?10:4),j,Y+(k?10:4),cream,1.4,.73*draw);
   if(k)line(g,j,Y-198,j,Y+198,lilac,1,.13*draw)
 }
 const c=ox+amplitude*cos(phase),d=S(436);
 T(g,ox,Y,grow,0,grow);
 spot(g,0,0,288,'#fc7eab',.21);
 for(let j=0;j<3;j++)ring(g,0,0,amplitude+9*j,paper,j===0?2.8:1.1,j?.39:.92);
 scale(g,0,0,amplitude+13,-PI/2,96,'#ffdaa7',.86,.62);
 for(let i=0;i<12;i++)star(g,174*cos(i*TAU/12),174*sin(i*TAU/12),i%3?3:8,cream,.84,i*TAU/12);
 ring(g,0,0,amplitude,pink,5,.95,phase-1.22,phase);
 ring(g,0,0,amplitude+28,pink,1.3,.67,phase-1.61,phase);
 line(g,0,0,0,-amplitude,cream,1,.34);line(g,0,0,amplitude*cos(phase),amplitude*sin(phase),cream,2.1,.95);
 star(g,0,0,8,paper,.95);
 g.restore();
 line(g,c,d,436,d,roseLight,1.7,.89*grow);
 line(g,436,Y,436,d,pink,2.2,.65*grow);
 spot(g,c,d,93,roseLight,.86*grow);star(g,c,d,22,cream,grow,phase*.21);
 ring(g,436,d,5.3,cream,0,grow);
 g.restore();
 // Two connected branches. The tangent only starts to bend after the two samples coalesce.
 const arm=max(h+55,476/sqrt(1+slope*slope));
 function ribbon(q,bottom){
   const X0=X+q*(bottom?(q<0?L(176,365,close):arm):(q>0?753:660));
   const Y0=bottom?a+slope*(X0-X):S(X0);
   const th=bottom?PI-q*PI/2:q*PI/2;
   const sn=sin(th),rx=660*.89*sn,ry=-229*.89*sin(2*th)/(1.-.17*sn*sn);
   const pr=1660/(1660-129*cos(th)-34*sin(2*th));
   const X1=960+pr*(rx*cos(.087)+ry*sin(.087));
   const Y1=461+pr*(ry*cos(.087)-rx*sin(.087));
   const bow=(bottom?146:-88)*sin(PI*fold)*q*(1-abs(q));
   return [L(X0,X1,fold),L(Y0,Y1,fold)+bow];
 }
 const paint=g.createLinearGradient(272,0,1648,0);
 paint.addColorStop(0,'#fe4b9b');paint.addColorStop(.52,'#d899ff');paint.addColorStop(1,'#69ceff');
 
 for(let side=0;side<2;side++){
   if(side&&!on)continue;
   const k=side?on:grow,edge=side?on:1;
   const right=side?edge:draw*2-1;
   const hue=side?cyanLight:roseLight,fn=q=>ribbon(q,side);
   T(g,0,0,1,0,k);
   const width=side?3.5:6.5;
   for(const [w,vv] of [[65,.036],[32,.061],[16,.12],[width,.99],[1.8,.93]]){
    stroke(g,220,fn,w<3?cream:hue,w,vv*(1-fold),-edge,right);
    if(fold>.001)stroke(g,220,fn,paint,w*1.7,vv*fold*.76,-edge,right);
   }
   if(!side){
    for(let j=-4;j<=4;j++)if(j)stroke(g,166,q=>{const [l,r]=fn(q);return [l,r+sin((l-436)*.0061+u*2)*j*8.5]},pink,1.3,.21*(1-fold),-1,right);
   }
   const n=side?1280:2650;
   g.globalCompositeOperation='lighter';
   for(let i=0;i<n;i++){
    const q=2*((R(i*3.79)+u*(side?-.203:.286)+10)%1)-1;
    if(q< -edge||q>right)continue;
    let [l,r]=fn(q),w=R(i+.738);
    let spread=(side?10:19)*(1-.32*sin(6.28*q-u*2))+48*fold;
    l+=spread*w*w*cos(i*23.11+u*1.77);r+=spread*w*w*sin(i*18.11+u*1.9);
    const alpha=(.14+.67*R(i*.343))*(side?.52+.48*fold:1);
    ring(g,l,r,.56+2.2*R(i+7.3)**4,fold>.2?paint:i%3?hue:cream,0,alpha);
   }
   g.restore();
   if(!side&&draw<1){const [l,r]=fn(right);spot(g,l,r,105,pink,.57);star(g,l,r,22,cream,.97)}
   if(side)for(let q of [-edge,edge]){
    let [l,r]=fn(q);star(g,l,r,15+14*fold,cream,on*(1-.5*fold));spot(g,l,r,60,cyanLight,.58*on);
   }
 }
 // A compact readout leaves the wave and the lyric region clear.
 T(g,0,0,1,0,keep);
 const m=pop(u,.24,.55);
 signal(g,'wave(t) = sin(t)',112,112,t,m,pink);
 txt(g,'Sine',105,228,133,cream,serif,800,'left',pop(u,.55,.44));
 txt(g,'wave',435,228,133,pink,serif,800,'left',pop(u,.891,.38));
 T(g,X+h,b,1,0,on*(1-ease(u,2.81,.087)));
 spot(g,0,0,107,cyanLight,.62);star(g,0,0,22,cream);ring(g,0,0,19,blue,2,.86);
 g.restore();
 // The narrowing aperture shows the changing sample interval without adding labels.
 if(h>14&&on>0){
   const row=749;
   const al=on*min(1,h/185);
   line(g,X,a+20,X,row+8,blue,1.45,.43*al);
   line(g,X+h,b+12,X+h,row+8,blue,1.45,.43*al);
   line(g,X,row,X+h,row,blue,2,.7*al);
   star(g,X,row,8,blue,al);star(g,X+h,row,8,blue,al);
   txt(g,'Δx',X+h/2,row+35,33,blue,mono,600,'center',al);
 }
 let tx=L(1494,X,sit),ty=L(220,a,sit)-97*sin(sit*PI);
 spot(g,X,a,118,roseLight,.69*sat(sit*3));
 star(g,X,a,28,cream,sit,.1);
 click(g,X,a,u-2.18,.8,pink);
 cursor(g,tx+13,ty+16,'YOU',blue,1.03,.09*(1-sit),pop(u,1.416,.24));
 g.restore();
 const label=pop(u,2.736,.194)*(1-ease(u,3.062,.239));
 T(g,1273,736,1,0,label);
 txt(g,'TANGENT',0,12*(1-label),68,blue,mono,700,'left',1,4);
 line(g,2,61,334,61,blue,1.4,.55);star(g,344,61,9,cream);
 g.restore();
 T(g,x,y,1,0,(1-.86*fold)*sat(1.5*on));
 g.globalCompositeOperation='lighter';
 spot(g,0,0,359,blue,.35*jump);
 if(u>=fixed){
  const k=pop(u,fixed,.54);
  spot(g,0,0,133,cream,.25+.41*jump);star(g,0,0,31+44*jump,cream);
  ring(g,0,0,32+211*k,cream,1.8,.89*(1-k));
  for(let j=0;j<20;j++){
    let r=(46+R(j)*153)*k;
    star(g,r*cos(j*2.4),r*sin(j*2.4),6+7*R(j+.45),j%2?blue:pink,1-k,j);
  }
 }
 g.restore();
 floorShade(g,.95);
}

function heartDemo(){
const start=64.142, pop=66.220-start;
const bell=(d,w)=>exp(-((d/w)**2));
const shape=`#version 300 es
precision highp float;
uniform sampler2D plate;
uniform float u;
const float pi=3.141592654;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float fog(float t){return exp(-t*t);}
float scale(){return .893+.071*smoothstep(0.,1.07,u);}
vec2 anchor(){return vec2(958.,584.+97.*(1.-smoothstep(-.11,.315,u)));}
float birth(vec2 p){
 vec2 delta=(p-vec2(811.,201.))*vec2(.89,.91);
 float rim=smoothstep(33.,777.,length(delta));
 return .294+.426*(1.-rim)+.025*sin(p.x*.039+p.y*.02)+.012*sin(p.y*.078-p.x*.01);
}
`;
const full=`#version 300 es
void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`;
const dissolve=shape+`
out vec4 color;
void main(){
 vec2 p=vec2(gl_FragCoord.x*.5,1080.-gl_FragCoord.y*.5);
 vec2 source=(p-anchor())/scale()+vec2(761.,551.);
 if(min(source.x,source.y)<0.||max(source.x,source.y)>1254.)discard;
 vec4 art=texture(plate,source/1254.);
 float date=birth(source);
 float rand=fract(sin(dot(floor(source/1.42),vec2(11.147,53.17)))*762.785);
 float time=u-date+.073*(rand-.5);
 float leave=1.-smoothstep(-.086,.062,time);
 vec3 rgb=art.rgb+vec3(.84,.4,.26)*fog((time+.026)/.059)*(.28+.72*rand);
 float a=art.a*leave;
 color=vec4(a*min(rgb,vec3(1.)),a);
}`;
const scene=shape+`
layout(location=0)in vec4 src;
layout(location=1)in vec4 key;
layout(location=2)in vec4 aux;
uniform int pass;
out vec3 tint;
out float alpha,halo;
void main(){
 vec2 pix=src.xy;
 float born=birth(pix)+.064*(key.z-.5);
 float dt=u-born;
 float local=u-2.078;
 if(dt<-.084||(pass==1&&aux.w<.77)){
   gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=1.;return;
 }
 float fly=smoothstep(-.012,1.125-born+.122*key.x,dt);
 float arc=sin(pi*fly);
 vec2 p=(pix-vec2(761.,551.))*scale()+anchor()-vec2(960.,449.);
 vec4 paint=texture(plate,pix/1254.);
 // A solid core of samples, an illuminated surface, and fine wisps outside the silhouette.
 float rim=step(.49,aux.y);
 float vein=step(.835,aux.y);
 float a=src.z+(u-1.)*(.32+.23*key.y+.50*vein);
 float sn=sin(a);
 vec2 H=vec2(16.*sn*sn*sn,-13.*cos(a)+5.*cos(2.*a)+2.*cos(3.*a)+cos(4.*a)-2.35);
 float pulse=1.+.095*fog((u-1.19)/.084)-.053*fog((u-1.343)/.083)+.117*fog((u-1.615)/.072);
 float rad=mix(.025+.98*sqrt(key.y),.982+.058*(aux.x+key.y-1.),rim);
 float mist=(.31+.69*aux.x)*step(.923,key.x);
 rad+=mist*.31*(key.y+aux.z-.77);
 rad+=vein*.047*sin(a*4.4-u*6.+floor(aux.x*3.)*1.19);
 float depth=(aux.x+aux.z-1.)*(1.-.69*rim)*305.+53.*sin(3.*a-u*3.2);
 vec2 target=H*vec2(24.6,24.05)*rad*pulse;
 target+=vec2(key.z-.5,key.w-.5)*(11.+74.*mist);
 target.x+=depth*.31*sin((u-1.45)*3.);
 target*=1860./(1860.-depth);
 float sway=(key.z-.5)*2.;
 vec2 lift=vec2(156.*sway+158.*sin(3.*a+src.w),-111.+196.*cos(2.*a+src.w));
 vec2 q=mix(p,target,fly)+arc*lift;
 q=rot(arc*(.53+.28*aux.z))*q;
 float draw=smoothstep(1.698+aux.x*.047,2.009+.031*aux.y,u);
 float sw=sin(draw*pi);
 q=rot(draw*draw*2.92)*q*mix(1.,.035,draw)+sw*lift*.17;
 // The compact nucleus releases each particle along a ray into camera depth.
 float age=max(0.,local-.021*key.w);
 float launch=1.-exp(-2.5*age);
 float aa=src.w;
 float z=key.x*2.-1.;
 vec2 dir=vec2(cos(aa),sin(aa));
 float radius=(1.-z*z*.63)*launch*(324.+2925.*key.z)/(1.-launch*z*.8);
 q+=rot(.18*launch)*dir*radius;
 q.y+=age*age*133.;
 float twinkle=pow(.5+.5*cos(16.*u+aux.z*451.),8.);
 float brilliance=pow(aux.w,22.);
 float fast=smoothstep(0.,.084,age);
 float shrink=smoothstep(1.808,2.029,u);
 vec3 violet=vec3(.535,.418,1.);
 vec3 rose=vec3(1.,.188,.519);
 vec3 blue=vec3(.258,.75,1.);
 float band=.50+.40*sin(a+1.46)+.22*(aux.x-.5);
 vec3 glow=mix(blue,rose,clamp(band,0.,1.));
 glow=mix(glow,violet,.35*(1.-rim));
 glow=mix(glow,vec3(1.,.888,.791),.34*brilliance+.19*twinkle+.19*vein);
 glow+=vec3(.23,.165,.087)*(rim*.48+vein*.38+.74*twinkle);
 tint=mix(paint.rgb+vec3(.18,.09,.16),glow,smoothstep(-.06,.30,dt));
 tint=mix(tint,vec3(.99,.773,.819),.61*shrink*(1.-fast));
 tint=mix(tint,mix(vec3(.48,.593,1.),vec3(1.,.37,.59),aux.y),fast*.4);
 float size=mix(5.6,2.5+2.*twinkle+4.8*brilliance+.64*rim,fly);
 size*=1.-.52*shrink+.88*fast+.45*z*fast;
 float power=mix(.98,.29+.26*rim+.26*twinkle+.23*brilliance,fly);
 power*=1.-.72*shrink+.88*fast;
 power*=1.-smoothstep(.146,.518,age);
 if(pass==1){size*=4.45;power*=.136+.194*brilliance+.061*vein;}
 alpha=paint.a*power*smoothstep(-.082,.02,dt);
 halo=float(pass);
 gl_Position=vec4(q.x/960.,(91.-q.y)/540.,0.,1.);
 gl_PointSize=max(.75,size);
}`;
const dust=`#version 300 es
precision highp float;
in float alpha,halo;
in vec3 tint;
out vec4 color;
void main(){
 vec2 p=2.*gl_PointCoord-1.;float r=dot(p,p);
 if(r>1.)discard;
 float a=alpha*mix(1.-smoothstep(.07,1.,r),exp(-6.*r),halo);
 color=vec4(min(tint,vec3(1.))*a,a);
}`;

function assemble(art){
 const c=document.createElement('canvas');c.width=3840;c.height=2160;
 const gl=c.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:true,depth:false});
 function build(v,f){
   const p=gl.createProgram();
   for(const [kind,code] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     const a=gl.createShader(kind);gl.shaderSource(a,code);gl.compileShader(a);
     if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a));
     gl.attachShader(p,a)
   }
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   gl.useProgram(p);
   const clock=gl.getUniformLocation(p,'u'),pass=gl.getUniformLocation(p,'pass');
   gl.uniform1i(gl.getUniformLocation(p,'plate'),0);
   return (u,mode)=>{gl.useProgram(p);gl.uniform1f(clock,u);if(pass)gl.uniform1i(pass,mode)}
 }
 const person=build(full,dissolve),sparks=build(scene,dust);
 const tex=gl.createTexture(),kind=gl.TEXTURE_2D;
 gl.bindTexture(kind,tex);gl.texParameteri(kind,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(kind,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(kind,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
 const raster=document.createElement('canvas');raster.width=art.width;raster.height=art.height;
 const ctx=raster.getContext('2d');ctx.drawImage(art,0,0);
 const pixels=ctx.getImageData(0,0,1254,1254).data;
 let seed=102911;const rnd=()=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
 const pts=new Float32Array(12*626*626);
 let n=0;
 for(let j=1;j<1253;j+=2)for(let i=1;i<1253;i+=2){
   if(pixels[(j*1254+i)*4+3]<16)continue;
   const offset=n*12;
   pts[offset]=i+1.82*(rnd()-.5);pts[offset+1]=j+1.82*(rnd()-.5);
   pts[offset+2]=TAU*rnd();pts[offset+3]=TAU*rnd();
   for(let k=4;k<12;k++)pts[offset+k]=rnd();
   n++
 }
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,pts.subarray(0,12*n),gl.STATIC_DRAW);
 for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,16*i)}
 gl.clearColor(0,0,0,0);
 return u=>{
   gl.clear(gl.COLOR_BUFFER_BIT);
   if(u<.88){gl.disable(gl.BLEND);person(u,0);gl.drawArrays(gl.TRIANGLES,0,3)}
   if(u>.13){
     gl.enable(gl.BLEND);
     for(let p=0;p<2;p++){
       gl.blendFuncSeparate(gl.ONE,p?gl.ONE_MINUS_SRC_COLOR:gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
       sparks(u,p);gl.drawArrays(gl.POINTS,0,n)
     }
   }
   return c
 }
}
let cloud;
function release(env,g,u){
 if(!cloud)cloud=assemble(env.art.back);
 g.drawImage(cloud(u),0,0,1920,1080);
 const age=u-pop,flare=bell(age-.025,.061);
 if(age<-.27)return;
 T(g,960,449);
 g.globalCompositeOperation='screen';
 const starPower=s((age+.26)/.198)*(1-s((age+.008)/.157));
 spot(g,0,0,310+910*flare,'#ff6fbd',.58*starPower);
 spot(g,0,0,95+230*flare,'#fff1ca',.94*starPower);
 star(g,0,0,48+105*flare,'#fff6da',starPower,.27*age);
 T(g,0,0,1,-.122,starPower);
 g.scale(3.64,.17);star(g,0,0,104+165*flare,'#fff0db',1);g.restore();
 if(age>=0){
   const f=1-s((age-.024)/.412);
   const K=1-exp(-age*5);
   ring(g,0,0,K*1340,'#ffd8f0',3.6,f*.71);
   ring(g,0,0,K*1460,'#ffe3c5',1.6,f*.39);
   for(let i=0;i<278;i++){
     const a=i*2.39996323,extent=390+1804*R(i*9.1),r=extent*K;
     const tail=r*(.52+.47*R(3.11*i)+.12*K);
     const c=i%3?'#ffd0e8':'#adcbff';
     line(g,cos(a)*tail,sin(a)*tail,r*cos(a),r*sin(a),c,.81+3*R(91*i),f*.43);
     if(i%4===0)star(g,r*cos(a),r*sin(a),4+17*R(331*i),cream,f*.95,a*.39)
   }
 }
 g.restore()
}

return (g,u,art)=>release({art:{back:art}},g,u)}
const scenes=[silkDemo(),(g,t)=>wave({}, {g,fx:{}}, 37.127+t, {t,lowEnv:.35}),heartDemo()];
window.drawStudy=(index,g,t,art)=>scenes[index](g,t,art);
})();
