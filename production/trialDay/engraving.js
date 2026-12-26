// The source engravings are registered by their original circular frame.
// Always sample in card coordinates. No lettering or page furniture enters the dial.
import {PI,TAU,T,s,E,sin,cos,abs,exp,rect,spot,ring,star,line} from '../src/scenes/draw.js';
const layer=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const store=new WeakMap();
const globe=new Path2D('M450 244 C530 244 588 304 589 382 C589 413 570 437 569 444 Q569 478 516 504 L392 506 Q376 498 360 476 Q307 445 312 379 C312 304 375 245 450 244Z');
const foreground=new Path2D('M360 544 L373 525 L382 480 L377 468 L374 441 L379 436 L385 436 L392 445 L396 467 L394 491 Q402 482 414 490 L423 495 L422 478 L424 469 L434 460 L445 452 L451 446 L457 449 L467 465 L474 479 L473 490 Q493 488 502 501 L513 505 L514 525 L536 552 L575 632 L389 648 L327 593 Z');
function grade(im,night) {
  if(store.has(im))return store.get(im);
  // Local contrast and restrained edge gain for the enlarged fine gold/silver engraving.
  const pic=layer(490,490),g=pic.getContext('2d',{willReadFrequently:true});
  g.drawImage(im,205,166,490,490,0,0,490,490);
  const a=g.getImageData(0,0,490,490),d=a.data;
  const l=new Float32Array(490*490);
  for(let i=0;i<l.length;i++)l[i]=.24*d[4*i]+.66*d[4*i+1]+.10*d[4*i+2];
  const gain=night?[.864,1.02,1.185]:[1.15,1.012,.88];
  for(let y=2;y<488;y++)for(let x=2;x<488;x++){
    const i=x+y*490,v=l[i],j=i*4;
    const edge=(v-(l[i-2]+l[i+2]+l[i-980]+l[i+980]+l[i-491]+l[i-489]+l[i+489]+l[i+491])/8);
    const e=Math.max(-12,Math.min(16,.62*edge));
    const lum=night?(v-36)*1.29+25:(v-34)*1.25+26;
    for(let c=0;c<3;c++){
      const q=(lum+e+(d[j+c]-v)*1.19)*(1+(gain[c]-1)*Math.min(1,(269-v)/89));
      d[j+c]=Math.max([8,5,13][c],q);
    }
  }
  g.putImageData(a,0,0);
  const plate=layer(700,700),h=plate.getContext('2d');
  h.drawImage(pic,205,166);
  // Bottom edge of the rotating track passes behind the bearer.
  const track=layer(700,700),m=track.getContext('2d');
  m.beginPath();m.arc(450,411,224,0,TAU);m.arc(450,411,166,0,TAU,true);m.clip('evenodd');
  m.drawImage(plate,0,0);m.globalCompositeOperation='destination-in';
  const mask=m.createLinearGradient(0,486,0,554);
  mask.addColorStop(0,'#fff');mask.addColorStop(1,'#fff0');rect(m,0,0,700,700,mask);
  // Pad the small areas normally hidden behind the hand and helmet. They
  // must never turn with the sphere when the two layers separate.
  const globeLayer=layer(700,700),p=globeLayer.getContext('2d');
  p.drawImage(plate,0,0);
  const sample=(x,y)=>{
    const slot=((x-205)+(y-166)*490)*4;
    return 'rgb('+d[slot]+','+d[slot+1]+','+d[slot+2]+')';
  };
  function under(x,x2,y){
    const ramp=p.createLinearGradient(x,y,x2,y);
    ramp.addColorStop(0,sample(x-1,y));ramp.addColorStop(1,sample(x2+1,y));
    rect(p,x,y,x2-x,1,ramp);
  }
  for(let y=244;y<=262;y++)under(442,458,y);
  for(let y=433;y<490;y++)under(y<462?372:377,398,y);
  for(let y=445;y<=493;y++){
    const edge=Math.min(32,7+(y-445)*1.05);
    under(Math.floor(450-edge),Math.ceil(450+edge),y);
  }
  for(let y=490;y<507;y++)under(393,509,y);
  const bundle={plate,track,globeLayer};
  store.set(im,bundle);
  return bundle;
}
const tint=['#ffc477','#9edbff'],bright=['#fff3cd','#dcfcff'];
export function world(g,i,t,load,turn,impact) {
  const {plate,track,globeLayer}=grade(window.worldPlates[i],i);
  const col=tint[i],ice=bright[i];
  const scale=(1.911+.043*E(t/1.36)+.021*sin(2.6*t)+.058*load+.024*impact);
  T(g,0,0,scale);
  g.translate(-450,-411);
  g.drawImage(plate,0,0);
  // The constellation rotates separately from the sphere. Fade its ends behind the arms.
  g.save();g.beginPath();g.arc(450,411,224,0,TAU);g.arc(450,411,166,0,TAU,true);g.clip('evenodd');
  let fog=g.createLinearGradient(0,481,0,545);
  const bg=i?'#10132a':'#241416';
  fog.addColorStop(0,bg);fog.addColorStop(1,bg+'00');rect(g,214,172,470,500,fog);
  T(g,450,411,1,turn);g.drawImage(track,-450,-411);g.restore();g.restore();
  // Clear the former silhouette, then roll the burden across the anchoring hand.
  g.save();g.clip(globe);rect(g,282,210,337,338,bg);spot(g,454,392,162,col,.19);g.restore();
  const ang=.063*sin(t*2.85-.9)-.032+.095*load;
  T(g,450,410,1,ang);
  g.translate(-450,-410);
  g.translate(0,-1.4-2.15*sin(t*3.18)+1.4*load);
  g.clip(globe);g.drawImage(globeLayer,0,0);
  // Thin specular band across the incised facets.
  g.globalCompositeOperation='screen';
  let x=232+459*((.085+t*.61)%1);
  let hl=g.createLinearGradient(x-95,440,x+23,366);
  hl.addColorStop(0,col+'00');hl.addColorStop(.50,col+'00');hl.addColorStop(.78,ice+'59');hl.addColorStop(.83,ice+'86');hl.addColorStop(1,col+'00');
  rect(g,300,226,300,302,hl,.58);
  g.restore();
  g.save();g.clip(foreground);g.drawImage(plate,0,0);g.restore();
  // Continue the four long primary hour markers beyond the metal ring.
  for(let j=0;j<4;j++){
    const a=turn+j*PI*.5;
    if(sin(a)>.34)continue;
    T(g,450,411,1,a);
    g.beginPath();g.moveTo(152,0);g.lineTo(175,-5);g.lineTo(183,0);g.lineTo(175,5);g.closePath();
    g.fillStyle=col;g.fill();line(g,151,0,178,0,ice,1.5);g.restore();
  }
  g.save();g.globalCompositeOperation='screen';
  spot(g,381,443,18,col,.13+.09*cos(t*4));
  spot(g,450,411,76,col,.18+.07*sin(t*6)+.31*impact);
  spot(g,448,481,54,ice,.09+.1*load);
  for(let j=0;j<12;j++){
    let a=TAU*j/12+turn,p=.5+.5*cos(a*3+3*t);
    if(sin(a)>.42)continue;
    const X=450+194*cos(a),Y=411+194*sin(a);
    spot(g,X,Y,15,col,p*.45);
    star(g,X,Y,1+3.9*p**4,ice,.94*p,a);
  }
  g.restore();
  g.restore();
}
