import {TAU,PI,cream,pink,blue,mono,serif,sans,cos,sin,abs,min,max,exp,floor,R,sat,s,E,L,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from '../src/scenes/draw.js';
import {orbit,petal} from '../src/scenes/signals.js';
const gold='#ffcc87',lav='#dfcaff';
// One label per role for both the large initials and the command beneath them.
const roles=[{name:'FATE',color:lav},{name:'MEMORY',color:gold}];
const neutral={name:'ROLE',color:cream};
const ease=u=>{u=sat(u);return u*u*u*(10+u*(6*u-15))};
function grain(g,x,y,scale,rot,alpha,shade){
 T(g,x,y,scale,rot,alpha);
 path(g,'M0 0 Q-9 -9 0 -27 Q10 -7 0 0Z',shade);
 line(g,0,-6,0,-32,shade,1.2);g.restore()
}
function sheaf(g,t,k){
 for(let i=0;i<48;i++){
   let d=R(i+114),x=1920-(370+375*R(i*7))+i*19+22*sin(t+5*d);
   let y=975-245*R(i*71)-108*d,theta=.44+.19*sin(t*2+d*7);
   T(g,x,y,.65+d,theta,.08+.25*d);
   line(g,0,147,0,-114,gold,1.7);
   for(let j=0;j<8;j++)grain(g,0,-16*j,.9,(j%2?1:-1)*.62,1,gold);
   g.restore()
 }
}
function sky(g,t,left,q){
 const c=left?lav:gold;
 const grd=g.createLinearGradient(0,0,0,1036);
 for(const [a,b] of (left?[[0,'#101331'],[.59,'#493979'],[1,'#ac76b3']]:[[0,'#2a142d'],[.63,'#934857'],[1,'#ecc783']]))grd.addColorStop(a,b);
 rect(g,0,0,1920,1080,grd);
 const xx=left?669:1240,yy=left?411:496;
 spot(g,xx,yy,850,left?'#726dff':'#ffbe7a',.72);
 ring(g,xx,yy,344,c,0,.21);
 orbit(g,(left?1:-1)*t,xx,yy,372,c,.37);
 for(let j=0;j<4;j++){
   T(g,945,506,1,-.2-.097*j+t*.019);
   ring(g,0,0,1072+j*43,c,1.3,.29,0,TAU,230+j*112);g.restore()
 }
 if(left)petal(g,t,103,0,.72);else sheaf(g,t,1);
 dust(g,t,99,c,.7);
}
function monogram(g,side,x,y,u,n,opacity){
 const {name,color:c}=roles[side];
 T(g,x,y,n,0,opacity);
 const mark=name[0];
 txt(g,mark,0,5,393,c,serif,800,'center',.19);
 txt(g,mark,0,5,393,cream,serif,800,'center',.89,0,1.8);
 line(g,-118,184,118,184,c,1.55,.83);
 star(g,-117,184,10,cream,1,u);star(g,117,184,10,cream,1,u);
 txt(g,name,0,224,30,cream,mono,700,'center',.98,side?7:11);
 g.restore()
}
export function wardrobe(env,ctx,t,f){
 const g=ctx.g,u=t-88.674;
 const A=90.716-88.674,B=91.626-88.674;
 const p=ease((u+.065)/1.04),q=ease((u-A+.52)/.56),r=ease((u-B+.54)/.58);
 const x=-162+1122*p+1128*q-2250*r;
 const kick=exp(-abs(u-A)*12)+exp(-abs(u-B)*12);
 const split=p*(1-q),night=1-r;
 const z=.93+.135*E((u+.1)/1.3)+.036*sin(u*1.78)+.062*kick+.085*r;
 const yy=383+20*cos(1.71*u)+14*split,xx=960+25*(1-p)-14*q+19*r;
 fx(ctx,f,.052+.16*kick,.067*kick);
 ctx.fx.glow=.23;ctx.fx.streak=.052*kick;
 for(const side of [0,1]){
   if((side&&x>1921)||(!side&&x<-1))continue;
   T(g);if(side)crop(g,x,0,2360,1080);else crop(g,-236,0,236.7+x,1080);
   sky(g,u,!side,split);
   const shot=side?env.art.rural:env.art.bloom;
   T(g,xx,yy,z);
   g.drawImage(shot,-618,-370);g.restore();
   const wash=g.createLinearGradient(0,628,0,1016);wash.addColorStop(0,'#190d2500');wash.addColorStop(1,'#14091be0');
   rect(g,0,628,1920,460,wash);
   if(!side)monogram(g,0,265,419,u,1+.1*q,.96);
   if(side)monogram(g,1,1654,419,u,.9+.17*r,.96);
   g.restore()
 }
 // The slider is a boundary in world space, not a second picture or a mini switch.
 if(x>-108&&x<2028){
   let px=x+4,py=564-68*sin(1.76*u)+54*split;
   T(g,x,0);g.scale(1,22);spot(g,0,21,58,'#ffcb9c',.51);g.restore();
   line(g,x,0,x,773,cream,3.2,.95);
   for(let i=0;i<27;i++){
    let j=(R(i+75)+t*(.33+R(i*52)*.62))%1;
    star(g,x,(1-j)*779,4+R(279*i)*11,i%3?cream:blue,sin(PI*j),u)
   }
   ring(g,x,py,34,'#1a142b',0);ring(g,x,py,35,cream,2.4);
   T(g,x,py);path(g,'M-23 0 L-8 -11 L-8 11Z M23 0 L8 -11 L8 11Z',cream);g.restore();
   cursor(g,px,py,'YOU',blue,.93,-.04);
   click(g,px,py,u-.99,1.04);
 }
 for(let i=0;i<86;i++){
   const day=u>B-.54,h=day?u-B+.54:u-A+.52;
   const a=(h-R(i*9)*.5)*1.74;
   if(a<=0||a>=1)continue;
   let bx=day?1864-1762*R(i*9):993+950*R(i*9);
   let X=bx+(day?1:-1)*a*(152+345*R(31*i)),Y=738*R(i*77)+216-(140+207*R(i))*sin(PI*a);
   if(day)grain(g,X,Y,.68+R(i),2*PI*a+21*i,.92*sin(PI*a),gold);
   else star(g,X,Y,6+15*R(i),i%3?lav:cream,.97*sin(PI*a),PI*a)
 }
 const ink='#100a20';
 // Hold ROLE through the opening split. Commit once per crossing.
 const button=q<.18?neutral:r<.5?roles[0]:roles[1];
 T(g,960,826,.97+.03*kick,0,E((u+.03)/.29));
 rect(g,-269,-36,538,72,ink,.85);
 txt(g,'switch( '+button.name+' )',0,0,37,button.color,mono,700,'center',1,1.5);
 g.restore();
 floorShade(g,.96)
}
