import { sequence } from './shot.js';
import { prologue,loop } from './loop.js';
import { count } from './count.js';
import { O,S,D,H,END,P } from './draw.js';
import { after } from './finale.js';
export async function buildShots(env){
 let defs=[];
 function take(id,at,fn,lines,moment,layout,palette='error',enter={type:'cut'}){
   defs.push({id,at,lines,moment,layout,palette,enter,hud:0,render(ctx,t,f){fn(env,ctx,t,f)}})
 }
 for(const module of ['start','geometry','chorus','objects','fracture','breach','coda']){
   (await import('./'+module+'.js'))[module](take);
 }
 take('opening',O,prologue,null,'昔涟请你再叫她一次。','彩色侧身与伸向掌心的指针','on');
 for(let i=0;i<12;i++)take('exec-'+(i+1),env.lyrics.start(i+65),loop,[i+65,i+65],['姓名写入受阻','名字未能保存','发送失败','等不到回复','光标按下停止','权限移交','发梢侵蚀','名字损坏','姓名清空','错误行堆叠','指针被接管','进程覆写'][i],i<6?'循环与彩色人物':i<9?'逐行错版':'终端与十二次执行','error',i===0?{type:'slices',bands:8,dur:.19}:i===6?{type:'zoom',dur:.2,x:.68,y:.36}:i===9?{type:'glitch',dur:.15}:{type:'cut'});
 for(let i=0;i<6;i++)take('count-'+(i+1),[158.989,159.451,159.912,160.374,160.835,161.297][i],count,[77+Math.floor(i/2),77+Math.floor(i/2)],'骰面 '+(i+1)+'，失去'+['声音','视觉','触觉','记忆','名字','自我'][i],'三维旋转与权限扣除','error',i?{type:'cut'}:{type:'zoom',dur:.25,y:.44});
 after((id,t,fn,lines,...args)=>take(id,t,fn,lines.map(n=>n+65),...args));
 return sequence(defs,END+.08)
}
export const buildScenes=buildShots;
