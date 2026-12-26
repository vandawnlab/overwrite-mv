import {objects as previous} from '../trialShards/spent.js';
import {tide} from './tide.js';
export function objects(take){
 previous((id,at,fn,lines,moment,layout,pal,enter,...rest)=>{
  if(id==='virtual-mem'){
    return take(id,at,(env,ctx,t,f)=>{
      const live=window.cyLive?.(21,t);
      if(!live)return fn(env,ctx,t,f);
      const art=Object.create(env.art,{mem:{value:live}});
      fn(Object.create(env,{art:{value:art}}),ctx,t,f)
    },lines,moment,layout,pal,enter,...rest)
  }
  if(id!=='virtual-aubergine')return take(id,at,fn,lines,moment,layout,pal,enter,...rest);
  take(id,at,(env,ctx,t,f)=>{
    fn(env,ctx,t,f);
    if(t<74.65)tide(ctx.g,t);
  },lines,moment,layout,pal,{type:'cut'},...rest)
 })
}
