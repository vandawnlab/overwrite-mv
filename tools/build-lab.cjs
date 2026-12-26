// Slice only the functions used in the local, classic-script demo.
const fs=require('node:fs'), path=require('node:path');
const home=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(home,'production',p),'utf8').replace(/\r\n/g,'\n');
function part(code,from,until) {
  const a=code.indexOf(from), b=code.indexOf(until,a+1);
  if(a<0||b<0) throw Error('Check boundaries '+from+' / '+until);
  return code.slice(a,b);
}
const geom=read('trialTitans/sine-geometry.retake.js');
const silk=read('trialInfinity/silk.js'), heart=read('trialShards/heart.js');
const chunks=[
  '// Generated with node tools/build-lab.cjs from the MIT sources in production/.',
  '// Nyankomint / adaptation by Dawn. See LICENSE. No art or audio is embedded.',
  '(() => { "use strict";',
  read('src/scenes/draw.js').replace(/^export /gm,''),
  'function silkDemo(){',
  part(silk,'const N=','// Diffuse'),
  `let draw;
    return (g,u)=>{
      draw??=gpu();
      const a=TAU*u/(10*P), phase=.08+u/(4*P)-.007*sin(u*TAU/P);
      const M=orientation(.24*sin(a*1.27+.60),.40*sin(a-.53),.086*sin(a*1.60+.7)+.015);
      T(g,960,537,2.48);
      for(let i=0;i<38;i++){
        const q=i/38, [x,y]=project(curvePoint(q),M);
        spot(g,x,y,94,sin(TAU*(q-phase))>0?'#ff41b4':'#477bff',.155);
      }
      g.drawImage(draw(M,phase,a),-W/2,-H/2,W,H);
      for(let j=0;j<2;j++){
        const [x,y,z]=project(curvePoint(phase+j*.5),M);
        const strength=1-(1-s((Math.hypot(x,y)-21)/60))*(1-s((z+9)/30));
        spot(g,x,y,54,'#f8ddff',.5*strength);
        star(g,x,y,16,'#fff7ff',strength,.1);
      }
      g.restore();
    };
  }`,
  part(geom,'const lilac=', 'function chart('),
  part(geom,'function stroke(', 'function hero('),
  read('sine.js'),
  'function heartDemo(){',part(heart,'const start=', 'export function burstTail'),
  'return (g,u,art)=>release({art:{back:art}},g,u)}',
  'const scenes=[silkDemo(),(g,t)=>wave({}, {g,fx:{}}, 37.127+t, {t,lowEnv:.35}),heartDemo()];',
  'window.drawStudy=(index,g,t,art)=>scenes[index](g,t,art);',
  '})();'
];
const dest=path.join(home,'lab/shots.js'),built=chunks.join('\n')+'\n';
if(process.argv.includes('--check')){
  if(fs.readFileSync(dest,'utf8').replace(/\r\n/g,'\n')!==built)throw Error('Rebuild lab/shots.js');
}else fs.writeFileSync(dest,built);
