// Dev tool, not shipped. The room of the bonding films: the corner of a battery tray on a bench (an aluminium extrusion
// with a flange, bonded and riveted onto a steel crossmember, with a riveting head that comes and
// goes) and the HUD pieces of the scenes (the cutaways and charts are cards in stage space over it). Film split (11 Dec
// 2026, plan docs/superpowers/plans/2026-12-11-film-split-design.md): the old family film "Lijmen, klinken, clinchen" is
// split into one film per lesson. This room keeps the model (asserted against the worked examples of the lessons), the
// static drawing and the HUD pieces; stage-lib.js keeps the stage library; the films eng.joining.bonding and
// eng.joining.rivets import both and compose their own scenes. The kit comes from the anatomy skill; point
// ANATOMY_SKILL at its folder if it lives somewhere else on your machine.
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
// Asserted against the worked examples of the lessons (the build fails if a value drifts). The captions' {n:...}
// numbers are then checked against the Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
// bonding: aluminium melts near 660 °C, steel near 1.500 °C (pre question)
const MELT = { al: 660, steel: 1500 };
assert(MELT.steel > 2 * MELT.al, 'steel melts far above aluminium');
// bonding (example): the battery tray, 96 self-piercing rivets every 30 mm plus 14 m of epoxy
const TRAY = { rivets: 96, pitch: 30, bead: 14 };
assert(TRAY.rivets * TRAY.pitch < TRAY.bead * 1000, '96 rivets at 30 mm span about 2,9 m, a part of the 14 m bead line');
// rivets (example): window 36–44 kN, mean 42,8 kN, +0,4 kN per 1.000 rivets, 3.000 per shift
const WIN = { lo: 36, hi: 44, mean: 42.8, drift: 0.4, shift: 3000 };
WIN.toLimit = Math.round(((WIN.hi - WIN.mean) / WIN.drift) * 1000 * 1e6) / 1e6;
assert(near(WIN.toLimit, 3000, 1e-6) && WIN.toLimit <= WIN.shift, '(44 − 42,8) / 0,4 × 1.000 = 3.000 rivets: one shift');

// ---------------------------------------------------------------- the world (mm)
// x along the crossmember, y toward the viewer, z up; the bench top is z = 0.
// A steel crossmember (a box beam) lies along x. An aluminium extrusion (a
// hollow box) rests on it, its flange toward the viewer bonded to the beam's
// top with a glue line and set with a row of self-piercing rivets.
const W = 640;
const H = 400;
const ST = { x: -160, y: -76, w: 320, d: 104, z0: 0, z1: 26 }; // steel crossmember
const GL = 1.6; // glue line
const AL = { x: -150, x1: 150, yb: -70, yf: -26, zb: ST.z1 + GL, top: ST.z1 + GL + 32, wall: 3.2 }; // the hollow body
const FL = { y0: -26, y1: 12, z0: ST.z1 + GL, z1: ST.z1 + GL + 3.5 }; // its flange, toward the viewer
const RIV = { y: -7, r: 4.6, h: 1.1, xs: [] };
for (let x = -126; x <= 126; x += 28) RIV.xs.push(x);
const SETX = RIV.xs[6]; // the riveting head works above this rivet
const TB = { x: -186, y: -120, w: 372, d: 214, r: 3 };
const UP = { setter: 64 };
const C = { W, H, ST, AL, FL, RIV, SETX, UP, GL, WIN, MELT, TRAY };

const FIT = [...k.boxCorners({ x: TB.x, y: TB.y, w: TB.w, d: TB.d }, -30, 0), [SETX, RIV.y, AL.top + 110], [0, 0, AL.top + 40]];
const P = k.fitProjection(FIT, W, H, { pad: 12, azimuth: 40, elevation: 28 });
const at = (p) => k.iso(p, P);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0, ...plan }, z0, z1 - z0, P, plan.w > 60 ? 4 : 2, plan.w > 60 ? bevel : 0), style);
const LO = { steps: 28 };
const vert = (x, y, z) => G.frameOf([x, y, z], Z, X, Y);
const solidOf = (pr, F, o = {}) => G.solidOf(pr, F, P, { ...LO, ...o });
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const view = k.towardViewer(P);
const endX = view[0] > 0 ? AL.x1 : AL.x; // the extrusion's end the viewer sees

// ---------------------------------------------------------------- the bench
const table = (() => {
  const holes = [];
  for (let x = -168; x <= 168; x += 28) for (let y = -104; y <= 80; y += 28) if (y > 36 || y < -84 || x < -170) holes.push(at([x, y, 0]));
  return [
    box({ x: TB.x + 14, y: TB.y + 14, w: TB.w - 28, d: TB.d - 28, r: 2 }, -30, -14, { tone: 'lo' }),
    box(TB, -14, 0, {}, 0.8),
    L(k.sideSeam(TB, -5, P, 4), { tone: 'faint' }),
    k.dotsSvg(holes, { size: 1.1, tone: 'lo' }),
  ].join('');
})();
// a tag plate and a parts tray on the bench, so the bench reads as a workplace
const tag = (() => {
  const T = { x: 112, y: 52, w: 52, d: 26, r: 1 };
  const rules = [58, 64, 70].map((y, i) => k.pathOf([[T.x + 6, y, 0.8], [T.x + [40, 30, 36][i], y, 0.8]].map(at))).join('');
  return box(T, 0, 0.8, { tone: 'lo', crease: 'none' }) + L(rules, { tone: 'lo', free: true }) + k.dotsSvg([at([T.x + 3, T.y + 13, 0.8]), at([T.x + T.w - 3, T.y + 13, 0.8])], { size: 0.5 });
})();
const tray = (() => {
  const T = { x: -170, y: 44, w: 70, d: 40, r: 2 };
  let s = box(T, 0, 7, { tone: 'mid' }, 0.4) + box({ x: T.x + 3, y: T.y + 3, w: T.w - 6, d: T.d - 6, r: 1 }, 6.2, 7, { tone: 'lo', crease: 'none' });
  // spare rivets lying in the tray
  for (let i = 0; i < 7; i++) s += S(k.cylinder(T.x + 12 + (i % 4) * 14, T.y + 12 + Math.floor(i / 4) * 14, 3.4, 7, 1.2, P, 16, 0), { tone: 'hi', crease: 'lo' });
  return s;
})();

// ---------------------------------------------------------------- the steel crossmember (box beam with its bolt row and a seam)
const steel = (() => {
  const plan = { x: ST.x, y: ST.y, w: ST.w, d: ST.d, r: 0 };
  const seam = L(k.sideSeam(plan, 8, P, 4), { tone: 'faint' });
  const holes = [];
  for (let x = -140; x <= 140; x += 40) holes.push([x, ST.y + ST.d, 15]);
  const rings = L(holes.map((p) => k.sideRing(p, 2.4, 'y', P, 16)).join(''), { tone: 'lo' });
  // a web stamped on the end face: the beam is a box section
  const ex = view[0] > 0 ? ST.x + ST.w : ST.x;
  const inner = [[ex, ST.y + 5, 5], [ex, ST.y + ST.d - 5, 5], [ex, ST.y + ST.d - 5, ST.z1 - 5], [ex, ST.y + 5, ST.z1 - 5]].map(at);
  return box(plan, ST.z0, ST.z1, { tone: 'mid', inner: seam }, 0.6) + rings + L(k.pathOf(inner, true), { tone: 'lo' });
})();

// ---------------------------------------------------------------- the aluminium extrusion: hollow body and flange
const alBody = (() => {
  const plan = { x: AL.x, y: AL.yb, w: AL.x1 - AL.x, d: AL.yf - AL.yb, r: 0 };
  const w = AL.wall;
  const ring = [[endX, AL.yb + w, AL.zb + w], [endX, AL.yf - w, AL.zb + w], [endX, AL.yf - w, AL.top - w], [endX, AL.yb + w, AL.top - w]].map(at);
  const mid = [[endX, (AL.yb + AL.yf) / 2, AL.zb + w], [endX, (AL.yb + AL.yf) / 2, AL.top - w]].map(at);
  // extrusion lines along the top: two fine grooves
  const grooves = [AL.yb + 9, AL.yf - 9].map((y) => k.pathOf([[AL.x + 1, y, AL.top], [AL.x1 - 1, y, AL.top]].map(at))).join('');
  return box(plan, AL.zb, AL.top, { tone: 'hi', crease: 'lo' }, 0.8) + `<path class="fp-hole" d="${k.pathOf(ring, true)}"/>` + L(k.pathOf(mid), { tone: 'lo' }) + L(grooves, { tone: 'faint' });
})();
const alFlange = box({ x: AL.x, y: FL.y0, w: AL.x1 - AL.x, d: FL.y1 - FL.y0, r: 0 }, FL.z0, FL.z1, { tone: 'hi', crease: 'lo' }, 0.4);
// the glue squeezed out along the flange's front edge
const squeeze = `<g class="fp-gluew">${S(k.slabOf({ x: AL.x + 2, y: FL.y1, w: AL.x1 - AL.x - 4, d: 2.4, r: 0 }, ST.z1, FL.z0 + 0.6 - ST.z1, P, 2, 0), { tone: 'hi', crease: 'none' })}</g>`;
const rivets = RIV.xs.map((x) => S(k.cylinder(x, RIV.y, RIV.r, FL.z1, RIV.h, P, 24, 0.3), { tone: 'hi', crease: 'lo', inner: L(k.ring(x, RIV.y, 1.8, FL.z1 + RIV.h, P, 14), { tone: 'lo' }) })).join('');

// ---------------------------------------------------------------- the riveting head (built at its working spot, moved up at rest)
const setter = (() => {
  const F = vert(SETX, RIV.y, FL.z1 + RIV.h);
  const nose = S(solidOf([[0, 6], [10, 6], [12, 8], [24, 8]], F), { tone: 'mid', crease: 'lo', inner: L(G.arcOf(F, 4, 6, P), { tone: 'faint' }) });
  const ring = S(solidOf([[24, 11], [30, 11]], F), { tone: 'lo', crease: 'lo' });
  const body = S(solidOf([[30, 15], [78, 15], [82, 13]], F), { tone: 'hi', crease: 'lo', inner: k.fadedSvg(G.ribsOf(F, 40, 72, 15, 14, P, { fade: [0.05, 0.42], seams: true }), { tone: 'lo' }) });
  const cap = S(solidOf([[82, 11], [92, 11], [95, 6], [104, 5]], F), { tone: 'mid', crease: 'lo' });
  const feed = box({ x: SETX + 12, y: RIV.y - 4, w: 34, d: 8, r: 1 }, FL.z1 + 64, FL.z1 + 72, { tone: 'mid', crease: 'lo' }, 0.3);
  const lamp = k.dotsSvg([at([SETX, RIV.y + 15.5, FL.z1 + 70])], { size: 1.4, tone: 'hi' });
  return `${feed}${nose}${ring}${body}${cap}${lamp}`;
})();

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('table', table + tag + tray),
  g('steel', steel, ' data-cue="steel"'),
  g('alu', [g('alBody', alBody), g('alFlange', alFlange), g('squeeze', squeeze, ' data-cue="bead"'), g('rivs', rivets, ' data-cue="rivets"')].join(''), ' data-cue="alu"'),
  g('setter', setter, ' data-cue="spr"'),
].join('');
const cueSlot = (cue, key) => `<g data-cue="${cue}">${g(key, '')}</g>`;
const hud = [
  g('scrim', `<rect class="fp-scrim" x="0" y="0" width="${W}" height="${H}"/>`),
  g('meltC', cueSlot('melt', 'meltBody')),
  g('famC', cueSlot('fam', 'famBody')),
  g('lapC', [g('lapBase', ''), cueSlot('shear', 'lapShear'), cueSlot('peel', 'lapPeel'), g('lapText', '')].join('')),
  g('sprC', cueSlot('spr', 'sprBody')),
  g('clinchC', [cueSlot('clinch', 'clinchBody'), cueSlot('bottom', 'clinchDim')].join('')),
  g('chooseC', cueSlot('choose', 'chooseBody')),
  g('blindC', cueSlot('blind', 'blindBody')),
  g('sectC', [g('sectBody', ''), cueSlot('head', 'sectHead'), cueSlot('interlock', 'sectLock'), cueSlot('rest', 'sectRest')].join('')),
  g('curveC', cueSlot('curve', 'curveBody')),
  g('driftC', cueSlot('drift', 'driftBody')),
  g('listC', cueSlot('list', 'listBody')),
].join('');
const svg = `<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`;

// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat key
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const WIDE = cam([0, -20, 40], 620);
const TRAYV = cam([-10, -24, 30], 470);
const LEFTV = cam([-10, -24, 30], 470, [190, 200]);
const JOINT = cam([SETX - 30, RIV.y, 40], 300);
C.KEYS = null; // set per film by stageScriptOf
export { P, W, H, C, at, g, near, assert, cam, WIDE, TRAYV, LEFTV, JOINT, svg, SETX, RIV, cueSlot };

export const css = `
:root{--fp-glue:#C9A24A;--fp-steelc:#5E6E72}
.iso[data-theme="light"]{--fp-glue:#A8842E;--fp-steelc:#8C9598}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-big{font-family:var(--fp-sans);font-weight:700}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.97}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-scrim{fill:var(--anatomy-card);opacity:.9}
.fp-card{fill:var(--anatomy-paper);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-hole{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-al{fill:var(--anatomy-top);stroke:var(--anatomy-hi);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-st{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-tool{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-rv{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:1.4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-hatch{fill:none;stroke:var(--anatomy-lo);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-bx{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-fill{fill:var(--anatomy-mid);opacity:.55}
.fp-band{fill:var(--anatomy-mid);opacity:.22}
.fp-win{fill:var(--anatomy-mid);opacity:.16}
.fp-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:6 5;vector-effect:non-scaling-stroke}
.fp-sig{fill:none;stroke:var(--anatomy-hi);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-sig2{fill:none;stroke:var(--anatomy-mid);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-glue{fill:var(--fp-glue);stroke:none;opacity:.9}
.fp-gluel{fill:none;stroke:var(--fp-glue);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-water{fill:var(--anatomy-lit);opacity:.28;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-meter{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-cell-on{fill:var(--anatomy-mid);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-gluew .iso-top,.fp-gluew .iso-fill,.fp-gluew .iso-shade{fill:var(--fp-glue)}
[data-cue][data-on] .fp-card,[data-cue][data-on] .fp-bx,[data-cue][data-on] .fp-rv,[data-cue][data-on] .fp-meter,[data-cue][data-on] .fp-cell-on,[data-cue][data-on] .fp-tool{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .fp-fill,[data-cue][data-on] .fp-cell-on,[data-cue][data-on] .fp-band{fill:var(--fp-accent);opacity:.6}
[data-cue][data-on] .fp-sig,[data-cue][data-on] .fp-sig2,[data-cue][data-on] .fp-dash,[data-cue][data-on] .fp-hatch{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-glue{fill:var(--fp-accent)}
[data-cue][data-on] .fp-gluel{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-gluew .iso-top,[data-cue][data-on] .fp-gluew .iso-fill,[data-cue][data-on] .fp-gluew .iso-shade{fill:var(--fp-accent)}
`;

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

export const label = {
  nl: 'De hoek van een batterijbak op een werkbank: een aluminium profiel met een flens, gelijmd en met een rij zelfponsende klinknagels gezet op een stalen dwarsligger, met een klinkkop erboven; daarover kaarten met lijmfamilies, afschuiving en afpellen, een blindklinknagel, een zelfponsende klinknagel en een clinchpunt in doorsnede, de kophoogte, de insluiting en de restdikte, een kracht-wegcurve in zijn venster en het wegkruipende gemiddelde.',
  en: 'The corner of a battery tray on a workbench: an aluminium extrusion with a flange, bonded and set with a row of self-piercing rivets onto a steel crossmember, with a riveting head above; over it cards with adhesive families, shear and peel, a blind rivet, a self-piercing rivet and a clinch joint in section, the head height, the interlock and the residual thickness, a force-displacement curve in its window and the drifting mean.',
};
