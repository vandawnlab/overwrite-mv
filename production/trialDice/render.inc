function arcLight(g,m,k) {
 const t=m.blend,d=4*t*(1-t);
 g.save();g.translate(960+m.dx,473+m.dy);
 g.globalCompositeOperation='lighter';
 const color=m.from<1?'246,148,79':'255,64,39';
 const r=325*k,rad=g.createRadialGradient(0,0,0,0,0,r*1.55);
 rad.addColorStop(0,'rgba(255,191,126,'+.68*d+')');rad.addColorStop(.4,'rgba('+color+','+.32*d+')');rad.addColorStop(1,'rgba('+color+',0)');
 g.fillStyle=rad;g.fillRect(-700,-700,1400,1400);
 for(let j=0;j<176;j++){
   const a=2*PI*rand(j+91)+t*(.3+rand(j+32)*1.27);
   const x=(.12+.89*rand(37+j)*d)*r;
   g.beginPath();g.arc(0,0,x,a,a+.008+rand(j)*.093*d);
   g.lineWidth=.5+2*rand(j*5);g.strokeStyle='rgba(255,186,100,'+rand(j*31)*d*.82+')';g.stroke();
 }
 g.restore();
}
export function dice(g,m,flash){
 if(!cache||cache.gl.isContextLost())cache=device();
 const {gl,canvas,loc,ranges,data}=cache;
 const {version}=m;
 const active=m.blend>0&&m.blend<1;
 const flap=active&&version==='B',casted=active&&version==='A';
 function finish(opacity=1){
   g.save();g.globalAlpha*=opacity;g.drawImage(canvas,0,0,1920,1080);g.restore()
 }
 gl.uniform1f(loc.progress,flap?m.linear:m.blend);
 gl.uniform1f(loc.joining,casted?m.arc:0);
 gl.uniform1f(loc.layerSign,0);
 for(const n of ['glow','stage','burst','fracture'])gl.uniform1f(loc[n],m[n]);
 gl.uniform1f(loc.splitLight,flash);gl.uniform1f(loc.inkHit,0);
 function set(n,opts={}){
   gl.uniform1f(loc.activeFace,n+1);
   gl.uniform1f(loc.zoom,opts.zoom??m.zoom);
   gl.uniform2f(loc.offset,opts.dx??m.dx,67-(opts.dy??m.dy));
   gl.uniformMatrix3fv(loc.local,false,opts.rot??m.rot);
   gl.uniformMatrix3fv(loc.strike,false,casted?mul(opts.rot,Y(offsetAngles[0])):(opts.rot??m.rot));
 }
 function clear(){gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}
 function draw(n,opts={}){
   set(n,opts);clear();
   gl.drawArrays(gl.TRIANGLES,...ranges[n]);
   if(opts.capture)return canvas;
   finish(opts.opacity);
 }
 if(casted){
   const {data:bridge,ranges:areas}=crystalBuffer(m);
   gl.bufferData(gl.ARRAY_BUFFER,bridge,gl.DYNAMIC_DRAW);
   clear();
   const rot=mul(m.rot,Y((2*m.blend-1)*offsetAngles[0]));
   for(let i=0;i<3;i++){
      set(i===1?m.to:m.from,{rot});
      gl.drawArrays(gl.TRIANGLES,...areas[i]);
   }
   cache.dynamic=true;
   finish();
   return;
 }
 if(cache.dynamic){gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);cache.dynamic=false}
 if(flap){
   arcLight(g,m,1.28);clear();
   gl.disable(gl.CULL_FACE);
   for(const n of [m.from,m.to]){
     set(n);
     gl.uniform1f(loc.layerSign,n===m.from?-1:1);
     gl.drawArrays(gl.TRIANGLES,...ranges[n]);
   }
   gl.enable(gl.CULL_FACE);finish();return;
 }
 if(active&&version==='C'){stardust(g,m,draw);return}
 draw(m.n);
}
