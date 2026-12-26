import {tide} from './tide.js';
import { TAU, cream, pink, blue, dark, cos, sin, max, floor, s, E, T,
  rect, ring, spot, star, cursor, fx, floorShade } from '../src/scenes/draw.js';
import { bg, flood, wordBar } from '../src/scenes/signals.js';
import { noise } from '../src/scenes/noise.js';
import { castForReview } from '../trialTitans/optics.js';

const STEP = TAU / 12, PITCH = 1.415, ROOT = Math.sqrt(PITCH);
const scale = [.93,.99,.90,.94,.96,.95,.94,.97,.91,.95,.93,.94];

// The same twelve reliefs as the earlier dial. Resolve the WebGL material only
// once per frame, then share its 4 x 3 atlas across all rings and shutter taps.
let cast, sheet;
function crests(u) {
  if (!cast) cast = castForReview();
  const poses = scale.map((_, i) => {
    const a = i * STEP + 1.74 * u;
    return [.24 * cos(a) + .11 * sin(3.1 * u + i),
            .16 * sin(a) - .09 * cos(2.4 * u + i), 1,
            .18 * (.5 + .5 * cos(a * 2 - .7)) ** 8];
  });
  const frame = cast(33.37 + u, poses);
  if (!sheet) {
    const c = document.createElement('canvas');
    c.width = frame.width; c.height = frame.height;
    sheet = c.getContext('2d');
    sheet.globalCompositeOperation = 'copy';
  }
  sheet.drawImage(frame, 0, 0);
  return sheet.canvas;
}

// Integrate both speeds in shot time. A ring keeps its identity and handedness
// as it travels from below the pupil to beyond the corners of the frame.
const travel = u => u * (.54 + u * (.13 + u * .05));
const spin = u => u * (.56 + u * (.21 + u * .12));
const radius = (i,u) => 305 * PITCH ** (i + travel(u));
const heading = (i,u) => STEP * (.32 + .52 * i) + (i & 1 ? .78 : 1) * spin(u);

function enamel(g, i, u, r, a, gold, speed) {
  const reverse = i & 1, inner = r / ROOT, outer = r * ROOT;
  const gleam = reverse ? '#c1bafd' : '#ffda99';
  T(g, 0, 0, 1, heading(i,u), a);
  ring(g, 0, 0, (inner + outer) / 2, reverse ? '#1f1a42' : '#0e102c',
       outer - inner, .38);
  ring(g, 0, 0, inner, gold, 1.12 + r * .0018, .79);
  ring(g, 0, 0, inner + r * .012, gleam, .72 + r * .0009, .56);
  for (let j = 0; j < 12; j++) {
    // Small sapphire and gold stops pick out the divisions without spokes.
    const k = .62 + .38 * cos(j * STEP * 2 + u * 2.3);
    const x = r * .017;
    star(g, 0, -inner, x * 1.29, cream, .78 + .20 * k);
    ring(g, 0, -r, x * .22, gleam, 0, .84);
    ring(g, 0, -r * .964, x * .12, gleam, 0, .63);
    ring(g, 0, -r * 1.036, x * .12, gleam, 0, .63);
    const mid = -.25 * TAU + .5 * STEP;
    const end = mid + (reverse ? -.08 : .08);
    const tail = end + (reverse ? 1 : -1) * (.10 + .18 * speed);
    ring(g, 0, 0, inner + r * .012, cream, 1.2 + r * .0019, .63 * k,
         Math.min(end, tail), Math.max(end, tail));
    g.rotate(STEP);
  }
  g.restore();
}

function impressions(g, atlas, i, u, alpha) {
  const r = radius(i,u), angle = heading(i,u) + STEP / 2;
  const tile = atlas.width / 4, size = r * .288 * 204 / 148;
  for (let j = 0; j < 12; j++) {
    const phi = angle + STEP * j, x = r * sin(phi), y = -r * cos(phi);
    const w = size * scale[j];
    if (Math.abs(x) > 966 + w * .6 || y < -482 - w * .6 || y > 610 + w * .6) continue;
    T(g, x, y, 1, phi, alpha);
    g.drawImage(atlas, (j % 4) * tile, floor(j / 4) * tile, tile, tile,
                -w / 2, -w / 2, w, w);
    g.restore();
  }
}

function wheels(g,u) {
  const atlas = crests(u), speed = s((u - 1.52) / 2.36);
  const gold = g.createLinearGradient(-703, -386, 703, 386);
  const tints = ['#b67672','#ffeab6','#a76973','#ffca77','#fff3dd','#af7587','#e6c0a0'];
  tints.forEach((c,j) => gold.addColorStop(j / (tints.length - 1), c));
  const n = floor(travel(u));
  for (let i = 4 - n; i >= -2 - n; i--) {
    const r = radius(i,u);
    if (r < 199 || r > 1380) continue;
    const depth = s((r - 199) / 96) * (1 - s((r - 1110) / 270));
    const a = depth * (1 - .64 * s((r - 458) / 746));
    enamel(g, i, u, r, a, gold, speed);
    // A tight shutter arc follows the real angular AND radial trajectory. The
    // leading impression stays crisp, even on the final accelerating turn.
    if (speed > .005) {
      for (let k = 4; k > 0; k--)
        impressions(g,atlas,i,u - k / 150,a * speed * .137 * (1 - k / 5));
    }
    impressions(g,atlas,i,u,a * (1 - .085 * speed));
  }
}

let glass;
function iris(img){
 if(!glass){
   glass=document.createElement('canvas');glass.width=glass.height=1120;
   let g=glass.getContext('2d');g.translate(560,560);g.scale(2,2);
   g.drawImage(img,-560,-298,1102,620);
   // The feather blends into the same blue-violet dust as the first threads.
   g.globalCompositeOperation='destination-in';
   const fade=g.createRadialGradient(0,0,0,0,0,272);
   for(let [r,a] of [[0,1],[.50,1],[.635,.98],[.76,.73],[.875,.20],[1,0]])fade.addColorStop(r,'rgba(255,255,255,'+a+')');
   g.fillStyle=fade;g.fillRect(-288,-288,576,576);
 }
 return glass;
}
export function trap(env,ctx,t,f) {
 const u=max(0,t-70.056),g=ctx.g;
 bg(g,t,0,0);
 fx(ctx,f,.14,.046*f.beatPulse);
 rect(g,0,0,1920,1080,'#0a0d2b',.38);
 T(g,960,476);
 spot(g,0,0,806,'#6250af',.29);
 spot(g,0,0,404,dark,.99);
 if(u<3.86)wheels(g,u);
 spot(g,0,0,299,dark,.84);
 spot(g,0,0,328,'#7a50ff',.41);
 T(g,0,0,1+.046*f.lowEnv+.14*s((u-1.88)/1.34),0,1-s((u-2.28)/1.15));
 g.drawImage(iris(env.art.iris),-280,-280,560,560);g.restore();
 const theta=5*u,b=259+40*sin(u*1.14);
 T(g,0,0,1,0,1-s((u-2.37)/.52));
 cursor(g,b*cos(theta),b*sin(theta),'YOU',blue,.86,theta+.2);
 g.restore();g.restore();
 flood(g,u*.29,98,960,477,.56,cream,.52);
 floorShade(g,.93);
 tide(g,t);
 const e=s((u-1.6)/.63)*(1-s((u-2.67)/.44));
 if(e>0){
   T(g,0,0,1,0,e);
   wordBar(g,960,813,'while (true)',cream,dark,1,454,48);
   rect(g,754,858,412*e,4,pink);g.restore();
 }
 ctx.fx.glow=.29;ctx.fx.zoomBlur=.014*s((u-2.3)/1.16);ctx.fx.zoomAt=[960,476];
}
