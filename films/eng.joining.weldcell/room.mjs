// Dev tool, not shipped. The room of the welding-cell films: the cell of the figure eng.joining.cell (same layout, same
// numbers): a six-axis robot on a pedestal, a two-station turntable positioner with a welding screen and a fixture on
// each half, the power source and wire drum, a torch cleaning station, a fume hood, the fence with a light curtain at the
// loading side, the controller with its teach pendant outside, and the operator at the loading side. The robot arm, the
// stations, the screen, the arc and the fumes are drawn per frame by the stage; the charts (the cycle timeline, seam
// finding, the beam and its shrinkage) are cards in stage space over it. Film split (11 Dec 2026, plan
// docs/superpowers/plans/2026-12-11-film-split-design.md): the old family film "De lasrobotcel" is split into one film
// per lesson, and its page is retired (it had no video). This room keeps the model (asserted against the worked examples
// of the lessons), the static drawing and the HUD pieces; stage-lib.js keeps the stage library; the films
// eng.joining.weldcell and eng.joining.fixturing import both and compose their own scenes. The kit comes from the
// anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
const A = await import(pathToFileURL(join(SKILL, 'kit/audit.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the lessons (the build fails if a value drifts). The captions' {n:...}
// numbers are then checked against the Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
// weldcell (example): weld 6 min, load 4 min, table turn 0,3 min
const CELL = { weld: 6, load: 4, turn: 0.3 };
CELL.one = CELL.weld + CELL.load;
CELL.two = Math.max(CELL.weld, CELL.load) + CELL.turn;
CELL.perOne = 60 / CELL.one;
CELL.perTwo = Math.round((60 / CELL.two) * 10) / 10;
CELL.gain = Math.round((60 / CELL.two / CELL.perOne - 1) * 100);
assert(CELL.one === 10 && near(CELL.perOne, 6), 'one station: 6 + 4 = 10 min, 6 per hour');
assert(near(CELL.two, 6.3) && near(CELL.perTwo, 9.5), 'two stations: 6 + 0,3 = 6,3 min, 9,5 per hour');
assert(CELL.gain === 59, 'about 59 % more output');
assert(near(Math.max(CELL.weld, 8) + CELL.turn, 8.3), 'loading (8 min) longer than welding: loading sets the cycle, the robot waits');
// fixturing: the seam within half the wire diameter; the beam
const SEAM = { wire: 1.2 };
SEAM.tol = SEAM.wire / 2;
assert(near(SEAM.tol, 0.6), '1,2 mm wire: ±0,6 mm');
const BEAM = { len: 2, welds: 6, short: 3, after: 1 };
BEAM.perWeld = BEAM.short / BEAM.welds;
assert(near(BEAM.perWeld, 0.5), '3 mm / 6 welds = 0,5 mm per weld');
// ---------------------------------------------------------------- the world (units of 10 mm, z up, +y toward the loading side)
const W = 640;
const H = 400;
const FLOOR = { x: -134, y: -92, w: 230, d: 184, r: 3 };
const FX = 88; const FB = -84; const FS = -35; const FH = 124; // fence sides, back, side post, height
const TC = [0, 22]; // turntable centre; the front fence line runs through it
const TR = 48;
const TZ = 64;
const PED = [0, -58];
const SH_Z = 58;
const LINK = [56, 52];
const TOOL = 18;
const HOME = [0, -30, 112];
const CUR_Y = TC[1] + TR + 10;
const LC = [-TR - 16, TR + 16];
const CAB = { x: -124, y: -62, w: 24, d: 30, r: 1 };
const CAB_H = 92;
const PS = { x: -80, y: -78, w: 22, d: 30, r: 1 };
const PS_H = 64;
const DRUM = [-40, -70];
const CLEAN = [42, -72];
const CART = { x: -116, y: 64, w: 38, d: 22, r: 1 };
const OP = [-24, CUR_Y + 9];
const FUME = [70, -78];
const FIXT = { u: [-30, 30], v: [-36, -4], h: 2 };
const BARS = [[-27, 27, -33, -29], [-27, 27, -11, -7], [-27, -23, -29, -11], [23, 27, -29, -11], [-2, 2, -29, -11]];
const BAR_H = 4;
const JOINTS = [[[-27, -29], [-23, -29]], [[-2, -29], [2, -29]], [[23, -29], [27, -29]], [[23, -11], [27, -11]], [[-2, -11], [2, -11]], [[-27, -11], [-23, -11]]];
const CLAMPS = [[-15, -36], [15, -36], [-15, -4], [15, -4]];

const FIT = [...k.boxCorners(FLOOR, -3, 0), [-FX, FB, FH], [FX, FB, FH], [-FX, TC[1], FH], [FX, TC[1], FH], [CAB.x, CAB.y, CAB_H + 14]];
const P = k.fitProjection(FIT, W, H, { pad: 14, azimuth: 64, elevation: 34 });
const KS = G.scaleOf(P);
const at = (p) => k.iso(p, P);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const Y = [0, 1, 0];
const X = [1, 0, 0];
const Zv = [0, 0, 1];
const frameY = (o) => G.frameOf(o, Y, X, Zv);
const plan = (cx, cy, w, d, r) => ({ x: cx - w / 2, y: cy - d / 2, w, d, r });

// ---------------------------------------------------------------- recorder: true depth order for the static parts
const R = A.recorder(P, { order: [], spring: {} });
function put(name, ref, svg, shapes, { bias = 0, attrs = '', layer = 'back' } = {}) {
  return R.put({ name, at: ref, bias, svg, shapes, piece: '', move: [0, 0, 0], attrs, layer });
}
const S = (paths, style) => k.solidSvg(paths, style);
function box(name, p, z0, z1, style = {}, { steps = 2, bevel = 0, extra = '', inner = '', owner, ground, ...opts } = {}) {
  const shape = R.solid(A.slab(p, z0, z1 - z0, { name, owner, ground }, steps));
  const svg = S(k.slabOf(p, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
  return put(name, [p.x + p.w / 2, p.y + p.d / 2, (z0 + z1) / 2], svg, [shape], opts);
}
function post(name, cx, cy, r, z0, z1, style = {}, { steps = 24, bevel = 0, extra = '', inner = '', owner, ground, ...opts } = {}) {
  const shape = R.solid(A.cylinder(cx, cy, r, z0, z1 - z0, { name, owner, ground }));
  const svg = S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
  return put(name, [cx, cy, (z0 + z1) / 2], svg, [shape], opts);
}
function discAt(name, F, s0, s1, r, style = {}, { extra = '', inner = '', owner, steps, ...opts } = {}) {
  const shape = R.solid(A.disc(F, s0, s1, r, { name, owner }));
  const svg = S(G.disc(s0, s1, r, F, P, steps ? { steps } : {}), { tone: 'mid', ...style, inner }) + extra;
  return put(name, G.add3(F.o, G.mul3(F.a, (s0 + s1) / 2)), svg, [shape], opts);
}
const card = (pts) => `<path class="wf-card" d="${k.pathOf(pts.map(at), true)}"/>`;
const slots = (pts) => `<path class="wf-slot" d="${pts.map((q) => k.pathOf(q.map(at), true)).join('')}"/>`;
const cue = (c) => ` data-cue="${c}"`;

// ---------------------------------------------------------------- the floor
const halo = `<path class="iso-halo" d="${k.haloOf(k.insetPlan(FLOOR, -2), -3, 2, P)}"/>`;
{
  const anchors = k.corners(FLOOR, 7);
  const extra = L(k.planOutline(k.insetPlan(FLOOR, 3.5), 0, P, 3), { tone: 'faint' })
    + L(anchors.map(([x, y]) => k.ring(x, y, 2, 0, P, 14)).join(''), { tone: 'lo' })
    + Dt(anchors.map(([x, y]) => at([x, y, 0])), { size: 0.45 });
  box('floor.plate', FLOOR, -3, 0, { tone: 'lo' }, { steps: 3, bevel: 0.6, inner: L(k.sideSeam(FLOOR, -1.4, P, 3), { tone: 'faint' }), extra, layer: 'floor', ground: true });
}
{
  const tape = { x: LC[0] + 4, y: CUR_Y + 5, w: LC[1] - LC[0] - 8, d: 2.4, r: 0.4 };
  const hatch = [];
  for (let x = tape.x + 3; x < tape.x + tape.w - 2; x += 6) hatch.push(k.lineOnTop([x, tape.y], [x + 2.2, tape.y + tape.d], 0.4, P));
  box('floor.walkway', tape, 0, 0.4, { tone: 'mid', crease: 'none' }, { steps: 2, flat: true, extra: L(hatch.join(''), { tone: 'lo' }), layer: 'floor' });
}
box('floor.duct', { x: CAB.x + CAB.w, y: -47, w: PED[0] - 12.5 - (CAB.x + CAB.w), d: 6, r: 0.8 }, 0, 1.4, { tone: 'mid' }, { steps: 2, inner: L(k.lineOnTop([CAB.x + CAB.w, -44], [PED[0] - 12.5, -44], 1.4, P), { tone: 'faint' }), layer: 'floor' });
box('floor.duct-ps', { x: PS.x + PS.w + 2, y: -58, w: PED[0] - 16.5 - (PS.x + PS.w + 2), d: 5, r: 0.8 }, 0, 1.2, { tone: 'mid' }, { steps: 2, inner: L(k.lineOnTop([PS.x + PS.w + 2, -55.5], [PED[0] - 16.5, -55.5], 1.2, P), { tone: 'faint' }), layer: 'floor' });

// ---------------------------------------------------------------- the fence (the posts carry the curtain cue too: fence and light curtain guard together)
const postsAt = [];
for (const x of [-FX, 0, FX]) postsAt.push([x, FB]);
for (const y of [FS, TC[1]]) for (const x of [-FX, FX]) postsAt.push([x, y]);
for (const [x, y] of postsAt) {
  const layer = x === FX ? 'front' : 'back';
  const foot = plan(x, y, 9, 9, 0.6);
  box('fence.foot', foot, 0, 1, { tone: 'lo' }, { steps: 1, extra: Dt(k.corners(foot, 1.6).map(([px, py]) => at([px, py, 1])), { size: 0.35 }), layer });
  box('fence.post', plan(x, y, 4, 4, 0.4), 1, FH, { tone: 'mid' }, { steps: 1, extra: Dt([at([x, y, FH])], { size: 0.4 }), layer, attrs: cue('fence') });
}
function meshPanel(axis, fixed, u0, u1, z0, z1) {
  const point = (u, z) => (axis === 'y' ? [u, fixed, z] : [fixed, u, z]);
  const frame = k.pathOf([point(u0, z0), point(u1, z0), point(u1, z1), point(u0, z1)].map(at), true);
  const inner = [];
  const n = Math.round((u1 - u0) / 9);
  for (let q = 1; q < n; q++) { const u = u0 + ((u1 - u0) * q) / n; inner.push(k.pathOf([at(point(u, z0)), at(point(u, z1))])); }
  const rows = Math.round((z1 - z0) / 9);
  for (let q = 1; q < rows; q++) { const z = z0 + ((z1 - z0) * q) / rows; inner.push(k.pathOf([at(point(u0, z)), at(point(u1, z))])); }
  return `<path class="wf-mesh" d="${frame}"/>` + L(inner.join(''), { tone: 'faint' }) + L(frame, { tone: 'lo' });
}
const MZ = [8, FH - 4];
const meshFar = meshPanel('y', FB, -FX + 2, -2, ...MZ) + meshPanel('y', FB, 2, FX - 2, ...MZ) + meshPanel('x', -FX, FB + 2, FS - 2, ...MZ) + meshPanel('x', -FX, FS + 2, TC[1] - 2, ...MZ);
const meshNear = meshPanel('x', FX, FB + 2, FS - 2, ...MZ) + meshPanel('x', FX, FS + 2, TC[1] - 2, ...MZ);
function curtainPanel(x0, x1) {
  const y = TC[1];
  const frame = k.pathOf([[x0, y, MZ[0]], [x1, y, MZ[0]], [x1, y, 100], [x0, y, 100]].map(at), true);
  const pleats = [];
  for (let x = x0 + 4; x < x1 - 1; x += 4) pleats.push(k.pathOf([at([x, y, MZ[0]]), at([x, y, 100])]));
  return `<path class="wf-curtain" d="${frame}"/>` + L(pleats.join(''), { tone: 'faint' }) + L(frame, { tone: 'lo' });
}

// ---------------------------------------------------------------- the light curtain at the loading side
for (const x of LC) {
  const base = plan(x, CUR_Y, 8, 8, 0.6);
  box('curtain.base', base, 0, 2, { tone: 'lo' }, { steps: 1, extra: Dt(k.corners(base, 1.6).map(([px, py]) => at([px, py, 2])), { size: 0.35 }), layer: 'front', attrs: cue('curtain') });
  const face = x < 0 ? x + 2 : x - 2;
  const lenses = [];
  for (let z = 10; z <= 94; z += 4) lenses.push(at([face, CUR_Y, z]));
  box('curtain.column', plan(x, CUR_Y, 4, 4, 0.5), 2, 100, { tone: 'hi', crease: 'lo' }, { steps: 1, extra: Dt(lenses, { size: 0.28, tone: 'lo' }) + Dt([at([x, CUR_Y, 100])], { size: 0.4 }), layer: 'front', attrs: cue('curtain') });
  post('curtain.cap', x, CUR_Y, 1.6, 100, 102, { tone: 'mid' }, { steps: 8, layer: 'front', extra: Dt([at([x, CUR_Y, 102])], { size: 0.35, tone: 'hi' }) });
}
const beams = [];
for (let z = 12; z <= 92; z += 8) beams.push(k.segment([LC[0] + 2, CUR_Y, z], [LC[1] - 2, CUR_Y, z], P));
const beamSvg = `<g data-cue="curtain"><path class="wf-beam" data-k="beams" d="${beams.join('')}"/></g>`;

// ---------------------------------------------------------------- robot pedestal and base
{
  const [px, py] = PED;
  const rb = cue('robot');
  const bolts = Array.from({ length: 8 }, (_, q) => [px + 13.4 * Math.cos((q / 8) * Math.PI * 2 + 0.2), py + 13.4 * Math.sin((q / 8) * Math.PI * 2 + 0.2)]);
  post('robot.anchor-plate', px, py, 16, 0, 2, { tone: 'lo' }, { steps: 36, bevel: 0.4, extra: Dt(bolts.map(([x, y]) => at([x, y, 2])), { size: 0.45 }) });
  post('robot.pedestal', px, py, 10, 2, 26, { tone: 'mid', crease: 'none' }, { steps: 30, inner: L(k.sideArc(px, py, 10, 14, P, 28), { tone: 'faint' }) });
  const top = Array.from({ length: 6 }, (_, q) => [px + 12 * Math.cos((q / 6) * Math.PI * 2), py + 12 * Math.sin((q / 6) * Math.PI * 2)]);
  post('robot.top-plate', px, py, 14, 26, 29, { tone: 'mid' }, { steps: 36, bevel: 0.4, extra: Dt(top.map(([x, y]) => at([x, y, 29])), { size: 0.4 }) });
  post('robot.base', px, py, 12, 29, 38, { tone: 'hi', crease: 'lo' }, { steps: 32, inner: L(k.sideArc(px, py, 12, 33.5, P, 32), { tone: 'faint' }), attrs: rb });
  post('robot.turret', px, py, 10, 38, 46, { tone: 'hi', crease: 'lo' }, { steps: 30, attrs: rb });
  box('robot.connector', { x: px - 15.5, y: py - 4, w: 4, d: 8, r: 0.6 }, 30, 36, { tone: 'mid' }, { steps: 2, extra: Dt([at([px - 15.5, py, 33])], { size: 0.4 }) });
}

// ---------------------------------------------------------------- the turntable positioner (static part)
{
  const [cx, cy] = TC;
  const pc = cue('positioner');
  const base = plan(cx, cy, 40, 40, 1.2);
  box('pos.base', base, 0, 2.4, { tone: 'lo' }, { steps: 2, bevel: 0.4, extra: Dt(k.corners(base, 3).map(([x, y]) => at([x, y, 2.4])), { size: 0.45 }) + L(k.corners(base, 3).map(([x, y]) => k.ring(x, y, 1.3, 2.4, P, 12)).join(''), { tone: 'lo' }) });
  post('pos.column', cx, cy, 15, 2.4, 50, { tone: 'mid', crease: 'none' }, { steps: 36, inner: L(k.sideArc(cx, cy, 15, 10, P, 36) + k.sideArc(cx, cy, 15, 44, P, 36), { tone: 'faint' }), attrs: pc });
  const mx = cx + 14; const my = cy + 14;
  post('pos.motor', mx, my, 4.2, 2.4, 18, { tone: 'mid', crease: 'none' }, { steps: 20, inner: L(k.sideArc(mx, my, 4.2, 6, P, 20) + k.sideArc(mx, my, 4.2, 9, P, 20) + k.sideArc(mx, my, 4.2, 12, P, 20), { tone: 'faint' }), attrs: pc });
  post('pos.motor-cap', mx, my, 3.4, 18, 19.4, { tone: 'lo' }, { steps: 18 });
  box('pos.terminal', plan(mx, my, 4, 4, 0.4), 19.4, 22.4, { tone: 'lo' }, { steps: 1, extra: Dt([at([mx, my, 22.4])], { size: 0.35 }) });
  const bolts = Array.from({ length: 16 }, (_, q) => [cx + 19 * Math.cos((q / 16) * Math.PI * 2), cy + 19 * Math.sin((q / 16) * Math.PI * 2)]);
  post('pos.bearing', cx, cy, 21, 50, 55, { tone: 'lo' }, { steps: 40, bevel: 0.3, extra: Dt(bolts.map(([x, y]) => at([x, y, 55])), { size: 0.35 }) });
  post('pos.table', cx, cy, TR, 55, TZ, { tone: 'mid' }, {
    steps: 72, bevel: 0.5, attrs: pc,
    inner: L(k.sideArc(cx, cy, TR, 58, P, 80), { tone: 'faint' }),
    extra: L(k.ring(cx, cy, TR - 3.5, TZ, P, 90), { tone: 'faint' }) + L(k.ring(cx, cy, 6, TZ, P, 30), { tone: 'lo' }) + Dt([at([cx, cy, TZ])], { size: 0.5 }),
  });
}

// ---------------------------------------------------------------- power source and wire drum (back left, inside)
{
  const fc = cue('feed');
  const fy = PS.y + PS.d;
  const fx = PS.x + PS.w;
  box('ps.trolley', k.insetPlan(PS, -1.5), 3, 6, { tone: 'lo' }, { steps: 2 });
  for (const [x, y] of k.corners(k.insetPlan(PS, 1), 0)) post('ps.wheel', x, y, 1.6, 0, 3, { tone: 'lo' }, { steps: 8 });
  const grille = [];
  for (let z = 14; z <= 30; z += 3) grille.push([[PS.x + 4, fy, z], [PS.x + 18, fy, z], [PS.x + 18, fy, z + 1.2], [PS.x + 4, fy, z + 1.2]]);
  const display = [[PS.x + 4, fy, 52], [PS.x + 14, fy, 52], [PS.x + 14, fy, 58], [PS.x + 4, fy, 58]];
  box('ps.body', PS, 6, PS_H, { tone: 'mid' }, {
    steps: 2, bevel: 0.6, attrs: fc,
    inner: L(k.sideSeam(PS, PS_H - 6, P, 2), { tone: 'faint' }),
    extra: slots(grille) + card(display) + Dt([[PS.x + 17, fy, 55], [PS.x + 17, fy, 46], [PS.x + 12, fy, 46], [PS.x + 7, fy, 46]].map(at), { size: 0.5 }) + Dt([[fx, PS.y + 8, 40], [fx, PS.y + 14, 40]].map(at), { size: 0.55 }),
  });
  box('ps.handle', { x: PS.x + 3, y: PS.y + 3, w: 2, d: PS.d - 6, r: 0.4 }, PS_H, PS_H + 4, { tone: 'hi', crease: 'lo' }, { steps: 1 });
  box('ps.handle-far', { x: PS.x + PS.w - 5, y: PS.y + 3, w: 2, d: PS.d - 6, r: 0.4 }, PS_H, PS_H + 4, { tone: 'hi', crease: 'lo' }, { steps: 1 });
  const [dx, dy] = DRUM;
  post('drum.pallet', dx, dy, 11.5, 0, 3, { tone: 'lo' }, { steps: 30 });
  post('drum.body', dx, dy, 10, 3, 62, { tone: 'mid', crease: 'none' }, { steps: 36, inner: L(k.sideArc(dx, dy, 10, 20, P, 36) + k.sideArc(dx, dy, 10, 46, P, 36), { tone: 'faint' }), attrs: fc });
  post('drum.lid', dx, dy, 10.6, 62, 64, { tone: 'lo' }, { steps: 36, bevel: 0.3 });
  post('drum.cone', dx, dy, 3.6, 64, 71, { tone: 'hi', crease: 'lo' }, { steps: 18, extra: Dt([at([dx, dy, 71])], { size: 0.5 }), attrs: fc });
}

// ---------------------------------------------------------------- torch cleaning station (right of the robot)
{
  const [cx, cy] = CLEAN;
  const cc = cue('clean');
  const base = plan(cx, cy, 14, 14, 0.8);
  box('clean.base', base, 0, 1.6, { tone: 'lo' }, { steps: 1, extra: Dt(k.corners(base, 2).map(([x, y]) => at([x, y, 1.6])), { size: 0.4 }) });
  post('clean.column', cx, cy, 3.4, 1.6, 58, { tone: 'mid', crease: 'none' }, { steps: 18, attrs: cc });
  const head = plan(cx, cy, 16, 11, 0.8);
  const fy = head.y + head.d;
  box('clean.head', head, 58, 72, { tone: 'mid' }, {
    steps: 2, bevel: 0.4, attrs: cc,
    inner: L(k.sideSeam(head, 64, P, 2), { tone: 'faint' }),
    extra: card([[head.x + 2, fy, 66], [head.x + 8, fy, 66], [head.x + 8, fy, 70], [head.x + 2, fy, 70]]) + Dt([[head.x + 12, fy, 68], [head.x + 14, fy, 68]].map(at), { size: 0.45 }),
  });
  post('clean.reamer', cx - 3, cy, 2.6, 72, 75, { tone: 'hi', crease: 'lo' }, { steps: 18, extra: L(k.ring(cx - 3, cy, 1.2, 75, P, 16), { tone: 'lo' }), attrs: cc });
  post('clean.spray', cx + 4, cy - 2, 1.2, 72, 74, { tone: 'lo' }, { steps: 8, extra: Dt([at([cx + 4, cy - 2, 74])], { size: 0.4 }) });
  box('clean.cutter', { x: cx + 2.5, y: cy + 1.4, w: 4, d: 2.6, r: 0.3 }, 72, 74.4, { tone: 'lo' }, { steps: 1 });
}

// ---------------------------------------------------------------- fume extraction (back right)
{
  const [dx, dy] = FUME;
  const fc = cue('fume');
  post('fume.duct', dx, dy, 5, 0, 108, { tone: 'mid', crease: 'none' }, { steps: 24, inner: L(k.sideArc(dx, dy, 5, 40, P, 24) + k.sideArc(dx, dy, 5, 90, P, 24), { tone: 'faint' }), attrs: fc });
  const hood = { x: dx - 16, y: dy - 4, w: 32, d: 26, r: 1.4 };
  const vanes = [];
  for (let x = hood.x + 5; x < hood.x + hood.w - 4; x += 4) vanes.push(k.lineOnTop([x, hood.y + 2.5], [x, hood.y + hood.d - 2.5], 118, P));
  vanes.push(k.planOutline({ x: hood.x + 2.5, y: hood.y + 2.5, w: hood.w - 5, d: hood.d - 5, r: 0 }, 118, P, 1));
  box('fume.hood', hood, 108, 118, { tone: 'mid' }, { steps: 2, bevel: 0.5, inner: L(vanes.join(''), { tone: 'faint' }) + L(k.sideSeam(hood, 112, P, 2), { tone: 'faint' }), attrs: fc });
}

// ---------------------------------------------------------------- the controller outside the fence (left), with the teach pendant
{
  const pc = cue('pendant');
  const fy = CAB.y + CAB.d;
  const vents = [];
  for (const z of [8, 11, 14]) vents.push([[CAB.x + 6, fy, z], [CAB.x + 18, fy, z], [CAB.x + 18, fy, z + 1.2], [CAB.x + 6, fy, z + 1.2]]);
  const door = k.pathOf([[CAB.x + 1.6, fy, 3], [CAB.x + CAB.w - 1.6, fy, 3], [CAB.x + CAB.w - 1.6, fy, CAB_H - 2], [CAB.x + 1.6, fy, CAB_H - 2]].map(at), true);
  const label = [[CAB.x + 4, fy, 72], [CAB.x + 14, fy, 72], [CAB.x + 14, fy, 78], [CAB.x + 4, fy, 78]];
  box('ctrl.body', CAB, 0, CAB_H, { tone: 'mid' }, {
    steps: 2, bevel: 0.5, attrs: pc,
    inner: L(door, { tone: 'lo' }) + L(k.sideSeam(CAB, CAB_H - 8, P, 2), { tone: 'faint' }),
    extra: slots(vents) + card(label) + L([76, 74].map((z, i) => k.segment([CAB.x + 5, fy, z], [CAB.x + [12, 10][i], fy, z], P)).join(''), { tone: 'lo', free: true }) + Dt([[CAB.x + 3, fy, 5], [CAB.x + 3, fy, CAB_H - 4]].map(at), { size: 0.4 }),
  });
  discAt('ctrl.switch', frameY([CAB.x + CAB.w - 5, fy, 56]), 0, 1.2, 3, { tone: 'lo' }, { steps: 18 });
  discAt('ctrl.knob', frameY([CAB.x + CAB.w - 5, fy, 56]), 1.2, 3, 1.6, { tone: 'hi', crease: 'none' }, { steps: 16 });
  const sx = CAB.x + CAB.w;
  box('ctrl.hook', { x: sx, y: CAB.y + 12, w: 1.6, d: 6, r: 0.3 }, 62, 64, { tone: 'lo' }, { steps: 1 });
  box('pendant.body', { x: sx + 1.6, y: CAB.y + 9, w: 2.4, d: 12, r: 0.8 }, 44, 62, { tone: 'hi', crease: 'lo' }, {
    steps: 2, attrs: pc,
    extra: card([[sx + 4, CAB.y + 11, 59], [sx + 4, CAB.y + 19, 59], [sx + 4, CAB.y + 19, 52], [sx + 4, CAB.y + 11, 52]]) + Dt([[sx + 4, CAB.y + 12, 48], [sx + 4, CAB.y + 15, 48], [sx + 4, CAB.y + 18, 48]].map(at), { size: 0.45 }),
  });
  post('pendant.estop', sx + 2.8, CAB.y + 18, 1.1, 62, 63.6, { tone: 'lo' }, { steps: 8, extra: Dt([at([sx + 2.8, CAB.y + 18, 63.6])], { size: 0.45, tone: 'hi' }) });
  const tx = CAB.x + 6; const ty = CAB.y + 6;
  post('ctrl.stack-base', tx, ty, 2.6, CAB_H, CAB_H + 2, { tone: 'mid' }, { steps: 14 });
  post('ctrl.stack-ready', tx, ty, 2.1, CAB_H + 2, CAB_H + 6, { tone: 'mid', crease: 'lo' }, { steps: 14 });
  post('ctrl.stack-ring', tx, ty, 2.3, CAB_H + 6, CAB_H + 6.4, { tone: 'lo', crease: 'none' }, { steps: 14 });
  post('ctrl.stack-arc', tx, ty, 2.1, CAB_H + 6.4, CAB_H + 10.4, { tone: 'mid', crease: 'lo' }, { steps: 14, attrs: ' data-k="stackArc"' });
  post('ctrl.stack-cap', tx, ty, 2.3, CAB_H + 10.4, CAB_H + 11.6, { tone: 'mid' }, { steps: 14, extra: Dt([at([tx, ty, CAB_H + 11.6])], { size: 0.4, tone: 'hi' }) });
}

// ---------------------------------------------------------------- the parts cart at the loading side (front left)
{
  for (const [x, y] of k.corners(k.insetPlan(CART, 2.5), 0)) post('cart.wheel', x, y, 1.8, 0, 3.6, { tone: 'lo' }, { steps: 8 });
  box('cart.deck', CART, 3.6, 6, { tone: 'mid' }, { steps: 2, bevel: 0.3 });
  for (const x of [CART.x + 1, CART.x + CART.w - 3]) box('cart.upright', { x, y: CART.y + 1, w: 2, d: CART.d - 2, r: 0.3 }, 6, 22, { tone: 'mid' }, { steps: 1 });
  box('cart.handle', { x: CART.x - 4, y: CART.y + 4, w: 4, d: 2, r: 0.3 }, 6, 30, { tone: 'hi', crease: 'lo' }, { steps: 1 });
  for (let row = 0; row < 3; row++) {
    for (let q = 0; q < 4 - row; q++) {
      const y0 = CART.y + 3 + q * 4.2 + row * 2.1;
      const z0 = 6 + row * 4;
      const ex = CART.x + CART.w - 3.5;
      const sq = [[ex, y0 + 1, z0 + 1], [ex, y0 + 3, z0 + 1], [ex, y0 + 3, z0 + 3], [ex, y0 + 1, z0 + 3]];
      box('cart.tube', { x: CART.x + 3.5, y: y0, w: CART.w - 7, d: 4, r: 0.3 }, z0, z0 + 4, { tone: 'mid', crease: 'lo' }, { steps: 1, extra: L(k.pathOf(sq.map(at), true), { tone: 'lo' }), layer: 'front' });
    }
  }
}

// ---------------------------------------------------------------- the operator at the loading side (simple solids: shoes, legs, coat, arms, head, cap)
{
  const [ox, oy] = OP;
  const oc = cue('operator');
  for (const dx of [-2.6, 2.6]) {
    box('op.shoe', { x: ox + dx - 1.8, y: oy - 3.4, w: 3.6, d: 6, r: 1.2 }, 0, 1.6, { tone: 'lo' }, { steps: 2, layer: 'front' });
    post('op.leg', ox + dx, oy, 1.9, 1.6, 40, { tone: 'mid', crease: 'none' }, { steps: 16, layer: 'front', attrs: oc });
  }
  box('op.coat', plan(ox, oy, 12, 7, 2.6), 38, 66, { tone: 'hi', crease: 'lo' }, { steps: 3, bevel: 0.6, inner: L(k.sideSeam(plan(ox, oy, 12, 7, 2.6), 52, P, 3), { tone: 'faint' }), layer: 'front', attrs: oc });
  for (const dx of [-7.4, 7.4]) post('op.arm', ox + dx, oy, 1.7, 42, 64, { tone: 'hi', crease: 'lo' }, { steps: 14, layer: 'front', attrs: oc });
  post('op.neck', ox, oy, 1.8, 66, 69, { tone: 'mid' }, { steps: 12, layer: 'front' });
  post('op.head', ox, oy, 3.6, 69, 77, { tone: 'mid', crease: 'none' }, { steps: 20, bevel: 1.2, layer: 'front', attrs: oc });
  post('op.cap', ox, oy, 3.9, 76, 79, { tone: 'lo' }, { steps: 20, bevel: 1, layer: 'front' });
}

// ---------------------------------------------------------------- settle and assemble
A.settle(R, P, {});
const layerOf = (name) => R.items.filter((it) => it.layer === name).sort((a, b) => a.key - b.key).map((it) => `<g data-name="${it.name}"${it.attrs ?? ''}>${it.svg}</g>`).join('');
const g = (key, body = '', extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const world = [
  halo,
  layerOf('floor'),
  `<g data-cue="fence">${meshFar}</g>`,
  curtainPanel(-FX + 2, -TR - 2),
  layerOf('back'),
  `<g data-cue="fixture">${g('far')}</g>`,
  g('fumes'),
  `<g data-cue="robot">${g('arm')}</g>`,
  `<g data-cue="feed">${g('feeder')}</g>`,
  `<g data-cue="torch">${g('torch')}</g>`,
  `<g data-cue="positioner">${g('screen')}</g>`,
  `<g data-cue="fixture">${g('near')}</g>`,
  `<g data-cue="arcon">${g('arc')}</g>`,
  curtainPanel(TR + 2, FX - 2),
  `<g data-cue="fence">${meshNear}</g>`,
  layerOf('front'),
  beamSvg,
].join('');
const cueSlot = (c, key) => `<g data-cue="${c}">${g(key)}</g>`;
const hud = [
  g('scrim', `<rect class="wf-scrim" x="0" y="0" width="${W}" height="${H}"/>`),
  g('progC', cueSlot('prog', 'progBody')),
  g('cycleC', [g('cycleBase'), cueSlot('one', 'cycleOne'), cueSlot('two', 'cycleTwo'), g('cycleText')].join('')),
  g('seamC', [g('seamBase'), cueSlot('tol', 'seamTol'), cueSlot('touch', 'seamTouch'), cueSlot('track', 'seamTrack')].join('')),
  g('beamC', [g('beamBase'), cueSlot('tack', 'beamTack'), cueSlot('seq', 'beamSeq'), cueSlot('shrink', 'beamShrink'), cueSlot('preset', 'beamPreset')].join('')),
  g('listC', cueSlot('list', 'listBody')),
].join('');
// Page weight (as in the moulding-machine film): the kit's rounded bevels and
// many-sided cylinders leave runs of points a fraction of a unit apart; drop a
// line point within 0.25 units of the last one kept (invisible even at the
// closest camera), only in plain M/L/Z paths.
const slim = (s) => s.replace(/ d="([^"]*)"/g, (m, d) => {
  if (!/^[MLZ0-9 .-]+$/.test(d)) return m;
  const out = [];
  let last = null;
  for (const tok of d.match(/[MLZ][^MLZ]*/g) ?? []) {
    if (tok[0] === 'Z') { out.push('Z'); last = null; continue; }
    const xy = tok.slice(1).trim();
    const [x, y] = xy.split(/\s+/).map(Number);
    if (tok[0] === 'L' && last && Math.hypot(x - last[0], y - last[1]) < 0.25) continue;
    out.push(tok[0] + xy);
    last = [x, y];
  }
  return ` d="${out.join('')}"`;
});
const svg = slim(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`);
// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const WIDE = cam([-14, -4, 50], 640);
const ROBOTV = cam([0, -30, 80], 420);
const FEEDV = cam([-50, -60, 50], 380);
const PENDV = cam([-92, -40, 56], 380);
const STATV = cam([0, 10, 66], 360);
const TABLEV = cam([0, 22, 50], 420);
const CLEANV = cam([30, -60, 80], 320);
const FUMEV = cam([40, -50, 90], 420);
const CURTV = cam([-10, 60, 50], 440);
const TORCHV = cam([0, 0, 70], 240);
const ARCV = cam([22, -8, 84], 200);
const C = { W, H, KS, TC, TR, TZ, PED, SH_Z, LINK, TOOL, HOME, CLEAN, FUME, FIXT, BARS, BAR_H, JOINTS, CLAMPS, CELL, SEAM, BEAM };
export const css = `
:root{--wf-arm:#173339;--wf-arm-top:#1F4048;--wf-arm-dark:#0F262B;--wf-bead:#9FB3A6;--wf-hot:#BFE3EA;--wf-core:#F4FBFC;--wf-mesh:rgba(92,159,174,.05);--wf-curtain:rgba(92,159,174,.10);--wf-hole:#071A1E}
.iso[data-theme="light"]{--wf-arm:#FDFBF6;--wf-arm-top:#FFFFFF;--wf-arm-dark:#E6DFCD;--wf-bead:#5A6B60;--wf-hot:#276F81;--wf-core:#FFFFFF;--wf-mesh:rgba(39,111,129,.04);--wf-curtain:rgba(39,111,129,.08);--wf-hole:#D5CCB6}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-big{font-family:var(--fp-sans);font-weight:700}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.97}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.wf-scrim{fill:var(--anatomy-card);opacity:.9}
.wf-card{fill:var(--anatomy-face);stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linejoin:round}
.wf-slot{fill:var(--wf-hole);stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linejoin:round}
.wf-mesh{fill:var(--wf-mesh);stroke:none}
.wf-curtain{fill:var(--wf-curtain);stroke:none}
.wf-beam{fill:none;stroke:var(--anatomy-faint);stroke-width:1;vector-effect:non-scaling-stroke}
[data-cue][data-on] .wf-beam{stroke:var(--fp-accent);stroke-width:1.4}
.wf-cap{fill:none;stroke-linecap:round;stroke-linejoin:round}
.wf-cyl{fill:none;stroke-linecap:butt}
.wf-o{stroke:var(--anatomy-hi)}
.wf-f{stroke:var(--wf-arm)}
.wf-t{stroke:var(--wf-arm-top)}
.wf-m{stroke:var(--anatomy-face)}
.wf-hose{stroke:var(--wf-arm-dark)}
.wf-endc{fill:var(--wf-arm-top);stroke:var(--anatomy-hi);stroke-width:var(--anatomy-weight);stroke-linejoin:round}
.wf-hub{fill:none;stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight)}
[data-cue][data-on] .wf-o{stroke:var(--fp-accent)}
[data-cue][data-on] .wf-f,[data-cue][data-on] .wf-m{stroke:var(--anatomy-lit-top)}
[data-cue][data-on] .wf-endc{stroke:var(--fp-accent);fill:var(--anatomy-lit-top)}
.wf-wire{fill:none;stroke:var(--anatomy-hi);stroke-width:.8px;stroke-linecap:round}
.wf-bead{fill:none;stroke-linecap:round}
.wf-cold{stroke:var(--wf-bead)}
.wf-hotb{stroke:var(--wf-hot)}
.wf-glow0{stop-color:var(--fp-glow);stop-opacity:.6}
.wf-glow1{stop-color:var(--fp-glow);stop-opacity:0}
.wf-core{fill:var(--wf-core);stroke:var(--fp-glow);stroke-width:.6px}
.wf-spark{fill:var(--wf-hot);stroke:none}
.wf-smoke{fill:var(--anatomy-mid);stroke:none}
.wf-lamp .iso-top,.wf-lamp .iso-shade,.wf-lamp .iso-fill{fill:var(--fp-accent)}
.wf-bx{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.wf-fill{fill:var(--anatomy-mid);opacity:.55}
.wf-on{fill:var(--anatomy-mid);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
.wf-idle{fill:var(--anatomy-shade-3);stroke:var(--anatomy-lo);stroke-width:.8;vector-effect:non-scaling-stroke}
.wf-st{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:1.1;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.wf-weld{fill:var(--wf-bead);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
.wf-sig{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.wf-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:6 5;vector-effect:non-scaling-stroke}
.wf-band{fill:var(--anatomy-mid);opacity:.2}
[data-cue][data-on] .wf-bx,[data-cue][data-on] .wf-on,[data-cue][data-on] .wf-st{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .wf-fill,[data-cue][data-on] .wf-on,[data-cue][data-on] .wf-band{fill:var(--fp-accent);opacity:.6}
[data-cue][data-on] .wf-weld{fill:var(--fp-accent)}
[data-cue][data-on] .wf-sig,[data-cue][data-on] .wf-dash{stroke:var(--fp-accent)}
`;

export const label = {
  nl: 'Een lasrobotcel schuin van boven: een zesassige lasrobot op een sokkel met een MAG-toorts, een draaitafel met twee stations en een lasmal op elke helft, de stroombron en het draadvat, een toortsreiniging, een afzuigkap, het hek met een lichtscherm bij het laadstation, de besturing met handbediening en een operator; daarover kaarten met de cyclus met één en twee stations, naadzoeken en naadvolgen, een ligger met hechtlassen en lasvolgorde, een dag boogbrandtijd, de kosten van een meter las en de keten van ISO 3834 en EN 1090.',
  en: 'A robot welding cell seen from above at an angle: a six-axis welding robot on a pedestal with a MAG torch, a two-station turntable with a welding fixture on each half, the power source and wire drum, a torch cleaning station, a fume hood, the fence with a light curtain at the loading station, the controller with its teach pendant and an operator; over it cards with the cycle for one and two stations, seam finding and seam tracking, a beam with tack welds and a welding sequence, a day of arc-on time, the cost of a metre of weld and the chain of ISO 3834 and EN 1090.',
};

export { P, W, H, C, at, g, cueSlot, near, assert, cam, WIDE, ROBOTV, FEEDV, PENDV, STATV, TABLEV, CLEANV, FUMEV, CURTV, TORCHV, ARCV, svg };

// The page script of a film: the kit, the preamble (what the stage reads), the audio warp, the stage library of this
// folder and the film's own stage (its render and the closing of the function). The stage ships without its comment
// lines and indentation (no template literal in the stage spans lines, so nothing visible changes).
// keys: the camera per beat of every scene (the stage's introCamera); dur: the scene lengths.
const lean = (src) => src.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
export function stageScriptOf(ownStage, { keys, dur }) {
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify({ ...C, KEYS: keys, dur })};\nconst W = ${W}, H = ${H};\n`;
  return kitScript() + '\n' + preamble + readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8') + '\n' + lean(readFileSync(join(HERE, 'stage-lib.js'), 'utf8')) + '\n' + lean(readFileSync(ownStage, 'utf8'));
}
