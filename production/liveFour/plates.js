// A production plate is only resident for the frame in which it will be sampled.
const plates=[
 [8,'back',11290,11377,11290,11377],[21,'memAttached',4877,5050,4877,5050],
 [12,'open',2176,2239,2170,2239],[13,'shut',2002,2181,1995,2186],
 [5,'veil',6425,6667,6418,6659],[10,'star',1588,1794,1584,1794],
 [19,'young',3981,4142,3978,4205],[18,'flames',12086,12155,12074,12155],
 [16,'tears',12156,12210,12156,12210],[17,'smile',12211,12280,12211,12280]
];
let active=new Map;
function getURL(row,n){
 return './liveFour/plates/'+row[1]+'/'+String(Math.min(row[3],Math.max(row[2],n))).padStart(5,'0')+'.png'
}
const cache=new Map();
async function load(row,n){
 const path=getURL(row,n);
 if(!cache.has(path))cache.set(path,fetch(path).then(r=>{if(!r.ok)throw Error(path);return r.blob()}).then(b=>createImageBitmap(b)));
 return await cache.get(path);
}
window.cyPrepare=async t=>{
 const n=Math.round(t*60);active.clear();
 for(let row of plates)if(n>=row[4]&&n<=row[5]){
   const img=await load(row,n);active.set(row[0],img);
   for(let j=1;j<=5&&n+j<=row[5];j++)load(row,n+j).catch(()=>{});
 }
 while(cache.size>12){const k=cache.keys().next().value;const p=cache.get(k);cache.delete(k);p.then(b=>{if(![...active.values()].includes(b))b.close()})}
};
window.cyLive=(id,t)=>active.get(id) || null;
