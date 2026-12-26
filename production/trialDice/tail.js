import {after as direct} from '../trialDirect/descent.js';
import {fallout} from './count.js';
export function after(take){
 direct((id,at,render,...rest)=>{
   if(id!=='last-word')return take(id,at,render,...rest);
   take(id,at,(env,ctx,t,f)=>{
     render(env,ctx,t,f);
     if(t-at<.32)fallout(env,ctx,t,f);
   },...rest)
 })
}
