import {fracture as sequence} from '../trialEnd/fracture.js';
import {R, E, s, T, rect, spot, txt, mono, serif, blue, cream} from '../src/scenes/draw.js';

const [first, second] = '这页纸......人家不撕呀~'.split(/(?=人家)/);
const [before, after] = second.split('撕');
const glitch = 124.642, hit = 7487 / 60;
const size = 66, red = '#ff0924', shadow = '#250613';
const {sin, cos, atan2, hypot, exp, min, floor} = Math;

// Break the glyph into displaced scan lines on the last pulse of erase(you).
// Keep its neighbours stationary, including the final ASCII tilde.
function scrambled(g, t) {
  const frame = floor((t - glitch) * 60), codes = ['0#', '7%', '/1', '?0', '$!'];
  const k = sin(Math.PI * (t - glitch) / (hit - glitch));
  g.save();
  g.beginPath();
  g.rect(-size / 2 - 1, -41, size + 2, 82);
  g.clip();
  rect(g, -34, -36, 68, 72, '#180c1c', .87);
  for (let j = 0; j < 9; j++) {
    const seed = frame * 73 + j * 13, y = j * 8 - 36;
    const shift = (R(seed) - .5) * (13 + 38 * k);
    g.save();
    g.beginPath();
    g.rect(-34, y, 68, 8);
    g.clip();
    txt(g, '撕', shift - 5, 1, size, blue, serif, 900, 'center', .65);
    txt(g, '撕', shift, 0, size, cream, serif, 900, 'center');
    g.restore();
  }
  const y = (R(frame + 18) - .5) * 42;
  rect(g, -34, y - 14, 68, 28, '#140514', .97);
  txt(g, codes[frame % codes.length], 0, y, 28, frame % 2 ? blue : cream, mono, 800, 'center');
  rect(g, -34, y + 14, 68, 2, '#ff7398');
  g.restore();
}

// Local coordinates are relative to the measured centre of 撕. Each stream
// begins at a brush stroke and fans into the blank space around the two rows.
const fans = [
  [ 21,-19, 202,-117, 11],
  [ 10,-27,  88,-111,  6],
  [-19, 20,-242,  88, 10],
  [-18, 23,-103, 118,  6],
  [ 15, 24, 163,  83,  7]
];
const droplets = fans.flatMap(([x, y, dx, dy, w], i) =>
  Array.from({length: 19}, (_, j) => {
    const r = k => R(139 * i + 73 * j + k);
    const a = atan2(dy, dx) + (r(1) - .5) * (.18 + .69 * r(2));
    const d = hypot(dx, dy) * (.27 + .93 * r(3));
    return {x, y, dx: cos(a) * d, dy: sin(a) * d, start: r(4) * .071,
      radius: .95 + w * .58 * r(5) ** 3, drag: 7 + 15 * r(6),
      gravity: 245 + 410 * r(7), life: .43 + .4 * r(8)};
  })
);

function spray(g, age) {
  g.save();
  // Keep the original command, the frame on the left and the caption area clear.
  g.beginPath();
  g.rect(-340, -147, 738, 319);
  g.clip();
  for (const [x, y, dx, dy, w] of fans) {
    const length = hypot(dx, dy), reach = 1 - exp(-21 * age);
    const recede = s((age - .093) / .46);
    T(g, x, y, 1, atan2(dy, dx), 1 - .87 * recede);
    g.scale(length * reach * (1 - .36 * recede) / 200, w * (1 - .52 * recede) / 10);
    g.beginPath();
    g.moveTo(0, -8);
    g.quadraticCurveTo(21, -6, 61, -18);
    g.quadraticCurveTo(32, -7, 72, -10);
    g.bezierCurveTo(100, -13, 112, -3, 131, -6);
    g.quadraticCurveTo(106, -1, 200, -4);
    g.quadraticCurveTo(141, -1, 118, -1);
    g.bezierCurveTo(83, -6, 77, 8, 39, 5);
    g.quadraticCurveTo(29, 3, 0, 13);
    g.closePath();
    g.fillStyle = '#c30020';
    g.fill();
    g.beginPath();
    g.moveTo(0, 4);
    g.quadraticCurveTo(51, -10, 137, -3);
    g.lineWidth = 2.4;
    g.strokeStyle = '#ff3441';
    g.stroke();
    g.restore();
  }
  for (const p of droplets) {
    const u = age - p.start;
    if (u <= 0 || u >= p.life) continue;
    const e = exp(-u * p.drag);
    const x = p.x + p.dx * (1 - e), y = p.y + p.dy * (1 - e) + p.gravity * u * u;
    const vx = p.dx * p.drag * e, vy = p.dy * p.drag * e + 2 * p.gravity * u;
    const fade = s((y + 147) / 21) * s((172 - y) / 27) * (1 - s((u / p.life - .52) / .48));
    if (fade < .02) continue;
    const tail = 1.1 + min(8, hypot(vx, vy) * .0026);
    T(g, x, y, p.radius, atan2(vy, vx), fade);
    g.beginPath();
    g.moveTo(-tail, 0);
    g.bezierCurveTo(-1, -.25, -.9, -1, 0, -1);
    g.bezierCurveTo(1.3, -1, 1.36, 1, 0, 1);
    g.bezierCurveTo(-.72, 1, -1, .35, -tail, 0);
    g.fillStyle = p.radius > 4 ? '#d1011e' : '#ff1d31';
    g.fill();
    if (p.radius > 3.2) {
      g.beginPath();
      g.ellipse(.21, -.46, .37, .14, .32, 0, Math.PI * 2);
      g.fillStyle = '#ffab99';
      g.fill();
    }
    g.restore();
  }
  // Two ends of the type stay wet after the faster spray has dispersed.
  for (const [x, start, length, r] of [[-21, .04, 86, 5.4], [20, .13, 51, 3.8]]) {
    if (age <= start) continue;
    const y = 28 + length * s((age - start) / .69);
    g.beginPath();
    g.moveTo(x - r, 25);
    g.quadraticCurveTo(x, y * .7, x - r * .6, y - r);
    g.bezierCurveTo(x - r * 1.8, y + r * 2, x + r * 1.8, y + r * 2, x + r * .65, y - r);
    g.quadraticCurveTo(x + 1, y * .7, x + r, 25);
    g.fillStyle = '#de001d';
    g.fill();
    g.beginPath();
    g.ellipse(x - r * .37, y + .4, r * .18, r * .44, .12, 0, Math.PI * 2);
    g.fillStyle = '#ffab99';
    g.fill();
  }
  g.restore();
}

function dialogue(g, t, opacity) {
  T(g, 1060, 684, 1, 0, opacity);
  g.font = '900 ' + size + 'px ' + serif;
  g.letterSpacing = '0px';
  const left = g.measureText(before).width, width = g.measureText('撕').width;
  const centre = left + width / 2, age = t - hit;
  if (age >= 0) {
    T(g, centre, 0);
    spot(g, 0, 0, 98, '#ae0019', .21 + .47 * exp(-22 * age));
    if (age > 0) spray(g, age);
    g.restore();
  }
  g.lineJoin = 'round';
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.lineWidth = 3.2;
  g.strokeStyle = shadow;
  for (const [str, x, y] of [[first, 0, -87], [before, 0, 0], [after, left + width, 0]]) {
    g.strokeText(str, x, y);
    txt(g, str, x, y, size, cream, serif, 900);
  }
  T(g, centre, 0);
  if (t >= glitch && t < hit) {
    scrambled(g, t);
  } else {
    const z = age < 0 ? 1 : 1 + .12 * exp(-16 * age);
    g.scale(z, z);
    g.textAlign = 'center';
    g.lineWidth = 4.4;
    g.strokeText('撕', 0, 0);
    txt(g, '撕', 0, 0, size, age < 0 ? cream : red, serif, 900, 'center');
  }
  g.restore();
  g.restore();
}

// Keep trialEnd's photo, English typing, sound-reactive motion and all timing.
// Only suppress the old line in this one draw call. The replacement inherits
// its opacity and sits above the background noise so each character stays legible.
function withPage(original) {
  return (env, ctx, t, f) => {
    if (t <= 124.26) return original(env, ctx, t, f);
    let opacity = 0;
    const pass = new Proxy(ctx.g, {
      get(g, key) {
        if (key === 'fillText') return (str, ...args) => {
          if (str === '待替换的第二行') opacity = g.globalAlpha;
          else g.fillText(str, ...args);
        };
        const v = Reflect.get(g, key, g);
        return typeof v === 'function' ? v.bind(g) : v;
      },
      set(g, key, value) { return Reflect.set(g, key, value, g); }
    });
    original(env, Object.create(ctx, {g: {value: pass}}), t, f);
    if (opacity > 0) dialogue(ctx.g, t, opacity);
  };
}

export function fracture(take) {
  sequence((id, at, fn, ...rest) => {
    take(id, at, id === 'fr-refuse' ? withPage(fn) : fn, ...rest);
  });
}
