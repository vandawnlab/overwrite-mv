import {fracture as original} from '../src/scenes/fracture.js?liveReach';
let surface,mask;
// The original palm must meet YOU at (1275,576), even in close-up.
// Mix premultiplied colours across the inside of the sleeve to anchor that hand.
function reachPlate(original,actor){
 if(!surface){
   const c=document.createElement('canvas');c.width=1586;c.height=992;
   surface=c.getContext('2d');
   mask=surface.createLinearGradient(1047,0,1195,0);
   mask.addColorStop(0,'#fff0');mask.addColorStop(1,'#fff');
 }
 const g=surface;
 g.globalCompositeOperation='copy';g.drawImage(actor,0,0,1586,992);
 g.globalCompositeOperation='destination-out';g.fillStyle=mask;g.fillRect(0,0,1586,992);
 if(!g.anchor){
   let c=document.createElement('canvas');c.width=1586;c.height=992;
   let a=c.getContext('2d');a.drawImage(original,0,0);a.globalCompositeOperation='destination-in';
   a.fillStyle=mask;a.fillRect(0,0,c.width,c.height);g.anchor=c;
 }
 g.globalCompositeOperation='lighter';g.drawImage(g.anchor,0,0);
 return g.canvas;
}
export function fracture(take){
 original((id,at,fn,...args)=>{
  if(id!=='fr-reach'&&id!=='fr-match')return take(id,at,fn,...args);
  take(id,at,(env,ctx,t,f)=>{
    const plate=window.cyLive?.(5,t);
    if(!plate)return fn(env,ctx,t,f);
    const art=Object.create(env.art,{veil:{value:reachPlate(env.art.veil,plate)}});
    fn(Object.create(env,{art:{value:art}}),ctx,t,f);
  },...args)
 })
}
// POSE
export function pose(id,t){
 const {sin,cos,exp,PI,min,max}=Math;
 const u=t-107.225,h=t-110.048;
 const s=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
 const e=(a,b)=>s((u-a)/(b-a)),b=(time,width)=>exp(-(((u-time)/width)**2));
 const lean=e(.52,1.49)-.58*e(1.58,2.86);
 const breath=.1+.49*b(.34,.53)+.83*b(1.93,.57)+.20*e(2.39,2.82)-.14*e(3,3.65);
 const catchYou=e(1.20,1.39)-.36*e(1.68,2.78);
 const release=s((h+.045)/.27),still=1-.94*s((h+.2)/.26);
 const lids=1-.139*b(.618,.13)-.041*b(.907,.074)-.054*b(2.643,.09)-.11*release;
 return {
  ParamAngleX:-2.74+6.65*lean+.37*still*sin(5.5*u)+.32*release,
  ParamAngleY:-1.6+2.8*e(-.12,1.08)-3.08*e(1.4,2.81)-.72*release,
  ParamAngleZ:-.50+1.22*e(.06,1.72)-.98*e(1.96,2.87),
  ParamEyeBallX:.04+.48*catchYou+.025*still*sin(9*u),
  ParamEyeBallY:.10-.38*e(1.28,1.65)+.14*e(1.89,2.73)+.013*still*sin(16*u),
  ParamEyeLOpen:lids,ParamEyeROpen:lids+.022*b(.59,.13),
  ParamBrowLY:.09+.19*lean,ParamBrowRY:.074+.14*lean,
  ParamMouthForm:-.08-.13*e(1.15,2.1),ParamMouthOpenY:.09*breath,
  ParamBodyAngleX:.33*lean,ParamBodyAngleY:.65*breath,ParamBodyAngleZ:.10*sin(u),
  ParamBreath:breath,
  ParamHairFront:(.33*sin(u*3.4-.5)+.106*sin(u*6.2))*(1-.53*release),
  ParamHairBack:.59*sin(u*2.25-1.63)+.16*sin(u*3.32-.4)
 };
}
