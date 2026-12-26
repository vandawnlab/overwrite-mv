import {geometry as originalGeometry} from '../trialTitans/sine-geometry.js';

// The existing dial owns the crop, the four-frame eyelid transition, the two
// iris reflections and the nine-frame negative, including the displaced bands.
// Replace only its sources while this particular draw is on the stack.
function liveMedallion(scene) {
  return function circle(env, ctx, t, f) {
    const still = window.titanPhotos;
    if (!window.cyLive || !still) return scene(env, ctx, t, f);
    const closed = t < 36.347 && window.cyLive(13, t);
    const opened = t > 36.278 && window.cyLive(12, t);
    if (!closed && !opened) return scene(env, ctx, t, f);
    window.titanPhotos = Object.create(still, {
      closed: {value: closed || still.closed},
      opened: {value: opened || still.opened}
    });
    try {
      return scene(env, ctx, t, f);
    } finally {
      window.titanPhotos = still;
    }
  };
}

export function geometry(take) {
  originalGeometry((id, at, scene, ...rest) =>
    take(id, at, id === 'math-circle' ? liveMedallion(scene) : scene, ...rest));
}

// POSE
export function pose(id, t) {
  const {sin,cos,max,min}=Math;
  const smooth = a => {
    a = min(1,max(0,a));
    return a*a*(3-2*a);
  };
  // A single timebase for the two drawings keeps the cheek against the
  // forearm. Suspend every channel through the original negative flash.
  const u = min(t,2179/60) - 33.37 + max(0,t-2189/60);
  const wake = smooth((u-2.64)/.29);
  const catchLight = smooth((u-2.94)/.105)-smooth((u-3.045)/.19);
  const breath = .40 - .32*cos(2.07*u-.46);
  const hair = sin(2.42*u-.91);
  const params = {
    ParamBreath: breath,
    ParamBodyAngleX: .21*sin(u*1.48-.2),
    ParamBodyAngleY: .45*breath,
    ParamBodyAngleZ: -.11*cos(u*1.71-.55),
    ParamAngleX: .83*sin(1.91*u) + .52*wake,
    ParamAngleY: .61*sin(2.1*u-1.67)+.73*wake-.37*catchLight,
    ParamAngleZ: .14*sin(u*1.93-.96),
    ParamHairFront: .135*hair + .056*sin(4.17*u+.17),
    ParamHairBack: .21*sin(2.15*u-1.52) + .073*cos(u*3.87)
  };
  if (id === 12) {
    // Only the painted open-eye plate has eyelash and iris controls.
    const focus = smooth((u-2.91)/.24);
    const flutter = x => smooth(x/.065)-smooth((x-.065)/.116);
    Object.assign(params, {
      ParamEyeLOpen: 1-.098*flutter(u-3.056),
      ParamEyeROpen: 1-.084*flutter(u-3.071),
      ParamEyeBallX: -.063*focus,
      ParamEyeBallY: .091*focus,
      ParamBrowLY: .067*catchLight,
      ParamBrowRY: .053*catchLight
    });
  }
  return params;
}
