import {T,mono,sans,serif,pink,cream,dark,blue,PI,L,E,s,sat,sin,cos,R,min,max,exp,floor,rect,line,star,txt,cursor,ring,spot,click} from '../src/scenes/draw.js';
import {tag,write} from '../src/scenes/signals.js';
import {plane,pulse,blit,band,data,black,blood,rose,scar,ice} from './errors.js';
const w=672,h=178,X=475,Y=578;
const box=new Path2D();box.roundRect(1.8,1.8,w-3.6,h-3.6,15);
function tile(lethal){
 const c=plane(w,h),g=c.getContext('2d');
 const ramp=g.createLinearGradient(0,0,w*.69,h*1.6);
 ramp.addColorStop(0,lethal?'#26000c':'#ffb6ce');
 ramp.addColorStop(.62,lethal?'#0c030a':'#ff99b9');
 ramp.addColorStop(1,lethal?'#32000a':'#ffa3c0');
 g.fillStyle=ramp;g.fill(box);g.strokeStyle=lethal?'#ee0e26':'#ffc4d6';g.lineWidth=lethal?3.1:1.9;g.stroke(box);
 g.save();g.clip(box);
 if(lethal){
  for(let j=0;j<h;j+=4)rect(g,0,j,w,1,'#ff1543',.11);
  for(let j=1;j<58;j++){
   const y=R(j*19)*h;
   rect(g,R(j*7)*w,y,R(j*31)*170+8,1+R(j*22)*6,j%2?'#6a0319':'#ff0924',.04+.12*R(j));
  }
 }
 const c0=lethal?'#ff1628':'#23122a';
 const han='"Microsoft YaHei","Noto Sans SC","SimHei",sans-serif';
 if(lethal){g.shadowColor='#ed0019';g.shadowBlur=13}
 txt(g,'EXECUTE',232,90,80,c0,mono,800,'center',1,1);
 txt(g,lethal?'（处决）':'（执行）',533,90,51,c0,han,900,'center');
 g.restore();return c;
}
let on,kill;
function button(g,u,d){
 const reveal=E((u-1.27)/.45);
 if(!reveal)return;
 if(!on){on=tile(false);kill=tile(true)}
 const press=pulse(d,.027,.047),hover=s((d+.64)/.43),dead=d>=0,k=s((d-.02)/.104);
 const damage=d<0?0:1-s((d-.085)/.137);
 const step=floor(d*60+1e-4),r=i=>R(i*229+637*step);
 T(g,X,Y+17*(1-reveal)+3*press,1+.017*hover-.063*press,0,reveal);
 g.translate(-w/2,-h/2);
 T(g);g.shadowColor=dead?'#db001a':'#e966a3';g.shadowBlur=dead?25:8+hover*10;
 g.globalAlpha*=.26+.23*hover;g.fillStyle=dead?scar:rose;g.fill(box);g.restore();
 // The word stays registered; the definition changes under the pointer.
 if(k<1)blit(g,on);
 if(dead){
  if(k>0)blit(g,kill,0,0,k);
  T(g);g.clip(box);
  if(damage>0){
   rect(g,0,0,w,h,black,.61*damage);
   for(let i=0;i<28;i++){
    const y=floor(r(8*i+4)*166),a=(r(8*i+1)-.5)*193*damage;
    const h0=3+floor(r(8*i+3)*26);
    band(g,r(8*i+2)<k+.22?kill:on,0,y,w,h0,a,0,damage);
    if(i%4===3)rect(g,w*r(i+875),y,52+267*r(i+27),h0*.48,blood,.82*damage);
   }
   for(let i=0;i<22;i++){
    data(g,i+step*21,w*r(i+371)-55,h*r(i+796),68+r(i+505)*180,8+r(i+629)*17,damage,true);
   }
  }
  for(let i=0;i<9;i++){
   const y=i%2?13+23*r(i+88):132+23*r(i+982);
   data(g,i+step*68,w*r(i+687)-9,y,40+r(i+277)*145,8+.6*i,.17+.28*r(i+17));
  }
  if(d>.18){
    const f=pulse(d,.46,.033)+pulse(d,.71,.03);
    band(g,kill,24,59+floor(38*r(99)),608,5,12*f,0,f*.86);
  }
  g.restore();
  if(damage>0){
   for(let j=0;j<12;j++)data(g,41*step+j,j%2?-64-r(90+j)*28:w-r(130+j)*93,8+r(70+j)*160,30+r(17+j)*121,3+14*r(46+j),damage*.95);
  }
 }else if(hover>0){
  T(g);g.clip(box);const x=w*s((d+.65)/.58);
  g.transform(1,0,-.28,1,0,0);rect(g,x-58,0,70,h,'#ffe6f2',.16*hover*(1-s((d+.28)/.23)));g.restore();
 }
 g.restore();
}
export function consoleLayer(g,u,d){
 const dead=d>=0,rise=s(d/.12),quiet=1-s((d-.1)/.26);
 const hit=pulse(d,.082,.055)+.55*pulse(d,.24,.041);
 T(g,125,0);
 tag(g,'CYRENE',16,176,dead?'#ff4351':pink,u);
 const msg='重新读取？';
 if(dead){
  txt(g,msg,-1+hit*21,331,88,blood,serif,900,'left',.8*hit);
  txt(g,msg,-1-hit*10,326,88,ice,serif,900,'left',.46*hit);
 }
 write(g,msg,-1,329,88,dead?'#ffdfdf':cream,serif,900,u/.96);
 g.restore();
 button(g,u,d);
 const p=s((u-1.09)/1.33),press=pulse(d,.022,.054);
 const x=L(882,754,p)+38*rise,y=L(771,618,p)-87*sin(p*PI)+52*rise;
 if(dead)click(g,754,618,d,1.06,'#ff3b43');
 cursor(g,x,y,'YOU',d>.062?blood:blue,1-.22*press,0,quiet);
}
