// Dev tool, not shipped. The room of the two mould films (film split, family eng.moulding.moulds, 11 Dec 2026: the old
// film "De matrijs als gereedschap" served four lessons and is split; its id retires): a two-cavity mould cut open
// through the sprue, as it hangs in a horizontal press: on the left the machine's nozzle and the fixed half, on the
// right the moving half with the ejector pins and the clamp plate, a slide with its angled pin, the cooling channels
// and the vents. A hot-runner manifold can replace the sprue and the runner. The films eng.moulding.tooling and
// eng.moulding.mouldparts import it; each composes its own scenes, cameras and stage (stage-lib.js is the shared
// stage library in this folder). The lessons mouldcare and newmould are text lessons now.
//
// The model is asserted against the worked examples of the two lessons that keep a film. The kit comes from the
// anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else.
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
// tooling: 40 changes a week, 90 → 30 min, € 60 an hour; lead time 10–16 weeks; PM 50.000–100.000 shots; change 1–2 h → SMED 15–30 min
const SMED = { changes: 40, before: 90, after: 30, rate: 60 };
const SMED_H = (SMED.changes * (SMED.before - SMED.after)) / 60;
assert(SMED_H === 40, '40 × (90 − 30) min = 40 h a week');
assert(SMED.changes * SMED.before / 60 === 60, '40 × 90 min = 60 h of press time');
assert(SMED_H * SMED.rate === 2400, '40 h × € 60 = € 2.400 a week');
const LEAD = [10, 16];
const PM_RANGE = [50000, 100000];
const COST = { simple: 20000, big: [100000, 300000] };
// mouldparts: 2 × 18 g + 6 g runner = 42 g; runner 6 / 42 = 14 %; regrind limit 15 % fits, 10 % does not
const SHOT = { cav: 2, part: 18, runner: 6 };
const SHOT_G = SHOT.cav * SHOT.part + SHOT.runner;
assert(SHOT_G === 42, '2 × 18 + 6 = 42 g');
const RUNNER_PCT = Math.round((100 * SHOT.runner) / SHOT_G);
assert(RUNNER_PCT === 14, '6 / 42 = 14 %');
assert((100 * SHOT.runner) / SHOT_G < 15 && (100 * SHOT.runner) / SHOT_G > 10, '14 % under the 15 % limit, over the 10 %');
const DRAFT = 1; // ° per side, "vaak zo’n 1°"
// vents 0,01–0,05 mm deep, material dependent: the same range as the film eng.moulding.defects
const VENT = [0.01, 0.05];
assert(VENT[0] < VENT[1] && VENT[1] <= 0.05, 'vent depth range');

// ---------------------------------------------------------------- the world
// x across the mould from the nozzle (left) to the moving clamp plate (right),
// y toward the viewer, z up. The parting plane is x = 0. Everything is cut open
// at y = 0: the parts are drawn from y < 0 and their cut faces lie in y = 0.
const W = 640;
const H = 400;
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const PL = 0;
const DEPTH = 150; // the mould behind the section
const ZT = 162; // plate half height
const BAR = { x0: -196, x1: -100, r: 24, bore: 9 };
const NOZ = { x0: -100, x1: -66, r0: 11, r1: 7 };
const LOC = { x0: -76, x1: -66, r: 34 };
const FCP = [-66, -44]; // fixed clamp plate
const APL = [-44, PL]; // cavity plate (A)
const BPL = [PL, 46]; // core plate (B)
const SUP = [46, 60]; // support plate
const RAIL = [60, 110]; // spacer rails, z ±(RAIL_Z..ZT)
const RAIL_Z = 118;
const MCP = [110, 132]; // moving clamp plate
const EJR = [82, 92]; // ejector retainer plate (back)
const EJP = [92, 104]; // ejector plate
const EJ_Z = 110;
const EJ_STROKE = 20;
const ROD = { x1: 168, r: 7 };
const SPRUE = { x0: -66, r0: 2.6, r1: 4.6 };
const BUSH = { r: 11, head: 17, hx: -58 };
const RUN = { z: 46, h: 3 }; // runner along the parting plane, to z = ±46
// the housing, top cavity; the bottom one is mirrored (z → −z)
const CAV = { x0: -22, z0: 50, z1: 124, t: 4 }; // pocket in the A plate, from x0 to PL
const CORE = { x0: CAV.x0 + CAV.t, z0: CAV.z0 + CAV.t, z1: CAV.z1 - CAV.t };
const HOLE = { x0: -11, x1: -6 }; // the side hole for the clip: the undercut
const GATE = { a: [2, RUN.z - 3], b: [-6, CAV.z0 + 0.6], ra: 2.6, rb: 0.9 }; // tunnel gate, below the parting line
const SLIDE = { x0: -12, x1: 26, z0: CAV.z1, z1: 154, lift: 8.6 };
const PIN_A = { a: [-32, 128], b: [14, 143] }; // angle pin, fixed in the A plate
const PIN_TAN = (PIN_A.b[1] - PIN_A.a[1]) / (PIN_A.b[0] - PIN_A.a[0]);
const PINS = [CORE.z0 + 16, CORE.z1 - 16]; // ejector pins under the core, per cavity
const OPEN = 70; // opening stroke drawn
const COOL_A = [[-34, 28], [-34, 92], [-34, 152]];
const COOL_B = [[34, 28], [37, 148]];
const BAFFLE = { z: (CORE.z0 + CORE.z1) / 2, r: 4, x0: CORE.x0 + 4, x1: SUP[1] };
const HOT = { x0: -42, x1: -30, z: 100, ch: 1.6, drop: [-30, CAV.x0], dz: (CAV.z0 + CAV.z1) / 2 };
assert(Math.abs((Math.atan(PIN_TAN) * 180) / Math.PI - 18) < 1, 'angle pin at about 18°');
assert(Math.abs(PIN_TAN * (PIN_A.b[0] - SLIDE.x0) - SLIDE.lift) < 0.2, 'the slide lifts tan(18°) × its travel on the pin');
assert(SLIDE.lift > CAV.t, 'the slide lifts clear of the clip hole');

const FIT = [
  ...k.boxCorners({ x: BAR.x0, y: -DEPTH, w: ROD.x1 - BAR.x0, d: DEPTH }, -ZT - 10, ZT + 20),
];
const P = k.fitProjection(FIT, W, H, { pad: 10, azimuth: 62, elevation: 26 });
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
const flip = (pts) => pts.map(([x, z]) => [x, -z]).reverse();
const sec = (pts, cls = 'fp-sec') => `<path class="${cls}" d="${secPath(pts)}"/>`;
const both = (pts, cls) => sec(pts, cls) + sec(flip(pts), cls);
function hatch(x0, x1, z0, z1, step = 11) {
  const segs = [];
  for (let c = Math.ceil((x0 - z1) / step) * step; c <= x1 - z0; c += step) {
    const za = Math.max(z0, x0 - c);
    const zb = Math.min(z1, x1 - c);
    if (zb - za > 0.5) segs.push(k.pathOf([sp([za + c, za]), sp([zb + c, zb])]));
  }
  return `<path class="fp-hatch" d="${segs.join('')}"/>`;
}
const outline = (pts) => `<path class="fp-cutline" d="${secPath(pts)}"/>`;
const steelSec = (x0, x1, z0, z1, step = 13) => sec(rect(x0, x1, z0, z1)) + hatch(x0, x1, z0, z1, step) + outline(rect(x0, x1, z0, z1));
const ring = (cx, cz, r, n = 20) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cz + r * Math.sin((i / n) * Math.PI * 2)]);
const dots = (pts, size = 0.55, tone = 'mid') => k.dotsSvg(pts.map(at), { size, tone });
const water = (cx, cz, r = 4.5) => `<path class="fp-water" d="${secPath(ring(cx, cz, r))}"/><path class="fp-cutline" d="${secPath(ring(cx, cz, r))}"/>`;
const cool = (list) => list.map(([x, z]) => water(x, z) + water(x, -z)).join('');
// a stem of round bar on top of a plate (a water nipple, an eye bolt's shank)
const stem = (x, y, z, r, h, style = {}) => S(G.solidOf([[0, r], [h, r]], G.frameOf([x, y, z], Z, X, Y), P), { tone: 'hi', crease: 'lo', ...style });

// ---------------------------------------------------------------- the barrel's nose (only the end of the machine)
const barrel = [
  hcyl(BAR.x0, BAR.x1, BAR.r),
  ...[[-184, -164], [-152, -132], [-120, -104]].map(([a, b]) => hcyl(a, b, BAR.r + 4, { crease: 'lo' })),
  S(G.prismOf(G.frameOf([0, 0, 0], X, Y, Z), semi(NOZ.r0), NOZ.x0, NOZ.x0 + 14, P), { tone: 'mid' }),
  hcyl(NOZ.x0 + 14, NOZ.x1, NOZ.r1, { tone: 'hi' }),
].join('');
const barrelSec = [
  steelSec(BAR.x0, BAR.x1, BAR.bore, BAR.r, 9), steelSec(BAR.x0, BAR.x1, -BAR.r, -BAR.bore, 9),
  sec(rect(BAR.x0, BAR.x1, -BAR.bore, BAR.bore), 'fp-melt'),
  ...[[-184, -164], [-152, -132], [-120, -104]].map(([a, b]) => sec(rect(a, b, BAR.r, BAR.r + 4), 'fp-band') + sec(rect(a, b, -BAR.r - 4, -BAR.r), 'fp-band')),
  steelSec(NOZ.x0, NOZ.x0 + 14, -NOZ.r0, NOZ.r0, 8), steelSec(NOZ.x0 + 14, NOZ.x1, -NOZ.r1, NOZ.r1, 7),
  sec([[BAR.x1, -BAR.bore], [NOZ.x0 + 14, -2.6], [NOZ.x1, -2.6], [NOZ.x1, 2.6], [NOZ.x0 + 14, 2.6], [BAR.x1, BAR.bore]], 'fp-melt'),
].join('');

// ---------------------------------------------------------------- the fixed half
const fixedSolid = [
  // locating ring, clamp plate with its overhang for the press's clamps, cavity plate
  hcyl(LOC.x0, LOC.x1, LOC.r, { crease: 'lo' }),
  cut(FCP[0], FCP[1], DEPTH, -ZT - 10, ZT + 10),
  L(k.sideSeam({ x: FCP[0], y: -DEPTH, w: FCP[1] - FCP[0], d: DEPTH, r: 0.8 }, ZT, P, 4), { tone: 'faint' }),
  cut(APL[0], APL[1], DEPTH, -ZT, ZT),
  L(k.sideSeam({ x: APL[0], y: -DEPTH, w: APL[1] - APL[0], d: DEPTH, r: 0.8 }, ZT - 10, P, 4), { tone: 'faint' }),
  // socket-head screws on the clamp plate's top, a lifting eye, two water nipples on the A plate
  dots([[-60, -14, ZT + 10], [-50, -14, ZT + 10], [-60, -136, ZT + 10], [-50, -136, ZT + 10]], 0.55),
  stem(-22, -110, ZT, 3.2, 12), stem(-30, -40, ZT, 2.6, 9), stem(-14, -40, ZT, 2.6, 9),
  S(G.solidOf([[0, 6], [2, 6], [2, 3]], G.frameOf([-22, -110, ZT + 12], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
  // a type plate on the clamp plate's top
  `<path class="fp-plate" d="${k.pathOf([[-63, -96, ZT + 10], [-47, -96, ZT + 10], [-47, -56, ZT + 10], [-63, -56, ZT + 10]].map(at), true)}"/>`,
].join('');
const pocket = [[CAV.x0, CAV.z0], [PL, CAV.z0], [PL, CAV.z1], [CAV.x0, CAV.z1]];
const fixedSec = [
  steelSec(LOC.x0, LOC.x1, 12, LOC.r, 7), steelSec(LOC.x0, LOC.x1, -LOC.r, -12, 7),
  steelSec(FCP[0], FCP[1], 12, ZT + 10, 13), steelSec(FCP[0], FCP[1], -ZT - 10, -12, 13),
  steelSec(APL[0], APL[1], -ZT, ZT, 13),
  // the slide's pocket in the A plate (the slide's nose shuts off here)
  both(rect(SLIDE.x0, PL, SLIDE.z0, SLIDE.z1), 'fp-bore'),
  both(pocket, 'fp-bore'),
  cool(COOL_A),
].join('');
// the sprue bushing: a hardened insert with the cone through it
const spruePoly = [[SPRUE.x0, -SPRUE.r0], [PL, -SPRUE.r1], [PL, SPRUE.r1], [SPRUE.x0, SPRUE.r0]];
const bushSec = [
  sec([[SPRUE.x0, -BUSH.head], [BUSH.hx, -BUSH.head], [BUSH.hx, -BUSH.r], [PL, -BUSH.r], [PL, BUSH.r], [BUSH.hx, BUSH.r], [BUSH.hx, BUSH.head], [SPRUE.x0, BUSH.head]], 'fp-steel'),
  sec(spruePoly, 'fp-bore'),
].join('');
// the runner and the tunnel gates: channels in the parting plane and under it
const runnerPoly = rect(-RUN.h, RUN.h, -RUN.z, RUN.z);
const gatePoly = (() => {
  const [ax, az] = GATE.a;
  const [bx, bz] = GATE.b;
  const dx = bx - ax;
  const dz = bz - az;
  const d = Math.hypot(dx, dz);
  const nx = -dz / d;
  const nz = dx / d;
  return [[ax + nx * GATE.ra, az + nz * GATE.ra], [bx + nx * GATE.rb, bz + nz * GATE.rb], [bx - nx * GATE.rb, bz - nz * GATE.rb], [ax - nx * GATE.ra, az - nz * GATE.ra]];
})();
const channelSec = [sec(runnerPoly, 'fp-bore'), both(gatePoly, 'fp-bore')].join('');
// angle pins, fixed in the A plate and reaching into the slides (the guide
// pillars sit at the mould's corners, out of this section)
const anglePin = (() => {
  const [ax, az] = PIN_A.a;
  const [bx, bz] = PIN_A.b;
  const d = Math.hypot(bx - ax, bz - az);
  const nx = -(bz - az) / d * 3;
  const nz = (bx - ax) / d * 3;
  const pts = [[ax + nx, az + nz], [bx + nx, bz + nz], [bx - nx * 0.4 + (bx - ax) / d * 2, bz - nz * 0.4 + (bz - az) / d * 2], [bx - nx, bz - nz], [ax - nx, az - nz]];
  return both(pts, 'fp-steel');
})();
// the heel blocks lock the slides when the mould is shut
const heel = both([[-12, SLIDE.z1], [PL, SLIDE.z1], [PL, SLIDE.z1 + 10], [-26, SLIDE.z1 + 10]], 'fp-steel');
const partingLine = `<path class="fp-mark fp-thick" d="${k.pathOf([sp([PL, -ZT]), sp([PL, ZT])])}"/>`;

// ---------------------------------------------------------------- the hot runner (replaces sprue and runner)
const hotSec = [
  // the air gap round the manifold, the manifold with its melt channel, two drops into the cavities
  sec(rect(HOT.x0 - 1.5, HOT.x1 + 1.5, -HOT.z - 8, HOT.z + 8), 'fp-bore'),
  sec(rect(HOT.x0, HOT.x1, -HOT.z - 6, HOT.z + 6), 'fp-steel'),
  sec(rect(HOT.x0 + 5, HOT.x0 + 5 + 2 * HOT.ch, -HOT.dz, HOT.dz), 'fp-melt'),
  sec(rect(SPRUE.x0, HOT.x0 + 5 + 2 * HOT.ch, -2.4, 2.4), 'fp-melt'),
  ...[1, -1].map((s) => [
    sec(rect(HOT.drop[0], HOT.drop[1], s * HOT.dz - 7, s * HOT.dz + 7), 'fp-steel'),
    sec(rect(HOT.x0 + 5, HOT.drop[1], s * HOT.dz - 1.6, s * HOT.dz + 1.6), 'fp-melt'),
    // heater bands on the drop, heater zones in the manifold
    sec(rect(HOT.drop[0] + 1, HOT.drop[1] - 1, s * HOT.dz + 7, s * HOT.dz + 9), 'fp-band'),
    sec(rect(HOT.drop[0] + 1, HOT.drop[1] - 1, s * HOT.dz - 9, s * HOT.dz - 7), 'fp-band'),
  ].join('')),
  ...[-70, -24, 24, 70].map((z) => `<circle class="fp-heat" cx="${sp([HOT.x1 - 3, z])[0].toFixed(2)}" cy="${sp([HOT.x1 - 3, z])[1].toFixed(2)}" r="1.6"/>`),
  outline(rect(HOT.x0, HOT.x1, -HOT.z - 6, HOT.z + 6)),
].join('');
// the hot runner's junction box and cable on the mould's top
const hotTop = [
  cut(-40, -8, 34, ZT, ZT + 16, { tone: 'mid' }, 0.4),
  dots([[-37, -2, ZT + 16], [-11, -2, ZT + 16]], 0.45, 'hi'),
  stem(-24, -18, ZT + 16, 4, 8),
].join('');

// ---------------------------------------------------------------- the moving half
const movingSolid = [
  cut(BPL[0], BPL[1], DEPTH, -ZT, ZT),
  L(k.sideSeam({ x: BPL[0], y: -DEPTH, w: BPL[1] - BPL[0], d: DEPTH, r: 0.8 }, ZT - 10, P, 4), { tone: 'faint' }),
  cut(SUP[0], SUP[1], DEPTH, -ZT, ZT),
  cut(RAIL[0], RAIL[1], DEPTH, RAIL_Z, ZT),
  cut(RAIL[0], RAIL[1], DEPTH, -ZT, -RAIL_Z),
  cut(MCP[0], MCP[1], DEPTH, -ZT - 10, ZT + 10),
  L(k.sideSeam({ x: MCP[0], y: -DEPTH, w: MCP[1] - MCP[0], d: DEPTH, r: 0.8 }, ZT, P, 4), { tone: 'faint' }),
  dots([[116, -14, ZT + 10], [126, -14, ZT + 10], [116, -136, ZT + 10], [126, -136, ZT + 10]], 0.55),
  dots([[66, -10, ZT], [104, -10, ZT], [66, -140, ZT], [104, -140, ZT]], 0.5),
  stem(30, -40, ZT, 2.6, 9), stem(16, -40, ZT, 2.6, 9),
].join('');
const corePoly = [[PL, CORE.z0], [CORE.x0, CORE.z0], [CORE.x0, CORE.z1], [PL, CORE.z1]];
const movingSec = [
  steelSec(BPL[0], BPL[1], -ZT, ZT, 13),
  // the cores stand proud of the parting face into the cavities
  both(corePoly, 'fp-sec'),
  `<g>${hatch(CORE.x0, PL, CORE.z0, CORE.z1, 13)}${hatch(CORE.x0, PL, -CORE.z1, -CORE.z0, 13)}</g>`,
  outline(corePoly), outline(flip(corePoly)),
  // the slides' pockets in the core plate, the cold-slug well with the sprue puller
  both(rect(PL, SLIDE.x1 + 1, SLIDE.z0, SLIDE.z1 + 13), 'fp-bore'),
  sec(rect(PL, 10, -4, 4), 'fp-bore'),
  steelSec(SUP[0], SUP[1], -ZT, ZT, 9),
  steelSec(RAIL[0], RAIL[1], RAIL_Z, ZT, 13), steelSec(RAIL[0], RAIL[1], -ZT, -RAIL_Z, 13),
  sec(rect(RAIL[0], RAIL[1], -RAIL_Z, RAIL_Z), 'fp-bore'),
  steelSec(MCP[0], MCP[1], ROD.r + 3, ZT + 10, 13), steelSec(MCP[0], MCP[1], -ZT - 10, -ROD.r - 3, 13),
  sec(rect(MCP[0], MCP[1], -ROD.r - 3, ROD.r + 3), 'fp-bore'),
  // bores of the ejector pins through core plate and support plate
  ...[...PINS, ...PINS.map((z) => -z), 0].map((z) => sec(rect(z === 0 ? 10 : CORE.x0, SUP[1], z - 2.6, z + 2.6), 'fp-bore')),
].join('');
const coolB = cool(COOL_B);
// the water up and down through the core: a bore with a baffle down its middle
const baffleSec = [1, -1].map((s) => [
  sec(rect(BAFFLE.x0, BAFFLE.x1, s * BAFFLE.z - BAFFLE.r, s * BAFFLE.z + BAFFLE.r), 'fp-water'),
  outline(rect(BAFFLE.x0, BAFFLE.x1, s * BAFFLE.z - BAFFLE.r, s * BAFFLE.z + BAFFLE.r)),
  sec(rect(BAFFLE.x0 + 3, BAFFLE.x1, s * BAFFLE.z - 0.6, s * BAFFLE.z + 0.6), 'fp-steel'),
].join('')).join('');
// the shot counter on the core plate's top: a housing with a window of digits
const counterSolid = [
  box({ x: 6, y: -78, w: 34, d: 44 }, ZT, ZT + 16, { tone: 'mid' }, 0.5),
  `<path class="fp-plate" d="${k.pathOf([[10, -34, ZT + 4], [36, -34, ZT + 4], [36, -34, ZT + 12], [10, -34, ZT + 12]].map(at), true)}"/>`,
  L([14, 19, 24, 29].map((x) => k.segment([x, -34, ZT + 5.5], [x, -34, ZT + 10.5], P)).join(''), { tone: 'lo', free: true }),
  dots([[8, -36, ZT + 16], [38, -36, ZT + 16], [8, -76, ZT + 16], [38, -76, ZT + 16]], 0.4, 'hi'),
].join('');
// the slide: a steel block with the clip's core pin on its nose, a wear plate on top
const slideSec = (s) => [
  sec(s > 0 ? rect(SLIDE.x0, SLIDE.x1, SLIDE.z0, SLIDE.z1) : flip(rect(SLIDE.x0, SLIDE.x1, SLIDE.z0, SLIDE.z1)), 'fp-sec'),
  `<g>${s > 0 ? hatch(SLIDE.x0, SLIDE.x1, SLIDE.z0, SLIDE.z1, 9) : hatch(SLIDE.x0, SLIDE.x1, -SLIDE.z1, -SLIDE.z0, 9)}</g>`,
  outline(s > 0 ? rect(SLIDE.x0, SLIDE.x1, SLIDE.z0, SLIDE.z1) : flip(rect(SLIDE.x0, SLIDE.x1, SLIDE.z0, SLIDE.z1))),
  sec(s > 0 ? rect(HOLE.x0, HOLE.x1, CORE.z1, SLIDE.z0) : flip(rect(HOLE.x0, HOLE.x1, CORE.z1, SLIDE.z0)), 'fp-steel'),
  // the angle pin's hole through the slide
  ((pts) => sec(s > 0 ? pts : flip(pts), 'fp-bore'))((() => {
    const [ax, az] = PIN_A.a;
    const [bx, bz] = PIN_A.b;
    const d = Math.hypot(bx - ax, bz - az);
    const nx = -(bz - az) / d * 3.6;
    const nz = (bx - ax) / d * 3.6;
    const t0 = (SLIDE.x0 - ax) / (bx - ax);
    const x0 = ax + (bx - ax) * t0;
    const z0 = az + (bz - az) * t0;
    const x1 = SLIDE.x1;
    const z1 = az + (bz - az) * ((x1 - ax) / (bx - ax));
    return [[x0 + nx, z0 + nz], [x1 + nx, z1 + nz], [x1 - nx, z1 - nz], [x0 - nx, z0 - nz]];
  })()),
].join('');
const wearPlate = (s) => sec(s > 0 ? rect(PL + 2, SLIDE.x1, SLIDE.z1, SLIDE.z1 + 3) : flip(rect(PL + 2, SLIDE.x1, SLIDE.z1, SLIDE.z1 + 3)), 'fp-steel');
// the ejector set: retainer and ejector plate, pins, the sprue puller, the rod
const ejectSec = [
  steelSec(EJR[0], EJR[1], -EJ_Z, EJ_Z, 8),
  steelSec(EJP[0], EJP[1], -EJ_Z, EJ_Z, 8),
  ...[...PINS, ...PINS.map((z) => -z)].map((z) => sec(rect(CORE.x0, EJR[0] + 4, z - 2, z + 2), 'fp-steel') + sec(rect(EJR[0] + 1, EJR[1], z - 3.4, z + 3.4), 'fp-steel')),
  // the sprue puller: a pin with an undercut head that holds the cold slug
  sec([[10, -2.4], [EJR[0] + 4, -2.4], [EJR[0] + 4, 2.4], [10, 2.4], [6, 2.4], [6, -1], [3, -1], [3, 2.4]].map(([x, z]) => [x, z]), 'fp-steel'),
  sec(rect(EJP[1], ROD.x1, -ROD.r, ROD.r), 'fp-steel'),
  outline(rect(EJP[1], ROD.x1, -ROD.r, ROD.r)),
].join('');

// ---------------------------------------------------------------- clip paths
const defs = `<defs>
<clipPath id="fm-run"><path d="${secPath(runnerPoly)}"/></clipPath>
</defs>`;

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('barrel', barrel + barrelSec, ' data-cue="nozzle"'),
  g('fixed', fixedSolid + fixedSec),
  g('coolA', '', ' data-cue="cool"'),
  g('bush', bushSec + channelSec, ' data-cue="sprue"'),
  g('hot', hotSec, ' data-cue="hot"'),
  g('hotTop', hotTop, ' data-cue="hot"'),
  g('heel', heel),
  g('mov', [movingSolid, movingSec, `<g data-cue="cool">${coolB}</g>`, `<g data-cue="core">${baffleSec}</g>`, `<g data-cue="counter">${counterSolid}</g>`].join('')),
  `<g data-cue="wear">${g('pins', ejectSec, ' data-cue="pins"')}</g>`,
  g('meltAll', [
    g('runFall', `<g data-cue="sprue">${g('sprM', '')}</g><g data-cue="runner">${g('runM', '')}</g><g data-cue="gate"><g data-cue="tunnel">${g('gateM', '')}</g></g>`),
    g('partFall', `<g data-cue="cavity">${g('partM', '')}</g>${g('undercut', '', ' data-cue="undercut"')}${g('fillC', '', ' data-cue="sim"')}`),
  ].join('')),
  g('slideT', `<g data-cue="wear">${wearPlate(1)}</g>${slideSec(1)}`, ' data-cue="slide"'),
  g('slideB', `<g data-cue="wear">${wearPlate(-1)}</g>${slideSec(-1)}`, ' data-cue="slide"'),
  g('apin', anglePin),
  g('draft', '', ' data-cue="draft"'),
  g('vent', '', ' data-cue="vent"'),
  g('edge', ''),
  g('parting', partingLine, ' data-cue="parting"'),
  g('flow', ''),
].join('');

// ---------------------------------------------------------------- cards (stage space, not under the camera)
const slot = (cue, key) => `<g data-cue="${cue}">${g(key, '')}</g>`;
const hud = [
  g('chC', [slot('cold', 'chCold'), slot('hot', 'chHot')].join('')),
  g('tlC', slot('t1', 'tlBody')),
  g('pmC', slot('pm', 'pmBody')),
  g('cntC', slot('counter', 'cntBody')),
  g('smC', slot('smed', 'smBody')),
  g('owC', slot('own', 'owBody')),
  g('shC', slot('shot', 'shBody')),
].join('');
// Page weight: drop a line point within 0.2 units of the last one kept, only in plain M/L/Z paths.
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
export const svg = slim(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${defs}${g('world', world)}${g('hud', hud)}</svg>`);

// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat
// cam(p, w, s): world point p at stage point s, w wide
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const WHOLE = cam([-10, -60, 0], 580);
const SPRV = cam([-56, 0, 0], 340);
const RUNV = cam([-12, 0, 12], 300);
const CAVV = cam([-4, 0, 70], 300);
const OPENV = cam([30, -40, 0], 560);
const LEFT_M = cam([10, -40, 0], 560, [200, 205]); // mould on the left, card on the right
const LEFT_O = cam([40, -40, 0], 620, [205, 205]);
const GATEV = cam([-2, 0, 47], 100, [320, 200]);
const GATEO = cam([40, 0, 40], 330, [200, 200]);
const DRAFTV = cam([OPEN - 9, 0, 112], 200, [200, 200]);
const HOLEV = cam([-12, 0, 122], 100, [320, 200]);
const SIMV = cam([-10, 0, 88], 180, [170, 200]);
const TOPV = cam([10, -75, ZT - 20], 420, [320, 84]);
const SLIDEW = cam([24, 0, 110], 330, [210, 210]);
const FAR = cam([20, -40, 0], 760, [200, 215]);
export const FILM_CAMS = { WHOLE, SPRV, RUNV, CAVV, OPENV, LEFT_M, LEFT_O, GATEV, GATEO, DRAFTV, HOLEV, SLIDEW, FAR };
export { P, W, H, at, g, near, assert };

// ---------------------------------------------------------------- page script
// The page script of a film: the anatomy kit (tree-shaken to what the scripts name), the preamble (what the stage
// reads: P, C with this film's cameras per beat and scene lengths), the audio warp, the stage library of this folder
// and the film's own stage (its scenes and the closing of the function).
const lean = (src) => src.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).join('\n');
export function stageScriptOf(ownStage, { keys, dur }) {
  const LIB = lean(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = lean(readFileSync(ownStage, 'utf8'));
  const WARP = readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8');
  const C = { W, H, PL, ZT, CAV, CORE, HOLE, GATE, RUN, SPRUE, SLIDE, PIN_A, PIN_TAN, PINS, OPEN, EJ_STROKE, BAFFLE, HOT, COOL_A, COOL_B, SMED, SMED_H, LEAD, PM_RANGE, COST, SHOT, SHOT_G, RUNNER_PCT, DRAFT, KEYS: keys, dur };
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst W = ${W}, H = ${H};\n`;
  const RUNJ = ['timeline.mjs', 'player-runtime.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${WARP}\n${RUNJ}`);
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
.fp-steel{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-band{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-heat{fill:var(--anatomy-mid)}
.fp-plate{fill:var(--anatomy-shade-1);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-water{fill:var(--anatomy-shade-1)}
.fp-melt{fill:color-mix(in srgb,var(--anatomy-hi) 46%,var(--anatomy-card));stroke:none}
.fp-solid{fill:color-mix(in srgb,var(--anatomy-hi) 80%,var(--anatomy-card));stroke:none}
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
.fp-flow{fill:none;stroke:var(--anatomy-shade-0);stroke-width:1.8;vector-effect:non-scaling-stroke}
.fp-glow{fill:var(--fp-accent);fill-opacity:.32;stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-zone{fill:var(--fp-accent);fill-opacity:.32;stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
[data-cue][data-on] .fp-steel,[data-cue][data-on] .fp-band{stroke:var(--fp-accent);stroke-width:1.4}
[data-cue][data-on] .fp-band,[data-cue][data-on] .fp-water,[data-cue][data-on] .fp-plate{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-heat{fill:var(--fp-accent)}
[data-cue][data-on] .fp-cutline{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-bore{stroke:var(--fp-accent);stroke-width:1}
[data-cue][data-on] .fp-melt{fill:color-mix(in srgb,var(--fp-accent) 55%,var(--anatomy-card))}
[data-cue][data-on] .fp-solid{fill:color-mix(in srgb,var(--fp-accent) 85%,var(--anatomy-card))}
.fp-svg [data-cue][data-on] .fp-inv{fill:var(--fp-on-accent)}
.fp-svg .fp-acc{fill:var(--fp-accent)}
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
