import {camera,project,tesseract} from './hypercube.js';
// Extrusion of a private constellation. Timing uses the original vocal and drum onsets.
import {TAU,cream,pink,blue,mono,serif,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,star,txt,click,cursor,fx,floorShade} from './draw.js';
const ice='#76ecff',blush='#ff87cb',white='#fff8f6',lila='#ae98ff',iris='#6155fe';
const ease=(v,a,b)=>s((v-a)/(b-a));
const blast=(v,c,w)=>exp(-(((v-c)/w)**2));
const trail=(t,c,w)=>t<c?0:exp(-(t-c)/w);
const fmod=x=>x-floor(x);
const order=[blush,'#efb1ff','#b8b6ff','#90dfff',ice];
const X0=971,Y0=350,TO=29.752,PULL=31.14,HIT=31.244,SET=32.637;
function flare(g,x,y,w,h,col,alpha,rot=0){
 if(alpha<.001)return;
 T(g,x,y,1,rot,alpha);g.scale(1,h/w);spot(g,0,0,w,col);g.restore()
}
function aster(g,x,y,r,c,k=1){
 spot(g,x,y,r*3.4,c,.45*k);
 star(g,x,y,r*1.24,c,k,.06);
 star(g,x,y,r*.84,white,k,.06);
 ring(g,x,y,r*.29,white,0,k)
}
let heroSurface;
function foreground(image){
 if(heroSurface)return heroSurface;
 // Feather only the lower boundary of the cutout so nothing darkens the background.
 heroSurface=document.createElement('canvas');heroSurface.width=image.width;heroSurface.height=image.height;
 const h=heroSurface.getContext('2d');h.drawImage(image,0,0);
 h.globalCompositeOperation='destination-in';
 let fade=h.createLinearGradient(0,587,0,936);
 fade.addColorStop(0,'#ffffff');fade.addColorStop(.43,'#ffffffea');fade.addColorStop(.82,'#ffffff30');fade.addColorStop(1,'#ffffff00');
 h.fillStyle=fade; h.fillRect(0,0,image.width,image.height);
 return heroSurface;
}
function hand(g,env,t){
 if(t>32.218)return;
 const open=ease(t,TO,30.98),leave=ease(t,31.82,32.218),b=blast(t,HIT,.115);
 const z=.868+.053*open+.283*leave;
 const x=X0-452*leave,y=Y0+8*open-25*leave;
 T(g,x,y,z,0,1-leave);
 T(g,-808,96,1,t*.093);
 const halo=g.createLinearGradient(-80,-470,30,410);
 halo.addColorStop(0,'#fac6ac');halo.addColorStop(.36,'#d875b7');halo.addColorStop(1,'#533285');
 ring(g,0,0,440,halo,0,.22);
 for(let c=0;c<3;c++){
  ring(g,0,0,435+c*13,cream,1.5,.4);
  ring(g,0,0,435+c*13,pink,2.7,.75,c*2.1,c*2.1+1.47)
 }
 for(let i=0;i<96;i++){
  g.rotate(TAU/96);let m=i%8===0;
  line(g,0,-465,0,m?-493:-475,m?cream:pink,m?2:1,.54);
  if(m)star(g,0,-449,10,cream,.9)
 }
 g.restore();
 g.drawImage(foreground(env.art.hand),-1664,-319);
 g.globalCompositeOperation='screen';
 spot(g,0,0,235,ice,.28+b*.35);
 spot(g,-50,52,116,pink,.37);
 g.restore();

 if(leave<.98){
  T(g,0,0,1,0,1-leave);
  const r=21+17*blast(t,29.8,.18)+9*blast(t,30.23,.1);
  aster(g,x,y,r,ice);
  flare(g,x,y,156,3,ice,.7);
  for(let i=0;i<31;i++){
   let k=fmod(R(i*2.7)+t*.35),p=R(i*17)*TAU,dist=k*119;
   star(g,x+dist*cos(p),y+dist*sin(p),2+3*R(i*11),i%2?pink:ice,sin(PI*k)*.81,t*.19)
  }
  g.restore()
 }
}
function sky(g,t,cx,cy,burst,warp,collapse,vol,f){
 rect(g,0,0,1920,1080,'#06061b');
 const cold=ease(t,HIT,SET);
 spot(g,236,468,1240,'#5e2a61',.63-.37*cold);
 spot(g,cx+204,cy-52,1280,'#2e316e',.58);
 spot(g,cx-170,cy+80,860,'#562365',.48-.25*collapse);
 spot(g,cx+210,cy,765,'#136892',.32*cold);
 spot(g,cx-274,cy+64,620,'#af397d',.32*cold);
 const advance=(t-TO)*.052+.85*ease(t,31.15,31.95)+.47*ease(t,32.15,32.72)+.10*ease(t,32.78,33.31);
 const energy=.8*warp+.66*burst;
 for(let i=1;i<=710;i++){
  const a=TAU*R(13.17*i)+vol*.14,rad=1.04-fmod(R(i*.015)+advance*(.44+.78*R(i*.373)));
  const rr=(13+655*R(i*3.45))/(rad+.11)*(1-.15*collapse),x=cx+cos(a)*rr*1.56,y=cy+sin(a)*rr;
  if(x<-140||x>2060||y<-100||y>1180)continue;
  const z=sat(1-rad),A=(.4+.43*R(2*i)+.15*sin(i+t*2.47))*ease(z,-.06,.27)*(.35+.65*z);
  const col=i%6<2?lila:i%6<4?white:i%6===4?pink:ice;
  const w=.53+z*z*1.6;
  if(energy>.02){
    let p=(.016+.25*pow(z,3))*energy;
    line(g,x,y,L(x,cx,p),L(y,cy,p),col,w*.82,A*min(1,energy*2.6))
  }
  if(i%17===0)star(g,x,y,w*3.68,col,A,.2);
  else ring(g,x,y,w,col,0,A)
 }
 T(g,cx,cy,1,-.254+.1*cold,.45+.35*cold);
 g.globalCompositeOperation='screen';
 for(let i=0;i<6;i++){
   const off=R(i)*62;
   flare(g,0,20,1400+off*4,55+off,i%2?iris:'#ad518d',.09)
 }
 for(let i=0;i<360;i++){
   const x=2300*R(i*14.69)-1150+32*vol;
   const y=(R(i*6)+R(i*.59)+R(i*.341)-1.5)*136+23*sin(x*.006+t*.53);
   ring(g,x,y,.66+R(i*7.13),x<0?pink:ice,0,(.16+.4*R(i*.613))*(.7+.3*sin(t+i)))
 }
 g.restore()
}
function wavefront(g,t,x,y,start,col,k=1){
 const age=t-start;
 if(age<0||age>.91)return;
 const q=age/.91,p=1-pow(1-q,2.06),r=12+1256*p*k;
 T(g,x,y,1,-.105,(1-q)**2);
 g.globalCompositeOperation='screen';
 ring(g,0,0,r,col,3.5,.83,0,TAU,r*.78);
 ring(g,0,0,r*1.008,col,17,.13,0,TAU,r*.788);
 ring(g,0,0,r*.94,white,1.25,.49,0,TAU,r*.74);
 for(let j=1;j<95;j++){
  const a=R(j*.885)*TAU,z=.24+R(j*.51),v=r*z;
  const len=8+k*(58+133*R(j*8.9))*(1-q),dx=cos(a),dy=sin(a)*.8;
  const c=j%2===0?col:cream;
  line(g,dx*v,dy*v,dx*(v-len),dy*(v-len),c,1+2.7*R(j*5.4),.71);
  if(j%7===0)star(g,dx*v,dy*v,5+R(j)*12,c,.87,a)
 }
 g.restore()
}

function prism(g,c,t){
 const h=c.release,cloud=[],at=(a,b,d)=>cloud[a*25+b*5+d];
 
 const cx=c.x,cy=c.y;
 const settle=ease(t,31.47,31.75),press=blast(t,SET+.014,.089);
 const drag=1-ease(t,PULL,31.47);
 const prev=camera(t-.023);
 // All twenty-five stars trace independent paths out of her finger.
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let d=0;d<5;d++){
  const p=project(c,(a-2)/2,(b-2)/2,(d-2)/2);
  const time=t-29.772-a*.084-.044*abs(b-2)-R(b*15+a*3)*.047;
  const m=s(time/.532), k=sin(PI*m);
  const x=L(X0,p[0],m),y=L(Y0,p[1],m)-k*(92+74*R(b*11+a));
  const alpha=d===2?1:ease(t,HIT+.011*abs(d-2),HIT+.14+.02*abs(d-2));
  cloud.push({x,y,z:p[2],w:p[3],a,b,d,alpha:alpha*ease(time,0,.106),born:m});
  if(d===2&&time>0&&time<.582){
    let x1=x,y1=y;
    for(let i=1;i<=16;i++){
     const q=s((time-i*.01)/.532),X=L(X0,p[0],q),Y=L(Y0,p[1],q)-sin(PI*q)*(92+74*R(b*11+a));
     line(g,x1,y1,X,Y,b%2?pink:ice,(17-i)*.208,(17-i)*.037);
     x1=X;y1=Y
    }
  }
 }
 const steps=[25,5,1];
 // Five translucent, independently lit planes disclose the depth before the edges lock.
 const panels=[];
 for(let d=0;d<5;d++){
  const corners=[at(0,0,d),at(4,0,d),at(4,4,d),at(0,4,d)];
  panels.push({q:corners,c:order[d],op:(.095+.105*c.load)*corners[0].alpha*(1-.73*settle)*ease(t,30.45,30.98),
    depth:corners.reduce((p,n)=>p+n.w,0)})
 }
 for(let a of [0,4])for(let cross of [false,true]){
   const q=cross?[at(a,0,0),at(a,4,0),at(a,4,4),at(a,0,4)]:
                     [at(0,a,0),at(4,a,0),at(4,a,4),at(0,a,4)];
   panels.push({q,c:cross?(a===0?blush:ice):(a===0?lila:'#635dff'),op:(.08+.136*settle)*h,depth:q.reduce((p,n)=>p+n.w,0)})
 }
 panels.sort((a,b)=>b.depth-a.depth);
 for(const {q,c:color,op,depth} of panels){
   if(op<.004)continue;
   T(g,0,0,1,0,op*(depth>0?.53:1));
   let a=q[0],b=q[2], grad=g.createLinearGradient(a.x,a.y,b.x,b.y);
   grad.addColorStop(0,color);grad.addColorStop(.39,color+'44');grad.addColorStop(.6,white+'33');grad.addColorStop(1,color);
   g.fillStyle=grad; g.beginPath();for(let p of q)g.lineTo(p.x,p.y);g.closePath();g.fill();
   g.restore()
 }
 // The centre star is carried forward from the conversation.
 if(t>30.08){
  const e=ease(t,30.08,30.63);
  T(g,cx,cy,1,0,e);g.globalCompositeOperation='screen';
  const r=15+32*c.squeeze+17*press+8*h;
  spot(g,0,0,181+96*h,iris,.49);
  spot(g,0,0,r*3.7,pink,.56);
  flare(g,0,0,r*6,6,ice,.73);
  star(g,0,0,1.9*r,ice,.5+.3*h,.48*t);
  star(g,0,0,r,white,.96);
  g.restore()
 }
 // Outer edges have a white core. Secondary strands and receding planes stay transparent.
 const edgeTime=ease(t,30.342,30.95);
 for(let i=0;i<125;i++){
   const p=cloud[i],ix=[p.a,p.b,p.d];
   if(p.alpha<.001)continue;
   for(let axis=0;axis<3;axis++){
     if(ix[axis]===4)continue;
     const n=cloud[i+steps[axis]];
     const walls=ix.filter((v,j)=>j!==axis&&(v===0||v===4)).length;
     let hard=walls===2, face=walls===1;
     const rail=axis===2, side=ix[1-axis]===0||ix[1-axis]===4;
     if(!rail&&p.d===2&&side&&h<.46)hard=true;
     const z=sat(.51-.185*(p.w+n.w)),intensity=(.41+.59*z);
     let active=min(p.alpha,n.alpha)*min(p.born,n.born)*edgeTime;
     if(rail)active*=h;
     const col=rail?lila:order[p.d];
     if(hard){
       let A=active*intensity;
       line(g,p.x,p.y,n.x,n.y,col,19*p.z,.098*A);
       line(g,p.x,p.y,n.x,n.y,col,7*p.z,.58*A);
       line(g,p.x,p.y,n.x,n.y,white,(1.51+1.05*z+1.84*press)*p.z,A);
     }else{
       const panel=side&&!rail?c.load:0;
       const cascade=blast(t,HIT+.15+p.d*.085,.058)+blast(t,SET+.07+(4-p.d)*.059,.047);
       if(!rail&&cascade>.01)line(g,p.x,p.y,n.x,n.y,col,3.8*p.z,.51*active*cascade);
       const A=active*(face?.26+.32*z:.117+.13*z);
       line(g,p.x,p.y,n.x,n.y,col,(face?1.76:1.13)*p.z+1.98*panel,A*(.75+.7*panel));
     }
   }
 }
 // The glints on the twelve outside rails ripple away from the selected vertex.
 if(t>PULL){
  T(g);g.globalCompositeOperation='screen';
  for(let i=0;i<3;i++)for(let a of [0,4])for(let b of [0,4]){
    const from=i===0?[4,a,b]:i===1?[a,0,b]:[a,b,0];
    const to=from.slice();to[i]=4-to[i];
    const l=at(...from),q=at(...to);
    const v=fmod((t-HIT+.9)*1.43+R(i*17+a*77+b)*.375);
    const x=L(l.x,q.x,v),y=L(l.y,q.y,v);
    line(g,x,y,L(l.x,q.x,max(v-.164,0)),L(l.y,q.y,max(v-.164,0)),white,4,h*.59);
    aster(g,x,y,7.3,order[a],.88*h)
  }
  g.restore()
 }
 for(let p of cloud.slice().sort((a,b)=>b.w-a.w)){
   if(p.alpha<.002)continue;
   const {x,y,z,w,a,b,d}=p;
   const edge=(a===0||a===4)+(b===0||b===4)+(d===0||d===4);
   const big=edge===3||(d===2&&edge===2&&h<.35);
   const ignite=blast(t,30.255+a*.084+.044*abs(b-2),.079);
   let strength=p.alpha*(.76-.22*w)*(edge===0?.5:1);
   if(h<.6)strength=p.alpha*(.97-.22*w);
   const r=z*((big?10.3:edge===2?6:4.2)+3*drag+ignite*5.6+press*2);
   const col=h<.11?(a%2?pink:ice):order[d];
   if(h>0&&t<32.74){
    const [xw,yw]=project(prev,(a-2)/2,(b-2)/2,(d-2)/2);
    line(g,xw,yw,x,y,col,r*.68,.37*sat(strength))
   }
   spot(g,x,y,r*3.45,col,.56*sat(strength));
   ring(g,x,y,r,col,0,strength);
   ring(g,x,y,r*.57,white,0,strength);
   if(big||ignite>.12||drag>.1)aster(g,x,y,r*(big?1.93:1+.3*ignite),col,sat(strength));
   if(big)ring(g,x,y,r*1.5,white,1.65,strength*.85)
 }
 const corner=at(4,0,2),tip=at(4,0,0);
 const wait=ease(t,30.13,31.09),fly=ease(t,31.32,31.638);
 const xx=L(1637,L(corner.x,tip.x,h),wait), yy=L(727,L(corner.y,tip.y,h),wait)-81*sin(PI*wait);
 if(wait>.69){
  const p=(wait-.69)/.31; ring(g,xx,yy,18+59*(1-p),ice,2,p*(1-fly));
 }
 click(g,corner.x,corner.y,t-PULL,1.1);
 cursor(g,xx,yy,'YOU',blue,1+.17*blast(t,PULL,.136),-.33*h,1-fly);
}

function captions(g,c,t){
 const vanish=1-ease(t,31.11,31.348);
 const a=E((t-29.81)/.56)*vanish;
 if(a>.001){
  txt(g,'grid(5, 5)',1340,103,28,blue,mono,650,'center',a,1.8);
  let end=E((t-30.16)/.6);
  for(let d of [-1,1]){
   line(g,1340+d*131,104,1340+d*(132+end*109),104,blue,1.4,a*.78);
   star(g,1340+d*(132+end*109),104,8,cream,a)
  }
  txt(g,'POINTS',1342,793+21*(1-a),103,cream,serif,900,'center',a,7);
 }
 const active=ease(t,31.266,31.44)*(1-ease(t,32.435,32.61));
 const z=ease(t,31.961,32.083),prev=1-ease(t,31.955,32.013),next=ease(t,32.013,32.083);
 if(active>.001){
   const x=L(1320,960,c.shift),y=823;
   T(g,x,y,1,0,active);
   flare(g,0,0,436,78,'#11091c',.84);
   for(const sign of [-1,1]){
    const col=sign>0?blue:pink;
    line(g,sign*218,0,sign*301,0,col,1.44,.79);
    star(g,sign*303,0,8,col,.96)
   }
   txt(g,'3D',-133,-22*z,66,blue,serif,850,'center',prev,1.5);
   txt(g,'4D',-133,22*(1-z),66,pink,serif,850,'center',next,1.5);
   line(g,-58,-23,-58,23,cream,1.45,.58);
   txt(g,'(x, y, z)',57,-15*z,29,cream,mono,600,'center',prev,.4);
   txt(g,'(x, y, z, w)',72,15*(1-z),29,cream,mono,600,'center',next,.45);
   g.restore()
 }
 const alpha=ease(t,32.555,32.675);
 if(alpha>.001){
   const j=E((t-32.53)/.37),kick=blast(t,32.674,.08);
   const y=821+13*(1-j),z=1+.19*(1-j)+.014*kick;
   flare(g,960,y,937,108,'#080519',.96*alpha);
   T(g,960,y,z,0,alpha);
   const f=g.createLinearGradient(-507,10,509,-9);
   f.addColorStop(0,'#ffb7d4');f.addColorStop(.47,'#fff4de');f.addColorStop(.67,'#fffdf9');f.addColorStop(1,'#9ce9ff');
   txt(g,'DIMENSION',5,0,103,f,serif,900,'center',1,13+32*(1-j));
   let w=g.measureText('DIMENSION').width/2+109;
   for(let d of [-1,1]){
    let x=d*(w+236*j);
    line(g,d*w,0,x,0,d<0?pink:blue,1.54,.91);
    star(g,x,0,11,cream,.96,t*.2);
    star(g,d*w,0,6,cream,.82)
   }
   g.restore()
 }
}
export function points(env,ctx,t,f){
 const g=ctx.g,c=camera(t);
 const b=trail(t,HIT,.115),slam=trail(t,SET,.144),acc=c.travel;
 const energy=.65*b+.45*trail(t,31.845,.103)+.64*slam+.13*trail(t,32.99,.07);
 const rush=.54*blast(t,31.366,.094)+.88*blast(t,32.036,.127)+1.1*blast(t,32.65,.147);
 const x=c.x,y=c.y;
 fx(ctx,f,.12+.83*energy,0);
 const q=ctx.fx;
 q.glow=.46+.14*f.lowEnv+.52*energy;
 q.raysAt=[x,y];q.rays=.058+.28*energy+.092*acc;
 q.streak=.038+.23*energy;
 q.zoomAt=[x,y];q.zoomBlur=(.012+.011*c.shift)*rush+(.018+.019*c.shift)*energy;
 q.shake=[sin(t*114)*8*energy,cos(t*86)*6*energy];
 q.zoom=1.005+.029*energy;
 sky(g,t,x,y,energy,rush,c.squeeze,c.release,f);

 // A pair of celestial arcs settles behind the solid at the end of the camera move.
 const aa=ease(t,31.73,32.24)*(.84-.68*acc);
 if(aa>.001){
   T(g,x,y,1,-.22+.149*c.load,.78*aa);
   for(let j=0;j<3;j++){
    let rx=624+32*j+acc*284+84*c.load,ry=189+10*j+acc*84;
    let start=t*.43+j*1.43;
    ring(g,0,0,rx,j===0?pink:ice,1.32,j===0?.49:.32,0,TAU,ry);
    ring(g,0,0,rx,j===0?cream:ice,2.6,.65,start,start+.83,ry);
    for(let k=0;k<2;k++){
      const a=start+k*PI; aster(g,rx*cos(a),ry*sin(a),11-j*2,j%2?pink:ice,.94)
    }
   }
   g.restore()
 }
 wavefront(g,t,x,y,HIT,ice,.87);
 wavefront(g,t,x,y,31.881,lila,.94);
 wavefront(g,t,x,y,SET,pink,.96);
 if(t<32.086){
   T(g,0,0,1,0,1-ease(t,31.797,32.086));
   prism(g,c,t);
   g.restore()
 }
 if(t>=31.79){
   tesseract(g,c,t);
   const k=ease(t,31.79,32.091);
   T(g,x,y,1,0,k);
   g.globalCompositeOperation='screen';
   spot(g,0,0,158+91*acc,iris,.44);
   spot(g,0,0,95,pink,.42);
   flare(g,0,0,164+144*acc,4,ice,.7);
   const n=14+6*acc+9*blast(t,32.64,.108);
   star(g,0,0,n*2.04,ice,.74,t*.52);
   star(g,0,0,n*1.22,white,.95);
   g.restore()
 }
 if(energy>0){
  T(g);g.globalCompositeOperation='screen';
  spot(g,x,y,895,lila,.22*energy);
  flare(g,x,y,1302,23,ice,.76*energy);
  flare(g,x,y,832,9,white,.83*energy);
  spot(g,x,y,294,white,.46*energy);g.restore()
 }
 hand(g,env,t);
 floorShade(g,.93);
 captions(g,c,t)
}
