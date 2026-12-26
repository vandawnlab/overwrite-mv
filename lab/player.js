// SPDX-License-Identifier: MIT
// The player samples a frame index. Offline export calls precisely the same function.
(() => {
  const $=id=>document.getElementById(id);
  const scenes=[
    {id:'silk',n:300, title:'莫比乌斯丝带',sub:'01   /   WEBGL 2',source:'trialInfinity/silk.js',
     topic:'为什么交点不会穿帮？',body:'沿双环取样，给每个位置搭一组局部坐标。丝带和 112,000 个微粒共用这条路径，深度缓冲决定交点处哪一边在前面。'},
    {id:'sine',n:214,title:'割线到切线',sub:'02   /   CANVAS 2D',source:'sine.js',
     topic:'把极限变成一个动作',body:'蓝星逐渐靠近光标，两点的横向间距 Δx 缩到零。停在第 175 帧附近，看割线怎样变成切线，再折成双环。'},
    {id:'heart',n:158,title:'星光聚成心',sub:'03   /   WEBGL 2',source:'trialShards/heart.js',
     topic:'粒子从哪里来？',body:'只在星形里有颜色的地方取样。每个粒子保留起点与颜色，先飞向心形曲线，再收缩为一束光。第 125 帧开始向外释放。'}
  ];
  const canvas=$('pv'),g=canvas.getContext('2d',{alpha:false});
  const art=document.createElement('canvas');
  art.width=art.height=1254;
  function fillArt(){
    const p=art.getContext('2d');
    p.translate(761,551);
    const gradient=p.createLinearGradient(-316,-338,335,364);
    ['#ff6caa','#ffc8e4','#fff5d7','#9699ff','#3ce4ff'].forEach((c,i)=>gradient.addColorStop(i/4,c));
    p.fillStyle=gradient;
    // A self-contained emblem instead of the private illustration.
    p.fill(new Path2D('M0 -436 Q53 -48 406 0 Q55 52 0 436 Q-46 63 -406 0 Q-52 -41 0 -436 Z'));
    p.strokeStyle=gradient;
    for(let k=0;k<3;k++){
      p.beginPath();p.lineWidth=k===0?9:4;
      p.ellipse(0,0,392+k*19,201+k*12,-.56,0,Math.PI*2);p.stroke();
    }
    for(let i=0;i<16;i++){
      p.rotate(Math.PI/8);p.fillRect(-4,-344,8,i%2?17:9);
    }
  }
  fillArt();
  const tau=Math.PI*2;
  function stars(t){
    const grad=g.createRadialGradient(970,456,0,965,516,1080);
    grad.addColorStop(0,'#351643');grad.addColorStop(.57,'#171435');grad.addColorStop(1,'#080915');
    g.fillStyle=grad; g.fillRect(0,0,1920,1080);
    g.strokeStyle='#ffd9eb38';g.lineWidth=1;
    for(let j=0;j<4;j++){
      g.beginPath();g.ellipse(960,540,848+j*31,402+j*13,-.15+.01*j,0,tau);g.stroke();
    }
    for(let j=0;j<480;j++){
      const x=(Math.sin(j*1.784)*10521+15520-6*t)%1920,y=(Math.cos(j*4.29)*4273+5018+2*t)%1080;
      const r=1.3+Math.sin(j*12+t*1.6);
      g.fillStyle=j%3?'#ffcffa99':'#b3eaffab';g.fillRect(x,y,r,r);
      if(j%14===0){g.fillRect(x-3*r,y,7*r,1);g.fillRect(x,y-3*r,1,7*r)}
    }
  }
  let index=0,frame=0,playing=false,epoch=0,token=0;
  const buttons=scenes.map((item,k)=>{
    const el=document.createElement('button');
    el.innerHTML='<b>0'+(k+1)+'</b><span>'+item.title+'<small>'+item.sub.split('/')[1]+' · '+item.n+' F</small></span>';
    el.onclick=()=>select(k,0,playing);$('tracklist').append(el);return el;
  });
  function render(k,i){
    const t=i/60;
    g.save();
    try{
      g.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);
      stars(t);
      window.drawStudy(k,g,t,art);
    }finally{g.restore()}
    window.OverwriteCredit.paint(g);
  }
  function paint(i){
    frame=i;$('seek').value=i;
    $('time').textContent=String(i).padStart(3,'0')+' / '+(scenes[index].n-1);
    try{render(index,i);$('status').textContent='本地演示 · 无声'}
    catch(e){stop();$('status').textContent='此镜头需要 WebGL 2，请开硬件加速或选择割线到切线。';console.warn(e.message)}
  }
  function stop(){cancelAnimationFrame(token);playing=false;$('play').textContent='播放'}
  function tick(now){
    if(!playing)return;
    const f=Math.floor((now-epoch)*.06)%scenes[index].n;
    if(f!==frame)paint(f);
    if(playing)token=requestAnimationFrame(tick);
  }
  function start(){epoch=performance.now()-frame*1000/60;playing=true;$('play').textContent='暂停';token=requestAnimationFrame(tick)}
  function select(k,i,go){
    stop();index=k;const item=scenes[k];
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)));
    $('seek').max=item.n-1;$('topic').textContent=item.topic;$('body').textContent=item.body;
    $('src').href='production/'+item.source;
    if(go)start();paint(i);
  }
  function step(d){stop();paint(Math.max(0,Math.min(frame+d,scenes[index].n-1)))}
  $('seek').oninput=e=>{stop();paint(Number(e.target.value))};
  $('play').onclick=()=>playing?stop():start();
  $('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
  $('save').onclick=()=>{
    stop();const a=document.createElement('a');
    a.download='Dawn-'+scenes[index].id+'-'+frame+'.png';a.href=canvas.toDataURL();a.click();
  };
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==='INPUT')return;
    if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('play').click()}
    if(e.code==='ArrowLeft'||e.code==='ArrowRight'){e.preventDefault();step(e.code==='ArrowLeft'?-1:1)}
  });
  const exporting=new URLSearchParams(location.search).has('export');
  window.Study={scenes,render,stop,resize(w){canvas.width=w;canvas.height=w*9/16}};
  select(0,48,!exporting&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
})();
