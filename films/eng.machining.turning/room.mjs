// Dev tool, not shipped. The room of the turning films: a CNC lathe with chuck, shaft, slide and insert, the tailstock and steady rest, and a turn-mill centre.
// Film split (11 Dec 2026, plan docs/superpowers/plans/2026-12-11-film-split-design.md): the old family film is split
// into one film per lesson, like eng.machining.cnc in Task 17 pilot P1. This room keeps the model (asserted against the
// worked examples of the lessons), the static drawing and the HUD pieces; stage-lib.js keeps the stage; each lesson
// film (films/<lesson id>/build.mjs and stage.js) imports both, takes its scenes (oldIndex names the room scene a film
// scene draws) and adds its own opening and beats. The kit comes from the anatomy skill; point ANATOMY_SKILL at its
// folder if it lives somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { shake, shakeModule } from '../_kit/shake.mjs';


export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the lessons (the build fails if a
// value drifts). The captions' {n:...} numbers are then checked against the
// Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
// cutting: Ø60 at 220 m/min, f 0,3, a 200 mm pass; f 0,4 for the heavier feed
const VC = 220;
const D = 60;
const nOf = (vc, d) => (vc * 1000) / (Math.PI * d);
const N = nOf(VC, D);
assert(Math.round(N) === 1167, `n = ${N}`);
assert(Math.round(nOf(200, 50)) === 1273, 'teach: Ø50 at 200 m/min → 1.273');
assert(Math.round(0.3 * Math.round(N)) === 350, 'feed rate 350 mm/min');
assert(Math.round((200 / (0.3 * Math.round(N))) * 60) === 34, '34 s per pass');
assert(Math.round(0.4 * Math.round(N)) === 467, 'feed rate at f 0,4');
assert(Math.round((200 / (0.4 * Math.round(N))) * 60) === 26, '26 s per pass at f 0,4');
// turnfinish: Ra ≈ f² / (32 r) × 1000
const ra = (f, r) => ((f * f) / (32 * r)) * 1000;
assert(near(ra(0.25, 0.8), 2.4, 0.05), 'Ra 2,4 µm at f 0,25, r 0,8');
assert(near(ra(0.14, 0.8), 0.77, 0.005), 'Ra 0,77 µm at f 0,14');
assert(near(ra(0.125, 0.8) / ra(0.25, 0.8), 0.25, 1e-9), 'half the feed, a quarter of Ra');
assert(160 / 20 === 8, 'slenderness 160 / 20 = 8 × D');
// turncell: two machines €8,67 against 6,0 min complete
assert(near((4.0 / 60) * 70 + (3.0 / 60) * 80, 8.67, 0.005), 'two machines €8,67 per part');

// ---------------------------------------------------------------- the world (mm)
// x along the spindle (headstock at -x), y toward the operator, z up; the
// spindle axis is z = 0. The insert cuts at the front of the shaft (+y).
const W = 640;
const H = 400;
const TIP = [100, 30];
const INS = [[0, 0], [12.8, 2.2], [14.8, 13.4], [2, 11.2]]; // 80° rhombus, plan, from the tip
const DUR = [14, 15, 19, 15, 19, 15, 23, 25];
const C = {
  CF: -94, TIP, INS, dur: DUR, vc: VC, nMax: 3000,
  RX: -14, HOLE_X: 0, PART_FROM: -20, BAR_END: 26, T: [0, 0, 92], TR: 38, DRILL_L: 24,
  DIAL: [W - 66, 66], CLOCK: [W - 60, 60], MAG: [W - 146, 214], MAG_R: 116,
};
const end6 = C.CF + 160;

const FIT = [
  ...k.boxCorners({ x: -445, y: -70, w: 690, d: 132 }, -130, 58),
  [0, 140, -40], [0, 92, 44],
];
const P = k.fitProjection(FIT, W, H, { pad: 14, azimuth: 58, elevation: 30 });
const at = (p) => k.iso(p, P);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 1, ...plan }, z0, z1 - z0, P, 4, bevel), style);
const discX = (x0, x1, r, o = [0, 0], style = {}) => S(G.disc(0, x1 - x0, r, G.frameOf([x0, o[0], o[1]], X, Y, Z), P), style);
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;

// ---------------------------------------------------------------- static parts
const bed = [
  box({ x: -235, y: -70, w: 480, d: 132, r: 4 }, -130, -100),
  L(k.sideSeam({ x: -235, y: -70, w: 480, d: 132, r: 4 }, -108, P, 4), { tone: 'faint' }),
  box({ x: -125, y: -52, w: 365, d: 14 }, -100, -94, { crease: 'lo' }),
  box({ x: -125, y: 22, w: 365, d: 14 }, -100, -94, { crease: 'lo' }),
].join('');

const feeder = [
  box({ x: -430, y: -18, w: 12, d: 36 }, -130, -64),
  box({ x: -282, y: -18, w: 12, d: 36 }, -130, -64),
  box({ x: -445, y: -24, w: 200, d: 48, r: 2 }, -64, -18, {}, 0.8),
  L(k.sideSeam({ x: -445, y: -24, w: 200, d: 48, r: 2 }, -26, P, 4), { tone: 'faint' }),
  discX(-445, -226, 15, [0, 0], { tone: 'hi', crease: 'lo' }),
].join('') + g('pusher', box({ x: -440, y: -7, w: 22, d: 14 }, 15, 27, { tone: 'hi', crease: 'lo' }));

const head = (() => {
  const HB = { x: -225, y: -60, w: 92, d: 110, r: 3 };
  const lid = k.insetPlan(HB, 2.5);
  const yf = HB.y + HB.d;
  const vents = [44, 48, 52].map((z) => k.pathOf([[-215, yf, z], [-185, yf, z]].map(at))).join('');
  return [
    box(HB, -100, 58, {}, 0.8),
    L(k.sideSeam(HB, 50, P, 4), { tone: 'faint' }),
    L(vents, { tone: 'lo' }),
    box(lid, 58, 61, { crease: 'lo' }, 0.4),
    k.dotsSvg(k.corners(lid, 4).map(([x, y]) => at([x, y, 61])), { size: 0.5 }),
    discX(-133, -127, 46),
    S(G.solidOf([[0, 56], [29, 56], [33, 52]], G.frameOf([-127, 0, 0], X, Y, Z), P), { crease: 'lo', inner: L(G.arcOf(G.frameOf([-127, 0, 0], X, Y, Z), 10, 56, P), { tone: 'faint' }) }),
  ].join('');
})();

const carriage = [
  box({ x: TIP[0] - 24, y: -66, w: 62, d: 148, r: 2 }, -94, -64),
  L(k.sideSeam({ x: TIP[0] - 24, y: -66, w: 62, d: 148, r: 2 }, -70, P, 4), { tone: 'faint' }),
  box({ x: TIP[0] - 12, y: TIP[1] + 6, w: 42, d: 84 }, -64, -52, { crease: 'lo' }),
].join('');

const breakerPoly = (() => {
  const e = INS[1];
  const len = Math.hypot(e[0], e[1]);
  const ux = e[0] / len;
  const uy = e[1] / len;
  const nx = -uy;
  const ny = ux; // inward
  const p = (a, b) => [TIP[0] + ux * a + nx * b, TIP[1] + uy * a + ny * b];
  return [p(1.5, 1.4), p(10.5, 1.4), p(10.5, 3.2), p(1.5, 3.2)];
})();
const slide = [
  box({ x: TIP[0] - 4, y: TIP[1] + 50, w: 30, d: 32, r: 1.5 }, -52, -17, {}, 0.6),
  k.dotsSvg([[TIP[0] + 2, TIP[1] + 56], [TIP[0] + 20, TIP[1] + 56], [TIP[0] + 2, TIP[1] + 76], [TIP[0] + 20, TIP[1] + 76]].map(([x, y]) => at([x, y, -17])), { size: 0.6 }),
  box({ x: TIP[0] + 1.5, y: TIP[1] + 9, w: 15, d: 76 }, -17, -5, { crease: 'lo' }, 0.3),
  `<g data-cue="insert">${g('insert', '')}</g>`,
  `<g data-cue="wear">${g('wear', '')}</g>`,
  box({ x: TIP[0] + 7, y: TIP[1] + 8, w: 9, d: 8 }, 0, 3, { crease: 'lo' }, 0.3),
  g('breaker', `<path class="fp-mark fp-groove" d="${k.onTop(breakerPoly, 0.05, P, true)}"/>`, ' data-cue="breaker"'),
].join('');

const R7 = 10;
const restBack = [
  box({ x: C.RX - 7, y: -34, w: 14, d: 68 }, -94, -26),
  box({ x: C.RX - 6, y: -30, w: 12, d: 8 }, -26, 22),
  discX(C.RX - 4, C.RX + 4, 5, [-(R7 + 5) * Math.cos(Math.PI / 6), -(R7 + 5) * 0.5], { tone: 'hi', crease: 'lo' }),
].join('');
const restFront = [
  box({ x: C.RX - 6, y: 22, w: 12, d: 8 }, -26, 22),
  box({ x: C.RX - 6, y: -30, w: 12, d: 60 }, 22, 30),
  discX(C.RX - 4, C.RX + 4, 5, [0, R7 + 5], { tone: 'hi', crease: 'lo' }),
  discX(C.RX - 4, C.RX + 4, 5, [(R7 + 5) * Math.cos(Math.PI / 6), -(R7 + 5) * 0.5], { tone: 'hi', crease: 'lo' }),
].join('');

const tail = (() => {
  const tipX = end6 - 3;
  return [
    box({ x: tipX + 21, y: -40, w: 60, d: 80, r: 1.5 }, -94, -82),
    box({ x: tipX + 27, y: -22, w: 46, d: 44, r: 3 }, -82, 24, {}, 0.7),
    L(k.sideSeam({ x: tipX + 27, y: -22, w: 46, d: 44, r: 3 }, 18, P, 4), { tone: 'faint' }),
    discX(tipX + 73, tipX + 77, 5),
    discX(tipX + 77, tipX + 81, 16, [0, 0], { crease: 'lo' }),
    discX(tipX + 9, tipX + 33, 10, [0, 0], { tone: 'hi', crease: 'lo' }),
    S(G.solidOf([[0, 0.8], [6, 6], [9, 6]], G.frameOf([tipX, 0, 0], X, Y, Z), P), { tone: 'mid', crease: 'lo' }),
  ].join('');
})();

const catcher = (() => {
  const plan = { x: C.PART_FROM - 12, y: 8, w: 76, d: 54, r: 2 };
  return box(plan, -100, -86) + L(k.planOutline(k.insetPlan(plan, 4), -86, P, 4), { tone: 'lo' });
})();

// the turret's column stands behind the bar, so it is drawn before it
const turretColumn = [
  box({ x: C.T[0] - 20, y: -78, w: 40, d: 26, r: 2 }, -100, C.T[2] + 14),
  box({ x: C.T[0] - 16, y: -52, w: 32, d: 40, r: 1.5 }, C.T[2] - 10, C.T[2] + 10),
].join('');

const turretStatic = (() => {
  const Ft = G.frameOf(C.T, X, Y, Z);
  return [
    g('turretBack', ''),
    S(G.disc(-8, 8, C.TR - 5, Ft, P), { crease: 'lo' }),
    S(G.disc(8, 13, 14, Ft, P), { tone: 'mid' }),
    k.dotsSvg(G.dotsOf(Ft, 13, 9, 6, P, { least: -1 }), { size: 0.5 }),
    g('turretSpin', ''),
    g('live', '', ' data-cue="live"'),
  ].join('');
})();

// ---------------------------------------------------------------- HUD (stage space, not under the camera)
const ring = (cx, cy, r) => `<circle class="fp-mark" cx="${cx}" cy="${cy}" r="${r}"/>`;
const ticks = (cx, cy, r0, r1, n, from = -2.35, to = 2.35) => Array.from({ length: n }, (_, i) => {
  const a = from + ((to - from) * i) / (n - 1);
  return `M${(cx + Math.sin(a) * r0).toFixed(1)} ${(cy - Math.cos(a) * r0).toFixed(1)}L${(cx + Math.sin(a) * r1).toFixed(1)} ${(cy - Math.cos(a) * r1).toFixed(1)}`;
}).join('');
const hudText = (x, y, t, size = 22, anchor = 'middle') => `<text class="fp-ink fp-label" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}">${t}</text>`;
const [dx, dy] = C.DIAL;
const [cx2, cy2] = C.CLOCK;
const [mx, my] = C.MAG;
const hud = [
  g('dial', `<circle class="fp-hud-bg" cx="${dx}" cy="${dy}" r="56"/>${ring(dx, dy, 52)}<path class="fp-mark" d="${ticks(dx, dy, 44, 50, 9)}"/>${g('needle', '')}<circle class="fp-ink" cx="${dx}" cy="${dy}" r="3.5"/>${hudText(dx, dy + 34, 'n')}`, ' data-cue="rpm"'),
  g('clock', `<circle class="fp-hud-bg" cx="${cx2}" cy="${cy2}" r="46"/>${ring(cx2, cy2, 42)}<path class="fp-mark" d="${ticks(cx2, cy2, 35, 40, 12, 0, Math.PI * 2 * 11 / 12)}"/>${g('hand', '')}<circle class="fp-ink" cx="${cx2}" cy="${cy2}" r="3"/>`, ' data-cue="wear"'),
  g('mag', `${g('magLead', '')}<clipPath id="fp-magclip"><circle cx="${mx}" cy="${my}" r="${C.MAG_R}"/></clipPath><circle class="fp-hud-bg" cx="${mx}" cy="${my}" r="${C.MAG_R}"/><g clip-path="url(#fp-magclip)">${g('magProfile', '')}${g('magMid', '')}<g data-cue="nose">${g('magNose', '')}</g></g>${ring(mx, my, C.MAG_R)}`),
  g('card', ''),
  g('ld', `${hudText(W - 18, H - 18, 'L / D', 26, 'end')}`, ' data-cue="ld"'),
].join('');

// ---------------------------------------------------------------- the drawing
const world = [
  g('bed', bed),
  g('catcher', catcher),
  g('feeder', feeder, ' data-cue="barfeed"'),
  g('head', head, ' data-cue="millturn"'),
  g('car', carriage),
  g('tcol', turretColumn, ' data-cue="millturn"'),
  g('restB', restBack, ' data-cue="steady"'),
  g('jawsB', ''),
  g('shaft', ''),
  g('step', '', ' data-cue="ap"'),
  g('face', ''),
  g('marks', ''),
  g('part', '', ' data-cue="complete"'),
  g('holes', ''),
  g('jawsF', ''),
  g('feedmark', '', ' data-cue="feed"'),
  g('restF', restFront, ' data-cue="steady"'),
  g('tail', tail, ' data-cue="tail"'),
  g('turret', turretStatic, ' data-cue="millturn"'),
  g('slide', slide),
  g('vc', '', ' data-cue="vc"'),
  g('chips', ''),
  g('dimL', '', ' data-cue="overhang"'),
  g('dimD', ''),
  g('carc', '', ' data-cue="caxis"'),
  g('yarr', '', ' data-cue="yaxis"'),
].join('');
const svg = `<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`;

// ---------------------------------------------------------------- cameras (one move per scene)
const cam = (p, w) => { const [x, y] = at(p); return [Math.round(x * 10) / 10, Math.round(y * 10) / 10, w]; };
const CAM = [
  { from: cam([40, 10, -10], 420), to: cam([88, 30, 0], 220), a: 0, b: 0.6 },
  { from: cam([70, 0, -6], 340), to: cam([80, 6, -2], 320) },
  { from: cam([70, 20, -10], 380), to: cam([-30, 20, -10], 380), a: 0.05, b: 0.95 },
  { from: cam([100, 30, -2], 170), to: cam([62, 30, -2], 170) },
  { from: cam([110, 30, 0], 300), to: cam([96, 30, 0], 300) },
  { from: cam([70, 30, 0], 200), to: cam([44, 30, 0], 140), a: 0, b: 0.45 },
  { from: cam([-24, 0, -6], 400), to: cam([-4, 0, -6], 380) },
  { from: cam([-10, 10, 20], 330), to: cam([-160, 10, -30], 640), a: 0.68, b: 0.82 },
];


export { k, G, kitScript, HERE, C, CAM, D, DUR, FIT, H, INS, L, N, P, R7, S, TIP, VC, W, X, Y, Z, assert, at, bed, box, breakerPoly, cam, carriage, catcher, discX, end6, feeder, g, head, hud, hudText, nOf, near, ra, restBack, restFront, ring, slide, svg, tail, ticks, turretColumn, turretStatic, world };

export const css = `
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-chip{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-ribbon{fill:none;stroke:var(--anatomy-hi);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-wear{fill:var(--fp-accent);stroke:var(--fp-accent);stroke-width:.5;vector-effect:non-scaling-stroke}
.fp-hole{fill:var(--anatomy-shade-0);stroke:var(--anatomy-hi);stroke-width:.7;vector-effect:non-scaling-stroke}
.fp-metal{fill:var(--anatomy-face);stroke:none}
.fp-edge{stroke:var(--anatomy-hi);stroke-width:1.6}
.fp-groove{fill:var(--anatomy-shade-0)}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.96}
.fp-card{fill:var(--anatomy-card);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.96}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
[data-k="face"] .iso-line{stroke-width:1px}
`;
export const label = {
  nl: 'Een CNC-draaibank van dichtbij: een spilkast met klauwplaat, een stalen as, een slede met een wisselplaat, later een losse kop en een bril, en tot slot een draaifreescentrum met revolver, aangedreven boor en staafaanvoer.',
  en: 'A CNC lathe up close: a headstock with a chuck, a steel shaft, a slide with a carbide insert, later a tailstock and a steady rest, and finally a turn-mill centre with a turret, a driven drill and a bar feeder.',
};

// ---------------------------------------------------------------- page script (shared by the films)
const latheSource = readFileSync(join(SKILL, 'kit/lathe.mjs'), 'utf8');
const noComments = (s) => s.replace(/^[ \t]*\/\/.*\n/gm, ''); // whole-line comments stay in the source only
// The page script of a film: the kit and the lathe module (both shaken to what the stage names), the preamble (what the
// stage reads), the stage library of this folder and the film's own stage (its render and the closing of the function),
// then the beat warp. oldIndex[i]: the room scene that film scene i draws; dur[i]: its length; cams: one camera move per
// film scene (default: the room's). The room's per-scene tables (dur, cameras) are filled at the room index.
export function stageScriptOf(ownStage, { oldIndex, dur, cams, extra = {} }) {
  const LIB = noComments(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = noComments(readFileSync(ownStage, 'utf8'));
  const n = CAM.length;
  const atRoom = (vals, fill) => Array.from({ length: n }, (_, o) => { const i = oldIndex.indexOf(o); return i < 0 ? fill : vals[i]; });
  const camsOf = cams || oldIndex.map((o) => CAM[o]);
  const C2 = { ...C, ...extra, dur: atRoom(dur, 1) };
  const LATHE = shakeModule(latheSource, 'G', `${LIB}\n${OWN}`);
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C2)};\nconst CAM = ${JSON.stringify(atRoom(camsOf, CAM[0]))};\nconst OLDI = ${JSON.stringify(oldIndex)};\nconst W = ${W}, H = ${H};\n`;
  const RUN = ['timeline.mjs', 'player-runtime.js', 'beatwarp.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${LATHE}\n${RUN}`);
  return `${kit.prelude}${kit.body}\n${LATHE}${preamble}${LIB}${OWN}\n;\n${readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8')}`;
}
