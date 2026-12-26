'use strict'
const fs=require('node:fs'), path=require('node:path'), poses=require('./poses.cjs')
const seconds=6, tau=2*Math.PI
const q=n=>Math.round(n*1e6)/1e6
const cap=(v,max)=>Math.max(-max,Math.min(max,v))

// Direct the gaze and the timing of the first movement individually.
// Values: yaw phase, pitch phase, breath phase, first glance X/Y, first blink, optional second blink.
// Paired shots share their head timing so the cut does not restart the gesture.
const beats={
 bloom:[-.48,.18,-1.36,.26,.13,1.34,4.86],
 hand:[-.86,-.19,-.96,.34,.15,2.29,0],
 ink:[.78,-1.58,-.56,.24,-.22,1.8,4.35],
 wink:[-.73,-.71,-1.23,-.19,.12,3.49,0],
 veil:[.33,-1.08,-1.68,-.16,-.12,1.52,4.04],
 sleep:[-.93,-.27,-1.92],rural:[.61,-.62,-1.42,-.29,.14,1.86,5.08],
 back:[-.31,.42,-1.14],horizon:[-1.12,.18,-1.09,.31,.18,2.6,5.28],
 star:[.63,-.82,-1.56,-.21,.15,1.23,4.57],
 unite:[.47,-1.38,-1.11,-.28,-.25,2.3,4.86],
 open:[-.6,-.26,-1.67,.14,-.1,3.96,0],shut:[-.6,-.26,-1.67],
 frontal:[.19,-.82,-1.26,.12,-.08,3.27,0],iris:[.26,-.27,-1.32,.105,.055,3.43,0],
 tears:[.38,-.74,-1.52,-.18,-.12,2.46,5.22],smile:[.38,-.74,-1.52,-.16,.12,2.46,5.22],
 flames:[-1.22,-.68,-1.71],young:[.82,.32,-.93,-.29,.17,1.51,4.26],
 together:[-.45,-1.34,-1.53,-.1,-.08,2.36,0],mem:[-.32,.72,-.56,.35,.24,1.26,4.13],
 cyrene:[.37,-.3,-1.54,.17,.09,3.33,0],you:[-.63,-.79,-1.32],split:[.42,-.31,-1.77],
 crowd:[.36,-1.34,-1.81],alone:[.36,-1.34,-1.81],gallery:[-.52,.35,-1.1],
 tomb:[-.25,-.87,-1.45],iron:[.39,-.31,-.72],am:[-.32,-.6,-1.4],pm:[-.32,-.6,-1.4],
 art1:[.25,-.4,-.82],art2:[-.71,-.49,-1.65,.2,.11,1.79,4.84],
 art3:[.44,-.73,-1.09,-.16,.06,2.87,0],art4:[.63,-.82,-1.56,-.21,.15,1.23,4.57],
 art5:[.38,-.74,-1.52,-.16,.12,2.46,5.22],art6:[.91,-1.51,-.66,.17,-.15,3.62,0],
 art7:[.57,-.21,-.77,-.3,.1,1.77,4.11],art8:[-.94,.07,-1.31]
}
// Cyclic, shape-preserving Hermite interpolant. Both sides of t=0 use the
// same derivative. Equal third time intervals yield restricted Cubism Beziers.
function spline(points) {
 const n=points.length
 const slope=points.map(([t,v],i)=>{
   const [tp,vp]=points[(i+n-1)%n],[tn,vn]=points[(i+1)%n]
   const before=(v-vp)/(t-tp+(i===0?seconds:0))
   const after=(vn-v)/(tn-t+(i===n-1?seconds:0))
   return before*after<=0?0:2*before*after/(before+after)
 })
 const a=[0,q(points[0][1])]
 for(let i=0;i<n;i++){
   const j=(i+1)%n,[t,v]=points[i],[u,w]=points[j]
   const end=j?u:seconds,dt=(end-t)/3
   a.push(1,q(t+dt),q(v+slope[i]*dt),q(end-dt),q(w-slope[j]*dt),q(end),q(w))
 }
 return a
}
function read(dir,file){
 const f=path.join(dir,file)
 if(!fs.existsSync(f))return null
 return JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
}
function generate(k,dir,strength=1) {
 if(!Object.hasOwn(poses,k)||!Object.hasOwn(beats,k))throw Error('Unknown pose '+k)
 if(!Number.isFinite(strength)||strength<0)throw RangeError('strength must be finite and non-negative')
 const pose=poses[k],{style,wind,sway,tilt,eyes}=pose
 const [x0,y0,b0,lookX,lookY,blink1,blink2]=beats[k]
 const model=read(dir,k+'.model3.json')?.FileReferences||{}
 const cdi=read(dir,model.DisplayInfo||k+'.cdi3.json')
 const exported=read(dir,k+'.psd2live.json')
 const phys=read(dir,model.Physics||k+'.physics3.json')
 const original=read(dir,k+'.idle.motion3.json')
 const ids=new Set(cdi?.Parameters?.map(p=>p.Id) || original?.Curves?.map(p=>p.Id)||[])
 const controlled=new Set((phys?.PhysicsSettings||[]).flatMap(s=>(s.Output||[]).map(x=>x.Destination?.Id)))
 if(!phys&&exported?.physics?.enabled){
   if(exported.physics.frontHair)controlled.add('ParamHairFront')
   if(exported.physics.backHair)controlled.add('ParamHairBack')
 }
 const Curves=[]
 let segments=0
 function add(Id,pts){
   if((ids.size&&!ids.has(Id))||controlled.has(Id))return
   Curves.push({Target:'Parameter',Id,Segments:spline(pts)})
   segments+=pts.length
 }
 function flow(id,fn){
   add(id,Array.from({length:36},(_,i)=>[i/6,fn(tau*i/36)]))
 }
 // Keep the original composition stable. The rig already incorporates the
 // illustrated angle, so only a small relative change belongs on ParamAngleZ.
 const soft={still:.27,scene:.36,iris:.045,machine:1.12,crowd:.28,gallery:.24}
 const gain=Math.min(3,strength)
 const weight=k==='alone'?.75:k==='you'?1.57:(soft[style]??(k==='alone'?.26:1))*gain
 const yaw=Math.min(10,(6.4+3.6*sway)*weight)
 const pitch=Math.min(5,(3.24+1.72*sway)*weight)
 const roll=style==='machine'?1.8:Math.min(.99,(.5+.56*sway)*weight)
 const body=style==='machine'?4.8:Math.min(1.3,(.51+.63*sway)*weight)
 const breath=k==='alone'?.78:Math.min(.99,(.78+.19*sway)*gain*(soft[style]??(k==='alone'?.38:1)))
 const rhythm=t=>t+.081*Math.sin(t+.23)+.055*Math.sin(2*t-.53)
 const turn=t=>.866*Math.sin(rhythm(t)+x0)+.134*Math.sin(2*t+x0+.82)
 const rise=t=>.78*Math.sin(rhythm(t)+y0)+.22*Math.sin(2*t+b0+.4)
 const air=t=>.5+.445*Math.sin(2*t+b0+.26*Math.sin(t+x0))+.055*Math.sin(t-.34)
 flow('ParamBreath',t=>breath*air(t))
 flow('ParamBodyAngleX',t=>body*1.55*turn(t-.22))
 flow('ParamBodyAngleY',t=>body*(.6*rise(t-.18)+1.56*(air(t-.09)-.5)))
 flow('ParamBodyAngleZ',t=>body*.37*Math.sin(t+x0-.78))
 flow('ParamAngleX',t=>yaw*turn(t))
 flow('ParamAngleY',t=>pitch*rise(t))
 flow('ParamAngleZ',t=>roll*(.83*Math.sin(t+x0-.51+tilt*.55)+.17*Math.cos(2*t+x0)))
 // Only unassigned hair controls are animated. The simulation owns every
 // parameter listed as an output of the model's physics settings.
 const breeze=Math.min(.82,.5*wind*gain)
 if(ids.has('ParamHairFront'))flow('ParamHairFront',t=>breeze*(.63*Math.sin(2*t+x0-.8)+.37*Math.sin(3*t+b0)))
 if(ids.has('ParamHairBack'))flow('ParamHairBack',t=>breeze*(.76*Math.sin(2*t+x0-1.46)+.24*Math.sin(t+b0-.4)))
 if(eyes.length){
   // Fast shifts separated by longer fixations. Lids lag the glance and
   // reopen more slowly than they close. Preserve the original drawn wink.
   const glance=.51+.18*Math.sin(x0),second=3.15+.42*Math.sin(y0),release=5.35+.14*x0
   for(const [id,v,lag] of [['ParamEyeBallX',lookX,0],['ParamEyeBallY',lookY,.035]]){
     const a=cap(v*gain,.42)
     const scale=(id==='ParamEyeBallX'?-.66:-.5)
     add(id,[[0,0],[glance+lag,0],[glance+.148+lag,a],[glance+.49+lag,a*.89],
       [second+lag,a*.78],[second+.18+lag,a*scale],[second+.54+lag,a*scale*.92],
       [release+lag,a*scale*.83],[release+.21+lag,0]])
   }
   const sides=new Set((exported?.layers||[]).filter(z=>['irides','eyewhite'].includes(z.tag)).map(z=>z.side))
   const visible=eyes.length===1?(sides.has('LEFT')!==sides.has('RIGHT')?(sides.has('LEFT')?'L':'R'):(eyes[0][0]<pose.head[0]?'L':'R')):null
   for(const side of ['L','R']){
     if(visible&&side!==visible)continue
     const id='ParamEye'+side+'Open'
     const rest=original?.Curves?.find(c=>c.Id===id)?.Segments?.[1]??1
     if(rest<=0)continue
     const safe=style==='iris'?.09:k==='frontal'||k==='together'?.18:style==='mascot'?.24:.35
     const amount=Math.min(.49,safe*gain)
     const pts=[[0,rest]]
     const lag=side==='L'?0:.008
     for(const [at,duration,depth] of [[blink1,.092,1],[blink2,.075,.7]]){
       if(!at)continue
       const t=at+lag
       pts.push([t-duration,rest],[t,rest*(1-amount*depth)],[t+duration*1.29,rest*(1-amount*.1*depth)],[t+duration*2.1,rest])
     }
     add(id,pts)
   }
 }
 if(!Curves.length)throw Error(k+' has no matching idle controls')
 return {Version:3,Meta:{Duration:seconds,Fps:30,Loop:true,AreBeziersRestricted:true,CurveCount:Curves.length,
   TotalSegmentCount:segments,TotalPointCount:Curves.length+3*segments,UserDataCount:0,TotalUserDataSize:0},Curves}
}
module.exports=function writeIdle(k,modelDir,strength=1) {
 const motion=generate(k,modelDir,strength)
 fs.writeFileSync(path.join(modelDir,k+'.idle.motion3.json'),JSON.stringify(motion,null,2)+'\n','utf8')
 return motion
}
module.exports.generate=generate
