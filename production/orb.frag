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
