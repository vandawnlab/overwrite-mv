// Broken scan lines at the instant the dial completes its turn.
// One immutable capture per frame keeps every displaced strip in phase,
// even when scrubbing backwards. Coordinates below are relative to the dial.
let frame;
const palette = ['#210818','#4e080f','#8e1817','#170513','#64050d','#090612'];
const data = '01010100/E2:0011%0110110.0xFF::0×01?1[MEM]10011/00010÷*1||0110.01100]10×0x881000100%_0A1011<>10110F0111011';
const rand=n=>{const k=Math.sin(491.73*n+59.82)*3423.967;return k-Math.floor(k)};
// left, y, width, height, displacement, type (0=slice,1=ink,2=code,3=white scan)
const rows=[
 [-108,-358,258,12,33,1],[-195,-344,367,8,-28,0],[-125,-333,224,15,44,2],[69,-314,151,4,-19,1],
 [-356,-266,271,8,-38,1],[-265,-247,549,13,28,0],[154,-233,219,17,56,2],
 [-318,-226,171,3,-45,3],[183,-209,102,7,-20,1],
 [143,-166,209,15,52,2],[172,-151,206,5,34,1],
 [78,-124,266,8,-38,0],[114,-112,315,22,62,2],[156,-91,229,6,-18,1],
 [-355,-102,167,6,42,1],[-420,-88,260,8,-43,0],[-403,-80,115,13,-38,2],
 [-171,-81,229,5,16,0],[89,-79,137,6,24,3],[138,-72,272,15,-26,0],
 [136,-64,255,12,22,1],[169,-50,165,11,50,1],[125,-38,229,18,65,2],[150,-20,114,4,-7,3],
 [156,-26,241,8,23,1],[46,-15,421,9,33,1],[71,-7,209,13,-28,0],[172,5,224,6,57,1],
 [-350,9,150,3,17,0],[119,16,223,19,51,2],[243,40,219,7,26,0],
 [165,34,191,11,-36,1],[90,49,194,12,-55,1],[52,61,269,5,48,0],[39,70,320,19,71,2],
 [73,89,229,14,29,1],[-318,65,204,5,-36,0],[-414,90,354,11,-67,0],[-381,101,186,14,47,2],
 [138,108,77,3,8,3],[94,116,305,9,36,1],[85,124,137,12,-29,0],
 [18,128,224,5,-36,1],[-22,132,279,8,-23,1],[26,146,218,20,47,2],[103,167,239,4,-25,1],
 [-96,179,337,10,-51,0],[-194,192,301,14,-23,1],
 [-128,210,237,9,33,0],[-345,227,543,15,-47,0],
 [-250,242,287,19,27,2],[121,247,259,6,49,3],[201,264,166,8,61,1],
 [-264,279,196,6,-44,1],[-236,301,140,8,32,1],[-205,306,390,4,27,3],[-184,324,384,9,43,0],
 [-203,335,206,14,-35,2],[36,351,180,7,19,1]
];
export function dialFault(g,x,y,t){
 const f=Math.floor(t*60+1e-6)-2180;
 if(f<0||f>8)return;
 const amp=[.45,.83,1,.99,.96,.91,.80,.56,.26][f];
 const kick=[.40,.83,1,.85,.68,.77,.42,.32,.15][f];
 const beat=Math.floor((f+1)/3),scale=g.canvas.width/1920;
 // First invert the portrait in its own aperture. Copying the negative
 // into the tear buffer keeps even the displaced strands in the same state.
 g.save();
 g.globalAlpha=1;
 g.globalCompositeOperation='difference';
 g.fillStyle='#ffffff';
 g.beginPath();g.arc(x,y,263.25,0,Math.PI*2);g.fill();
 g.restore();
 if(!frame)frame=document.createElement('canvas');
 if(frame.width!==g.canvas.width||frame.height!==g.canvas.height){
   frame.width=g.canvas.width;frame.height=g.canvas.height;
 }
 frame.getContext('2d',{alpha:false}).drawImage(g.canvas,0,0);
 g.save();g.translate(x,y);
 const alpha=g.globalAlpha*amp;
 function ink(c,a,X,Y,w,h){
   g.globalAlpha=a*alpha;g.fillStyle=c;g.fillRect(X,Y,w,h);
 }
 function cut(X,Y,w,h,dx,a){
   g.globalAlpha=a*alpha;
   g.drawImage(frame,(x+X-dx)*scale,(y+Y)*scale,w*scale,h*scale,X,Y,w,h);
 }
 // A very faint warm halation only where bright silk meets a tear.
 for(const [cx,cy,r] of [[203,-78,304],[137,104,256],[-310,117,178]]){
   const grad=g.createRadialGradient(cx,cy,0,cx,cy,r);
   grad.addColorStop(0,'#a50816');grad.addColorStop(1,'#9b091000');
   ink(grad,.47,cx-r,cy-r,r*2,r*2);
 }
 rows.forEach(([x0,y0,width,h,delta,kind],i)=>{
   const a=rand(i*18),b=rand(i*22+17),c=rand(i*13+28);
   const slip=rand(i*21+beat*89)-.5;
   const dx=Math.round(kick*(delta+slip*28));
   const Y=y0+Math.round((beat-1)*2*slip);
   const w=Math.round(width*(.69+.31*amp)+slip*22);
   const X=Math.round(x0+dx*.56+slip*33+(width-w)*a);
   // Move genuine pixels out past the border, tearing the gold engraving,
   // behind the darker data fragments. Some tears split a second time.
   cut(X,Y,w,h,dx,kind===0?.98:.81);
   if(h>=8){
     cut(X-9,Y+h,Math.round(w*(.46+b*.41)),2,-dx,.73);
     ink('#fe422a',.50,X+Math.round(a*18),Y-1,Math.round(w*.54),1.5);
   }
   if(kind===0){
     ink('#550314',.20,X,Y,w,h);
     ink('#f12b17',.51,X+Math.round(b*w*.48),Y,Math.round(w*.39),2);
   }else if(kind===3){
     ink('#c7eaf9',.57,X,Y,w*.52,h);
     ink('#fcf8ec',.87,X+7,Y+h-1,w*.72,1.4);
   }else{
     const col=palette[Math.floor(c*palette.length)];
     ink('#130715',.32,X-Math.round(42*a),Y-1,w*(.8+.35*a),h+4);
     ink(col,kind===2?.86:.61+.27*b,X,Y,w,h);
     ink('#14020d',.46,X+Math.round(.28*w),Y,Math.round(.58*w),h);
     if(kind===2){
       // A single damaged line, clipped at the byte boundary.
       g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();
       const first=Math.floor(rand(i*47)*data.length);
       const msg=Array.from({length:6},(_,n)=>{
         const at=(first+Math.floor(rand(33*i+8*n)*81)+f*2)%data.length;
         return (data+data).slice(at,at+10);
       }).join('');
       g.font='700 '+Math.round(h*(.73+.15*b))+'px "JetBrains Mono",monospace';
       g.textBaseline='middle';
       g.globalAlpha=alpha*.83;g.fillStyle='#09030a';
       g.fillText(msg,X-5,Y+h*.60);
       g.globalAlpha=alpha*(.33+.23*c);g.fillStyle='#f33622';
       g.fillText(msg,X-4,Y+h*.51);
       ink('#18010b',.46,X+Math.round(w*.61*a),Y,Math.round(w*b*.68),h);
       ink('#0c0010',.44,X,Y+h*.65,w,1);
       g.restore();
     }
   }
   if(h>8){
     const left=dx<0?X:X+w;
     for(let j=0;j<4;j++){
       const r=rand(j*17+i*32+beat),xx=left+Math.round(59*(r-.5));
       ink(j===0?'#eb4027':j===2?'#16020b':'#751111',.44+.30*r,xx,Y+Math.floor(h*rand(i*9+j*5)),Math.floor(6+37*rand(j*9+i*15)),1+j);
     }
   }
 });
 g.restore();
}
