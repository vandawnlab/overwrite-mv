// Source-song seconds. Coordinates match the branches of trialExecute/portrait.js.
const press = 66.441 + 2.59;
const {min, max, hypot, exp, sin, cos} = Math;
function smooth(u) {
  u = min(1, max(0, u));
  return u * u * (3 - 2 * u);
}

// Delay, origin, throw, half-width. The upper jets clear the brow, the
// lower pair open below the gaze. The thin offshoots follow the main jets.
const jets = [
  [.057, 1412, 316, -646,-181, 32],
  [.065, 1412, 316, -355,-355, 16],
  [.073, 1330, 338, -476,  25, 12],
  [.066, 1421, 432,  496,-317, 28],
  [.085, 1501, 389,  237,-402, 13],
  [.082, 1401, 574, -507, 236, 26],
  [.100, 1339, 580, -251, 266, 10],
  [.090, 1445, 647,  561, 124, 31],
  [.111, 1540, 686,  298, 251, 13],
  [.099, 1431, 708,  -51, 198,  9]
];

// Build the same spray on every worker. Motion below is evaluated directly
// from t, including when the renderer seeks backward or skips frames.
let seed = 31783;
function rand() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const drops = [];
for (const [delay, x, y, dx, dy, w] of jets) {
  for (let i = 0; i < w + 5; i++) {
    const angle = (rand() - .5) * (.13 + .96 * rand() ** 2);
    const k = .21 + 1.18 * rand(), r = .95 + rand() ** 3.5 * w * .43;
    drops.push({
      x, y, start: delay + rand() ** 2 * .084,
      dx: k * (dx * cos(angle) - dy * sin(angle)),
      dy: k * (dx * sin(angle) + dy * cos(angle)),
      r, drag: 4 + rand() * 10, gravity: 475 + 470 * rand(),
      life: .30 + .46 * rand(), ink: rand() > .39 ? '#f00826' : '#a4011d'
    });
  }
}

// Vector cels in local space. A long irregular liquid sheet breaks into
// tapering tips, with a narrow wine shadow and a hot rim on the leading edge.
const sheet = new Path2D(
  'M-15 0 Q5 -67 93 -66 Q189 -63 414 -134 Q307 -78 285 -48 ' +
  'C336 -41 393 -68 430 -62 C505 -55 525 -8 695 -38 ' +
  'Q653 -23 618 -10 C749 3 790 -41 826 -29 Q841 -22 818 -15 ' +
  'L1000 -24 Q815 -8 753 13 C640 34 629 2 529 20 Q486 32 604 60 ' +
  'Q479 34 452 39 C378 42 390 99 278 75 Q219 63 128 113 ' +
  'Q218 45 153 56 C93 66 21 77 -15 0Z');
const ridge = new Path2D(
  'M0 -8 Q48 -67 126 -54 L300 -93 Q214 -54 225 -24 Q336 -17 430 -50 ' +
  'C496 -46 544 6 734 -9 Q595 14 485 -4 C353 -31 350 79 250 56 ' +
  'Q198 51 140 55 Q164 40 169 19 Q33 46 0 -8Z');
const glint = new Path2D('M39 -26 Q90 -56 163 -44 Q90 -38 39 -26 M261 18 Q333 -24 398 -24 Q351 -18 261 18');
function fill(g, path, color) {
  g.fillStyle = color;
  g.fill(path);
}
function jet(g, d, [delay, x, y, dx, dy, w]) {
  const a = d - delay;
  if (a <= 0 || a >= .32) return;
  const front = 1 - exp(-12 * a), tail = smooth((a - .082) / .249) * .89;
  const k = front - tail, r = w * smooth(a / .037) * (1 - tail);
  const len = hypot(dx, dy);
  g.save();
  g.globalAlpha *= 1 - smooth((a - .137) / .183);
  g.transform(dx * k / 1000, (dy * k + 340 * a * a * k) / 1000,
    -dy * r / len / 100, dx * r / len / 100, x + dx * tail, y + dy * tail + 406 * a * a * tail);
  fill(g, sheet, '#660016');
  g.scale(1, .84);
  fill(g, sheet, '#bc001b');
  fill(g, ridge, '#ff0923');
  fill(g, glint, '#ff9673');
  g.restore();
}

// Follow the two moving eye positions while the portrait separates.
function visibility(x, y, d) {
  let v = smooth((906 - y) / 56) * smooth((x - 746) / 94);
  if (y > 422 && y < 732) v *= smooth((x - 850) / 64);
  if (d < .381) {
    const p = smooth((d - .12) / .30), left = x < 1422;
    const cx = (left ? 1294 : 1618) + (left ? -1 : 1) * (393 * p + 227 * p * p);
    const cy = (left ? 534 : 455) - 32 * p;
    const dist = hypot((x - cx) / 103, (y - cy) / 60);
    v *= 1 - (1 - smooth((dist - .91) / .49)) * (1 - smooth((d - .27) / .111));
  }
  return v;
}
function droplet(g, d, p) {
  const a = d - p.start;
  if (a <= 0 || a >= p.life) return;
  const drag = exp(-p.drag * a), q = 1 - drag;
  const x = p.x + p.dx * q, y = p.y + p.dy * q + p.gravity * a * a;
  if (x > 1960 || y < -50) return;
  const alpha = visibility(x, y, d) * smooth(a / .033) * (1 - smooth((a / p.life - .58) / .42));
  if (alpha < .01) return;
  const vx = p.dx * p.drag * drag, vy = p.dy * p.drag * drag + 2 * p.gravity * a;
  const tail = 1 + min(10, hypot(vx, vy) * .0032);
  g.save();
  g.globalAlpha *= alpha;
  g.translate(x, y);
  g.rotate(Math.atan2(vy, vx));
  g.scale(p.r, p.r);
  g.beginPath();
  g.moveTo(-tail, 0);
  g.bezierCurveTo(-.92, -.48, -.94, -1, 0, -1);
  g.bezierCurveTo(1.4, -1, 1.33, 1, 0, 1);
  g.bezierCurveTo(-.87, 1, -1, .43, -tail, 0);
  g.fillStyle = p.ink;
  g.fill();
  if (p.r > 3) {
    g.strokeStyle = '#550012';
    g.lineWidth = .18;
    g.stroke();
    g.beginPath();
    g.ellipse(.23, -.48, .37, .135, .28, 0, Math.PI * 2);
    g.fillStyle = '#ffb4a2';
    g.fill();
  }
  g.restore();
}

// Foreground glass. Each patch spreads on contact, recoils, then pulls a
// meniscus downwards. The small satellites stay fixed to the initial impact.
const stains = [
  [.171,  921, 213, 33, 1.12, 107],
  [.187, 1819, 192, 22,-.53,  73],
  [.211, 1043, 743, 24, 2.18,  82],
  [.242, 1810, 720, 39,-2.27,  86],
  [.263,  898, 375, 13, 1.54,  53]
];
const patch = new Path2D(
  'M-.82 -.33 C-.64 -.93 -.51 -.54 -.58 -1.28 Q-.4 -.67 -.04 -.99 ' +
  'C.23 -1.15 .24 -.77 .78 -.92 Q.58 -.65 .72 -.42 ' +
  'C1.11 .08 .53 .29 1.66 .63 Q.73 .5 .62 .75 Q.43 1.09 .32 1.87 ' +
  'Q.23 .82 -.1 .91 C-.76 1.18 -.51 .52 -.97 .88 Q-.72 .41 -.87 .32 Q-1.11 .1 -.82 -.33Z');
const gloss = new Path2D('M-.69 -.16 Q-.49 -.79 -.17 -.7 Q-.53 -.53 -.69 -.16 M.18 .76 Q.59 .51 .54 .03 Q.76 .58 .18 .76');
function stain(g, d, [delay, x, y, r, angle, fall]) {
  const a = d - delay;
  if (a <= 0) return;
  const z = smooth(a / .036) * (1.19 - .19 * smooth((a - .032) / .074));
  const h = fall * smooth((a - .059) / .67);
  g.save();
  g.translate(x, y);
  g.globalAlpha *= .96 * smooth(a / .021);
  if (h > 1) {
    const w = r * .23;
    g.beginPath();
    g.moveTo(-w * 2, 0);
    g.quadraticCurveTo(.53 * w, .64 * h, -w, h);
    g.bezierCurveTo(-1.6 * w, h + 2.6 * w, 1.7 * w, h + 2.2 * w, w, h);
    g.quadraticCurveTo(w * .65, .57 * h, w * 1.8, 0);
    g.fillStyle = '#960016';
    g.fill();
    g.beginPath();
    g.ellipse(-w * .42, h + w * .76, w * .18, w * .46, -.32, 0, Math.PI * 2);
    g.fillStyle = '#ffb6a1';
    g.fill();
  }
  g.rotate(angle);
  g.scale(z * r, z * r);
  fill(g, patch, '#650011');
  g.scale(.92, .94);
  fill(g, patch, '#bb001a');
  fill(g, gloss, '#ffba9b');
  for (const [u, v, size] of [[-.92,-1.56,.16],[1.22,.92,.12],[.23,2.41,.24],[.56,2.12,.07],[-1.48,.46,.12]]) {
    g.beginPath();
    g.ellipse(u, v, size, size * 1.44, -.23, 0, Math.PI * 2);
    g.fillStyle = '#db031f';
    g.fill();
  }
  g.restore();
}

export function impact(g, t) {
  const d = t - press;
  if (d <= .057 || d >= 1.005) return;
  g.save();
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha *= 1 - smooth((d - .708) / .297);
  for (const j of jets) jet(g, d, j);
  for (const p of drops) droplet(g, d, p);
  for (const p of stains) stain(g, d, p);
  g.restore();
}
