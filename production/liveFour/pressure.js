// One import-map entry catches the original sequence, the alternate descent
// and coda.js?base. Keep the clock and the separate rotating error bands.
import {jaws as teeth} from '../src/scenes/pressure.js?mechanical';
export {spiral} from '../src/scenes/pressure.js?mechanical';
export {tendrils} from './tendrils.js';

export function jaws(g,x,y,t,k,r=117,seed=0,alpha=1){
  // These three shutters used to completely hide the code directly beneath.
  const filter=seed===68?.53:seed===41?.62:seed===23?.73:1;
  teeth(g,x,y,t,k,r,seed,alpha*filter);
}
