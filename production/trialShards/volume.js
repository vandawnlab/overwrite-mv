// Axis X follows the blade, Y is the length of the fruit, Z points towards the viewer.
// Sweep the painted contour into offset rings. The visible disk is the first ring of each half.
import {vegetable,leaves,aub,tom} from './peel.js';
import {flesh} from '../trialHarvest/flesh.js';
const {max,min,sin,cos,sqrt,PI,abs}=Math;
function measure(path,p) {
 const [a,b,...rest]=path.match(/-?[\d.]+/g).map(Number);
 let x=a,y=b;
 const outline=[],c=cos(p.angle),s=sin(p.angle);
 while(rest.length){
   const [u,v,m,n,X,Y]=rest.splice(0,6);
   for(let i=0;i<400;i++){
     const t=i/400,k=1-t;
     const point=(a,b,c,d)=>k*k*k*a+3*k*k*t*b+3*k*t*t*c+t*t*t*d;
     const dx=point(x,u,m,X)-p.x,dy=point(y,v,n,Y)-p.y;
     outline.push([c*dx+s*dy,c*dy-s*dx]);
   }
   x=X;y=Y;
 }
 outline.push(outline[0]);
 const rows=outline.map(pt=>pt[1]);
 const near=min(...rows)+.0001,far=max(...rows)-.0001;
 function section(y){
   if(abs(y)<.001)return [0,p.radius];
   let l=Infinity,r=-Infinity;
   for(let k=1;k<outline.length;k++){
     const [x0,y0]=outline[k-1],[x1,y1]=outline[k];
     if((y<y0)===(y<y1))continue;
     const x=x0+(x1-x0)*(y-y0)/(y1-y0);
     l=min(l,x);r=max(r,x);
   }
   if(!Number.isFinite(l+r))throw Error('Empty profile at '+y);
   return [(.5*(l+r)),max(.015,.5*(r-l))];
 }
 return {section,near,far};
}
function renderer(){
 const size=852;
 const c=document.createElement('canvas');c.width=c.height=2*size;
 const gl=c.getContext('webgl2',{depth:true,alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL 2 is required');
 const vs=`#version 300 es
 precision highp float;
 layout(location=0)in vec3 local;
 layout(location=1)in vec2 texel;
 uniform mat3 turn;
 uniform float border;
 uniform float side;
 out vec2 uv;
 out vec3 view;
 void main(){
   vec3 p=local;
   if(border>0.)p+=.016*vec3(local.x,local.y-102.*side,local.z);
   view=turn*p;
   uv=texel;
   gl_Position=vec4(view.x/426.,-view.y/426.,-view.z*.0021,1.);
 }`;
 const fs=`#version 300 es
 precision highp float;
 uniform sampler2D ink;
 uniform float border;
 uniform int part;
 uniform float heat;
 uniform float phase;
 in vec2 uv;
 in vec3 view;
 out vec4 color;
 void main(){
   vec4 sampleColor=texture(ink,uv);
   if(part!=0&&sampleColor.a<.46)discard;
   vec3 normal=normalize(cross(dFdx(view),dFdy(view)));
   normal*=sign(normal.z);
   vec3 rgb=sampleColor.rgb;
   if(part==0){
     float spec=pow(max(0.,dot(normal,normalize(vec3(-.38,-.08,.92)))),22.);
     float edge=1.-smoothstep(.012,.207,normal.z);
     float sun=dot(normal,normalize(vec3(-.48,-.45,.74)));
     rgb*=.82+.22*max(0.,sun);
     rgb=vec3(.99,.65,.92)*(.18*spec+.21*edge)+rgb;
     rgb=mix(rgb,vec3(1.,.892,.91),.68*(1.-smoothstep(.008,.075,normal.z)));
   }else if(part==1){
     float r=length((uv-vec2(.5))*2.);
     rgb+=vec3(1.,.58,.26)*heat*.28*(1.-r*.66);
     rgb+=vec3(1.,.933,.64)*smoothstep(.85,.96,r)*.24*pow(.5+.5*cos(3.*atan(uv.y-.5,uv.x-.5)-phase),8.);
   }
   if(border>0.)rgb=vec3(1.,.923,.922);
   color=vec4(rgb,1.);
 }`;
 const prog=gl.createProgram();
 for(const [kind,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const sh=gl.createShader(kind);gl.shaderSource(sh,code);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(prog,sh)
 }
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);
 const u=k=>gl.getUniformLocation(prog,k);
 const turn=u('turn'),mode=u('part'),border=u('border'),side=u('side'),heat=u('heat'),phase=u('phase');
 gl.uniform1i(u('ink'),0);
 function texture(draw){
   const a=document.createElement('canvas');a.width=a.height=1600;
   const g=a.getContext('2d');g.setTransform(2,0,0,2,800,800);draw(g);
   const tex=gl.createTexture(),k=gl.TEXTURE_2D;
   gl.bindTexture(k,tex);gl.texImage2D(k,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,a);
   gl.texParameteri(k,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(k,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.generateMipmap(k);return tex;
 }
 function grid(m,n,vertex,tex,part){
   const values=[],elem=[];
   for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
     values.push(...vertex(j/m,i/n));
     if(j<m&&i<n){
       let k=i*(m+1)+j,l=k+m+1;
       elem.push(k,k+1,l,k+1,l+1,l)
     }
   }
   const vao=gl.createVertexArray();gl.bindVertexArray(vao);
   const v=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW);
   gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
   gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
   const e=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(elem),gl.STATIC_DRAW);
   return ()=>{
     gl.uniform1i(mode,part);gl.bindVertexArray(vao);gl.bindTexture(gl.TEXTURE_2D,tex);
     gl.drawElements(gl.TRIANGLES,elem.length,gl.UNSIGNED_SHORT,0)
   };
 }
 function construct(id,p,thickness){
   const {section,near,far}=measure(id?tom:aub,p);
   const C=cos(p.angle),S=sin(p.angle);
   const skin=texture(g=>vegetable(g,1.62,id,0));
   const crown=texture(g=>leaves(g,id));
   const halves={};
   for(const j of [-1,1]){
     const limit=j<0?near:far,profile=Array.from({length:145},(_,i)=>{
       const y=limit*sin(i/144*PI*.5);return [y,...section(y)]
     });
     const outer=grid(152,144,(u,v)=>{
       const [y,origin,w]=profile[Math.round(v*144)];
       const x=origin+w*cos(u*2*PI),z=w*sin(u*2*PI)*thickness;
       const vx=p.x+C*x-S*y,vy=p.y+S*x+C*y;
       return [x,y,z,.5+vx/800,.5+vy/800];
     },skin,0);
     const face=texture(g=>flesh(g,id,j,384,384,0,0));
     const disk=grid(192,1,(u,v)=>{
       const X=v*cos(u*2*PI),Z=v*sin(u*2*PI);
       return [X*p.radius,0,j*Z*p.radius*thickness,.5+X*.48,.5+Z*.48];
     },face,1);
     const leaf= j<0 ? grid(136,117,(u,v)=>{
       const X=(id?-182:-37)+u*(id?361:305),Y=-338+v*281;
       const x=(X-p.x)*C+(Y-p.y)*S,y=-(X-p.x)*S+(Y-p.y)*C;
       const [origin,w]=section(max(near,y));
       const z=sqrt(max(0,w*w-(x-origin)**2))*thickness;
       return [x,y,Math.max(13,z+6),.5+X/800,.5+Y/800];
     },crown,2):null;
     halves[j]={outer,disk,leaf}
   }
   return halves
 }
 const store=[];
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 return (g,id,p,j,matrix,thickness,light,t)=>{
   if(!store[id])store[id]=construct(id,p,thickness);
   const {outer,disk,leaf}=store[id][j];
   gl.uniformMatrix3fv(turn,false,matrix);gl.uniform1f(side,j);gl.uniform1f(heat,light);gl.uniform1f(phase,t*2.1);
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform1f(border,1);outer();disk();
   gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1f(border,0);outer();disk();if(leaf)leaf();
   g.drawImage(c,-size*.5,-size*.5,size,size)
 };
}
let draw;
export function turnHalf(g,id,p,j,pitch,yaw,light,t){
 if(!draw)draw=renderer();
 const A=cos(pitch),B=-j*sin(pitch),C=cos(yaw),D=sin(yaw);
 const M=[C,0,-D,D*B,A,C*B,D*A,-B,C*A];
 const depth=id?.843:1.;
 draw(g,id,p,j,M,depth,light,t);
 // The source of the nutrient stream is an actual point on this half's rotating cut surface.
 const X=p.radius*(j<0?.55:.68),Z=-depth*p.radius*(j<0?.56:.40);
 return [M[0]*X+M[6]*Z,M[7]*Z];
}
