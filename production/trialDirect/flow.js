// Analytic particle transport around Iron Tomb. The two draws share one set
// of projected streamlines. The machine is composited between their depth passes.
const {sin,cos,abs,pow,sqrt,min,max,floor}=Math;
const tau=2*Math.PI,N=384,stride=7;
const fract=x=>x-floor(x);
let seed=1597334677;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const bell=()=>rnd()+rnd()+rnd()-1.5;

function stream(count,r,y,tilt,pitch,speed,phase,weight){
  const strands=new Float32Array(count*8);
  for(let i=0;i<count;i++){
    const j=i*8,wing=i%11;
    const spray=wing<2, spread=spray?118:wing<6?26:8;
    strands[j]=rnd();                      // angular seed in revolutions
    strands[j+1]=bell()*(spray?.112:.023);
    strands[j+2]=bell()*spread;
    strands[j+3]=bell()*spread;
    strands[j+4]=(wing%3)-1;
    strands[j+5]=.6+2.3*pow(rnd(),2.9)+(i%53===1?1.7:0);
    strands[j+6]=.38+.62*rnd();
    strands[j+7]=tau*rnd();
  }
  return {count,r,y,tilt,pitch,speed,phase,weight,strands,nodes:new Float32Array((N+1)*stride)};
}
const currents=[
  stream(1440,701,520,-.29,.165,.296,.42,1),
  stream(1050,522,534,.42,.295,-.354,2.64,.83),
  stream(740,341,329,.32,-.19,.397,4.78,.69),
  stream(760,435,732,-.212,.128,.445,1.23,.67)
];

let atlas;
function textures(){
  const c=document.createElement('canvas');
  c.width=384;c.height=96;
  const g=c.getContext('2d');
  function glow(x,stops){
    const grad=g.createRadialGradient(x,48,0,x,48,48);
    for(const [at,color] of stops)grad.addColorStop(at,color);
    g.fillStyle=grad;g.fillRect(x-48,0,96,96);
  }
  glow(48,[[0,'#ffd5ab'],[.19,'#ff4734'],[.42,'#ed0017b0'],[1,'#bd000000']]);
  glow(144,[[0,'#ff1021'],[.27,'#ed0017cc'],[.67,'#be000927'],[1,'#9f000000']]);
  glow(240,[[0,'#fff3e5'],[.08,'#ff9473'],[.19,'#ff171aca'],[.45,'#fa000744'],[1,'#e2000000']]);
  glow(336,[[0,'#df001bbd'],[.3,'#b4000e6f'],[.67,'#7d000b28'],[1,'#51000800']]);
  return c;
}
function project(m,t,k){
  const a=m.nodes,p=m.phase,rest=1-k;
  const tilt=m.tilt+.063*sin(t*1.08+p)+.21*k*sin(p),ct=cos(tilt),st=sin(tilt);
  const pitch=m.pitch+.094*cos(p+t*1.56);
  const scale=pow(rest,.86);
  for(let i=0,j=0;i<=N;i++,j+=stride){
    const theta=tau*i/N,ca=cos(theta),sa=sin(theta);
    const curl=3*theta+p-2.51*t;
    const radius=m.r*scale*(1+.071*cos(2*theta+p+.57*t)+.039*cos(curl));
    const d=sa*radius;
    const f=1/(1-d/2950);
    const x=radius*ca;
    const y=d*pitch+scale*(26*sin(2*theta-p+t*.93)+13*cos(curl));
    const u=theta-t*m.speed*tau;
    const knot=.5+.5*sin(u*3+p-.74*t+.46*cos(curl));
    const light=.27+.55*knot*knot+.18*sin(u*8+p)*sin(u*8+p);
    a[j]=1151-rest*9+f*(x*ct-y*st);
    a[j+1]=206+(m.y-206)*rest+f*(x*st+y*ct);
    a[j+2]=sa;                                // signed depth
    a[j+3]=f*pow(rest,.7);
    a[j+4]=(10+13*sin(curl*.9+theta*.3))*sin(6*theta+2*t+p); // braid
    a[j+5]=light;
    a[j+6]=sin(5*theta+p+t*2.7);
  }
}
let lastT,lastK;
export function flow(g,t,pass,options={}){
  const {strength=1,collapse=0,beat=0}=options;
  const k=max(0,min(1,collapse)),front=pass==='front';
  if(strength<=.001||k>=.9999)return;
  if(!atlas)atlas=textures();
  if(t!==lastT||k!==lastK){
    for(const m of currents)project(m,t,k);
    lastT=t;lastK=k;
  }
  g.save();
  const alpha=g.globalAlpha*strength*(.94+.16*beat)*pow(1-k,.5);
  g.globalCompositeOperation='lighter';
  g.lineCap='round';
  for(const m of currents){
    const a=m.nodes,b=m.strands;
    const spin=t*m.speed+(m.speed>0?1:-1)*(.66*k+.17*k*k);
    const base=alpha*m.weight*(front?1:.76);
    // Multiple filaments carry a pulse of light through the red dust.
    for(let lane=-1;lane<=1;lane++){
      for(let j=0;j<N*stride;j+=stride){
        if((a[j+2]>=0)!==front)continue;
        const r=j+stride,light=a[j+5],f=a[j+3];
        const off=i=>lane*a[i+4]*a[i+3]*.67;
        g.globalAlpha=min(.82,base*(.11+.48*light*light)*(lane?.56:1));
        g.lineWidth=max(.46,(lane?.79:1.5)*f);
        g.strokeStyle=lane?'#ff1324':'#f51014';
        g.beginPath();g.moveTo(a[j],a[j+1]+off(j));g.lineTo(a[r],a[r+1]+off(r));g.stroke()
      }
    }
    // A few broad, soft patches of haze. The pulse travels with the stream.
    for(let j=0;j<N*stride;j+=4*stride){
      if((a[j+2]>=0)!==front)continue;
      const w=(93+69*a[j+5])*a[j+3];
      g.globalAlpha=min(1,.155*base*a[j+5]);
      g.drawImage(atlas,288,0,96,96,a[j]-w*.5,a[j+1]-w*.5,w,w);
    }
    // Densest at the braid, with a much wider, sparser turbulent fringe.
    for(let i=0,j=0;i<m.count;i++,j+=8){
      const u=N*fract(b[j]+spin*(1+b[j+1]));
      const idx=floor(u),v=u-idx,l=idx*stride,r=l+stride;
      const z=a[l+2]+v*(a[r+2]-a[l+2]);
      if((z>=0)!==front)continue;
      const phase=b[j+7],lane=b[j+4],f=a[l+3];
      const flutter=sin(phase+t*4.1+a[l+6]);
      const x=a[l]+v*(a[r]-a[l])+f*(b[j+2]+lane*14*a[l+6]+3*flutter);
      const y=a[l+1]+v*(a[r+1]-a[l+1])+f*(b[j+3]+lane*a[l+4]+5*flutter);
      const size=b[j+5]*(1.16+.19*z)*(.64+.36*f);
      let energy=base*b[j+6]*(.44+1.16*a[l+5])*(.84+.16*flutter);
      // Keep the central star legible even through a near-side crossing.
      if(front && k<.5&&abs(x-1142)<122&&abs(y-500)<115)
        energy*=.45+.55*min(1,(abs(x-1142)+abs(y-500))/115);
      const w=size*(i%53===1?7.2:4.25);
      g.globalAlpha=min(.99,energy);
      const sprite=i%29===1?192:i%3?96:0;
      g.drawImage(atlas,sprite,0,96,96,x-w*.5,y-w*.5,w,w);
      if(i%4===1||i%53===1){
        // Short velocity-aligned traces. During implosion the radial term takes over.
        const ds=-(m.speed>0?1:-1)*(.49+1.9*b[j+6]**3)*(1+4*k);
        const sink=k*(1-k)*.34;
        const dx=(a[r]-a[l])*ds+(x-1151)*sink,dy=(a[r+1]-a[l+1])*ds+(y-206)*sink;
        g.globalAlpha=min(.78,energy*(.49+1.45*k));
        g.lineWidth=max(.5,size*.72);
        g.strokeStyle=i%53===1?'#ff9a77':'#f30417';
        g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke();
      }
    }
  }
  g.restore();
}
