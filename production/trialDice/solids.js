// Coin and Platonic solids in local coordinates, with a Voronoi fracture of the d20.
const add = (a,b) => [a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const sub = (a,b) => [a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const mul = (a,k) => [a[0]*k,a[1]*k,a[2]*k];
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sq = a => dot(a,a);
const unit = a => mul(a,1/Math.sqrt(sq(a)));
const mean = vs => mul(vs.reduce(add,[0,0,0]),1/vs.length);

function sites(){
  let state = 0x253817;
  const rand = () => ((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const sample = r => [r*(2*rand()-1),r*(2*rand()-1),r*(2*rand()-1)];
  const points = [];
  const separated = (p,d) => points.every(q=>sq(sub(p,q))>d*d);
  // Large plates on the perimeter, irregular tilted slivers and a dense core.
  while(points.length<55){
    const p=sample(1.26);
    if(sq(p)>.72 && sq(p)<1.58 && separated(p,.405)) points.push(p);
  }
  while(points.length<94){
    const p=sample(1.09);
    if(sq(p)<.4 || sq(p)>1.22 || !separated(p,.29)) continue;
    const n=unit([rand()+.36,(rand()<.5?-1:1)*(.45+rand()),rand()*1.5-.75]);
    const v=mul(n,.074+.047*rand());
    points.push(p,add(p,v),sub(p,v));
  }
  while(points.length<129){
    const p=sample(.64);
    if(sq(p)<.41 && separated(p,.194)) points.push(p);
  }
  return points;
}

// u cross v points out of the cell. This winding is retained through clipping.
function frame(n){
  const u=unit(cross(Math.abs(n[0])<.75?[1,0,0]:[0,1,0],n));
  return [u,cross(n,u)];
}
function coin(){
  const bottom=[],top=[],sides=[];
  for(let i=0;i<96;i++){
    const theta=i*Math.PI/48, x=1.37*Math.cos(theta), y=1.37*Math.sin(theta);
    bottom.push([x,y,-.115]); top.push([x,y,.115]);
  }
  for(let i=0;i<96;i++){
    const j=(i+1)%96;
    const points=[bottom[i],bottom[j],top[j],top[i]];
    sides.push({normal:unit(mean(points)),points,outer:true});
  }
  return [{normal:[0,0,1],points:top,outer:true},
          {normal:[0,0,-1],points:bottom.reverse(),outer:true},...sides];
}

// Triples on the same supporting plane identify a single polygon.
// Sorting the vertices viewed from that plane's exterior gives CCW winding.
function solid(vertices){
  const vs=vertices.map(v=>mul(unit(v),1.6));
  const faces=[],seen=new Set();
  for(let i=0;i<vs.length;i++) for(let j=0;j<i;j++) for(let k=0;k<j;k++){
    const p=vs[i], axis=cross(sub(vs[j],p),sub(vs[k],p));
    if(sq(axis)<1e-18) continue;
    const normal=unit(dot(p,axis)<0?mul(axis,-1):axis), dist=dot(normal,p);
    if(vs.some(q=>dot(normal,q)>dist+1e-9)) continue;
    const ids=[];
    vs.forEach((q,index)=>{if(Math.abs(dot(normal,q)-dist)<1e-9) ids.push(index)});
    const key=ids.join(',');
    if(seen.has(key)) continue;
    seen.add(key);
    const [u,v]=frame(normal);
    const angle=q=>Math.atan2(dot(q,v),dot(q,u));
    const points=ids.map(id=>vs[id]).sort((a,b)=>angle(a)-angle(b));
    faces.push({normal,points,outer:true});
  }
  // The first edge of face zero runs along +X. Its interior lies above it.
  const {normal:z,points:[a,b]}=faces[0],x=unit(sub(b,a)),y=unit(cross(z,x));
  const orient=v=>[dot(x,v),dot(y,v),dot(z,v)].map(k=>Math.abs(k)<1e-14?0:k);
  return faces.map((f,i)=>({normal:i===0?[0,0,1]:orient(f.normal),points:f.points.map(orient),outer:true}));
}
export function solids(){
  const phi=(1+Math.sqrt(5))/2, signs=[-1,1], tetra=[],box=[],oct=[],dodeca=[],icosa=[];
  function cyclic(arr,x,y,z){arr.push([x,y,z],[y,z,x],[z,x,y])}
  for(const x of signs){
    cyclic(oct,x,0,0);
    for(const y of signs){
      tetra.push([x,y,x*y]);
      cyclic(icosa,0,x,y*phi);
      cyclic(dodeca,0,x/phi,y*phi);
      for(const z of signs) box.push([x,y,z]);
    }
  }
  return [coin(),solid(tetra),solid(box),solid(oct),solid([...box,...dodeca]),solid(icosa)];
}
function unique(vs){
  const out=[];
  for(const p of vs) if(out.every(q=>sq(sub(p,q))>1e-18)) out.push(p);
  return out;
}
function trim(vs){
  const points=unique(vs);
  for(let i=points.length-1;i>=0 && points.length>=3;i--){
    const n=points.length,a=points[(i+n-1)%n],b=points[i],c=points[(i+1)%n];
    if(sq(cross(sub(b,a),sub(c,b)))<1e-24) points.splice(i,1);
  }
  return points;
}
function clip(faces,n,h){
  const rim=[],out=[];
  for(const face of faces){
    const polygon=face.points, kept=[];
    let a=polygon[polygon.length-1], da=dot(a,n)-h;
    for(const b of polygon){
      const db=dot(b,n)-h;
      if((da<0)!==(db<0)){
        const cut=add(a,mul(sub(b,a),da/(da-db)));
        rim.push(cut);
        kept.push(cut);
      }
      if(db<0) kept.push(b);
      a=b; da=db;
    }
    if(kept.length<3) continue;
    const points=trim(kept);
    if(points.length>=3) out.push({...face,points});
  }
  const cap=unique(rim);
  if(cap.length>=3){
    const [u,v]=frame(n), c=mean(cap);
    const angle=p=>Math.atan2(dot(sub(p,c),v),dot(sub(p,c),u));
    cap.sort((a,b)=>angle(a)-angle(b));
    const points=trim(cap);
    if(points.length>=3) out.push({normal:n,points,outer:false});
  }
  return out;
}

export function shards(){
  const seeds=sites(), base=solids()[5].map((face,id)=>({...face,id}));
  return seeds.map(seed=>{
    let faces=base,radius2=Infinity;
    const neighbors=seeds.filter(q=>q!==seed).map(q=>sub(q,seed)).sort((a,b)=>sq(a)-sq(b));
    for(const delta of neighbors){
      // A farther bisector cannot touch even the current most distant vertex.
      if(sq(delta)>4*radius2) break;
      const n=unit(delta),h=dot(n,add(seed,mul(delta,.5)));
      if(!faces.some(f=>f.points.some(p=>dot(n,p)>h))) continue;
      faces=clip(faces,n,h);
      radius2=0;
      for(const face of faces) for(const p of face.points) radius2=Math.max(radius2,sq(sub(p,seed)));
    }
    const center=mean(unique(faces.flatMap(f=>f.points)));
    return {center,faces};
  });
}
