import {sentence} from './sentence.js';
import {coda as sequence} from '../src/scenes/coda.js?base';
import {lastLook} from './lastLook.js';
export function coda(take){
 sequence((id,at,fn,lines,moment,layout,pal,enter)=>{
   if(id==='yes')take(id,at,lastLook,lines,'收到信号　吗','火海、泪光、微笑与黑底白线稿',pal,{type:'glitch',dur:.112});
   else if(id==='end')take(id,at,sentence(fn),lines,'执行的双语字样横断坠落，留下血红的处决。','终端、碎字与署名',pal,enter);
   else take(id,at,fn,lines,moment,layout,pal,enter);
 })
}
