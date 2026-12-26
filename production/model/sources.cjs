'use strict'
const path=require('path')
const root=path.resolve(__dirname,'..'), out=path.resolve(__dirname,'./local/layers')
const names={
 bloom:'捧花正面',hand:'星海指尖',ink:'执羽书写',wink:'花嫁眨眼',veil:'伸手挽留',sleep:'长梦侧卧',rural:'麦穗少女',back:'回眸全身',horizon:'海上晨光',star:'托腮星夜',unite:'绘世之书',open:'枕臂睁眼',shut:'枕臂闭眼',frontal:'泪珠半脸',iris:'虹膜特写',tears:'火中含泪',smile:'火中微笑',flames:'焰心祈愿',young:'年少笑颜',together:'两人相遇',mem:'迷迷',cyrene:'昔涟星魂',you:'开拓者星魂',split:'破裂肖像',crowd:'众人同在',alone:'独守书页',gallery:'记忆回廊',tomb:'铁墓机关',iron:'铁墓剪影',am:'负世日轮',pm:'负世夜轮',art1:'扉页',art2:'云中',art3:'花灯',art4:'星夜小画',art5:'微笑小画',art6:'夜读',art7:'金麦',art8:'旷野'}
const paths={star:'assets/cyrene-star.jpg',unite:'trialUnite/redraw.png',open:'trial03/05.jpg',shut:'trial03/06.jpg',frontal:'trialVision/frontal.png',young:'trialExecute/young.jpg',split:'trialExecute/split.png',crowd:'trialCurrent/02.jpg',alone:'trialCurrent/03.jpg',gallery:'trialRewind/05.jpg',tomb:'trialDirect/mechanism.jpg',iron:'assets/iron.jpg'}
for(const k of ['tears','smile','flames','together','cyrene','you'])paths[k]='trialEnd/'+k+'.jpg'
for(const k of ['am','pm'])paths[k]='trialDay/'+k+'.jpg'
const all=Object.keys(names).map((k,i)=>({k,id:i+1,name:names[k],file:paths[k]||(k.startsWith('art')?'assets/'+k.slice(3)+'.jpg':'assets/'+k+'.png'),base:String(i+1).padStart(2,'0')+'_'+names[k],section:i<23?'人物与特写':i<31?'场景与道具':'片中小画'}))
module.exports={root,out,all}
