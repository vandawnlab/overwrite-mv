/* Local frame renderer for a deterministic HTML canvas.
   node renderLive.cjs --start 0 --duration 212.316667 --fps 60 --size 1920x1080 --out stage.mp4
   node renderLive.cjs --stills 0,3.5,45,111.2 --out stills
   Optional: --html relative/path.html --mbps 26 --jobs 2 --gop 120 --software
   Input page supplies window.ready, window.render(seconds), and <canvas id=pv>.
   Encoder receives exact frame times. The display's refresh rate does not matter. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { parseArgs } = require('node:util');
const { spawnSync } = require('node:child_process');
const { once } = require('node:events');
const { chromium } = require('playwright-core');
const optionNames = ['start','duration','fps','size','out','html','jobs','stills','mbps','gop','frames','channel'];
const {values:opt} = parseArgs({options:{
  ...Object.fromEntries(optionNames.map(k=>[k,{type:'string'}])),
  software:{type:'boolean'}, help:{type:'boolean'}
}});
if (opt.help) {
  console.log(fs.readFileSync(__filename,'utf8').split('*/')[0].slice(2));
  process.exit(0);
}
const entry = fs.realpathSync(path.resolve(opt.html || path.join(__dirname,'retake9.html')));
const [W,H]=(opt.size || '1920x1080').toLowerCase().split('x').map(Number);
const fps=+(opt.fps||60), start=+(opt.start||0);
const frames=opt.frames !== undefined ? +opt.frames : Math.round(fps*+(opt.duration||212.316667));
const jobs=+(opt.jobs||1), gop=+(opt.gop||Math.ceil(fps*2));
const bitrate=Math.round(1e6 * +(opt.mbps||Math.max(7,Math.min(65,26*W*H*fps/(1920*1080*60)))));
const shots=opt.stills===undefined ? null : opt.stills.split(',').map(Number);
const dest=path.resolve(opt.out || (shots ? 'stills':'stage.mp4'));
if (![W,H,frames,jobs,gop].every(x=>Number.isInteger(x)&&x>0) || W%2 || H%2 || jobs>8 ||
    !Number.isFinite(start) || !(fps>0&&fps<=120) || !(bitrate>=1e6&&bitrate<=100e6) ||
    (shots&&!shots.every(Number.isFinite)) || (!shots&&!/\.mp4$/i.test(dest))) {
  throw Error('Invalid size, timing, bitrate, worker count or filename. See --help.');
}
const root=path.dirname(entry);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg',
  '.jpeg':'image/jpeg','.webp':'image/webp','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf',
  '.otf':'font/otf','.avif':'image/avif','.mp4':'video/mp4','.webm':'video/webm','.ogg':'audio/ogg','.wav':'audio/wav'};

async function startServer() {
  const service=http.createServer((req,res)=>{
    try {
      if(req.method!=='GET'&&req.method!=='HEAD')return res.writeHead(405).end();
      const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if(rel==='/favicon.ico')return res.writeHead(204).end();
      const file=fs.realpathSync(rel==='/' ? entry : path.resolve(root,'.'+rel));
      if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
      const st=fs.statSync(file);
      if(!st.isFile())return res.writeHead(404).end();
      let begin=0, end=st.size-1, status=200;
      const headers={'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream',
        'Cache-Control':'no-store','Accept-Ranges':'bytes'};
      const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
      if(range){
        begin=+range[1]; if(range[2])end=Math.min(end,+range[2]);
        if(begin>end)return res.writeHead(416,{'Content-Range':'bytes */'+st.size}).end();
        headers['Content-Range']='bytes '+begin+'-'+end+'/'+st.size;
        status=206;
      }
      res.writeHead(status,{...headers,'Content-Length':end-begin+1});
      if(req.method==='HEAD'||!st.size)return res.end();
      const stream=fs.createReadStream(file,{start:begin,end});
      stream.on('error',()=>res.destroy()).pipe(res);
      res.on('close',()=>stream.destroy());
    } catch { res.writeHead(404).end(); }
  });
  service.listen(0,'127.0.0.1');
  await once(service,'listening');
  return service;
}

async function configure({W,H,fps,start,bitrate,software,stills}) {
  if(window.ready)await window.ready;
  await document.fonts.ready;
  if(typeof window.render!=='function')throw Error('Page must define window.render(t)');
  const src=document.querySelector('canvas#pv');
  if(!src || !src.width || !src.height) throw Error('Missing canvas#pv');
  const scaled=src.width!==W||src.height!==H;
  const c=scaled?Object.assign(document.createElement('canvas'),{width:W,height:H}):src;
  const ctx=scaled?c.getContext('2d',{alpha:false}):null;
  if(ctx){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';}
  async function draw(time){
    if(window.cyPrepare)await window.cyPrepare(time);
    const result=window.render(time);
    if (result && typeof result.then==='function')throw Error('render(t) must be synchronous');
    if(scaled)ctx.drawImage(src,0,0,W,H);
    if(c.width!==W||c.height!==H)throw Error('Canvas size changed after render');
  }
  window.__pvStill=async t=>{await draw(t);return c.toDataURL('image/png').split(',')[1];};
  if(stills)return {canvas:[src.width,src.height],size:[W,H]};
  const testGL=document.createElement('canvas').getContext('webgl');
  const rendererExt=testGL?.getExtension('WEBGL_debug_renderer_info');
  const renderer=rendererExt?testGL.getParameter(rendererExt.UNMASKED_RENDERER_WEBGL):'unknown';
  const config={codec:(W*H>1920*1080||fps>60)?'avc1.640034':'avc1.64002a',width:W,height:H,framerate:fps,
    bitrate,bitrateMode:'variable',hardwareAcceleration:software?'prefer-software':'prefer-hardware',
    latencyMode:'realtime',avc:{format:'annexb'}};
  if(!(await VideoEncoder.isConfigSupported(config)).supported) {
    config.hardwareAcceleration='no-preference';
    if(!(await VideoEncoder.isConfigSupported(config)).supported)throw Error('H.264 unavailable at requested resolution/frame rate');
  }
  let fatal=null, output=[], stamps=[];
  const enc=new VideoEncoder({
    output(chunk){
      if(!output.length&&chunk.type!=='key')fatal=Error('GOP has no keyframe');
      const bytes=new Uint8Array(chunk.byteLength);
      chunk.copyTo(bytes);output.push(bytes);stamps.push(chunk.timestamp);
    },
    error(e){fatal=e;}
  });
  enc.configure(config);
  const us=i=>Math.round(i*1e6/fps);
  window.__pvBatch=async({first,count})=>{
    output=[];stamps=[];
    for(let j=0;j<count;j++){
      if(fatal)throw fatal;
      const i=first+j;
      await draw(start+i/fps);
      const frame=new VideoFrame(c,{timestamp:us(i),duration:us(i+1)-us(i)});
      try{enc.encode(frame,{keyFrame:j===0});}finally{frame.close();}
      if(enc.encodeQueueSize>6){
        await new Promise((resolve,reject)=>{
          const timeout=setTimeout(()=>reject(fatal||Error('Encoder stalled')),25000);
          enc.ondequeue=()=>{clearTimeout(timeout);enc.ondequeue=null;resolve();};
        });
      }
    }
    if(fatal)throw fatal;
    await enc.flush();
    if(fatal)throw fatal;
    if(output.length!==count || stamps.some((stamp,j)=>stamp!==us(first+j)))throw Error('Dropped or reordered frame at '+first);
    const blob=new Blob(output);
    output=[];
    return await new Promise((resolve,reject)=>{
      const r=new FileReader();r.onerror=()=>reject(r.error);r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(blob);
    });
  };
  return {canvas:[src.width,src.height],size:[W,H],renderer,encoder:config.hardwareAcceleration,bitrate};
}

async function main(){
  const service=await startServer();
  const url='http://127.0.0.1:'+service.address().port+'/';
  let browser,raw,error;
  const rawPath=path.join(path.dirname(dest),'.pv-'+process.pid+'.h264');
  const tmp=path.join(path.dirname(dest),'.pv-'+process.pid+'.mp4');
  try{
    browser=await chromium.launch({channel:opt.channel||'msedge',headless:true,args:[
      '--use-angle=d3d11','--force_high_performance_gpu','--enable-gpu','--ignore-gpu-blocklist',
      '--enable-accelerated-video-encode','--disable-background-timer-throttling','--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows','--force-color-profile=srgb','--mute-audio','--disable-background-networking'
    ]});
    const pool=await Promise.all(Array.from({length:shots?1:Math.min(jobs,Math.ceil(frames/gop))}, async(_,j)=>{
      const page=await browser.newPage({viewport:{width:W,height:H},serviceWorkers:'block'});
      page.on('pageerror',e=>{error=e;console.error('Page error',e.stack||e.message);});
      page.on('response',r=>{if(r.status()>=400)console.warn('HTTP',r.status(),r.url());});
      page.on('console',m=>{if(m.type()==='error')console.warn('Console',m.text().slice(0,300));});
      await page.route('**/*',route=>{let u=route.request().url();return u.startsWith(url)||/^(data|blob):/.test(u)?route.continue():route.abort();});
      await page.goto(url+encodeURIComponent(path.basename(entry)),{timeout:90000});
      const cfg=await page.evaluate(configure,{W,H,fps,start,bitrate,software:!!opt.software,stills:!!shots});
      if(j===0)console.log(JSON.stringify(cfg));
      if(error)throw error;
      return page;
    }));
    if(shots){
      fs.mkdirSync(dest,{recursive:true});
      for(const t of shots){
        const image=await pool[0].evaluate(t=>window.__pvStill(t),t);
        if(error)throw error;
        const png=path.join(dest,'t_'+String(Math.round(t*1000)).padStart(6,'0')+'.png');
        fs.writeFileSync(png,Buffer.from(image,'base64'));console.log(png);
      }
      return;
    }
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    raw=fs.openSync(rawPath,'wx');
    console.log('Rendering',frames,'frames at',fps,'fps from',start,'s, workers:',pool.length);
    const clock=performance.now();
    let bytes=0;
    for(let pos=0;pos<frames;pos+=gop*pool.length){
      const batch=await Promise.all(pool.map(async(page,j)=>{
        const first=pos+gop*j,count=Math.min(gop,frames-first);
        if(count<=0)return null;
        return Buffer.from(await page.evaluate(p=>window.__pvBatch(p),{first,count}),'base64');
      }));
      if(error)throw error;
      for(const data of batch)if(data)bytes+=fs.writeSync(raw,data);
      const done=Math.min(frames,pos+gop*pool.length);
      const t=(performance.now()-clock)/1000;
      console.log([done+'/'+frames,Math.round(t)+'s',(done/t).toFixed(1)+' fps',Math.round(bytes/1e6)+' MB','ETA '+Math.round((frames-done)*t/done)+'s'].join(' | '));
    }
    fs.closeSync(raw);raw=null;
    const ff=spawnSync('ffmpeg',['-v','error','-xerror','-nostdin','-y','-framerate',String(fps),
      '-r',String(fps),'-f','h264','-i',rawPath,'-an','-map','0:v:0','-c:v','copy',
      '-metadata','comment=Framework adaptation by Dawn | https://github.com/vandawnlab/overwrite-mv',
      '-video_track_timescale','60000','-movflags','+faststart',tmp],{encoding:'utf8',windowsHide:true});
    if(ff.status!==0)throw ff.error||Error(ff.stderr);
    const probe=spawnSync('ffprobe',['-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration,avg_frame_rate,pix_fmt','-of','json',tmp],{encoding:'utf8',windowsHide:true});
    if(probe.status!==0)throw probe.error||Error(probe.stderr);
    const {streams}=JSON.parse(probe.stdout),v=streams[0];
    if(streams.length!==1||v.codec_name!=='h264'||v.width!==W||v.height!==H||+v.nb_frames!==frames||!(Math.abs(v.duration-frames/fps)<0.0005))throw Error('Encoded output mismatch '+JSON.stringify(v));
    fs.renameSync(tmp,dest);
    fs.unlinkSync(rawPath);
    console.log('OK',dest,JSON.stringify(v));
  }finally{
    if(raw!=null)fs.closeSync(raw);
    await browser?.close();
    service.close();
  }
}
main().catch(e=>{console.error(e.stack||e);process.exitCode=1;});
