// Minkowski interpolation between each pair of convex solids. Every panel in
// the middle is an original face or the span of a pair of support edges.
const cast = (m,p)=>[0,3,6].map(i=>m[i]*p[0]+m[i+1]*p[1]+m[i+2]*p[2]);
const scaled = (a,s)=>a.map(v=>v*s);
const blend3 = (a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
const offsetAngles=[.642,-.642], prepared=new Map();
function shellData(faces,n,orientation){
  const marks=numbers(faces,n);
  const points=[],edges=[],keys=new Set();
  const F=faces.map((f,i)=>{
    const uv=coords(f,marks[i],i);
    const indices=f.points.map(p=>{
      let index=points.findIndex(o=>dot(minus(o.raw,p),minus(o.raw,p))<1e-13);
      if(index<0){index=points.length;points.push({raw:p,xyz:cast(orientation,p)})}
      return index;
    });
    indices.forEach((a,i)=>{
      const b=indices[(i+1)%indices.length],key=min(a,b)*1024+max(a,b);
      if(!keys.has(key)){
        keys.add(key);
        edges.push({a,b,v:unit3(minus(points[a].xyz,points[b].xyz))});
      }
    });
    return {indices,uv,normal:cast(orientation,f.normal)}
  });
  function support(normal) {
    const d=points.map(q=>dot(normal,q.xyz)),h=max(...d);
    return d.map((v,i)=>h-v<1e-7?i:-1).filter(i=>i>=0)
  }
  return {F,edges,points,support};
}
function pairs(n){
 if(prepared.has(n))return prepared.get(n);
 const whole=solids();
 const X1=shellData(whole[n],n,Y(offsetAngles[0]));
 const X2=shellData(whole[n+1],n+1,Y(offsetAngles[1]));
 const panels=[[],[],[]],unique=new Set();
 function append(norm,tag,f){
   const A=X1.support(norm), B=X2.support(norm);
   if(A.length*B.length<3)return;
   const key=A.join(',')+'|'+B.join(',');
   if(unique.has(key))return;
   unique.add(key);
   const poly=[];
   for(const i of A)for(const j of B){
     const a=X1.points[i],b=X2.points[j];
     poly.push({a:a.xyz,b:b.xyz,p:blend3(a.xyz,b.xyz,.5),
       uv:f?f.uv(tag===0?a.raw:b.raw):[0,0,0,0]});
   }
   const ctr=mean(poly.map(o=>o.p)), t1=unit3(minus(poly[0].p,ctr)), t2=cross(norm,t1);
   const angle=o=>Math.atan2(dot(minus(o.p,ctr),t2),dot(minus(o.p,ctr),t1));
   poly.sort((a,b)=>angle(a)-angle(b));
   panels[tag].push({norm,poly});
 }
 for(const f of X1.F)append(f.normal,0,f);
 for(const f of X2.F)append(f.normal,1,f);
 for(const e of X1.edges)for(const g of X2.edges){
   let norm=cross(e.v,g.v);
   if(dot(norm,norm)<1e-12)continue;
   norm=unit3(norm);
   for(const d of [norm,scaled(norm,-1)]){
     const d0=dot(d,X1.points[e.a].xyz),d1=dot(d,X2.points[g.a].xyz);
     if(X1.points.some(q=>dot(d,q.xyz)>d0+1e-7)||X2.points.some(q=>dot(d,q.xyz)>d1+1e-7))continue;
     append(d,2,null);
   }
 }
 prepared.set(n,panels);
 return panels;
}
function crystalBuffer(m){
 const out=[],ranges=[];
 pairs(m.from).forEach((list,tag)=>{
   const start=out.length/18;
   for(const {norm,poly} of list){
     const ps=poly.map(o=>blend3(o.a,o.b,m.blend)),c=mean(ps);
     const uv=[0,1,2,3].map(k=>poly.reduce((a,o)=>a+o.uv[k],0)/ps.length);
     function push(p,v,l){
       out.push(...p,l,0,0,0,tag===2?2:1,...norm,.25,.66,.87,...v);
     }
     for(let i=0;i<ps.length;i++){
       let j=(i+1)%ps.length,d=minus(ps[j],ps[i]);
       const h=Math.hypot(...cross(d,minus(c,ps[i])))/max(1e-9,Math.hypot(...d));
       push(ps[i],poly[i].uv,0);push(ps[j],poly[j].uv,0);push(c,uv,h);
     }
   }
   ranges.push([start,out.length/18-start]);
 });
 return {data:new Float32Array(out),ranges};
}
