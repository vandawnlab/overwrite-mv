import {chorus as base} from '../src/scenes/chorus.js?original';
import {T,max,s,fx,floorShade} from '../src/scenes/draw.js';
import {bg} from '../src/scenes/signals.js';
import {portrait} from './portrait.js';
import {consoleLayer} from './console.js';
import {pulse} from './errors.js';
const start=66.441,press=start+2.59;
function execute(env,ctx,t,f){
 const u=max(0,t-start),d=t-press,g=ctx.g;
 fx(ctx,f);ctx.fx.zoom=1;ctx.fx.vignette=.58;
 const hit=pulse(d,.177,.112);
 ctx.fx.glow=.153+hit*.10;ctx.fx.scan=.23+hit*.47;
 ctx.fx.rgbSplit=.35+hit*3.65;
 bg(g,t);
 const red=s((d-.007)/.185);
 if(red>0){T(g,0,0,1,0,red);bg(g,t,0,1);g.restore()}
 portrait(g,t,u,d);
 consoleLayer(g,u,d);
 floorShade(g,.98);
}
export function chorus(take){
 base((id,at,fn,lines,moment,layout,...rest)=>id==='sim-again'?
   take(id,at,execute,lines,'小昔涟微笑着，数据不断轻颤。你按下 EXECUTE（执行），字样变成血红的 EXECUTE（处决）。画面从她的双眼之间裂开，露出金色断面。','原图轮廓遮罩、按钮错码、人物断裂与局部强闪',...rest):
   take(id,at,fn,lines,moment,layout,...rest));
}
