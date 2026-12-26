// Two brief, beat-locked breaks in VISION. Compose after the spinning eye
// and lettering, in screen coordinates so the displaced rows stay horizontal.
let cache;
const first = [.12,.33,.66,.90,.81,1,.93,.71,.48,.25,.08];
const second = [.12,.27,.49,.81,.96,.80,1,.95,.85,.64,.46,.24,.08];
const digits = '01/10|10110:EE_00.0F0011[x]0x1A%01100?F0.01//8D1><1010_02/0.01011#00'.repeat(3);
const rand = n => {const x=Math.sin(227.61*n+15.09)*19375.083;return x-Math.floor(x)};
// Inner edge, vertical center, maximum reach, row count, direction, intensity.
// A few displaced slivers catch the opposite canthus and the type as well.
const groups = [
  [[1185,516,567,9,1,1],[1281,602,511,6,1,.93],[1362,391,245,4,1,.72],
   [734,214,431,6,-1,.76],[507,128,237,3,-1,.62],[1110,698,319,4,1,.8],
   [773,755,235,3,-1,.68],[907,784,266,2,1,.59]],
  [[768,432,608,10,-1,1],[684,514,503,7,-1,.91],[590,320,377,6,-1,.88],
   [1275,276,411,6,1,.86],[1454,346,311,4,1,.73],[825,670,383,5,-1,.87],
   [1114,758,290,4,1,.79],[1010,800,400,3,-1,.7],[1107,188,307,3,1,.75]]
];

export function rupture(g,t){
  const beat=t<50.5?0:1,env=beat?second:first;
  const frame=Math.round(t*60)-(beat?3051:2993);
  if(frame<0||frame>=env.length)return;
  const amp=env[frame], phase=Math.floor(frame/3), amount=beat?1:.87;
  const {width,height}=g.canvas, ux=width/1920,uy=height/1080;
  if(!cache)cache=document.createElement('canvas');
  if(cache.width!==width||cache.height!==height){cache.width=width;cache.height=height}
  // Each slice reads the same untouched frame. Scrubbing is deterministic.
  cache.getContext('2d',{alpha:false}).drawImage(g.canvas,0,0);
  g.save();
  const gain=g.globalAlpha*amp*amount;
  g.beginPath();g.rect(0,0,1920,884);g.clip();
  g.textBaseline='middle';g.textAlign='left';g.letterSpacing='0px';
  function ink(x,y,w,h,c,a){
    g.globalAlpha=gain*a;g.fillStyle=c;g.fillRect(x,y,w,h);
  }
  function cut(x,y,w,h,shift,a){
    g.globalAlpha=gain*a;
    g.drawImage(cache,(x-shift)*ux,y*uy,w*ux,h*uy,x,y,w,h);
  }
  groups[beat].forEach(([edge,center,reach,n,sign,k],i)=>{
    const type=center>640;
    let y=center-Math.round(n*(type?5:6));
    for(let j=0;j<n;j++){
      const id=500*beat+32*i+j+4;
      const a=rand(id),b=rand(id+21),c=rand(id*8);
      const jump=rand(id+phase*49)-.5;
      const code=j%4===1, dark=j%4===3;
      const h=code?(type?14:18):Math.floor(3+10*b);
      const Y=y+Math.round(jump*6);
      const shift=sign*Math.round((18+81*a+27*jump)*amp*(type?.65:1)*(j%4===2?-.51:1));
      const w=Math.round(reach*(.33+.53*c)*(.65+.35*amp));
      const base=edge+sign*Math.round((reach-w)*b+jump*42)+Math.round(shift*.38);
      const X=sign===1?base:base-w;
      cut(X,Y,w,h,shift,k);
      cut(X+sign*9,Y-2,w*.60,2,-shift,k*.91);
      ink(X+sign*6,Y,w,h,'#ab0018',k*.20);
      if(code||dark){
        ink(X-6,Y-1,w+13,h+2,'#13040f',k*.52);
        ink(X,Y,w,h,code?'#250511':'#63080d',k*(type?.75:.97));
        ink(X+w*b*.44,Y,w*.54,h,'#09040b',k*.67);
        if(code){
          g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();
          const pos=Math.floor(67*a)+frame*2;
          const str=digits.slice(pos,pos+91);
          g.font='700 '+(h-2)+'px "JetBrains Mono", monospace';
          g.globalAlpha=gain*k*.91;g.fillStyle='#060209';
          g.fillText(str,X-5,Y+h*.65);
          g.globalAlpha=gain*k*(.54+.33*c);g.fillStyle='#ff3929';
          g.fillText(str,X-4,Y+h*.53);
          ink(X+w*a*.56,Y,w*.32,h,'#16000b',k*.48);
          g.restore();
        }
      }
      ink(X+sign*6,Y-1,w*(.24+.59*b),1.6,'#ed3022',k*.92);
      if(j%3===0){
        ink(X+w*.22,Y+h-2,w*.38,2,'#ffe7dc',k*.93);
        ink(X+w*.22-sign*10,Y+h,w*.32,1,'#aaebff',k*.74);
      }
      const tip=sign===1?X+w:X;
      for(let r=0;r<4;r++){
        const seed=71*id+phase+5*r;
        const x=tip+sign*Math.round(89*rand(seed)-30);
        ink(x,Y+Math.round(h*rand(seed+1)),sign*(5+39*rand(seed+2)),1+r,
          r===0?'#ffeae9':r===1?'#f6291a':'#280418',k*.76);
      }
      y+=h+Math.floor(5*c);
    }
  });
  g.restore();
}
