// Camera-fixed reflections, counterclockwise iris body and clockwise diamond fragments.
export function vortex(photo){
 const c=document.createElement('canvas');
 c.width=3840;c.height=2160;
 const gl=c.getContext('webgl2',{antialias:false,depth:false,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL2 required');
 const shared=`#version 300 es
 precision highp float;
 uniform float u;
 uniform sampler2D image;
 const float pi=3.14159265,tau=6.28318531;
 float bell(float q){return exp(-q*q);}
 mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 float spin(float t){t=max(0.,t);return 5.52*(t-.13*(1.-exp(-t/.13)))+3.4*pow(max(0.,t-.6),2.);}
 float zoom(){return 2.73+.27*smoothstep(0.,.28,u)+.18*bell((u-.35)/.1)+.36*bell((u-1.3)/.17);}
 vec3 tex(vec2 q){return texture(image,(q+vec2(871.5,548.))/1254.).rgb;}
 float eta(float d,float a){return .126+.966*(1.-d)+.122*bell((d-.62)/.25)+.032*sin(5.*a+2.)+.044*cos(9.*a);}
 `;
 const quad=`#version 300 es
 void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`;
 const fs=shared+`
 out vec4 color;
 float starburst(vec2 v,float sz){
   vec2 st=abs(v)/sz;
   float d=sqrt(st.x)+sqrt(st.y);
   return 1.-smoothstep(.93,1.05,d)+.49*exp(-dot(st,st)*5.)+.128*exp(-dot(st,st)*.88);
 }
 float sd(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return dot(q,q);}
 vec3 facet(vec2 p){
   float r=length(p);
   float a=atan(p.y,p.x);
   vec2 axis=p/max(.0001,r);
   // Sample only from the painted iris around the original diamond.
   // Elliptical sampling compresses the missing vertical field behind the lids.
   vec2 extent=vec2(110.,axis.y>0.?65.:50.);
   float inner=1.06/(abs(axis.x)/35.7+abs(axis.y)/54.2);
   float outer=inversesqrt(dot(axis/extent,axis/extent));
   vec2 uv=axis*mix(inner,outer,.09+.91*smoothstep(.20,.99,r));
   uv.y=clamp(uv.y,-49.,64.);
   vec3 art=tex(uv);
   float wind=a+.12*sin(a*3.+r*2.);
   float penumbra=smoothstep(-.85,.67,p.y);
   vec3 petal=mix(vec3(.225,.12,.46),vec3(.61,.32,.75),penumbra);
   float spokes=.5+.5*cos(11.*wind+.3*sin(22.*a));
   float fronds=.5+.5*cos(23.*a+.55*sin(5.*a)+r*2.);
   float veins=.5+.5*cos(49.*a+.51*sin(r*11.+4.*a)+1.31*sin(13.*a));
   float striae=.5+.5*cos(158.*a+2.8*spokes+.79*cos(r*13.+a*9.));
   float gradient=smoothstep(.04,.87,p.y+.13*spokes);
   petal=mix(petal,vec3(1.,.53,.79),gradient);
   petal=mix(petal,vec3(1.,.805,.55),exp(-sd(p,vec2(-.084,.677),vec2(.32,.20)))*.91);
   petal=mix(petal,art,.61-.20*smoothstep(.14,.68,-p.y));
   // Radial flower facets, working from the optical edge inward.
   float crown=.61+.175*spokes+.05*fronds;
   float layer=.48+.21*fronds+.018*sin(61.*a);
   float grad=smoothstep(.31,.68,r)*(1.-smoothstep(.885,.996,r));
   petal+=grad*vec3(.125,.087,.145)*(spokes+.68*veins+.51*striae-.68);
   petal+=grad*vec3(1.,.70,.65)*(.138*bell((r-crown)/.009)+.125*bell((r-layer)/.006));
   petal+=vec3(.14,.092,.09)*bell((r-crown+.10)/.103)*gradient;
   petal+=vec3(.16,.21,.39)*bell((r-.834)/.148)*(.22+.78*fronds)*(1.-gradient);
   petal=mix(petal,vec3(.133,.05,.25),.78*(1.-smoothstep(.026,.56,r)));
   petal*=1.-.71*smoothstep(.765,.992,r);
   petal+=vec3(.15,.07,.25)*bell((r-.888)/.006);
   // Unequal painted stars and the asymmetric blush travel with the iris.
   float b=.94+.06*cos(u*7.);
   petal+=vec3(1.,.93,1.)*(starburst(p-vec2(-.54,-.482),.192*b)
                +starburst(p-vec2(.441,-.448),.083)
                +starburst(p-vec2(.696,.072),.117)
                +starburst(p-vec2(-.738,-.173),.043));
   vec2 lozenge=abs(p-vec2(-.789,.045));
   float shine=lozenge.x+.59*lozenge.y;
   petal+=vec3(1.,.78,.695)*(.82*(1.-smoothstep(.062,.069,shine))+.32*bell(shine/.116));
   return petal;
 }
 void main(){
   vec2 p=(gl_FragCoord.xy*.5-vec2(960.,540.))*vec2(1.,-1.);
   vec2 uv=p/312.;
   float r=length(uv);
   if(r>1.004)discard;
   float z=sqrt(max(0.,1.-r*r));
   float turn=spin(u);
   // Screen Y points down. Inverse sampling yields opposite motion on the two layers.
   float travel=.50*(u+.54)+.47*turn;
   vec2 shell=rot(travel)*uv;
   vec3 paint=facet(shell);
   vec2 v=rot(-turn)*p/zoom();
   float a=atan(v.y,v.x);
   float d=dot(abs(v),vec2(1./35.7,1./54.2));
   float noise=fract(sin(dot(floor(v*3.3),vec2(253.5,61.31)))*18954.19);
   float life=1.-smoothstep(eta(d,a)-.048,eta(d,a)+.135,u-.17*noise);
   float loss=smoothstep(.41,1.30,u);
   float wave=.5+.5*cos(7.*a+length(v)*.156+turn*1.75);
   vec3 shadow=mix(vec3(.052,.02,.132),vec3(.37,.136,.49),wave*.65);
   paint=mix(paint,shadow,(1.-life)*(1.-smoothstep(.20,.91,r))*.85);
   vec3 original=tex(v);
   float bevel=bell((d-.972)/.024)+.50*bell((d-.607)/.023);
   original+=vec3(1.,.72,.78)*bevel*(.34+.44*wave);
   paint=mix(paint,original,(1.-smoothstep(.988,1.066,d))*life);
   paint+=vec3(.87,.43,.445)*bell((d-.976)/.133)*life*.28;
   // Refraction and window reflection are fixed to the viewing direction.
   vec3 n=vec3(uv,z);
   float fres=pow(1.-z,2.1);
   float side=dot(uv,vec2(-.525,-.851));
   float light=clamp(dot(n,vec3(-.565,-.571,.596)),0.,1.);
   paint*=.81+.19*light+.1*z;
   vec3 edge=mix(vec3(.49,.71,1.),vec3(1.,.65,.929),.5+.5*side);
   paint+=edge*(.97*fres+.34*bell((r-.967)/.011)+.13*bell((r-.917)/.029)*abs(side));
   paint+=vec3(.72,.87,1.)*(.39*bell((r-.85)/.048)*pow(max(-side,0.),9.)+.14*pow(light,29.));
   vec2 refl=rot(-.63)*uv;
   float arc=refl.y+.778-.42*refl.x*refl.x;
   float windowLight=bell(arc/.091)*bell((refl.x-.1)/.424);
   paint+=vec3(.754,.815,1.)*(.42*windowLight+.24*bell((arc+.092)/.005)*bell(refl.x/.41));
   paint+=vec3(.815,.887,1.)*.58*exp(-sd(refl,vec2(-.085,-.783),vec2(.122,.043)));
   paint*=1.-.79*loss;
   paint=mix(paint,vec3(.05,.01,.09),loss*.84*(1.-smoothstep(.19,1.,r)));
   float alpha=1.-smoothstep(.997,1.001,r);
   color=vec4(min(vec3(1.),paint)*alpha,alpha);
 }
`;
 const particles=shared+`
 layout(location=0)in vec4 a;
 layout(location=1)in vec4 b;
 uniform int pass;
 out vec3 col;
 out float alpha,trail;
 void main(){
   float d=sqrt(a.x),side=floor(a.y*4.),along=fract(a.y*4.);
   float left=1.-along;
   if(b.z<.3)d=.96+.052*a.x;
   if(b.z>.84)d=.58+.04*a.x;
   vec2 start=rot(side*pi*.5)*vec2(left,along)*d*vec2(35.7,54.2);
   float angle=atan(start.y,start.x),birth=eta(d,angle)+.233*a.z;
   float age=u-birth;
   if(age<-.17||(pass==1&&b.w<.79)){
     gl_Position=vec4(4.,4.,0.,1.);gl_PointSize=1.;return;
   }
   float time=max(0.,age);
   float fly=smoothstep(.0,.36,time);
   float baseR=length(start)*zoom();
   float speed=.13+.88*pow(a.w,1.21);
   float radius=baseR+(35.+540.*speed)*time*(.65+.71*time);
   float extra=smoothstep(.74,1.39,u);
   float flow=smoothstep(-.045,.16,age);
   float core=.19+.81*fly;
   radius=mix(radius,radius*(.32+.88*b.x),fly*extra*.72);
   float brush=b.x+b.y-1.;
   float near=step(.94,b.z);
   float fuzz=(.07+.42*b.z*b.z+.22*near)*brush;
   float arm=round(angle*2./pi)*pi*.5;
   float curve=2.02*log(1.+radius/142.)+.00168*radius;
   float phi=spin(u)+mix(angle,arm+fuzz,fly*.966)-fly*(curve+.32*spin(u))+.056*flow*brush;
   float depth=fly*(154.*sin(phi*2.+.004*radius)+brush*206.+near*178.*a.x);
   vec2 pos=vec2(cos(phi),sin(phi))*radius;
   pos.y*=1.-fly*(.15+.14*sin(.003*radius+u*3.37));
   pos=rot(.136*sin(3.*u)*fly)*pos;
   float perspective=1780./(1780.-depth);
   pos*=perspective;
   gl_Position=vec4(pos.x/960.,-pos.y/540.,0.,1.);
   float glow=pow(.5+.5*cos(12.*u+b.y*306.),8.);
   float pearl=pow(b.w,14.);
   float stripe=pow(.5+.5*cos(7.*radius*.029-13.*u+4.*phi),3.);
   float hot=.35+.56*cos(2.*arm+.75*u)+.18*b.x;
   vec3 dusk=mix(vec3(.21,.46,1.),vec3(1.,.116,.46),clamp(hot,0.,1.));
   vec3 warm=mix(dusk,vec3(1.,.835,1.),.08+.3*pearl+.29*glow+.27*stripe);
   col=mix(tex(start)+vec3(.26,.17,.4)*glow,warm,flow);
   float fade=smoothstep(-.156,.068,age)*(1.-smoothstep(795.,1320.,radius));
   float varyingPower=.36+.61*pearl+.24*stripe+.28*glow;
   alpha=fade*mix(.76,(.46+.54*min(1.,radius/420.))*varyingPower,fly);
   float diameter=2.56+4.43*pearl+1.45*glow+2.54*near*pearl;
   if(pass==1){diameter*=5.1;alpha*=.18+.23*pearl;}
   gl_PointSize=diameter*perspective;
   trail=float(pass);
 }`;
 const dots=`#version 300 es
 precision highp float;
 in vec3 col;
 in float alpha,trail;
 out vec4 color;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);
   if(d>1.)discard;
   float k=alpha*mix(1.-smoothstep(.083,1.,d),exp(-5.3*d),trail);
   color=vec4(k*col,k);
 }`;
 function program(v,f){
   let p=gl.createProgram();
   for(const [stage,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
     let sh=gl.createShader(stage);gl.shaderSource(sh,source);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
     gl.attachShader(p,sh)
   }
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   gl.useProgram(p);const U=gl.getUniformLocation(p,'u'),pass=gl.getUniformLocation(p,'pass');
   gl.uniform1i(gl.getUniformLocation(p,'image'),0);
   return (u,q)=>{gl.useProgram(p);gl.uniform1f(U,u);if(pass)gl.uniform1i(pass,q)}
 }
 const base=program(quad,fs),draw=program(particles,dots);
 const tex=gl.createTexture(),kind=gl.TEXTURE_2D;
 gl.bindTexture(kind,tex);gl.texParameteri(kind,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(kind,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(kind,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
 const num=172000,data=new Float32Array(num*8);
 let seed=9507691;
 for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,16*i)}
 gl.clearColor(0,0,0,0);
 return (t,dust)=>{
   const u=Math.max(0,t-49.61);
   gl.clear(gl.COLOR_BUFFER_BIT);
   if(!dust){
     gl.disable(gl.BLEND);base(t-49.61,0);gl.drawArrays(gl.TRIANGLES,0,3)
   }else{
     gl.enable(gl.BLEND);
     for(let n=0;n<=1;n++){
       gl.blendFuncSeparate(gl.ONE,n?gl.ONE_MINUS_SRC_COLOR:gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
       draw(u,n);gl.drawArrays(gl.POINTS,0,num)
     }
   }
   return c;
 }
}
