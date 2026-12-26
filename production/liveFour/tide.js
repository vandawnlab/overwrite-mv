// The travelling arm and the discrete points share the same polar law.
// The field is rendered in premultiplied colour so the exit opens a real hole.
const vertex=`#version 300 es
precision highp float;
out vec2 coord;
void main(){
 vec2 o=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(o*2.-1.,0.,1.);
 coord=vec2(o.x,1.-o.y)*vec2(1920,1080)-vec2(960,476);
}`;
const shared=`
precision highp float;
uniform float u,ratio;
#define S(a,b,v) smoothstep(a,b,v)
float rotateTime(float t){return t*(.56+t*(.21+t*.12));}
float bend(float r){
 return 1.52*log(1.+r*.0085)+.0011*r;
}
float aperture(float t){
 return 1500.*pow(clamp((t-3.914)/.66,0.,1.),.78);
}
float wave(float t,float r){return S(.09,.35,t)* (1.-S(t*635.-132.,t*635.+15.,r));}
float engulf(float t,float r){return S(2.37,3.46,t-r*.00032);}
float raw(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float fb(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(raw(i),raw(i+vec2(1,0)),f.x),mix(raw(i+vec2(0,1)),raw(i+1.),f.x),f.y);
}
`;
const frag='#version 300 es\n'+shared+`
in vec2 coord;
out vec4 color;
void main(){
 float r=length(coord), a=atan(coord.y,coord.x+.0001);
 float p=rotateTime(min(u,3.52))+max(u-3.52,0.)*4.82;
 float b=a-p+bend(r);
 float fill=engulf(u,r);
 float spread=S(.15,3.3,u);
 float edge=aperture(u);
 float k=wave(u,r);
 vec2 uv=vec2(r*.006-u*2.4,3.1*sin(b*3.))+.38*cos(3.*b+vec2(3.9,1.5)+r*.012);
 float clouds=.52*fb(uv)+.32*fb(uv*3.4)+.16*fb(uv*10.1);
 float v=b+.20*(clouds-.5)*spread+.024*sin(r*.013-3.*u);
 float thread=sin(3.*v);
 float density=exp(-abs(thread)*mix(46.,3.95,spread*spread));
 float silk=pow(.5+.5*cos(6.*v+sin(12.*b)*.53),9.0);
 float filaments=pow(.5+.5*cos(102.*b+5.*clouds),8.);
 float m=k*(.32+.42*clouds)*(density*(.52+filaments*.64)+spread*silk*.16);
 float f=fill;
 float d=S(1.22,3.7,u);
 vec3 blue=vec3(.26,.54,1.);
 vec3 pink=vec3(.98,.275,.66);
 vec3 side=mix(blue,pink,.50+.49*cos(b*3.));
 vec3 gold=vec3(1.,.685,.37);
 vec3 wisps=mix(side,gold,.63*d*pow(.5+.5*sin(6.*v-.81),5.));
 vec3 ink=mix(vec3(.041,.032,.125),vec3(.17,.071,.30),clouds);
 vec3 bg=ink+wisps*(.046+.35*clouds*clouds)+vec3(.125,.064,.19)*silk;
 float alpha=f+(1.-f)*m*.50;
 vec3 c=bg*f+m*wisps*(1.-.45*f);
 float radius=max(r,1.);
 float center=exp(-radius/(13.+57.*spread));
 float blade=exp(-abs(coord.x)*.31-abs(coord.y)*.011)+exp(-abs(coord.y)*.38-abs(coord.x)*.008);
 c+=k*(center*(1.+.49*spread)+.20*blade)*vec3(1.,.77,.99);
 float clear=1.;
 if(u>3.914){
    float z=r-edge+(clouds-.5)*179.+30.*sin(b*4.);
    clear=S(-82.,96.,z);
    c+=exp(-abs(z)*.0099)*vec3(.55,.224,.49);
 }
 color=vec4(c,alpha)*clear;
}`;
const pointVS='#version 300 es\n'+shared+`
out vec4 tint;
out float flare;
out vec2 direction;
out float elong;
float randomID(float salt){return raw(vec2(float(gl_VertexID%4096)+salt,float(gl_VertexID/4096)+salt*.1));}
void main(){
 float seed=randomID(132.), grain=randomID(521.), layer=randomID(67.);
 float deep=randomID(515.);
 float t=u;
 float filled=S(2.45,3.69,t);
 float speed=(.117+deep*.127)*t+.048*t*t;
 float r=fract(seed+speed)*1190.;
 float f=engulf(t,r);
 float s=S(0.,3.42,t);
 float family=floor(layer*6.);
 float dr=(randomID(42.)+randomID(14.)+randomID(213.)-1.5);
 float width=.012+.13*s*s+.42*f;
 float p=rotateTime(min(t,3.52))+max(t-3.52,0.)*4.82;
 float theta=family*1.04719755+p-bend(r);
 float stream=floor(randomID(19.)*17.);
 float varyingWidth=.63+.37*sin(r*.006-stream+2.*t);
 theta+=(dr*width*(.18+1.64*grain)+(.012+.145*s)*sin(stream*2.1+family+r*.004-t*1.39)*varyingWidth);
 theta+=.017*sin(family+2.5*t+r*.018);
 float front=r-aperture(t);
 if(t>3.914){
   theta+=.12*S(-125.,115.,-front)*sin(family+stream);
   r+=S(-120.,90.,-front)*(90.+160.*randomID(50.));
 }
 vec2 radial=vec2(cos(theta),sin(theta));
 vec2 xy=radial*r;
 float appear=wave(t,r);
 appear*=S(deep*.96,deep*.96+.07,.019+s*s*.49+f*.62);
 appear*=S(0.,30.,r);
 if(t>3.914)appear*=S(-195.,-24.,front+dr*75.);
 float kind=randomID(488.);
 float shine=pow(kind,9.);
 float bright=pow(kind,43.);
 vec3 c=mix(vec3(.34,.65,1.),vec3(1.,.32,.73),.5+.47*cos(family*3.1416));
 if(randomID(507.)<.10+.23*s)c=vec3(1.,.674,.293);
 c=mix(c,vec3(.98,.94,1.),.2+.60*shine);
 float strength=(.38+.62*pow(.5+.5*sin(deep*312.+8.*t),2.))*(.41+.58*shine);
 float glint=pow(randomID(444.),98.);
 float lum=strength*appear*(1.-.53*S(0.,1.,f))*(.8+.2*S(50.,430.,r));
 float size=(1.8+grain*2.3+shine*3.0+glint*13.)*(.46+.62*S(0.,580.,r));
 size*=1.+filled*.35+glint*.7;
 float trail=.14+.42*s+.20*S(3.78,4.20,u);
 direction=normalize(radial*(.52+.6*S(3.77,4.07,u))+vec2(-radial.y,radial.x)*trail);
 elong=(1.+2.45*trail*grain)*(1.-glint)+glint;
 flare=glint;tint=vec4(c*lum,lum*.28);
 gl_PointSize=max(1.,ratio*size*elong);
 if(appear<.005)xy=vec2(-5000.);
 gl_Position=vec4((xy+vec2(0,-64))/vec2(960,-540),0.,1.);
}`;
const pointFS=`#version 300 es
precision highp float;
in vec4 tint;
in float flare;
in vec2 direction;
in float elong;
out vec4 color;
void main(){
 vec2 a=gl_PointCoord*2.-1.;
 vec2 v=vec2(dot(a,direction),dot(a,vec2(direction.y,-direction.x))*elong);
 float q=dot(v,v);
 float k=.69*exp(-q*8.)+.31*exp(-q*2.7);
 float star=exp(-abs(a.x*a.y)*112.)*max(0.,1.-length(a));
 color=(k+star*flare)*tint;
}`;
function build(z){
 const canvas=document.createElement('canvas');canvas.width=1920*z;canvas.height=1080*z;
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL2 unavailable');
 const pass=(vert,frag)=>{
   const p=gl.createProgram();
   for(let [src,kind] of [[vert,gl.VERTEX_SHADER],[frag,gl.FRAGMENT_SHADER]]){
    let sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('tide: '+gl.getShaderInfoLog(sh));
    gl.attachShader(p,sh)
   }
   gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('tide: '+gl.getProgramInfoLog(p));
   const u=gl.getUniformLocation(p,'u'),scale=gl.getUniformLocation(p,'ratio');
   return time=>{gl.useProgram(p);gl.uniform1f(u,time);gl.uniform1f(scale,z)}
 };
 const base=pass(vertex,frag),points=pass(pointVS,pointFS);
 return u=>{
   gl.disable(gl.BLEND);base(u);gl.drawArrays(gl.TRIANGLES,0,3);
   gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   points(u);gl.drawArrays(gl.POINTS,0,142000);
   return canvas;
 }
}
let field;
export function tide(g,t){
 const u=t-70.056;if(u<.1||u>4.59)return;
 if(!field)field=build(g.canvas.width>=3000?2:1);
 g.drawImage(field(u),0,0,1920,1080)
}
