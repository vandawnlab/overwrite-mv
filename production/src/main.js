import { createEngine } from './engine/engine.js';
const get=p=>fetch(p).then(r=>r.json());
window.ready=(async()=>{
  const cfg=await get('config.json'), audio=document.querySelector('audio'),canvas=document.querySelector('#pv');
  const [featuresData,lyricsData]=await Promise.all([get(cfg.paths.features),get(cfg.paths.lyrics)]);
  const e=await createEngine({canvas,width:canvas.width,height:canvas.height,cfg,featuresData,lyricsData});
  const origin=cfg.excerpt.startFrame/cfg.excerpt.fps;
  window.render=t=>e.renderFrame(t+origin);
  window.render(0);
  const tick=()=>{window.render(audio.currentTime);if(!audio.paused)requestAnimationFrame(tick)};
  audio.onplay=tick; audio.onseeked=()=>window.render(audio.currentTime);
  window.onkeydown=ev=>{if(['Space','ArrowRight','ArrowLeft'].includes(ev.code)){
    ev.preventDefault(); if(ev.code==='Space')audio.paused?audio.play():audio.pause();
    else {audio.pause();audio.currentTime=Math.max(0,audio.currentTime+(ev.code==='ArrowRight'?1:-1)/60)}
  }};
})();
