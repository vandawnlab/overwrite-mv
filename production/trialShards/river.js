import {chorus as original} from '../trialExecute/execute.js';
import {gallery} from './gallery.js';
import {heart,burstTail} from './heart.js';
import {impact} from './impact.js';
import {trap} from './trap.js';
export function chorus(take){
 original((id,at,fn,lines,moment,layout,pal,enter,...rest)=>{
   if(id==='sim-gallery'){
     fn=gallery; moment='十一张记忆碎片从四面八方飞来，在每个重拍落到眼前。';
     layout='星空回廊、切面玻璃与十一幅回忆'; enter={type:'circle',dur:.19};
   }else if(id==='sim-heart'){
     fn=heart; moment='昔涟化成微光，聚为一颗心，收紧后炸成漫天星尘。';
     layout='掌心、星尘、心跳与冲击波'; enter={type:'fade',align:'center',dur:.143};
   }else if(id==='sim-again'){
     const before=fn;
     fn=(env,ctx,t,f)=>{before(env,ctx,t,f);burstTail(env,ctx,t);impact(ctx.g,t)};
     enter={type:'fade',align:'center',dur:.112};
     layout+='、斩击飞溅';
   }else if(id==='sim-trap'){
     fn=trap;layout='十二泰坦纹章自瞳孔向外扩散、加速';
   }
   take(id,at,fn,lines,moment,layout,pal,enter,...rest);
 });
}
