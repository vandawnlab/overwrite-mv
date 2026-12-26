import {T,TAU,PI,sat,s,cos,sin,R,exp,fx,L,rect,ring,spot,star,line,cream,blue,pink,cursor,click,floorShade} from '../src/scenes/draw.js';
import {orbit,petal} from '../src/scenes/signals.js';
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
export function burstTail(env,ctx,t){
 if(t<66.35||t>=66.78)return;
 release(env,ctx.g,t-start);
 floorShade(ctx.g,.38*(1-s((t-66.44)/.29)))
}
export function heart(env,ctx,t,f){
 const u=t-start,g=ctx.g,fade=s((u-.293)/.906),press=bell(u-pop,.086);
 const q=1+.09*s(u/2.16)+.08*press;
 fx(ctx,f);ctx.fx.glow=.287+.054*press;
 ctx.fx.zoomBlur=.0058*bell(u-1.16,.099)+.022*press;
 ctx.fx.zoomAt=[960,449];ctx.fx.rays=.042+.086*press;ctx.fx.raysAt=[960,449];
 T(g,960,496,q);g.translate(-960,-496);window.land(g,t,.95-.78*s(u/1.26),.85-u*.67);g.restore();
 rect(g,0,0,1920,1080,'#2b0c35',.26+.37*fade);
 spot(g,960,453,695,'#a8339a',.25*fade);
 orbit(g,1.45*t,960,448,352+75*(1-fade)+128*s((u-1.5)/.67),cream,.72-.50*fade);
 petal(g,t,68,0,1-.63*fade);
 release(env,g,u);
 const arrive=s((u+.01)/.325);
 const x=L(1642,908,arrive),y=L(309,506,arrive)+174*sin(PI*arrive);
 T(g,0,0,1,0,1-s((u-.36)/.33));
 spot(g,x,y,130,pink,.50);click(g,908,506,u-.315,1.13,pink);
 cursor(g,x,y,'YOU',blue,.974);
 g.restore();
 floorShade(g,.9)
}
