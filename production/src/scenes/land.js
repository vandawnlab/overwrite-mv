/* The remembrance bay. All celestial and architectural details are drawn locally. */
(() => {
  'use strict';
  const W=1920,H=1080,P=144,T=Math.PI*2,half=T*.5,water=734;
  let g,n=13071;
  function rnd(){return (n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;}
  const rng=(a,b)=>a+(b-a)*rnd(), clamp=a=>Math.max(0,Math.min(1,a));
  const tint=(a,b,x)=>a.map((v,i)=>v+(b[i]-v)*x);
  const parse=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const mix=(a,b,x)=>'rgb('+tint(parse(a),parse(b),x).map(Math.round).join(',')+')';
  function gradient(grad,c){c.forEach((e,i)=>grad.addColorStop(i/(c.length-1),e));return grad;}
  function linear(x,y,u,v,...c){return gradient(g.createLinearGradient(x,y,u,v),c);}
  function vertical(y,v,...c){return linear(0,y,0,v,...c);}
  function layer(set,sz=H) {
    const c=document.createElement('canvas');c.width=W+P*2;c.height=sz;g=c.getContext('2d');
    g.translate(P,0);g.lineJoin='round'; if(set)n=set;return c;
  }
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
  function circ(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill();}
  function glow(x,y,r,...c) {
    const a=gradient(g.createRadialGradient(x,y,0,x,y,r),c);
    box(x-r,y-r,r*2,r*2,a);
  }
  function path(p,c,l=0) {
    g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
    if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke();}else{g.closePath();g.fillStyle=c;g.fill();}
  }
  function line(x,y,u,v,c,l=1){path([x,y,u,v],c,l);}
  function oval(x,y,r,z,a,c,l=1,start=0,end=T){
    g.beginPath();g.ellipse(x,y,r,z,a,start,end);g.lineWidth=l;g.strokeStyle=c;g.stroke();
  }
  function jewel(x,y,r,c){
    path([x,y-r,x+r*.16,y-r*.17,x+r*.63,y,x+r*.16,y+r*.17,x,y+r,x-r*.16,y+r*.17,x-r*.63,y,x-r*.16,y-r*.17],c);
  }
  function heavens(d) {
    const c=layer(4163);
    const sky=d?['#57488e','#947bc8','#d099d4','#ffaeb4','#ffcda9','#ffe9c5']:['#08071e','#18143f','#362060','#663d8d','#995893','#f1a6a5'];
    box(-P,0,W+2*P,H,vertical(0,750,...sky));
    const center=d?['#ffffe4','#ffeacdb0','#ffd7ad42','#ffdbb400']:['#ffd5cbfa','#ff9eab67','#fe82b121','#ff947700'];
    glow(940,658,880,...center);
    for(let j=0;j<55;j++) {
      const x=rng(-95,2050),y=370-(x-940)*.23+rng(-120,80);
      glow(x,y,rng(62,250),d?'#ffd3e714':'#b576ff19','#f8aaff00');
    }
    for(let i=0;i<1830;i++){
      const x=rng(-P,W+P), y=rng(0,664),r=rng(.14,1.23);
      g.globalAlpha=(1-y/810)*rng(.35,1)*(d?.75:1);
      if(i%31===0){glow(x,y,15,'#ffe6fb64','#ff9cdc00');jewel(x,y,rng(1.9,6.3),'#fffcdc');}
      else circ(x,y,r,'#f5eafa');
    }
    g.globalAlpha=1;
    // A translucent satellite, seen through the rings of a much larger body.
    g.save();g.translate(596,212);g.rotate(-.29);
    let R=128;
    glow(0,0,233,d?'#ffffdc64':'#c4b3ff60','#cfaafb00');
    circ(0,0,R,vertical(-R,R,d?'#f6d8f649':'#907bc040',d?'#ffeecead':'#ffd2e66e'));
    g.save();g.beginPath();g.arc(0,0,R,0,T);g.clip();
    for(let i=0;i<72;i++){
      const y=rng(-R,R);
      box(-R,y,R*2,rng(.3,5),'#f7e5ff0e');
    }
    g.restore();
    oval(0,0,R,R,0,'#fffde4aa',1.1);
    oval(0,0,R-2,R-2,0,'#fffde4b8',3,.44,2.28);
    for(let i=0;i<10;i++) {
      let r=195+i*5.6;
      oval(0,0,r,.16*r,0,i===2?'#fffbecdb':'#ffe3cf64',i===2?1.8:.55,-.66,3.78);
    }
    jewel(199,19,11,'#fff8dc');g.restore();
    for(let i=0;i<4;i++){
      const a=986+i*21;
      oval(980,1008,a,a*.937,0,i===1?'#fff2d6aa':'#ffeaba55',i===1?1.8:.85);
    }
    for(let i=0;i<420;i++){
      const u=T*i/420, cs=Math.cos(u),sn=.937*Math.sin(u);
      const a=i%15===0?1041:i%5===0?1028:1014;
      line(980+1007*cs,1008+1007*sn,980+a*cs,1008+a*sn,'#fff5de9a',i%5?.8:1.6);
      if(i%21===0){let x=980+1007*cs,y=1008+1007*sn;jewel(x,y,12,'#fffcdc');oval(x,y,14,14,0,'#ffefd9aa',1);}
    }
    for(let i=0;i<3;i++)oval(941,554,1587+i*18,419+i*11,-.237,'#ffe9ce70',i===1?1.35:.56);
    for(let i=0;i<3;i++){
      let x=1210+220*i,y=218-45*i;
      line(x,y,x+190,y-78,linear(x,y,x+190,y-78,'#fffbde','#ffd4d600'),1.3);
      jewel(x,y,5,'#ffffeb');
    }
    // Long, chipped strokes with a brighter sunward edge.
    function cloud(x,y,w,h,z){
      g.save();g.translate(x,y);g.scale(w/460,h/70);g.rotate((x-970)*.000045);
      const edge=d?'#ffe9ce':'#ffbbc1',dark=d?'#d497bf':'#6f528f';
      for(let k=0;k<42;k++){
        const u=rng(-200,200),r=(1-Math.abs(u)/270),v=rng(-29,10)*r,b=r*rng(32,115),l=r*rng(4,18);
        g.globalAlpha=z*rng(.15,.62);
        const ink=vertical(v-l,v+l,edge,d?'#ffbdb0':'#db829d',dark);
        g.beginPath();g.moveTo(u-b*1.69,v+l*.45);
        g.bezierCurveTo(u-b*.49,v+l*.35,u-b*.65,v-l,u,v-l*.78);
        g.bezierCurveTo(u+b*.52,v-l*.74,u+b*.31,v+l*.44,u+b*1.8,v+l*.29);
        g.lineTo(u+b*.35,v+l*.62);g.lineTo(u-b*.51,v+l*.57);g.fillStyle=ink;g.fill();
      }
      for(let i=0;i<42;i++){const u=rng(-272,205),v=rng(-24,19);g.globalAlpha=z*rng(.1,.7);box(u,v,rng(7,92),rng(.4,2),edge);}
      g.restore();
    }
    [[168,339,855,155,.82],[415,421,521,62,.69],[780,431,382,23,.57],[920,536,426,25,.53],[1350,342,555,81,.86],[1664,296,501,126,.81],[1986,248,683,197,.84],[1257,482,551,56,.6],[-137,146,590,68,.71],[646,290,281,26,.62],[1756,89,616,71,.42]].forEach(a=>cloud(...a));
    g.save();g.translate(948,632);
    for(let i=0;i<69;i++){
      g.rotate(rng(.03,.2));
      path([0,0,-rng(9,110),-716,rng(6,88),-716],vertical(0,-716,'#fffce021','#ffb68500'));
    }g.restore();
    glow(948,632,380,d?'#ffffed':'#ffe6dc','#fff0a055','#ffe7ac00');
    circ(948,632,47,d?'#ffffef':'#ffead9');oval(948,632,70,70,0,'#ffeacfbb',.8);
    // Successive mountain ranges soften toward the centre of the composition.
    for(let i=0;i<5;i++){
      let high=300-i*44;
      const mc=d?['#bf8ab9','#ac7fae','#8e76a8','#8272a4','#75649c']:['#6c518b','#584579','#473866','#382b57','#30234e'];
      let p=[-P,water+8],x=-P;
      for(;x<W+P+14;x+=8){
        let k=clamp(Math.abs(x-940)/925),y=water-24-(high*.55*(1+Math.sin(x/110+i*2.7)*.29)+43*Math.sin(x/52+i*2)+16*Math.sin(x/21-i*2)+rng(-6,8))*Math.pow(k,.63)-47+i*11;
        p.push(x,y);
      }
      p.push(x,water+8);
      path(p,vertical(water-high-76,water,mc[i],d?'#f2b5c1':'#a86a90'));
      path(p,'#ffddcd5d',.9);
    }
    return c;
  }
  function masonry(d) {
    const lit=d?'#fff3db':'#f1ced9', white=d?'#fff9e9':'#c4b5de', gld=d?'#efb86c':'#bc868d',
      edge=d?'#b27d77':'#71527b', cool=d?'#be9cba':'#625380', grey=d?'#8977a7':'#46385f',
      deep=d?'#534478':'#262343',ink=d?'#393261':'#13132e',tile=d?'#826093':'#4c386b';
    function column(x,y,w,h) {
      let c=linear(x-w/2,0,x+w/2,0,grey,cool,lit,white);
      path([x-w*.49,y,x-w*.397,y-h,x+w*.397,y-h,x+w*.49,y],c);
      for(let k=-3;k<=3;k++)line(x+w*k*.12,y,x+w*k*.094,y-h,k%2===0?'#ffffff55':'#54447859',w*.047);
      for(const s of [0,1]) {
        const b=s?y-h:y,dir=s?1:-1;
        for(const [dy,z,a,col] of [[0,1.6,.16,grey],[.13,1.64,.13,white],[.25,1.35,.12,gld],[.34,1.27,.12,edge],[.43,1.21,.12,lit],[.55,1.04,.095,gld]]){
          box(x-z*w/2,b+dir*w*dy,z*w,w*a*dir,col);
        }
      }
      if(w>13)for(let i=-1;i<2;i+=2){circ(x+i*w*.59,y-h+w*.33,w*.17,gld);circ(x+i*w*.59,y-h+w*.33,w*.095,edge);}
    }
    function ledge(x,y,w,h) {
      box(x,y,w,h,grey);box(x,y,w,h*.18,lit);box(x,y+h*.28,w,h*.24,white);
      box(x+w*.016,y+h*.66,w*.969,h*.2,gld);box(x+w*.02,y+h*.86,w*.96,h*.14,edge);
    }
    function arch(x,y,w,h,a) {
      g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h+w/2);g.arc(x+w/2,y-h+w/2,w/2,half,T);
      g.lineTo(x+w,y);g.closePath();g.fillStyle=a;g.fill();
    }
    function bridge(x,y,w,h,count) {
      let step=w/count,sw=step*.77,r=sw*.5,base=y+step*.24+r;
      let c=vertical(y,y+h,cool,grey,deep);
      for(let i=0;i<count;i++){
        const s=x+i*step,m=s+step/2;
        g.beginPath();g.moveTo(s,y);g.lineTo(s+step,y);g.lineTo(s+step,y+h);
        g.lineTo(m+r,y+h);g.arc(m,base,r,0,-half,true);g.lineTo(m-r,y+h);g.lineTo(s,y+h);g.closePath();g.fillStyle=c;g.fill();
        oval(m,base,r*1.075,r*1.075,0,white,step*.044,half,T);
        oval(m,base,r*1.175,r*1.175,0,gld,step*.014,half,T);
        for(let j=0;j<11;j++){
          const u=half*(1+j/10),a=Math.cos(u),b=Math.sin(u);
          line(m+r*a,base+r*b,m+r*1.18*a,base+r*1.18*b,edge,step*.01);
        }
        box(m-step*.035,y+step*.128,step*.07,step*.13,gld);
        if(i){
          box(s-step*.091,y+step*.11,step*.182,h-step*.11,c);
          box(s+step*.05,y+step*.11,step*.032,h-step*.11,cool);
          ledge(s-step*.127,base-step*.057,step*.25,step*.089);
          ledge(s-step*.124,y+h-step*.25,step*.247,step*.19);
        }
        for(let k=0;k<5;k++)box(s+k*step*.2,y-step*.095,step*.023,step*.1,white);
      }
      box(x,y-step*.094,w,step*.018,lit);ledge(x,y,w,step*.115);
    }
    function shrine(x,y,w,h,round=false,number=6) {
      const a=x-w*.5, roof=y-h;
      box(a+w*.07,roof,w*.86,h,linear(a,roof,a+w,y,deep,grey,deep));
      for(let i=1;i<5;i++){
        let s=x+(i-2.5)*w*.175;
        arch(s-w*.04,y,w*.08,h*.71,ink);
        arch(s-w*.026,y,w*.052,h*.65,vertical(y-h*.6,y,deep,gld));
      }
      for(let i=0;i<number;i++){
        let p=i/(number-1);
        if(round)p=(1-Math.cos(half*p))*.5;
        column(a+w*(.07+.86*p),y,w*(round?.065:.45/number),h);
      }
      ledge(a-w*.037,y,w*1.074,w*.067);ledge(a-w*.024,roof-w*.086,w*1.048,w*.09);
      let z=roof-w*.087;
      if(round){
        let cy=z-w*.016,R=w*.495;
        g.save();g.translate(x,cy);g.scale(1,.72);
        g.beginPath();g.arc(0,0,R,half,T);
        g.fillStyle=linear(-R,0,R,0,deep,tile,gld,lit);g.fill();
        for(let i=0;i<8;i++){
          const r=R*Math.cos(i/8*half*.5);
          oval(0,0,r,R,0,gld,w*.006,half,T);
        }
        g.restore();ledge(a,z-w*.045,w,w*.052);
        const top=cy-.72*R;
        box(x-w*.042,top-w*.041,w*.084,w*.068,gld);
        path([x-w*.048,top-w*.034,x,top-w*.164,x+w*.048,top-w*.034],lit);
        line(x,top-w*.17,x,top-w*.265,lit,1.1);jewel(x,top-w*.26,w*.052,lit);
      }else{
        path([a-w*.075,z,x,z-w*.207,a+w*1.075,z],tile);
        path([a-w*.014,z-w*.015,x,z-w*.171,a+w*1.014,z-w*.015],white);
        path([a+w*.042,z-w*.024,x,z-w*.148,a+w*.958,z-w*.024],grey);
        line(a-w*.066,z,x,z-w*.207,lit,w*.012);line(x,z-w*.207,a+w*1.066,z,lit,w*.012);
        oval(x,z-w*.084,w*.045,w*.045,0,gld,w*.006);
        jewel(x,z-w*.082,w*.058,lit);
        for(let k=-1;k<2;k++){
          const b=z-w*(k===0?.205:.018);
          path([x+k*w*.527-w*.024,b,x+k*w*.527,b-w*.048,x+k*w*.527+w*.024,b],gld);
          jewel(x+k*w*.527,b-w*.063,w*.034,lit);
        }
        for(let k=1;k<18;k++)box(a+w*k/18,z+w*.029,w*.013,w*.021,edge);
      }
    }
    function tree(x,y,h,col) {
      const w=h*rng(.056,.105);
      box(x-w*.1,y-h*.22,w*.2,h*.24,deep);
      const p=[];
      for(let s of [1,-1])for(let i=0;i<23;i++) {
        let t=(s===1?i:22-i)/22;
        p.push(x+s*w*(Math.sin(Math.PI*t)**.45)*(.53+t*.76)*rng(.74,1.28)+Math.sin(t*10)*w*.039,y-h+h*.9*t);
      }
      path(p,col);
    }
    function city(x,y,w,q,rows) {
      for(let j=0;j<rows;j++)for(let u=0;u<w;){
        let a=x+u,b=y-(rows-j)*12*q-17*Math.cos(a*.019)-rng(0,14)*q,ww=rng(13,38)*q,hh=rng(20,65)*q;
        box(a,b-hh,ww,hh+90*q,linear(a,b,a+ww,b,grey,cool));
        box(a+ww*.76,b-hh,ww*.24,hh+90*q,white);
        if(rnd()>.63)path([a-ww*.105,b-hh,a+ww*.46,b-hh-ww*.34,a+ww*1.12,b-hh],tile);
        box(a-1,b-hh,ww+2,q*2,lit);
        for(let z=0;z<3;z++)for(let f=0;f<2;f++) {
          const wx=a+ww*(.13+f*.32),wy=b-hh+q*(5+z*11);
          box(wx,wy,ww*.138,q*6,rnd()<.6?deep:'#fff4bd');
        }
        if(rnd()>.64)tree(a-3,b,q*rng(37,93),deep);
        u+=ww+rng(-2,4);
      }
    }
    function cliff(x,y,w,h) {
      const blocks=22;
      for(let i=0;i<blocks;i++){
        let a=x+w*i/blocks,b=y+rng(-.15,.1)*h,u=w/blocks*1.26,r=rng(.06,.5)*u;
        const c=vertical(b,y+h,rnd()>.5?grey:cool,deep,ink);
        path([a-u*.2,y+h,a,b+u*.32,a+r,b,a+u*.8,b-u*.15,a+u,b,a+u,y+h],c);
        path([a+u*.85,b,a+u,b,a+u,y+h,a+u*.7,y+h*.84],deep);
        for(let k=0;k<3;k++)line(a+k*u*.23,b+u*.52,a+k*u*.23-3,b+rng(.28,.85)*h,'#ffbbd034',1);
      }
    }
    return {bridge,shrine,tree,city,cliff,ledge,grey,deep,ink,gld,lit,white,cool,edge,column};
  }
  function bay(d) {
    const c=heavens(d),{bridge,shrine,city,tree,cliff,ledge,grey,deep,lit,white,cool}=masonry(d);
    n=6889;g.save();g.beginPath();g.rect(-P,0,W+P*2,water);g.clip();
    g.globalAlpha=.39;
    city(-P,708,947,.46,3);city(1131,703,1086,.47,3);
    shrine(677,633,94,40);shrine(1246,648,63,45,true);
    bridge(732,698,462,52,17);
    g.globalAlpha=.85;
    bridge(260,619,482,126,7);bridge(1210,640,610,105,10);
    city(-83,669,568,.91,3);city(1467,658,641,.86,3);
    cliff(460,669,134,93);shrine(526,664,119,68,true);
    cliff(1330,658,114,109);shrine(1387,656,107,58);
    g.globalAlpha=1;
    for(let i=0;i<15;i++)tree(rng(1443,1540),681,rng(56,114),deep);
    for(let i=0;i<15;i++)tree(rng(393,473),671,rng(70,123),deep);
    g.restore();
    box(-P,525,W+P*2,water-525,vertical(524,734,'#fca0c200',d?'#ffc9bb95':'#d380b552'));
    glow(948,703,331,d?'#fffbc9d5':'#ffd39581','#ffd1a300');
    // A pale band of sea and the actual mirrored skyline below it.
    box(-P,water,W+2*P,H-water,vertical(water,H,...(d?['#ffdfc2','#edbac9','#b38fc0','#756ba3','#36346b']:['#edabb6','#87518c','#533572','#372755','#211e45'])));
    const horizon=g;
    const ref=layer(29973,H-water);g.translate(0,water);g.scale(1,-1);g.drawImage(c,-P,0);
    g=horizon;g.globalAlpha=.38;
    for(let i=0;i<H-water;){
      const h=rng(1.5,4.5),x=rng(-1,1)*(.5+.085*i);
      g.drawImage(ref,0,i,ref.width,h+1,-P+x,water+i,ref.width,h+1);i+=h;
    }
    g.globalAlpha=1;
    for(let i=0;i<3200;i++){
      const a=rnd()**1.35,y=water+a*347,x=rng(10,1900),w=rng(6,53)*(a+.3);
      box(x,y,w,rng(.25,1.42)*(a+.5),rnd()>.4?'#ffeccc5a':'#66397066');
    }
    for(let i=0;i<1100;i++){
      let a=rnd(),x=947+(rnd()+rnd()+rnd()-1.5)*(83+a*180);
      box(x,water+a*325,rng(3,34)*(a+.38),rng(.7,2.7),d?'#ffffdba0':'#ffdaaf58');
    }
    return c;
  }
  function shore(d){
    const c=layer(7734),{bridge,shrine,city,tree,cliff,ledge,grey,deep,ink,lit,white,cool,edge,column}=masonry(d);
    g.save();g.beginPath();g.rect(-P,0,W+P*2,817);g.clip();
    cliff(-P,614,493,210);city(-P,585,428,1.38,3);
    bridge(-P,660,578,160,6);ledge(-P,573,438,35);
    shrine(80,561,355,183);
    for(let i=0;i<13;i++)tree(rng(267,339),641,rng(101,210),deep);
    for(let i=0;i<22;i++)tree(rng(-P,219),644,rng(70,176),ink);
    bridge(-P,739,603,101,6);
    for(let i=0;i<20;i++){
      box(335+i*9,662+i*7.59,139,8.25,i%2?grey:cool);
      box(335+i*9,662+i*7.59,139,2,lit);
      box(335+i*9,662+i*7.59,22,8.25,deep);
    }
    cliff(1587,536,537,310);ledge(1544,516,551,52);
    bridge(1544,542,557,246,5);ledge(1540,717,582,45);
    shrine(1702,511,198,142,true,8);
    shrine(1968,518,263,140);
    city(1503,795,571,1.47,3);
    for(let i=0;i<15;i++)tree(rng(1812,1970),625,rng(88,233),ink);
    for(let i=0;i<8;i++)tree(rng(1577,1654),663,rng(52,191),deep);
    cliff(1471,751,200,75);shrine(1575,758,198,84);
    bridge(1371,743,198,103,3);
    bridge(1629,739,489,105,6);
    for(const [x,y,w] of [[-P,808,664],[1390,811,728]]){
      ledge(x,y,w,21);box(x+24,y-3,w,2,lit);
    }
    g.restore();
    const original=g;
    const ref=layer(1181,270);g.translate(0,817);g.scale(1,-1);g.drawImage(c,-P,0);
    g=original;
    for(let y=0;y<261;y+=2){
      let x=rng(-1,1)*(4+y*.198);
      g.globalAlpha=.73*(1-y/330);
      g.drawImage(ref,0,y,ref.width,2,-P+x,817+y,ref.width,2);
      g.globalAlpha=.19;
      box(rng(89,460),818+y,rng(21,107),1,lit);box(rng(1430,1979),818+y,rng(12,92),1,lit);
    }
    g.globalAlpha=1;glow(499,652,291,d?'#ffd0986f':'#de7cab48','#ffd2b100');glow(1478,618,296,d?'#ffed9c45':'#f09abd2e','#ffbaa900');
    return c;
  }
  function forefront(){
    const c=layer(11981);const {tree,ink,deep}=masonry(0);
    for(let i=0;i<2;i++){
      g.save();if(i){g.translate(W,0);g.scale(-1,1);}
      const y=x=>815+x*.498+25*Math.cos(x/95)+Math.sin(x/42)*21+i*32;
      for(let j=0;j<39;j++){
        const x=rng(-115,407);
        tree(x,y(x)+55,rng(78,376)*clamp((439-x)/369),rnd()>.5?'#2b2254':'#211c47');
      }
      let poly=[-P,1100];
      for(let x=-P;x<580;x+=4){
        const top=y(x);poly.push(x,top);
        for(let k=0;k<10;k++) {
          const r=rng(3,24),u=x+rng(-13,13),v=top-rng(-22,30);
          circ(u,v,r,rnd()>.35?'#29234a':'#453264');
        }
      }
      poly.push(590,1100);path(poly,vertical(733,1080,'#272242','#0c0b22'));
      for(let j=0;j<780;j++){
        const x=rng(-113,568),v=y(x)+rng(-42,29);
        line(x,v,x+rng(2,12),v-rng(1,8),rnd()>.66?'#eea7ce74':'#ab88eb69',rng(.6,2.75));
      }
      for(let j=0;j<180;j++){
        const x=rng(-113,591),v=rng(y(x)-100,1120);
        if(j%5===0)glow(x,v,6,'#ffbe7c90','#fff3bd00');
        circ(x,v,rng(.42,1.47),'#fff3bfba');
      }
      g.restore();
    }
    return c;
  }
  let a,b,c,e,f;
  function init() {
    if(a)return;
    a=bay(0);b=bay(1);c=shore(0);e=shore(1);f=forefront();
  }
  window.land=function(ctx,t=0,day=0,shift=0) {
    init();g=ctx;g.save();const m=g.globalAlpha,d=clamp(day),s=Math.min(1,Math.max(-1,shift));
    function show(canvas,offset,opacity){
      if(opacity<=0)return;
      g.globalAlpha=m*opacity;g.drawImage(canvas,offset*s-P,0);
    }
    if(d<1)show(a,-20,1);
    show(b,-20,d);
    if(d<1)show(c,-63,clamp((1-d)*8));
    show(e,-63,d);
    show(f,-135,1);
    for(let i=0;i<70;i++){
      const v=Math.sin(t*1.45+i*37.112),x=((i*571.12+t*1.2)%1650)+123-20*s,y=18+i*323.877%570;
      if(v<0)continue;
      g.globalAlpha=m*v*v*.8;jewel(x,y,5.5*v,'#fff6cf');
    }
    for(let i=0;i<82;i++){
      const v=Math.sin(t*2.55+i*317.73),x=950+Math.sin(i*1.347)*369-20*s,y=740+i*353.294%332;
      if(v<0)continue;
      g.globalAlpha=m*v*.74;box(x+Math.sin(t*1.3+i)*2,y,2+v*28,1.7,'#fff6ce');
      if(i%4===0)jewel(x,y,8*v,'#fffad8');
    }
    // Tiny moving beads on the same calibrated arc as the star clock.
    for(let i=0;i<5;i++){
      const u=1.52*half+.99*Math.sin(.051*t+i*1.2566),x=980-20*s+1007*Math.cos(u),y=1008+1007*.937*Math.sin(u);
      g.globalAlpha=m*(.64+.21*Math.sin(1.2*t+3*i));
      for(let j=0;j<9;j++){
        const q=u-.0042*j*Math.cos(.051*t+i*1.2566);
        circ(980-20*s+1007*Math.cos(q),1008+1007*.937*Math.sin(q),1.7-j*.16,'#fff8d4');
      }
      jewel(x,y,10,'#fffce8');
      glow(x,y,25,'#fffaa994','#ffe2ac00');
    }
    g.restore();
  };
  window.land.preload=init;
})();
