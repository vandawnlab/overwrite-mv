// POSE
export function pose(id,t){
 const {sin,cos,exp,PI,min,max}=Math;
 const s=v=>{v=max(0,min(1,v));return v*v*(3-2*v)};
 const bump=x=>exp(-x*x);
 if(id===8){
   const u=t-188.43,w=1-s((u-.79)/.34);
   return {ParamAngleX:3.3*s(u/.67)*w,ParamAngleY:-1.8*w*sin(u*4),ParamAngleZ:.66*sin(u*4)*w,ParamBodyAngleX:.8*w,ParamBodyAngleZ:-.26*w,ParamBreath:.62*w,ParamHairFront:.34*w*sin(4.92*u+.32),ParamHairBack:.72*w*sin(4.33*u-1.21)}
 }
 const u=t-81.354,h=t-83.576,w=1-s((h+.19)/.19),leap=bump((h+.055)/.095);
 const lid=1-w*(.22*bump((u-1.09)/.085)+.18*leap);
 // Cubism operates the eyelids and gaze. Shared neck, tail and ear joints
 // are skinned on a single continuous mesh in memRig.js, after compositing.
 return {ParamAngleX:0,ParamAngleY:0,ParamAngleZ:0,ParamEyeLOpen:lid,ParamEyeROpen:lid,
 ParamEyeBallX:w*(.45-.35*s((u-1.24)/.6)),ParamEyeBallY:.27*w*cos(u*2.89),ParamBodyAngleX:0,ParamBodyAngleZ:0,
 ParamBreath:0,ParamHairFront:0,ParamHairBack:0}
}
