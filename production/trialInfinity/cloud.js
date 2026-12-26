// A point has one birth coordinate on the circulating loop, a flight through 3D space,
// and one permanent destination in the alpha silhouette. No background portrait.
export function starlight(art){
 const w=art.naturalWidth||art.width,h=art.naturalHeight||art.height;
 const plate=document.createElement('canvas');plate.width=w;plate.height=h;
 const paint=plate.getContext('2d');paint.drawImage(art,0,0);
 const pixels=paint.getImageData(0,0,w,h).data;
 let seed=8718773;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const buf=new Float32Array(w*h*12);
 let o=0;
 const lum=i=> (pixels[i]*.31+pixels[i+1]*.54+pixels[i+2]*.15)*pixels[i+3]/65025;
 for(let j=0;j<h-1;j+=1.27){
  for(let i=0;i<w-1;i+=1.27){
   const x=i+1.27*rnd(),y=j+1.27*rnd(),p=4*(Math.floor(x)+Math.floor(y)*w),a=pixels[p+3]/255;
   if(a<.1||a<rnd()*.82) continue;
   let c=lum(p),l=p>w*12+16&&p+12*w+16<pixels.length?(lum(p-12)+lum(p+12)+lum(p-12*w)+lum(p+12*w))*.25:c;
   buf[o++]=x;buf[o++]=y;buf[o++]=a;buf[o++]=c-l;
   buf[o++]=pixels[p]/255;buf[o++]=pixels[p+1]/255;buf[o++]=pixels[p+2]/255;buf[o++]=rnd();
   buf[o++]=rnd();buf[o++]=rnd();buf[o++]=rnd();buf[o++]=rnd();
  }
 }
 const count=o/12;
 const c=document.createElement('canvas');c.width=3840;c.height=2160;
 const gl=c.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true,depth:false});
 if(!gl)throw Error('WebGL2 is needed to animate the star field');
 const vs=`#version 300 es
 precision highp float;
 layout(location=0)in vec4 dest;
 layout(location=1)in vec4 dye;
 layout(location=2)in vec4 r;
 uniform float time;
 uniform int halo;
 out vec3 rgb;
 out float alpha,blur;
 const float tau=6.283185307;
 float sq(float x){return x*x;}
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
   float u=time,k=dye.w,f=r.x,b=r.y,rad=r.z,e=r.w;
   float lane=floor(b*13.)/12.;
   float route=k+(.26+.097*lane+.032*e)*min(u,1.14)+.10*smoothstep(.92,1.56,u);
   float theta=route*tau;
   float swirl=sin(theta*2.+1.4*u);
   float track=sin(theta);
   float radius=(.89+.11*smoothstep(.0,.38,u))*(1.-.085*smoothstep(.93,1.24,u));
   vec3 core=vec3(660.*track,-229.*sin(theta*2.)/(1.-.17*sq(track)),129.*cos(theta)+34.*swirl);
   vec2 tangent=normalize(vec2(660.*cos(theta),-490.*cos(2.*theta)-51.));
   vec2 norm=vec2(-tangent.y,tangent.x);
   float braid=tau*lane+theta*3.-4.6*u;
   float width=(15.+33.*sq(cos(theta-.7*u)))*(.62+.38*cos(2.*theta+u));
   float drift=pow(f,6.);
   float strand=(sin(braid)+.27*cos(theta*4.+lane*9.+2.*u))*.87;
   float fuzz=(rad+e-.999)*(9.+46.*pow(f,2.)+drift*85.);
   
   float pearl=pow(.5+.5*cos(2.*theta-6.86*u),44.);
   float filament=1.-smoothstep(.070,.18,f);
   float lineNo=floor(b*3.);
   float filamentOffset=width*.52*sin(lineNo*2.094+theta*3.-4.32*u)+5.1*(rad+e-.99);
   core.xy+=norm*mix(width*strand+fuzz,filamentOffset,filament);
   core.xy+=norm*sin(theta*7.-u*4.)*6.*pow(b,5.);
   core.z+=width*cos(braid)*.80+83.*drift*(e-.5);
   core.yz=turn(.13*sin(3.3*u))*core.yz;
   core.xy=turn(-.087*cos(2.89*u))*core.xy;
   core*=radius;
   float delay=.15*abs(track)+.22*e+.04*f;
   float burst=smoothstep(1.05+delay,1.854+delay*.37,u);
   float fromEye=clamp(length((dest.xy-vec2(849.,305.))*vec2(.00114,.00137)),0.,1.);
   float wait=.445*fromEye+.193*b+.054*rad;
   float land=smoothstep(1.74+wait,2.32+wait,u);
   float cloud=burst*(1.-land);
   float a=tau*f;
   float spread=pow(b,.66);
   float ar=a+.45*sin(3.*a+2.3*spread+1.6*u)+.28*sin(2.*a-1.1*u)+.6*spread;
   float lobe=.93+.16*cos(5.*ar+1.5*u+3.*spread);
   vec3 toss=vec3(cos(ar)*1128.*lobe,sin(ar)*664.*lobe,390.*(e-.45))*(.08+1.04*spread);
   toss.xy+=.19*core.xy+vec2(118.*(rad-.5),93.*(k-.5));
   toss.z+=440.*pow(k,4.)-131.;
   vec3 start=mix(core,toss,burst);
   start.xy=turn(.32*sin(burst*3.14159)+.14*sin(land*3.14159))*start.xy;
   float travel=smoothstep(2.2,3.83,u);
   vec3 end=vec3((dest.xy-vec2(847.,311.))*(.982+.068*travel)+vec2(-206.,-121.),0.);
   float trail=pow(e,36.);
   end.xy+=vec2(sin(19.*b+3.*u),cos(13.*rad+2.1*u))*(.09+1.6*pow(k,13.)+26.*trail);
   end.z=sin(82.*b+1.5*u)*14.*trail;
   vec3 p=mix(start,end,land);
   p.xy+=vec2(119.*sin(4.*b+theta+1.75*u),154.*cos(3.2*b+4.*f+1.2*u))*sin(land*3.14159);
   float prs=1660./(1660.-p.z);
   gl_Position=vec4((p.xy*prs+vec2(0.,-79.))*vec2(1./960.,-1./540.),0.,1.);
   // Faster pearl pulses flow through several denser strands in the same direction.
   float veil=smoothstep(-.83,.78,track);
   float streak=pow(.5+.5*cos(3.*theta-7.13*u+lane*.53),12.);
   float mid=.5+.5*cos(braid+.45);
   float diamond=pow(.5+.5*cos(u*7.+145.*k+19.*e),10.);
   vec3 tint=mix(vec3(1.,.16,.54),vec3(.15,.59,1.),veil);
   tint=mix(tint,vec3(.61,.28,1.),.38*(1.-abs(track))+.15*mid);
   vec3 past=mix(tint,vec3(1.,.937,1.),clamp(.10+.12*mid+.51*streak+.21*diamond+.17*(1.-f),0.,1.));
   past*=.78+.24*smoothstep(-90.,145.,core.z);
   
   past+=filament*(.17+.50*pearl)*vec3(1.,.93,1.);
   float bright=pow(rad,38.);
   vec3 breeze=mix(tint,vec3(.98,.847,1.),.18+.69*diamond+.1*bright);
   float L=dot(dye.rgb,vec3(.28,.63,.09));
   vec3 target=clamp((dye.rgb-.72)*1.42+.64+dest.w*1.16,0.,1.);
   target=mix(target,vec3(.49,.82,1.),.14*pow(1.-L,1.2));
   target+=vec3(.15,.13,.2)*diamond*(.43+1.6*bright);
   target*=1.-.64*smoothstep(739.,962.,dest.y);
   rgb=mix(mix(past,breeze,burst),target,land);
   float flash=sin(land*3.141593);
   float lum=(.46+.5*streak+.21*mid)*(.74-.44*drift)+filament*.23;
   float loose=(.068+.39*pow(rad,5.)+.34*diamond+.37*bright)*(.71+.25*e);
   float settled=(.71+.22*f+.15*diamond)*dest.z*(1.-.34*trail);
   alpha=mix(mix(lum,loose,burst),settled,land);
   float size=mix(mix(2.27+2.75*bright,1.78+6.23*bright+1.37*diamond,burst),4.74+.72*f+.65*bright+1.37*(1.-smoothstep(.16,.37,fromEye)),land);
   blur=0.;
   if(halo==1){
    if(rad<.922){gl_Position=vec4(4.,4.,0.,1.);gl_PointSize=1.;return;}
    blur=1.;
    size*=mix(4.6+4.1*diamond,3.1,land);
    alpha*=mix(.13+.24*diamond+.16*pearl,.19+.16*diamond,burst)*(1.-.86*land);
    rgb=mix(rgb,tint,.49*(1.-land));
   }
   gl_PointSize=size*prs;
 }`;
 const fs=`#version 300 es
 precision highp float;
 in vec3 rgb;
 in float alpha,blur;
 out vec4 color;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;
   float d=dot(p,p);
   if(d>1.)discard;
   float k=alpha*mix(1.-smoothstep(.13,1.,d),exp(-5.6*d),blur);
   color=vec4(rgb*k,k);
 }`;
 const prog=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(prog,sh)
 }
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);
 const data=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,data);gl.bufferData(gl.ARRAY_BUFFER,buf.subarray(0,o),gl.STATIC_DRAW);
 for(let n=0;n<3;n++){gl.enableVertexAttribArray(n);gl.vertexAttribPointer(n,4,gl.FLOAT,false,48,16*n)}
 const time=gl.getUniformLocation(prog,'time'),pass=gl.getUniformLocation(prog,'halo');
 gl.clearColor(0,0,0,0);gl.enable(gl.BLEND);
 return u=>{
  gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(time,u);
  for(let i=0;i<=1;i++){
   gl.blendFuncSeparate(gl.ONE,i?gl.ONE_MINUS_SRC_COLOR:gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
   gl.uniform1i(pass,i);gl.drawArrays(gl.POINTS,0,count);
  }
  return c;
 }
}
