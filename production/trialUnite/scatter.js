// The original ink supplies every particle origin and the local nib direction.
// Absolute time and a fixed sampling pattern keep scrubbing and split renders aligned.
const W=1920,H=1080;
function nibs(ink){
 const a=ink.getContext('2d').getImageData(0,0,W,H).data;
 let seed=0xdcaabb71;
 function rand(){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return (seed>>>0)/4294967296;
 }
 let weight=0;
 for(let k=3;k<a.length;k+=4)if(a[k]>23)weight+=a[k]/255;
 const rate=Math.min(.57,65000/Math.max(1,weight)),data=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const k=(y*W+x)*4+3,alpha=a[k]/255;
  if(alpha<.094||rand()>rate*alpha)continue;
  // Local covariance follows the pen strokes, including on either side of a curve.
  let cross=0,diff=0;
  for(let v=Math.max(-3,-y);v<=Math.min(3,H-1-y);v++){
   for(let u=Math.max(-3,-x);u<=Math.min(3,W-1-x);u++){
    const r=u*u+v*v;
    if(r>10)continue;
    const w=a[k+4*(W*v+u)]*(13-r);
    cross+=2*u*v*w;diff+=(u*u-v*v)*w;
   }
  }
  const angle=.5*Math.atan2(cross,diff);
  data.push(x+.5,y+.5,angle,alpha,rand(),rand(),rand(),rand());
 }
 return new Float32Array(data);
}
const vs=`#version 300 es
precision highp float;
layout(location=0) in vec4 pen;
layout(location=1) in vec4 r;
uniform float q;
out vec2 uv;
flat out vec4 light;
flat out float flare;
const vec2 halfSize=vec2(960.,540.);
const vec2 corners[4]=vec2[4](vec2(-1.,-1.),vec2(1.,-1.),vec2(-1.,1.),vec2(1.,1.));
vec2 dir(float a){return vec2(cos(a),sin(a));}
void main(){
 vec2 p=pen.xy;
 vec2 d=p-vec2(960.,740.);
 float radius=length(d);
 float birth=.035+.34*radius/1250.+.06*r.x;
 float u=(q-birth)/(1.-birth);
 if(u<=0.||u>=1.){
  gl_Position=vec4(-3.,-3.,0.,1.);return;
 }
 // A soft radial impulse, curling in coherent sheets, then separating in depth.
 float phase=p.x*.015+p.y*.011+2.7*sin(p.y*.016-p.x*.009);
 float eddy=sin(phase+u*3.5);
 float turn=.23+.41*eddy+.83*(r.y-.5);
 vec2 heading=dir(atan(d.y,d.x)+turn);
 vec2 side=vec2(-heading.y,heading.x);
 float flight=.36*u+1.43*u*u;
 float impulse=(250.+480.*r.z)*(.94+.23*cos(phase));
 float z=flight*(820.*r.w-320.)+65.*sin(5.*u+phase)*u;
 float lens=1350./max(380.,1350.-z);
 vec2 xyz=p-halfSize+flight*impulse*heading;
 xyz+=side*(.26*impulse*u*sin(5.*u+phase+r.z)+17.*sin(16.*u+r.x*12.)*u);
 xyz.y-=u*(70.+124.*r.x);
 vec2 pos=xyz*lens;
 // Rotate fragments away from their initial tangent; foreshorten tumbling slivers.
 float spin=pen.z+(r.w-.5)*10.*u+.55*eddy*u;
 vec2 along=dir(spin);
 float flip=dot(along,heading)<0.?-1.:1.;
 along=normalize(mix(along,heading*flip,.90*smoothstep(.16,.85,u)));
 vec2 across=vec2(-along.y,along.x);
 float fleck=fract(137.1*r.x+15.8*r.w);
 float flash=pow(max(0.,cos(phase+26.*u+8.*r.x)),10.);
 float spark=step(.96,fleck)*flash;
 float longInk=(.82+2.5*r.y*r.y+4.9*pow(r.z,10.))*(.58+.42*abs(cos(13.*r.y*u)));
 float size=clamp(lens,.64,2.35);
 float width=(.53+.48*r.y+.44*flash)*size;
 float len=size*(longInk+.034*flight*impulse*mix(.07,.92,r.z));
 uv=corners[gl_VertexID]*3.;
 vec2 corner=(along*(len+spark*4.)*uv.x+across*(width+spark*6.)*uv.y);
 gl_Position=vec4((pos+corner)/halfSize*vec2(1.,-1.),0.,1.);
 vec3 c=mix(vec3(.46,.80,1.),vec3(1.,.52,.92),.5+.5*sin(phase*.5+r.x*1.5));
 c=mix(c,vec3(.96,.91,1.),.18+.44*flash);
 float opacity=smoothstep(0.,.048,u)*(1.-smoothstep(.34+.38*r.y,.95,u));
 light=vec4(c,opacity*(.56+.44*pen.w)*(.82+.18*flash));
 flare=spark;
}`;
const fs=`#version 300 es
precision highp float;
in vec2 uv;
flat in vec4 light;
flat in float flare;
out vec4 color;
void main(){
 vec2 f=abs(uv);
 float b=f.y*f.y+pow(max(f.x-.48,0.)*1.65,2.);
 float core=exp(-1.65*b);
 float halo=.135*exp(-.54*dot(f,f));
 if(flare>0.){
  float ray=exp(-4.*sqrt(f.x*f.y)-.71*dot(f,f));
  core=mix(core,2.6*ray,flare);
 }
 float a=min(1.,(core+halo)*light.a);
 color=vec4(light.rgb*a,a);
}`;
function build(ink){
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const gl=c.getContext('webgl2',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true,preserveDrawingBuffer:true});
 if(!gl)throw Error('UNITE ink fragments require WebGL2');
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const sample=nibs(ink),count=sample.length/8,clock=gl.getUniformLocation(program,'q');
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,sample,gl.STATIC_DRAW);
 for(let i=0;i<2;i++){
  gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,i*16);
  gl.vertexAttribDivisor(i,1);
 }
 gl.clearColor(0,0,0,0);gl.enable(gl.BLEND);
 gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_COLOR,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 return q=>{
  gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(clock,q);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count);
  return c;
 };
}
const cache=new WeakMap();
export function scatter(g,ink,q){
 if(!(q>0&&q<1))return;
 if(!cache.has(ink))cache.set(ink,build(ink));
 g.save();g.globalCompositeOperation='screen';g.drawImage(cache.get(ink)(q),0,0);g.restore();
}
