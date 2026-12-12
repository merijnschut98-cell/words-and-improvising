// Dev tool, not shipped. The room of the bolted-joint films: one M12 bolt through two plates on a bench, cut open at
// y = 0, with its washers, nut, a nutrunner, a torque wrench and a bottle of threadlocker, and the HUD pieces of the
// scenes (the joint's section, the cards). Film split (11 Dec 2026, plan docs/superpowers/plans/2026-12-11-film-split-design.md):
// the old family film "Een bout aandraaien" is split into one film per lesson, like eng.moulding.machine. This room
// keeps the model (asserted against the worked examples of the lessons), the static drawing and the HUD pieces;
// stage-lib.js keeps the stage library; the films eng.joining.bolting and eng.joining.jointdesign import both and
// compose their own scenes. The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives
// somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { shake } from '../_kit/shake.mjs';

export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
export const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the lessons (the build fails if a
// value drifts). The captions' {n:...} numbers are then checked against the
// Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
// bolts: ISO 898-1 property class a.b → tensile a × 100 MPa, yield 0.b × that
const CLASS = { '8.8': { rm: 800, re: 640 }, '10.9': { rm: 1000, re: 900 } };
for (const [c, v] of Object.entries(CLASS)) {
  const [a, b] = c.split('.').map(Number);
  assert(a * 100 === v.rm && near((b / 10) * v.rm, v.re, 1e-9), `class ${c} reads ${v.rm} / ${v.re}`);
}
const AS = { M10: 58 }; // stress area, mm² (lesson table value)
assert(near((CLASS['8.8'].re * AS.M10) / 1000, 37, 0.5), 'M10 8.8 yields near 37 kN');
// bolting: torque = force × arm; the short-form torque equation T = K · F · d
assert(near(200 * 0.25, 50, 1e-9), '200 N × 0,25 m = 50 Nm');
const K = 49 / (25000 * 0.010); // the nut factor the lesson's 49 Nm → 25 kN implies
assert(K > 0.18 && K < 0.22, `nut factor near 0,2 for steel, as delivered: ${K}`);
const SHARE = { head: 50, thread: 40, stretch: 10 };
assert(SHARE.head + SHARE.thread + SHARE.stretch === 100, 'the torque shares add up');
const AUDIT = { set: 50, tol: 0.1, read: [53, 52, 31, 54, 52] };
const outOf = AUDIT.read.filter((v) => v < AUDIT.set * (1 - AUDIT.tol) || v > AUDIT.set * (1 + AUDIT.tol) + 3);
assert(outOf.length === 1 && outOf[0] === 31, 'only 31 Nm falls out (breakaway reads at or a little above the set torque)');
// jointdesign: the engine mount, M10 8.8
const JD = { fv: 25, scatter: 0.25, fa: 10, phi: 0.2, as: AS.M10, allow: 50 };
JD.fmin = JD.fv * (1 - JD.scatter);
JD.extra = JD.phi * JD.fa;
JD.loss = (1 - JD.phi) * JD.fa;
JD.resid = JD.fmin - JD.loss;
JD.ampKN = JD.extra / 2;
JD.ampMPa = (JD.ampKN * 1000) / JD.as;
assert(near(JD.fmin, 18.75, 1e-9), '25 kN − 25 % = 18,75 kN');
assert(near(JD.extra, 2, 1e-9) && near(JD.loss, 8, 1e-9), '2 kN into the bolt, 8 kN off the clamp');
assert(near(JD.resid, 10.75, 1e-9), 'residual clamp load 10,75 kN');
assert(near(JD.ampKN, 1, 1e-9) && near(JD.ampMPa, 17, 0.5) && JD.ampMPa < JD.allow, '1 kN / 58 mm² = 17 MPa < 50');

// ---------------------------------------------------------------- the world (mm)
// x along the plates, y toward the viewer, z up; the bench top is z = 0. One
// M12 bolt through two 20 mm plates that rest on two risers; the front halves
// of the plates are cut away at y = 0 (the section face, hatched), so the bolt
// stands in its hole in plain view. Head on top, the nut under the plates.
const W = 640;
const H = 400;
const B = {
  r: 6, rHole: 6.6, head: 10.4, hH: 7.5, wash: 12, wT: 2.5, nut: 10.4, nH: 10.8,
  zP0: 46, zP1: 66, zP2: 86, // the plates: lower 46–66, upper 66–86
};
B.zW1 = B.zP2 + B.wT; // head washer top
B.zHead = B.zW1 + B.hH; // head top
B.zW0 = B.zP0 - B.wT; // nut washer bottom
B.zNut0 = B.zW0 - B.nH; // nut bottom
B.zEnd = B.zNut0 - 6.5; // the bolt's end
B.zThread = 60; // thread from the end up to here
B.grip = B.zW1 - B.zW0; // clamp length: plates plus washers, head face to nut face, 45
assert(near(B.grip, 45, 1e-9), 'clamp length 45 mm');
const PL = { x0: -120, x1: 120, y0: -34 };
const RISERS = [{ x: -118, y: -34, w: 40, d: 34 }, { x: 78, y: -34, w: 40, d: 34 }]; // cut at y = 0 with the plates
const TB = { x: -160, y: -96, w: 320, d: 196, r: 3 };
const BOTTLE = [-128, -66];
const WRENCH = { y: 64, x0: 4, x1: 146, z: 0 };
const RUN = { up: 70 }; // the nutrunner hangs this far above its working spot
const C = { W, H, B, PL, RUN, AUDIT, SHARE, JD, CLASS, AS, K };

const FIT = [...k.boxCorners({ x: TB.x, y: TB.y, w: TB.w, d: TB.d }, -30, 0), [0, 0, B.zHead + 70], [0, 0, 150]];
const P = k.fitProjection(FIT, W, H, { pad: 12, azimuth: 52, elevation: 28 });
const at = (p) => k.iso(p, P);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0, ...plan }, z0, z1 - z0, P, plan.w > 60 ? 4 : 2, plan.w > 60 ? bevel : 0), style);
const cyl = (cx, cy, r, z0, z1, style = {}) => S(k.cylinder(cx, cy, r, z0, z1 - z0, P, r > 8 ? 36 : 18, 0), style);
const LO = { steps: 28 };
const vert = (x, y, z) => G.frameOf([x, y, z], Z, X, Y);
const solidOf = (pr, F, o = {}) => G.solidOf(pr, F, P, { ...LO, ...o });
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;

// ---------------------------------------------------------------- the bench and the risers
const table = (() => {
  const holes = [];
  for (let x = -140; x <= 140; x += 28) for (let y = -80; y <= 84; y += 28) holes.push(at([x, y, 0]));
  return [
    box({ x: TB.x + 14, y: TB.y + 14, w: TB.w - 28, d: TB.d - 28, r: 2 }, -30, -14, { tone: 'lo' }),
    box(TB, -14, 0, {}, 0.8),
    L(k.sideSeam(TB, -5, P, 4), { tone: 'faint' }),
    k.dotsSvg(holes, { size: 1.1, tone: 'lo' }),
  ].join('');
})();
// the hatch of a cut face in the plane y = 0, over x0..x1 and z0..z1
function hatchY0(x0, x1, z0, z1, skip = null) {
  const out = [];
  for (let c = x0 - (z1 - z0); c < x1; c += 7) {
    const seg = (xa, xb) => {
      const a = Math.max(xa, c);
      const b = Math.min(xb, c + (z1 - z0));
      if (b - a > 0.5) out.push(k.pathOf([[a, 0, z0 + (a - c)], [b, 0, z0 + (b - c)]].map(at)));
    };
    if (skip) { seg(x0 + 0.6, skip[0]); seg(skip[1], x1 - 0.6); } else seg(x0 + 0.6, x1 - 0.6);
  }
  return L(out.join(''), { tone: 'faint' });
}
const risers = RISERS.map((R) => {
  const screws = k.corners({ ...R, d: R.d * 2 }, 6).filter(([, y]) => y < 0).map(([x, y]) => at([x, y, B.zP0]));
  return [
    box({ ...R, x: R.x - 4, y: R.y - 4, w: R.w + 8, d: R.d + 4, r: 0 }, 0, 4, { tone: 'lo' }, 0.3),
    box({ ...R, r: 0 }, 4, B.zP0, {}, 0.5),
    hatchY0(R.x, R.x + R.w, 4, B.zP0),
    k.dotsSvg(screws, { size: 0.5 }),
  ].join('');
}).join('');

// ---------------------------------------------------------------- the plates: back halves, a half hole at x = 0, the cut face hatched
function plate(z0, z1) {
  const hole = [];
  for (let i = 0; i <= 12; i++) { const a = Math.PI - (i * Math.PI) / 12; hole.push([B.rHole * Math.cos(a), -B.rHole * Math.sin(a)]); }
  // x1,0 → along the hole from +r to −r (through −y) → x0,0
  const ringOk = [[PL.x0, PL.y0], [PL.x1, PL.y0], [PL.x1, 0], ...hole.slice().reverse(), [PL.x0, 0]];
  const body = S(k.extrude(ringOk, z0, z1 - z0, P, { convex: false }), {});
  // the cut face y = 0: hatch at 45° in (x, z), clipped to the face, skipping the hole
  return body + hatchY0(PL.x0, PL.x1, z0, z1, [-B.rHole - 0.4, B.rHole + 0.4]);
}

// ---------------------------------------------------------------- the bolt, washers and nut
// in two pieces: below the plates (drawn before the nut, which hides it) and
// through and above them (drawn after the plates, before the head)
const threadArcsIn = (z0, z1) => {
  const F = vert(0, 0, 0);
  const out = [];
  for (let z = B.zEnd + 2; z < B.zThread; z += 1.75) if (z > z0 + 0.6 && z < z1 - 0.6) out.push(G.arcOf(F, z, B.r, P));
  return out.join('');
};
const boltLo = S(solidOf([[0, B.r - 1.2], [1.2, B.r], [B.zP0 - B.zEnd, B.r]], vert(0, 0, B.zEnd)), { tone: 'hi', crease: 'lo', inner: L(threadArcsIn(B.zEnd, B.zP0), { tone: 'lo' }) });
const boltHi = S(solidOf([[0, B.r], [B.zW1 - B.zP0, B.r]], vert(0, 0, B.zP0)), { tone: 'hi', crease: 'lo', inner: L(threadArcsIn(B.zP0, B.zW1), { tone: 'lo' }) });
const washer = (z0) => S(G.ringBand(z0, z0 + B.wT, B.rHole, B.wash, vert(0, 0, 0), P, LO), { tone: 'mid', crease: 'lo' });

// ---------------------------------------------------------------- the nutrunner (built at its working spot: socket over the head; moved up RUN.up at rest)
const runner = (() => {
  const F = vert(0, 0, B.zW1 - 1);
  const socket = S(solidOf([[0, 13], [16, 13], [17, 12], [20, 8], [30, 8]], F), { tone: 'mid', crease: 'lo', inner: L(G.arcOf(F, 6, 13, P), { tone: 'faint' }) });
  const ext = S(solidOf([[30, 6], [44, 6]], F), { tone: 'hi', crease: 'lo' });
  const nose = S(solidOf([[44, 12], [52, 15], [58, 17]], F), { tone: 'mid', crease: 'lo' });
  const body = S(solidOf([[58, 18], [120, 18], [124, 16]], F), { tone: 'hi', crease: 'lo', inner: k.fadedSvg(G.ribsOf(F, 70, 110, 18, 14, P, { fade: [0.05, 0.42], seams: true }), { tone: 'lo' }) });
  const cap = S(solidOf([[124, 14], [134, 14], [136, 9], [150, 6]], F), { tone: 'mid', crease: 'lo' });
  const ring = L(G.arcOf(F, 64, 18, P) + G.arcOf(F, 116, 18, P), { tone: 'lo' });
  // a reaction arm out to the side, and a status lamp
  const arm = box({ x: 14, y: -6, w: 46, d: 12, r: 2 }, B.zW1 + 66, B.zW1 + 76, { tone: 'mid', crease: 'lo' }, 0.4);
  const lamp = k.dotsSvg([at([0, 18.5, B.zW1 + 100])], { size: 1.6, tone: 'hi' });
  return `<g data-cue="runner">${arm}${socket}${ext}${nose}${body}${ring}${cap}${lamp}</g>`;
})();

// ---------------------------------------------------------------- the threadlocker bottle, and a click torque wrench on the bench
const bottle = (() => {
  const F = vert(BOTTLE[0], BOTTLE[1], 0);
  return `<g data-cue="lockb">${S(solidOf([[0, 9], [26, 9], [28, 7], [32, 4], [34, 4]], F), { tone: 'hi', crease: 'lo', inner: L(G.arcOf(F, 6, 9, P) + G.arcOf(F, 20, 9, P), { tone: 'faint' }) })}${S(solidOf([[34, 3.4], [44, 3.4], [50, 1.2]], F), { tone: 'mid', crease: 'lo' })}</g>`;
})();
const wrench = (() => {
  const { y, x0, x1 } = WRENCH;
  const F = G.frameOf([x0, y, 5], X, Y, Z);
  const tube = S(solidOf([[12, 4.5], [x1 - x0 - 40, 4.5]], F), { tone: 'hi', crease: 'lo', inner: L(G.arcOf(F, 60, 4.5, P), { tone: 'lo' }) });
  const grip = S(solidOf([[x1 - x0 - 40, 6], [x1 - x0 - 2, 6], [x1 - x0, 4.5]], F), { tone: 'lo', crease: 'lo', inner: k.fadedSvg(G.ribsOf(F, x1 - x0 - 36, x1 - x0 - 6, 6, 18, P, { fade: [0.05, 0.42], seams: true }), { tone: 'faint' }) });
  const headW = S(G.disc(0, 9, 10, vert(x0, y, 0.5), P, LO), { tone: 'mid', crease: 'lo' });
  const sq = box({ x: x0 - 3, y: y - 3, w: 6, d: 6 }, 9.5, 14, { tone: 'hi', crease: 'lo' }, 0.2);
  const scale = [];
  for (let s = 0; s < 6; s++) scale.push(k.pathOf([[x0 + 50 + s * 6, y + 4.4, 7.6], [x0 + 50 + s * 6, y + 4.4, 9.4]].map(at)));
  return `<g data-cue="wrench">${headW}${sq}${tube}${L(scale.join(''), { tone: 'lo' })}${grip}</g>`;
})();

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('table', table),
  g('bottle', bottle),
  g('risers', risers),
  g('boltLo', boltLo, ' data-cue="bolt"'),
  g('nutW', washer(B.zW0), ' data-cue="washer"'),
  g('nut', '', ' data-cue="nut"'), // drawn per frame: it turns
  g('paint', '', ' data-cue="paint"'),
  g('platesL', plate(B.zP0, B.zP1), ' data-cue="plates"'),
  g('platesU', plate(B.zP1, B.zP2), ' data-cue="plates"'),
  g('boltHi', boltHi, ' data-cue="bolt"'),
  g('headW', washer(B.zP2), ' data-cue="washer"'),
  g('head', '', ' data-cue="head"'), // drawn per frame: it turns under the nutrunner
  g('wrench', wrench),
  g('runner', runner),
].join('');
const cueSlot = (cue, key) => `<g data-cue="${cue}">${g(key, '')}</g>`;
const hud = [
  g('scrim', `<rect class="fp-scrim" x="0" y="0" width="${W}" height="${H}"/>`),
  g('sect', [g('sBase', ''), cueSlot('mplates', 'sPlates'), cueSlot('mbolt', 'sBolt'), cueSlot('lock', 'sLock'), cueSlot('clamp', 'sClamp'), cueSlot('settle', 'sSettle'), cueSlot('grip', 'sGrip'), g('sText', '')].join('')),
  g('headC', [cueSlot('klasse', 'hcHead'), cueSlot('yield', 'hcBars'), g('hcText', '')].join('')),
  g('torqueC', cueSlot('torque', 'torqueBody')),
  g('pieC', cueSlot('pie', 'pieBody')),
  g('scatterC', cueSlot('scatter', 'scatterBody')),
  g('angleC', [g('angleBase', ''), cueSlot('angle', 'angleCurve')].join('')),
  g('auditC', cueSlot('audit', 'auditBody')),
  g('vdiC', cueSlot('vdi', 'vdiBody')),
  g('listC', cueSlot('list', 'listBody')),
  g('diagC', [g('diagBase', ''), cueSlot('diagram', 'diagLines'), cueSlot('phi', 'diagPhi'), cueSlot('resid', 'diagResid'), cueSlot('amp', 'diagAmp')].join('')),
].join('');
const svg = `<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`;

// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat key
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const WIDE = cam([0, -10, 40], 600);
const JOINT = cam([0, 0, 58], 330);
const NUT = cam([0, 0, B.zNut0 + 6], 190);
const RUNC = cam([0, 0, B.zHead + 30], 380);
const HEADL = cam([0, 0, B.zHead], 220, [165, 210]);
const JOINTL = cam([0, 0, 58], 330, [165, 210]);
const NUTL = cam([0, 0, B.zNut0 + 6], 200, [150, 210]);
const WRENCHR = cam([75, WRENCH.y, 6], 300, [480, 220]);
export { P, W, H, B, C, PL, WRENCH, at, g, near, assert, cam, WIDE, JOINT, NUT, RUNC, HEADL, JOINTL, NUTL, WRENCHR, svg };

// ---------------------------------------------------------------- page script and styles (shared by the films)
export const css = `
:root{--fp-oil:#C9A24A}
.iso[data-theme="light"]{--fp-oil:#8A6A1E}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-big{font-family:var(--fp-sans);font-weight:700}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.97}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-steel{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-cut{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-boltf{fill:var(--anatomy-top);stroke:var(--anatomy-hi);stroke-width:1.2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-hatch{fill:none;stroke:var(--anatomy-lo);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-scrim{fill:var(--anatomy-card);opacity:.9}
.fp-card{fill:var(--anatomy-paper);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-rule{fill:none;stroke:var(--anatomy-lo);stroke-width:3;stroke-linecap:round}
.fp-bx{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-fill{fill:var(--anatomy-mid);opacity:.55}
.fp-pie0{fill:var(--anatomy-lo);fill-opacity:.4;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-band{fill:var(--anatomy-mid);opacity:.22}
.fp-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:6 5;vector-effect:non-scaling-stroke}
.fp-grid{fill:none;stroke:var(--anatomy-faint);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-sig{fill:none;stroke:var(--anatomy-hi);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-sig2{fill:none;stroke:var(--anatomy-mid);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-paintl{fill:none;stroke:var(--fp-oil);stroke-width:2.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-glue{fill:var(--fp-oil);stroke:none;opacity:.85}
.fp-cell-on{fill:var(--anatomy-mid);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-card,[data-cue][data-on] .fp-bx,[data-cue][data-on] .fp-boltf,[data-cue][data-on] .fp-cut,[data-cue][data-on] .fp-cell-on{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .fp-fill,[data-cue][data-on] .fp-cell-on,[data-cue][data-on] .fp-band{fill:var(--fp-accent);opacity:.6}
[data-cue][data-on] .fp-sig,[data-cue][data-on] .fp-sig2,[data-cue][data-on] .fp-dash,[data-cue][data-on] .fp-rule,[data-cue][data-on] .fp-hatch{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-glue{fill:var(--fp-accent)}
[data-cue][data-on] .fp-paintl{stroke:var(--fp-accent)}
`;

export const label = {
  nl: 'Een boutverbinding in doorsnede op een werkbank: een zeskantbout door twee stalen platen op twee steunblokken, met sluitringen en een moer, een schroefspindel erboven, een momentsleutel en een flesje borgmiddel; daarover kaarten met de sterkteklasse, de spoed, het aanhaalmoment, waar het moment heen gaat, de spreiding in voorspanning, een audit van losbreekmomenten, de aanhaalfactor en de verspanningsdriehoek.',
  en: 'A bolted joint in section on a workbench: a hex bolt through two steel plates on two support blocks, with washers and a nut, a nutrunner above, a torque wrench and a bottle of threadlocker; over it cards with the property class, the pitch, the torque, where the torque goes, the scatter in preload, an audit of breakaway torques, the tightening factor and the joint diagram.',
};

const noComments = (s) => s.replace(/^[ \t]*\/\/.*\n/gm, ''); // whole-line comments stay in the source only
// The page script of a film: the kit (shaken to what the stage names), the preamble (what the stage reads), the stage
// library of this folder and the film's own stage (its render and the closing of the function), then the audio warp.
// keys: the camera per beat of every scene (the stage's introCamera); dur: the scene lengths.
export function stageScriptOf(ownStage, { keys, dur }) {
  const LIB = noComments(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = noComments(readFileSync(ownStage, 'utf8'));
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify({ ...C, KEYS: keys, dur })};\nconst W = ${W}, H = ${H};\n`;
  const RUN = ['timeline.mjs', 'player-runtime.js', 'audio-warp.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${RUN}`);
  return `${kit.prelude}${kit.body}\n${preamble}${readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8')}\n${LIB}${OWN}`;
}
