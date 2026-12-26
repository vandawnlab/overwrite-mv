import {fracture as sequence} from '../src/scenes/fracture.js?base';
import {waves} from './waves.js';

// The same photo follows the original YOU.ptr frame through the orbit and the failed deletion.
// Compose the landscape shot on the two faces. The existing cursor falls just below their eye line.
let pair;
function memory(fn){
  return (env,ctx,t,f)=>{
    if(!pair){
      const src=window.finale.together;
      const canvas=document.createElement('canvas');
      canvas.width=Math.round(src.width*.84);canvas.height=src.height;
      canvas.getContext('2d').drawImage(src,0,0);
      const art=Object.create(env.art,{
        pics:{value:{...env.art.pics,5:canvas}},
        eye:{value:canvas}
      });
      pair={...env,art};
    }
    fn(pair,ctx,t,f);
  }
}
export function fracture(take){
  sequence((id,at,fn,lines,moment,layout,...rest)=>{
    if(id==='fr-answer'||id==='fr-waves'){
      take(id,at,waves,lines,'星魂相互靠近，昔涟的影像渐渐失真。','两枚星魂碎片与双声道波形',...rest);
    }else if(['fr-memory','fr-erase','fr-protect','fr-refuse'].includes(id)){
      take(id,at,memory(fn),lines,moment,'昔涟与开拓者的合照 · '+layout,...rest);
    }else take(id,at,fn,lines,moment,layout,...rest);
  })
}
