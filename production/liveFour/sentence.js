import {verdict} from './verdict.js';
import {R,s,sat,T,rect,line,txt,mono,sans,cream,pink,blue,fx,crop,star,spot} from '../src/scenes/draw.js';
import {noise} from '../src/scenes/noise.js';
import {splatter} from '../trialEnd/splatter.js';

const {min,max,abs,exp,sin,cos}=Math;
const strike=12387,red='#e60017',night='#08050c';
const zh='"Microsoft YaHei",sans-serif';

// Use shaped widths from the actual preview fonts, so a glyph never changes position
// when its upper and lower pieces become independently animated fragments.
function lettering(g,row,age,final){
  const word=row?'Overwrite':final?'处决':'执行';
  const size=(row?48:42)*(final?1.16:1);
  const font=row?sans:zh,weight=row?800:700;
  const y=row?1001:934;
  g.font=weight+' '+size+'px '+font;
  const width=g.measureText(word).width;
  const x0=960-width*.5;
  const col=final?'#ef0019':'#ff9ac5';
  const a=age;
  g.shadowColor=final?'#b00018':'#21041c';g.shadowBlur=final?16:4;
  for(let i=0;i<word.length;i++){
    const left=x0+g.measureText(word.slice(0,i)).width;
    const w=g.measureText(word[i]).width;
    const ink=!final&&!row&&i===1?cream:col;
    if(final||a<0){txt(g,word[i],left,y,size,ink,font,weight);continue}
    for(const side of [-1,1]){
      const seed=721+i*19+row*185+(side>0?9:0);
      const delay=.014*R(seed+99);
      const t=max(0,a-delay);
      const x=left+w*.5;
      const motion=s(t/.09);
      const vx=(x-960)*3.4+side*(105+R(seed)*87)+(R(seed+1)-.5)*386;
      const lift=side<0?-240-R(seed+6)*74:63+R(seed+2)*85;
      const dx=t*vx+side*(age>=0?19+94*motion:0);
      const dy=(2390+680*R(seed+3))*t*t+lift*t+side*6*motion;
      const turn=(R(seed+4)-.5)*12.3*t*motion;
      T(g,x+dx,y+dy,1,turn);
      crop(g,-w*.5-5,side<0?-60:0,w+10,60);
      txt(g,word[i],-w*.5,0,size,ink,font,weight);
      if(t<.15)line(g,-w*.46,0,w*.46,0,'#fff7ed',2,(1-s(t/.15))*.83);
      g.restore();
    }
  }
  g.shadowBlur=0;
}
function swipe(g,y,age,length){
  if(age<-.022||age>.124)return;
  const x=960+length*(s((age+.022)/.045)-.5);
  const k=1-s((age-.008)/.11);
  T(g,0,0,1,0,k);
  g.shadowColor='#ff0019';g.shadowBlur=17;
  line(g,960-length*.5,y,x,y,'#f00019',5.4);
  line(g,960-length*.5,y,x,y,'#fff2ed',1.72);
  spot(g,x,y,38,'#ff0614',.88);
  star(g,x,y,17,cream);
  g.restore();
}
export function sentence(original){
  return (env,ctx,t,f)=>{
    const g=ctx.g,n=Math.round(t*60),u=t-205.94,age=(n-strike)/60;
    // Preserve the actual signature card, its entry and all original black frames.
    if(u>=1.84){original(env,ctx,t,f);return}
    const fade=1-s((n-12440)/26),flash=age<0?0:exp(-35*age);
    fx(ctx,f,.16,.17*exp(-u*11));
    ctx.fx.glow=.19+.24*flash;
    ctx.fx.zoom=1+.02*flash;
    ctx.fx.glitch=.041*exp(-u*13)+.075*flash;
    ctx.fx.rgbSplit=.39+2.6*flash;
    ctx.fx.shake=[4*flash*sin(n*2),3*flash*cos(n*3)];
    ctx.fx.streak=.24*flash;ctx.fx.scan=.28;
    rect(g,0,0,1920,1080,night);
    T(g,0,0,1,0,fade);
    if(age<0){
      noise(g,u,68,1.33,.55*(1-s(u/.61)),[60,291,1801,444]);
    }else{
      spot(g,1036,485,667,'#52000a',.18+.25*flash);
      splatter(g,age);
    }
    T(g,960,493);
    g.shadowColor='#070009';g.shadowBlur=9;
    txt(g,'world.',-174,0,119,cream,mono,800,'right');
    txt(g,'(me);',326,0,119,cream,mono,800);
    if(age>=0){g.shadowColor='#63000c';g.shadowBlur=20}
    txt(g,'execute',-174,0,119,age<0?pink:red,mono,800);
    rect(g,697,-52,11,104,age<0?blue:red,age<.35?1:.6);
    g.restore();
    // A white hairline travels through the statement just before the red hit.
    if(age<0){
      const k=s((age+.19)/.19);
      line(g,109,493,109+1696*k,493,cream,2.4,.84*k);
      star(g,109+1696*k,493,14*k,cream,k);
    }else if(age<.125){
      line(g,110,493,1810,493,red,3.4,(1-s(age/.125))*.9);
    }

    if(age<.40){
      // At the strike, split both baselines on frame 12387. Part the two
      // curtains of glyphs to clear the fresh calligraphy below the code.
      T(g,0,0,1,0,1-.54*s(age/.095));
      lettering(g,0,age,false);lettering(g,1,age,false);
      g.restore();
      swipe(g,934,age,546);swipe(g,1001,age,646);
    }
    if(n>=strike)verdict(g,age);
    g.restore();
    // One short pink-to-red flash, without a second strobe over the subtitles.
    if(flash>0){
      rect(g,0,0,1920,1080,'#fa001b',flash*.38);
      rect(g,0,0,1920,1080,'#fff1ec',flash*flash*.42);
    }
  };
}
