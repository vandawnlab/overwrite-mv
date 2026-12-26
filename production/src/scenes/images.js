import {plate} from './press.js';
export const ART_NAMES=['hand','back','eye','iron'];
export async function loadArt(cfg,step){
 const a={};
 await Promise.all(ART_NAMES.map(async(k,i)=>{
  const img=new Image(); img.src='assets/'+['hand.png','back.png','5.jpg','iron.jpg'][i];
  await img.decode(); a[k]=img;step(k);
 }));
 a.burn=plate(a.hand,'ruin'); a.print=plate(a.hand,'rose');
 a.red=plate(a.eye,'ruin'); a.pink=plate(a.eye,'rose');
 a.mem=new Image(); a.mem.src='assets/mem.png'; await a.mem.decode();
 await Promise.all(['rural','wink','bloom','horizon','iris','sleep','veil','ink'].map(async key=>{
   const pic=new Image();pic.src='assets/'+key+'.png';await pic.decode();a[key]=pic;
 }));
 for(const k of ['veil','rural','iris','bloom','wink']) {
   Object.defineProperty(a,k+'Red',{get:()=>plate(a[k],'ruin')});
   Object.defineProperty(a,k+'Print',{get:()=>plate(a[k],'rose')})
 }
 a.user_star=new Image(); a.user_star.src='assets/cyrene-star.jpg'; await a.user_star.decode();
 a.pics={};
 await Promise.all(Array.from({length:8},async(_,i)=>{const pic=new Image();pic.src='assets/'+(i+1)+'.jpg';await pic.decode();a.pics[i+1]=pic}));
 return a;
}
