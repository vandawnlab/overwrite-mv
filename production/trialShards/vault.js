// The original corridor without the rigid mounts.
(() => {
  'use strict';
  const {sin,cos,PI,exp,abs,sqrt,min,max,pow}=Math,TAU=PI*2;
  
  const pale='#fff7de', gold='#f7cb8d', rose='#ff9cbe', umber='#a66a73', dark='#211836', lilac='#c5b0eb';
  let g,sky,arch,clock,seed=1989;
  const rnd=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const sat=x=>min(1,max(0,x)), ease=x=>(x=sat(x),x*x*(3-2*x));
  function surface(w,h,draw){const c=document.createElement('canvas'),prev=g;c.width=w;c.height=h;g=c.getContext('2d');g.translate(w/2,h/2);g.lineJoin='round';draw();g=prev;return c;}
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function col(x,y,X,Y,...colors){let a=g.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a;}
  function glow(x,y,r,...colors){const a=g.createRadialGradient(x,y,0,x,y,r);colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));box(x-r,y-r,2*r,2*r,a);}
  function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
  function stroke(c,w){g.strokeStyle=c;g.lineWidth=w;g.stroke();}
  function line(x,y,X,Y,c,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w);}
  function ring(x,y,r,c,w=1,a=0,b=TAU){g.beginPath();g.arc(x,y,r,a,b);stroke(c,w);}
  function jewel(x,y,r,h,c){g.fillStyle=c;g.beginPath();g.moveTo(x,y-h);g.lineTo(x+r,y);g.lineTo(x,y+h);g.lineTo(x-r,y);g.fill();}
  function star(x,y,r,c){jewel(x,y,r*.17,r,c);jewel(x,y,r*.8,r*.18,c);}
  function flare(x,y,r,c){glow(x,y,r,c,'#ffbfb51a','#ffe6ca00');star(x,y,r*.61,pale);dot(x,y,r*.11,pale);}
  function rect(w,h,c,l=1){g.strokeStyle=c;g.lineWidth=l;g.strokeRect(-w/2,-h/2,w,h);}
  function archLine(r,c,w){
    g.beginPath();g.moveTo(-r,510);g.arc(0,6,r,PI,TAU);g.lineTo(r,510);stroke(c,w);
  }
  function fret(x,y,p,sz,ink){
    g.save();g.translate(x,y);g.rotate(p);g.scale(sz,sz);
    for(let j of [-1,1]){
      g.save();g.scale(j,1);
      g.beginPath();g.moveTo(0,0);g.bezierCurveTo(21,-1,23,-22,12,-23);g.bezierCurveTo(2,-24,8,-11,13,-15);
      g.moveTo(0,0);g.bezierCurveTo(24,0,46,-9,59,0);g.bezierCurveTo(41,6,23,-3,1,0);stroke(ink,1.4);
      dot(13,-16,2,ink);dot(64,0,1.9,ink);g.restore();
    }
    jewel(0,0,8,23,ink);jewel(0,0,5,18,dark);jewel(0,0,3.5,12,pale);g.restore();
  }
  function makeSky(){
    seed=3011;
    return surface(2340,1580,()=>{
      box(-1170,-790,2340,1580,col(0,-790,0,790,'#080c25','#24194a','#695698','#2c214b','#0c122c'));
      glow(-288,-94,1110,'#d7789f66','#ae679331','#a0514c00');
      glow(448,140,860,'#84b0f45b','#5975be28','#904a6b00');
      glow(0,0,610,'#fffce8','#ffdab9dc','#ffc2c373','#bf94ee22','#bf94ee00');
      for(let i=0;i<1450;i++){
        const x=rnd()*2290-1145,y=rnd()*1490-745,r=rnd();
        if(i%41===0)flare(x,y,r*15+4,'#ffcfbbaf');
        else dot(x,y,r*r*.99+.3,i%4===0?'#ffebd780':'#cacfff94');
      }
      for(let s of [-1,1]) {
        g.save();g.scale(s,1);
        for(let j=0;j<20;j++){
          const y=-530+j*55;
          line(0,0,1180,y,col(0,0,1180,y,'#ffdda700','#ffc07d13','#edafe141'),j%4?.7:1.8);
        }
        g.restore();
      }
      for(let i=-12;i<=12;i++) {
        const x=i*177;
        line(0,0,x,810,col(0,0,x,810,'#ffd1bc17','#ffc1b986','#feaa9c33'),i%4?.9:2);
        line(0,0,x,-810,col(0,0,x,-810,'#b49df500','#eec9a744','#ffd8968c'),.85);
      }
    });
  }
  function makeArch(){
    return surface(1660,1430,()=>{
      archLine(602,'#291e46',128);
      archLine(604,'#544573',94);
      archLine(606,'#1f1c42',76);
      const gilt=col(-690,-300,684,330,'#ae647d',pale,'#d18d70',pale,'#c18091',gold);
      for(let r of [534,540,548,564,577,610,632,639,651,665,671])archLine(r,gilt,[540,639,665].includes(r)?3.7:1.3);
      for(let i=0;i<84;i++){
        const q=PI+PI*i/84;
        const A=r=>r*cos(q),B=r=>6+r*sin(q);
        const j=i%7===0;
        line(A(j?553:577),B(j?553:577),A(j?649:630),B(j?649:630),j?gold:umber,j?3:1);
        g.save();g.translate(A(603),B(603));g.rotate(q+PI/2);
        if(j){dot(0,0,21,'#201733');ring(0,0,21,gold,1.8);ring(0,0,17,umber);star(0,0,16,pale);}
        else{jewel(0,0,7,18,i%2?umber:gold);jewel(0,0,4,12,dark);dot(0,0,1.6,pale);}
        g.restore();
      }
      for(let i=0;i<16;i++){
        const q=PI+(i+.5)*PI/16,x=552*cos(q),y=6+552*sin(q);fret(x,y,q+PI/2,.67,gold);
      }
      for(let i=0;i<330;i++){
        const q=PI+i*PI/330,r=i%6===0?520:i%2===0?525:529;
        line(533*cos(q),6+533*sin(q),r*cos(q),6+r*sin(q),i%6===0?pale:gold,.86);
      }
      for(let s of [-1,1]){
        g.save();g.scale(s,1);
        for(let j=0;j<3;j++){
          let x=546+j*64;
          box(x,-8,57,509,col(x,0,x+57,0,'#ffd4a4','#a8809f','#5e4a79','#362553','#211737'));
          for(let k=1;k<=7;k++)line(x+k*6,-6,x+k*6,486,k%2?'#fbc49a41':'#1c123c55',2);
          for(let a of [-4,448]){
            for(let k=0;k<5;k++) {
              const z=abs(k-2)*3;
              box(x+z-7,a+k*10,73-2*z,10,[gold,'#7d587e','#af8290','#38254b',umber][k]);box(x+z-7,a+k*10,72-2*z,2,pale);
            }
          }
        }
        for(let a of [0,458]){
          box(502,a-27,243,37,'#382041');box(500,a-25,247,5,gold);box(505,a-14,241,2,pale);box(506,a+8,237,4,umber);
          for(let x=518;x<741;x+=16)jewel(x,a,5,8,gold);
          fret(612,a,0,1.18,pale);
        }
        for(let q of [.34,.82,1.14]){
          const x=521*cos(q),y=6-521*sin(q),h=90+148*cos(q);
          line(x,y,x,y+h,gold,1.12);dot(x,y+15,3,pale);dot(x,y+h*.58,3,gold);
          jewel(x,y+h,9,26,gold);jewel(x,y+h,6.2,21,'#c18dc0');
          flare(x,y+h,29,'#ffe4b7e3');
        }
        line(552,487,725,527,'#9b6286',6);line(549,490,730,538,gold,1.5);
        for(let k=0;k<6;k++)line(30+k*102,502,61+k*102,502,'#e8b39d',1.45);
        g.restore();
      }
      line(-550,482,550,482,col(-550,0,550,0,gold,'#f5bd9e3a',pale,'#f5bd9e3a',gold),1.8);
      line(-553,492,553,492,'#ffc39d62',1);
      jewel(0,486,42,5,pale);fret(0,-565,0,1.81,pale);flare(0,-564,52,'#ffc49bc4');
    });
  }
  function makeClock(){
    return surface(1536,1536,()=>{
      for(let a of [524,550,565,640,644,662,666])ring(0,0,a,a===644?pale:gold,a===640?3:1.15);
      for(let i=0;i<144;i++){
        g.save();g.rotate(TAU*i/144);
        line(0,565,0,i%6===0?641:i%3===0?594:583,i%6===0?gold:'#fff7d993',1.3);
        if(i%12===0){
          dot(0,643,31,'#423259');ring(0,643,31,gold,2);ring(0,643,26,pale,1);jewel(0,643,13,39,gold);jewel(0,643,8,28,'#6c456c');
          flare(0,643,33,'#ffd6b6c4');
        }else if(i%3===0)jewel(0,646,4,11,pale);
        g.restore();
      }
    });
  }
  function flat(bitmap,x,y,z,a,o) {
    if(o<.002||z<.004)return;
    g.save();g.globalAlpha*=sat(o);g.translate(x,y);g.rotate(a);g.scale(z,z);
    g.drawImage(bitmap,-bitmap.width/2,-bitmap.height/2);g.restore();
  }
  function corridor(u,phase) {
    const ramp=ease(u/.59), out=ease((u-5.1)/.43);
    const cx=960+sin(u*1.88)*55,cy=504+sin(u*2.35)*23;
    const rot=.114*sin(u*1.74)-.077*sin(u*3.42);
    const travel=u*.44+.024*sin(TAU*phase)-.52*(1-ramp)+out*.53;
    g.save();g.translate(cx,cy);g.rotate(rot);
    flat(sky,0,0,1.12,.04*sin(u*.88),1);
    flat(clock,0,0,.54+.1*cos(u),.09*u,.49);
    flat(clock,0,0,.71+.9*ramp+out,-.16*u,.72);
    for(let j=-17;j<=17;j++){
      const q=j*.0918,c=cos(q),s=sin(q),r=1720;
      const x=r*s,y=-r*c;
      const w=j%4===0?1.8:.74;
      line(0,0,x,y,col(0,0,x,y,'#ffdcbd00','#f0c69335','#f7b6ca6b'),w);
      if(abs(j)<=8)line(0,0,x,-y,'#fbd3b332',w);
    }
    const z0=Math.floor(travel);
    for(let i=8;i>=-1;i--){
      const z=z0+i-travel+.66, k=1/(.5+z*.645);
      if(z<-.39||k>2.95)continue;
      const a=.91*ease((7.72-z)/5.6)*ease((2.8-k)/.7);
      flat(arch,18*sin(z*.74+u),0,k,0,a*.7);
    }
    for(let j of [-1,1]){
      const inner=col(0,0,1070*j,822,'#ffe4ac03','#efb19a6c','#fff0bfaf');
      for(let i=0;i<5;i++){
        line(0,0,j*(905+i*29),822,inner,i===2?2.6:.98);
      }
    }
    flare(0,0,48,'#fff2c9e9');
    for(let j=0;j<255;j++){
      const q=j*2.39996322973,depth=(j*.6131-u*.295+20)%1,r=77/(.081+depth);
      const X=r*cos(q)*1.27,Y=r*sin(q),w=1/(.48+depth);
      g.save();g.globalAlpha*=ease((1-depth)*4);
      line(X,Y,X*(1.025+.084*w),Y*(1.025+.084*w),j%4===0?'#fff3bdd1':'#ffbe9c5e',w*.72);
      if(j%7===1)star(X,Y,3.9*w,pale);
      g.restore();
    }
    // Return to the original circular orbit by moving through its paired rims.
    if(ramp<1){
      glow(0,0,1200,'#ffeac39c','#ffc49448','#ffa38000');
      const q=.394+1.7*ramp;
      ring(0,0,q*638, pale,4.2);ring(0,0,q*697,gold,2.1);
      flat(clock,0,0,q,-u*.41,1-ramp);
    }
    g.restore();

  }
  window.memorySky=function(ctx,u,phase){
    g=ctx;
    if(!sky){sky=makeSky();clock=makeClock();arch=makeArch();}
    corridor(u,phase);
  };
})();
