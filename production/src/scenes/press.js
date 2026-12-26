// Stationary screen in image coordinates. Ink stays registered to the figure
// throughout a camera move or a switch from one impression to the other.
const cache = new WeakMap();
const inks = {
  rose: {
    stops: [95, 134, 169, 197, 219],
    colors: ['210f2c', '632348', 'b03569', 'fb669c', 'ffb4c9', 'fff4e3']
  },
  ruin: {
    stops: [158, 186, 204, 223, 242],
    colors: ['040307', '3e0719', 'a00626', 'f01937', 'ff594b', 'fff2d9']
  }
};
const unit = x => Math.max(0, Math.min(1, x));
function separation({stops, colors}) {
  // A narrow soft transition at each boundary keeps the hairlines antialiased.
  const rgb = colors.map(s => [0, 2, 4].map(k => parseInt(s.slice(k, k + 2), 16)));
  const table = new Uint8ClampedArray(3 * 256);
  for (let v = 0; v < 256; v++) {
    let k = 0;
    while (k < stops.length && v >= stops[k] + 5) k++;
    const f = k < stops.length ? unit((v - stops[k] + 5) / 10) : 0;
    for (let j = 0; j < 3; j++) {
      table[3*v+j] = rgb[k][j] + f * (rgb[Math.min(k+1, 5)][j] - rgb[k][j]);
    }
  }
  return table;
}
const tints = { rose: separation(inks.rose), ruin: separation(inks.ruin) };

/** Prepare one still from a decoded image. Returns the cached transparent canvas. */
export function plate(img, mode = 'rose') {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
  if (!w || !h) throw Error('plate() needs a decoded source image');
  if (!Object.hasOwn(tints, mode)) throw Error('Unknown printing ink: ' + mode);
  let set = cache.get(img);
  if (!set) cache.set(img, set = {});
  if (set[mode]) return set[mode];
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0, w, h);
  const pixels = g.getImageData(0, 0, w, h), d = pixels.data;
  const luma = new Float32Array(w*h), tint = tints[mode], rose = mode === 'rose';
  for (let i = 0, j = 0; i < luma.length; i++, j += 4) {
    const r = d[j], v = d[j+1], b = d[j+2];
    // Distinguish warm skin from pale pink hair at nearly identical luminance.
    luma[i] = .21*r + .68*v + .11*b
      - .20 * Math.max(0, Math.min(r,b)-v) + .14 * Math.max(0, r-b);
  }
  // 3-4-5 rotated dot lattice. Its pitch tracks the size of the source.
  const pitch = Math.max(w,h) > 960 ? 8 : 5;
  const period = 5 * pitch;
  const screen = new Float32Array(period * period);
  for (let y = 0; y < period; y++) for (let x = 0; x < period; x++) {
    const wave = Math.cos((4*x+3*y)*2*Math.PI/period) +
                 Math.cos((3*x-4*y)*2*Math.PI/period);
    screen[y*period+x] = unit((wave-.64)*1.08);
  }
  const s = pitch === 8 ? 2 : 1;
  for (let y = 0; y < h; y++) {
    const up = y >= s ? s*w : 0, down = y+s < h ? s*w : 0;
    const row = (y % period) * period;
    for (let x = 0, i = y*w; x < w; x++, i++) {
      const j = i*4;
      if (!d[j+3]) continue;
      const L = x >= s ? i-s : i, R = x+s < w ? i+s : i;
      const a = luma[i], l = luma[L], r = luma[R], u = luma[i-up], b = luma[i+down];
      const diff = .25 * (l+r+u+b) - a;
      // Print the dark side of every contour and keep small eye glints white.
      const value = a - Math.max(-8, diff) * 1.2;
      const stroke = unit((diff - 7) / 25) * .76;
      const dot = screen[row+x%period] * unit((245-a) / 44);
      const idx = 3*Math.max(0, Math.min(255, Math.round(value + 2 - dot*11)));
      // The cool spot ink peeks out just beyond one edge of the key plate.
      const cool = rose ? .57 * unit((a - l - 29) / 52) * unit((a-115)/48)
                        + .36 * unit((d[j+2]-d[j]-14)/36) : 0;
      const coverage = (1 - stroke) * (1 - .16 * dot);
      d[j]   = coverage * (tint[idx]   * (1-cool) + 93*cool)  + stroke * tint[0];
      d[j+1] = coverage * (tint[idx+1] * (1-cool) + 216*cool) + stroke * tint[1];
      d[j+2] = coverage * (tint[idx+2] * (1-cool) + 240*cool) + stroke * tint[2];
      // Alpha deliberately untouched, including antialiased strands and veils.
    }
  }
  g.putImageData(pixels, 0, 0);
  return set[mode] = c;
}
