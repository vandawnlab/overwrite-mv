// Perspective solid casting. One WebGL pass draws all 12 gems from their
// individual signed distance fields. Local units are 148 to a crest span.
import {fields} from './field.js';
import {atlas} from './atlas.js';
const vertex=`#version 300 es
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(p,0.,1.);
}`;
const frag=`#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray mask;
uniform float orbit;
uniform vec4 pose[12];
uniform float tick;
uniform float tile;
out vec4 outColor;
float id;
float sheet(vec2 p){
 vec2 uv=p/192.+.5;
 return (textureLod(mask,vec3(clamp(uv,vec2(.001),vec2(.999)),id),0.).r*255.-128.)*.25;
}
float sd(vec3 p){
 // Rounded exterior, 45 degree bevel and a raised, shallow crown.
 float d=sheet(p.xy)-1.16;
 float z=abs(p.z)-11.2;
 return max(max(d,z),.70710678*(z+d+2.55));
}
vec3 normal(vec3 p){
 vec2 e=vec2(.82,0.);
 return normalize(vec3(sd(p+e.xyy)-sd(p-e.xyy),sd(p+e.yxy)-sd(p-e.yxy),sd(p+e.yyx)-sd(p-e.yyx)));
}
mat2 rotate(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float strip(float d,float w){return exp(-d*d/(w*w));}
float grain(vec2 v){return fract(sin(dot(v,vec2(41.343,61.33)))*7324.173);}
// Repeating Roman key frieze, with the same period as the incised lip.
float segment(vec2 p,vec2 a,vec2 b){
 vec2 ab=b-a;return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.));
}
float key(vec2 v){
 vec2 p=vec2(fract(v.x)*10.,v.y*10.);
 float d=segment(p,vec2(0,1),vec2(8,1));
 d=min(d,segment(p,vec2(8,1),vec2(8,7)));
 d=min(d,segment(p,vec2(8,7),vec2(4,7)));
 d=min(d,segment(p,vec2(4,7),vec2(4,5)));
 d=min(d,segment(p,vec2(4,5),vec2(6,5)));
 d=min(d,segment(p,vec2(2,3),vec2(6,3)));
 d=min(d,segment(p,vec2(2,3),vec2(2,9)));
 d=min(d,segment(p,vec2(2,9),vec2(10,9)));
 d=min(d,segment(p,vec2(9.93,1),vec2(9.93,9)));
 return 1.-smoothstep(.26,.67,d);
}
void main(){
 vec2 grid=vec2(gl_FragCoord.x/tile,3.-gl_FragCoord.y/tile);
 int i=int(grid.x)+4*int(grid.y);
 id=float(i);
 vec4 props=pose[i];
 vec2 pixel=(fract(grid)-.5)*204.;
 // Ink silhouette until the hand of the dial arrives at the station.
 float border=sheet(pixel)-.75;
 float stroke=1.-smoothstep(.72,1.49,abs(border));
 vec4 ink=vec4(mix(vec3(.003,.003,.008),vec3(1.,.985,.98),stroke),1.-smoothstep(.7,1.46,border));
 if(props.z<.001){outColor=vec4(ink.rgb*ink.a,ink.a);return;}
 // Transform the eye and the ray into each gem's object coordinates.
 vec3 ro=vec3(0.,0.,490.);
 vec3 rd=normalize(vec3(pixel,-490.));
 mat2 rotY=rotate(props.x),rotX=rotate(props.y);
 ro.xz=rotY*ro.xz;rd.xz=rotY*rd.xz;
 ro.yz=rotX*ro.yz;rd.yz=rotX*rd.yz;
 float h=(12.-ro.z)/rd.z,end=(-12.-ro.z)/rd.z;
 bool hit=false;vec3 p;
 for(int j=0;j<42;j++){
   p=ro+rd*h;float dis=sd(p);
   if(dis<.115){hit=true;break;}
   h+=max(dis*.90,.115);if(h>end)break;
 }
 if(!hit){float a=ink.a*(1.-props.z);outColor=vec4(ink.rgb*a,a);return;}
 vec3 n=normal(p);
 float rim=sheet(p.xy)-1.16;
 float face=smoothstep(.64,.999,n.z);
 float vwall=clamp((p.z+7.8)/15.6,0.,1.);
 float keyWall=key(vec2(atan(p.y,p.x)*2.86479+.5,vwall));
 float faceKey=key(fract(mat2(.93,-.37,.37,.93)*p.xy/22.));
 float facet=grain(floor(p.xy*2.));
 float tooling=.02+faceKey*.065;
 n=normalize(n+vec3(.04+.009*p.x+.03*(facet-.5),.004*p.y+.13*sin(rim*.59),0.)*face*.48);
 vec3 v=-rd;
 n.yz=transpose(rotX)*n.yz;n.xz=transpose(rotY)*n.xz;
 v.yz=transpose(rotX)*v.yz;v.xz=transpose(rotY)*v.xz;
 mat2 revol=rotate((id+.5)*.523598776+orbit);
 n.xy=revol*n.xy;v.xy=revol*v.xy;
 vec3 r=reflect(-v,n);
 float light=props.z,spark=props.w;
 float l=dot(n,normalize(vec3(-.48,-.79,.44)))*.5+.5;
 float env=r.y+.45*r.x+.18*sin(tick*2.1+id);
 float f=1.-clamp(dot(n,v),0.,1.);
 vec3 gold=vec3(1.,.72,.24),pale=vec3(1.,.906,.58),ochre=vec3(.36,.145,.026);
 float wave=strip(dot(p.xy,vec2(.85,-.45))+73.*sin(2.42*tick+id*1.13),16.);
 float raised=smoothstep(1.9,6.4,-rim);
 vec3 side=mix(vec3(.14,.043,.009),vec3(.94,.57,.15),.22+.78*l)*(.68+.29*strip(env+.46,.52));
 side=mix(side,vec3(.22,.083,.018),keyWall*.79*step(abs(p.z),7.8));
 side+=pale*(.7*strip(abs(p.z)-8.1,.88)+.37*strip(env+.52,.15));
 vec3 field=mix(vec3(.45,.18,.024),gold,.53+.40*sin(2.7*env+3.*r.z+.031*p.x));
 field+=pale*(.24*strip(env-.47,.23)+.24*wave+.12*raised+.07*l);
 field*=1.-(.12+.23*raised)*faceKey;
 field+=.025*(facet-.5);
 vec3 bevel=mix(ochre,pale,.13+.77*l);
 bevel+=pale*(.84*strip(env+.46,.24)+.59*strip(env-.47,.21));
 vec3 col=mix(side,bevel,smoothstep(8.2,9.25,p.z));
 col=mix(col,field,face);
 col+=pale*strip(rim+3.,.55)*.48*step(8.,p.z);
 col+=vec3(1.,.93,.63)*pow(max(0.,dot(r,normalize(vec3(-.38,-.6,.72)))),19.)*.75;
 col+=pale*pow(f,2.4)*.225+spark*vec3(.41,.39,.24);
 col*=.88-.12*(1.-face);col=min(col,vec3(.84))+.20*(1.-exp(-max(col-.84,vec3(0.))*5.1));
 outColor=mix(vec4(ink.rgb*ink.a,ink.a),vec4(col,1.),light);
}`;
const tile=256;
function gpu(){
 const c=document.createElement('canvas');c.width=tile*4;c.height=tile*3;
 const gl=c.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true,depth:false});
 if(!gl)throw Error("WebGL2 required for gemstone relief");
 const p=gl.createProgram();
 for(const [kind,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,frag]]){
  const sh=gl.createShader(kind);
  gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)
 }
 gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 gl.useProgram(p);gl.clearColor(0,0,0,0);
 const tex=gl.createTexture(),target=gl.TEXTURE_2D_ARRAY;
 gl.bindTexture(target,tex);
 const data=new Uint8Array(192*192*12);
 for(let i=0;i<12;i++){
  const q=atob(fields[i]);
  for(let j=0;j<q.length;j++)data[i*192*192+j]=q.charCodeAt(j);
 }
 gl.texImage3D(target,0,gl.R8,192,192,12,0,gl.RED,gl.UNSIGNED_BYTE,data);
 gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 const loc=name=>gl.getUniformLocation(p,name);
 const axis=loc('orbit');
 gl.uniform1f(loc('tile'),tile);gl.uniform1i(loc('mask'),0);
 const clock=loc('tick'),pose=loc('pose[0]'),params=new Float32Array(48);
 return (t,values,spin=0)=>{
   gl.clear(gl.COLOR_BUFFER_BIT);
   for(let i=0;i<12;i++)params.set(values[i],i*4);
   gl.uniform4fv(pose,params);gl.uniform1f(axis,spin);gl.uniform1f(clock,t-33.37);
   gl.drawArrays(gl.TRIANGLES,0,3);
   return c;
 }
}
const sat=a=>Math.min(1,Math.max(0,a)),smooth=a=>sat(a)**2*(3-2*sat(a));
let cast,frame,last=-1;
function render(t){
 if(!cast)cast=gpu();
 const u=t-33.37,d=sat((t-34.44)/1.869),now=12*(.53*d+.47*smooth(d));
 const values=atlas.map((_,i)=>{
   const delta=now-i-.5,lit=smooth((delta+.07)/.32),pulse=lit*Math.exp(-Math.max(0,delta-.25)*2.65-9*Math.max(0,t-36.309));
   const yaw=-.46+.82*smooth((delta+.92)/1.82)+.17*Math.sin(i*.76+u*3.05)+.16*pulse-.52*(1-smooth((u-i*.031)/.78));
   const pitch=.20*Math.sin(i*.65+u*1.84)+.18*Math.cos(i*.5236)+.31*pulse;
   return [yaw*lit,pitch*lit,lit,pulse];
 });
 frame=cast(t,values,-now*Math.PI/6);last=t;
}
export function paintBadge(g,index,x,y,size,angle,lit,pulse,t){
 if(last!==t)render(t);
 g.save();
 const w=size*204/148*[.93,.99,.90,.94,.96,.95,.94,.97,.91,.95,.93,.94][index];
 g.translate(x,y-3.7*pulse);g.rotate(angle);
 g.shadowColor='#070412e0';g.shadowBlur=4+pulse*3;
 g.shadowOffsetX=2;g.shadowOffsetY=4.5+4*pulse;
 g.drawImage(frame,(index%4)*tile,Math.floor(index/4)*tile,tile,tile,-w/2,-w/2,w,w);
 g.restore();
}
