// Dev tool, not shipped. The shared room of the SPC films of the family eng.quality.spc (film split, 11 Dec 2026): the
// model, the world, the camera helper, the stage-space groups, the styles and the page builder. The old film (id
// eng.quality.spc) served three lessons; the head lesson keeps the id with a trimmed film, the tampering lesson has its
// own film (films/eng.spc.tampering) and the chart-choice lesson became a text lesson with a picture.
//
// A CNC lathe turning shafts (base cabinet with a chip drawer, enclosure with window, control panel with the offset
// readout and a signal tower), a measuring bench with a micrometer, a tray of shafts and a quarantine crate, an SPC board
// on a stand, and a funnel on a table over a paper target with marbles. The charts sit in stage space over the drawing
// and are labelled "voorbeeld".
//
// The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineFilm, auditReport, resolveFilm, allLessons } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';

export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the lessons (the build fails if a
// value drifts); the {n:...} numbers are then checked against the Dutch lesson
// text by defineFilm. Sources as in the lessons: Shewhart's X-bar and R chart
// with the table constant A2 = 0,577 for n = 5 (and D4 = 2,114 for the R chart,
// ASTM / AIAG SPC tables), the Western Electric style run rules as the lesson
// words them, the funnel experiment (Deming, Out of the Crisis, 1986: rule 2
// doubles the variance) and the p chart limits p̄ ± 3·√(p̄(1 − p̄)/n).
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
// spc: Ø20 ±0,05, n = 5, grand mean 20,000, R̄ 0,020, A2 0,577 → 19,9885–20,0115
const NOM = 20;
const TOL = 0.05;
const A2 = 0.577;
const D4 = 2.114;
const RBAR = 0.02;
const UCL = NOM + A2 * RBAR;
const LCL = NOM - A2 * RBAR;
assert(near(UCL, 20.0115, 0.00005) && near(LCL, 19.9885, 0.00005), 'limits 19,9885 to 20,0115');
assert(UCL < NOM + TOL && LCL > NOM - TOL, 'the control limits sit far inside the spec limits');
// the means from 10:00 to 16:00: seven rising in a row, all inside the limits
const MEANS = [20.002, 20.004, 20.005, 20.006, 20.008, 20.009, 20.011];
assert(MEANS.length === 7 && MEANS.every((m, i) => i === 0 || m > MEANS[i - 1]), 'seven rising in a row');
assert(MEANS.every((m) => m < UCL && m > LCL), 'all inside the control limits');
assert(MEANS.every((m) => m > NOM), 'and all on one side of the centre line');
// four earlier, quiet hours (06:00 to 09:00), then the seven; ranges around R̄
const EARLY = [19.999, 20.002, 19.998, 20.001];
const RANGES = [0.019, 0.023, 0.017, 0.021, 0.02, 0.018, 0.024, 0.019, 0.022, 0.02, 0.021];
assert(RANGES.length === EARLY.length + MEANS.length && RANGES.every((r) => r < D4 * RBAR), 'ranges inside the R chart');
// tampering: σ × √2 → +41 %; variance × 2; take it away → 1 − 1/√2 = 29 %, roughly 30 %
assert(Math.round((Math.SQRT2 - 1) * 100) === 41, '+41 %');
assert(Math.round((1 - 1 / Math.SQRT2) * 100) === 29, '−29 %');
// a seeded normal series, the same for every build
function series(seed, n) {
  let s = seed >>> 0;
  const u = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
  const out = [];
  while (out.length < n) {
    const a = u();
    const b = u();
    const r = Math.sqrt(-2 * Math.log(a));
    out.push(r * Math.cos(2 * Math.PI * b), r * Math.sin(2 * Math.PI * b));
  }
  return out.slice(0, n);
}
const sd = (xs) => { const m = xs.reduce((a, b) => a + b, 0) / xs.length; return Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (xs.length - 1)); };
// rule 1 (leave it) against rule 2 (move by the last miss), in two dimensions;
// a seed whose sample shows the theory well: the spread grows by 35–48 %
function funnelRun(seed, n) {
  const nx = series(seed, n);
  const ny = series(seed + 7, n);
  const still = nx.map((x, i) => [x, ny[i]]);
  const pos = [[0, 0]];
  const moved = [];
  for (let i = 0; i < n; i++) {
    const [px, py] = pos[i];
    const land = [px + nx[i], py + ny[i]];
    moved.push(land);
    pos.push([px - land[0], py - land[1]]);
  }
  return { still, moved, pos: pos.slice(0, n) };
}
const FUN_N = 36;
let FUNSEED = 1;
let FUN;
for (; FUNSEED < 400; FUNSEED++) {
  FUN = funnelRun(FUNSEED, FUN_N);
  const r = sd(FUN.moved.flat()) / sd(FUN.still.flat());
  const m = Math.hypot(...[0, 1].map((c) => FUN.still.reduce((a, p) => a + p[c], 0) / FUN_N));
  if (r > 1.35 && r < 1.48 && m < 0.2) break;
}
assert(FUNSEED < 400, 'a funnel seed that shows about +41 %');
// the chart of single parts: stable (left) and the same noise with an
// adjustment by the full deviation after every part (right)
const ZIG_N = 24;
let ZIGSEED = 1;
let ZIG;
for (; ZIGSEED < 400; ZIGSEED++) {
  const e = series(ZIGSEED + 1000, ZIG_N * 2);
  const stable = e.slice(0, ZIG_N);
  const noise = e.slice(ZIG_N);
  let off = 0;
  const tamp = noise.map((x) => { const y = off + x; off -= y; return y; });
  const r = sd(tamp) / sd(stable);
  if (r > 1.35 && r < 1.5 && Math.max(...stable.map(Math.abs)) < 2.2) { ZIG = { stable, tamp }; break; }
}
assert(ZIG, 'a single-parts series that shows tampering');
// charts: p chart at 1 % and n = 50 → LCL 0, UCL ≈ 5,2 %; two bad parts = 4 % stay inside
const pUcl = 0.01 + 3 * Math.sqrt((0.01 * 0.99) / 50);
assert(near(pUcl, 0.052, 0.0005) && 0.01 - 3 * Math.sqrt((0.01 * 0.99) / 50) < 0 && 2 / 50 < pUcl, 'p chart: 0 to 5,2 %, 4 % inside');
// four cavities, one part each per hour; cavity 3 drifts thin
const CAV = 4;
const THIN = 2; // index of cavity 3
assert(THIN + 1 === 3, 'cavity 3');

// ---------------------------------------------------------------- the world
// x to the right along the floor (lathe at -x, funnel table at +x), y toward
// the viewer, z up; the floor is z = 0. Units of about 5 mm.
const W = 640;
const H = 400;
const LZ = 72; // spindle centre height inside the lathe
const LY = -10;
const CHUCK = { x0: -302, x1: -293, r: 9 };
const SHAFT = { x0: -293, x1: -262, r: 2.4 };
const BT = 36; // bench top
const TRAY = { x: -132, y: -14, w: 38, d: 26, r: 0.6 };
const SHY = [-9.5, -4.8, 0, 4.8, 9.5].map((d) => TRAY.y + TRAY.d / 2 + d);
const SHX = [TRAY.x + 4, TRAY.x + TRAY.w - 4];
const CRATE = { x: -112, y: 24, w: 36, d: 22, r: 0.8 };
const CRATE_H = 18;
const BOARD = { x0: -22, x1: 98, y: -22, z0: 34, z1: 112 };
const FT = 34; // funnel table top
const TGT = [192, 4]; // target centre on the paper
const FUN_Z = 74; // funnel spout height
const C = {
  LZ, LY, CHUCK, SHAFT, BT, TRAY, SHY, SHX, CRATE, CRATE_H, BOARD, FT, TGT, FUN_Z,
  NOM, UCL, LCL, RBAR, D4, TOL, MEANS, EARLY, RANGES,
  FUN: { still: FUN.still.map((p) => p.map((v) => Math.round(v * 100) / 100)), moved: FUN.moved.map((p) => p.map((v) => Math.round(v * 100) / 100)), pos: FUN.pos.map((p) => p.map((v) => Math.round(v * 100) / 100)) },
  ZIG: { stable: ZIG.stable.map((v) => Math.round(v * 100) / 100), tamp: ZIG.tamp.map((v) => Math.round(v * 100) / 100) },
  PUCL: Math.round(pUcl * 1000) / 1000, CAV, THIN,
};

const FIT = [[-336, -44, 0], [236, 40, 0], [-336, -44, 120], [236, -40, 100], [-336, 48, 0], [236, 48, 0]];
const P = k.fitProjection(FIT, W, H, { pad: 12, azimuth: 52, elevation: 30 });
const at = (p) => k.iso(p, P);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.4, steps = 1) => S(k.slabOf({ r: 0.6, ...plan }, z0, z1 - z0, P, steps, bevel), style);
const post = (cx, cy, r, z0, z1, style = {}, steps = 20) => S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, 0), style);
const alongX = (y, z, x0, x1, r, style = {}, steps) => S(G.disc(x0, x1, r, G.frameOf([0, y, z], X, Y, Z), P, steps ? { steps } : {}), style);
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const cue = (name, body) => `<g data-cue="${name}">${body}</g>`;
const seam = (plan, z, inset = 2) => L(k.sideSeam({ r: 0.6, ...plan }, z, P, inset), { tone: 'faint' });
const halo = (plan, z, pad = 2) => `<path class="iso-halo" d="${k.haloOf(plan, z, pad, P)}"/>`;
const screws = (plan, z, inset = 2.4) => Dt(k.corners(plan, inset).map(([x, y]) => at([x, y, z])), { size: 0.45 });
const faceY = (y, x0, x1, z0, z1) => k.pathOf([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]].map(at), true);
const card = (y, x0, x1, z0, z1, cls = 'sp-card') => `<path class="${cls}" d="${faceY(y, x0, x1, z0, z1)}"/>`;
const rules = (x0, y, z, lens, step = 1.6) => L(lens.map((len, i) => k.segment([x0, y, z - i * step], [x0 + len, y, z - i * step], P)).join(''), { tone: 'lo', free: true });
const feet = (plan, z = 3, r = 2.4) => k.corners(plan, 3).map(([x, y]) => post(x, y, r, 0, z, { tone: 'lo' }, 14)).join('');

// ---------------------------------------------------------------- the lathe
const BASE = { x: -334, y: -38, w: 124, d: 54, r: 1.2 };
const ENC = { x: -330, y: -36, w: 116, d: 48, r: 1 };
const ENC_F = ENC.y + ENC.d; // the enclosure's front face, y = 12
const WIN = { x0: -318, x1: -252, z0: 50, z1: 94 };
const latheBack = [
  halo(k.insetPlan(BASE, -3), 0, 2),
  feet(BASE),
  box(BASE, 3, 42, { tone: 'lo', inner: seam(BASE, 38, 3) + seam(BASE, 8, 3) }, 0.6, 2),
  // the chip drawer, its handle and the coolant tank's gauge
  card(BASE.y + BASE.d, -326, -262, 12, 32),
  box({ x: -302, y: BASE.y + BASE.d, w: 16, d: 1.6, r: 0.4 }, 26, 28.4, { tone: 'hi', crease: 'lo' }, 0, 1),
  card(BASE.y + BASE.d, -252, -232, 16, 30, 'sp-glass'),
  rules(-250, BASE.y + BASE.d, 26, [8, 12, 6], 3),
  // the enclosure: drawn whole, its window shows the inside drawn over it
  box(ENC, 42, 102, { inner: seam(ENC, 98, 3) + seam(ENC, 46, 3) }, 0.6, 2),
  screws(ENC, 102, 3),
  `<path class="sp-cave" d="${faceY(ENC_F, WIN.x0, WIN.x1, WIN.z0, WIN.z1)}"/>`,
].join('');
// inside, seen through the window: the headstock, the chuck with its jaws, the
// shaft, the turret with the insert, the coolant nozzle and the chip pan
const IN_Y = ENC_F - 0.4;
const latheInside = [
  box({ x: -318, y: -26, w: 14, d: 30, r: 0.6 }, 50, 92, { tone: 'lo' }, 0.4, 1),
  alongX(LY, LZ, -304, CHUCK.x0, 11.4, { tone: 'lo' }, 28),
  g('chuck', alongX(LY, LZ, CHUCK.x0, CHUCK.x1, CHUCK.r, { tone: 'mid', crease: 'lo' }, 28)
    + [0, 1, 2].map((i) => {
      const a = Math.PI / 2 + (i * 2 * Math.PI) / 3;
      const cy = LY + Math.cos(a) * 5.6;
      const cz = LZ + Math.sin(a) * 5.6;
      return box({ x: CHUCK.x1, y: cy - 1.4, w: 3, d: 2.8, r: 0.3 }, cz - 1.6, cz + 1.6, { tone: 'hi', crease: 'lo' }, 0, 1);
    }).join('')),
  g('shaftIn', alongX(LY, LZ, CHUCK.x1 + 3, SHAFT.x1, SHAFT.r, { tone: 'hi', crease: 'lo' }, 20)
    + L(G.arcOf(G.frameOf([0, LY, LZ], X, Y, Z), SHAFT.x1 - 9, SHAFT.r, P), { tone: 'lo' })),
  // the turret on its slide
  box({ x: -278, y: -30, w: 22, d: 10, r: 0.6 }, 54, 60, { tone: 'lo' }, 0.3, 1),
  box({ x: -276, y: -28, w: 18, d: 12, r: 1 }, 60, 70, {}, 0.4, 1),
  box({ x: -270, y: -16, w: 6, d: 4, r: 0.3 }, 63, 69, { tone: 'lo' }, 0, 1),
  cue('insert', g('insert', box({ x: -268.5, y: -12.6, w: 3, d: 2.4, r: 0.2 }, 66, 69, { tone: 'hi', crease: 'lo' }, 0, 1))),
  k.wireSvg(at([-284, -28, 92]), at([-266, -12, 74]), { via: [at([-284, -20, 88])], tone: 'mid', size: 0.8, ends: 'both' }),
  g('chips', ''),
].join('');
// the window frame and glass, the door handle, the panel and the tower
const latheFront = [
  `<path class="sp-glass" d="${faceY(IN_Y, WIN.x0, WIN.x1, WIN.z0, WIN.z1)}"/>`,
  L(k.pathOf([[WIN.x0, ENC_F, WIN.z0], [WIN.x1, ENC_F, WIN.z0], [WIN.x1, ENC_F, WIN.z1], [WIN.x0, ENC_F, WIN.z1]].map(at), true), { tone: 'mid' }),
  L(k.pathOf([[WIN.x0 - 3, ENC_F, WIN.z0 - 3], [WIN.x1 + 3, ENC_F, WIN.z0 - 3], [WIN.x1 + 3, ENC_F, WIN.z1 + 3], [WIN.x0 - 3, ENC_F, WIN.z1 + 3]].map(at), true), { tone: 'faint' }),
  Dt([[WIN.x0 - 1.5, ENC_F, WIN.z0 - 1.5], [WIN.x1 + 1.5, ENC_F, WIN.z0 - 1.5], [WIN.x0 - 1.5, ENC_F, WIN.z1 + 1.5], [WIN.x1 + 1.5, ENC_F, WIN.z1 + 1.5]].map(at), { size: 0.45 }),
  box({ x: -246, y: ENC_F, w: 3, d: 3, r: 0.6 }, 58, 86, { tone: 'hi', crease: 'lo' }, 0, 1),
  // a label plate under the window
  card(ENC_F, -300, -270, 44.5, 48.5),
  rules(-298, ENC_F, 47.6, [16, 22], 1.6),
].join('');
const PANEL = { x: -230, y: 4, w: 16, d: 12, r: 0.8 };
const latheSide = cue('panel', [
  box({ x: -224, y: 6, w: 4, d: 4, r: 0.4 }, 102, 106, { tone: 'lo' }, 0, 1),
  box(PANEL, 52, 96, { inner: seam(PANEL, 92, 2) }, 0.4, 1),
  card(PANEL.y + PANEL.d, PANEL.x + 2, PANEL.x + PANEL.w - 2, 74, 92, 'sp-screen'),
  g('panelTxt', ''),
  ...[0, 1, 2].map((r) => [0, 1, 2].map((c) => card(PANEL.y + PANEL.d, PANEL.x + 2.4 + c * 4, PANEL.x + 5.4 + c * 4, 66 - r * 4, 68.6 - r * 4)).join('')),
  post(PANEL.x + PANEL.w - 4, PANEL.y + PANEL.d - 3, 1.8, 96, 97.6, { tone: 'hi', crease: 'lo' }, 14),
].join(''));
const TOWER = [-322, -14];
const tower = post(TOWER[0], TOWER[1], 2.6, 102, 106, { tone: 'lo' }, 16)
  + [0, 1, 2].map((i) => g('lamp' + i, post(TOWER[0], TOWER[1], 2.2, 106 + i * 4, 110 + i * 4, { crease: 'lo' }, 16))).join('')
  + post(TOWER[0], TOWER[1], 2.4, 118, 119, {}, 16);

// ---------------------------------------------------------------- the bench
const BENCH = { x: -184, y: -32, w: 128, d: 54, r: 1.5 };
const bench = [
  halo(k.insetPlan(BENCH, -3), 0, 2),
  ...k.corners(BENCH, 5).map(([x, y]) => box({ x: x - 2, y: y - 2, w: 4, d: 4, r: 0.4 }, 0, BT - 5, { tone: 'lo' }, 0.2, 1)),
  box({ x: BENCH.x + 4, y: BENCH.y + 4, w: BENCH.w - 8, d: BENCH.d - 8, r: 0.6 }, 8, 10, { tone: 'lo', crease: 'none' }, 0, 1),
  box(BENCH, BT - 5, BT, { inner: seam(BENCH, BT - 2.5, 3) }, 0.5, 3),
  L(k.planOutline(k.insetPlan(BENCH, 3), BT, P, 3), { tone: 'faint' }),
  screws(BENCH, BT, 3),
].join('');
// the micrometer on its stand: a C-frame in the xz plane, anvil left, spindle,
// sleeve with its scale and the knurled thimble right
const MIC = { x: -172, y: -14, z: BT + 6 };
const micro = (() => {
  const st = { x: MIC.x - 4, y: MIC.y - 6, w: 30, d: 12, r: 1 };
  let out = box(st, BT, BT + 4, { tone: 'lo' }, 0.4, 2) + screws(st, BT + 4, 1.6);
  out += box({ x: MIC.x + 10, y: MIC.y - 3, w: 8, d: 6, r: 0.5 }, BT + 4, MIC.z + 6, {}, 0.3, 1);
  const fr = (x0, x1, z0, z1) => box({ x: x0, y: MIC.y - 1.6, w: x1 - x0, d: 3.2, r: 0.4 }, z0, z1, { tone: 'hi', crease: 'lo' }, 0.2, 1);
  out += fr(MIC.x, MIC.x + 4, MIC.z + 6, MIC.z + 24) + fr(MIC.x, MIC.x + 30, MIC.z + 6, MIC.z + 10) + fr(MIC.x + 26, MIC.x + 30, MIC.z + 6, MIC.z + 24);
  // the anvil and the spindle along x at the top
  out += alongX(MIC.y, MIC.z + 20, MIC.x + 4, MIC.x + 7, 1.4, { tone: 'hi', crease: 'lo' }, 14);
  out += g('spindle', alongX(MIC.y, MIC.z + 20, MIC.x + 15, MIC.x + 26, 1.4, { tone: 'hi', crease: 'lo' }, 14));
  const sl = G.frameOf([0, MIC.y, MIC.z + 20], X, Y, Z);
  out += alongX(MIC.y, MIC.z + 20, MIC.x + 30, MIC.x + 40, 2.6, {}, 18) + L(k.segment([MIC.x + 30.5, MIC.y + 2.6, MIC.z + 20.8], [MIC.x + 39.5, MIC.y + 2.6, MIC.z + 20.8], P), { tone: 'lo' });
  out += alongX(MIC.y, MIC.z + 20, MIC.x + 40, MIC.x + 50, 3.4, { tone: 'hi', crease: 'lo' }, 22);
  out += L([0, 1, 2, 3, 4, 5].map((i) => G.arcOf(sl, MIC.x + 44 + i * 1.1, 3.42, P)).join(''), { tone: 'faint' });
  out += alongX(MIC.y, MIC.z + 20, MIC.x + 50, MIC.x + 54, 2, {}, 16);
  return out;
})();
const tray = box(TRAY, BT, BT + 2, { tone: 'lo' }, 0.3, 2)
  + L(k.planOutline(k.insetPlan(TRAY, 1.6), BT + 2, P, 2), { tone: 'faint' })
  + [0, 1, 2, 3, 4].map((i) => g('sh' + i, alongX(SHY[i], BT + 4.4, SHX[0], SHX[1], 2.2, { tone: 'hi', crease: 'lo' }, 18))).join('');
const inserts = (() => {
  const b = { x: -84, y: -26, w: 16, d: 12, r: 0.6 };
  return box(b, BT, BT + 4, { tone: 'lo' }, 0.3, 1) + box(k.insetPlan(b, 1), BT + 4, BT + 5, { tone: 'hi', crease: 'lo' }, 0.2, 1)
    + L([0, 1, 2].map((i) => k.lineOnTop([b.x + 3, b.y + 3 + i * 3], [b.x + 3 + [9, 6, 8][i], b.y + 3 + i * 3], BT + 5, P)).join(''), { tone: 'lo', free: true });
})();
// the quarantine crate on the floor, its slats, its red tag and the suspect shafts
const crate = (() => {
  const c = CRATE;
  let out = halo(k.insetPlan(c, -2), 0, 2) + box(c, 0, CRATE_H, { tone: 'lo', inner: seam(c, 6, 2) + seam(c, 12, 2) }, 0.4, 2);
  out += L(k.planOutline(k.insetPlan(c, 1.4), CRATE_H, P, 2), { tone: 'mid' });
  out += `<path class="sp-cave" d="${k.pathOf(k.roundedPlan(k.insetPlan(c, 1.6), 2).map(([x, y]) => at([x, y, CRATE_H])), true)}"/>`;
  out += g('crateIn', '');
  out += g('tag', `<path class="sp-tag" d="${faceY(c.y + c.d + 0.2, c.x + 22, c.x + 32, 5, 13)}"/>` + rules(c.x + 23.5, c.y + c.d + 0.3, 10.4, [6, 4], 2));
  return out;
})();

// ---------------------------------------------------------------- the SPC board
const B = BOARD;
const BF = B.y + 3; // the board's face
const board = [
  ...[B.x0 + 4, B.x1 - 4].map((x) => halo({ x: x - 4, y: B.y - 10, w: 8, d: 24, r: 2 }, 0, 1.5)
    + box({ x: x - 3, y: B.y - 10, w: 6, d: 24, r: 1 }, 0, 3, { tone: 'lo' }, 0.4, 1)
    + box({ x: x - 1.6, y: B.y - 0.6, w: 3.2, d: 3.2, r: 0.4 }, 3, B.z1, {}, 0.2, 1)).join(''),
  box({ x: B.x0, y: B.y, w: B.x1 - B.x0, d: 3, r: 0.6 }, B.z0, B.z1, { tone: 'lo' }, 0.4, 1),
  card(BF + 0.05, B.x0 + 2.4, B.x1 - 2.4, B.z0 + 2.4, B.z1 - 2.4, 'sp-white'),
  // the chart drawn on the board: two frames, the limits and its points (drawn live)
  L(k.pathOf([[B.x0 + 8, BF + 0.1, 104], [B.x0 + 8, BF + 0.1, 66], [B.x0 + 76, BF + 0.1, 66]].map(at)) + k.pathOf([[B.x0 + 8, BF + 0.1, 60], [B.x0 + 8, BF + 0.1, 42], [B.x0 + 76, BF + 0.1, 42]].map(at)), { tone: 'mid', free: true }),
  L([96, 85, 74].map((z) => k.segment([B.x0 + 9, BF + 0.1, z], [B.x0 + 76, BF + 0.1, z], P)).join('') + k.segment([B.x0 + 9, BF + 0.1, 52], [B.x0 + 76, BF + 0.1, 52], P), { tone: 'faint', free: true }),
  g('boardPts', ''),
  // the reaction plan pinned at the right
  cue('plan', card(BF + 0.15, B.x1 - 32, B.x1 - 8, 52, 100, 'sp-paper') + rules(B.x1 - 29, BF + 0.2, 95, [14, 18, 10, 16, 12, 17, 9, 15, 11], 4.4)
    + Dt([at([B.x1 - 20, BF + 0.3, 98.4])], { size: 0.6, tone: 'hi' })),
  // the pen tray
  box({ x: B.x0 + 10, y: B.y + 3, w: 60, d: 4, r: 0.4 }, B.z0 - 1, B.z0 + 1.4, {}, 0.2, 1),
  alongX(B.y + 5, B.z0 + 2.4, B.x0 + 20, B.x0 + 34, 1, { tone: 'hi', crease: 'lo' }, 10),
].join('');

// ---------------------------------------------------------------- the funnel table
const TBL = { x: 134, y: -30, w: 100, d: 66, r: 1.5 };
const SHEET = { x: TGT[0] - 30, y: TGT[1] - 22, w: 60, d: 44, r: 0.4 };
const table = [
  halo(k.insetPlan(TBL, -3), 0, 2),
  ...k.corners(TBL, 5).map(([x, y]) => box({ x: x - 2, y: y - 2, w: 4, d: 4, r: 0.4 }, 0, FT - 4, { tone: 'lo' }, 0.2, 1)),
  box(TBL, FT - 4, FT, { inner: seam(TBL, FT - 2, 3) }, 0.5, 3),
  screws(TBL, FT, 3),
  box(SHEET, FT, FT + 0.4, { tone: 'hi', crease: 'none' }, 0, 1),
  L(k.lineOnTop([SHEET.x + 3, TGT[1]], [SHEET.x + SHEET.w - 3, TGT[1]], FT + 0.4, P) + k.lineOnTop([TGT[0], SHEET.y + 3], [TGT[0], SHEET.y + SHEET.d - 3], FT + 0.4, P), { tone: 'faint' }),
  L([6, 12, 18].map((r) => k.ring(TGT[0], TGT[1], r, FT + 0.4, P, 40)).join(''), { tone: 'faint' }),
  Dt([at([TGT[0], TGT[1], FT + 0.4])], { size: 0.7, tone: 'hi' }),
  g('marbles', ''),
  // the stand: base, post, the arm the funnel slides on
  box({ x: 144, y: -26, w: 16, d: 14, r: 1 }, FT, FT + 3, { tone: 'lo' }, 0.3, 1),
  post(152, -19, 1.8, FT + 3, FUN_Z + 24, { crease: 'none' }, 14),
  box({ x: 150, y: -21, w: 4, d: 4, r: 0.4 }, FUN_Z + 18, FUN_Z + 22, { tone: 'hi', crease: 'lo' }, 0, 1),
  box({ x: 154, y: -20, w: 56, d: 2, r: 0.3 }, FUN_Z + 19, FUN_Z + 21, {}, 0, 1),
  // the marble cup at the stand's foot
  post(166, -22, 4, FT, FT + 4, { tone: 'lo' }, 18) + L(k.ring(166, -22, 3, FT + 4, P, 18), { tone: 'mid' }),
].join('');
// the funnel hangs from a clamp on the arm; it moves (translate) in x and y
const FUNF = G.frameOf([TGT[0], TGT[1], FUN_Z], Z, X, Y);
const funnel = cue('funnel', g('funnel', [
  box({ x: TGT[0] - 2, y: -21, w: 4, d: 4, r: 0.4 }, FUN_Z + 17, FUN_Z + 23, { tone: 'lo' }, 0, 1),
  box({ x: TGT[0] - 0.8, y: -19, w: 1.6, d: 19 + TGT[1], r: 0.2 }, FUN_Z + 18, FUN_Z + 19.4, { tone: 'lo' }, 0, 1),
  S(G.solidOf([[0, 1.1], [6, 1.1], [7, 1.6], [16, 9]], FUNF, P), { tone: 'hi', crease: 'lo' }),
  `<path class="sp-cave" d="${k.pathOf(k.circleRing(TGT[0], TGT[1], 8.2, 32).map(([x, y]) => at([x, y, FUN_Z + 16])), true)}"/>`,
].join('')));

// ---------------------------------------------------------------- HUD (stage space, over the camera)
const hud = [
  g('xr', g('xrIn', '') + cue('limits', g('xrLim', '')), ' data-cue="chart"'),
  g('xbar', '', ' data-cue="xbar"'),
  g('rules', ''),
  g('zig', '', ' data-cue="zig"'),
  g('saw', '', ' data-cue="saw"'),
  g('meter', ''),
  g('ins', ''),
  g('xtra', cue('shewhart', g('xA', '')) + cue('sigma3', g('xB', '')) + cue('specs', g('xC', '')) + cue('trade', g('xD', '')) + cue('ask', g('xE', '')) + cue('drift', g('xF', '')) + cue('plist', g('xG', '')) + cue('stream', g('xH', '')) + cue('rules3', g('xI', ''))),
].join('');

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('lathe', latheBack + cue('lathe', latheInside) + latheFront + latheSide + tower),
  g('bench', bench + cue('mic', micro) + cue('sample', tray) + inserts),
  cue('crate', crate),
  cue('board', board),
  g('funTable', table + funnel),
].join('');

// Static paths written with relative line-tos (the helper from the measuring
// film): the same points, about a third fewer bytes. Only M, L and Z paths at
// one decimal are rewritten, and each rewrite is read back to prove it exact.
function compactPath(d) {
  const tok = d.match(/[MLZ]|-?\d*\.?\d+/g);
  const n = (v) => { const a = Math.abs(v); const t = `${Math.floor(a / 10)}${a % 10 ? `.${a % 10}` : ''}`.replace(/^0\./, '.'); return (v < 0 ? '-' : '') + t; };
  let out = '';
  let cmd = '';
  let cur = [0, 0];
  let start = [0, 0];
  let last = '';
  const put = (c, nums) => {
    let s = c === last && c === 'l' ? '' : c;
    for (const v of nums) { const t = n(v); s += (s && !/[MlZ]$/.test(s) && t[0] !== '-' ? ' ' : '') + t; }
    if (!/^[MlZ]/.test(s) && out && !/[MlZ]$/.test(out) && s[0] !== '-') out += ' ';
    out += s;
    last = c;
  };
  for (let i = 0; i < tok.length;) {
    if (/[MLZ]/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') { put('Z', []); cur = start; } continue; }
    const p = [Math.round(Number(tok[i]) * 10), Math.round(Number(tok[i + 1]) * 10)];
    i += 2;
    if (cmd === 'M') { put('M', p); cur = p; start = p; cmd = 'L'; } else { put('l', [p[0] - cur[0], p[1] - cur[1]]); cur = p; }
  }
  return out;
}
function pointsOf(d) {
  const tok = d.match(/[MLZlz]|-?\d*\.?\d+/g);
  const out = [];
  let cmd = '';
  let cur = [0, 0];
  let start = [0, 0];
  for (let i = 0; i < tok.length;) {
    if (/[MLZlz]/.test(tok[i])) { cmd = tok[i++]; if (/[Zz]/.test(cmd)) { out.push('Z'); cur = start; } continue; }
    const v = [Math.round(Number(tok[i]) * 10), Math.round(Number(tok[i + 1]) * 10)];
    i += 2;
    cur = cmd === 'l' ? [cur[0] + v[0], cur[1] + v[1]] : v;
    if (cmd === 'M') { start = cur; cmd = 'L'; out.push('M'); }
    out.push(cur.join());
  }
  return out.join(' ');
}
const compact = (html) => html.replace(/ d="([MLZ\d.\s-]+)"/g, (m, d) => {
  if (/\.\d\d/.test(d)) return m;
  const c = compactPath(d);
  if (pointsOf(c) !== pointsOf(d)) throw new Error(`compactPath changed a path: ${d.slice(0, 60)}`);
  return ` d="${c}"`;
});
const svg = compact(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`);

// ---------------------------------------------------------------- cameras (one move per scene)
// cam(p, w, sx): world point p lands at stage x sx (default the centre) in a view w wide
const cam = (p, w, sx = W / 2) => { const [x, y] = at(p); return [Math.round((x + (W / 2 - sx) * (w / W)) * 10) / 10, Math.round(y * 10) / 10, w]; };


export const FILM_CAMS = { cam };
export { P, W, H, C, at, g, cue, near, assert, svg, HERE };

// ---------------------------------------------------------------- page script and styles
const lean = (src) => src.replace(/^[ \t]*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '');
const latheSource = lean(readFileSync(join(SKILL, 'kit/lathe.mjs'), 'utf8').replace(/^import .*$/m, '').replace(/^export /gm, ''));
const latheScript = `const G = (() => {${latheSource}\nreturn { viewOf, scaleOf, frameOf, pointOf, radialOf, solidOf, prismOf, disc, sphereOf, arcOf, dot3, add3, sub3, mul3 };})();\n`;
// The stage script: the anatomy kit, the lathe module, a preamble (P, C, CAM, W, H), the stage library, the film's own stage
// (which closes the function the library opens) and the beat warp.
function stageScriptOf(ownStage, { cams, dur }) {
  C.dur = dur;
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(cams)};\nconst W = ${W}, H = ${H};\n`;
  return kitScript() + '\n' + latheScript + preamble + lean(readFileSync(join(HERE, 'stage-lib.js'), 'utf8')) + '\n' + lean(readFileSync(ownStage, 'utf8'))
    + '\n;\n' + readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8');
}

export const css = `
.sp-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.sp-card{fill:var(--anatomy-shade-2);stroke:var(--anatomy-lo);stroke-width:.5}
.sp-screen{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.6}
.sp-glass{fill:var(--anatomy-shade-1);fill-opacity:.28;stroke:var(--anatomy-lo);stroke-width:.6}
.sp-cave{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.5}
.sp-white{fill:var(--anatomy-top);stroke:var(--anatomy-lo);stroke-width:.6}
.sp-paper{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:.6}
.sp-tag{fill:var(--fp-accent);stroke:none}
.sp-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.sp-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.sp-big{fill:var(--anatomy-strong);font-family:var(--anatomy-mono);font-weight:700}
.sp-mono{fill:var(--anatomy-text);font-family:var(--anatomy-mono);font-weight:500}
.sp-axis{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2}
.sp-grid{fill:none;stroke:var(--fp-hair);stroke-width:1}
.sp-lim{fill:none;stroke:var(--anatomy-mid);stroke-width:1.4;stroke-dasharray:6 4}
.sp-line{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sp-dot{fill:var(--anatomy-hi)}
.sp-hollow{fill:var(--anatomy-shade-0);stroke:var(--anatomy-hi);stroke-width:1.6}
.sp-acc{fill:var(--fp-accent);stroke:none}
.sp-accl{fill:none;stroke:var(--fp-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.sp-accf{fill:color-mix(in srgb,var(--fp-accent) 18%,transparent);stroke:var(--fp-accent);stroke-width:1.4}
.sp-band{fill:color-mix(in srgb,var(--anatomy-mid) 16%,transparent);stroke:none}
.sp-marble{fill:var(--anatomy-hi);stroke:var(--anatomy-shade-0);stroke-width:.5}
.sp-marble[data-new]{fill:var(--fp-accent)}
.sp-ink{stroke:var(--anatomy-hi);stroke-width:.9;fill:none;stroke-linecap:round}
.sp-inkdot{fill:var(--anatomy-hi)}
.fp-meter{fill:var(--anatomy-mid)}
.fp-meter[data-top]{fill:var(--fp-accent)}
.sp-on{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
[data-lit] .iso-fill,[data-lit] .iso-top,[data-lit] .iso-shade{fill:var(--fp-accent)}
[data-cue][data-on] .sp-line{stroke:var(--fp-accent);stroke-width:2.6}
[data-cue][data-on] .sp-lim{stroke:var(--fp-accent);stroke-width:2}
[data-cue][data-on] .sp-big{fill:var(--fp-accent-text)}
[data-cue][data-on] .sp-paper{stroke:var(--fp-accent);stroke-width:1.2}
[data-cue][data-on] .sp-white{stroke:var(--fp-accent);stroke-width:1.2}
`;

// the scene lengths follow the spoken lines (never shorter than the captions need); each beat's still sits late in its share
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
export async function buildFilm(spec, { cams, stage, label, audit = false }) {
  spec.scenes.forEach((s) => {
    const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
    const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
    s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
  });
  const resolved = resolveFilm(spec, await allLessons());
  resolved.scenes.forEach((rs, si) => {
    const st = beatStarts(rs, 'nl');
    spec.scenes[si].beats.forEach((b, bi) => {
      const a0 = st[bi] / rs.dur;
      const a1 = bi + 1 < st.length ? st[bi + 1] / rs.dur : 1;
      b.still = Math.round((a0 + 0.86 * (a1 - a0)) * 1000) / 1000;
    });
  });
  const script = stageScriptOf(stage, { cams, dur: spec.scenes.map((s) => s.dur) });
  const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });
  if (audit) {
    console.log(auditReport(data));
    const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
    if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
    console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  }
  return data;
}
