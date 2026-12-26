'use strict';
const fs=require('fs'),path=require('path');
const {all}=require('../model/sources.cjs');
const base=path.resolve(__dirname,'../model/local/runtime/模型');
const f=(...args)=>path.join(__dirname,...args);
const spec={5:['reach',6425,6667],10:['opening',1588,1794],19:['execute',3981,4142],18:['ending',12086,12155],16:['ending',12156,12210],17:['ending',12211,12280]};
const ids=process.argv.slice(2).map(Number);
Object.assign(spec,{8:['support',11290,11377],21:['support',4877,5050],12:['temple',2176,2239],13:['temple',2002,2181]});

async function run(){
 for(const id of ids.length?ids:[10,5,19,18,16,17]){
   const {k,base:dir}=all[id-1];
   const [shot,first,last]=spec[id];
   const root=path.join(base,dir,k);
   const valid=require(root+'.cdi3.json').Parameters.map(p=>p.Id);
   let frames=[];
   {
     const src=fs.readFileSync(f(shot+'.js'),'utf8').split('// POSE').pop();
     const {pose}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
     for(let n=first;n<=last;n++)frames.push(pose(id,n/60));
   }
   const keys=Object.keys(frames[0]).filter(key=>valid.includes(key));
   if(keys.length<5)throw Error('missing cues for '+k);
   {
     const Curves=keys.map(Id=>({Target:'Parameter',Id,Segments:frames.flatMap((v,i)=>i?[0,+(i/60).toFixed(7),+v[Id].toFixed(6)]:[0,+v[Id].toFixed(6)])}));
     const len=frames.length;
     const motion={Version:3,Meta:{Duration:(len-1)/60,Fps:60,Loop:false,AreBeziersRestricted:true,CurveCount:Curves.length,TotalSegmentCount:Curves.length*(len-1),TotalPointCount:Curves.length*len,UserDataCount:0,TotalUserDataSize:0,FadeInTime:0,FadeOutTime:0},Curves};
     fs.mkdirSync(f('motions'),{recursive:true});fs.writeFileSync(f('motions',dir+'.motion3.json'),JSON.stringify(motion));
   }

 }
}
run().catch(e=>{console.error(e.message.slice(0,500));process.exitCode=1})
