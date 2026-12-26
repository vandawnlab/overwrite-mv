import {start as originalStart} from '../trialRain/start.js?plate';
import {illustration} from '../trialRain/rain.js';

// The two white diamond glints on this model are facial details. The Cubism
// eyelid does not clip them. Finish the blink with a pair of articulated lids
// registered to this shot's resting gaze, before she starts to look up.
function lowerLids(g, t) {
  if (t < 27.11 || t > 27.41) return;
  const smooth = v => {
    v = Math.max(0, Math.min(1, v));
    return v*v*(3-2*v);
  };
  g.save();
  g.translate(920,460);
  g.scale(.25,.25);
  for (const right of [false,true]) {
    const v = t-27.215-(right ? .007 : 0);
    const k = smooth((v+.105)/.105) - smooth((v-.026)/.155);
    if (k <= 0) continue;
    const alpha = smooth(k/.33);
    const curve = (a,b) => a.map((p,i) => p+(b[i]-p)*k);
    const skin = g.createLinearGradient(right?1040:215, right?140:284, right?1120:440, right?377:506);
    skin.addColorStop(0, right?'#e7b7c4':'#d69cad');
    skin.addColorStop(.6, right?'#efd0d9':'#eec5cf');
    skin.addColorStop(1,'#f4d4dc');
    const ink = g.createLinearGradient(right?932:140,0,right?1320:584,0);
    ink.addColorStop(0,right?'#a05e78':'#64375c');
    ink.addColorStop(.5,'#74365b');
    ink.addColorStop(1,right?'#63355a':'#ab667f');
    const fill = (d,c,w=1) => {
      g.fillStyle=c;
      g.globalAlpha=w*alpha;
      g.fill(new Path2D(d));
    };
    if (right) {
      const line = curve([942,336,1043,238,1187,183,1284,186],
                         [942,336,1048,433,1213,419,1284,229]);
      const [x,y,u,a,w,b,r,q]=line;
      const rim = 'M'+x+' '+y+' C'+u+' '+a+' '+w+' '+b+' '+r+' '+q;
      fill('M924 323 Q1100 169 1278 147 L'+r+' '+q+' C'+w+' '+b+' '+u+' '+a+' '+x+' '+y+' Z',skin);
      fill('M948 337 Q1072 397 1194 309 L1291 211 L1288 334 Q1224 407 1032 405 Z',skin,smooth((k-.58)/.35));
      fill(rim+' Q1321 '+(q-28)+' 1332 '+(q-44)+' Q1310 '+(q+12)+' '+r+' '+(q+23)+' C'+w+' '+(b+34)+' '+u+' '+(a+41)+' '+x+' '+(y+10)+' L964 '+(y-1)+' Z',ink);
      fill('M1255 280 Q1284 268 1298 240 L1271 294 Z M1221 331 Q1257 309 1266 307 L1235 336 Z',ink,smooth((k-.83)/.17));
    } else {
      const line = curve([150,424,283,360,431,348,579,408],
                         [150,469,247,565,425,558,579,415]);
      const [x,y,u,a,w,b,r,q]=line;
      const rim = 'M'+x+' '+y+' C'+u+' '+a+' '+w+' '+b+' '+r+' '+q;
      fill('M148 380 Q260 310 377 334 L376 358 L426 341 Q500 360 574 397 L'+r+' '+q+' C'+w+' '+b+' '+u+' '+a+' '+x+' '+y+' Z',skin);
      fill('M151 461 Q300 546 514 456 L487 526 Q327 587 199 536 Z',skin,smooth((k-.62)/.33));
      fill(rim+' L558 '+(q+7)+' L589 '+(q+10)+' C'+w+' '+(b+33)+' '+u+' '+(a+42)+' '+x+' '+(y+32)+' L102 '+(y-23)+' Q127 '+(y-9)+' '+x+' '+y+' Z',ink);
      fill('M161 489 Q141 490 127 474 L174 521 Z M210 511 L177 505 Q199 520 221 526 Z',ink,smooth((k-.83)/.17));
    }
  }
  g.restore();
}

// Keep the original framing, type, pointer, starfield, hand caustics and ribbon.
// rain.js keys its white drawing and ASCII plates by object identity. Prepare
// those once from the untouched still, then update only its colour plate.
function withActor(scene) {
  let source, sheet, paint, active;
  return function firstChat(env, ctx, t, f) {
    if (!window.cyLive) return scene(env, ctx, t, f);
    const original = env.art.user_star;
    if (source !== original) {
      source = original;
      sheet = Object.assign(document.createElement('canvas'), {
        width: original.width, height: original.height
      });
      paint = sheet.getContext('2d');
      paint.drawImage(original, 0, 0);
      active = false;
      // A seek directly into colour must not rebuild the ink from a tilted face.
      if (t >= 26.47) {
        const scratch = document.createElement('canvas');
        scratch.width = scratch.height = 1;
        illustration(scratch.getContext('2d'), sheet, 24.03, true);
      }
    }
    const frame = t >= 26.47 && window.cyLive(10, t);
    if (frame || active) {
      paint.drawImage(frame || original, 0, 0, sheet.width, sheet.height);
      if (frame) lowerLids(paint, t);
      active = !!frame;
    }
    const art = Object.create(env.art, {user_star: {value: sheet}});
    return scene(Object.create(env, {art: {value: art}}), ctx, t, f);
  };
}
export function start(take) {
  originalStart((id, at, scene, ...rest) =>
    take(id, at, id === 'first-chat' ? withActor(scene) : scene, ...rest));
}

// POSE
export function pose(id, t) {
  const {sin, cos, PI, max, min} = Math;
  const smooth = v => {
    v = min(1, max(0, v));
    return v*v*(3-2*v);
  };
  const ease = (start, end) => smooth((t - start) / (end - start));
  // Plate time, in seconds. Eyes lead the head, then the silk settles last.
  const a = ease(27.32, 27.88);
  const light = ease(26.76, 27.34);
  const u = t - 26.76;
  const follow = delay => {
    const k = smooth((t - 24.196 - 3.18 - delay)/1.86);
    const x = 1416 - 445*k - 196*sin(PI*k);
    const y = 372 - 22*k + 29*sin(PI*k)
      + 230*sin(PI*max(0,(k-.46)/.54))**2;
    return [(x-925)/500, (451-y)/160];
  };
  const [px, py] = follow(.075);
  const [hx, hy] = follow(.23);
  const see = ease(27.24, 27.45);
  const smile = ease(27.46, 28.07);
  const catchLight = ease(29.22, 29.34) - ease(29.34, 29.63);
  const blink = dt => {
    const v = t-27.215-dt;
    const fold = smooth((v + .105)/.105) - smooth((v - .026)/.155);
    return 1 - .36*fold - .035*smile + .03*catchLight;
  };
  const breath = light*(.5-.46*cos(u*1.97));
  return {
    ParamEyeBallX: see*(.056 + .158*px),
    ParamEyeBallY: see*(.211*py + .03*catchLight),
    ParamEyeLOpen: blink(0),
    ParamEyeROpen: blink(.007),
    ParamBrowLY: .12*a - .13*smile + .08*catchLight,
    ParamBrowRY: .095*a - .10*smile + .08*catchLight,
    ParamMouthForm: .5*smile + .08*catchLight,
    ParamMouthOpenY: 0,
    ParamAngleX: a*(1.26 + 4.06*hx),
    ParamAngleY: a*(2.8*hy - .55) - .85*catchLight,
    ParamAngleZ: a*(.43*sin(1.76*u-.35) - .15*smile),
    ParamBodyAngleX: a*(.5*hx-.16*smile),
    ParamBodyAngleY: .68*breath,
    ParamBodyAngleZ: .12*a*sin(1.70*u-.7),
    ParamBreath: breath,
    ParamHairFront: light*(.21*sin(u*2.68-.9) + .06*sin(u*4.6-.4)),
    ParamHairBack: light*(.31*sin(u*2.18-1.37) + .095*sin(u*3.16-.62))
  };
}
