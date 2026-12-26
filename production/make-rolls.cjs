'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r/g,'');
const save=(p,x)=>fs.writeFileSync(p,x);
const src=read('trialDice/poly.js'),mid=src.indexOf('const rand='),end=src.indexOf('export function dice(g,m');
const motion=read('trialDice/path.inc');
const panel=read('trialDice/panels.glsl');
const poly=(src.slice(0,src.indexOf('// Each object'))+motion+'\n'+src.slice(mid,end))
 .replace('void main(){','uniform float progress,layerSign,activeFace;\n'+panel+'\nvoid main(){')
 .replace('float depth=7.8-w.z;','panels(w,norm,faceNormal);\n float depth=7.8-w.z;')
 .replace('uniform float splitLight,inkHit;','uniform float splitLight,inkHit,layerSign,progress,joining;')
 .replace('if(shell<.5){',`if(abs(layerSign)>.5 && shell<.5)discard;
  if(shell>1.5 || (abs(layerSign)>.5&&!gl_FrontFacing)){
    vec3 m=normalize(faceNormal);
    float k=dot(m,vec3(.38,.67,.55))*.5+.5;
    float sweep=spike(16.*(dot(p,vec3(.57,.67,.38))-3.4*progress+1.64));
    float rim=spike(seam*75.)+.11*spike(seam*18.);
    vec3 garnet=mix(vec3(.057,.003,.028),vec3(.44,.067,.046),k*k);
    vec3 edge=vec3(1.,.56,.16)*(1.01+.91*sweep)+vec3(.8,.11,.15)*joining;
    colour=vec4(garnet+edge*(.36*sweep+rim*(.5+.4*k))+.10*cream*spike(39.*(seam-.038)),1.);return;
  }
  if(shell<.5){
    if(abs(layerSign)>.5)discard;`)
 .replace('uniform sampler2D relief;','uniform sampler2D relief; uniform mat3 strike;')
 .replace('dot(slope,slope))))*local','dot(slope,slope))))*strike')
 .replace('colour=vec4(col,1.);',`float micro = abs(layerSign)>.5?sin(progress*3.14159):joining;
  col+=vec3(1.,.38,.092)*micro*(.37*ink+.38*spike(37.*seam));
  if(joining>0.)col+=vec3(1.,.63,.239)*.25*joining*spike(14.*(dot(p,vec3(.57,.67,.38))-3.4*progress+1.64));
  colour=vec4(col,1.);`)
 .replace("['zoom','glow','local'","['strike','progress','layerSign','joining','zoom','glow','local'")
 .replace('return {gl,canvas,loc,ranges,tex,medal};','return {gl,canvas,loc,ranges,tex,medal,data};')
 +read('trialDice/crystal.inc')+'\n'+read('trialDice/render.inc');
assert(mid>0&&end>0&&poly.includes('panels(w,norm,faceNormal)'));
const grade=`function gradient(m,colors){
 const a=parseInt(colors[m.from].slice(1),16),b=parseInt(colors[m.to].slice(1),16);
 return '#'+[16,8,0].map(x=>Math.round(L((a>>x)&255,(b>>x)&255,m.blend)).toString(16).padStart(2,'0')).join('');
}
`;
const count=read('trialDice/count.js').replace("from './poly.js'","from './flow.js'")
 .replace("impactPlate(g,u,m);","// Keep the background plate continuous.")
 .replace('const shock=p+.37*m.beat;', 'const shock=.24*p+.27*m.beat;')
 .replace('noise(g,t,33,.84,.13+.21*shock);','noise(g,t,33,.56,.065+.10*shock);')
 .replace('q.glitch=.046*m.beat+.18*light;','q.glitch=.16*light;')
 .replace('q.rot=(m.n%2?1:-1)*.018*shock;','q.rot=.0025*sin(u*14)*shock;')
 .replace(/ if\(m.n===3.*\n/,'\n')
 .replace('q.zoomBlur=(p>.025?.086*p:0)+.06*m.arc**2+.031*light;','q.zoomBlur=.009*p+.005*m.arc**2+.031*light;')
 .replace('q.shake=[12*sin(u*131)*shock,-16*cos(u*113)*shock];','q.shake=[4*sin(u*87)*shock,-5*cos(u*82)*shock];')
 .replace('1+.118*beat','1+.064*beat').replace('if(a<.105){','if(a<.045){')
 .replace('function back(g,u,m){',grade+'function back(g,u,m){')
 .replace('imp=w*hit(dt,9),c=palette[n]','imp=.72*w*hit(dt,9),c=gradient(m,palette)')
 .replace('1060,[','1060,gradient(m,[').replace("'#6c0010'][n]","'#6c0010'])")
 .replace('q.rays=.061+.122*p;','q.rays=.041+.063*p;')
 .replace('q.zoom=1+.032*shock+.033*m.arc;','q.zoom=1+.023*shock+.007*m.arc;');
save('trialDice/flow-count.js',count);
const dust=fs.existsSync('trialDice/stardust.js');
save('trialDice/flow.js',(dust?"import {stardust} from './stardust.js';\n":'')+poly);
