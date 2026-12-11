// Dev tool, not shipped. Builds the lesson film "Asynchrone motoren / Induction motors" for the Basis lesson
// eng.power.motors (topic Elektromotoren of Motoren, aandrijvingen en perslucht, level 1).
//
//   node films/eng.power.motors/build.mjs            build the page
//   node films/eng.power.motors/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.power.motors.html: one offline page with the anatomy kit, the stage script
// and the player inlined. Film split, step 6 (11 Dec 2026): the old film "Het draaiveld" (eng.power.motor) served
// eng.power.basics and eng.power.motors. The basics lesson is now text (kW against kWh and a chain of efficiencies
// fit one picture, not a film); this film takes the id of the motors lesson. Its scenes are the old scenes on the
// field, the rotor, the speeds and the IE class, now without spoken arithmetic, and gap beats for the points the old
// film left out: torque and the gearbox, and how motors fail (the nameplate, the energy meter and the cards of the
// basics scenes are gone with their scenes).
//
// The drawing is the pump set of the film eng.maintenance.failure (the same
// parts and camera, so the motor is the same motor): a centrifugal pump with
// its volute, discharge flange and bearing frame (its oil sight glass left out), a coupling guard, and an
// electric motor with fins, terminal box, fan cowl and now a nameplate. Its
// supply cable leaves the terminal box gland and drops into a floor duct. The
// condition panel of that film is gone with the basics scenes.
// Cards in stage space carry a section through the motor (stator slots with
// the three phase currents, the field arrow, the cage rotor slipping behind
// it), the speeds, a pair of gears, the IE comparison and the wear card
// (bearings, winding, insulation class); the example cards say "voorbeeld".
//
// The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it
// lives somewhere else on your machine.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineFilm, auditReport, resolveFilm, allLessons } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';

const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
const A = await import(pathToFileURL(join(SKILL, 'kit/audit.mjs')).href);
const T = await import(pathToFileURL(join(SKILL, 'kit/tube.mjs')).href);
const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked example of the lesson (the build fails if a value drifts); the {n:...} numbers are then
// checked against the Dutch lesson text by defineFilm. Facts checked against: IEC 60034-30-1 (IE1 to IE5; for a
// 4-pole 30 kW motor at 50 Hz the IE3 minimum is 93,6 % and IE1 about 90,7 %, so "zo'n 90 %" as in the lesson);
// Commission Regulation (EU) 2019/1781 (IE3 for most new 0,75 to 1.000 kW motors from 1 July 2021, IE4 for most
// 75 to 200 kW motors from 1 July 2023); synchronous speed n = 120 f / p with p the number of poles; slip
// s = (ns − n) / ns, typically 1 to 5 %; insulation class F = 155 °C (IEC 60085), and the 10 °C halving of
// insulation life as a rule of thumb (Montsinger), hedged as such in the lesson and the film.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const YEAR_H = 6000;
// ns = 120 f / p; 4 poles at 50 Hz = 1.500; 2 -> 3.000, 6 -> 1.000, 8 -> 750
const HZ = 50;
const ns = (poles) => (120 * HZ) / poles;
assert(ns(4) === 1500 && ns(2) === 3000 && ns(6) === 1000 && ns(8) === 750, '120 × 50 / p');
// the fan motor, 30 kW at 1.470 rpm: slip 2 %, torque 195 Nm; the power-torque rule on the lesson's 15 kW at 1.460 rpm
const P_FAN = 30;
const N_FAN = 1470;
const SLIP = (ns(4) - N_FAN) / ns(4);
assert(near(SLIP, 0.02, 1e-9), 'slip (1.500 − 1.470) / 1.500 = 2 %');
const TORQUE = P_FAN * 9550 / N_FAN;
assert(Math.round(TORQUE) === 195, '30 × 9.550 / 1.470 = 195 Nm');
assert(Math.round(15 * 9550 / 1460) === 98, '15 × 9.550 / 1.460 = 98 Nm');
assert(near(0.01 * 75 * YEAR_H, 4500, 0.5), '1 % of 75 kW over 6.000 h = 4.500 kWh');
// IE1 about 90 % -> IE3 about 93,6 % at 25 kW shaft, 6.000 h, €0,15
const SHAFT = 25;
const IN1 = SHAFT / 0.90;
const IN3 = SHAFT / 0.936;
assert(near(IN1, 27.8, 0.05) && near(IN3, 26.7, 0.05), '27,8 and 26,7 kW');
const SAVE = IN1 - IN3;
assert(near(SAVE, 1.1, 0.05), 'saving 1,1 kW');
assert(near(SAVE * YEAR_H, 6400, 50) && near(Math.round(SAVE * YEAR_H / 100) * 100 * 0.15, 960, 0.5), 'about 6.400 kWh, €960');

// ---------------------------------------------------------------- the world (as the figure)
// World units are centimetres, z up, x along the shaft (pump at −x, motor at
// +x), +y toward the viewer. The top of the concrete plinth is z = 0.
const W = 640;
const H = 400;
const ZC = 23;
const FLOOR = -7;
const PLINTH = { x: -78, y: -26, w: 148, d: 52, r: 1.5 };
const BASE = { x: -72, y: -20, w: 136, d: 40, r: 1.2 };
const BASE_TOP = 5;
const COWL_X = 58;
// the supply cable: from the terminal box gland (+y) out over the plinth edge and down into a floor duct
const GLAND_Y = 7.7;
const GLAND_Z = 39.6;
const CABLE_R = 0.95;
const DUCT = { x: 17, y: 30, w: 14, d: 9, r: 0.8 };
const DUCT_TOP = FLOOR + 2.4;
const CABLE_Y = DUCT.y + DUCT.d / 2;
// the nameplate on the motor's side, tangent to the fins at y = 13
const PLATE = { x0: 30.5, x1: 39.5, z0: 18.5, z1: 27.5, y: 13.6 };

const FIT = [
  ...k.boxCorners(PLINTH, FLOOR, 0),
  ...k.boxCorners({ x: -28, y: -47, w: 56, d: 10 }, FLOOR, 65),
  ...k.boxCorners(DUCT, FLOOR, DUCT_TOP),
  [-48, 0, 49],
];
const P = k.fitProjection(FIT, W, H, { pad: 16, azimuth: 74, elevation: 26 });
const KS = G.scaleOf(P);
const at = (point) => k.iso(point, P);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (points, style) => k.dotsSvg(points, style);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Zv = [0, 0, 1];
const frameX = (o) => G.frameOf(o, X, Y, Zv);
const frameY = (o) => G.frameOf(o, Y, X, Zv);
const planeOf = (y) => k.sideMatrix([0, y], 0, P, 'left');
const flatRect = (x0, z0, x1, z1, r, steps = 6) => k.pathOf(k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([u, z]) => [u, -z]), true);

// ---------------------------------------------------------------- recorder
// Each part carries the cue of its assembly, so a term can light the motor,
// the supply cable (gland, cable and duct), the nameplate, the pump or the meter.
const cueOf = (name) => (/^motor\.plate/.test(name) ? 'plate'
  : /^(motor\.(gland|plug)|cable|duct)/.test(name) ? 'cable'
    : /^motor\./.test(name) ? 'motor'
      : /^pump\./.test(name) ? 'pump'
          : /^guard\./.test(name) ? 'guard' : '');
const R = A.recorder(P, {});
function put(name, ref, svg, shapes, { bias = 0, attrs = '' } = {}) {
  const c = cueOf(name);
  return R.put({ name, at: ref, bias, svg, shapes, attrs: (c ? ` data-cue="${c}"` : '') + attrs });
}
const S = (paths, style) => k.solidSvg(paths, style);
function box(name, plan, z0, z1, style = {}, { steps = 2, bevel = 0, extra = '', inner = '', owner, ground, ...opts } = {}) {
  const shape = R.solid(A.slab(plan, z0, z1 - z0, { name, owner, ground }, steps));
  const svg = S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
  return put(name, [plan.x + plan.w / 2, plan.y + plan.d / 2, (z0 + z1) / 2], svg, [shape], opts);
}
function post(name, cx, cy, r, z0, z1, style = {}, { steps = 24, bevel = 0, extra = '', inner = '', owner, ...opts } = {}) {
  const shape = R.solid(A.cylinder(cx, cy, r, z0, z1 - z0, { name, owner }));
  const svg = S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
  return put(name, [cx, cy, (z0 + z1) / 2], svg, [shape], opts);
}
function turned(name, F, profile, style = {}, { extra = '', inner = '', owner, ...opts } = {}) {
  const shape = R.solid(A.solid(F, profile, { name, owner }));
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const svg = S(G.solidOf(profile, F, P), { tone: 'mid', ...style, inner }) + extra;
  return put(name, G.add3(F.o, G.mul3(F.a, mid)), svg, [shape], opts);
}
function discAt(name, F, s0, s1, r, style = {}, { extra = '', inner = '', owner, steps, ...opts } = {}) {
  const shape = R.solid(A.disc(F, s0, s1, r, { name, owner }));
  const svg = S(G.disc(s0, s1, r, F, P, steps ? { steps } : {}), { tone: 'mid', ...style, inner }) + extra;
  return put(name, G.add3(F.o, G.mul3(F.a, (s0 + s1) / 2)), svg, [shape], opts);
}

// ---------------------------------------------------------------- floor, plinth and baseplate
const halo = [
  `<path class="iso-halo" d="${k.haloOf(k.insetPlan(PLINTH, -2), FLOOR, 2, P)}"/>`,
];
{
  const anchors = k.corners(PLINTH, 6);
  const extra = L(k.planOutline(k.insetPlan(PLINTH, 3), 0, P, 3), { tone: 'faint' })
    + L(anchors.map(([x, y]) => k.ring(x, y, 1.6, 0, P, 14)).join(''), { tone: 'lo' })
    + Dt(anchors.map(([x, y]) => at([x, y, 0])), { size: 0.45 });
  box('stand.plinth', PLINTH, FLOOR, 0, { tone: 'lo' }, { steps: 3, bevel: 0.6, inner: L(k.sideSeam(PLINTH, -2, P, 3), { tone: 'faint' }), extra });
}
{
  const bolts = [-64, -36, 22, 56].flatMap((x) => [[x, BASE.y + 3.4], [x, BASE.y + BASE.d - 3.4]]);
  const extra = L(k.planOutline(k.insetPlan(BASE, 1.8), BASE_TOP, P, 3), { tone: 'faint' })
    + L(bolts.map(([x, y]) => k.ring(x, y, 1.4, BASE_TOP, P, 14)).join(''), { tone: 'lo' })
    + Dt(bolts.map(([x, y]) => at([x, y, BASE_TOP])), { size: 0.5 });
  box('base.plate', BASE, 0, BASE_TOP, { tone: 'mid' }, { steps: 3, bevel: 0.7, inner: L(k.sideSeam(BASE, 1.4, P, 3), { tone: 'faint' }), extra });
  discAt('base.drain', frameY([-14, BASE.y + BASE.d, 2.6]), 0, 1.6, 1.4, { tone: 'mid' }, { extra: Dt([at([-14, BASE.y + BASE.d + 1.6, 2.6])], { size: 0.45, tone: 'hi' }) });
}

// ---------------------------------------------------------------- the motor (+x)
const FM = frameX([6, 0, ZC]);
let bodyItem = null;
for (const x0 of [8, 30]) {
  box('base.pad', { x: x0, y: -16, w: 10, d: 32, r: 0.6 }, BASE_TOP, BASE_TOP + 2, { tone: 'lo' }, { steps: 2, bevel: 0.3 });
  const foot = { x: x0 + 1, y: -15, w: 8, d: 30, r: 0.6 };
  const holes = [[x0 + 5, -12.4], [x0 + 5, 12.4]];
  box('motor.foot', foot, BASE_TOP + 2, BASE_TOP + 6.4, { tone: 'mid' }, {
    owner: 'motor', steps: 2, bevel: 0.3,
    extra: L(holes.map(([x, y]) => k.ring(x, y, 1.2, BASE_TOP + 6.4, P, 12)).join(''), { tone: 'lo' }) + Dt(holes.map(([x, y]) => at([x, y, BASE_TOP + 6.4])), { size: 0.5, tone: 'hi' }),
  });
}
for (const [xb, dir] of [[6, 1], [42, -1]]) {
  for (const yc of [-12, 12]) {
    box('base.jack', { x: xb - 1.2, y: yc - 2, w: 2.4, d: 4, r: 0.4 }, BASE_TOP, BASE_TOP + 5.6, { tone: 'mid' }, { steps: 2, bevel: 0.2 });
    const FJ = frameX([xb, yc, BASE_TOP + 3.8]);
    const s0 = dir > 0 ? 1.2 : -3;
    discAt('base.jack-bolt', FJ, s0, s0 + 1.8, 0.75, { tone: 'mid', crease: 'none' }, {});
    const h0 = dir > 0 ? -2.6 : 1.2;
    discAt('base.jack-head', FJ, h0, h0 + 1.4, 1.35, { tone: 'mid' }, { steps: 6 });
  }
}
post('base.earth', 52, 15.6, 1.4, BASE_TOP, BASE_TOP + 1, { tone: 'mid' }, { steps: 6 });
post('base.earth-stud', 52, 15.6, 0.7, BASE_TOP + 1, BASE_TOP + 3, { tone: 'hi', crease: 'none' }, { steps: 14, extra: Dt([at([52, 15.6, BASE_TOP + 3])], { size: 0.4, tone: 'hi' }) });
{
  const fins = G.ribsOf(FM, 0.6, 35.4, 13, 30, P, { fade: [0.02, 0.4], seams: true });
  bodyItem = turned('motor.body', FM, [[0, 13], [36, 13]], { tone: 'hi', crease: 'lo' }, { owner: 'motor', inner: k.fadedSvg(fins, { tone: 'lo' }) });
}
discAt('motor.de', FM, -4, 0, 12, { tone: 'mid' }, { owner: 'motor', inner: L(G.arcOf(FM, -2, 12, P), { tone: 'faint' }) });
discAt('motor.boss', FM, -7, -4, 6, { tone: 'mid' }, { owner: 'motor' });
discAt('motor.shaft', FM, -9, -7, 2.4, { tone: 'hi', crease: 'none' }, { owner: 'motor' });
discAt('motor.nde', FM, 36, 39, 12, { tone: 'mid' }, { owner: 'motor', inner: L(G.arcOf(FM, 37.5, 12, P), { tone: 'faint' }) });
{
  // fan cowl: its grille end facing +x, the fan behind it (turned by the stage)
  const FC = frameX([45, 0, ZC]);
  const cowl = [[0, 13.4], [11.6, 13.4], [13, 12.4]];
  const face = [
    `<path class="mf-well" d="${G.circleOf(FC, 13, 11, P, 72)}"/>`,
    '<path class="iso-line" data-tone="mid" data-k="fan" d=""/>',
    L(G.circleOf(FC, 13, 2.6, P, 28), { tone: 'lo' }),
    L(G.circleOf(FC, 13, 6.2, P, 48) + G.circleOf(FC, 13, 8.8, P, 56), { tone: 'faint' }),
    L(G.circleOf(FC, 13, 11, P, 72), { tone: 'lo' }),
    Dt([at([COWL_X, 0, ZC])], { size: 0.6, tone: 'hi' }),
  ].join('');
  const ribs = G.ribsOf(FC, 1.2, 11.6, 13.4, 24, P, { fade: [0.04, 0.42], seams: true });
  turned('motor.cowl', FC, cowl, { tone: 'mid' }, { owner: 'motor', inner: k.fadedSvg(ribs, { tone: 'faint' }), extra: face });
}
{
  const FN = G.frameOf([24, 0, ZC], Zv, Y, X);
  const low = G.saddleStart(13, 4, 0);
  put('motor.neck', [24, 0, ZC + 13.2], S(G.saddleOf(FN, 4, 13, 13.8, P), { tone: 'mid' }), [R.solid(A.disc(FN, low - 0.05, 13.8, 4, { name: 'motor.neck', owner: 'motor', seated: true, cut: bodyItem.shapes }))]);
  const tb = { x: 18, y: -4.5, w: 12, d: 9, r: 0.8 };
  box('motor.tbox', tb, ZC + 13.8, 43, { tone: 'mid' }, { owner: 'motor', steps: 2, bevel: 0.3 });
  const lid = k.insetPlan(tb, -0.6);
  box('motor.lid', lid, 43, 44.4, { tone: 'mid' }, { owner: 'motor', steps: 2, bevel: 0.3, extra: Dt(k.corners(lid, 1.4).map(([x, y]) => at([x, y, 44.4])), { size: 0.42 }) });
  const FG = frameY([24, 4.5, 39.6]);
  discAt('motor.gland', FG, 0, 2.2, 1.7, { tone: 'mid' }, { owner: 'motor', steps: 6 });
  discAt('motor.plug', FG, 2.2, 3.2, 1.15, { tone: 'mid' }, { owner: 'motor' });
}
{
  // the nameplate: a thin plate on the fins with four rivets and its engraved rows
  const { x0, x1, z0, z1, y } = PLATE;
  const fy = y;
  const rows = [26, 24.6, 23.2, 21.8, 20.4].map((z, i) => k.segment([x0 + 1.2, fy, z], [x1 - [1.2, 2.6, 1.6, 3.4, 4.2][i], fy, z], P)).join('');
  box('motor.plate', { x: x0, y: y - 0.6, w: x1 - x0, d: 0.6, r: 0.3 }, z0, z1, { tone: 'hi' }, {
    owner: 'motor', steps: 2, bevel: 0.15,
    extra: L(rows, { tone: 'lo', free: true }) + Dt([[x0 + 0.6, fy, z0 + 0.6], [x1 - 0.6, fy, z0 + 0.6], [x0 + 0.6, fy, z1 - 0.6], [x1 - 0.6, fy, z1 - 0.6]].map(at), { size: 0.4, tone: 'mid' }),
  });
}

// ---------------------------------------------------------------- the supply cable and its floor duct
{
  const halo = `<path class="iso-halo" d="${k.haloOf(k.insetPlan(DUCT, -1.5), FLOOR, 1, P)}"/>`;
  const seam = L(k.planOutline(k.insetPlan(DUCT, 1.4), DUCT_TOP, P, 3), { tone: 'faint' });
  const screws = k.corners(DUCT, 1.2);
  box('duct.box', DUCT, FLOOR, DUCT_TOP, { tone: 'lo' }, {
    steps: 2, bevel: 0.4, ground: true,
    extra: halo + seam + L(screws.map(([x, y]) => k.ring(x, y, 0.7, DUCT_TOP, P, 12)).join(''), { tone: 'lo' }) + Dt(screws.map(([x, y]) => at([x, y, DUCT_TOP])), { size: 0.4 }),
  });
  post('duct.gland', 24, CABLE_Y, 1.9, DUCT_TOP, DUCT_TOP + 1.6, { tone: 'mid' }, { steps: 6, bevel: 0.2 });
  const route = G.fillet([[24, GLAND_Y, GLAND_Z], [24, CABLE_Y, GLAND_Z], [24, CABLE_Y, DUCT_TOP + 1.6]], 7, 10, { P, tube: CABLE_R });
  R.route('cable', route, CABLE_R, { limp: true });
  T.tubePieces(route, CABLE_R, P, { maxLength: 40, spacing: 1 }).forEach((piece, i) => {
    put(`cable:${i}`, piece.mid, T.tubeSvg(piece, { tone: 'mid' }), [A.tube(piece.points, piece.radii, { name: 'cable', limp: true })], { bias: 0.05 });
  });
}

// ---------------------------------------------------------------- coupling guard
{
  const guard = { x: -24, y: -8, w: 21, d: 16, r: 2.4 };
  const fy = guard.y + guard.d;
  const slots = [];
  for (const z of [15, 19, 23, 27]) slots.push(k.pathOf(k.roundedPlan({ x: -20, y: z, w: 13, d: 1.3, r: 0.6 }, 3).map(([u, w]) => at([u, fy, w])), true));
  box('guard.cover', guard, 10, 32, { tone: 'mid' }, {
    owner: 'guard', steps: 3, bevel: 0.6,
    inner: L(slots.join(''), { tone: 'lo' }),
    extra: Dt([[-16.5, fy, 22.8], [-22, fy, 30], [-5, fy, 30]].map(at), { size: 0.42, tone: 'mid' }),
  });
  for (const x0 of [-22, -9]) box('guard.foot', { x: x0, y: -10.5, w: 4, d: 21, r: 0.5 }, BASE_TOP, 10, { tone: 'lo' }, { owner: 'guard', steps: 2, extra: Dt([at([x0 + 2, 9.4, BASE_TOP + 0.01])], { size: 0.4 }) });
}

// ---------------------------------------------------------------- the pump (−x)
const FB = frameX([-38, 0, ZC]);
discAt('pump.frame', FB, 0, 14, 7, { tone: 'mid' }, { owner: 'pump', inner: L(G.arcOf(FB, 4, 7, P) + G.arcOf(FB, 10, 7, P), { tone: 'faint' }) });
box('pump.frame-foot', { x: -34, y: -8, w: 6, d: 16, r: 0.6 }, BASE_TOP, 16.4, { tone: 'mid' }, { owner: 'pump', steps: 2, bevel: 0.3 });
discAt('pump.cover', frameX([-42, 0, ZC]), 0, 4, 11, { tone: 'mid' }, { owner: 'pump' });
{
  const FV = frameX([-54, 0, ZC]);
  const volute = [[0, 12], [1.2, 15.8, 1], [6, 16.4, 1], [10.8, 15.8, 1], [12, 12]];
  const bolts = G.dotsOf(FV, 12, 13.6, 12, P, { fade: [0.0, 0.3], all: true });
  turned('pump.casing', FV, volute, { tone: 'hi', crease: 'lo' }, { owner: 'pump', extra: Dt(bolts, { size: 0.5, tone: 'mid' }) });
  box('pump.foot', { x: -52, y: -8, w: 8, d: 16, r: 0.6 }, BASE_TOP, 7.4, { tone: 'mid' }, { owner: 'pump', steps: 2 });
  const FN = frameX([-64, 0, ZC]);
  discAt('pump.suction', FN, 0, 10, 6, { tone: 'mid' }, { owner: 'pump' });
  discAt('pump.suction-flange', FN, -3, 0, 9.5, { tone: 'mid' }, { owner: 'pump', extra: Dt(G.dotsOf(FN, -1.5, 9.5, 8, P, { fade: [0.05, 0.35] }), { size: 0.45 }) });
  post('pump.discharge', -48, 0, 4.4, ZC + 16.1, 46, { tone: 'mid' }, { owner: 'pump', steps: 32 });
  const flangeTop = 48.4;
  const holes = Array.from({ length: 8 }, (_, i) => [-48 + 6.1 * Math.cos((i + 0.5) * Math.PI / 4), 6.1 * Math.sin((i + 0.5) * Math.PI / 4)]);
  post('pump.flange', -48, 0, 7.6, 46, flangeTop, { tone: 'mid' }, {
    owner: 'pump', steps: 40, bevel: 0.3,
    extra: `<path class="mf-well" d="${k.ring(-48, 0, 4, flangeTop, P, 36)}"/>` + L(k.ring(-48, 0, 4, flangeTop, P, 36), { tone: 'lo' }) + Dt(holes.map(([x, y]) => at([x, y, flangeTop])), { size: 0.5, tone: 'mid' }),
  });
}

// ---------------------------------------------------------------- settle and assemble
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);
const PLATE_AT = at([(PLATE.x0 + PLATE.x1) / 2, PLATE.y, (PLATE.z0 + PLATE.z1) / 2]);
const world = [
  ...halo,
  ...R.items.map((item) => `<g data-n="${item.name}"${item.attrs ?? ''}>${item.svg}</g>`),
  // a marker for the nameplate: at the chart scenes' camera the pump set is about 60 px wide at 390 px,
  // so a lit plate alone is a dot; stage.js keeps the ring a fixed size on screen
  `<g data-cue="plate"><circle class="mf-mark" data-k="mk-plate" cx="${PLATE_AT[0].toFixed(1)}" cy="${PLATE_AT[1].toFixed(1)}" r="0"/></g>`,
].join('');


// ---------------------------------------------------------------- cards (stage space, over the camera)
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const cue = (name, body) => `<g data-cue="${name}">${body}</g>`;
const hud = [
  g('sect', g('scBase', '') + cue('stator', g('scStator', '')) + cue('rotorC', g('scRotor', '')) + cue('field', g('scField', ''))
    + cue('slipC', g('scSlip', '')) + cue('syncC', g('scSync', '')) + g('scSide', '')),
  g('gear', g('grBase', '') + cue('gearC', g('grIn', ''))),
  g('ie', g('ieBase', '') + cue('ieC', g('ieLadder', '')) + g('ieIn', '')),
  g('wear', g('wrBase', '') + cue('bearing', g('wrBear', '')) + cue('isol', g('wrIsol', '')) + cue('ask', g('wrAsk', ''))),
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
  const put2 = (c, nums) => {
    let s = c === last && c === 'l' ? '' : c;
    for (const v of nums) { const t = n(v); s += (s && !/[MlZ]$/.test(s) && t[0] !== '-' ? ' ' : '') + t; }
    if (!/^[MlZ]/.test(s) && out && !/[MlZ]$/.test(out) && s[0] !== '-') out += ' ';
    out += s;
    last = c;
  };
  for (let i = 0; i < tok.length;) {
    if (/[MLZ]/.test(tok[i])) { cmd = tok[i++]; if (cmd === 'Z') { put2('Z', []); cur = start; } continue; }
    const p = [Math.round(Number(tok[i]) * 10), Math.round(Number(tok[i + 1]) * 10)];
    i += 2;
    if (cmd === 'M') { put2('M', p); cur = p; start = p; cmd = 'L'; } else { put2('l', [p[0] - cur[0], p[1] - cur[1]]); cur = p; }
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
const SIDE = (w0, w1) => ({ from: cam([-4, -6, 24], w0, 104), to: cam([-4, -6, 24], w1, 104) });
const CAM = [
  { from: cam([-4, -6, 26], 660), to: cam([-4, -6, 24], 1900, 104), a: 0.08, b: 0.24 },
  SIDE(1900, 1820),
  SIDE(1880, 1820),
  SIDE(1950, 1820),
  SIDE(1880, 1820),
  SIDE(1900, 1820),
];

// ---------------------------------------------------------------- the film
// One lesson, one film (film split step 6, 11 Dec 2026): the old film "Het draaiveld" served eng.power.basics, now a
// text lesson, and eng.power.motors, which takes the film's id. Its own scenes (field, rotor and slip, speeds, the IE
// class) stay; gap beats carry the points the old film left out (torque and the gearbox, how motors fail).
const MOT = 'eng.power.motors';
const C = {
  ZC, COWL_X, N_FAN, SLIP, TORQUE, IN1, IN3, SAVE, KS, YEAR_H, P_FAN, dur: [],
};
const spec = {
  id: 'eng.power.motors',
  title: { nl: 'Asynchrone motoren', en: 'Induction motors' },
  lessons: [MOT],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['render', 'gearIn', 'wearBase', 'bearIn', 'isolIn', 'askIn', 'ieIn'] },
  scenes: [
    {
      id: 's1', lesson: MOT, level: 1, still: 0.9, title: { nl: 'Het draaiveld', en: 'The rotating field' },
      beats: [
        { nl: 'De {t:Asynchrone motor|asynchrone motor}: de standaardmotor voor pompen, ventilatoren en banden.', en: 'The {t:Induction motor|induction motor}: the standard motor for pumps, fans and conveyors.', cue: { 'Asynchrone motor': 'motor' }, focus: ['motor'], points: ['t1.1'] },
        { nl: 'In de motor zit de stator: het vaste buitendeel, met koperen wikkelingen in groeven.', en: 'In the motor sits the stator: the fixed outer part, with copper windings in slots.', focus: ['stator'], points: ['t1.1'] },
        { nl: 'De drie fasestromen pieken om de beurt, en het veld draait rond.', en: 'The three phase currents peak in turn, and the field turns round.', focus: ['field'], points: ['t1.1'] },
        { nl: 'Hoe snel? Dat hangt af van de netfrequentie en het aantal polen: {n:2}, {n:4}, {n:6} of meer.', en: 'How fast? That depends on the grid frequency and the number of poles: {n:2}, {n:4}, {n:6} or more.', focus: ['field'], points: ['t1.2'] },
      ],
    },
    {
      id: 's2', lesson: MOT, level: 1, still: 0.9, title: { nl: 'De rotor blijft achter', en: 'The rotor lags behind' },
      beats: [
        { nl: 'De {t:Rotor|rotor}: het draaiende deel op de as, met staven als een kooi.', en: 'The {t:Rotor|rotor}: the turning part on the shaft, with bars like a cage.', cue: { Rotor: 'rotorC' }, focus: ['rotorC'] },
        { nl: 'Het veld snijdt door de staven, wekt er stroom in op en sleept de rotor mee.', en: 'The field cuts through the bars, induces a current and drags the rotor along.', focus: ['field', 'rotorC'], points: ['t1.2'] },
        { nl: 'De rotor draait altijd iets langzamer: de {t:Slip|slip}, meestal {n:1} tot {n:5}%.', en: 'The rotor always turns a little slower: the {t:Slip|slip}, typically {n:1} to {n:5}%.', cue: { Slip: 'slipC' }, focus: ['slipC'], points: ['t3.1'] },
        { nl: 'Zonder slip geen stroom in de staven en geen koppel. Meer last, meer slip.', en: 'Without slip, no current in the bars and no torque. More load, more slip.', focus: ['slipC'], points: ['t3.1'] },
      ],
    },
    {
      id: 's3', lesson: MOT, level: 1, still: 0.9, title: { nl: '1.500 tegen 1.470', en: '1,500 against 1,470' },
      beats: [
        { nl: '{t:Synchroon toerental|Synchroon toerental}: {n:120} × {n:50} / {n:4} = {n:1500} toeren per minuut.', en: '{t:Synchronous speed|Synchronous speed}: {n:120} × {n:50} / {n:4} = {n:1500} rpm.', cue: { 'Synchroon toerental': 'syncC' }, focus: ['syncC'], points: ['t2.1'] },
        { nl: 'Met {n:2} polen {n:3000} toeren, met {n:6} polen {n:1000}, met {n:8} polen {n:750}.', en: 'With {n:2} poles {n:3000} rpm, with {n:6} poles {n:1000}, with {n:8} poles {n:750}.', focus: ['syncC'], points: ['t2.1'] },
        { nl: 'Een 4-polige motor draait zo’n {n:1450} tot {n:1480} tpm. Dit plaatje: {n:1470}, slip ({n:1500} − {n:1470}) / {n:1500} = {n:2}%.', en: 'A 4-pole motor turns about {n:1450} to {n:1480} rpm. This plate: {n:1470}, slip ({n:1500} − {n:1470}) / {n:1500} = {n:2}%.', focus: ['slipC', 'plate'], points: ['t3.1', 'ex.text.1'] },
      ],
    },
    {
      id: 's4', lesson: MOT, level: 1, still: 0.9, title: { nl: 'Koppel en vermogen', en: 'Torque and power' },
      beats: [
        { nl: 'Koppel en vermogen hangen samen via het toerental: kW = Nm × tpm / {n:9550}.', en: 'Torque and power are linked through speed: kW = Nm × rpm / {n:9550}.', read: { nl: '{n:15} kW op {n:1460} tpm is zo’n {n:98} Nm', en: '{n:15} kW at {n:1460} rpm is about {n:98} Nm' }, focus: ['motor'], points: ['t4.1'] },
        { nl: 'Een tandwielkast verlaagt het toerental en verhoogt het koppel in dezelfde verhouding, min zijn verliezen.', en: 'A gearbox lowers the speed and raises the torque by the same ratio, minus its losses.', focus: null, points: ['t4.1'] },
        { nl: 'Deze motor: {n:30} kW op {n:1470} tpm geeft zo’n {n:195} Nm nominaal koppel.', en: 'This motor: {n:30} kW at {n:1470} rpm gives about {n:195} Nm rated torque.', read: { nl: '{n:30} × {n:9550} / {n:1470} = {n:195} Nm', en: '{n:30} × {n:9550} / {n:1470} = {n:195} Nm' }, focus: ['motor'], points: ['ex.text.1'] },
        { nl: 'Draait een motor duidelijk langzamer dan zijn plaatje? Dan draagt hij meer dan zijn nominale belasting.', en: 'Does a motor turn clearly slower than its plate? Then it carries more than its rated load.', focus: ['plate'], points: ['t4.2'] },
      ],
    },
    {
      id: 's5', lesson: MOT, level: 1, still: 0.92, title: { nl: 'De IE-klasse', en: 'The IE class' },
      beats: [
        { nl: 'De {t:IE-klasse|IE-klasse}: rendement in klassen, IE1 tot IE5 (IEC 60034-30-1), op het typeplaatje.', en: 'The {t:IE class|IE class}: efficiency in classes, IE1 to IE5 (IEC 60034-30-1), on the nameplate.', cue: { 'IE-klasse': 'ieC' }, focus: ['plate'], points: ['t5.1'] },
        { nl: 'EU: minstens IE3 voor de meeste nieuwe motoren van {n:0.75} tot {n:1000} kW (2021); IE4 van {n:75} tot {n:200} kW (2023).', en: 'EU: at least IE3 for most new motors from {n:0.75} to {n:1000} kW (2021); IE4 from {n:75} to {n:200} kW (2023).', focus: ['ieC'], points: ['t5.1'] },
        { nl: 'Hogere klasse loont bij veel draaiuren: {n:1}% van {n:75} kW over {n:6000} uur is {n:4500} kWh per jaar.', en: 'A higher class pays off with many hours: {n:1}% of {n:75} kW over {n:6000} hours is {n:4500} kWh a year.', focus: ['ieC'], points: ['t5.2'] },
        { nl: '{n:25} kW aan de as: IE1, zo’n {n:90}%, neemt {n:27.8} kW op; IE3, {n:93.6}%, {n:26.7} kW.', en: '{n:25} kW at the shaft: IE1, about {n:90}%, draws {n:27.8} kW; IE3, {n:93.6}%, {n:26.7} kW.', focus: ['motor'], points: ['ex.text.2'] },
        { nl: '{n:1.1} kW × {n:6000} uur ≈ {n:6400} kWh, €{n:960} per jaar bij €{n:0.15}: loont als de oude stukgaat.', en: '{n:1.1} kW × {n:6000} hours ≈ {n:6400} kWh, €{n:960} a year at €{n:0.15}: pays when the old one fails.', focus: ['motor'], points: ['ex.text.3'] },
      ],
    },
    {
      id: 's6', lesson: MOT, level: 1, still: 0.9, title: { nl: 'Hoe motoren uitvallen', en: 'How motors fail' },
      beats: [
        { nl: 'De meeste storingen zitten in de lagers en in de wikkelisolatie.', en: 'Most failures are in the bearings and the winding insulation.', focus: ['motor'], points: ['t6.1'] },
        { nl: '{t:Isolatieklasse|Isolatieklasse} F, de meest gangbare: de isolatie is gemaakt voor {n:155} °C.', en: '{t:Insulation class|Insulation class} F, the most common: the insulation is made for {n:155} °C.', cue: { Isolatieklasse: 'isol' }, focus: ['isol'], points: ['t6.1'] },
        { nl: 'Vuistregel: elke {n:10} °C te warm halveert ruwweg de levensduur van de wikkeling.', en: 'Rule of thumb: every {n:10} °C too hot roughly halves the life of the winding.', focus: ['isol', 'motor'], points: ['t6.1'] },
        { nl: 'Een lager hoor je als gerommel of gejank; warmte voel je aan de behuizing.', en: 'You hear a bearing as rumbling or whining; you feel heat on the housing.', focus: ['bearing', 'motor'], points: ['t6.2'] },
        { nl: 'Herwikkelen of een nieuwe IE3? Experts verschillen. Vraag naar temperatuur, trillingen en starts per uur.', en: 'Rewind or a new IE3? Experts differ. Ask about temperature, vibration and starts per hour.', focus: ['ask'], points: ['t6.2'] },
      ],
    },
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration
// What the voice says, per scene and beat; the film replaces the lesson text, so this explains fully. No "/", "&" or
// "·" in the spoken text; kW and kWh are written out because espeak-ng spells them as letters, and nothing is
// calculated aloud: the sums stay on the captions and read chips, the voice gives the result. Dutch words checked with
// espeak-ng phonemes: IE1 to IE5 (read as the vowel "ie"), typeplaatje and isolatieklasse get Dutch spoken forms in
// films/_kit/timeline.mjs (SAY); inductiemotor, achterna, ventilatormotor, vuistregel, levensduur, kapotgaat and
// hetzelfde (stress on the wrong syllable) are kept out of the Dutch narration.
const SAY = [
  [ // s1 the rotating field
    { nl: 'Pompen, ventilatoren, transportbanden en compressoren draaien bijna allemaal op een {t:Asynchrone motor|asynchrone motor}. Die heet ook kooiankermotor. Hij is robuust, goedkoop en heeft weinig onderhoud nodig.',
      en: 'Pumps, fans, conveyors and compressors almost all run on an {t:Induction motor|induction motor}. It is also called a squirrel-cage motor, and it is robust, cheap and low on maintenance.' },
    { nl: 'In doorsnede zie je het vaste buitendeel. Dat is de stator, met koperen wikkelingen in de groeven, een set per fase.',
      en: 'In cross-section you see the fixed outer part. That is the stator, with copper windings in its slots, one set per phase.' },
    { nl: 'De stromen in de drie fasen pieken om de beurt, dus het magnetisch veld schuift steeds op en draait rond. Er beweegt niets, en toch draait het veld.',
      en: 'The three phase currents peak in turn, so the magnetic field keeps shifting and turns round. Nothing moves, and yet the field turns.' },
    { nl: 'Hoe snel hangt af van de netfrequentie en het aantal polen. Dat zijn de magnetische polen die de wikkelingen vormen. Er zijn er {n:2}, {n:4}, {n:6} of meer.',
      en: 'How fast depends on the grid frequency and the number of poles. Those are the magnetic poles the windings form. There are {n:2}, {n:4}, {n:6} or more.' },
  ],
  [ // s2 the rotor lags behind
    { nl: 'In de stator draait de {t:Rotor|rotor} op de as. Stalen plaatjes met staven erdoor, aan de uiteinden verbonden door ringen, vormen een kooi.',
      en: 'Inside, the {t:Rotor|rotor} turns on the shaft. Steel sheets with bars through them, joined at the ends by rings, form a cage.' },
    { nl: 'Het draaiveld snijdt door de staven en wekt er stroom in op. Die stroom maakt een eigen veld, en zo sleept het veld de rotor mee.',
      en: 'The rotating field cuts through the bars and induces a current in them. That current makes a field of its own, and so the rotor is dragged along.' },
    { nl: 'Maar hij haalt het veld nooit in. Het verschil heet de {t:Slip|slip}, meestal {n:1} tot {n:5} procent. Daarom heet de motor asynchroon.',
      en: 'But it never catches the field. The difference is called the {t:Slip|slip}, typically {n:1} to {n:5} percent. That is why the motor is called asynchronous.' },
    { nl: 'Zonder slip geen stroom in de staven, en geen koppel. Hoe zwaarder de last, hoe meer slip.',
      en: 'Without slip, no current in the bars and no torque. The heavier the load, the more slip.' },
  ],
  [ // s3 1.500 against 1.470
    { nl: 'Het veld draait met het {t:Synchroon toerental|synchrone toerental}. Dat is {n:120} keer de frequentie, gedeeld door het aantal polen. Bij {n:50} hertz en {n:4} polen komt dat op {n:1500} toeren per minuut.',
      en: 'The field turns at the {t:Synchronous speed|synchronous speed}. That is {n:120} times the frequency, divided by the number of poles. At {n:50} hertz and {n:4} poles it comes to {n:1500} revolutions per minute.' },
    { nl: 'Twee polen geven {n:3000} toeren, zes polen {n:1000} en acht polen {n:750}.',
      en: 'Two poles give {n:3000} rpm, six poles {n:1000} and eight poles {n:750}.' },
    { nl: 'Een motor met vier polen draait in werkelijkheid zo’n {n:1450} tot {n:1480} toeren. Op het plaatje van deze motor staat {n:1470}. Dat is een slip van {n:2} procent.',
      en: 'A motor with four poles in reality turns about {n:1450} to {n:1480} rpm. The plate of this motor says {n:1470}. That is a slip of {n:2} percent.' },
  ],
  [ // s4 torque and power
    { nl: 'Koppel en vermogen hangen samen via het toerental. Een motor van {n:15} kilowatt op {n:1460} toeren levert zo’n {n:98} newtonmeter.',
      en: 'Torque and power are linked through speed. A motor of {n:15} kilowatts at {n:1460} rpm delivers about {n:98} newton metres.' },
    { nl: 'Een tandwielkast verlaagt het toerental en verhoogt het koppel in dezelfde verhouding, min zijn verliezen. Langzamer eruit, meer koppel.',
      en: 'A gearbox lowers the speed and raises the torque by the same ratio, minus its losses. Slower out, more torque.' },
    { nl: 'Onze motor van {n:30} kilowatt op {n:1470} toeren levert zo’n {n:195} newtonmeter. Dat is zijn nominale koppel.',
      en: 'Our motor of {n:30} kilowatts at {n:1470} rpm delivers about {n:195} newton metres. That is its rated torque.' },
    { nl: 'Draait een motor duidelijk langzamer dan het toerental op zijn plaatje, dan draagt hij meer dan zijn nominale belasting.',
      en: 'If a motor runs clearly slower than the speed on its plate, it carries more than its rated load.' },
  ],
  [ // s5 the IE class
    { nl: 'Op het plaatje staat ook de {t:IE-klasse|IE-klasse}. Dat is het rendement in klassen, van IE1 tot IE5.',
      en: 'The plate also shows the {t:IE class|IE class}. That is efficiency in classes, from IE1 to IE5.' },
    { nl: 'In de EU moeten de meeste nieuwe motoren van {n:0.75} tot {n:1000} kilowatt sinds 2021 minstens IE3 zijn. Van {n:75} tot {n:200} kilowatt is het meestal IE4, sinds 2023.',
      en: 'In the EU, most new motors from {n:0.75} to {n:1000} kilowatts must be at least IE3 since 2021. From {n:75} to {n:200} kilowatts it is mostly IE4, since 2023.' },
    { nl: 'Een hogere klasse levert het meest op bij motoren die veel uren draaien. Eén procent van {n:75} kilowatt, over {n:6000} uur, is {n:4500} kilowattuur per jaar.',
      en: 'A higher class pays most for motors that run many hours. One percent of {n:75} kilowatts, over {n:6000} hours, is {n:4500} kilowatt hours a year.' },
    { nl: 'Een oude IE1 met zo’n {n:90} procent neemt voor {n:25} kilowatt aan de as {n:27.8} kilowatt op. Een IE3 met {n:93.6} procent neemt {n:26.7}.',
      en: 'An old IE1 at about {n:90} percent, delivering {n:25} kilowatts at the shaft, draws {n:27.8} kilowatts. An IE3 at {n:93.6} percent draws {n:26.7}.' },
    { nl: 'Dat scheelt {n:1.1} kilowatt. Zo’n {n:6400} kilowattuur en {n:960} euro per jaar, bij {n:0.15} euro per kilowattuur. De moeite waard als de oude het begeeft, zelden een reden om een gezonde te vervangen.',
      en: 'That saves {n:1.1} kilowatts. About {n:6400} kilowatt hours and {n:960} euros a year, at {n:0.15} euros per kilowatt hour. Worth it when the old one fails, rarely a reason to replace a healthy one.' },
  ],
  [ // s6 how motors fail
    { nl: 'Wat valt er in zo’n motor uit? De meeste storingen zitten in de lagers en in de wikkelisolatie.',
      en: 'What fails in such a motor? Most failures are in the bearings and the winding insulation.' },
    { nl: 'De {t:Isolatieklasse|isolatieklasse} geeft de hoogste temperatuur waarvoor de isolatie van de wikkeling is gemaakt. Klasse F, de meest gangbare, staat voor {n:155} graden.',
      en: 'The {t:Insulation class|insulation class} gives the highest temperature the winding insulation is made for. Class F, the most common, stands for {n:155} degrees.' },
    { nl: 'Warmte sloopt isolatie. Een gangbare regel is dat elke {n:10} graden boven de toegestane temperatuur halveert ruwweg de levensduur van de wikkeling.',
      en: 'Heat destroys insulation. A common rule of thumb is that every {n:10} degrees above the allowed temperature roughly halves the life of the winding.' },
    { nl: 'Lagerproblemen hoor je als gerommel of gejank, en warmte voel je aan de behuizing.',
      en: 'You hear bearing problems as rumbling or whining, and you feel heat on the housing.' },
    { nl: 'Loont het herwikkelen van een doorgebrande motor, of is een nieuwe IE3 over zijn levensduur goedkoper? Experts verschillen. Vraag naar temperatuur, trillingen en starts per uur.',
      en: 'Is rewinding a burnt-out motor worth it, or is a new IE3 cheaper over its life? Experts differ. Ask about temperature, vibration and starts per hour.' },
  ],
];
// scene length: what the captions and the narration need, as in the other split films
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
});
C.dur = spec.scenes.map((s) => s.dur);
// Each beat's still (reduced motion) sits late in its own share of the scene,
// where the stage has finished that beat's move.
{
  const resolved = resolveFilm(spec, await allLessons());
  resolved.scenes.forEach((rs, si) => {
    const st = beatStarts(rs, 'nl');
    spec.scenes[si].beats.forEach((b, bi) => {
      const a0 = st[bi] / rs.dur;
      const a1 = bi + 1 < st.length ? st[bi + 1] / rs.dur : 1;
      b.still = Math.round((a0 + 0.86 * (a1 - a0)) * 1000) / 1000;
    });
  });
}

// ---------------------------------------------------------------- page script and styles
const lean = (src) => src.replace(/^[ \t]*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '');
const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`;
const stageScript = kitScript() + '\n' + preamble + lean(readFileSync(join(HERE, 'stage.js'), 'utf8'))
  + '\n;\n' + readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8');

const css = `
.mf-glass{fill:var(--anatomy-shade-0);stroke:none}
.mf-well{fill:var(--anatomy-shade-0);stroke:none}
.mf-card{fill:var(--anatomy-face);stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linejoin:round}
.mf-mark{fill:none;stroke:var(--fp-accent);stroke-width:2px;opacity:0}
[data-cue][data-on] .mf-mark{opacity:1}
.mf-scr{fill:none;stroke:var(--fp-accent);stroke-width:.7px;stroke-linejoin:round;stroke-linecap:round}
.mf-area{fill:color-mix(in srgb,var(--fp-accent) 32%,transparent);stroke:none}
[data-lit] .iso-fill,[data-lit] .iso-top,[data-lit] .iso-shade{fill:var(--fp-accent)}
.mf-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.mf-tile{fill:var(--anatomy-shade-2);stroke:var(--anatomy-lo);stroke-width:.8}
.mf-iron{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.2}
.mf-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.mf-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.mf-big{fill:var(--anatomy-strong);font-family:var(--anatomy-mono);font-weight:700}
.mf-mono{fill:var(--anatomy-text);font-family:var(--anatomy-mono);font-weight:600}
.mf-on{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
.mf-axis{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2}
.mf-grid{fill:none;stroke:var(--fp-hair);stroke-width:1}
.mf-line{fill:none;stroke:var(--anatomy-hi);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.mf-l2{fill:none;stroke:var(--anatomy-mid);stroke-width:2.2;stroke-dasharray:9 5;stroke-linecap:round}
.mf-l3{fill:none;stroke:var(--anatomy-lo);stroke-width:2.2;stroke-dasharray:2 5;stroke-linecap:round}
.mf-dash{fill:none;stroke:var(--fp-accent);stroke-width:2;stroke-dasharray:5 4;stroke-linecap:round}
.mf-dot{fill:var(--anatomy-hi)}
.mf-hollow{fill:var(--anatomy-shade-0);stroke:var(--anatomy-hi);stroke-width:1.6}
.mf-acc{fill:var(--fp-accent);stroke:none}
.mf-accl{fill:none;stroke:var(--fp-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.mf-accf{fill:color-mix(in srgb,var(--fp-accent) 18%,transparent);stroke:var(--fp-accent);stroke-width:1.4}
.mf-band{fill:color-mix(in srgb,var(--anatomy-mid) 16%,transparent);stroke:none}
.mf-cu{fill:var(--fp-accent)}
.mf-cuN{fill:var(--anatomy-mid)}
.fp-meter{fill:var(--anatomy-mid)}
.fp-meter[data-top]{fill:var(--fp-accent)}
[data-cue][data-on] .mf-line,[data-cue][data-on] .mf-l2,[data-cue][data-on] .mf-l3{stroke:var(--fp-accent);stroke-width:2.6}
[data-cue][data-on] .mf-band{fill:color-mix(in srgb,var(--fp-accent) 26%,transparent)}
[data-cue][data-on] .mf-tile,[data-cue][data-on] .mf-iron{stroke:var(--fp-accent);stroke-width:2}
[data-cue][data-on] .mf-txt,[data-cue][data-on] .mf-mono{fill:var(--fp-accent-text)}
[data-cue][data-on] .mf-dot{fill:var(--fp-accent)}
[data-cue][data-on] .fp-meter{fill:var(--fp-accent)}
`;

const label = {
  nl: 'Een pompset met elektromotor, voedingskabel en een energiemeter die vermogen en energie tekent. Kaarten tonen de meterwaarden, de rendementsketen, de drie fasen, de arbeidsfactor, een doorsnede van de motor met draaiveld en kooirotor, de toerentallen, het typeplaatje en twee IE-klassen.',
  en: 'A pump set with an electric motor, its supply cable and an energy meter that draws power and energy. Cards show the meter readings, the efficiency chain, the three phases, the power factor, a section through the motor with the rotating field and cage rotor, the speeds, the nameplate and two IE classes.',
};

const { data } = await defineFilm(spec, { svg, script: stageScript, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  A.auditOrExit(R, P);
}
