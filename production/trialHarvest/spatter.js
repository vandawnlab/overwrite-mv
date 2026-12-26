// Local +X follows the blade. The leading edge opens first, the heavier beads
// lag behind, then coast beyond the frame. No per-render random state.
const tau=2*Math.PI;
const seed=i=>{
  let k=Math.imul(i ^ (i>>>16),0x45d9f3b);
  k=Math.imul(k^(k>>>16),0x45d9f3b);
  return ((k^(k>>>16))>>>0)/4294967296;
};
const fans=[
 // aim, reach, breadth, weight, droplet count
 [-.31,1490,180,1,49],[-.94,1230,117,.65,35],[-.11,950,52,.33,24],
 [.39,795,136,.78,31],[1.30,780,75,.43,24],
 [2.87,704,128,.83,34],[3.36,675,84,.67,23],[-2.16,493,38,.31,14]
];
function bead(g,x,y,r,ratio,angle){
  g.beginPath();g.ellipse(x,y,r*ratio,r,angle,0,tau);g.fill();
}
function blot(g,phase){
  // Joined lobes, needles of ink and satellite dots on the lens.
  g.beginPath();
  const pt=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];
  g.moveTo(.87,0);
  for(let i=0;i<27;i++){
    const k=i*47+phase,a=tau*(i+.5)/27,tip=.79+seed(k)**3*.78;
    const step=i%4===1?.055:.112;
    g.quadraticCurveTo(...pt(a-step,.71),...pt(a-step*.64,tip));
    g.quadraticCurveTo(...pt(a,tip+(i%4===1?1.21:.15)*seed(k+2)),...pt(a+step*.65,tip*.93));
    g.quadraticCurveTo(...pt(a+step,.73),...pt(a+tau/54,.87));
  }
  g.closePath();g.fill();
  for(let i=1;i<=24;i++){
    const k=phase+i*24,a=seed(k)*tau;
    bead(g,...pt(a,1.11+seed(k+5)*1.54),.022+.125*seed(k+2)**3,1+seed(k+1),a);
  }
}
export function spatter(g,frame,id,white=false){
  if(frame<0||frame>7.01)return;
  const a=g.globalAlpha,dt=frame+1,spread=.36+.73*(1-Math.exp(-1.03*dt))+.033*frame;
  const ink=white?['#d1d1d1','#eee','#fff','#fff']:['#6e0015','#b00019','#ee0019','#ff3445'];
  g.save();
  for(let i=0;i<fans.length;i++){
    const [angle,reach,w,fat,n]=fans[i],h=4096*(id+1)+i*311;
    const aim=angle+id*.09*Math.sin(i*3+2);
    const length=(reach-210)*spread;
    g.save();g.rotate(aim);g.translate(207+3.6*frame,0);
    // Long scythe-like tongues with lateral tears and fluid gaps.
    for(let j=0;j<5;j++){
      const k=h+j*19,span=length*(.57+.52*seed(k+10));
      const y=w*((j-2)*.36-.18-.056*frame);
      const thick=(8+35*fat)*(j===2?1.42:.21+.48*seed(k+1));
      const bend=seed(k+2)*w*.84;
      g.globalAlpha=a*(.67+.31*seed(k+7));
      g.fillStyle=ink[(j+i)%3];
      g.beginPath();
      g.moveTo(0,y*.16);
      g.quadraticCurveTo(.38*span,y*.4+bend-thick,.66*span,y*.64-thick*.54);
      g.lineTo(span*.45,y*.46+bend*.53);
      g.bezierCurveTo(span*.72,y*.7-thick,span*.78,y+thick*.34,span,y);
      g.bezierCurveTo(span*.8,y+thick*.32,span*.72,y*.87+thick*.6,span*.67,y*.72+thick*.35);
      g.quadraticCurveTo(span*.57,y*.47+bend*.44+thick*.37,span*.51,y*.52+bend*.54+thick*.26);
      g.quadraticCurveTo(span*.26,y*.22+bend*.74,0,y*.16);
      g.fill();
    }
    for(let j=0;j<n;j++){
      const k=h+1201+j*23,u=.03+seed(k)*1.16;
      const r=1.6+(6+18*fat)*seed(k+9)**3;
      const dist=u*length*(.68+seed(k+5)*.46+.026*frame);
      const offset=w*(seed(k+8)-.58)*(1+2.4*u)*spread;
      const x=dist+frame*3.3+r*2,y=offset+.17*frame*frame;
      const theta=Math.atan2(offset,dist+90);
      const ratio=1+seed(k+4)**2*(j%6===0?8.5:2.25);
      g.globalAlpha=a*(.61+.38*seed(k+2));
      g.fillStyle=ink[j%3];
      bead(g,x,y,r,ratio,theta);
      if(j%5===0){
        const tail=Math.min(dist*.74,18+ratio*r*4);
        g.beginPath();g.moveTo(x-r*.6,y-r*.8);
        g.lineTo(x-tail*Math.cos(theta),y-tail*Math.sin(theta));
        g.lineTo(x,y+r*.77);g.fill();
      }
      if(r>7&&j%3===1){
        g.fillStyle=ink[3];bead(g,x-r*.18,y-r*.56,r*.13,2.1,theta);
      }
    }
    g.restore();
  }
  // Ballistic drops leave the red arc at different speeds.
  for(let j=0;j<168;j++) {
    const k=j*57+id*4021,theta=tau*seed(k+1);
    const radius=(226+780*seed(k+5)**1.58)*(1+.08*frame);
    const size=1.2+seed(k+7)**5*14;
    const x=radius*Math.cos(theta),y=radius*Math.sin(theta);
    g.globalAlpha=a*(.67+.32*seed(k+37));g.fillStyle=ink[j%3];
    bead(g,x,y,size,1+1.4*seed(k+8),theta);
    if(size>6)bead(g,x+size*2*Math.cos(theta+.45),y+size*2*Math.sin(theta+.45),size*.23,1.5,theta);
  }
  const lens=[[-276,-305,38],[-315,-380,12],[331,-605,63],[437,-741,28],[412,-711,12],[634,-167,47],[570,-225,18],[666,-799,34],[726,-814,12],[88,489,43],[107,381,23],[-593,94,105],[-477,-72,31],[44,721,97],[156,611,25],[1227,-466,138],[996,-490,44],[756,-997,70]];
  for(let i=0;i<lens.length;i++){
    const [x,y,r]=lens[i],k=i*43+51*id+11;
    const growth=1-Math.exp(-1.53*Math.max(0,dt-.35-seed(k)*.84));
    if(growth<.01)continue;
    g.save();g.translate(x*(1+.009*frame),y*(1+.008*frame)+id*32);
    g.rotate(Math.atan2(y,x)+.28);g.scale(r*1.46*growth,r*.76*growth);
    g.globalAlpha=a*(.75+.21*seed(k+6));g.fillStyle=ink[i%3];
    blot(g,k);g.restore();
  }
  g.restore();
}
