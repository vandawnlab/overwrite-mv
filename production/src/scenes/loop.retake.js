import {P,TAU,O,S,D,H,cream,pink,hot,blue,dark,paper,rust,mono,serif,sans,cos,sin,abs,PI,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {noise,erode} from './noise.js';
import {jaws,spiral,tendrils} from './pressure.js';
import {glyphs,wordBar,flood} from './signals.js';
function garden(g,t,x,y,r,p=0){
 const col=p>.48?hot:pink;
 spot(g,x,y,r*1.85,p>.48?'#8f0e25':'#804277',.8);
 T(g,x,y,r/410);
 let grad=g.createLinearGradient(-210,-355,35,400);
 grad.addColorStop(0,p>.48?'#be1a36':'#ffeabf');grad.addColorStop(.52,p>.48?'#6d1624':'#f398bc');grad.addColorStop(1,p>.48?'#300812':'#592d69');
 ring(g,0,0,405,grad,0,.9-.47*p);
 ring(g,0,0,410,paper,1.7,.75);ring(g,0,0,428,col,1,.66);ring(g,0,0,396,cream,2,.48);
 for(let i=0;i<3;i++){
  T(g,0,0,1,i*PI/3-.28+.05*t);ring(g,0,0,520,cream,1.2,.46,0,TAU,112+i*41);
  let a=t*(i%2?-.9:.69)+i*TAU/3;star(g,520*cos(a),(112+i*41)*sin(a),i===2?27:14,cream);g.restore();
 }
 T(g,0,0,1,.028*t);
 for(let i=0;i<120;i++){
  g.rotate(PI/60);let b=i%10===0;
  if(b){star(g,0,-429,12,cream);line(g,0,-413,0,-360,cream,1,.75)}
  else line(g,0,-428,0,i%2?-419:-423,pink,1,.64)
 }
 g.restore();g.restore()
}
function type(g,msg,x,y,progress,c=cream,n=82){
 const text=msg.slice(0,Math.floor(sat(progress)*msg.length+.6));
 txt(g,text,x,y,n,c,serif,900,'left',1,2);
 if(progress<1&&progress>=0)rect(g,x+g.measureText(text).width+12,y-n*.39,4,n*.89,pink)
}
export function prologue(env,ctx,t,f){
 let g=ctx.g, u=t-O,m=s(u/3.85),j=s((u-2.62)/1.12);
 fx(ctx,f,0,j*.68);rect(g,0,0,1920,1080,'#171127');spot(g,1200,460,1130,'#58365c',.5);
 garden(g,t*.78,576,507,425+16*m);
 dust(g,u*1.4,136,cream);
 let z=.987+.077*m,X=589-801*z+29*m,Y=258-184*z-13*m;
 g.drawImage(env.art.back,X,Y,1254*z,1254*z);
 const xx=X+705*z,yy=Y+464*z;
 T(g,1116-12*m,0);
 txt(g,'C Y R E N E',0,258,26,pink,mono,700,'left',.98,2);line(g,227,258,583,258,pink,1.3,.67);star(g,598,258,10,pink);
 type(g,env.script.opening[0],-6,390,(u-.07)*1.63,cream,87);
 type(g,'请填写第二句对白。',-6,522,(u-1.10)*1.15,pink,58);
 if(u>2.12){let k=E((u-2.12)*2);line(g,0,627,595*k,627,pink,1,.64);txt(g,'await you.call(my_name)',0,681,26,cream,mono,400,'left',k)}
 g.restore();
 let a=s((u-.6)/1.85),px=L(995,xx-4,a)-63*sin(PI*a),py=L(790,yy-5,a)+44*sin(a*PI);
 click(g,xx-4,yy-5,u-2.45,1.2);cursor(g,px,py,'YOU',blue,1.09);
 T(g);crop(g,0,0,1080,1080);tendrils(g,t,590,339,j*.79,243);g.restore();
 noise(g,u,54,1,j*.75);dust(g,u*2,28,pink,.88);
 if(j>0)noise(g,u,14,1,j,[xx-152,yy-108,320,225]);
 floorShade(g,.6);
}
function code(g,env,t,i,age,wide=false){
 const W=wide?1150:842,b=wide?38:31,step=wide?69:60;
 const active=[1,2,3,4,5,1,2,3,4,5,4,1][i];
 const fail=i>=4,dead=i>=8;
 let c=dead?'#ff4661':pink, muted='#847288';
 let part=E(age*7);
 let lines=[
  ['while ','(you.away) {'],
  ['  me.name ','= ',i<6?'"Cyrene"':i<9?'"Cy?e#e"':i<11?'"Iro#to??"':'"Irontomb"',';'],
  ['  save','(you.name);'],
  ['  send','(love, you);'],
  ['  wait','(you.reply);'],
  ['  run','++;'],['}'],['say','("写入回应。");']];
 txt(g,'world.execute(me);',0,0,27,c,mono,700);line(g,326,0,W-4,0,c,1.2,.45);
 T(g,0,81);
 line(g,0,0,0,step*6,'#795375',1.5);line(g,0,0,18,0,'#795375',1.5);line(g,0,step*6,18,step*6,'#795375',1.5);
 rect(g,11,step*active-step*.46,(W-10)*part,step*.92,c,.126);
 rect(g,10,step*active-step*.46,5,step*.92,c);
 for(let j=0;j<lines.length;j++){
  const y=j*step;
  txt(g,'0'+(j+1),27,y,b*.86,j===active?cream:muted,mono,400);let x=wide?110:91;
  let alpha=j===7?.49:j===active?1:.84;
  for(let k=0;k<lines[j].length;k++){
   let a=lines[j][k];
   txt(g,a,x,y,b,k===2?c:k===0?j===0?cream:dead?'#ffc1bf':'#ffb7d6':'#dfd2ed',mono,k===0?700:400,'left',alpha);
   x+=g.measureText(a).width
  }
  if(j===7)txt(g,'// unreachable',x+29,y,b*.68,muted,mono,400);
  else if(i>=j-1&&j>0&&j<6){
   const err=env.errors.steps[(i===11&&j===1)?5:(j-1)];
   txt(g,err,x+21,y,b*.57,hot,mono,700,'left',j===active?part:.72)
  }
 }
 g.restore();
}
function run(g,t,i,age,x,y,w=300){
 let p=exp(-age*10);
 txt(g,'run',x,y,27,'#ebbed3',mono,400);txt(g,String(i+1).padStart(4,'0'),x+81,y-3,78+9*p,cream,mono,800);
 for(let j=0;j<12;j++)rect(g,x+7+j*(w/12),y+60,w/12-5,6,i>=j?hot:'#644458',.96)
}
function shout(g,x,y,w,i,age){
 const str='OVERWRITE', n=w/5.4;
 T(g,x,y);
 const p=sat(age/(2*P)), portions=[0,2,3,5,9],a=p*4,j=min(3,floor(a)),k=L(portions[j],portions[j+1],E(a-j));
 txt(g,str,0,0,n,i>=8?'#ff6370':'#ffa5c2',mono,800,'left',.83,0,2.4);
 g.save();crop(g,0,-n,w*k/9,n*2);
 txt(g,str,0,0,n,i>=8?'#ff4556':'#ff9abf',mono,800);g.restore();
 g.restore()
}
function stop(g,t,x,y,scale=1){
 const aim=s((t-150.52)/1.55),hit=t-152.528,down=s(hit*15)-s((hit-.10)*13),drift=s((hit-.13)*2);
 T(g,x,y,scale);
 T(g,0,0,1-.08*down);
 let bad=hit>=0;
 g.beginPath();g.roundRect(-85,-34,170,68,10);g.fillStyle=bad?'#b2112a':cream;g.fill();
 txt(g,bad?'DENIED':'stop',0,-1,32,bad?cream:dark,mono,800,'center');
 g.restore();txt(g,bad?'已锁定':'停止运行',114,0,24,bad?'#ff6e7e':'#c59bb7',sans,600);
 let px=22+234*(1-aim)+drift*165,py=6+43*(1-aim)-abs(sin(aim*PI))*46+7*sin(t*7)*(1-aim)+drift*70;
 click(g,23,4,hit,.87,hot);
 cursor(g,px,py,hit>.18?'???':'YOU',hit>.18?hot:blue,.92,.09*drift);
 g.restore()
}
export function loop(env,ctx,t,f){
 const g=ctx.g,beat=(t-S)/P,i=min(11,max(0,floor(beat*.5+.0005))),a=max(0,t-S-2*i*P),hit=exp(-a*9.2);
 let v=sat(beat/24),pressure=v*v;
 fx(ctx,f,v,hit*(.17+pressure*.76));rect(g,0,0,1920,1080,'#170e21');
 spot(g,1300,470,1020,'#7a1a3c',.56);
 let k=E((t-S)*1.3);
 if(i<6){
   const m=s(beat/12);
   for(let j=0;j<29;j++)line(g,50+j*68,0,50+j*68,1080,'#fac3cb',.8,.05);
   T(g,1176,0);txt(g,'CYRENE',236,531,356,pink,serif,900,'center',.23,0,2.5);g.restore();
   let cx=1397-31*m,cy=392-34*m,z=1.12+.44*m+.023*hit;
   garden(g,t*.7,cx+25,cy+75,382+54*m,.18+.39*m);
   T(g);crop(g,895,0,1026,1080);
   if(i<3)erode(g,env.art.bloom,env.art.bloomRed,t,.245+.51*(beat/12),618,370,cx-z*618,cy-z*370,z,.87+.22*m);
   else erode(g,env.art.veil,env.art.veilRed,t,.28+.482*(beat/12),896,373,cx-z*896,cy-z*373,z,.87+.22*m);
   tendrils(g,t,cx,cy,m*.91,129);
   let tgt=s((beat-6)/5.77);
   T(g,cx,cy,1,0,.75*tgt);
   let rad=371-158*tgt;
   for(let j=0;j<4;j++){
    let phase=t*.7+j*PI/2;
    ring(g,0,0,rad,hot,2.1,.9,phase,phase+.88);
    line(g,rad*cos(phase),rad*sin(phase),1.19*rad*cos(phase),1.19*rad*sin(phase),hot,2)
   }
   g.restore();
   g.restore();
   let d=g.createLinearGradient(828,0,1132,0);d.addColorStop(0,'#160f20');d.addColorStop(1,'#160f2000');rect(g,0,0,1132,1080,d);
   T(g,83-63*(1-k),106,1,0,k);code(g,env,t,i,a);g.restore();
   line(g,912,65,912,716,pink,1,.37);
   run(g,t,i,a,78,823);stop(g,t,551,786);
   rect(g,912,724,1030,183,'#120917',.87);shout(g,945,820,890,i,a);
   noise(g,t,26,.86,.12+.47*m,[785,0,1145,1040]);
 }else if(i<9){
   const l=s((beat-12)/6),z=1.56+.83*l+.032*hit;
   let cx=1240-179*l,cy=396-42*l;
   for(let j=0;j<10;j++)txt(g,'OVERWRITE',-15-(j%2)*39+40*l,j*120-10,153,j<i-5?'#e24559':'#773e60',mono,800,'left',.41,0,j<i-5?0:2);
   erode(g,env.art.veil,env.art.veilRed,t,.765+.157*l,896,373,cx-z*896,cy-z*373,z,1.12);
   tendrils(g,t,cx,cy,.84+.14*l,116);
   jaws(g,cx,cy,t,.42+.45*l+.017*hit,143,41,.82);
   let h=50+135*l;
   for(let j=0;j<2;j++){
    let y=j?724-h:-110;
    rect(g,0,y,1920,h+104,'#08040c',.68+.14*l);
    for(let k=0;k<27;k++){
      let b=floor(R(k*41+19)*53),x=k*73;
      rect(g,x,j?y-b:h-7,74,b+13,'#08040c',.82);
      line(g,x,j?y-b:h+b,x+72,j?y-b:h+b,hot,1.81,.87)
    }
   }
   T(g);crop(g,0,0,1920,722);
   for(let j=0;j<7;j++){
    const oy=79+j*92+sin(t+j)*18;
    let amt=E((beat-11.9-j*.49)*.91);
    if(!amt)continue;
    const root=1960-amt*(391+176*l+224*R(j));
    let e=1.17+R(j+71)*.53;
    rect(g,root,oy,744,45*e,'#110111',.94);
    txt(g,['ERR: LOCKED','python / FATAL','me.name = null','AI  //  HALT','forget(you)','!ACCESS','REWRITE'][j],root+11,oy+21*e,29*e,hot,mono,800,'left',.91)
   }
   g.restore();
   let d=g.createLinearGradient(0,0,723,0);d.addColorStop(0,'#100719ed');d.addColorStop(1,'#14091800');rect(g,0,0,725,1080,d);
   noise(g,t,87,1,.56);
   T(g,75,129);txt(g,'me.name',0,0,30,pink,mono,700);
   txt(g,['昔涟','昔_','__'][i-6],-4,115,123,cream,serif,900);
   txt(g,['CYR#NE','C¥R/0E','0x0000'][i-6],1,232,44,hot,mono,800,'left',1,7);
   line(g,0,282,315,282,hot,2);
   txt(g,'ERR_SELF_ERASED',0,330,26,'#ff7780');g.restore();
   run(g,t,i,a,75,644);cursor(g,cx+360-140*l,cy+112+74*l,'???',hot,1.09,.17*sin(t*8));
   rect(g,0,728,1920,180,dark,.82);shout(g,64,806,1097,i,a);
   txt(g,'/ 12',1811,815,63,pink,mono,400,'right');txt(g,'0'+(i+1),1600,805,115,cream,mono,800,'right')
 }else{
   let m=s((beat-18)/6);spiral(g,t,1025,427,.24*m);
   spot(g,1381,420,887,'#9c0023',.23+.3*m);
   for(let j=0;j<18;j++)line(g,j*120,0,j*120,1080,pink,.8,.08);
   erode(g,env.art.veil,env.art.veilRed,t,.91+m*.036,896,373,949-896*1.9,400-373*1.9,1.9,1.06,.095);
   T(g,83,87);code(g,env,t,i,a,true);g.restore();
   for(let j=0;j<=i;j++){
    let k=j===i?E(a*8):1, n=58,b=648-(i-j)*58;
    if(b<32)continue;
    txt(g,'OVERWRITE',1822+90*(1-k),b,n,j===i?cream:pink,mono,800,'right',(.27+.56*b/679)*k,4)
   }
   run(g,t,i,a,82,808);shout(g,488,803,1340,i,a);
   noise(g,t,84,1.05,.39+.26*m,[0,0,1920,930]);
   T(g);crop(g,0,0,1920,920);
   let q=s((beat-21.52)/2.34);
   T(g,0,0,1,0,.81*q);
   g.drawImage(glyphs(env.art.veil,'red'),-829,405-373*2.01,1586*2.01,992*2.01);
   g.restore();jaws(g,960,425,t,.81*q,139,51,.94);
   g.restore();
   let X=L(767,1032,m),Y=L(235,491,m);
   cursor(g,X,Y,'IRONTOMB',hot,.92,-.14);
 }
 floorShade(g,.94);
}
