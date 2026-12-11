// Dev tool, not shipped. Builds the lesson film "Binnen in de matrijs / Inside the mould" for the lesson
// eng.moulding.setup (level 1 of the topic Procesinstelling of Spuitgieten). Film split (11 Dec 2026): the old film
// (id eng.moulding.setting) served four lessons (setup, process, scientific, validation) and is retired; this film
// carries every point of the setup lesson (the tour of the press, the five groups of settings, the worked example,
// and beats on too cold or too hot, the cooling time, the typical faults and why the sheet is fixed). process,
// scientific and validation became text lessons.
//
//   node films/eng.moulding.setup/build.mjs            build the page
//   node films/eng.moulding.setup/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.setup.html: one offline page with the anatomy kit, the stage script and
// the player inlined.
//
// The drawing: an inline injection unit and a closed two-plate mould between
// the platens, all cut open along the screw axis (the plane y = 0), so the
// screw, the check ring, the melt in front of the screw and the melt inside the
// cavity are seen in section. The settings console of the figure
// eng.moulding.window becomes the screen panels (HUD) beside the press.
//
// The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it
// lives somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineFilm, auditReport, allLessons, resolveFilm } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';

const SKILL = process.env.ANATOMY_SKILL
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
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
// setup: the setting sheet of a PP lid
const CARD = { Tm: 230, Tw: 40, v: 80, stroke: 60, sw: 12, ph: 400, th: 4, tc: 10, open: 4 };
const fillTime = (CARD.stroke - CARD.sw) / CARD.v;
assert(CARD.stroke - CARD.sw === 48, '60 − 12 = 48 mm on speed');
assert(near(fillTime, 0.6), 'fill 48 / 80 = 0,6 s');
assert(near(fillTime + CARD.th + CARD.tc + CARD.open, 18.6), 'cycle 0,6 + 4 + 10 + 4 = 18,6 s');
assert(near((50 - 10) / 40, 1), 'setup recall: 1,0 s');
// process: switch over at 95–98 % full; a leaking check ring lets the cushion wander 2–8 mm
const FULL_AT_SWITCH = 0.97;
assert(FULL_AT_SWITCH >= 0.95 && FULL_AT_SWITCH <= 0.98, 'switchover at 95–98 % full');
const CUSHION = { nominal: 5, leak: [2, 8, 4] };
assert(CUSHION.leak.every((c) => c >= 2 && c <= 8), 'cushion stays in 2–8 mm');
// scientific: relative viscosity = peak hydraulic pressure × ratio × fill time
const RATIO = 10;
const VISC = [[40, 80, 1.6], [80, 110, 0.8], [120, 150, 0.55]].map(([v, p, t]) => [v, Math.round(p * RATIO * t)]);
assert(VISC.map(([, e]) => e).join() === '1280,880,825', `viscosity ${VISC}`);
assert(Math.round(((1280 - 880) / 1280) * 100) === 31 && Math.round(((880 - 825) / 880) * 100) === 6, 'drops 31 % then 6 %');
const PRESS = { plastic: 150 * RATIO, max: 2000, rule: 0.8 };
assert(PRESS.plastic === 1500 && near(PRESS.plastic / PRESS.max, 0.75) && PRESS.plastic / PRESS.max < PRESS.rule, '1.500 of 2.000 bar = 75 % < 80 %');
// the pressure drop by section: nozzle, sprue, gate, part. The lesson gives only
// the total (1.500 bar); this split is an example, so the chart says so. The gate
// and the thin-walled part take most of it, the nozzle and the short sprue little.
const DROP = [150, 250, 400, 700];
assert(DROP.reduce((a, b) => a + b, 0) === PRESS.plastic, 'the sections add up to 1.500 bar');
// gate freeze study: the lesson's recall weights at 1–5 s hold time
const GATE = [[1, 20.1], [2, 20.35], [3, 20.48], [4, 20.49], [5, 20.49]];
// validation: PQ on part weight
const SPC = { n: 125, mean: 4.82, sd: 0.006, oqLo: 4.78, oqHi: 4.86 };
assert(near(SPC.mean - 3 * SPC.sd, 4.802) && near(SPC.mean + 3 * SPC.sd, 4.838), 'control limits 4,802–4,838 g');
assert(near(Math.round(((SPC.oqHi - SPC.mean) / (3 * SPC.sd)) * 10) / 10, 2.2), 'Cpk 2,2');
// shots on the control chart: a fixed seeded sequence inside ± 2.5 σ
const NOISE = (() => {
  let s = 20261107;
  const r = () => ((s = (s * 1103515245 + 12345) % 2147483648) + 0.5) / 2147483648;
  const out = [];
  while (out.length < 40) {
    const z = Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r());
    if (Math.abs(z) < 2.5) out.push(Math.round(z * 100) / 100);
  }
  return out;
})();

// ---------------------------------------------------------------- the world
// x along the screw toward the mould, y toward the viewer, z up; the screw axis
// is z = 0. Everything is cut open at y = 0, so the parts are drawn from y < 0
// and their cut faces lie in the plane y = 0 (the section).
const W = 640;
const H = 400;
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
// screw: at position s (mm of stroke left), its tip point sits at TIP0 − s
const TIP0 = -64;
const BORE = { x0: -280, x1: -60, r: 16 };
const BARREL_R = 34;
const CYL = { x0: -398, x1: -300, r: 40, bore: 34 };
const NOZ = { x0: -60, x1: -14, r: 3.5 };
const SPRUE = { x0: -14, x1: 45, r0: 3, r1: 4.6 };
const GATEN = { x0: 45, x1: 51, r: 1.8 };
const CAV = { x0: 51, x1: 63, h: 60, skirt: 22, t: 10 }; // lid top wall x0..x1, skirt into the core side
const PL = 63; // parting plane
const DUR = [15, 19, 14, 19, 22.8, 17, 26.8, 16.4];

const FIT = [
  ...k.boxCorners({ x: -490, y: -180, w: 790, d: 180 }, -270, 196),
  [-300, -60, 150], [-440, 0, 60],
];
const P = k.fitProjection(FIT, W, H, { pad: 10, azimuth: 60, elevation: 28 });
const at = (p) => k.iso(p, P);
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0.8, ...plan }, z0, z1 - z0, P, 4, bevel), style);
const cut = (x0, x1, d, z0, z1, style = {}, bevel = 0.6) => box({ x: x0, y: -d, w: x1 - x0, d }, z0, z1, style, bevel);
const FR = G.frameOf([0, 0, 0], X, Y, Z);
const semi = (r, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI / 2 + (Math.PI * i) / n; return [r * Math.cos(a), r * Math.sin(a)]; });
const hcyl = (x0, x1, r, style = {}, z = 0) => S(G.prismOf(G.frameOf([0, 0, z], X, Y, Z), semi(r), x0, x1, P), style);
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
// the section plane
const sp = ([x, z]) => at([x, 0, z]);
const secPath = (pts) => k.pathOf(pts.map(sp), true);
const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const sec = (pts, cls = 'fp-sec') => `<path class="${cls}" d="${secPath(pts)}"/>`;
const secLine = (pts, cls = 'fp-cutline') => `<path class="${cls}" d="${k.pathOf(pts.map(sp))}"/>`;
// 45° hatch over a rectangle of the section, clipped analytically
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

// ---------------------------------------------------------------- static parts, back to front
const bed = [
  cut(-490, 300, 180, -270, -200, { tone: 'lo' }),
  L(k.sideSeam({ x: -490, y: -180, w: 790, d: 180, r: 0.8 }, -212, P, 4), { tone: 'faint' }),
  // rails for the injection carriage and the clamp, with screws
  cut(-480, -280, 150, -200, -194, { tone: 'lo', crease: 'lo' }, 0.3),
  dots([-470, -440, -410, -380, -350, -320, -290].map((x) => [x, -75, -194]), 0.5, 'lo'),
].join('');

const tieBars = [165, -165].map((z) => [
  S(G.solidOf([[0, 12], [320, 12]], G.frameOf([-40, -135, z], X, Y, Z), P), { tone: 'mid', crease: 'lo' }),
  S(G.solidOf([[0, 20], [12, 20]], G.frameOf([280, -135, z], X, Y, Z), P), { tone: 'mid', crease: 'lo' }),
].join('')).join('');

// a bench scale on the bed between the platens, for the last scene
const scale = (() => {
  const base = { x: 34, y: -92, w: 84, d: 74, r: 3 };
  return [
    box(base, -200, -188, { tone: 'mid' }, 0.8),
    L(k.sideSeam(base, -192, P, 4), { tone: 'faint' }),
    box({ x: 40, y: -86, w: 72, d: 62, r: 2 }, -188, -184, { crease: 'lo' }, 0.4),
    k.dotsSvg(k.corners({ x: 40, y: -86, w: 72, d: 62 }, 3).map(([x, y]) => at([x, y, -184])), { size: 0.5 }),
  ].join('');
})();
const lid = [
  S(G.solidOf([[0, 0], [0, 26], [6, 26], [6, 0]], G.frameOf([76, -55, -184], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  L(G.arcOf(G.frameOf([76, -55, -184], Z, X, Y), 6, 22, P), { tone: 'lo' }),
].join('');

const carriage = [
  cut(-480, -290, 120, -194, -62, { tone: 'lo' }),
  L(k.sideSeam({ x: -480, y: -120, w: 190, d: 120, r: 0.8 }, -70, P, 4), { tone: 'faint' }),
  // saddles under the cylinder and the barrel
  cut(-380, -330, 70, -62, -38),
  cut(-275, -255, 60, -194, -30),
  L(k.sideSeam({ x: -275, y: -60, w: 20, d: 60, r: 0.8 }, -40, P, 4), { tone: 'faint' }),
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
  // tie rods of the cylinder on its top, with nuts
  S(G.solidOf([[0, 3], [CYL.x1 - CYL.x0 + 8, 3]], G.frameOf([CYL.x0 - 4, -14, CYL.r + 4], X, Y, Z), P), { tone: 'hi', crease: 'lo' }),
  // the oil port on top
  cut(-332, -318, 18, CYL.r - 2, CYL.r + 10, { crease: 'lo' }, 0.3),
].join('');
const cylSec = [
  // section of the cylinder: walls, caps, the bore with oil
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
  // barrel head and nozzle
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
// the feed throat and the hopper, cut too, with pellets
const hopperPoly = [[-292, 52], [-250, 52], [-226, 140], [-316, 140]];
const hopper = [
  cut(-296, -246, 40, 30, 52),
  S(G.prismOf(G.frameOf([0, 0, 0], Y, X, Z), hopperPoly, -56, 0, P), { tone: 'mid' }),
].join('');
const pellets = (() => {
  const pts = [];
  let s = 7;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 160; i++) {
    const z = 56 + r() * 70;
    const half = 21 + ((z - 52) / 88) * 24;
    const cx = -271 + ((z - 52) / 88) * 0;
    pts.push([cx + (r() * 2 - 1) * (half - 5), z]);
  }
  for (let i = 0; i < 26; i++) pts.push([-282 + r() * 24, 18 + r() * 34]);
  return k.dotsSvg(pts.map(sp), { size: 1.25, tone: 'mid' });
})();
const hopperSec = [
  sec([[-292, 52], [-250, 52], [-226, 140], [-316, 140]], 'fp-bore'),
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
  // barrel head and nozzle in section, with the melt channel
  steelSec(BORE.x1, BORE.x1 + 8, -24, 24, 8),
  steelSec(BORE.x1 + 8, -32, -14, 14, 8),
  steelSec(-32, NOZ.x1, -9, 9, 7),
  sec([[BORE.x1, -BORE.r], [BORE.x1 + 8, -NOZ.r], [BORE.x1 + 8, NOZ.r], [BORE.x1, BORE.r]], 'fp-melt'),
  sec(rect(BORE.x1 + 8, NOZ.x1, -NOZ.r, NOZ.r), 'fp-melt'),
  // a thermocouple well in the barrel head
  sec(rect(BORE.x1 + 2, BORE.x1 + 5, 16, 24), 'fp-bore'),
].join('');

// the clamp: platens and the mould between them
const fixedPlaten = [cut(-40, -14, 170, -200, 196), L(k.sideSeam({ x: -40, y: -170, w: 26, d: 170, r: 0.8 }, 186, P, 4), { tone: 'faint' })].join('');
const fixedPlatenSec = [steelSec(-40, -14, 18, 196, 12), steelSec(-40, -14, -200, -18, 12), sec(rect(-40, -14, -18, 18), 'fp-bore')].join('');
const nozzleInPlaten = [steelSec(-40, NOZ.x1, -9, 9, 7), sec(rect(-40, NOZ.x1, -NOZ.r, NOZ.r), 'fp-melt')].join('');
const mouldTop = (x0, x1, d) => dots([[x0 + 5, -8, 0], [x1 - 5, -8, 0], [x0 + 5, -d + 8, 0], [x1 - 5, -d + 8, 0]].map(([x, y]) => [x, y, 0]), 0.55);
const fixedHalf = [
  cut(-14, 4, 112, -150, 150),
  cut(4, PL, 100, -130, 130),
  // the eye bolt, the water nipples and the plate screws on top
  S(G.solidOf([[0, 6], [6, 6]], G.frameOf([34, -50, 130], Z, X, Y), P), { tone: 'mid', crease: 'lo' }),
  L(G.circleOf(G.frameOf([34, -50, 142], Y, X, Z), 0, 7, P), { tone: 'mid' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([20, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([48, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  k.dotsSvg([[-9, -10], [-9, -102], [0, -10], [0, -102]].map(([x, y]) => at([x, y, 150])), { size: 0.55 }),
  k.dotsSvg([[10, -8], [57, -8], [10, -92], [57, -92]].map(([x, y]) => at([x, y, 130])), { size: 0.55 }),
].join('');
void mouldTop;
const COOL = [[30, 40], [30, -40], [30, 100], [30, -100], [96, 40], [96, -40], [96, 100], [96, -100]];
const ring = (cx, cz, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cz + r * Math.sin((i / n) * Math.PI * 2)]);
// the cavity of a lid: the top wall in the fixed half, the skirt in the moving half
const cavTop = rect(CAV.x0, CAV.x1, -CAV.h, CAV.h);
const skirtUp = rect(PL, PL + CAV.skirt, CAV.h - CAV.t, CAV.h);
const skirtDn = rect(PL, PL + CAV.skirt, -CAV.h, -CAV.h + CAV.t);
const sprueAt = (x) => SPRUE.r0 + ((x - SPRUE.x0) / (SPRUE.x1 - SPRUE.x0)) * (SPRUE.r1 - SPRUE.r0);
const spruePoly = [[SPRUE.x0, -SPRUE.r0], [SPRUE.x1, -SPRUE.r1], [SPRUE.x1, SPRUE.r1], [SPRUE.x0, SPRUE.r0]];
const gatePoly = [[SPRUE.x1, -SPRUE.r1], [GATEN.x0 + 2, -GATEN.r], [GATEN.x1, -GATEN.r], [GATEN.x1, GATEN.r], [GATEN.x0 + 2, GATEN.r], [SPRUE.x1, SPRUE.r1]];
const fixedSec = [
  steelSec(-14, 4, -150, 150, 12),
  steelSec(4, PL, -130, 130, 12),
  // the sprue bush
  sec(rect(-14, 30, -11, 11), 'fp-steel'),
  `<path class="fp-cutline" d="${secPath(rect(-14, 30, -11, 11))}"/>`,
  sec(spruePoly, 'fp-bore'),
  sec(gatePoly, 'fp-bore'),
  sec(cavTop, 'fp-bore'),
].join('');
const movingHalf = [
  cut(PL, 125, 100, -130, 130),
  cut(125, 165, 100, 95, 130),
  cut(125, 165, 100, -130, -95),
  cut(135, 150, 90, -90, 90, { tone: 'hi' }),
  cut(165, 185, 112, -150, 150),
  k.dotsSvg([[70, -8], [118, -8], [70, -92], [118, -92]].map(([x, y]) => at([x, y, 130])), { size: 0.55 }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([84, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  S(G.solidOf([[0, 3], [12, 3], [12, 4.2], [16, 4.2]], G.frameOf([108, -70, 130], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
].join('');
const PINS = [-40, -14, 14, 40];
const movingSec = [
  steelSec(PL, 125, -130, 130, 12),
  steelSec(125, 165, 95, 130, 12),
  steelSec(125, 165, -130, -95, 12),
  sec(rect(125, 165, -95, 95), 'fp-bore'),
  steelSec(135, 150, -90, 90, 8),
  steelSec(165, 185, -150, 150, 12),
  sec(skirtUp, 'fp-bore'),
  sec(skirtDn, 'fp-bore'),
  // ejector pins from the ejector plate to the core face
  ...PINS.map((z) => sec(rect(PL, 135, z - 2.2, z + 2.2), 'fp-steel') + `<path class="fp-cutline" d="${k.pathOf([sp([PL, z - 2.2]), sp([135, z - 2.2])])}${k.pathOf([sp([PL, z + 2.2]), sp([135, z + 2.2])])}"/>`),
].join('');
const coolSec = COOL.map(([x, z]) => `<path class="fp-water" d="${secPath(ring(x, z, 5.5))}"/><path class="fp-cutline" d="${secPath(ring(x, z, 5.5))}"/>`).join('');
const gateMark = `<path class="fp-mark" d="${secPath([[GATEN.x0 - 2, -6], [GATEN.x1 + 2, -6], [GATEN.x1 + 2, 6], [GATEN.x0 - 2, 6]])}"/>`;
const movingPlaten = [cut(185, 215, 170, -200, 196), L(k.sideSeam({ x: 185, y: -170, w: 30, d: 170, r: 0.8 }, 186, P, 4), { tone: 'faint' })].join('');
const movingPlatenSec = steelSec(185, 215, -200, 196, 12);

// ---------------------------------------------------------------- clip paths in the section
const defs = `<defs>
<clipPath id="fm-bore"><path d="${secPath(rect(BORE.x0, BORE.x1 + 0.2, -BORE.r, BORE.r))}"/></clipPath>
<clipPath id="fm-lens"><circle data-k="lensClip" cx="0" cy="0" r="1"/></clipPath>
<clipPath id="fm-cyl"><path d="${secPath(rect(CYL.x0 + 6, CYL.x1 + 4, -CYL.bore, CYL.bore))}"/></clipPath>
</defs>`;

// ---------------------------------------------------------------- the drawing
const world = [
  g('bed', bed),
  g('ties', tieBars),
  g('scale', scale, ' data-cue="weight"'),
  g('lid', lid),
  g('carriage', carriage),
  g('motor', motor),
  g('cyl', cylinder),
  g('cylSec', cylSec),
  `<g clip-path="url(#fm-cyl)">${g('piston', '')}</g>`,
  g('ratioMark', '', ' data-cue="ratio"'),
  g('shank', shank),
  g('barrel', barrel),
  g('barrelSec', barrelSec),
  g('heat', heaters + heatSec, ' data-cue="heat"'),
  g('hopper', hopper + hopperSec, ' data-cue="hopper"'),
  `<g clip-path="url(#fm-bore)" data-cue="screw">${g('screw', '')}</g>`,
  g('ring', '', ' data-cue="ring"'),
  g('cushion', '', ' data-cue="cushion"'),
  g('fplaten', fixedPlaten + fixedPlatenSec + nozzleInPlaten),
  g('fixed', fixedHalf + fixedSec, ' data-cue="mould"'),
  g('moving', movingHalf + movingSec, ' data-cue="mould"'),
  g('cool', coolSec, ' data-cue="cool"'),
  g('fill', ''),
  g('front', '', ' data-cue="front"'),
  g('gate', gateMark, ' data-cue="gate"'),
  g('mplaten', movingPlaten + movingPlatenSec),
  g('drop', '', ' data-cue="drop"'),
  g('speed', '', ' data-cue="speed"'),
  g('back', '', ' data-cue="back"'),
].join('');

// ---------------------------------------------------------------- HUD (stage space, not under the camera)
const hud = [
  g('sheet', '', ' data-cue="sheet"'),
  g('ruler', `${g('rulerBody', '')}<g data-cue="switch">${g('rulerSw', '')}</g>${g('rulerMk', '')}`),
  g('clock', ''),
  g('win', '', ' data-cue="window"'),
  g('dec', '', ' data-cue="decouple"'),
  g('ratioHud', '', ' data-cue="ratio"'),
  g('visc', '', ' data-cue="visc"'),
  g('bars', `${g('barsBody', '')}<g data-cue="limit">${g('barsLimit', '')}</g>`, ' data-cue="drop"'),
  g('gfs', '', ' data-cue="gfs"'),
  g('cards', `${g('cardsBody', '')}<g data-cue="iq">${g('cardsIq', '')}</g>`, ' data-cue="cards"'),
  g('spc', '', ' data-cue="weight"'),
  g('reval', '', ' data-cue="reval"'),
].join('');
// the lens: a round close-up of a small part (gate, check ring) at the moment it
// is named; it shows the same world again through <use>, so cues light up in it too
const svg = `<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${defs}${g('world', `<g id="fm-w">${world}</g>`)}${g('hud', hud)}${g('lens', '')}</svg>`;

// ---------------------------------------------------------------- the film
const ID = 'eng.moulding.setup';
const L1 = ID;
const spec = {
  id: ID,
  title: { nl: 'Binnen in de matrijs', en: 'Inside the mould' },
  lessons: [L1],
  checkScope: { scenes: ['s0', 's1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    {
      // the Basis "how it works" tour of the press, before the terms
      id: 's0', lesson: L1, level: 1, still: 0.5, title: { nl: 'Hoe spuitgieten werkt', en: 'How injection moulding works' },
      beats: [
        { nl: 'Een spuitgietpers maakt kunststof producten: van korrels tot een klaar product in seconden.', en: 'An injection moulding press makes plastic parts: from pellets to a finished part in seconds.', focus: null, still: 0.08,
          say: { nl: 'Hoe werkt spuitgieten? Dit is een spuitgietpers, opengewerkt. Links de spuiteenheid, rechts de matrijs.', en: 'How does injection moulding work? This is an injection moulding press, cut open. On the left the injection unit, on the right the mould.' } },
        { nl: 'Korrels vallen uit de trechter in de hete cilinder; de draaiende schroef smelt en mengt ze.', en: 'Pellets drop from the hopper into the hot barrel; the turning screw melts and mixes them.', focus: ['hopper', 'screw'], still: 0.3,
          say: { nl: 'Korrels vallen uit de trechter in een verwarmde cilinder. Daarin draait een schroef, die ze naar voren voert. Door de warmte en het kneden smelten ze.', en: 'Pellets drop from the hopper into a heated barrel. Inside it a screw turns and carries them forward. The heat and the kneading melt them.' } },
        { nl: 'Dan schiet de schroef naar voren en spuit de smelt via de spuitmond in de matrijs.', en: 'Then the screw shoots forward and injects the melt through the nozzle into the mould.', focus: ['screw'], still: 0.55,
          say: { nl: 'Ligt er genoeg smelt voor de schroef, dan schiet hij als een zuiger naar voren. Zo spuit hij de smelt in de matrijs.', en: 'Once there is enough melt in front of the screw, it shoots forward like a piston. That injects the melt into the mould.' } },
        { nl: 'De holte in de matrijs geeft het product zijn vorm; water in het staal koelt het af.', en: 'The cavity in the mould gives the part its shape; water in the steel cools it down.', focus: ['mould', 'cool'], still: 0.75,
          say: { nl: 'De holte in de matrijs heeft de vorm van het product. Water in het staal koelt de kunststof tot hij stijf is.', en: 'The cavity in the mould has the shape of the part. Water in the steel cools the plastic until it is stiff.' } },
        { nl: 'Is het product stijf, dan valt het uit de matrijs: hier op een weegschaal.', en: 'Once the part is stiff, it drops out of the mould: here onto a scale.', focus: ['mould'], still: 0.97,
          say: { nl: 'Dan gaat de matrijs open en valt het product eruit, hier op een weegschaal. Hoe heet, hoe snel en met hoeveel druk, dat staat op één kaart.', en: 'Then the mould opens and the part drops out, here onto a scale. How hot, how fast and with how much pressure, it is all on one sheet.' } },
      ],
    },
    {
      id: 's1', lesson: L1, level: 1, still: 0.6, title: { nl: 'De instelkaart', en: 'The setting sheet' },
      beats: [
        { nl: 'Vijf groepen instellingen bepalen het product; de {t:Instelkaart|instelkaart} legt ze vast.', en: 'Five groups of settings determine the part; the {t:Setting sheet|setting sheet} records them.', cue: { Instelkaart: 'sheet' }, focus: ['sheet'], points: ['t1.1', 't1.2'],
          say: { nl: 'Het scherm van een spuitgietmachine toont honderden waarden. Maar vijf groepen instellingen bepalen het product. Dat zijn de temperaturen en de inspuitsnelheid. Dan het omschakelpunt, de nadruk met de nadruktijd en de koeltijd. De insteller, de technicus die de pers opbouwt en bijstelt, voert ze in vanaf de {t:Instelkaart|instelkaart}. Dat is de goedgekeurde lijst voor één matrijs op één pers, en het startpunt van elke run.', en: 'The screen of a moulding machine shows hundreds of values. But five groups of settings determine the part. Those are the temperatures and the injection speed. Then the switchover point, the holding pressure with the holding time, and the cooling time. The setter, the technician who builds up and adjusts the press, enters them from the {t:Setting sheet|setting sheet}. That is the approved list for one mould on one press, and the starting point of every run.' } },
        { nl: 'Verwarmingszones houden de {t:Smelttemperatuur|smelttemperatuur} op {n:230} °C; de matrijs is {n:40} °C.', en: 'Heater zones hold the {t:Melt temperature|melt temperature} at {n:230} °C; the mould is at {n:40} °C.', cue: { Smelttemperatuur: 'heat' }, focus: ['heat'], points: ['t2.1', 'ex.text.1'],
          say: { nl: 'De {t:Smelttemperatuur|smelttemperatuur} is hoe heet de kunststof de cilinder verlaat. Verwarmingszones langs de cilinder stellen die in, voor PP rond {n:230} graden. De matrijstemperatuur is hoe warm water het staal houdt, vaak {n:20} tot {n:80} graden. Hier is dat {n:40}.', en: 'The {t:Melt temperature|melt temperature} is how hot the plastic leaves the barrel. Heater zones along the barrel set it, for PP around {n:230} degrees. The mould temperature is how warm water keeps the steel, often {n:20} to {n:80} degrees. Here it is {n:40}.' } },
        { nl: 'Te koud: de kunststof stolt voor de holte vol is. Te heet: hij breekt af en moet langer koelen.', en: 'Too cold: the plastic freezes before the cavity is full. Too hot: it degrades and needs longer cooling.', focus: ['heat'], points: ['t2.2'],
          say: { nl: 'Is de kunststof te koud, dan stolt hij voordat de holte vol is. Is hij te heet, dan breekt hij af, geeft hij sneller braam en moet hij langer koelen.', en: 'If the plastic is too cold, it freezes before the cavity is full. If it is too hot, it degrades, flashes sooner and needs longer cooling.' } },
      ],
    },
    {
      id: 's2', lesson: L1, level: 1, still: 0.62, title: { nl: 'Inspuiten', en: 'Injection' },
      beats: [
        { nl: 'De {t:Inspuitsnelheid|inspuitsnelheid}: hoe snel de schroef naar voren duwt, hier {n:80} mm/s.', en: 'The {t:Injection speed|injection speed}: how fast the screw pushes forward, here {n:80} mm/s.', cue: { Inspuitsnelheid: 'speed' }, focus: ['speed'], points: ['t3.1', 'ex.text.1'],
          say: { nl: 'De {t:Inspuitsnelheid|inspuitsnelheid} is hoe snel de schroef naar voren duwt terwijl hij de matrijs vult. Hier is dat {n:80} millimeter per seconde. Een gewoon product vullen duurt zo’n één à twee seconden. Snel vullen houdt de kunststof heet, zodat hij verder vloeit. Te snel geeft brandplekken of jetting.', en: 'The {t:Injection speed|injection speed} is how fast the screw pushes forward while it fills the mould. Here that is {n:80} millimetres per second. Filling an ordinary part takes about one or two seconds. Filling fast keeps the plastic hot, so it flows further. Too fast gives burn marks or jetting.' } },
        { nl: 'Het vloeifront loopt vanaf het aanspuitpunt door de holte; tegen het koelere staal stolt een huidje.', en: 'The flow front runs from the gate through the cavity; against the cooler steel a skin freezes.', focus: ['front'],
          say: { nl: 'Het vloeifront loopt vanaf het aanspuitpunt, de smalle ingang, door de holte. Tegen het koelere staal stolt een dun huidje.', en: 'The flow front runs from the gate, the narrow entrance, through the cavity. Against the cooler steel a thin skin freezes.' } },
        { nl: 'Van {n:60} naar {n:12} mm: {n:48} mm op snelheid, {n:0.6} s vullen.', en: 'From {n:60} to {n:12} mm: {n:48} mm on speed, {n:0.6} s of filling.', focus: ['speed'], points: ['ex.text.2'], read: { nl: '{n:48} mm op {n:80} mm/s: {n:0.6} s', en: '{n:48} mm at {n:80} mm/s: {n:0.6} s' },
          say: { nl: 'De schroef begint op zijn doseerslag van {n:60} millimeter en schakelt over op {n:12}. Dat zijn {n:48} millimeter op snelheid. Bij die snelheid kost vullen {n:0.6} seconde.', en: 'The screw starts at its dosing stroke of {n:60} millimetres and switches over at {n:12}. That is {n:48} millimetres on speed. At that speed filling takes {n:0.6} seconds.' } },
      ],
    },
    {
      id: 's3', lesson: L1, level: 1, still: 0.5, title: { nl: 'Omschakelen', en: 'Switchover' },
      beats: [
        { nl: 'Op {n:12} mm ligt het {t:Omschakelpunt|omschakelpunt}: de machine gaat van snelheid over op druk.', en: 'At {n:12} mm lies the {t:Switchover point|switchover point}: the machine changes from speed to pressure.', cue: { Omschakelpunt: 'switch' }, focus: ['switch'], points: ['t3.2', 'ex.text.1'],
          say: { nl: 'Het {t:Omschakelpunt|omschakelpunt} is de schroefpositie waarop de machine stopt met vullen op snelheid en overschakelt op druk. Hier is dat op {n:12} millimeter.', en: 'The {t:Switchover point|switchover point} is the screw position at which the machine stops filling on speed and switches to pressure. Here that is at {n:12} millimetres.' } },
        { nl: 'De holte is dan zo’n {n:95} tot {n:98}% vol; te laat omschakelen geeft braam.', en: 'The cavity is then about {n:95} to {n:98}% full; switching too late gives flash.', focus: ['front'], points: ['t3.2'],
          say: { nl: 'Het staat zo dat het product dan zo’n {n:95} tot {n:98} procent vol is. Schakel je te laat om, dan wordt de holte overvol gespoten en dat geeft braam, een dun vliesje op de deellijn.', en: 'It is set so that the part is then about {n:95} to {n:98} percent full. Switch over too late and the cavity is overfilled, which gives flash, a thin film of plastic on the parting line.' } },
      ],
    },
    {
      id: 's4', lesson: L1, level: 1, still: 0.5, title: { nl: 'Nadruk en koelen', en: 'Holding and cooling' },
      beats: [
        { nl: 'Nu perst de nadruk er kunststof bij, terwijl het product krimpt.', en: 'Now the holding pressure packs in more plastic while the part shrinks.', focus: ['front'], points: ['t4.1', 'ex.text.1'], read: { nl: 'nadruk {n:400} bar · {n:4} s', en: 'holding {n:400} bar · {n:4} s' },
          say: { nl: 'Nu neemt de nadruk het over, hier {n:400} bar. De schroef blijft duwen en perst er kunststof bij, want het product krimpt terwijl het afkoelt.', en: 'Now the holding pressure takes over, here {n:400} bar. The screw keeps pushing and packs in more plastic, because the part shrinks as it cools.' } },
        { nl: 'De {t:Nadruktijd|nadruktijd} loopt tot het aanspuitpunt bevriest: daarna kan er niets meer bij.', en: 'The {t:Holding time|holding time} lasts until the gate freezes: after that nothing more can get in.', cue: { Nadruktijd: 'gate' }, focus: ['gate'], points: ['t4.1', 'ex.text.1'],
          say: { nl: 'De {t:Nadruktijd|nadruktijd} is hoe lang de schroef blijft duwen, hier {n:4} seconden. Dat duurt tot het aanspuitpunt, de smalle ingang van de holte, bevroren is. Daarna kan er niets meer bij.', en: 'The {t:Holding time|holding time} is how long the screw keeps pushing, here {n:4} seconds. That lasts until the gate, the narrow entrance of the cavity, has frozen. After that nothing more can get in.' } },
        { nl: 'Dan {n:10} s koelen, en openen en uitwerpen: een cyclus van {n:18.6} s.', en: 'Then {n:10} s of cooling, then opening and ejecting: a cycle of {n:18.6} s.', focus: ['cool'], points: ['t4.2', 'ex.text.1', 'ex.text.3'], read: { nl: 'vullen, nadruk, koelen, openen: {n:18.6} s', en: 'fill, hold, cool, open: {n:18.6} s' },
          say: { nl: 'Daarna komt de koeltijd, hier {n:10} seconden. De gesloten matrijs houdt het product vast tot het stijf genoeg is om uit te werpen. Dat is meestal de langste stap van de cyclus. Met zo’n {n:4} seconden openen, uitwerpen en sluiten is de cyclus {n:18.6} seconden.', en: 'Then comes the cooling time, here {n:10} seconds. The closed mould holds the part until it is stiff enough to eject. That is usually the longest step of the cycle. With about {n:4} seconds to open, eject and close, the cycle is {n:18.6} seconds.' } },
        { nl: 'Te laat omschakelen geeft braam, te weinig nadruk inzakplekken, te korte koeltijd kromtrekken.', en: 'Switching late gives flash, too little holding sink marks, too short cooling warpage.', focus: null, points: ['t5.1'], read: { nl: 'elke instelling heeft zijn typische fout', en: 'each setting has its typical fault' },
          say: { nl: 'Elke instelling heeft typische fouten. Te laat omschakelen en de holte wordt overvol gespoten, dat geeft braam. Te weinig nadruk of een te korte nadruktijd en dikke delen zakken in. Te korte koeltijd en producten trekken krom.', en: 'Every setting has typical defects. Switch over too late and the cavity is overfilled, which gives flash. Too little holding pressure or too short a holding time and thick sections sink. Too short a cooling time and parts warp.' } },
        { nl: 'Daarom ligt de instelkaart vast: de instellingen beïnvloeden elkaar.', en: 'That is why the setting sheet is fixed: the settings influence each other.', focus: null, points: ['t5.2'], read: { nl: 'instelkaart vast: alles hangt samen', en: 'sheet fixed: it all interacts' },
          say: { nl: 'Daarom ligt de instelkaart vast. De instellingen beïnvloeden elkaar, en snel aan één ervan draaien verschuift de andere.', en: 'That is why the setting sheet is fixed. The settings influence each other, and quickly turning one of them shifts the others.' } },
      ],
    },
  ],
  skip: [],
};

// Scene lengths from the words (the captions are readable, the narration fits at about 2.7 words a second).
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}
// the stage keeps the scenes of the old film that are not on show here (dosing, the intro borrows it): their old lengths
DUR.splice(0, 4, ...spec.scenes.slice(1).map((s) => s.dur));

// beat starts as fractions of each scene (Dutch word shares), so the stage can
// time its moves to the caption that names them
const lessons = await allLessons();
const pre = resolveFilm(spec, lessons);
const BEATS = [...pre.scenes.slice(1).map((s) => beatStarts(s, 'nl').map((t) => Math.round((t / s.dur) * 1000) / 1000)), [0, 0.365, 0.654], [0, 0.543], [0, 0.226, 0.419, 0.581, 0.71, 0.855], [0, 0.334, 0.695]];

// ---------------------------------------------------------------- cameras (one move per scene)
const cam = (p, w) => { const [x, y] = at(p); return [Math.round(x * 10) / 10, Math.round(y * 10) / 10, w]; };
// the camera that puts world point p at stage point (sx, sy), w wide
const camAt = (p, w, sx, sy) => { const [x, y] = at(p); const r = (v) => Math.round(v * 10) / 10; return [r(x + ((W / 2 - sx) * w) / W), r(y + ((H / 2 - sy) * w) / W), w]; };
const CAM = [
  // the whole press left of the setting sheet, then in on the heater bands as the melt temperature is named
  { from: camAt([40, 0, -30], 780, 260, 200), to: camAt([-150, 0, 20], 250, 205, 215), a: BEATS[0][1] - 0.03, b: BEATS[0][1] + 0.05 },
  { from: cam([-90, 0, 0], 300), to: cam([30, 0, 0], 210), a: 0.08, b: 0.5 },
  { from: cam([30, 0, 6], 200), to: cam([36, 0, 0], 190) },
  { from: cam([40, 0, 0], 180), to: cam([30, 0, 0], 240), a: 0.6, b: 0.8 },
  // dosing seen whole, then in close on the screw tip as the check ring is named
  { from: cam([-100, 0, 2], 160), to: camAt([-104, 0, 0], 110, 290, 195), a: BEATS[4][1] - 0.03, b: BEATS[4][1] + 0.03 },
  { from: cam([110, 0, -20], 540), to: cam([100, 0, -20], 520) },
  { from: cam([-150, 0, -20], 560), to: cam([90, 0, 0], 300), a: BEATS[6][2] - 0.04, b: BEATS[6][2] + 0.06 },
  { from: cam([110, 0, -60], 480), to: cam([100, 0, -60], 460) },
];

// ---------------------------------------------------------------- page script and styles
const C = {
  dur: DUR, TIP0, BORE, BARREL_R, CYL, NOZ, SPRUE, GATEN, CAV, PL, CARD, FULL: FULL_AT_SWITCH, CUSHION,
  VISC, PRESS, DROP, GATE, SPC, NOISE, BEATS, PINS,
};
// v14b: the intro's framings, one per beat: the whole press, the hopper and
// the barrel, screw to mould, the mould, the mould and the scale below it
const INTRO = [camAt([-100, 0, -70], 600, 320, 205), cam([-225, 0, 40], 360), cam([-90, 0, 0], 400), camAt([60, 0, 0], 250, 320, 200), cam([70, 0, -90], 420)];
C.INTRO = INTRO;
const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`;
const stageScript = kitScript() + '\n' + preamble + readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8') + '\n' + readFileSync(join(HERE, 'stage.js'), 'utf8');

const css = `
.fp-lens-ring{fill:none;stroke:var(--fp-accent);stroke-width:2;vector-effect:non-scaling-stroke}
.fp-lens-bg{fill:var(--anatomy-card)}
.fp-lens-lead{fill:none;stroke:var(--fp-accent);stroke-width:1.4;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-num{font-family:var(--anatomy-mono);font-weight:600}
.fp-sec{fill:var(--anatomy-top);stroke:none}
.fp-hatch{fill:none;stroke:var(--anatomy-faint);stroke-width:.7;vector-effect:non-scaling-stroke}
.fp-cutline{fill:none;stroke:var(--anatomy-mid);stroke-width:.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-bore{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-oil{fill:var(--anatomy-shade-1);stroke:none}
.fp-steel{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-screw{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-band{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-water{fill:var(--anatomy-shade-1)}
.fp-melt{fill:color-mix(in srgb,var(--anatomy-hi) 46%,var(--anatomy-card));stroke:none}
/* frozen plastic is darker than the melt, in both themes */
.fp-solid{fill:color-mix(in srgb,var(--anatomy-hi) 80%,var(--anatomy-card));stroke:none}
.fp-skin{fill:none;stroke:var(--anatomy-mid);stroke-width:1.6;vector-effect:non-scaling-stroke}
.fp-pellet{fill:var(--anatomy-mid)}
.fp-hud-bg{fill:var(--anatomy-card);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.fp-good{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.2;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-good{fill:var(--anatomy-lit-shade);stroke:var(--fp-accent)}
.fp-meter{fill:var(--anatomy-mid)}
.fp-bar2{fill:var(--anatomy-lo)}
[data-cue][data-on] .fp-meter{fill:var(--fp-accent)}
[data-cue][data-on] .fp-screw,[data-cue][data-on] .fp-steel,[data-cue][data-on] .fp-band{stroke:var(--fp-accent);stroke-width:1.4}
[data-cue][data-on] .fp-band{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-water{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-cutline{stroke:var(--fp-accent)}
.fp-dot{fill:var(--anatomy-hi)}
[data-cue][data-on] .fp-dot{fill:var(--fp-accent)}
.fp-faintline{fill:none;stroke:var(--anatomy-lo);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-dash{stroke-dasharray:5 4}
`;

const label = {
  nl: 'Een spuitgietpers in doorsnede: de hydraulische cilinder, de schroef in de verwarmde cilinder met terugslagring, de spuitmond, en een gesloten matrijs tussen de platen met aanspuitpunt, holte, koelkanalen en uitwerppennen. Ernaast een scherm met de instelkaart en de grafieken van de studies, en een weegschaal onder de matrijs.',
  en: 'An injection moulding press cut open: the hydraulic cylinder, the screw in the heated barrel with its check ring, the nozzle, and a closed mould between the platens with gate, cavity, cooling channels and ejector pins. Beside it a screen with the setting sheet and the charts of the studies, and a scale under the mould.',
};

const { data } = await defineFilm(spec, { svg, script: stageScript, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
