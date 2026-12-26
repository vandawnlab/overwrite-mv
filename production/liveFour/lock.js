// "Free you / lock me". All stages use the same indexed wall cells. The
// shattered triangular prisms are the two opposing shells of the prison.
import {PI,TAU,R,L,s,sat,E,T,rect,spot,line,ring,star,txt,cursor,click,fx,
        floorShade,blue,hot,cream,mono} from '../src/scenes/draw.js';
import {bg,glyphs} from '../src/scenes/signals.js';
import {tendrils} from '../src/scenes/pressure.js';
const {sin,cos,abs,exp,sqrt,min,max,floor,hypot}=Math;
const hit=.689,seal=2.317,crush=3.944,H=405,gate=1147;
const glow='#ff0726',rim='#ff4560',pale='#ffd9b6',ink='#09010c';
const bell=(u,c,w)=>exp(-(((u-c)/w)**2));
const lerp=(a,b,k)=>a.map((v,i)=>L(v,b[i],k));
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const norm=v=>mul(v,1/(hypot(...v)||1));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rotate(v,a,b,c){
 const [x,y,z]=v,X=x*cos(a)+z*sin(a),Z=z*cos(a)-x*sin(a);
 const Y=y*cos(b)-Z*sin(b);
 return [X*cos(c)-Y*sin(c),Y*cos(c)+X*sin(c),Z*cos(b)+y*sin(b)];
}
function outline(g,v){
 g.beginPath();g.moveTo(v[0][0],v[0][1]);
 for(let i=1;i<v.length;i++)g.lineTo(v[i][0],v[i][1]);
 g.closePath();
}
function edge(g,a,b,c,w,o){
 line(g,a[0],a[1],b[0],b[1],c,w,o);
}
function light(g,x,y,r,c,a,yScale=.052){
 T(g,x,y,1,0,a);g.scale(1,yScale);spot(g,0,0,r,c);g.restore();
}
const cells=[];
for(let row=0;row<12;row++)for(let col=0;col<4;col++)for(let tri=0;tri<2;tri++){
 const n=cells.length,seed=113+n*79;
 const map=(n*37+7)%96;
 const layer=floor(map/48),j=floor(map/6)%8,b=floor(map/2)%3;
 const r=i=>R(seed+13*i);
 const corners=[[0,0],[1,0],[1,1],[0,1]];
 const choose=(bit,flip)=>flip?(bit?[1,2,3]:[0,1,3]):(bit?[0,2,3]:[0,1,2]);
 const origin=choose(tri,(row+col)%2).map(i=>{
    const X=col+corners[i][0],Y=row+corners[i][1],key=311*Y+7*X;
    const y=Y*101-61+(R(key+2)-.5)*53;
    const x=gate+(X-2)*44+(R(key)-.5)*(X===0||X===4?7:29)-(y-H)*.079;
    return [x,y,0];
 });
 const dest=choose(map%2,(b+j)%2).map(i=>[j+corners[i][0],b+corners[i][1]]);
 const center=mul(add(add(origin[0],origin[1]),origin[2]),1/3);
 const side=n%2?1:-1;
 cells.push({n,origin,center,dest,layer,j,b,
   start:hit+.000244*abs(center[1]-H)+.037*r(3),
   land:1.80+layer*.32+.15*r(5)+.082*(b===1),
   fling:[side*(103+537*r(1)),.38*(center[1]-H)+(r(8)-.5)*705,180+621*r(7)],
   spin:[side*(1.7+4*r(0)),2*r(9)-1,side*(1+3.9*r(12))],
   shine:r(20),fuse:r(25)});
}
function frame(u){
 const open=s((u-hit)/.79),trap=s((u-1.14)/1.21);
 const fold=s((u-3.27)/.68),fall=fold**1.6;
 const kick=bell(u,hit+.075,.087),clamp=bell(u,seal+.016,.074);
 const x=L(559+99*open+39*trap,960,fold),y=L(462-26*open+9*trap,465,fold);
 const zoom=(1-.067*open-.061*trap+.048*clamp+.093*bell(u,3.38,.21))*(1-fall);
 const pan=(u-2)*.33+.12*sin(1.7*u)+fold*.61;
 const focal=1230+200*trap;
 function project(v){
   const d=focal/(focal-v[2]*zoom);
   return [x+v[0]*d*zoom,y+v[1]*d*zoom,d];
 }
 function cage(layer,j,b){
   const horiz=[.091,1,1,.081][b];
   const a=j*TAU/8+(layer?.2:-.24)+pan*(layer?1:-.49)+fold*1.42;
   const r=horiz*(layer?519:420)*(1-.053*clamp);
   const yy=[-494,-291,280,487][b]*(layer?1.12:1)*(1+.03*clamp);
   return rotate([sin(a)*r,yy,cos(a)*r],0,.106*sin(u*2.1)-.081,
       .051*sin(u*2.13)+fold*.53+(layer?-.052:.044));
 }
 return {u,open,trap,fold,fall,kick,clamp,x,y,zoom,pan,focal,project,cage};
}
function crystals(F){
 const {u,x,y,project,cage,zoom}=F;
 const all=[];
 for(const c of cells){
   const dt=u-c.start;
   const fly=E(dt/.51),home=s((dt-.20)/(c.land-c.start-.20));
   const turn=sin(home*PI);
   const a=c.spin.map(v=>v*fly*(1-home));
   const focus=sub(c.center,[x,y,0]);
   const middle=add(mul(c.fling,fly),focus);
   const points=c.origin.map((p,i)=>{
      const rel=rotate(sub(p,c.center),...a);
      const start=add(middle,rel);
      const end=cage(c.layer,...c.dest[i]);
      // Hold the individual faces apart on their curved flight; close every
      // joint only once the matching rings have reached their final depth.
      const q=lerp(start,end,home);
      q[1]-=turn*(77+188*c.fuse);
      q[0]+=turn*(c.layer?64:-103);
      return q;
   });
   const N=norm(cross(sub(points[1],points[0]),sub(points[2],points[0])));
   const mid=mul(add(add(points[0],points[1]),points[2]),1/3);
   const sz=(.962-.38*turn-.115*fly*(1-home))*(1+.028*F.clamp);
   const triangle=points.map(p=>lerp(mid,p,sz));
   const V=triangle.map(project);
   const dz=N[2]>0?-1:1;
   const thickness=mul(N,dz*(9+6*c.shine));
   const B=triangle.map(v=>project(add(v,thickness)));
   const anchor=project(mid);
   if(zoom<.001)continue;
   all.push({c,N,V,B,mid,anchor,home,fly,d:mid[2]});
 }
 return all.sort((a,b)=>a.d-b.d);
}
let mirror;
function reflection(g){
 if(!mirror)mirror=Object.assign(document.createElement('canvas'),{width:1440,height:810});
 mirror.getContext('2d').drawImage(g.canvas,0,0,1440,810);
}
function glass(g,p,F){
 const {c,N,V,B,anchor,home,fly,d}=p;
 const [x,y,scale]=anchor,far=d<0,flight=fly*(1-home);
 const left=min(...V.map(v=>v[0])),right=max(...V.map(v=>v[0]));
 const top=min(...V.map(v=>v[1])),bottom=max(...V.map(v=>v[1]));
 if(right<0||left>1920||top>1080||bottom<0)return;
 const spec=abs(N[0]*.38+N[1]*.55+N[2]*.74)**9;
 const shimmer=bell(F.u,c.land+.025,.094)+bell(F.u,c.start,.054);
 const alpha=(.75+.25*flight)*(.66+.34*scale)*(far?.67:1);
 const w=min(2.6,scale)*(.38+.62*F.zoom);
 g.save();g.globalAlpha*=min(1,alpha);
 for(let i=0;i<3;i++){
   const j=(i+1)%3,A=V[i],Z=V[j];
   const turn=(Z[0]-A[0])*(B[i][1]-A[1])-(Z[1]-A[1])*(B[i][0]-A[0]);
   const signed=(V[1][0]-V[0][0])*(V[2][1]-V[0][1])-(V[1][1]-V[0][1])*(V[2][0]-V[0][0]);
   if(turn*signed>=0)continue;
   outline(g,[A,Z,B[j],B[i]]);
   g.fillStyle=i===1?'#450319':'#80001d';
   g.globalAlpha*=.75;g.fill();g.globalAlpha/=.75;
   edge(g,B[i],B[j],glow,1.45*w,.88);
 }
 const shade=g.createLinearGradient(left,top,right,bottom+1);
 const clearFace=home>.6&&d>0&&c.b===1;
 shade.addColorStop(0,'#ffabb3');
 shade.addColorStop(.09,'#fe0b2c');
 shade.addColorStop(.38,'#730228');
 shade.addColorStop(.62,'#25041a');
 shade.addColorStop(.90,'#dc0320');
 shade.addColorStop(1,'#ff5c4f');
 outline(g,V);
 if(clearFace&&mirror&&F.fold<.97){
   // Refract a displaced copy of the scene inside each front facet.
   g.save();g.clip();g.globalAlpha*=.25;
   g.drawImage(mirror,9*N[0]+3*F.clamp,8*N[1],1920,1080);g.restore();
 }
 g.save();g.globalAlpha*=clearFace?.078+.086*spec:.27+.28*(1-home)+.18*spec;
 g.fillStyle=shade;g.fill();g.restore();
 const luster=lerp(V[0],V[2],.12+c.shine*.18);
 outline(g,[V[0],V[1],luster]);
 g.save();g.globalAlpha*=(.1+.31*spec+.25*shimmer)*(clearFace?.21:1);
 g.fillStyle='#ffbaac';g.fill();g.restore();
 for(let i=0;i<3;i++){
   const a=V[i],b=V[(i+1)%3];
   const shine=(.38+.51*spec+.53*shimmer)*(clearFace?.51:1);
   edge(g,a,b,'#ff0025',w*5.7,.17+.11*shimmer);
   edge(g,a,b,c.layer?'#ff2743':'#fd0b2a',w*1.7,shine+.27);
   edge(g,a,lerp(a,b,.28+.46*c.shine),i===1?pale:'#ff9b96',w*.87,shine);
 }
 if(shimmer>.45&&c.n%4===1)star(g,V[0][0],V[0][1],14*scale*shimmer,pale,.95);
 g.restore();
}
// A jagged horizon replaces the solid wall after the breach. The gold sky
// briefly pours in, then the wakes of the two worlds pull apart.
function divide(y,F){
 const dy=y-H;
 const aperture=bell(F.u,1.146,.41)*exp(-((dy*dy)/114300));
 return gate-dy*.079+141*F.trap-163*aperture+792*s(F.fold*1.62)
      +F.open*(22*sin(y*.014-2.2*F.u)+9*cos(y*.061+F.u*3));
}
function worlds(g,t,F){
 const {u,x,y,fold,open,trap,zoom}=F;
 bg(g,t,-230,1);
 rect(g,0,0,1920,1080,'#06010b',.54+.38*fold);
 spot(g,x,y,835*zoom,'#72051f',.64);
 T(g,x,y,zoom,.038*F.pan,.72);
 for(let i=0;i<58;i++){
   const a=i*TAU/58+.13*F.pan,r=420+408*R(i+135);
   line(g,cos(a)*r,sin(a)*r,cos(a)*1431,sin(a)*1431,i%2?glow:rim,.44+R(i),.174);
 }
 for(let i=0;i<4;i++){
   const r=357+i*88+26*sin(u*.42+i);
   ring(g,0,0,r,rim,1.2,.25);
   ring(g,0,0,r+4,rim,2,.33,i+u*.22,i+u*.22+1.57);
   for(let j=0;j<40;j++){
     const a=TAU*j/40+i+u*.084;
     line(g,cos(a)*r,sin(a)*r,cos(a)*(r+11),sin(a)*(r+11),rim,1.6,.44);
   }
 }
 g.restore();
 if(fold<.94){
   T(g);
   g.beginPath();g.moveTo(1970,-40);
   for(let yy=-40;yy<=1120;yy+=8)g.lineTo(divide(yy,F),yy);
   g.lineTo(1970,1120);g.closePath();g.clip();
   T(g,1480,432,1.076-.06*open+.022*trap);
   g.translate(-1480,-432);
   window.land(g,t,.45+.21*open,.8-.94*open-.3*trap);
   g.restore();
   const glowSky=g.createLinearGradient(1100,0,1785,0);
   glowSky.addColorStop(0,'#ffc2bccc');glowSky.addColorStop(.42,'#ffddd42d');glowSky.addColorStop(1,'#42265000');
   rect(g,700,0,1250,1080,glowSky,.86*bell(u,1.16,.6));
   g.restore();
 }
 T(g,0,0,1,0,.37+.5*trap);
 g.beginPath();
 for(let yy=-32;yy<=1122;yy+=8)g.lineTo(divide(yy,F),yy);
 for(const [w,col] of [[35,'#ff041424'],[8,'#ff082a67'],[2,'#ffa09e']]){
   g.lineWidth=w;g.strokeStyle=col;g.stroke();
 }
 g.restore();
}
function pointer(F,age=0){
 const u=F.u-age;
 const a=s((u+.052)/(hit+.052)),b=E((u-hit)/.96),c=s((u-1.42)/2.44);
 return [619+(gate-619)*a+574*b+77*c,
         479-(479-H)*a-112*sin(a*PI)-81*b-87*sin(PI*b)+81*c+13*sin(c*TAU)];
}
function escapeTrail(g,F){
 const u=F.u;
 if(u>2.4)return;
 const [X,Y]=pointer(F);
 const grad=g.createLinearGradient(X-480,Y,X,Y);
 grad.addColorStop(0,'#72e0ff00');grad.addColorStop(.71,'#a3f1ff81');grad.addColorStop(1,'#fff5da');
 T(g,0,0,1,0,1-s((u-1.32)/.75));
 for(let j=0;j<3;j++){
   g.beginPath();
   for(let i=0;i<=55;i++){
     const age=.009*i,[x,y]=pointer(F,age);
     g.lineTo(x,y+sin(age*8+u*3)*age*(j-1)*44);
   }
   g.lineWidth=j===1?3.7:1.12;g.strokeStyle=grad;g.stroke();
 }
 for(let i=0;i<69;i++){
   const age=R(i+17)*.58,[x,y]=pointer(F,age);
   ring(g,x+age*78*(R(i)-.5),y+age*110*(R(i+2)-.5),.97+R(i*31)*2.78,blue,0,.67-age);
 }
 spot(g,X,Y,125,blue,.5);g.restore();
}
// Charred rose-gold code travels in the opposite direction to the blue trail.
function counterflow(g,F){
 const {u,zoom,open,x,y,fall}=F;
 if(!open||fall>.99)return;
 T(g,x,y,zoom,0,open*(1-fall));
 const flow=(k,a,b)=>[1030-1280*k+126*k*sin(PI*k),
    a*(96+252*sin(PI*k))+(b-.5)*180+91*sin(4*k+u*1.35+b)];
 for(let i=0;i<260;i++){
   const n=R(i*7+221),top=i%2===0?1:-1;
   const k=(R(i)+(u-hit)*(.72+.58*n))%1;
   const alpha=sin(k*PI)*(.22+.65*n);
   const v=flow(k,top,n),w=flow(k-.006-.024*n,top,n);
   if(i%6===0){
     T(g,...v,.59+.5*n,Math.atan2(w[1]-v[1],w[0]-v[0]),alpha);
     txt(g,i%3===0?'0'+(i%17).toString(16):'1',0,0,16,i%4?rim:'#ff9d7b',mono,700);
     g.restore();
   }else{
     edge(g,v,w,i%3?glow:rim,.6+n*1.73,alpha);
     ring(g,v[0],v[1],.56+n*1.68,pale,0,alpha*.81);
   }
 }
 g.restore();
}
function subject(F){
 const scale=(.846-.089*F.open-.057*F.trap)*F.zoom;
 const x=F.x-679*scale,y=F.y-465*scale;
 return {x,y,scale,ex:x+814*scale,ey:y+185*scale};
}
function character(g,t,F,art){
 const {x,y,scale,ex,ey}=subject(F);
 if(scale<.006)return;
 const phase=s((F.u-1.138)/2.17),scan=-94+1504*phase;
 const back=(t>=188.43&&t<189.56&&window.cyLive?.(8,t))||art;
 spot(g,ex,ey,420*scale,'#ff2354',.32);
 T(g,x,y,scale,0,1-F.fall**2);
 const edge=yy=>scan+45*sin(yy*.019+F.u*2)+22*sin(yy*.038+1.3)
                    +29*(R(floor(yy/11)+13)-.5)-138*bell(yy,193,138);
 if(phase<=0)g.drawImage(back,0,0,1254,1254);
 else{
   const gl=glyphs(art,'red');
   const border=new Path2D();border.moveTo(-15,-10);
   for(let yy=-10;yy<=1270;yy+=7)border.lineTo(edge(yy),yy);
   border.lineTo(-15,1270);border.closePath();
   const inv=new Path2D(border);inv.rect(-16,-13,1460,1300);
   g.save();g.clip(inv,'evenodd');g.drawImage(back,0,0,1254,1254);g.restore();
   g.save();g.clip(border);
   g.globalAlpha*=.46-.36*phase;g.drawImage(art,0,0,1254,1254);
   g.restore();
   // Keep the closed lashes just under the final rows of red type.
   if(phase>.52){
     g.save();g.clip(border);
     g.globalAlpha*=.047*s((phase-.52)/.26);
     for(let r=170;r>=70;r-=20){
       g.beginPath();g.ellipse(806,184,r,r*.93,0,0,TAU);g.clip();
       g.drawImage(art,0,0,1254,1254);
     }
     g.restore();
   }
   g.save();g.clip(border);
   // The silhouette and the symbol grid share the original portrait UVs.
   g.drawImage(gl,0,0,1254,1254);
   g.globalCompositeOperation='lighter';
   g.globalAlpha*=.37+.45*phase;
   g.drawImage(gl,0,0,1254,1254);g.restore();
   for(let i=0;i<110;i++){
     const yy=1050*R(30*i),X=edge(yy)-13;
     if(X<2||X>1231)continue;
     const a=R(i*719),w=3+46*a;
     const left=max(0,X-w),span=X-left,dy=(R(i*98)-.5)*13;
     g.drawImage(gl,left*2380/1254,yy*1344/1254,span*2380/1254,10,left-44*a,yy+dy,span*1.74,10);
   }
   for(let i=0;i<158;i++){
     const p=(R(i*13)+F.u*.94)%1;
     const yy=R(i*101)*960,xx=edge(yy)-196*p;
     if(xx<5||xx>1210)continue;
     const a=sin(p*PI)*sin(PI*phase);
     line(g,xx,yy,xx+4+R(i+12)*31,yy,i%7?pale:rim,1.4+.9*R(i),a*.84);
   }
 }
 g.restore();
}
function seam(g,F){
 const u=F.u,charge=s((u-.12)/.56),a=1-s((u-hit)/.181);
 if(a<=0)return;
 T(g,gate,H,1,.079,a);
 for(const x of [-90,0,90]){
   line(g,x,-630,x,780,'#fd0024',12,.31);
   line(g,x,-630,x,780,x===0?cream:rim,x===0?3:1.6,.82);
   for(let i=-8;i<10;i++){
     const y=i*78;
     line(g,x-4,y,x+4,y,pale,1.5,.86);
     if(x&&i%2===0)star(g,x,y,9,pale,.86);
   }
 }
 spot(g,0,0,161,glow,.46+.34*charge);
 for(let i=0;i<2;i++){
   T(g,0,0,i?.69:1,PI/4+(i?-1:1)*charge*PI/2);
   g.strokeStyle=i?cream:rim;g.lineWidth=i?2.5:4;
   g.strokeRect(-53,-53,106,106);g.restore();
 }
 star(g,0,0,19+24*charge,cream);
 g.restore();
}
// Two articulated collars ratchet together on the word "trapped".
function collars(g,F,front){
 const {u,cage,project,zoom}=F;
 const k=s((u-1.55)/.82);
 if(!k||zoom<.03)return;
 T(g,0,0,1,0,k);
 for(let b=1;b<=2;b++){
   for(let i=0;i<8;i++){
     const p=cage(1,i,b),q=cage(1,i+1,b);
     if(((p[2]+q[2])>0)!==front)continue;
     const A=project(p),B=project(q);
     const C=lerp(A,B,.5);
     for(const end of [A,B]){
       const tail=lerp(end,C,k);
       edge(g,end,tail,'#410010',10*zoom,1);
       edge(g,end,tail,glow,6*zoom,.96);
       edge(g,end,tail,pale,1.6*zoom,.8);
       for(let j=1;j<10;j++){
         const a=lerp(end,tail,j/10);
         line(g,a[0],a[1],a[0],a[1]+(b===1?-1:1)*(j%3?6:14)*zoom,rim,1,.81);
       }
     }
     T(g,C[0],C[1],zoom*k,PI/4);
     rect(g,-10,-10,20,20,'#350013');g.strokeStyle=rim;g.lineWidth=2.8;
     g.strokeRect(-11,-11,22,22);rect(g,-4,-4,8,8,pale);g.restore();
     const h=17+23*bell(u,seal,.094);
     spot(g,A[0],A[1],h*2*zoom,glow,.69);
     star(g,A[0],A[1],h*zoom,pale,.94);
   }
 }
 g.restore();
}
function spray(g,F){
 const {u,open,fall,project,x,y}=F;
 if(u<hit)return;
 for(let i=0;i<211;i++){
   const id=i*311,j=n=>R(id+43*n);
   const q=(u-hit-.16*j(1))/(.36+.56*j(2));
   if(q<0||q>1)continue;
   const a=TAU*j(3),r=(90+510*j(4))*E(q),z=915*q*j(5);
   const v=[gate-x+r*cos(a),H-y+r*sin(a)+q*q*195,z];
   const [X,Y,k]=project(v);
   const f=(1-q*q)*k;
   line(g,X,Y,X-f*13*cos(a),Y-f*13*sin(a),i%3?rim:blue,k*.96,1-q);
   if(i%7===0)star(g,X,Y,11*f,i%3?pale:cream,1-q,a);
 }
 // Large out-of-focus flakes fly past the lens, followed by a return flow.
 for(let i=0;i<30;i++){
   const id=i*509,j=n=>R(id+53*n),late=i>14;
   const q=(u-(late?1.75:hit)-j(4)*(late?1.25:.34))/(.64+.51*j(3));
   if(q<=0||q>=1)continue;
   const a=(i%2?1:-1)*(j(6)*.78+.41)+(i%4>1?0:PI);
   const r=late?557+q*141:q*428;
   const v=[(late?0:gate-x)+r*cos(a),(late?0:H-y)+r*sin(a),q*(late?809:1009)];
   const [X,Y,k]=project(v),size=(15+29*j(7))*k;
   T(g,X,Y,size/42,a+q*3,open*sin(q*PI)*.76*(1-fall));
   g.scale(.29+.61*abs(cos(q*8+j(8))),1);
   const pts=[[-17,-37],[9,-8],[8,46],[-13,7]];
   outline(g,pts);g.fillStyle='#7f021a';g.fill();
   outline(g,[pts[0],pts[1],pts[2]]);g.fillStyle='#ff3851';g.fill();
   edge(g,pts[0],pts[1],cream,2,.97);edge(g,pts[0],pts[2],rim,3,.9);
   g.restore();
 }
}
let glintLayer;
function foreground(g,F,parts){
 const {ex,ey,scale}=subject(F);
 if(!glintLayer)glintLayer=document.createElement('canvas');
 const w=g.canvas.width,h=g.canvas.height;
 if(glintLayer.width!==w||glintLayer.height!==h){
   glintLayer.width=w;glintLayer.height=h;
 }
 const a=glintLayer.getContext('2d');
 a.setTransform(w/1920,0,0,h/1080,0,0);
 a.clearRect(0,0,1920,1080);
 a.lineJoin='round';
 for(const p of parts)if(p.d>=0)glass(a,p,F);
 collars(a,F,true);spray(a,F);
 // The front faces pass behind the eyes even when the camera orbits.
 a.globalCompositeOperation='destination-out';
 if(scale>.07){
   const hole=a.createRadialGradient(ex,ey,87*scale,ex,ey,263*scale);
   hole.addColorStop(0,'#000');hole.addColorStop(.34,'#000e');hole.addColorStop(1,'#0000');
   rect(a,0,0,1920,1080,hole);
 }
 a.globalCompositeOperation='source-over';
 g.drawImage(glintLayer,0,0,1920,1080);
}
function pulse(g,x,y,u,color,boost){
 if(u<0||u>.53)return;
 const q=u/.53,amp=(1-q)**2;
 T(g,x,y,boost,0,amp);
 spot(g,0,0,275,color,.75);
 light(g,0,0,608,color,1,.059);
 light(g,0,0,418,cream,.94,.016);
 star(g,0,0,76*(1-q),cream,.97);
 for(let j=0;j<3;j++){
   const r=5+E(q)*(403+j*31);
   ring(g,0,0,r,j===1?cream:color,j===1?1.48:3,.8,0,TAU,r*.85);
 }
 g.restore();
}
function command(g,F){
 const {u,x,fold}=F;
 const lock=E((u-1.31)/.28),release=1-s((u-1.102)/.18);
 const a=max(lock,release)*(1-s((u-3.289)/.35));
 if(a<.002)return;
 const color=lock?rim:blue;
 const press=bell(u,seal,.076);
 T(g,x,783-34*fold,.98+.051*press+.043*(1-a),0,a);
 const alpha=g.createLinearGradient(-339,0,339,0);
 alpha.addColorStop(0,'#08010e00');alpha.addColorStop(.19,'#08010ef3');
 alpha.addColorStop(.81,'#08010ef3');alpha.addColorStop(1,'#08010e00');
 rect(g,-339,-56,678,112,alpha);
 for(const i of [-1,1]){
   const X=i*(239+125*(1-a));
   line(g,X,-33,X,33,color,3,.96);
   line(g,X,-33,X-i*76,-33,color,1.5,.69);
   line(g,X,33,X-i*76,33,color,1.5,.69);
   line(g,X+6*i,0,X+126*i,0,color,1.2,.52);
   star(g,X,0,14+6*press,color);
 }
 light(g,0,44,262,color,.51,.031);
 txt(g,lock?'lock( me )':'free( you )',0,-2,55,lock?'#ff4657':blue,mono,800,'center',1,.8);
 g.restore();
}
export function free(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-188.43),F=frame(u);
 const {x,y,kick,clamp,fold,zoom}=F;
 const end=bell(u,crush,.063);
 fx(ctx,f,.24+.34*F.trap,.064*f.beatPulse+.48*kick+.42*clamp+.28*end);
 ctx.fx.glow=.27+.09*f.beatPulse+.18*kick;
 ctx.fx.vignette=.57+.31*fold;
 ctx.fx.rays=.05+.11*kick+.11*clamp+.19*end;
 ctx.fx.raysAt=kick>.38?[gate,H]:[x,y];ctx.fx.zoomBlur=.008*kick+.018*clamp+.042*fold;
 worlds(g,t,F);
 if(zoom>.003){
   // Tendrils advance from behind her; keep Paradise clear beyond the seam.
   T(g,0,0,1,0,.94-.78*fold);
   g.beginPath();g.moveTo(-40,-40);
   for(let yy=-40;yy<=1120;yy+=8)g.lineTo(divide(yy,F)-3,yy);
   g.lineTo(-40,1120);g.closePath();g.clip();
   g.translate(x,y);g.scale(zoom,zoom);g.translate(-x,-y);
   tendrils(g,t,x,y,.69+.29*F.trap,125);
   g.restore();
   counterflow(g,F);
   const parts=crystals(F);
   for(const p of parts)if(p.d<0)glass(g,p,F);
   collars(g,F,false);
   character(g,t,F,env.art.back);
   if(u>1.175)reflection(g);
   foreground(g,F,parts);
   seam(g,F);
 }
 pulse(g,gate,H,u-hit,blue,1);
 pulse(g,x,y+237,u-seal,glow,1.02);
 if(fold>.02){
   for(let i=0;i<112;i++){
     const a=TAU*R(i),r=(105+831*R(43*i))*(1-F.fall);
     line(g,x+r*cos(a),y+r*sin(a),x+1.6*r*cos(a),y+1.6*r*sin(a),i%7?glow:cream,.7+R(31*i),.44*sin(fold*PI));
   }
   light(g,x,y,610*end,glow,.85);spot(g,x,y,85,glow,.69);
   star(g,x,y,14+53*end,cream,1,.3*fold);
 }
 command(g,F);
 escapeTrail(g,F);
 const [px,py]=pointer(F);
 click(g,gate,H,u-hit,1,blue);cursor(g,px,py,'YOU',blue,1.13-.13*F.open,.18*F.trap);
 floorShade(g,.96);
}
