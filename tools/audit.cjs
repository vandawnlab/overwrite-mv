// Check the Git index itself. Ignore rules alone do not protect already tracked assets.
const {execFileSync}=require('node:child_process');
const path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const git=(...args)=>execFileSync('git',args,{maxBuffer:4e6,windowsHide:true});
const entries=git('ls-files','--stage','-z').toString().split('\0').filter(Boolean);
assert(entries.length>0,'Stage the public files first');
const texts=new Set(['js','cjs','css','html','json','md','frag','inc','glsl']);
const allowed=['LICENSE','.gitignore','.gitattributes'];
const media=/^docs\/stills\/(heart|silk|sine)\.png$/;
const names=[];
const sizes=execFileSync('git',['cat-file','--batch-check=%(objectsize)'],{
  input:entries.map(x=>x.split(' ')[1]).join('\n')+'\n',windowsHide:true
}).toString().trim().split(/\s+/).map(Number);
const forbidden=[/[a-z]:[\\/]Users[\\/]/i,/[\w-]+@[\w-]+\.[a-z]{2,}/i,/wxid_[a-z0-9]+/i,/codex-clipboard-[a-f0-9-]+/i,
 /(?:github_pat_|gh[pousr]_|sk-proj-)[A-Za-z0-9_]{15,}/,/-----BEGIN [A-Z ]*PRIVATE KEY-----/,/data:\w+\/[\w.+-]+;base64,[\w+/]{64}/,/[A-Za-z0-9+/=]{900,}/];
for(const record of entries){
  const [info,name]=record.split('\t');
  assert(info.startsWith('100644 ')||info.startsWith('100755 '),'Invalid entry: '+name);
  assert(!/(^|\/)(node_modules|rendered|assets|private|local|jobs|data|fonts|motions|plates)(\/|$)/i.test(name),name);
  const bytes=sizes[names.length];
  assert(bytes<700000,name);
  names.push(name);
  if(media.test(name))continue;
  assert(allowed.includes(name)||texts.has(name.split('.').pop()),'Check type: '+name);
}
const patch=git('grep','--cached','-I','-h','-e','.', '--', '.', ':(exclude)docs/stills/*').toString('utf8');
for(const rule of forbidden) assert(!rule.test(patch),'Review exported sources against '+rule);
for(const file of ['LICENSE','README.md','production/credit.js','production/docs/chat.json','production/docs/errors.json','lab/shots.js','index.html'])assert(names.includes(file),file);
console.log('Checked '+names.length+' staged files. Only three named demo images are allowed.');
