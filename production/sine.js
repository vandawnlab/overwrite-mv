function wave(env,ctx,t,f){
 const g=ctx.g,u=max(0,t-37.127),fixed=2.905;
 const grow=pop(u,.04,.48),draw=ease(u,.16,1.24);
 const sit=pop(u,1.45,.732),on=ease(u,2.04,.185);
 const close=ease(u,2.195,.710),jump=tap(u,fixed,.92);
 const fold=ease(u,2.992,.426),keep=1-ease(u,2.972,.31);
 const rot=1-ease(u,2.865,.28);
 const X=1096,Y=517,v=TAU/1016,amplitude=154,ox=231;
 const phase=(X-436)*v-.82-3.43*(1-sat(u/2.60))**1.46;
 const S=x=>Y+amplitude*sin(phase-(x-436)*v);
 const h=425*(1-close),a=S(X),b=S(X+h);
 const slope=h>.0001?(b-a)/h:-amplitude*v*cos(phase-(X-436)*v);
 const x=L(X,960,fold),y=L(a,461,fold),roseLight='#ff7fbe',cyanLight='#7ae9ff';
 fx(ctx,f);ctx.fx.glow=.42+.035*f.lowEnv;
 rect(g,0,0,1920,1080,'#08051b');
 if(window.land){T(g,0,0,1,0,.21+.11*fold);window.land(g,t,.07,-1.3+u*.085);g.restore()}
 rect(g,0,0,1920,1080,'#0b0920',.39);
 spot(g,410,474,840,'#a21e5a',.47);spot(g,1510,484,873,'#244e9d',.47);
 spot(g,981,454,710,'#653578',.19);dust(g,t,119,cream,.75);
 for(let i=0;i<340;i++){
   let w=R(i+91.15),d=.43+.31*cos(i+u*2.3);
   ring(g,(R(i+45.1)*2080+10*w*u)%2080-80,R(i*.37+9.6)*945-30-w*8*u,.55+1.2*w,cream,0,d*w)
 }
 // The dial is a unit circle enlarged by amplitude. Its ordinate equals S(436).
 T(g,0,0,1,0,rot);
 line(g,42,Y,1872,Y,cream,1.1,.41*draw);
 for(let i=0;i<=22;i++){
   const j=436+i*1016/16,k=i%4===0;
   line(g,j,Y-(k?10:4),j,Y+(k?10:4),cream,1.4,.73*draw);
   if(k)line(g,j,Y-198,j,Y+198,lilac,1,.13*draw)
 }
 const c=ox+amplitude*cos(phase),d=S(436);
 T(g,ox,Y,grow,0,grow);
 spot(g,0,0,288,'#fc7eab',.21);
 for(let j=0;j<3;j++)ring(g,0,0,amplitude+9*j,paper,j===0?2.8:1.1,j?.39:.92);
 scale(g,0,0,amplitude+13,-PI/2,96,'#ffdaa7',.86,.62);
 for(let i=0;i<12;i++)star(g,174*cos(i*TAU/12),174*sin(i*TAU/12),i%3?3:8,cream,.84,i*TAU/12);
 ring(g,0,0,amplitude,pink,5,.95,phase-1.22,phase);
 ring(g,0,0,amplitude+28,pink,1.3,.67,phase-1.61,phase);
 line(g,0,0,0,-amplitude,cream,1,.34);line(g,0,0,amplitude*cos(phase),amplitude*sin(phase),cream,2.1,.95);
 star(g,0,0,8,paper,.95);
 g.restore();
 line(g,c,d,436,d,roseLight,1.7,.89*grow);
 line(g,436,Y,436,d,pink,2.2,.65*grow);
 spot(g,c,d,93,roseLight,.86*grow);star(g,c,d,22,cream,grow,phase*.21);
 ring(g,436,d,5.3,cream,0,grow);
 g.restore();
 // Two connected branches. The tangent only starts to bend after the two samples coalesce.
 const arm=max(h+55,476/sqrt(1+slope*slope));
 function ribbon(q,bottom){
   const X0=X+q*(bottom?(q<0?L(176,365,close):arm):(q>0?753:660));
   const Y0=bottom?a+slope*(X0-X):S(X0);
   const th=bottom?PI-q*PI/2:q*PI/2;
   const sn=sin(th),rx=660*.89*sn,ry=-229*.89*sin(2*th)/(1.-.17*sn*sn);
   const pr=1660/(1660-129*cos(th)-34*sin(2*th));
   const X1=960+pr*(rx*cos(.087)+ry*sin(.087));
   const Y1=461+pr*(ry*cos(.087)-rx*sin(.087));
   const bow=(bottom?146:-88)*sin(PI*fold)*q*(1-abs(q));
   return [L(X0,X1,fold),L(Y0,Y1,fold)+bow];
 }
 const paint=g.createLinearGradient(272,0,1648,0);
 paint.addColorStop(0,'#fe4b9b');paint.addColorStop(.52,'#d899ff');paint.addColorStop(1,'#69ceff');
 
 for(let side=0;side<2;side++){
   if(side&&!on)continue;
   const k=side?on:grow,edge=side?on:1;
   const right=side?edge:draw*2-1;
   const hue=side?cyanLight:roseLight,fn=q=>ribbon(q,side);
   T(g,0,0,1,0,k);
   const width=side?3.5:6.5;
   for(const [w,vv] of [[65,.036],[32,.061],[16,.12],[width,.99],[1.8,.93]]){
    stroke(g,220,fn,w<3?cream:hue,w,vv*(1-fold),-edge,right);
    if(fold>.001)stroke(g,220,fn,paint,w*1.7,vv*fold*.76,-edge,right);
   }
   if(!side){
    for(let j=-4;j<=4;j++)if(j)stroke(g,166,q=>{const [l,r]=fn(q);return [l,r+sin((l-436)*.0061+u*2)*j*8.5]},pink,1.3,.21*(1-fold),-1,right);
   }
   const n=side?1280:2650;
   g.globalCompositeOperation='lighter';
   for(let i=0;i<n;i++){
    const q=2*((R(i*3.79)+u*(side?-.203:.286)+10)%1)-1;
    if(q< -edge||q>right)continue;
    let [l,r]=fn(q),w=R(i+.738);
    let spread=(side?10:19)*(1-.32*sin(6.28*q-u*2))+48*fold;
    l+=spread*w*w*cos(i*23.11+u*1.77);r+=spread*w*w*sin(i*18.11+u*1.9);
    const alpha=(.14+.67*R(i*.343))*(side?.52+.48*fold:1);
    ring(g,l,r,.56+2.2*R(i+7.3)**4,fold>.2?paint:i%3?hue:cream,0,alpha);
   }
   g.restore();
   if(!side&&draw<1){const [l,r]=fn(right);spot(g,l,r,105,pink,.57);star(g,l,r,22,cream,.97)}
   if(side)for(let q of [-edge,edge]){
    let [l,r]=fn(q);star(g,l,r,15+14*fold,cream,on*(1-.5*fold));spot(g,l,r,60,cyanLight,.58*on);
   }
 }
 // A compact readout leaves the wave and the lyric region clear.
 T(g,0,0,1,0,keep);
 const m=pop(u,.24,.55);
 signal(g,'wave(t) = sin(t)',112,112,t,m,pink);
 txt(g,'Sine',105,228,133,cream,serif,800,'left',pop(u,.55,.44));
 txt(g,'wave',435,228,133,pink,serif,800,'left',pop(u,.891,.38));
 T(g,X+h,b,1,0,on*(1-ease(u,2.81,.087)));
 spot(g,0,0,107,cyanLight,.62);star(g,0,0,22,cream);ring(g,0,0,19,blue,2,.86);
 g.restore();
 // The narrowing aperture shows the changing sample interval without adding labels.
 if(h>14&&on>0){
   const row=749;
   const al=on*min(1,h/185);
   line(g,X,a+20,X,row+8,blue,1.45,.43*al);
   line(g,X+h,b+12,X+h,row+8,blue,1.45,.43*al);
   line(g,X,row,X+h,row,blue,2,.7*al);
   star(g,X,row,8,blue,al);star(g,X+h,row,8,blue,al);
   txt(g,'Δx',X+h/2,row+35,33,blue,mono,600,'center',al);
 }
 let tx=L(1494,X,sit),ty=L(220,a,sit)-97*sin(sit*PI);
 spot(g,X,a,118,roseLight,.69*sat(sit*3));
 star(g,X,a,28,cream,sit,.1);
 click(g,X,a,u-2.18,.8,pink);
 cursor(g,tx+13,ty+16,'YOU',blue,1.03,.09*(1-sit),pop(u,1.416,.24));
 g.restore();
 const label=pop(u,2.736,.194)*(1-ease(u,3.062,.239));
 T(g,1273,736,1,0,label);
 txt(g,'TANGENT',0,12*(1-label),68,blue,mono,700,'left',1,4);
 line(g,2,61,334,61,blue,1.4,.55);star(g,344,61,9,cream);
 g.restore();
 T(g,x,y,1,0,(1-.86*fold)*sat(1.5*on));
 g.globalCompositeOperation='lighter';
 spot(g,0,0,359,blue,.35*jump);
 if(u>=fixed){
  const k=pop(u,fixed,.54);
  spot(g,0,0,133,cream,.25+.41*jump);star(g,0,0,31+44*jump,cream);
  ring(g,0,0,32+211*k,cream,1.8,.89*(1-k));
  for(let j=0;j<20;j++){
    let r=(46+R(j)*153)*k;
    star(g,r*cos(j*2.4),r*sin(j*2.4),6+7*R(j+.45),j%2?blue:pink,1-k,j);
  }
 }
 g.restore();
 floorShade(g,.95);
}
