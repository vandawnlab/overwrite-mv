// Rotate through the spoken beat. Use one smooth centre, camera and light clock throughout.
const flavor=window.rollFlavor||'A';
// Index by the incoming pair, not the number already shown in the captions.
// Keep each mode fixed through its final 49 ms of settling on the new die.
const sequence=['A','A','B','B','C'];
export function motion(u){
  let n=0;
  while(n<5 && u>=cues[n+1])n++;
  const a=max(0,u-cues[n]),p=unit(a/(cues[n+1]-cues[n]));
  const pre=1-S((u+.24)/.24), lock=S((u-2.32)/.221);
  let to=1;
  while(to<5 && u>=cues[to]+.049)to++;
  const from=to-1,version=flavor==='ABC'?sequence[from]:flavor;
  const span=version==='B'?.298:version==='C'?.286:.291;
  const linear=unit(1+(u-cues[to]-.049)/span),blend=S(linear);
  const smooth=from+blend,stage=smooth/5,arc=4*blend*(1-blend);
  const w=2*PI*u/.46154;
  let beat=0,recoil=0;
  for(let i=0;i<6;i++){
    const d=u-cues[i],b=[.94,.79,.76,1,.86,.92][i];
    beat+=b*Math.exp(-(((d-.014)/.062)**2));
    if(d>=0)recoil+=Math.exp(-d*15)*sin(29*d)*b;
  }
  const bass=Math.exp(-(((u-.70)/.045)**2))+Math.exp(-(((u-2.097)/.045)**2));
  beat+=.36*bass;
  const lerp=v=>v[from]+(v[to]-v[from])*blend;
  const ax=lerp([-.05,-.328,.13,.115,.238,.092])+.109*sin(w-.46)+pre*.74-.18*arc;
  const ay=lerp([-.118,.075,-.11,-.024,-.161,-.104])+.34*sin(w+1.995)-2.32*pre;
  const az=lerp([.062,-.086,.118,-.14,.095,-.082])+.121*sin(w*.5)+.126*arc;
  const rot=mul(Z(az*(1-.94*lock)),mul(X(ax*(1-.82*lock)),Y(ay*(1-.95*lock))));
  const fracture=S((u-2.386)/.241),burst=unit((u-2.644)/.547);
  const zoom=(lerp([1.24,1.265,1.112,1.198,1.14,1.245])+.085*beat-.025*recoil+
    (version==='B'?-.12:version==='C'?-.033:.013)*arc)*(1-.5*pre)*(1-.245*fracture+.33*S((u-2.59)/.13));
  return {u,n,from,to,version,linear,blend,rot,zoom,a,p,turn:smooth-n,arc,beat,bass,fracture,burst,
    dx:(22*sin(w*.5-.22)+5*sin(8*u)+6*recoil)*(1-lock),
    dy:(7*sin(u*11)+12*recoil-31*arc+41*pre)*(1-lock),glow:.8*beat+.36*arc+fracture*.76,stage};
}
