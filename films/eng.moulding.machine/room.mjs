// Dev tool, not shipped. The room of the two machine films (film split, family eng.moulding.machine, 11 Dec 2026: the
// old film "De spuitgietmachine" served four lessons and is split): the injection moulding press of the figure
// eng.moulding.screw cut open along the screw axis (the plane y = 0), like the press of the setting film: on the left the
// injection unit (hydraulic injection cylinder, hopper, barrel with heater bands, the screw), in the middle the mould
// between the fixed and the moving platen on the tie bars, on the right the rear platen and the hydraulic clamp
// cylinder. The films eng.moulding.machine and eng.moulding.screw import it; each composes its own scenes, cameras
// and stage (stage-lib.js is the shared stage library in this folder). The lessons eng.moulding.clamp and
// eng.moulding.electric are text lessons now.
//
// The model is asserted against the worked examples of the two lessons that keep a film (the import fails if a value
// drifts). The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { shake } from '../_kit/shake.mjs';
import { defineFilm, auditReport, resolveFilm, allLessons } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';

const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the lessons (the build fails if a
// value drifts). The captions' and the narration's {n:...} numbers are then
// checked against the Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
// machine: a housing 15 × 20 cm in ABS at 0,4 t/cm²; 2 cavities; 10–20 % margin
const HOUSING = { w: 15, d: 20, p: 0.4, cav: 2 };
const AREA = HOUSING.w * HOUSING.d;
assert(AREA === 300, '15 × 20 = 300 cm²');
assert(near(AREA * HOUSING.p, 120), '300 × 0,4 = 120 t');
assert(near(AREA * HOUSING.cav * HOUSING.p, 240), '2 cavities: 600 cm² → 240 t');
assert(240 * 1.1 <= 280 && 240 * 1.2 <= 300 && 240 * 1.2 > 280, '240 t + 10–20 % → a 280 or 300 t press');
// screw: 600 g fits in the barrel; 150 g shot at 30 s; a 60 g part
const SCREW = { barrel: 600, shot: 150, cycle: 30, small: 60, limitMin: 4 };
const shots = (g) => SCREW.barrel / g;
assert(shots(SCREW.shot) === 4 && shots(SCREW.shot) * SCREW.cycle === 120, '600 / 150 = 4 shots → 120 s');
assert(shots(SCREW.small) === 10 && shots(SCREW.small) * SCREW.cycle === 300, '600 / 60 = 10 shots → 300 s = 5 min');
assert(300 > SCREW.limitMin * 60, '300 s is over the 4 min of the example data sheet');
const LD = 20; // "ongeveer 20 keer zo lang als hij dik is"
// ---------------------------------------------------------------- the world
// x along the screw toward the mould and on to the clamp, y toward the viewer,
// z up; the screw axis is z = 0. Everything is cut open at y = 0, so the parts
// are drawn from y < 0 and their cut faces lie in the plane y = 0.
const W = 640;
const H = 400;
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const TIP0 = -64; // the screw tip at full stroke forward
const STROKE = 60; // drawn dosing stroke (world units = mm of stroke)
const BORE = { x0: -280, x1: -60, r: 16 };
const BARREL_R = 34;
const CYL = { x0: -398, x1: -300, r: 40, bore: 34 };
const NOZ = { x0: -60, x1: -14, r: 3.5 };
const SPRUE = { x0: -14, x1: 45, r0: 3, r1: 4.6 };
const GATEN = { x0: 45, x1: 51, r: 1.8 };
const CAV = { x0: 51, x1: 63, h: 60, skirt: 22, t: 10 }; // a lid: top wall in the fixed half, skirt in the moving half
const PL = 63; // parting plane
const OPEN = 80; // opening stroke drawn
const MPL = [185, 215]; // moving platen
const RPL = [360, 392]; // rear platen
const CCYL = { x0: 392, x1: 500, r: 64, bore: 56 }; // clamp cylinder
const PISTON = [398, 410]; // the clamp piston, mould closed
const RAM_R = 20;
// screw zones as distances back from the tip. The drawn screw is shortened
// (its bore is about 7 diameters long, a real screw about 20: the card of scene
// 4 shows the true proportion, feed about half the flighted length,
// compression and metering about a quarter each).
const ZONES = { flight0: 36, meter: 82, comp: 132, end: 330 };

const FIT = [
  ...k.boxCorners({ x: -490, y: -180, w: 1000, d: 180 }, -270, 196),
  [-300, -60, 150], [-440, 0, 60],
];
const P = k.fitProjection(FIT, W, H, { pad: 10, azimuth: 60, elevation: 28 });
const at = (p) => k.iso(p, P);
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0.8, ...plan }, z0, z1 - z0, P, 4, bevel), style);
const cut = (x0, x1, d, z0, z1, style = {}, bevel = 0.6) => box({ x: x0, y: -d, w: x1 - x0, d }, z0, z1, style, bevel);
const semi = (r, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI / 2 + (Math.PI * i) / n; return [r * Math.cos(a), r * Math.sin(a)]; });
const hcyl = (x0, x1, r, style = {}, z = 0) => S(G.prismOf(G.frameOf([0, 0, z], X, Y, Z), semi(r), x0, x1, P), style);
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const sp = ([x, z]) => at([x, 0, z]);
const secPath = (pts) => k.pathOf(pts.map(sp), true);
const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const sec = (pts, cls = 'fp-sec') => `<path class="${cls}" d="${secPath(pts)}"/>`;
function hatch(x0, x1, z0, z1, step = 11) {
  const segs = [];
  for (let c = Math.ceil((x0 - z1) / step) * step; c <= x1 - z0; c += step) {
    const za = Math.max(z0, x0 - c);
    const zb = Math.min(z1, x1 - c);
    if (zb - za > 0.5) segs.push(k.pathOf([sp([za + c, za]), sp([zb + c, zb])]));
  }
  return `<path class="fp-hatch" d="${segs.join('')}"/>`;
}
const steelSec = (x0, x1, z0, z1, step) => sec(rect(x0, x1, z0, z1)) + hatch(x0, x1, z0, z1, step) + `<path class="fp-cutline" d="${secPath(rect(x0, x1, z0, z1))}"/>`;
const dots = (pts, size = 0.6, tone = 'mid') => k.dotsSvg(pts.map(at), { size, tone });
const ring = (cx, cz, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cz + r * Math.sin((i / n) * Math.PI * 2)]);

// ---------------------------------------------------------------- the bed and the floor parts
const BED = { x: -490, y: -180, w: 1000, d: 180, r: 0.8 };
const bed = [
  cut(-490, 510, 180, -270, -200, { tone: 'lo' }),
  L(k.sideSeam(BED, -212, P, 4), { tone: 'faint' }),
  L(k.sideSeam(BED, -258, P, 4), { tone: 'faint' }),
  // the rail of the injection carriage and the clamp's platen rail, with screws
  cut(-480, -280, 150, -200, -194, { tone: 'lo', crease: 'lo' }, 0.3),
  dots([-470, -440, -410, -380, -350, -320, -290].map((x) => [x, -75, -194]), 0.5, 'lo'),
  cut(150, 400, 150, -200, -194, { tone: 'lo', crease: 'lo' }, 0.3),
  dots([160, 190, 220, 250, 280, 310, 340, 370].map((x) => [x, -75, -194]), 0.5, 'lo'),
  // a ventilation grille and a label plate on the bed's front edge (cut face)
  `<path class="fp-cutline" d="${secPath(rect(-200, -120, -246, -224))}"/>`,
  ...[0, 1, 2].map((i) => `<path class="fp-faintline" d="${k.pathOf([sp([-194, -231 - i * 5]), sp([-140 + i * 8, -231 - i * 5])])}"/>`),
  dots([[-196, 0, -228], [-124, 0, -228], [-196, 0, -242], [-124, 0, -242]], 0.5, 'mid'),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path class="fp-cutline" d="${secPath(rect(60 + i * 16, 70 + i * 16, -250, -222))}"/>`),
].join('');

// the four tie bars: the rear pair is seen behind the section, from the fixed platen to the rear platen
const tieBars = [165, -165].map((z) => [
  S(G.solidOf([[0, 12], [452, 12]], G.frameOf([-40, -135, z], X, Y, Z), P), { tone: 'mid', crease: 'lo' }),
  S(G.solidOf([[0, 20], [14, 20]], G.frameOf([RPL[1], -135, z], X, Y, Z), P), { tone: 'mid', crease: 'lo' }),
].join('')).join('');

const carriage = [
  cut(-480, -290, 120, -194, -62, { tone: 'lo' }),
  L(k.sideSeam({ x: -480, y: -120, w: 190, d: 120, r: 0.8 }, -70, P, 4), { tone: 'faint' }),
  cut(-380, -330, 70, -62, -38),
  cut(-275, -255, 60, -194, -30),
  L(k.sideSeam({ x: -275, y: -60, w: 20, d: 60, r: 0.8 }, -40, P, 4), { tone: 'faint' }),
  // the carriage cylinder that pushes the nozzle against the mould
  hcyl(-250, -120, 9, { crease: 'lo' }, -150),
  hcyl(-120, -40, 4, { tone: 'hi', crease: 'lo' }, -150),
].join('');

// the inline injection unit: hydraulic motor at the back, the injection cylinder
// whose piston carries the screw, then the barrel with heater bands
const motor = [
  hcyl(-446, -404, 24),
  hcyl(-404, -398, 30, { crease: 'lo' }),
  cut(-440, -412, 40, 24, 40, { crease: 'lo' }),
  dots([[-436, -10, 40], [-416, -10, 40]], 0.6),
].join('');
const cylinder = [
  hcyl(CYL.x0, CYL.x1, CYL.r),
  hcyl(CYL.x0 - 4, CYL.x0 + 6, CYL.r + 4, { crease: 'lo' }),
  hcyl(CYL.x1 - 6, CYL.x1 + 4, CYL.r + 4, { crease: 'lo' }),
  S(G.solidOf([[0, 3], [CYL.x1 - CYL.x0 + 8, 3]], G.frameOf([CYL.x0 - 4, -14, CYL.r + 4], X, Y, Z), P), { tone: 'hi', crease: 'lo' }),
  cut(-332, -318, 18, CYL.r - 2, CYL.r + 10, { crease: 'lo' }, 0.3),
].join('');
const cylSec = [
  steelSec(CYL.x0 - 4, CYL.x1 + 4, CYL.bore, CYL.r + 4, 9),
  steelSec(CYL.x0 - 4, CYL.x1 + 4, -CYL.r - 4, -CYL.bore, 9),
  sec(rect(CYL.x0 + 6, CYL.x1 - 6, -CYL.bore, CYL.bore), 'fp-oil'),
  steelSec(CYL.x0 - 4, CYL.x0 + 6, -CYL.bore, CYL.bore, 9),
  steelSec(CYL.x1 - 6, CYL.x1 + 4, -CYL.bore, CYL.bore, 9),
  sec(rect(CYL.x1 - 6, CYL.x1 + 4, -9, 9), 'fp-bore'),
  sec(rect(-404, -398, -9, 9), 'fp-steel'),
].join('');
const shank = hcyl(CYL.x1 + 4, BORE.x0, 9, { tone: 'hi', crease: 'lo' });

const HEAT = [[-232, -204], [-190, -162], [-148, -120], [-106, -78]];
const barrel = [
  hcyl(BORE.x0, BORE.x1, BARREL_R),
  hcyl(BORE.x1, BORE.x1 + 8, 24, { crease: 'lo' }),
  hcyl(BORE.x1 + 8, -32, 14),
  hcyl(-32, NOZ.x1, 9, { tone: 'hi' }),
].join('');
const heaters = HEAT.map(([a, b]) => [
  hcyl(a, b, BARREL_R + 4, { crease: 'lo' }),
  L(G.arcOf(G.frameOf([0, 0, 0], X, Y, Z), (a + b) / 2, BARREL_R + 4, P, { from: Math.PI / 2, to: Math.PI * 1.5 }), { tone: 'faint' }),
  cut((a + b) / 2 - 6, (a + b) / 2 + 6, 12, BARREL_R + 3, BARREL_R + 11, { crease: 'lo' }, 0.3),
  dots([[(a + b) / 2 - 3, -6, BARREL_R + 11], [(a + b) / 2 + 3, -6, BARREL_R + 11]], 0.55, 'hi'),
].join('')).join('');
const heatSec = HEAT.map(([a, b]) => sec(rect(a, b, BARREL_R, BARREL_R + 4), 'fp-band') + sec(rect(a, b, -BARREL_R - 4, -BARREL_R), 'fp-band')).join('');
const hopperPoly = [[-292, 52], [-250, 52], [-226, 140], [-316, 140]];
const hopper = [
  cut(-296, -246, 40, 30, 52),
  S(G.prismOf(G.frameOf([0, 0, 0], Y, X, Z), hopperPoly, -56, 0, P), { tone: 'mid' }),
  // the lid on the hopper
  cut(-322, -220, 60, 140, 146, { crease: 'lo' }, 0.4),
].join('');
const pellets = (() => {
  const pts = [];
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 120; i++) {
    const z = 56 + r() * 70;
    const half = 21 + ((z - 52) / 88) * 24;
    pts.push([-271 + (r() * 2 - 1) * (half - 5), z]);
  }
  for (let i = 0; i < 26; i++) pts.push([-282 + r() * 24, 18 + r() * 34]);
  return k.dotsSvg(pts.map(sp), { size: 1.25, tone: 'mid' });
})();
const hopperSec = [
  sec(hopperPoly, 'fp-bore'),
  sec([[-292, 52], [-288, 52], [-312, 140], [-316, 140]], 'fp-steel'),
  sec([[-254, 52], [-250, 52], [-226, 140], [-230, 140]], 'fp-steel'),
  steelSec(-296, -284, 18, 52, 8),
  steelSec(-258, -246, 18, 52, 8),
  sec(rect(-284, -258, 18, 52), 'fp-bore'),
  pellets,
].join('');
const barrelSec = [
  steelSec(BORE.x0, BORE.x1, BORE.r, BARREL_R, 9),
  steelSec(BORE.x0, BORE.x1, -BARREL_R, -BORE.r, 9),
  sec(rect(BORE.x0, BORE.x1, -BORE.r, BORE.r), 'fp-bore'),
  steelSec(BORE.x1, BORE.x1 + 8, -24, 24, 8),
  steelSec(BORE.x1 + 8, -32, -14, 14, 8),
  steelSec(-32, NOZ.x1, -9, 9, 7),
  sec([[BORE.x1, -BORE.r], [BORE.x1 + 8, -NOZ.r], [BORE.x1 + 8, NOZ.r], [BORE.x1, BORE.r]], 'fp-melt'),
  sec(rect(BORE.x1 + 8, NOZ.x1, -NOZ.r, NOZ.r), 'fp-melt'),
  sec(rect(BORE.x1 + 2, BORE.x1 + 5, 16, 24), 'fp-bore'),
].join('');

// ---------------------------------------------------------------- the clamp side: platens, mould, rear platen, clamp cylinder
const fixedPlaten = [cut(-40, -14, 170, -200, 196), L(k.sideSeam({ x: -40, y: -170, w: 26, d: 170, r: 0.8 }, 186, P, 4), { tone: 'faint' })].join('');
const fixedPlatenSec = [steelSec(-40, -14, 18, 196, 17), steelSec(-40, -14, -200, -18, 17), sec(rect(-40, -14, -18, 18), 'fp-bore')].join('');
const nozzleInPlaten = [steelSec(-40, NOZ.x1, -9, 9, 7), sec(rect(-40, NOZ.x1, -NOZ.r, NOZ.r), 'fp-melt')].join('');
const fixedHalf = [
  cut(-14, 4, 112, -150, 150),
  cut(4, PL, 100, -130, 130),
  S(G.solidOf([[0, 6], [6, 6]], G.frameOf([34, -50, 130], Z, X, Y), P), { tone: 'mid', crease: 'lo' }),
  L(G.circleOf(G.frameOf([34, -50, 142], Y, X, Z), 0, 7, P), { tone: 'mid' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([20, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([48, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  k.dotsSvg([[-9, -10], [-9, -102], [0, -10], [0, -102]].map(([x, y]) => at([x, y, 150])), { size: 0.55 }),
  k.dotsSvg([[10, -8], [57, -8], [10, -92], [57, -92]].map(([x, y]) => at([x, y, 130])), { size: 0.55 }),
].join('');
const cavTop = rect(CAV.x0, CAV.x1, -CAV.h, CAV.h);
const skirtUp = rect(PL, PL + CAV.skirt, CAV.h - CAV.t, CAV.h);
const skirtDn = rect(PL, PL + CAV.skirt, -CAV.h, -CAV.h + CAV.t);
const spruePoly = [[SPRUE.x0, -SPRUE.r0], [SPRUE.x1, -SPRUE.r1], [SPRUE.x1, SPRUE.r1], [SPRUE.x0, SPRUE.r0]];
const gatePoly = [[SPRUE.x1, -SPRUE.r1], [GATEN.x0 + 2, -GATEN.r], [GATEN.x1, -GATEN.r], [GATEN.x1, GATEN.r], [GATEN.x0 + 2, GATEN.r], [SPRUE.x1, SPRUE.r1]];
const fixedSec = [
  steelSec(-14, 4, -150, 150, 15),
  steelSec(4, PL, -130, 130, 15),
  sec(rect(-14, 30, -11, 11), 'fp-steel'),
  `<path class="fp-cutline" d="${secPath(rect(-14, 30, -11, 11))}"/>`,
  sec(spruePoly, 'fp-bore'),
  sec(gatePoly, 'fp-bore'),
  sec(cavTop, 'fp-bore'),
].join('');
const COOL_F = [[30, 40], [30, -40], [30, 100], [30, -100]];
const COOL_M = [[96, 40], [96, -40], [96, 100], [96, -100]];
const coolSec = (list) => list.map(([x, z]) => `<path class="fp-water" d="${secPath(ring(x, z, 5.5))}"/><path class="fp-cutline" d="${secPath(ring(x, z, 5.5))}"/>`).join('');
const gateMark = `<path class="fp-mark" d="${secPath([[GATEN.x0 - 2, -6], [GATEN.x1 + 2, -6], [GATEN.x1 + 2, 6], [GATEN.x0 - 2, 6]])}"/>`;
const movingHalf = [
  cut(PL, 125, 100, -130, 130),
  cut(125, 165, 100, 95, 130),
  cut(125, 165, 100, -130, -95),
  cut(165, 185, 112, -150, 150),
  k.dotsSvg([[70, -8], [118, -8], [70, -92], [118, -92]].map(([x, y]) => at([x, y, 130])), { size: 0.55 }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([84, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([108, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
].join('');
const PINS = [-40, -14, 14, 40];
const movingSec = [
  steelSec(PL, 125, -130, 130, 15),
  steelSec(125, 165, 95, 130, 15),
  steelSec(125, 165, -130, -95, 15),
  sec(rect(125, 165, -95, 95), 'fp-bore'),
  steelSec(165, 185, -150, 150, 15),
  sec(skirtUp, 'fp-bore'),
  sec(skirtDn, 'fp-bore'),
  // the bores of the ejector pins through the core
  ...PINS.map((z) => sec(rect(PL, 125, z - 2.6, z + 2.6), 'fp-bore')),
].join('');
// the ejector plate and pins (they move on their own when the part is pushed off)
// (in section only: the plate sits in the moving half's open box, seen through the cut)
const ejector = [
  steelSec(135, 150, -90, 90, 8),
  ...PINS.map((z) => sec(rect(PL, 135, z - 2.2, z + 2.2), 'fp-steel') + `<path class="fp-cutline" d="${k.pathOf([sp([PL, z - 2.2]), sp([135, z - 2.2])])}${k.pathOf([sp([PL, z + 2.2]), sp([135, z + 2.2])])}"/>`),
  // the ejector rod back through the platen
  sec(rect(150, 215, -6, 6), 'fp-steel'),
].join('');
const movingPlaten = [cut(MPL[0], MPL[1], 170, -200, 196), L(k.sideSeam({ x: MPL[0], y: -170, w: MPL[1] - MPL[0], d: 170, r: 0.8 }, 186, P, 4), { tone: 'faint' }),
  // the platen's shoe on the rail
  cut(MPL[0] + 2, MPL[1] - 2, 150, -214, -200, { tone: 'lo' }, 0.3)].join('');
const movingPlatenSec = [steelSec(MPL[0], MPL[1], 6, 196, 17), steelSec(MPL[0], MPL[1], -200, -6, 17)].join('');
// the clamp ram, from the moving platen back into the clamp cylinder
const ram = [hcyl(MPL[1], PISTON[1], RAM_R, { tone: 'hi', crease: 'lo' }), sec(rect(MPL[1], PISTON[0], -RAM_R, RAM_R), 'fp-ram')].join('');
const rearPlaten = [cut(RPL[0], RPL[1], 170, -200, 196), L(k.sideSeam({ x: RPL[0], y: -170, w: RPL[1] - RPL[0], d: 170, r: 0.8 }, 186, P, 4), { tone: 'faint' })].join('');
const rearPlatenSec = [steelSec(RPL[0], RPL[1], RAM_R + 2, 196, 17), steelSec(RPL[0], RPL[1], -200, -RAM_R - 2, 17), sec(rect(RPL[0], RPL[1], -RAM_R - 2, RAM_R + 2), 'fp-bore')].join('');
const clampCyl = [
  hcyl(CCYL.x0, CCYL.x1, CCYL.r),
  hcyl(CCYL.x0, CCYL.x0 + 10, CCYL.r + 5, { crease: 'lo' }),
  hcyl(CCYL.x1 - 10, CCYL.x1, CCYL.r + 5, { crease: 'lo' }),
  // tie rods along its top, and the two oil ports
  S(G.solidOf([[0, 3], [CCYL.x1 - CCYL.x0, 3]], G.frameOf([CCYL.x0, -20, CCYL.r + 5], X, Y, Z), P), { tone: 'hi', crease: 'lo' }),
  cut(CCYL.x0 + 18, CCYL.x0 + 32, 18, CCYL.r - 2, CCYL.r + 12, { crease: 'lo' }, 0.3),
  cut(CCYL.x1 - 32, CCYL.x1 - 18, 18, CCYL.r - 2, CCYL.r + 12, { crease: 'lo' }, 0.3),
].join('');
const clampCylSec = [
  steelSec(CCYL.x0, CCYL.x1, CCYL.bore, CCYL.r + 5, 14),
  steelSec(CCYL.x0, CCYL.x1, -CCYL.r - 5, -CCYL.bore, 14),
  steelSec(CCYL.x1 - 10, CCYL.x1, -CCYL.bore, CCYL.bore, 14),
  steelSec(CCYL.x0, CCYL.x0 + 4, -CCYL.bore, -RAM_R - 1, 6),
  steelSec(CCYL.x0, CCYL.x0 + 4, RAM_R + 1, CCYL.bore, 6),
  sec(rect(CCYL.x0 + 4, CCYL.x1 - 10, -CCYL.bore, CCYL.bore), 'fp-oil'),
].join('');
const piston = [steelSec(PISTON[0], PISTON[1], -CCYL.bore, CCYL.bore, 6), sec(rect(PISTON[0] - 30, PISTON[0], -RAM_R, RAM_R), 'fp-ram'), `<path class="fp-cutline" d="${secPath(rect(PISTON[0] - 30, PISTON[0], -RAM_R, RAM_R))}"/>`].join('');
// the parting line: where the mould halves meet, a line across the section
const partingLine = `<path class="fp-mark fp-thick" d="${k.pathOf([sp([PL, -130]), sp([PL, 130])])}"/>`;

// ---------------------------------------------------------------- clip paths in the section
const defs = `<defs>
<clipPath id="fm-bore"><path d="${secPath(rect(BORE.x0, BORE.x1 + 0.2, -BORE.r, BORE.r))}"/></clipPath>
<clipPath id="fm-ccyl"><path d="${secPath(rect(CCYL.x0 + 4, CCYL.x1 - 10, -CCYL.bore, CCYL.bore))}"/></clipPath>
</defs>`;

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('bed', bed),
  g('ties', tieBars, ' data-cue="ties"'),
  g('carriage', carriage),
  g('motor', motor),
  g('cyl', cylinder),
  `<g data-cue="hyd">${g('cylSec', cylSec)}</g>`,
  g('shank', shank),
  g('barrel', barrel),
  // the heater bands' solids first: their flat faces lie in the section plane,
  // so the barrel's section is drawn over them, then the bands' cut faces
  g('heat', heaters, ' data-cue="heat"'),
  g('barrelSec', barrelSec),
  g('heatSec', heatSec, ' data-cue="heat"'),
  g('hopper', hopper + hopperSec, ' data-cue="hopper"'),
  `<g clip-path="url(#fm-bore)" data-cue="screw">${g('screw', '')}</g>`,
  `<g clip-path="url(#fm-bore)">${['feed', 'comp', 'meter'].map((z) => g(`z-${z}`, '', ` data-cue="${z}"`)).join('')}</g>`,
  g('shotv', '', ' data-cue="shotv"'),
  g('back', '', ' data-cue="back"'),
  g('ring', ''),
  g('fplaten', fixedPlaten + fixedPlatenSec + nozzleInPlaten),
  g('fixed', fixedHalf + fixedSec),
  g('coolF', coolSec(COOL_F), ' data-cue="cool"'),
  g('mov', [
    movingHalf, movingSec,
    `<g data-cue="cool">${coolSec(COOL_M)}</g>`,
  ].join('')),
  g('pins', ejector, ' data-cue="pins"'),
  g('part', ''),
  g('pack', '', ' data-cue="pack"'),
  g('press', '', ' data-cue="press"'),
  g('gate', gateMark, ' data-cue="gate"'),
  g('parting', partingLine, ' data-cue="parting"'),
  g('movP', movingPlaten + movingPlatenSec + ram),
  g('rear', rearPlaten + rearPlatenSec),
  g('ccyl', clampCyl),
  `<g data-cue="hyd">${g('ccylSec', clampCylSec)}<g clip-path="url(#fm-ccyl)">${g('piston', piston)}</g></g>`,
  g('force', '', ' data-cue="force"'),
  g('stroke', '', ' data-cue="stroke"'),
].join('');

// ---------------------------------------------------------------- cards (stage space, not under the camera)
const slot = (cue, key) => `<g data-cue="${cue}">${g(key, '')}</g>`;
const hud = [
  g('ldC', [g('ldBase', ''), ...['feed', 'comp', 'meter'].map((z) => slot(z, `ld-${z}`))].join('')),
  g('shadowC', slot('shadow', 'shadowBody')),
  g('rulerC', slot('stroke', 'rulerBody')),
  g('resC', slot('res', 'resBody')),
  g('planC', slot('plan', 'planBody')),
  g('recC', slot('rec', 'recBody')),
  g('degC', slot('deg', 'degBody')),
].join('');
// Page weight: the kit's rounded bevels leave runs of points a tenth of a unit
// apart; drop a line point that lies within 0.2 units of the last one kept
// (invisible even at the closest camera), only in plain M/L/Z paths.
const slim = (s) => s.replace(/ d="([^"]*)"/g, (m, d) => {
  if (!/^[MLZ0-9 .-]+$/.test(d)) return m;
  const out = [];
  let last = null;
  for (const tok of d.match(/[MLZ][^MLZ]*/g) ?? []) {
    if (tok[0] === 'Z') { out.push('Z'); last = null; continue; }
    const xy = tok.slice(1).trim();
    const [x, y] = xy.split(/\s+/).map(Number);
    if (tok[0] === 'L' && last && Math.hypot(x - last[0], y - last[1]) < 0.2) continue;
    out.push(tok[0] + xy);
    last = [x, y];
  }
  return ` d="${out.join('')}"`;
});
const svg = slim(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${defs}${g('world', world)}${g('hud', hud)}</svg>`);

// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat
// cam(p, w, s): world point p at stage point s, w wide
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const WHOLE = (() => {
  const pts = k.boxCorners({ x: -490, y: -180, w: 1000, d: 180 }, -270, 196).map(at);
  const xs = pts.map(([x]) => x);
  const ys = pts.map(([, y]) => y);
  return [Math.round(((Math.min(...xs) + Math.max(...xs)) / 2) * 10) / 10, Math.round(((Math.min(...ys) + Math.max(...ys)) / 2) * 10) / 10, 650];
})();
const INJ = cam([-250, 0, 20], 400);
const CLAMPV = cam([180, -60, 0], 470);
const MOULD = cam([60, 0, 0], 300);
const MOULD_L = cam([70, 0, 0], 330, [190, 200]);
const SCREWV = cam([-190, 0, 0], 270, [320, 262]);
const SCREW_L = cam([-180, 0, 0], 300, [210, 230]);
const TIP_L = cam([-100, 0, 0], 210, [210, 230]);
const PRESS_L = cam([60, -40, 0], 640, [210, 210]);
const MID_L = cam([-60, -40, 0], 620, [230, 220]);
const FULL_L = cam([60, -40, -30], 820, [220, 215]);

export const FILM_CAMS = { WHOLE, INJ, CLAMPV, MOULD, MOULD_L, SCREWV, SCREW_L, TIP_L, PRESS_L, MID_L, FULL_L };
export { P, W, H, at, g, near, assert, TIP0, STROKE, BORE, CYL, NOZ, SPRUE, GATEN, CAV, PL, OPEN, MPL, RPL, CCYL, PISTON, PINS, ZONES, LD, AREA, HOUSING, SCREW, cam };
export { svg };

// ---------------------------------------------------------------- page script
// The page script of a film: the anatomy kit (tree-shaken to what the scripts name), the preamble (what the stage
// reads: P, C with this film's cameras per beat and scene lengths), the audio warp, the stage library of this folder
// and the film's own stage (its scenes and the closing of the function).
const lean = (src) => src.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).join('\n');
export function stageScriptOf(ownStage, { keys, dur }) {
  const LIB = lean(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = lean(readFileSync(ownStage, 'utf8'));
  const WARP = readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8');
  const C = { W, H, TIP0, STROKE, BORE, CYL, NOZ, SPRUE, GATEN, CAV, PL, OPEN, MPL, RPL, CCYL, PISTON, PINS, ZONES, LD, AREA, HOUSING, SCREW, KEYS: keys, dur };
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst W = ${W}, H = ${H};\n`;
  const RUN = ['timeline.mjs', 'player-runtime.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${WARP}\n${RUN}`);
  return `${kit.prelude}${kit.body}\n${preamble}${WARP}\n${LIB}\n${OWN}`;
}

export const css = `
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-big{font-family:var(--fp-sans);font-weight:700}
.fp-svg .fp-tx{fill:var(--anatomy-text)}
.fp-sec{fill:var(--anatomy-top);stroke:none}
.fp-hatch{fill:none;stroke:var(--anatomy-faint);stroke-width:.7;vector-effect:non-scaling-stroke}
.fp-cutline{fill:none;stroke:var(--anatomy-mid);stroke-width:.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-bore{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-oil{fill:var(--anatomy-shade-1);stroke:none}
.fp-steel{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-ram{fill:var(--anatomy-face);stroke:none}
.fp-screw{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-band{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-water{fill:var(--anatomy-shade-1)}
.fp-melt{fill:color-mix(in srgb,var(--anatomy-hi) 46%,var(--anatomy-card));stroke:none}
.fp-solid{fill:color-mix(in srgb,var(--anatomy-hi) 80%,var(--anatomy-card));stroke:none}
.fp-pellet{fill:var(--anatomy-mid)}
.fp-zone{fill:none;stroke:none}
.fp-thick{stroke-width:2}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.97}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-hatchc{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-shape{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fp-shape2{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fp-meter{fill:var(--anatomy-mid)}
.fp-meter2{fill:var(--anatomy-lo)}
.fp-band2{fill:var(--anatomy-mid);opacity:.22}
.fp-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:5 4;vector-effect:non-scaling-stroke}
.fp-arrow{fill:none;stroke:var(--anatomy-hi);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-zone{fill:var(--fp-accent);fill-opacity:.32;stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-screw,[data-cue][data-on] .fp-steel,[data-cue][data-on] .fp-band{stroke:var(--fp-accent);stroke-width:1.4}
[data-cue][data-on] .fp-band{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-water,[data-cue][data-on] .fp-oil{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-cutline{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-melt{fill:color-mix(in srgb,var(--fp-accent) 55%,var(--anatomy-card))}
[data-cue][data-on] .fp-meter{fill:var(--fp-accent)}
[data-cue][data-on] .fp-shape,[data-cue][data-on] .fp-shape2,[data-cue][data-on] .fp-frame{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .fp-shape{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-hatchc,[data-cue][data-on] .fp-dash,[data-cue][data-on] .fp-arrow{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-band2{fill:var(--fp-accent);opacity:.3}
`;

// ---------------------------------------------------------------- building a film
// Scene lengths from the words (the captions are readable, the narration fits at about 2.7 words a second); each
// beat's reduced-motion still sits late in that beat, where the stage has drawn what the beat names. Then the page.
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
export async function buildFilm(spec, { keys, label, stage, audit = false }) {
  for (const s of spec.scenes) {
    const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
    const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
    s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
  }
  const again = resolveFilm(spec, await allLessons());
  again.scenes.forEach((s, si) => {
    const st = beatStarts(s, 'nl').map((t) => t / s.dur);
    spec.scenes[si].beats.forEach((b, bi) => {
      const a = st[bi];
      const e = bi + 1 < st.length ? st[bi + 1] : 1;
      b.still = Math.round((a + 0.8 * (e - a)) * 1000) / 1000;
    });
  });
  const script = stageScriptOf(stage, { keys, dur: spec.scenes.map((s) => s.dur) });
  const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });
  if (audit) {
    console.log(auditReport(data));
    const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
    if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
    console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  }
  return data;
}
