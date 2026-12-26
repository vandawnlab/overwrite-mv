// Coordinate space at full HD. Shot time is the source-song clock.
export const P=60/130, TAU=Math.PI*2, O=8653/60, END=212.3166666667, S=147.912,D=158.989,H=161.758;
export const cream='#fff0e4',pink='#ff93bd',hot='#ff304d',blue='#94faff',dark='#100a17',rust='#ae3141', paper='#ffe5da';
export const mono='"JetBrains Mono", "Microsoft YaHei"',serif='"Source Serif 4","Noto Serif SC","SimSun"',sans='"Inter","Microsoft YaHei"';
export const {cos,sin,abs,PI,min,max,pow,exp,floor,sqrt}=Math;
export function R(i){let x=Math.sin(i*43.271+3.57)*9234.213;return x-floor(x)}
export function sat(x){return max(0,min(1,x))}
export function s(x){x=sat(x);return x*x*(3-2*x)}
export function L(a,b,k){return a+(b-a)*k}
export function E(x){return 1-(1-sat(x))**3}
export function T(g,x=0,y=0,z=1,r=0,a=1){g.save();g.translate(x,y);if(r)g.rotate(r);if(z!==1)g.scale(z,z);g.globalAlpha*=sat(a)}
export function rect(g,x,y,w,h,c,a=1){let u=g.globalAlpha;g.globalAlpha*=sat(a);g.fillStyle=c;g.fillRect(x,y,w,h);g.globalAlpha=u}
export function line(g,x,y,X,Y,c,w=1,a=1){let u=g.globalAlpha;g.globalAlpha*=sat(a);g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.globalAlpha=u}
export function ring(g,x,y,r,c,w=1,a=1,b=0,e=TAU,ry=r){if(r<=0||ry<=0)return;let u=g.globalAlpha;g.globalAlpha*=sat(a);g.beginPath();g.ellipse(x,y,r,ry,0,b,e);if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke()}else{g.fillStyle=c;g.fill()}g.globalAlpha=u}
export function spot(g,x,y,r,c,a=1){if(!a||r<1)return;let d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,c.slice(0,7)+'00');rect(g,x-r,y-r,r*2,r*2,d,a)}
export function path(g,str,col,edge,w=1){let p=new Path2D(str);if(col){g.fillStyle=col;g.fill(p)}if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}}
export function txt(g,word,x,y,n,c=cream,font=mono,b=700,align='left',a=1,track=0,stroke=0){
 if(a<=0)return;let u=g.globalAlpha;g.globalAlpha*=sat(a);g.font=b+' '+n+'px '+font;g.letterSpacing=track+'px';g.textAlign=align;g.textBaseline='middle';
 if(stroke){g.lineWidth=stroke;g.strokeStyle=c;g.strokeText(word,x,y)}else{g.fillStyle=c;g.fillText(word,x,y)}g.globalAlpha=u;g.letterSpacing='0px';
}
export function crop(g,x,y,w,h){g.beginPath();g.rect(x,y,w,h);g.clip()}
export function star(g,x,y,r,c,a=1,spin=0){T(g,x,y,r/20,spin,a);path(g,'M0 -23 Q2 -3 20 0 Q2 3 0 23 Q-2 3 -20 0 Q-2 -3 0 -23',c);g.restore()}
export function click(g,x,y,delay,k=1,col=blue){
 if(delay<0||delay>.67)return;let f=delay/.67;ring(g,x,y,(8+108*E(f))*k,col,3*(1-f)+.6,(1-f)**2);spot(g,x,y,(142-55*f)*k,col,(1-f)*.44);star(g,x,y,61*(1-f)**2*k,cream,1-f);
 for(let i=0;i<14;i++){let a=i*TAU/14,t=k*(53+105*R(i))*E(f);star(g,x+t*cos(a),y+t*sin(a),8*k*(1-f),col,1-f,a)}
}
export function cursor(g,x,y,label='YOU',c=blue,z=1,r=0,a=1){
 T(g,x,y,z,r,a);g.shadowColor='#05000e';g.shadowBlur=7;
 path(g,'M0 0 L14 63 L29 44 L50 40 Z',c,'#091222',3.3);g.shadowBlur=0;
 if(label){let w=label.length*14.7+26;rect(g,36,52,w,37,c);txt(g,label,49,71,23,dark,mono,800)}
 g.restore()
}
export function fx(ctx,f,k=0,h=0){
 let q=ctx.fx;q.glow=.38+f.lowEnv*.08;q.vignette=.85;q.rgbSplit=k*1.25+h*4.4;q.shake=[h*5.4*sin(f.t*114),h*4*cos(f.t*76)];q.scan=.43+.64*k;q.glitch=h*.28;q.zoom=1+.003*f.lowEnv+h*.016;
}
export function dust(g,t,N=78,c=pink,k=1){
 for(let i=1;i<=N;i++){
 let z=R(i*42),x=(R(i*21)*2100+t*(8+39*z))%2110-105,y=(R(i*33)*1200-t*(3+z*18)+4800)%1200-60;
 let a=(.5+.34*sin(t*2+R(i*57)*30))*k;
 if(i%6===1)star(g,x,y,4+z*7,c,a,t*.1);else ring(g,x,y,z*2+.6,c,0,a)
 }}
export function floorShade(g,opacity=.9){
 let d=g.createLinearGradient(0,840,0,1090);d.addColorStop(0,'#08050c00');d.addColorStop(1,'#08050c');rect(g,0,840,1920,260,d,opacity)
}
