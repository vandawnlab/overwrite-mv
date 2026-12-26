// Public substitute for the private sprite distance fields.
// 12 x 192², top row first. Signed distance is (R8-128)/4 px, negative inside.
// Replace this sampler with your own shapes. The shader does not need to change.
function field(i) {
  let bytes = '';
  const n = 3 + i, step = 2*Math.PI/n;
  for (let y=0; y<192; y++) for (let x=0; x<192; x++) {
    const X=x-95.5, Y=y-95.5, r=Math.hypot(X,Y);
    const a=Math.atan2(Y,X)+Math.PI/2;
    const polygon = r*Math.cos(a-step*Math.round(a/step)) - 62*Math.cos(step/2);
    const spoke = Math.abs(r*Math.sin((a+i*.08)*n/2))*2/n - 2;
    const d = Math.min(Math.abs(polygon)-4,Math.max(spoke,polygon,r-60),r-9);
    bytes+=String.fromCharCode(Math.max(0,Math.min(255,128+Math.round(d*4))));
  }
  return btoa(bytes);
}
export const fields=Array.from({length:12},(_, i)=>field(i));
