// Dev tool, not shipped. The room of the spot-welding films (film split pilot, 11 Dec 2026: the old film "Een puntlas
// in 300 ms" served four lessons and is split, like eng.machining.cnc in Task 17 pilot P1): a robot with a spot-weld
// gun over two sheets on a fixture table, its transformer, hoses and tip dresser, and the HUD pieces of the scenes
// (the loupe, the car body, the squeeze-weld-hold chart, the heat bars, the stepper, the weld counter, the tip
// imprint, the lens rule and the check order). The films eng.joining.spot and eng.joining.spotwear import it; each
// composes its own HUD and stage. Their stage library is stage-lib.js in this folder.
//
// The model is asserted against the worked examples of the two lessons that keep a film (the import fails if a value
// drifts). The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else.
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
// Asserted against the worked examples of the two lessons (the build fails if a
// value drifts). The {n:...} numbers of captions and narration are then checked
// against the Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const areaOf = (dia) => (Math.PI / 4) * dia * dia;
// spot: 9,5 kA on a Ø6 tip face; after 500 welds with a jammed dresser Ø7,5
const A6 = areaOf(6);
const A75 = areaOf(7.5);
assert(near(A6, 28.3, 0.05) && near(A75, 44.2, 0.05), 'tip face areas 28,3 and 44,2 mm²');
assert(near(9500 / A6, 336, 0.5), 'J = 336 A/mm²');
assert(near(9500 / A75, 215, 0.5), 'J = 215 A/mm² after 500 welds');
assert(near(1 - 215 / 336, 0.36, 0.005), '36 % less');
assert(near(4 * Math.sqrt(1.2), 4.4, 0.05) && 3.8 < 4 * Math.sqrt(1.2), 'a 3,8 mm nugget is under 4√1,2 = 4,4');
assert(near(1.1 ** 2, 1.21, 1e-9), '10 % more current, 21 % more heat');
// 1 kN is roughly the weight of 100 kg
assert(near(1000 / 9.81, 100, 3), '1 kN as about 100 kg');
// spotwear: 9,0 kA at Ø6,0 = 318 A/mm²; after 250 welds Ø6,5 needs 10,6 kA (+17 %)
assert(near(9000 / A6, 318, 0.5), 'J = 318 A/mm²');
assert(near(9 * (6.5 / 6) ** 2, 10.6, 0.05) && near((6.5 / 6) ** 2 - 1, 0.17, 0.005), 'stepper 10,6 kA, 17 % more');
// the lens rule of the first lesson: 4√t, t the thinnest sheet in mm
assert(near(4 * Math.sqrt(1), 4, 1e-9) && near(4 * Math.sqrt(2), 5.7, 0.05), 'lens rule 4 mm for 1 mm and 5,7 mm for 2 mm');
// the nugget in the loupe (same calibration as the figure): d = √(0,1307 (J − 104,5))
const nugOf = (j) => Math.sqrt(Math.max(0, 0.1307 * (j - 104.5)));
assert(near(nugOf(9500 / A6), 5.5, 0.02) && near(nugOf(9500 / A75), 3.8, 0.05), 'nugget 5,5 → 3,8 mm');
// spotwear: after a blunt dresser Ø7,5 needs 14,1 kA (56 % more)
assert(near(9 * (7.5 / 6) ** 2, 14.1, 0.05) && near((7.5 / 6) ** 2 - 1, 0.56, 0.005), 'blunt dresser: 14,1 kA, 56 % more');
assert(near(areaOf(6.5), 33.2, 0.05), 'Ø6,5 = 33,2 mm²');

// ---------------------------------------------------------------- the world
// Drawn units, about a millimetre but the sheets drawn thick enough to see.
// x along the joint, y toward the viewer, z up. Two sheets overlap in a lap
// joint along y = 0; the gun's tips meet at (gx, 0) on the joint. The gun hangs
// from a robot wrist behind it (−y) and moves along x from weld to weld; the
// tip dresser stands past the end of the sheets.
const W = 640;
const H = 400;
const T = 4; // sheet thickness (drawn)
const SB = 70; // bottom of the stack = the lower tip face
const ST = SB + 2 * T; // top of the stack = the upper tip face, closed
const STROKE = 22;
const DRESS_X = 200;
const WELDS = [-110, -80, -50, -20, 10, 40, 70, 100];
const C = {
  W, H, T, SB, ST, STROKE, DRESS_X, WELDS,
  A6, A75, NUG: [nugOf(9500 / A6), nugOf(9500 / A75)],
};

const FIT = [
  ...k.boxCorners({ x: -185, y: -150, w: 420, d: 225 }, -18, 0),
  [-30, -200, 230], [0, 0, 220], [DRESS_X, 0, 220],
];
const P = k.fitProjection(FIT, W, H, { pad: 10, azimuth: 56, elevation: 28 });
const at = (p) => k.iso(p, P);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0, ...plan }, z0, z1 - z0, P, plan.r ? 3 : 2, plan.w > 40 ? bevel : 0), style);
const cyl = (cx, cy, r, z0, z1, style = {}) => S(k.cylinder(cx, cy, r, z0, z1 - z0, P, r > 8 ? 28 : 16, 0), style);
const LO = { steps: 20 };
const solidOf = (pr, F, o = {}) => G.solidOf(pr, F, P, { ...LO, ...o });
const discOf = (a, b, r, F, o = {}) => G.disc(a, b, r, F, P, { ...LO, ...o });
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const up = (o) => G.frameOf(o, Z, X, Y);
const down = (o) => G.frameOf(o, [0, 0, -1], X, Y);
const onX = (x, pts) => k.pathOf(pts.map(([y, z]) => at([x, y, z])), true);
const onY = (y, pts) => k.pathOf(pts.map(([x, z]) => at([x, y, z])), true);

// ---------------------------------------------------------------- the table and the fixture
const TB = { x: -185, y: -150, w: 420, d: 225, r: 3 };
const table = (() => {
  const holes = [];
  for (let x = -170; x <= 220; x += 30) for (let y = -135; y <= 60; y += 30) holes.push(at([x, y, 0]));
  const feet = [[-170, -135], [220, -135], [-170, 60], [220, 60]].map(([x, y]) => cyl(x, y, 6, -30, -18, { tone: 'lo' })).join('');
  return [
    feet,
    box({ x: TB.x + 12, y: TB.y + 12, w: TB.w - 24, d: TB.d - 24, r: 2 }, -30, -16, { tone: 'lo' }),
    box(TB, -16, 0, {}, 0.8),
    L(k.sideSeam(TB, -5, P, 4), { tone: 'faint' }),
    k.dotsSvg(holes, { size: 1.1, tone: 'lo' }),
  ].join('');
})();
// two locating blocks carry the sheets at the ends; a toggle clamp holds each sheet
function support(x) {
  return [
    box({ x: x - 12, y: -58, w: 24, d: 116, r: 1.5 }, 0, 6, { tone: 'lo' }, 0.4),
    box({ x: x - 8, y: -50, w: 16, d: 100, r: 1 }, 6, SB, {}, 0.4),
    k.dotsSvg([at([x - 8, -46, 6]), at([x + 8, 46, 6]), at([x - 8, 46, 6])], { size: 0.55 }),
    L(k.sideSeam({ x: x - 8, y: -50, w: 16, d: 100, r: 1 }, SB - 8, P, 2), { tone: 'faint' }),
  ].join('');
}
function clampOn(x, y, z) {
  return [
    box({ x: x - 5, y: y - 5, w: 10, d: 10, r: 1 }, z, z + 4, { tone: 'lo' }, 0.3),
    cyl(x, y, 2.4, z + 4, z + 16, { tone: 'mid' }),
    box({ x: x - 3, y: y - 3, w: 26, d: 6, r: 1 }, z + 16, z + 20, { tone: 'hi', crease: 'lo' }, 0.3),
    S(discOf(0, 3, 3.4, up([x + 22, y, z + 20])), { tone: 'hi', crease: 'lo' }),
  ].join('');
}
// the two sheets: A underneath (toward the robot), B on top (toward the viewer)
const SHA = { x: -165, y: -64, w: 330, d: 74 };
const SHB = { x: -165, y: -10, w: 330, d: 74 };
const sheets = {
  a: S(k.slabOf({ ...SHA, r: 0 }, SB, T, P, 2, 0), { tone: 'mid', crease: 'lo' }),
  b: S(k.slabOf({ ...SHB, r: 0 }, SB + T, T, P, 2, 0), { tone: 'hi', crease: 'lo' })
    + L(k.pathOf([at([SHB.x, -10, SB + T]), at([SHB.x + SHB.w, -10, SB + T])]), { tone: 'mid' }),
};

// ---------------------------------------------------------------- the gun (local: the tips meet at x = 0, y = 0)
// Built at x = 0 and moved along x as one group. The lower electrode is fixed
// to the lower arm; the upper one rides the servo ram (its own group).
const CAPR = 7.5; // cap body radius
const TIPR = 3.5; // tip face radius (drawn)
const gunBack = (() => {
  // robot forearm and wrist behind the transformer
  const arm = G.frameAlong([0, -196, 96], [0, -0.55, 1]);
  const forearm = S(solidOf([[0, 15], [8, 17], [96, 17], [104, 14]], arm), { tone: 'lo', crease: 'lo', inner: L(G.arcOf(arm, 60, 17, P), { tone: 'faint' }) });
  const wrist = S(discOf(-6, 0, 22, G.frameOf([0, -190, 96], [0, -1, 0], X, Z)), { tone: 'mid', crease: 'lo' })
    + k.dotsSvg([0, 1, 2, 3, 4, 5].map((i) => at(G.pointOf(G.frameOf([0, -190, 96], [0, -1, 0], X, Z), 0, 17, (i / 6) * Math.PI * 2))), { size: 0.5 });
  // the transformer (medium-frequency, water-cooled), bolted to the column
  const TR = { x: -22, y: -186, w: 44, d: 54, r: 2 };
  const trBody = box(TR, 40, 142, {}, 0.8);
  const vents = [62, 70, 78, 86, 94, 102].map((z) => k.pathOf([at([TR.x + TR.w, TR.y + 8, z]), at([TR.x + TR.w, TR.y + 28, z])])).join('');
  const plate = `<path class="fp-panel" d="${onX(TR.x + TR.w + 0.1, [[TR.y + 7, 112], [TR.y + 29, 112], [TR.y + 29, 132], [TR.y + 7, 132]])}"/>`;
  const plateRules = [118, 122, 126].map((z) => k.pathOf([at([TR.x + TR.w + 0.2, TR.y + 10, z]), at([TR.x + TR.w + 0.2, TR.y + 26, z])])).join('');
  const screws = [[TR.y + 4, 46], [TR.y + 50, 46], [TR.y + 4, 136], [TR.y + 50, 136]].map(([y, z]) => at([TR.x + TR.w, y, z]));
  // water manifold on the transformer's side: four nipples for the hoses
  const mani = box({ x: 22, y: -150, w: 6, d: 10, r: 1 }, 52, 132, { tone: 'lo', crease: 'lo' }, 0.3);
  const nip = [[-145, 58], [-145, 66], [-145, 118], [-145, 126]].map(([y, z]) => S(discOf(0, 4, 2.2, G.frameOf([28, y, z], X, Y, Z)), { tone: 'hi', crease: 'lo' })).join('');
  // the C-frame: column, lower arm (to the fixed electrode)
  const COL = { x: -12, y: -132, w: 24, d: 20, r: 2 };
  const col = box(COL, 6, 172, {}, 0.6) + L(k.sideSeam(COL, 88, P, 3), { tone: 'faint' });
  const LA = { x: -10, y: -124, w: 20, d: 134, r: 3 };
  const lowArm = box(LA, 12, 30, {}, 0.6)
    + k.dotsSvg([[-112, 21], [-96, 21]].map(([y, z]) => at([10, y, z])), { size: 0.55 });
  return { forearm, wrist, trBody, vents, plate, plateRules, screws, mani, nip, col, lowArm, TR };
})();
// the lower electrode: holder block, shank, cap (tip up at z = SB)
const lowerEl = [
  box({ x: -10, y: -10, w: 20, d: 20, r: 2 }, 30, 42, {}, 0.4),
  S(discOf(0, 3, 9, up([0, 0, 42])), { tone: 'mid', crease: 'lo' }),
  cyl(0, 0, 6, 45, SB - 10, { tone: 'mid' }),
  `<g data-cue="caps">${S(solidOf([[0, CAPR], [4, CAPR], [9.4, TIPR + 0.6], [10, TIPR]], up([0, 0, SB - 10])), { tone: 'hi', crease: 'lo', inner: L(G.arcOf(up([0, 0, SB - 10]), 4, CAPR, P), { tone: 'faint' }) })}</g>`,
].join('');
// the upper electrode, closed (tip at z = ST): ram, holder, shank, cap
const RAM_TOP = 150;
const upperEl = [
  cyl(0, 0, 5, ST + 48, RAM_TOP, { tone: 'hi' }),
  box({ x: -10, y: -10, w: 20, d: 20, r: 2 }, ST + 38, ST + 50, {}, 0.4),
  cyl(0, 0, 6, ST + 10, ST + 38, { tone: 'mid' }),
  S(discOf(0, 3, 9, down([0, 0, ST + 38])), { tone: 'mid', crease: 'lo' }),
].join('');
const upperCap = S(solidOf([[0, TIPR], [0.6, TIPR + 0.6], [6, CAPR], [10, CAPR]], up([0, 0, ST])), { tone: 'hi', crease: 'lo', inner: L(G.arcOf(up([0, 0, ST]), 6, CAPR, P), { tone: 'faint' }) });
// the upper arm, the ram's gland and the servo cylinder with its motor
const gunTop = (() => {
  const UA = { x: -10, y: -124, w: 20, d: 134, r: 3 };
  const arm = box(UA, 140, 158, {}, 0.6) + k.dotsSvg([[-112, 149], [-96, 149]].map(([y, z]) => at([10, y, z])), { size: 0.55 });
  const gland = S(solidOf([[0, 9], [10, 9], [12, 10]], down([0, 0, 140])), { tone: 'mid', crease: 'lo' });
  const cylBody = S(solidOf([[0, 14], [3, 14], [4, 13], [36, 13], [37, 14], [40, 14]], up([0, 0, 158])), { tone: 'mid', crease: 'lo', inner: L(G.ribsOf(up([0, 0, 158]), 8, 33, 13, 10, P, { least: 0.15 }), { tone: 'lo' }) });
  const MOT = { x: -11, y: -11, w: 22, d: 22, r: 2 };
  const motor = box(MOT, 198, 222, {}, 0.5)
    + L([204, 208, 212, 216].map((z) => k.pathOf([at([11, -8, z]), at([11, 8, z])])).join(''), { tone: 'lo' })
    + box({ x: -5, y: -5, w: 10, d: 10, r: 1 }, 222, 226, { tone: 'hi', crease: 'lo' }, 0.3);
  return arm + gland + cylBody + motor;
})();
// cooling-water hoses: supply and return to each electrode holder, along the
// arms' +x side (local coordinates; the stage draws the flow along them)
const HOSES = [
  [[32, -145, 58], [20, -136, 30], [13, -120, 19], [13, -18, 19], [10, -6, 34]],
  [[32, -145, 66], [21, -134, 34], [14, -116, 24], [14, -14, 24], [10, 2, 36]],
  [[32, -145, 118], [20, -136, 142], [13, -120, 145], [13, -14, 145], [10, -6, 136]],
  [[32, -145, 126], [21, -134, 148], [14, -116, 152], [14, -10, 152], [10, 2, 138]],
];
C.HOSES = HOSES;
const hosePath = (pts) => k.pathOf(pts.map(at));
const hoseSvg = (h, i) => `<path class="fp-hose" style="stroke-width:${i % 2 ? 2.6 : 2.8}" d="${hosePath(h)}"/><path class="fp-hose-hi" style="stroke-width:1" d="${hosePath(h)}"/>`;
const hosesLow = HOSES.slice(0, 2).map(hoseSvg).join('');
const hosesUp = HOSES.slice(2).map((h, i) => hoseSvg(h, i)).join('');
// the power cable from the robot to the transformer
const cable = `<path class="fp-hose" style="stroke-width:5" d="${k.pathOf([[-8, -222, 150], [-14, -206, 146], [-18, -190, 138]].map(at))}"/>`;

// ---------------------------------------------------------------- the tip dresser (past the end of the sheets)
const dresser = (() => {
  const X0 = DRESS_X;
  const post = box({ x: X0 - 8, y: 30, w: 16, d: 16, r: 1.5 }, 0, 40, { tone: 'lo' }, 0.4);
  const foot = box({ x: X0 - 14, y: 24, w: 28, d: 28, r: 1.5 }, 0, 4, { tone: 'lo' }, 0.3) + k.dotsSvg([at([X0 - 11, 27, 4]), at([X0 + 11, 49, 4])], { size: 0.55 });
  const motor = box({ x: X0 - 16, y: 18, w: 32, d: 38, r: 3 }, 40, SB - 2, {}, 0.6)
    + L([46, 52, 58].map((z) => k.pathOf([at([X0 + 16, 24, z]), at([X0 + 16, 50, z])])).join(''), { tone: 'lo' });
  // the housing: a flat plate as thick as the stack, the cutter in its nose
  const HP = { x: X0 - 18, y: -18, w: 36, d: 74, r: 6 };
  const plate = box(HP, SB, ST, { tone: 'mid', crease: 'lo' }, 0.4)
    + k.dotsSvg([at([X0 - 13, 46, ST]), at([X0 + 13, 46, ST]), at([X0 - 13, 30, ST]), at([X0 + 13, 30, ST])], { size: 0.5 });
  return { post: foot + post + motor, plate };
})();

// ---------------------------------------------------------------- the drawing
const B = gunBack;
export const world = [
  g('table', table),
  g('supportL', support(-145) + clampOn(-145, -36, SB + T)),
  g('dressPost', dresser.post),
  g('gunBack', [B.forearm, B.wrist, cable, `<g data-cue="transformer">${B.trBody}${L(B.vents, { tone: 'lo' })}${B.plate}${L(B.plateRules, { tone: 'lo', free: true })}${k.dotsSvg(B.screws, { size: 0.55 })}</g>`, B.mani, B.nip, `<g data-cue="gun">${B.col}${B.lowArm}</g>`].join('')),
  g('hosesLow', `<g data-cue="water">${hosesLow}</g>`),
  g('flowLow', '', ' data-cue="water"'),
  g('lowerEl', lowerEl),
  g('sheetA', sheets.a, ' data-cue="sheets"'),
  g('dents', ''),
  g('sheetB', sheets.b, ' data-cue="sheets"'),
  g('dentsB', ''),
  g('supportR', support(145) + clampOn(145, 40, SB + 2 * T)),
  g('dressPlate', `<g data-cue="dresser">${dresser.plate}</g>`),
  g('cutter', '', ' data-cue="dresser"'),
  g('upperEl', upperEl),
  g('capU', `<g data-cue="cap">${upperCap}</g>`),
  g('gunTop', `<g data-cue="gun">${gunTop}</g>`),
  g('hoses', `<g data-cue="water">${hosesUp}</g>`),
  g('flow', '', ' data-cue="water"'),
  g('glow', ''),
  g('current', '', ' data-cue="caps"'),
  g('sparks', '', ' data-cue="spatter"'),
].join('');

// ---------------------------------------------------------------- HUD pieces (stage space, not under the camera; each film picks its own)
const defs = '<defs><radialGradient id="fp-glow"><stop offset="0" class="fp-glow0"/><stop offset="0.35" class="fp-glow1"/><stop offset="1" class="fp-glow2"/></radialGradient></defs>';
export const hudParts = {
  lead: g('lead', ''),
  loupe: g('loupe', `<clipPath id="fp-lclip"><circle data-k="lclipc" cx="470" cy="150" r="112"/></clipPath><circle class="fp-hud-bg" data-k="lbg" cx="470" cy="150" r="112"/><g clip-path="url(#fp-lclip)">${g('lBody', '')}<g data-cue="nugget">${g('lNug', '')}</g><g data-cue="face">${g('lFace', '')}</g><g data-cue="spatter">${g('lSpat', '')}</g><g data-cue="align">${g('lAlign', '')}</g></g>${g('lRing', '')}`),
  biw: g('biw', '', ' data-cue="biw"'),
  timeline: g('timeline', '', ' data-cue="timeline"'),
  heat: g('heat', '', ' data-cue="heat"'),
  stepper: g('stepper', '', ' data-cue="stepper"'),
  counter: g('counter', '', ' data-cue="counter"'),
  imprint: g('imprint', '', ' data-cue="imprint"'),
  rule: g('rule', '', ' data-cue="rule"'),
  check: g('check', '', ' data-cue="check"'),
};
// the page's drawing: the world and the HUD pieces a film names
export const svgOf = (keys) => `<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${defs}${g('world', world)}${g('hud', keys.map((key) => hudParts[key]).join(''))}</svg>`;

// ---------------------------------------------------------------- cameras
// cam(p, w, [sx, sy]): world point p lands at stage point (sx, sy) (default the centre) with a view w wide
export const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };

export { P, W, H, C, at, g, near, assert, areaOf, nugOf, SB, ST, T, WELDS, DRESS_X, STROKE };

// ---------------------------------------------------------------- page script and styles (shared by the films)
const noComments = (s) => s.replace(/^[ \t]*\/\/.*\n/gm, ''); // whole-line comments stay in the source only
// The page script of a film: the kit (shaken to what the stage names), the preamble (what the stage reads), the
// stage library of this folder and the film's own stage (its scenes and the closing of the function), then the beat
// warp. cams: the camera moves, one per scene.
export function stageScriptOf(ownStage, { cams }) {
  const LIB = noComments(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = noComments(readFileSync(ownStage, 'utf8'));
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(cams)};\nconst W = ${W}, H = ${H};\n`;
  const RUN = ['timeline.mjs', 'player-runtime.js', 'beatwarp.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${RUN}`);
  return `${kit.prelude}${kit.body}\n${preamble}${LIB}${OWN}\n;\n${readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8')}`;
}
// the beat starts of every scene (fractions of the scene, by the Dutch words), as the stage times its moves
export function beatTimes(scenes, plainWords, beatStarts) {
  C.B = scenes.map((s) => {
    const fake = { dur: 1, beats: s.beats.map((b) => ({ text: { nl: 'x '.repeat(plainWords(b.nl)).trim() } })) };
    return beatStarts(fake, 'nl').concat(1);
  });
  C.dur = scenes.map((s) => s.dur);
}

export const css = `
:root{--fp-hot:#FFF4DC}
.iso[data-theme="light"]{--fp-hot:#FFFFFF}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-mono{font-family:var(--anatomy-mono);font-weight:600}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.96}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-scrim{fill:var(--anatomy-card);opacity:.9}
.fp-card{fill:var(--anatomy-paper);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-panel{fill:var(--anatomy-shade-1);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-disp{fill:var(--anatomy-shade-0);stroke:var(--anatomy-mid);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-hose{fill:none;stroke:var(--anatomy-shade-0);stroke-linecap:round;stroke-linejoin:round}
.fp-hose-hi{fill:none;stroke:var(--anatomy-lo);stroke-linecap:round;stroke-linejoin:round}
.fp-flow{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:3 5;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-steel{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-steel2{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-cu{fill:var(--anatomy-shade-2);stroke:var(--anatomy-hi);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-hatch{fill:none;stroke:var(--anatomy-lo);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-nug{fill:var(--fp-hot);stroke:var(--anatomy-hi);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-nugc{fill:var(--anatomy-lo);stroke:var(--anatomy-hi);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-dent{fill:var(--anatomy-shade-1);stroke:var(--anatomy-mid);stroke-width:.7;vector-effect:non-scaling-stroke}
.fp-spark{fill:none;stroke:var(--fp-hot);stroke-width:1.3;stroke-linecap:round;vector-effect:non-scaling-stroke}
.iso[data-theme="light"] .fp-spark{stroke:var(--anatomy-hi)}
.fp-cur{fill:none;stroke:var(--anatomy-hi);stroke-width:1.4;stroke-dasharray:4 4;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-trace{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-trace2{fill:none;stroke:var(--anatomy-mid);stroke-width:1.6;stroke-dasharray:5 4;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-grid{fill:none;stroke:var(--fp-hair);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-zone{fill:var(--anatomy-lo);opacity:.45}
.fp-zone2{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
.fp-meter{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-fill{fill:var(--anatomy-mid);opacity:.6}
.fp-paper{fill:var(--anatomy-top);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-print{fill:var(--anatomy-hi);opacity:.82}
.fp-glow0{stop-color:var(--fp-hot);stop-opacity:1}
.fp-glow1{stop-color:var(--fp-hot);stop-opacity:.55}
.fp-glow2{stop-color:var(--fp-hot);stop-opacity:0}
.iso[data-theme="light"] .fp-glow1{stop-color:var(--anatomy-lo);stop-opacity:.35}
.iso[data-theme="light"] .fp-glow2{stop-color:var(--anatomy-lo);stop-opacity:0}
[data-cue][data-on] .fp-card,[data-cue][data-on] .fp-meter,[data-cue][data-on] .fp-paper,[data-cue][data-on] .fp-disp,[data-cue][data-on] .fp-panel{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .fp-nug,[data-cue][data-on] .fp-nugc,[data-cue][data-on] .fp-cu,[data-cue][data-on] .fp-steel,[data-cue][data-on] .fp-steel2{stroke:var(--fp-accent);stroke-width:2}
[data-cue][data-on] .fp-trace,[data-cue][data-on] .fp-cur,[data-cue][data-on] .fp-flow,[data-cue][data-on] .fp-spark,[data-cue][data-on] .fp-zone2,[data-cue][data-on] .fp-hatch{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-zone,[data-cue][data-on] .fp-fill,[data-cue][data-on] .fp-print{fill:var(--fp-accent)}
[data-cue][data-on] .fp-hose{stroke:var(--fp-accent)}
`;
