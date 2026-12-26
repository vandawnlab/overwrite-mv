import {TAU,PI,T,L,s,sat,E,spot,line,ring,path,star,R,sin,cos,max,min,abs,exp} from '../src/scenes/draw.js';
const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let dots,atlas,removed;
const colors=['#ff87bc','#ffb6cf','#fff4df','#ffc1eb','#ce8dfe','#9569ee','#acdbff','#84f6fe','#ffeeaf','#fa5a86'];
function gem(g,k,p){
 const shape=k===0?'M0 17C-3 13 -21 2 -18 -9C-16 -18 -5 -19 0 -10C5 -19 16 -18 18 -9C21 2 3 13 0 17Z':k===1?'M0 -21 L5.7 -7 20 -6 9 4 12 18 0 10 -12 18 -9 4 -20 -6 -5.7 -7Z':'M0 -25Q2 -4 21 0Q3 2 0 25Q-3 3 -21 0Q-2 -4 0 -25Z';
 const tint=colors[p];
 spot(g,0,0,47,tint,.36);
 g.shadowColor=tint;g.shadowBlur=8;
 const grad=g.createLinearGradient(-7,-19,7,20);grad.addColorStop(0,'#fff');grad.addColorStop(.36,tint);grad.addColorStop(1,tint);
 path(g,shape,grad,'#fff7f2',1.1);g.shadowBlur=0;
 if(k===0)ring(g,-10,-9,3,'#fff',0,.84);else star(g,0,0,k===2?13:7,'#fff',.91);
}
function prepare(img) {
 const w=img.width,h=img.height,c=make(w,h),g=c.getContext('2d',{willReadFrequently:true});
 g.drawImage(img,0,0);
 const rgba=g.getImageData(0,0,w,h).data;
 atlas=make(96*colors.length,96*3);
 const pen=atlas.getContext('2d');
 for(let k=0;k<3;k++)for(let i=0;i<colors.length;i++){T(pen,48+96*i,48+96*k);gem(pen,k,i);pen.restore()}
 const targets=colors.map(c=>[1,3,5].map(i=>Number.parseInt(c.slice(i,i+2),16)));
 dots=[];
 // One seed per occupied cell, with jitter and palette matching in the
 // transparent Mem sprite's own space. Her eyes give the blue accents.
 for(let i=1,y=7;y<h;y+=19)for(let x=7;x<w;x+=19,i++){
   const a=Math.floor(x+17*(R(i*6)-.5)),b=Math.floor(y+17*(R(i*11)-.5)),ix=(b*w+a)*4;
   if(rgba[ix+3]<110)continue;
   let d=Infinity,p=0;
   for(let j=0;j<targets.length;j++){
     const [r,g,b]=targets[j],err=(rgba[ix]-r)**2+(rgba[ix+1]-g)**2+(rgba[ix+2]-b)**2;
     if(err<d){d=err;p=j}
   }
   const X=(a-w*.5)/h,Y=b/h-.5;
   const dist=Math.hypot(X+.034,Y+.106);
   const ang=Math.atan2(Y+.106,X+.034);
   const k=i%11<4?0:i%11<7?1:2;
   const end=1.491+.725*(R(i*63)*.78+.22*sat(dist*2));
   const lane=i%7;
   const size=2.7+6.9*R(i*37)+15*R(i*13)**5+(k===0?2.5:0);
   dots.push({X,Y,k,p,i,size,ang,dist,end,lane,
     delay:.017+dist*.593+.027*R(i*67),depart:.48+.46*R(i*22)+.18*dist,
     theta:ang+(R(i*33)-.5)*1.04,escape:.23+R(i*51)*.85,
     t0:R(97*i)*TAU,spin:(R(i*29)-.5)*7,depth:R(69*i)-.5});
 }
 dots.sort((a,b)=>a.size-b.size);
 removed=make(616,844);
}
export function vanish(g,img,w,h,time){
 if(time<=0){g.drawImage(img,-w/2,-h/2,w,h);return}
 if(!dots)prepare(img);
 const v=removed.getContext('2d'),W=removed.width,H=removed.height;
 v.clearRect(0,0,W,H);v.drawImage(img,0,0,W,H);
 const r=max(1,(time-.002)*H/.593);
 const grad=v.createRadialGradient(.453*W,.394*H,max(0,r-82),.453*W,.394*H,r+36);
 grad.addColorStop(0,'#fff');grad.addColorStop(.55,'#ffffffdd');grad.addColorStop(1,'#ffffff00');
 v.globalCompositeOperation='destination-out';v.fillStyle=grad;v.fillRect(0,0,W,H);
 v.globalCompositeOperation='source-over';
 g.drawImage(removed,-w/2,-h/2,w,h);
}
const arcs=[-348,186,-119,244,-245,88,-202];
export function particles(g,img,mem,t,ex,ey) {
 if(!dots)prepare(img);
 const {x,y,angle,z}=mem;
 const ox=x+z*(-.034*cos(angle)+.106*sin(angle)),oy=y+z*(-.034*sin(angle)-.106*cos(angle));
 const a0=cos(angle),a1=sin(angle);
 const flash=exp(-(((t-.108)/.083)**2));
 spot(g,ox,oy,252,'#ffbdea',flash*.59);
 star(g,ox,oy,51*flash,'#fff8dc',flash,t*2.1);
 const collect=s((t-1.41)/.22)*(1-s((t-2.14)/.37));
 spot(g,ex,ey,168,'#ff95ce',collect*.51);
 // The fan opens away from the touched point, banks into seven curved
 // lanes, then tightens into a vortex while the fingertip is still moving.
 const mat=g.getTransform(),base=g.globalAlpha;
 g.save();
 for(const d of dots){
   const age=t-d.delay;if(age<-.04||t>=d.end)continue;
   const spread=E(max(0,age)/.81),p=s((t-d.depart)/(d.end-d.depart));
   const tw=sin(PI*p),w=d.t0+age*(1.24+d.depth*.64);
   const radius=d.escape*(1.03+.07*sin(w));
   const z0=1+.34*d.depth*spread+.08*sin(w*1.1);
   const a=d.theta+angle+spread*.19+.62*age;
   const sx=x+z*(a0*d.X-a1*d.Y),sy=y+z*(a1*d.X+a0*d.Y);
   const xx=L(sx,ox+730*radius*cos(a)+113*sin(w),spread);
   const yy=L(sy,428+349*radius*sin(a)+47*cos(w),spread);
   const phase=d.lane*.94+p*4.05+age*.86;
   const lane=s(p/.69)*.89;
   const waveX=L(xx,907+237*cos(phase)+107*sin(w),lane);
   const waveY=L(yy,384+arcs[d.lane]*.6+88*sin(phase)+67*sin(w),lane);
   const X=L(waveX,ex,p)+tw*(126*cos(phase)+37*sin(w));
   const Y=L(waveY,ey,p)+tw*(arcs[d.lane]*.58+58*sin(phase)+18*cos(w));
   const blink=.74+.26*sin(w*2.95+age*5.7);
   const reveal=s((age+.04)/.085),pop=1+.44*exp(-(((age-.071)/.08)**2));
   const size=d.size*z0*(.73+.44*spread)*pop*(.79+.24*blink)*reveal*(1-.91*p**5);
   if(size<.65||X<-40||X>1960||Y<-35||Y>1040)continue;
   const r=d.k===0?.5*sin(2*w)+d.depth*.41:d.spin*age*.88+d.t0;
   const b=cos(r),c=sin(r),D=size*2.27;
   g.globalAlpha=base*reveal*(.42+.58*blink)*(1-.73*s((p-.88)/.12));
   g.setTransform(mat.a*b,mat.d*c,-mat.a*c,mat.d*b,mat.e+mat.a*X,mat.f+mat.d*Y);
   g.drawImage(atlas,96*d.p,96*d.k,96,96,-D*.5,-D*.5,D,D);
 }
 g.restore();
 if(collect>0){
   T(g,ex,ey,1,0,collect);
   g.globalCompositeOperation='screen';
   spot(g,0,0,84,'#ffb4e0',.67);
   for(let j=0;j<3;j++){
     T(g,0,0,1,t*2.8+j*1.07);
     ring(g,0,0,48+17*j,j===1?'#8cfaff':'#fff0fc',1.7,.69,.1+j,4+j,16+.5*j);g.restore();
   }
   star(g,0,0,36+5*sin(t*21),'#fff9eb');star(g,0,0,20,'#fff',1,.72);
   g.restore()
 }
}
