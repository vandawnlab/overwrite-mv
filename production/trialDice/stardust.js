// Particle handoff. The two die surfaces are sampled in the same angular
// coordinates, so even the embossed coin can become a tetrahedron in flight.
import {solids} from './solids.js';

const COUNT = 47000;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function endpoints(from) {
  let state=0xb0b5 + 717*from;
  const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const meshes=solids().slice(from,from+2);
  const sum = new Float32Array(COUNT*16);
  // Sample both sets of ridges, plus area samples from the face fans. Avoid
  // treating the coin's 96 tiny side panels as 96 nominal faces.
  const sets=meshes.map((faces,k)=>faces.slice(0,from+k===0?2:faces.length).map(f=>({
    ...f,center:f.points.reduce((a,p)=>a.map((v,i)=>v+p[i]/f.points.length),[0,0,0])
  })));
  const planes=meshes.map(fs=>fs.map(f=>({n:f.normal,h:dot(f.normal,f.points[0])})));
  for(let i=0;i<COUNT;i++){
    const k=i%2, side=sets[k], f=side[Math.floor(r()*side.length)];
    const j=Math.floor(r()*f.points.length),rim=r()<.34;
    const q=lerp(f.points[j],f.points[(j+1)%f.points.length],r());
    const p=lerp(q,f.center,rim ? .002+.059*r()**4 : 1-Math.sqrt(r()));
    // Temporarily inflate the thin axis for ray matching, never for display.
    const dir=[p[0],p[1],p[2]*(from===0?(k===0?10:.1):1)];
    let span=Infinity, normal;
    for(const pl of planes[1-k]){
      const d=dot(pl.n,dir);
      if(d>0 && pl.h/d<span){span=pl.h/d;normal=pl.n}
    }
    const v=dir.map(x=>x*span);
    const a=i*16;
    sum.set(p,a+3*k); sum.set(v,a+3*(1-k));
    sum.set(f.normal,a+6+3*k);sum.set(normal,a+6+3*(1-k));
    sum.set([r(),r(),r(),rim?1:0],a+12);
  }
  return sum;
}
const shared=`#version 300 es
precision highp float;
uniform float t, zoom, roll;
uniform vec2 center;
float sweep(vec2 p){
  p/=zoom*327.;
  float v=p.x+roll*p.y+.25*p.y*p.y-.08+.055*sin(p.y*6.+roll);
  return clamp(.208*v,-.244,.244);
}
`;
const quad=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*uv-1.,0.,1.);
}`;
const dissolve=shared+`
uniform sampler2D first, last;
in vec2 uv;
out vec4 colour;
float hash(vec2 p){
  vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p){
  vec2 q=floor(p),d=fract(p);d=d*d*(3.-2.*d);
  return mix(mix(hash(q),hash(q+vec2(1,0)),d.x),mix(hash(q+vec2(0,1)),hash(q+1.),d.x),d.y);
}
void main(){
  vec4 a=texture(first,uv),b=texture(last,uv);
  if(max(a.a,b.a)<.001){colour=vec4(0);return;}
  vec2 p=uv*vec2(1920,1080)-center;
  vec2 q=p-vec2(98.*t,16.*t);
  q.y+=.24*p.x+.00065*p.y*p.y;
  float knot=noise(q*vec2(.022,.067))-.5;
  float dust=hash(floor(q*.66))-.5;
  float phase=t-sweep(p)+.16*knot+.09*dust+.068*(noise(q*.21)-.5);
  float outgoing=1.-smoothstep(.274,.483,phase);
  float incoming=smoothstep(.516,.728,phase);
  float fire=1.-outgoing-incoming;
  vec4 c=a*outgoing+b*incoming;
  // A subdued incandescent shell remains between the two eroding fronts.
  // The embossed features resolve as soon as the new surface solidifies.
  vec4 hull=mix(a,b,smoothstep(.285,.715,phase));
  c+=fire*vec4(hull.rgb*.19+vec3(.17,.018,.02)*hull.a,hull.a*.93);
  float edge=exp(-42.*abs(phase-.39))*a.a+exp(-41.*abs(phase-.61))*b.a;
  c.rgb+=vec3(1.,.32,.058)*(.36+.58*(dust+.5))*edge;
  colour=vec4(min(c.rgb,vec3(c.a)),c.a);
}`;
const flight=shared+`
layout(location=0) in vec3 p0;
layout(location=1) in vec3 p1;
layout(location=2) in vec3 n0;
layout(location=3) in vec3 n1;
layout(location=4) in vec4 seed;
uniform mat3 local;
uniform highp int kind;
out vec4 ink;
out vec2 uv;
vec2 project(vec3 p){return (1475.*zoom)*p.xy/(7.8-p.z);}
vec2 spin(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
vec3 route(vec3 a,vec3 b,float u){
  float arch=sin(3.141593*u);
  float spray=seed.y*seed.y;
  vec3 p=mix(a,b,u);
  // The near surface rolls towards screen right. A second, smaller sweep
  // around the lens axis curls the outermost wisps over the corners.
  p.zx=spin(p.zx,arch*(.14+.75*spray));
  p.xy=spin(p.xy,arch*(.20+.34*seed.x+.12*roll));
  p*=1.+arch*(.024+.33*spray*seed.z);
  p.y+=arch*(.08+.13*spray+(seed.z-.5)*.10);
  return p;
}
void main(){
  vec3 a=p0*local,b=p1*local;
  float lag=(seed.x-.5)*.153;
  float begin=.319+sweep(project(a))+lag;
  float end=max(begin+.19,.682+sweep(project(b))+lag);
  float u=clamp((t-begin)/(end-begin),0.,1.);
  float k=smoothstep(0.,.22,u)*(1.-smoothstep(.72,1.,u));
  float face=mix((n0*local).z,(n1*local).z,u);
  float visible=mix(.08,1.,smoothstep(-.2,.26,face));
  float h=float(gl_VertexID/2);
  float side=float(gl_VertexID%2)*2.-1.;
  float s=kind==1?h/7.:h;
  float t0=kind==1?max(0.,u-(1.-s)*(.074+.184*seed.z)):u;
  vec3 pos=route(a,b,t0);
  vec2 xy=project(pos);
  float z=7.8/(7.8-pos.z);
  float flare=pow(seed.z,7.);
  vec3 dye=mix(vec3(1.,.057,.028),vec3(1.,.56,.135),seed.x);
  dye=mix(dye,vec3(1.,.885,.647),flare*.9+seed.w*.07);
  float alpha=visible*k*(.76+.24*seed.w);
  if(kind==1){
    vec2 v=project(route(a,b,min(1.,t0+.005)))-project(route(a,b,max(0.,t0-.005)));
    vec2 norm=vec2(-v.y,v.x)/max(.00001,length(v));
    xy+=norm*side*(.62+seed.y*.82)*z;
    alpha*=s*.21;
  } else {
    float radius=kind==2?6.+13.*seed.y:1.29+1.26*seed.y+1.18*flare;
    xy+=vec2(2.*s-1.,side)*z*radius;
    alpha*=kind==2?1.:.38+.34*flare;
    if(kind==2)dye=mix(dye,vec3(1.,.94,.78),.5);
  }
  uv=vec2(2.*s-1.,side);
  ink=vec4(dye*alpha,alpha);
  gl_Position=vec4((center+xy)/vec2(960,540)-1.,0.,1.);
}`;
const sparkle=`#version 300 es
precision highp float;
in vec2 uv;
in vec4 ink;
uniform highp int kind;
out vec4 colour;
void main(){
  float r=dot(uv,uv);
  float intensity;
  if(kind==1)intensity=exp(-5.*uv.y*uv.y);
  else if(kind==2){
    vec2 d=abs(uv);
    intensity=exp(-8.*r)*.19+exp(-130.*r)+exp(-49.*min(d.x,d.y))*max(0.,1.-sqrt(r));
  }else intensity=.18*exp(-3.4*r)+.82*exp(-9.*r);
  colour=ink*intensity;
}`;
function init(w,h){
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,premultipliedAlpha:true,preserveDrawingBuffer:true});
  if(!gl)throw Error('WebGL2 required for dice particles');
  function make(v,f){
    const p=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,src);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(p,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    const l=Object.fromEntries(['first','last','t','zoom','roll','center','local','kind'].map(n=>[n,gl.getUniformLocation(p,n)]));
    return {p,l};
  }
  const mask=make(quad,dissolve), stars=make(flight,sparkle);
  gl.useProgram(mask.p);
  gl.uniform1i(mask.l.first,0);gl.uniform1i(mask.l.last,1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const textures=[0,1].map(i=>{
    gl.activeTexture(gl.TEXTURE0+i);
    const tex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    return tex;
  });
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(let i=0;i<5;i++){
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,i===4?4:3,gl.FLOAT,false,64,i*12);
    gl.vertexAttribDivisor(i,1);
  }
  return {canvas,gl,mask,stars,buffer,textures,from:-1};
}
let cache;
export function stardust(g,m,draw){
  if(m.blend<=0)return draw(m.from);
  if(m.blend>=1)return draw(m.to);
  const src=draw(m.from,{capture:true});
  if(!cache || cache.gl.isContextLost() || cache.canvas.width!==src.width)cache=init(src.width,src.height);
  const {gl,canvas,mask,stars}=cache;
  for(let i=0;i<2;i++){
    const shot=i===0?src:draw(m.to,{capture:true});
    gl.activeTexture(gl.TEXTURE0+i);
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,shot);
  }
  if(cache.from!==m.from){
    gl.bufferData(gl.ARRAY_BUFFER,endpoints(m.from),gl.DYNAMIC_DRAW);
    cache.from=m.from;
  }
  function use({p,l}){
    gl.useProgram(p);
    gl.uniform1f(l.t,m.blend);gl.uniform1f(l.zoom,m.zoom);
    gl.uniform1f(l.roll,.16+.27*Math.cos(1.74*m.from));
    gl.uniform2f(l.center,960+m.dx,607-m.dy);
  }
  gl.disable(gl.BLEND);use(mask);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  use(stars);
  gl.uniformMatrix3fv(stars.l.local,false,m.rot);
  for(const [kind,count,len] of [[1,2350,16],[0,COUNT,4],[2,102,4]]){
    gl.uniform1i(stars.l.kind,kind);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,len,count);
  }
  g.drawImage(canvas,0,0,1920,1080);
}
