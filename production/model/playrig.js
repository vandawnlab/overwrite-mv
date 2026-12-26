'use strict'
;(()=>{
const TAU=Math.PI*2,{sin,cos,hypot,exp,min,max,abs}=Math
const sat=x=>max(0,min(1,x)),sm=x=>{x=sat(x);return x*x*(3-2*x)},seed=i=>.5+.5*sin(i*81.531+sin(i*167.3)*97.11)
const loaded={}
async function load(k){
 if(!window.RIGS?.[k]){
  if(!loaded[k])loaded[k]=new Promise((ok,fail)=>{
   const s=document.createElement('script')
   s.src='model/local/runtime/实时/'+k+'/纹理.js'
   s.onload=()=>{s.remove();ok()};s.onerror=fail;document.head.append(s)
  })
  await loaded[k];delete loaded[k]
 }
 const a=window.RIGS[k]
 if(!a)throw Error('missing '+k)
 const pages=await Promise.all(a.pages.map(async src=>{const img=new Image;img.src=src;await img.decode();return img}))
 return {a,pages}
}
function compile(gl){
 const pg=gl.createProgram()
 for(const [type,s] of [[gl.VERTEX_SHADER,'attribute vec2 a;attribute vec3 t;varying vec3 uv;uniform vec3 zoom;void main(){uv=t;gl_Position=vec4(a*zoom.z-zoom.xy*(zoom.z-1.),0.,1.);}'],[gl.FRAGMENT_SHADER,'precision highp float;uniform sampler2D img;varying vec3 uv;uniform float inspect;void main(){vec4 c=texture2D(img,uv.xy);vec3 m=uv.z>1.5?mix(c.rgb,c.a*vec3(0.48,1.,1.),0.85):(uv.z>.5?mix(c.rgb,c.a*vec3(1.,.50,.80),.34):vec3(.036,.027,.086)*c.a+c.rgb*.23);gl_FragColor=vec4(mix(c.rgb,m,inspect),c.a);}']]){
  const sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(pg,sh);gl.deleteShader(sh)
 }
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg))
 gl.useProgram(pg);gl.uniform1i(gl.getUniformLocation(pg,'img'),0);return pg
}
function setup(a,pages){
 const W=a.width,H=a.height,sz=min(W,H),p=a.pose,[cx,cy,rx,ry]=p.head,[nx,ny]=p.neck,[bx,by]=p.chest
 const pts=[],indices=[],batches=[],layers=[],uv=[]
 const trans=!a.plate,px=sz/1000
 const eyeParts=['pupil','white','lash','lid']
 for(const part of a.items.slice().reverse()){
   const {left:x,top:y,w,h,type,idx,fiber,atlas:[page,ax,ay,aw,ah]}=part
   const hair=type==='front'||type==='back',cloth=type==='cloth'||type==='skirt'||(fiber&&type==='cast')
   const lash=eyeParts.includes(type),fx=seed(idx+31),fy=seed(idx+114),sidx=seed(idx+300)*TAU
   const mat=type==='matte',step=mat?W:lash?max(4,sz/86):hair?max(8,sz/39):max(10,sz/30)
   const cols=min(72,max(hair?2:1,Math.ceil(w/step))),rows=min(72,max(hair?3:1,Math.ceil(h/step)))
   const offset=pts.length
   const rootX=(p.style==='gallery'||p.style==='crowd')?x+w*.5:cx
   const rootY=p.style==='gallery'||p.style==='crowd'?y:cy-ry*.66
   const dx=x+w/2-rootX,dy=y+h/2-rootY
   let vx=dx/(hypot(dx,dy)||1),vy=dy/(hypot(dx,dy)||1)
   if(cloth){vx=.22*vx;vy=1}
   if(type==='front'&&abs(dy)<ry*1.5&&abs(dx)<rx*1.45){vx*=.28;vy=1}
   if(p.style==='mascot'&&part.group.includes('耳羽')){vy=-1}
   const span=max(1,abs(vx*w)+abs(vy*h)),dir=vx<0?-1:1
   const delta=hair||cloth?min(1,span/sz*.74+.18):0
   const m={first:offset,end:0,idx,type,dir,part,sidx,fx,fy,delta,hair,cloth,
    x:[0,0,0],v:[0,0,0],u:[0,0,0],q:[0,0,0],m:1+fx*.32,
    omega:(fiber?14:cloth?7.9:10.5)*(1.18-.4*delta)*(.82+fy*.47),
    damp:.57+seed(idx+6)*.23,
    amp:sz*(fiber?.0066:type==='front'?.0059:cloth?.009:.011)*p.wind*delta*(.7+fx*.55),
    perpX:vy,perpY:-vx}
   const tex=pages[page]
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const s=i/cols,t=j/rows,X=x+w*s,Y=y+h*t
    const weight=sm((vx*(s-.5)*w+vy*(t-.5)*h)/span+.5)
    const h0=exp(-.34*(((X-cx)/(rx*1.45))**2+((Y-cy)/(ry*1.4))**2))
    const h1=exp(-.37*(((X-bx)/(rx*2.9))**2+((Y-by)/(ry*2.4))**2))
    const mx=type==='matte'?0:trans?1:sm(min(X/W,1-X/W,Y/H,1-Y/H)*7.1)
    const mhead=h0*mx,mbody=mx*h1*(1-h0*.54)
    let eye=-1,along=0,normal=0,rxeye=1,ryeye=1,rc=1,rs=0
    if(lash&&p.eyes.length&&p.style!=='machine'){
      let score=99
      p.eyes.forEach(([ex,ey,ar,br,r],ix)=>{
        const d=hypot((x+w/2-ex)/ar,(y+h/2-ey)/br)
        if(d>=score)return
        score=d;eye=ix;rc=cos(r);rs=sin(r);rxeye=ar;ryeye=br
        along=(X-ex)*rc+(Y-ey)*rs;normal=(Y-ey)*rc-(X-ex)*rs
      })
      if(score>4.2)eye=-1
    }
    pts.push({X,Y,mx,mhead,mbody,wx:X-nx,wy:Y-ny,weight,eye,along,normal,rxeye,ryeye,rc,rs,s,t})
    uv.push((ax+aw*s)/tex.width,(ay+ah*t)/tex.height,fiber?2:hair||type==='gear'||type==='mech'?1:0)
    if(i&&j){const v=pts.length-1;indices.push(v-cols-2,v-cols-1,v,v-cols-2,v,v-1)}
   }
   m.end=pts.length;layers.push(m)
   const size=cols*rows*6
   if(batches.at(-1)?.page===page)batches.at(-1).count+=size
   else batches.push({page,start:indices.length-size,count:size})
 }
 return {pts,indices,batches,layers,uv}
}
function spring(m,dt,time,wind,motion,acc){
 const amplitude=m.amp
 const g=wind*(sin(time*1.16+.15*m.sidx)+.58*sin(time*2.24+2.23+.25*m.sidx)+.24*sin(time*3.64+.46*m.sidx))*.72
 const turbulence=wind*(.125*sin(time*3.3+m.sidx)+.13*sin(time*(3.6+m.fx)))
 for(let j=0;j<3;j++){
  const w=m.omega*(1-j*.074)
  const target=(j?m.x[j-1]:0)+(g+turbulence+motion*.21-acc*.02)*(.25+.13*j)*amplitude
  m.v[j]+=dt*(w*w*(target-m.x[j])/m.m-2*w*m.damp*m.v[j])
  m.x[j]+=dt*m.v[j]
  const cross=(j?m.u[j-1]:0)+amplitude*(.088*wind*sin(time*1.7+j*.43+m.fx)+.07*g)
  m.q[j]+=dt*(w*w*(cross-m.u[j])-2*w*m.damp*m.q[j])
  m.u[j]+=dt*m.q[j]
 }
}
window.mountRig=async(canvas,doc)=>{
 const {a,pages}=await load(doc.k)
 const gl=canvas.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true,depth:false,preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL needed')
 const pg=compile(gl),inspect=gl.getUniformLocation(pg,'inspect'),lens=gl.getUniformLocation(pg,'zoom')
 const {pts,indices,batches,layers,uv}=setup(a,pages)
 const draw32=pts.length>65534
 if(draw32&&!gl.getExtension('OES_element_index_uint'))throw Error('index size')
 const pos=new Float32Array(pts.length*2)
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.clearColor(0,0,0,0)
 const tex=pages.map(img=>{
  let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t)
  for(let name of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,name,gl.LINEAR)
  for(let name of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,name,gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  return t
 })
 const eb=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,eb)
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,draw32?new Uint32Array(indices):new Uint16Array(indices),gl.STATIC_DRAW)
 const init=(name,data,flag)=>{
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,flag)
  const attr=gl.getAttribLocation(pg,name);gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,name==='t'?3:2,gl.FLOAT,false,0,0)
  return b
 }
 const tc=init('t',new Float32Array(uv),gl.STATIC_DRAW),dc=init('a',pos,gl.DYNAMIC_DRAW)
 const W=a.width,H=a.height,p=a.pose,sz=min(W,H),[hx,hy,rx,ry]=p.head,[bx,by]=p.chest,phi=seed(a.id*7+1)*TAU
 let options={inspect:false,focus:false,wind:1,pointer:[0,0],speed:1,paused:false},dead=false,prev=0,frame=0,t=0,mx=0,my=0,vx=0,vy=0,acc=0
 const pulse=(f,c)=>{let u=f-c;return u<0?sm(1+u/.084):1-sm(u/.154)}
 function update(dt){
  t+=dt
  const ax=(options.pointer[0]-mx)*62-13*vx,ay=(options.pointer[1]-my)*62-13*vy
  vx+=dt*ax;mx+=dt*vx;vy+=dt*ay;my+=dt*vy
  acc=ax
  const swing=sin(t*TAU/6+phi)
  for(let m of layers)if(m.delta)spring(m,dt,t,options.wind,swing,acc)
 }
 function draw(){
  const phase=t*TAU/6,turn=(.64*sin(phase+phi)+.24*sin(2*phase+phi*.52)+.73*mx)*p.sway
  const dip=(.42*cos(phase+phi*.37)+.28*sin(2*phase+phi+.4)+.46*my)*p.sway
  const roll=(.009*sin(phase+phi-.5)+.007*mx)*p.sway
  const breathe=.68*sin(2*phase+phi)+.25*sin(phase+.4)+.07*sin(phase*4)
  const lid=max(pulse(t%6,1.15+.65*seed(a.id)),pulse(t%6,4.36+.84*seed(a.id)))
  const blink=(p.style==='iris'?.13:p.style==='scene'?.32:a.k==='frontal'?.41:.75)*lid
  const gazeX=.118*mx+.059*Math.tanh(3.2*sin(phase+phi+.3)),gazeY=.12*my+.049*cos(phase+phi)
  gl.uniform1f(inspect,options.inspect?1:0);gl.uniform3f(lens,options.pointer[0],-options.pointer[1],options.focus?2:1);const zoom=a.plate?1.009+.005*sin(phase+phi):.984
  const lift=a.plate?0:p.style==='mascot'?sz*.011*cos(phase*2):sz*.0035*breathe
  for(let m of layers){
    const {part,type,idx,sidx,fx,fy,amp,perpX,perpY}=m
    for(let i=m.first;i<m.end;i++){
     const v=pts[i],{X,Y,mhead,mbody,weight}=v
     let x=X+mhead*(turn*rx*.031-roll*v.wy)+mbody*turn*rx*.009
     let y=Y+lift+mhead*(dip*ry*.034+roll*v.wx-breathe*sz*.0033)-mbody*sz*.006*breathe
     x+=(X-bx)*mbody*breathe*.006
     if(m.delta){
       const q=2.999*weight,j=q|0,b=q-j
       const curl=((j?m.x[j-1]:0)*(1-b)+m.x[j]*b)*weight
       const slide=((j?m.u[j-1]:0)*(1-b)+m.u[j]*b)*weight
       x+=v.mx*(curl*perpX-slide*perpY)
       y+=v.mx*(curl*perpY+slide*perpX)
     }
     if(v.eye>=0){
       let vertical=0,horizontal=0
       if(type==='pupil'){vertical+=v.ryeye*gazeY*(1-blink);horizontal=v.rxeye*gazeX*(1-blink)*.63}
       if(type!=='lid')vertical+=blink*(v.ryeye*.29*(1-Math.min(1,(v.along/v.rxeye)**2))-v.normal)
       else vertical-=v.ryeye*.16*blink
       x+=horizontal*v.rc-vertical*v.rs;y+=horizontal*v.rs+vertical*v.rc
     }
     if(type==='mech'){
      const side=X<hx?-1:1
      x+=side*sz*.0047*sin(phase*2+fy)*v.mx;y+=sz*.005*sin(phase+fx)*v.mx
     }
     if(type==='gear'){
      const d=.021*sin(phase+phi)
      if(part.group.includes('眼球')||part.group.includes('眼核')){x+=d*(hy-Y);y+=d*(X-hx);x+=.082*rx*turn;y+=.05*ry*dip}else if(part.group.includes('天体')){x+=.38*d*(H*.245-Y);y+=.38*d*(X-W*.5)}
     }
     if(type==='cast')y+=v.mx*sz*.0029*sin(phase*2+(X/W)*3.6)
     if(type==='book')y+=v.mx*sz*.0024*breathe*abs(X-W*.5)/W*2
     pos[i*2]=(2*x/W-1)*zoom;pos[i*2+1]=(1-2*y/H)*zoom
    }
  }
  gl.clear(gl.COLOR_BUFFER_BIT);gl.bufferSubData(gl.ARRAY_BUFFER,0,pos)
  for(const b of batches){gl.bindTexture(gl.TEXTURE_2D,tex[b.page]);gl.drawElements(gl.TRIANGLES,b.count,draw32?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,b.start*(draw32?4:2))}
 }
 function play(ms){
  if(dead)return
  if(!options.paused){
   let dt=prev?min(.085,(ms-prev)*.001)*options.speed:0
   while(dt>0){const step=min(1/100,dt);update(step);dt-=step}
   draw()
  }
  prev=ms;frame=requestAnimationFrame(play)
 }
 for(let j=0;j<90;j++){t=-.9+j*.01;update(.01)}
 t=0;draw();frame=requestAnimationFrame(play)
 return {set(o){Object.assign(options,o);if(options.paused&&!dead)draw()},destroy(){
  dead=true;cancelAnimationFrame(frame);tex.forEach(x=>gl.deleteTexture(x));[eb,tc,dc].forEach(x=>gl.deleteBuffer(x));gl.deleteProgram(pg)
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  if(window.RIGS)delete window.RIGS[doc.k]
 }}
}
})()
