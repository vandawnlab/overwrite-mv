import {P,TAU,PI,cream,pink,hot,blue,dark,paper,mono,serif,sans,cos,sin,abs,min,max,pow,exp,floor,sqrt,R,sat,s,L,E,T,rect,line,ring,spot,path,txt,crop,star,click,cursor,fx,dust,floorShade} from './draw.js';
import {petal,flood,glyphs,write,sprout,orbit} from './signals.js';
import {lens} from './iron.js';
import {noise} from './noise.js';
const gold='#ffd59e',ice='#a5faff',ink='#080519',violet='#b3a0fa';
function light(g,x,y,n,m,hue,a){
 T(g,x,y,1,0,a);g.scale(n/100,m/100);spot(g,0,0,100,hue);g.restore()
}
function crystal(g,x,y,n,ang,c,a){
 T(g,x,y,n,ang,a);
 path(g,'M0 -19 L7 1 L0 19 L-7 1Z','#5d3a71',c,.9);
 path(g,'M0 -19 L7 1 L0 6Z',c);path(g,'M0 19 L-7 1 L0 6Z',c);g.restore()
}
function counter(g,t,r,k,alpha=1){
 T(g,0,0,r/370,t*.16,alpha);
 ring(g,0,0,368,gold,1.2,.72);
 ring(g,0,0,349,ice,.9,.77);
 for(let i=0;i<144;i++){
  g.rotate(PI/72);
  const hr=i%12===0;
  if(hr)crystal(g,0,-371,1.25,0,gold,.98);
  else line(g,0,-355,0,i%3===0?-375:-363,paper,i%3===0?1.8:1,.63)
 }
 g.rotate(-t*.42);
 for(let j=0;j<12;j++){
  g.rotate(TAU/12);
  ring(g,0,0,331,j%2?cream:ice,1.8,.79,-1.812,-1.321);
  if(j%3===0)star(g,0,-331,12+8*k,cream);
  else txt(g,['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][j],0,-310,19,cream,serif,600,'center',.91,1)
 }
 g.restore()
}
// A field of projected stars and offset louvers. Their speed explodes at the pupil threshold.
function tunnel(g,t,travel,x,y,motion,opacity){
 T(g,x,y,1,0,opacity);
 for(let i=0;i<224;i++){
  let phi=R(45*i+971)*TAU+.22*t+(i%2?1:-1)*travel*.031;
  const depth=(R(i+221)*4.2+99-travel)%4.2,rad=105+R(i+778)*505;
  let r=rad/(.08+depth),n=rad/(.08+depth+.036+.25*motion);
  let X=cos(phi),Y=sin(phi)*.73;
  let f=s((4.2-depth)/1.06);
  const c=i%8===0?pink:i%3===0?ice:gold;
  if(i%15===0)crystal(g,X*r,Y*r,.73/(.35+depth),t+i,c,.8*f);
  else line(g,X*r,Y*r,X*n,Y*n,c,.9+1.5/(depth+.55),f*(.27+.38*motion));
 }
 g.restore()
}
function temple(g,t,k){
 const et=E(t/.9),h=2200/(1+2.76*et);
 T(g,960,459,1,-.14+.086*t);
 for(let j=0;j<7;j++){
  const dep=(j+7-(t*.47+1.37*k)%7)%7;
  let r=h/(.23+.51*dep),a=s((7-dep)/1.93)*(.12+.32/(1+dep));
  if(r>2015)continue;
  ring(g,0,0,r,ice,1.3,a);ring(g,0,0,r*.974,gold,1.4,a);
  T(g,0,0,1,(j%2?1:-1)*t*.16,a);
  for(let i=0;i<12;i++){
    g.rotate(TAU/12);
    line(g,0,-r*.96,0,-r*1.062,cream,1);
    ring(g,0,0,r*1.09,j%2?pink:cream,2,.8,-1.762,-1.392);
    if(j%2===0)crystal(g,0,-r,r/530,0,cream,.89)
  }
  g.restore()
 }
 g.restore();
}
export function ignition(env,ctx,t,f){
 const g=ctx.g,sc=s((t-.13)/.88),w=s((t-.08)/.76),come=s((t-1.82)/.88);
 const push=sat((t-2.28)/.919),burst=s((t-2.72)/.4),dive=s((t-2.4)/.57);
 const flash=exp(-abs(t-.686)*8),second=exp(-abs(t-1.811)*12),third=exp(-abs(t-2.999)*7);
 fx(ctx,f,.065+.22*flash,.12*flash+.17*second);
 ctx.fx.glow=.17+.08*flash;ctx.fx.zoomBlur=.092*flash+.31*third;
 ctx.fx.rays=.05+.12*dive;ctx.fx.raysAt=[960,480];ctx.fx.zoomAt=[960,480];
 rect(g,0,0,1920,1080,ink);
 let cx=960-36*sin(w*PI),cy=483+22*sin(t*1.36);
 if(burst<1){
  let z=1.204+.129*pow(sat(t/2.47),2)+1.43*(1-E(t/1.14))+8.18*push**3;
  T(g,cx,cy,z,.095*(1-sc)-.042*push,1-burst);
  g.drawImage(env.art.iris,-851,-452);
  g.restore();
  rect(g,0,0,1920,1080,'#070720',(.29-.17*w+.1*come)*(1-burst));
  spot(g,cx,cy,769,'#690121',.58*(1-w));
  // Start on a thin burning fissure. The border peels back, disclosing the entire iris.
  const reveal=E((t+.001)/.88);
  T(g,cx,cy);
  for(let j of [-1,1]){
   T(g);g.scale(1,j);let h=19+804*reveal;
   g.beginPath();g.moveTo(-1302,-1500);g.lineTo(-1302,-h*.37);
   g.quadraticCurveTo(0,-h*1.59,1302,-h*.37);g.lineTo(1302,-1500);g.closePath();
   g.fillStyle='#070412';g.fill();g.strokeStyle='#df544f';g.lineWidth=1.1;g.stroke();g.restore()
  }
  g.restore();
  lens(g,cx,cy,59+73*(1-sc),t,1,1-s((t-.36)/.55));
  if(t<.8)noise(g,t,58,.92,.8*(1-w),[0,cy-162,1920,324]);
  T(g,cx,cy,1,0,sc*(1-burst));
  counter(g,t*1.86,136+135*sc+75*come+522*push**2,second,.67);
  ring(g,0,0,89+26*come,ice,1.78,.68,-PI*.5,TAU*sat((t-.68)/.91)-PI*.5);
  rect(g,-1670,-1.1,3340,2.2,ice,.21*flash);
  light(g,0,0,921,8,ice,.81*flash+.19);light(g,0,0,156,97,blue,.32+.46*flash);
  star(g,0,0,21+78*flash+27*come,cream,1,t*.34);
  g.restore();
  if(t>=.47&&t<2.85){
   const k=s((t-.67)/1.14),b=E((t-.47)/.5)*(1-s((t-1.935)/.36));
   let px=cx+656*(1-k),py=cy+251*(1-k)-156*sin(k*PI);
   cursor(g,px,py,'YOU',blue,1.04,0,b);click(g,cx,cy,t-1.811,1.8,blue);
   T(g,0,0,1,0,.95*b);g.shadowColor=ink;g.shadowBlur=12;
   txt(g,'memory.lock()',1393,233,26,paper,mono,700,'left',s((t-1)/.35));g.restore()
  }
 }
 if(burst>0){
  T(g,0,0,1,0,burst);spot(g,960,469,1106,'#40246d',.94);
  spot(g,960,486,547,'#eb82ac',.36);temple(g,t-2.83,0);
  T(g,960,469,1,-.22+t*.092);
  counter(g,t*1.63,193+196*E((t-2.79)/1.1),third,.93);
  light(g,0,0,812,11,ice,.74);light(g,0,0,195,179,ice,.45);
  star(g,0,0,45+73*third,cream,1,t*.21);
  g.restore();
  txt(g,'protect( our_story )',960,712,31,cream,mono,600,'center',s((t-3.05)/.34),3);
  g.restore()
 }
 tunnel(g,t,t*.28+3.21*dive+1.23*burst,cx,cy,third, .18+.78*dive);
 rect(g,0,0,1920,1080,'#080312',.087);
 floorShade(g,.89);
 txt(g,'含快速切换及闪烁画面',1822,78,24,paper,sans,600,'right',.81*(1-s((t-3.33)/.36)),2)
}

export function birth(env,ctx,t,f){
 const u=max(0,t-3.899),g=ctx.g,a=E(u/1.11),p=s((u-1.27)/1.33),q=s((u-2.69)/.925);
 const beat=exp(-abs(u-2.904)*9.3);
 fx(ctx,f,.058,.05*beat);
 rect(g,0,0,1920,1080,ink);spot(g,985,391,1220,'#352359',.94);
 spot(g,1000,457,705,'#c873bd',.32);
 temple(g,1.069+u,.24*p+.7*q);
 tunnel(g,t,5.54+.44*u+1.62*q,960,488,q,.52);
 let move=E((u-.035)/1.17);
 const spawn=1-s((u-.29)/.88);
 if(spawn>0){spot(g,960,476,318,pink,spawn*.46);star(g,960,476,36*spawn,cream,spawn,u);flood(g,1-u*.63,98,960,476,spawn*.72,ice,.87)}
 const z=.64+.174*move+.11*p+q*.65;
 const x=L(960,1139,move)-37*p+q*354,y=454-23*sin(2*u)-33*p+q*135;
 T(g,x,y,z,.27*(1-move)-.083+.046*u);
 counter(g,t,468+171*move,beat,.73);
 const pic=env.art.sleep,code=glyphs(pic),W=1320,H=880;
 // The cloud of tiles resolves into the body before the colour scan touches the book.
 for(let row=0;row<16;row++)for(let c=0;c<24;c++){
  let i=row*24+c,v=R(i+91),b=E((u-.67*v)/1.095),k=1-b,phi=i*2.4+.54*u;
  if(b<.002||p===1)continue;
  let X=(c-12)*55,Y=(row-8)*55;
  T(g,X+k*cos(phi)*(995+v*480),Y+k*sin(phi)*(822+v*316),.77+.23*b,3*(v-.5)*k,b);
  g.drawImage(code,c*2380/24,row*84,2380/24,84,0,0,55.6,55.6);g.restore()
 }
 let sx=-657+1328*p;
 if(p>0){
  T(g);crop(g,-668,-466,676+sx,948);g.drawImage(pic,-660,-440,W,H);g.restore();
  if(p<1)light(g,sx,-63,8,492,blue,.92*sin(PI*p))
 }
 if(u>.8){
  const K=s((u-.8)/1.43);
  star(g,-465,-171,12+56*beat,cream,K,t*.32);
  spot(g,-465,-171,155,blue,(.42+beat*.54)*K);
  light(g,-465,-171,770,6,cream,K*(.26+beat*.7))
 }
 g.restore();
 let grad=g.createLinearGradient(140,0,752,0);grad.addColorStop(0,'#0c0a23');grad.addColorStop(1,'#0c0a2300');rect(g,0,0,872,1080,grad,.96);
 T(g,127,0,1,0,a*(1-s((u-2.95)/.53)));
 txt(g,'01',0,303,27,gold,mono,400);
 write(g,'from memory',62,305,44,cream,mono,700,(u-.066)/.617);
 txt(g,'02',0,383,27,gold,mono,400,'left',s((u-.336)/.45));
 write(g,'import Cyrene',62,384,44,pink,mono,700,(u-.54)/.64);
 line(g,0,479,421*s((u-.85)/.63),479,gold,1.6,.61);
 write(g,'me = Cyrene()',0,576,56,ice,mono,700,(u-1.65)/.92);
 txt(g,'昔 涟',1,684,48,cream,serif,700,'left',s((u-2.36)/.45),12);
 g.restore();
 ctx.fx.zoomAt=[826,397];ctx.fx.zoomBlur=.14*q;ctx.fx.rays=.085+beat*.12;ctx.fx.glow=.24;
 floorShade(g,.93)
}
function shower(g,t){
 for(let j=0;j<13;j++){
  let a=(j*.628+t*(.24+.11*R(23+j)))%1,dd=a*PI;
  let x=1495+R(71*j)*900-a*2145,y=R(j*23)*314-291+a*745;
  let al=sin(dd)*(.44+.32*R(j));
  const brush=g.createLinearGradient(x,y,x+422,y-146);brush.addColorStop(0,cream);brush.addColorStop(.34,'#f188ac94');brush.addColorStop(1,'#f787ec00');
  line(g,x,y,x+423,y-146,brush,1.4+j%3*.54,al);
  spot(g,x,y,26,cream,al*.42);star(g,x,y,8.4,cream,al,.25)
 }
}
export function keyart(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-18.707),a=E(u/1.6),p=s(u/5.45);
 const z=1.165+.209*(1-E(u/1.35))+.109*p;
 fx(ctx,f,.019,.015);ctx.fx.glow=.152;ctx.fx.vignette=.94;
 T(g,1390-36*p,327+21*p,z);g.drawImage(env.art.horizon,-1220,-288);g.restore();
 const shield=g.createLinearGradient(0,0,1150,104);
 shield.addColorStop(0,'#070b29ba');shield.addColorStop(.47,'#12113780');shield.addColorStop(1,'#1b104000');
 rect(g,0,0,1210,1080,shield,.94);shower(g,u);
 light(g,770-190*p,669+36*p,661,12,gold,.47+.12*f.lowEnv);
 spot(g,767,666,249,gold,.23);dust(g,t,107,cream,.81);
 // Engraved type, with the pink glyph and the broken halo on the same axis.
 T(g,115+31*p,0);
 txt(g,'C Y R E N E',9,138,28,gold,serif,600,'left',a,6);
 line(g,275,138,275+222*a,138,gold,1.46,.82*a);
 star(g,508,138,11*a,cream,.93,u);
 txt(g,'覆  写',556,139,30,cream,serif,600,'left',a,4);
 for(let j=0;j<6;j++){
   const k=E((u-j*.109)/.77),col=j%3,row=floor(j/3);
   const xx=106+col*217,yy=300+222*row;
   if(!k)continue;
   T(g,xx+86*(1-k),yy+128*(1-k),.75+.25*k,-.095*(1-k),k);
   g.shadowBlur=15;g.shadowColor='#0d081fbb';g.shadowOffsetY=5;
   const shine=g.createLinearGradient(-27,-96,14,104);shine.addColorStop(0,'#fffdfa');shine.addColorStop(.54,j===1?'#ffadca':'#fff4dc');shine.addColorStop(1,j===1?'#ff84a3':'#ffcd9c');
   txt(g,'你眼中的世界'[j],0,0,209,shine,serif,900,'center');
   g.restore()
 }
 T(g,0,0,1,0,a);g.shadowColor='#090724';g.shadowBlur=7;
 txt(g,'THE WORLD IN YOUR EYES',10,687,29,cream,serif,700,'left',.97,5);
 g.restore();g.restore();
 T(g,1376,805,1,0,s((u-3.2)/.51));g.shadowColor=ink;g.shadowBlur=9;
 rect(g,-274,-45,548,90,'#0a1028',.76);
 txt(g,'「连接成功了吗？」',0,0,49,cream,serif,800,'center',1,3);
 g.restore();
 petal(g,t,54,140,.85);floorShade(g,.72)
}
