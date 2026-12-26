'use strict';
// Parse and link ES modules without executing the production scenes.
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const assert=require('node:assert/strict');
process.chdir(__dirname);
const read=p=>fs.readFileSync(p,'utf8');
const norm=s=>path.posix.normalize(s).replace(/^\.\//,'');
const imports=html=>JSON.parse(read(html).match(/<script type="importmap">(.+?)<\/script>/)[1]).imports;
const map=imports('retake9.html');
assert.deepEqual(map,imports('retake94k.html'));
const registry=new Map();
function resolve(url,from='retake9.html'){
  const logical='./'+norm(path.posix.join(path.posix.dirname(from),url));
  const id=norm(map[logical]??logical);
  if(!registry.has(id))registry.set(id,new vm.SourceTextModule(read(id.split('?')[0]),{identifier:id}));
  return registry.get(id);
}
async function check(){
  const entries=['src/main.js','liveFour/plates.js','trialEnd/silver.js','src/scenes/land.js','trialShards/vault.js','liveFour/support.js'];
  for (const part of ['start','geometry','chorus','objects','fracture','breach','coda']) entries.push('src/scenes/'+part+'.js');
  for(const url of entries){
    const m=resolve(url);
    if(m.status==='unlinked') await m.link((spec,ref)=>resolve(spec,ref.identifier));
  }
  console.log(registry.size+' scene modules linked. Media and GPU rendering are not tested.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
