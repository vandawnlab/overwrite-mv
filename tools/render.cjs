// MIT · Dawn. Headless rendering of this repository's local canvas only.
const fs=require('node:fs'), path=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawn,spawnSync}=require('node:child_process');
const {once}=require('node:events');
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const root=path.resolve(__dirname,'..');
const args=process.argv.slice(2), has=k=>args.includes(k);
const get=(k,d)=>has(k)?args[args.indexOf(k)+1]:d;
const width=Number(get('--width',1280)), secondsFPS=60;
assert([640,1280,1920,3840].includes(width),'--width 640|1280|1920|3840');
const browserPath=[
  process.env.BROWSER_PATH,
  ...['ProgramFiles','ProgramFiles(x86)','LOCALAPPDATA'].filter(k=>process.env[k]).flatMap(k=>
    ['Microsoft/Edge/Application/msedge.exe','Google/Chrome/Application/chrome.exe'].map(p=>path.join(process.env[k],p))),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome',chromium.executablePath()
].find(f=>f&&fs.existsSync(f));
async function main(){
  if(!browserPath) throw Error('Set BROWSER_PATH to the Chrome, Chromium or Edge executable.');
  const browser=await chromium.launch({executablePath:browserPath,headless:true,
    args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  let encoder;
  try{
    const page=await browser.newPage();
    // Never load external content in the software-rendering process.
    await page.route(/^(?:https?|wss?):/,route=>route.abort());
    page.on('pageerror',err=>console.error(err.message));
    await page.goto(pathToFileURL(path.join(root,'index.html')).href+'?export');
    const scenes=await page.evaluate(w=>{Study.stop();Study.resize(w);return Study.scenes},width);
    const frame=async(k,i)=>Buffer.from(await page.evaluate(([k,i])=>{
      Study.render(k,i);
      return document.querySelector('#pv').toDataURL('image/png').split(',')[1];
    },[k,i]),'base64');
    const dir=path.join(root,'rendered');
    if(has('--check')){
      for(const [k,i] of [[0,54],[1,167],[2,86]]){
        const first=await frame(k,i), other=await frame(k,i+17),again=await frame(k,i);
        assert(first.length>5000&&!first.equals(other),'Missing motion: '+scenes[k].id);
        assert(first.equals(again),'Seeking changed the frame: '+scenes[k].id);
        if(has('--stills')){fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,scenes[k].id+'.png'),first)}
        console.log(scenes[k].id+' • frame '+i+' • OK');
      }
      return;
    }
    const id=get('--scene','silk'),k=scenes.findIndex(x=>x.id===id);
    assert(k>=0,'--scene silk|sine|heart');
    const n=Number(get('--frames',scenes[k].n));
    assert(Number.isInteger(n)&&n>0&&n<=scenes[k].n,'Invalid --frames');
    fs.mkdirSync(dir,{recursive:true});
    const dest=path.join(dir,id+'-'+width+'-'+n+'f.mp4');
    assert(!fs.existsSync(dest),'Move the previous file first: '+dest);
    const credit=await page.evaluate(()=>[OverwriteCredit.author,OverwriteCredit.source]);
    const comment='Framework adaptation by '+credit[0]+' | '+credit[1];
    encoder=spawn('ffmpeg',['-nostdin','-v','error','-n','-f','image2pipe','-framerate',String(secondsFPS),
      '-vcodec','png','-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p',
      '-metadata','comment='+comment,'-movflags','+faststart',dest],{stdio:['pipe','inherit','inherit'],windowsHide:true});
    let pipeError;
    encoder.stdin.on('error',e=>{pipeError=e});
    const done=once(encoder,'close');done.catch(()=>{});
    await once(encoder,'spawn');
    for(let i=0;i<n;i++){
      const png=await frame(k,i);
      if(pipeError||encoder.stdin.destroyed)throw pipeError||Error('Encoder closed');
      if(!encoder.stdin.write(png))await Promise.race([once(encoder.stdin,'drain'),done]);
      if(i%60===0)console.log(id,i+'/'+n);
    }
    encoder.stdin.end();
    const [code]=await done;assert.equal(code,0,'FFmpeg failed');
    const check=spawnSync('ffprobe',['-v','error','-of','json','-show_entries',
      'stream=width,height,nb_frames,avg_frame_rate:format_tags=comment',dest],{encoding:'utf8',windowsHide:true});
    if(check.error)throw check.error;
    const {streams:[s],format}=JSON.parse(check.stdout);
    assert.equal(s.width,width);assert.equal(s.height,width*9/16);
    assert.equal(Number(s.nb_frames),n);assert.equal(s.avg_frame_rate,'60/1');assert.equal(format.tags.comment,comment);
    console.log(dest,comment);
  }finally{if(encoder?.exitCode===null)encoder.kill();await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
