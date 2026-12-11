// Dev tool, not shipped. Builds the explainer film "Spanning, rek en stijfheid /
// Stress, strain and stiffness" for the topic Krachten, momenten en spanning of
// Materialen en sterkte: level 2, eng.mechanics.stress (Spanning, rek en stijfheid).
//
//   node films/eng.mechanics.stress/build.mjs            build the page
//   node films/eng.mechanics.stress/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.mechanics.stress.html: one offline page
// with the anatomy kit, the stage script and the player inlined.
// Storyboard: docs/superpowers/plans/2026-11-07-v14-explainer-films.md, 3.5.
//
// The drawing is a hall portal: two I-section columns on base plates with anchor
// nuts, a top girder with stiffeners, two hanger rods of 2 m on lugs, clevises,
// pins and a turnbuckle, a runway beam with end stops, a trolley carrying a chain
// hoist with its WLL plate, a hook block, a two-leg sling and a crate. The rods
// stretch (drawn exaggerated) and one is sawn through to show its cross-section.
// Cards in stage space, in the style of eng.mechanics.strength, carry the sums;
// each is labelled "voorbeeld" or "schema".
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
const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the lessons (the build fails if a value drifts); the {n:...}
// numbers are then checked against the Dutch lesson text by defineFilm.
// Facts, as in the lessons and in standard texts (Hibbeler, Mechanics of Materials; Gere): normal stress
// sigma = F/A, in N/mm² = MPa; strain epsilon = dL/L; Hooke sigma = E * epsilon in the elastic range; E about 210 GPa
// for steel and 70 GPa for aluminium; a rectangle's bending stiffness grows with b*h^3/12.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol) => Math.abs(a - b) <= tol;
// equilibrium: a beam hung from two rods SPAN apart, a load F at a from the left rod
const SPAN = 2;
const LOAD = 6;
const split = (a) => [LOAD * (SPAN - a) / SPAN, LOAD * a / SPAN];
assert(split(1)[0] === 3 && split(1)[1] === 3, '6 kN in the middle: 3 kN per support');
assert(near(split(1.8)[0] + split(1.8)[1], LOAD, 1e-9) && split(1.8)[1] > 5, 'near one support it takes nearly all; the total stays');
// the tie rod
const D = 20;
const AREA = Math.round(Math.PI * (D / 2) ** 2);
const F_ROD = 31.4;
const SIG = (F_ROD * 1000) / AREA;
assert(AREA === 314 && near(SIG, 100, 1e-9), 'Ø20 → 314 mm²; 31.400 / 314 = 100 MPa');
assert(near(10000 / 100, 100, 1e-9), '10 kN on 100 mm² is 100 MPa too');
const E_ST = 210000;
const E_AL = 70000;
const LEN = 2000;
const EPS = SIG / E_ST;
const DL_ST = EPS * LEN;
const DL_AL = (SIG / E_AL) * LEN;
assert(near(EPS, 0.000476, 5e-7) && near(DL_ST, 0.95, 0.005) && near(DL_AL, 2.86, 0.005) && near(DL_AL / DL_ST, 3, 1e-9), 'strain 0,000476; 0,95 mm; aluminium 2,86 mm, three times');
assert(near(0.5 / 1000, 0.0005, 1e-12), '0,5 mm on 1.000 mm is a strain of 0,0005');
assert(2 ** 3 === 8, 'twice as tall, eight times as stiff');

// ---------------------------------------------------------------- the world
// World units are centimetres, z up, x to the right, +y toward the viewer.
const W = 640;
const H = 400;
const AZ = 50;
const PIL = { x: -34, y: -30, w: 34, d: 60, r: 1 }; // the old bracket pillar still frames the projection
const PIL_Z = 250;
// the portal (the hanger rods at x = ±100, 2 m apart, 2 m long)
const COLX = 150;
const GIR_Z = [336, 352];
const ROD = { x: 100, r: 1.6, z0: 124, z1: 324, tb: [216, 232] };
assert((ROD.z1 - ROD.z0) === LEN / 10 && 2 * ROD.x === SPAN * 100, 'the rods are 2 m long and 2 m apart');
const RB_Z = [96, 112];
const RB_X = 125;

const FIT = [
  ...k.boxCorners({ x: -COLX - 12, y: -12, w: 2 * COLX + 24, d: 24 }, 0, GIR_Z[1]),
  ...k.boxCorners(PIL, 0, PIL_Z), [95, 0, 170],
];
const P = k.fitProjection(FIT, W, H, { pad: 14, azimuth: AZ, elevation: 22 });
const at = (point) => k.iso(point, P);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (points, style) => k.dotsSvg(points, style);
const S = (paths, style) => k.solidSvg(paths, style);
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Zv = [0, 0, 1];
const frameX = (o) => G.frameOf(o, X, Y, Zv);
const frameY = (o) => G.frameOf(o, Y, Zv, X);
const planeY = (y) => k.sideMatrix([0, y], 0, P, 'left');
const planeX = (x) => k.sideMatrix([x, 0], 0, P, 'right');
const flatRect = (x0, z0, x1, z1, r, steps = 4) => k.pathOf(k.roundedPlan({ x: x0, y: z0, w: x1 - x0, d: z1 - z0, r }, steps).map(([u, z]) => [u, -z]), true);
const box = (plan, z0, z1, style = {}, { steps = 3, bevel = 0, inner = '', extra = '' } = {}) => S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
const post = (cx, cy, r, z0, z1, style = {}, { steps = 28, bevel = 0, inner = '', extra = '' } = {}) => S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), { tone: 'mid', ...style, inner }) + extra;
const disc = (F, s0, s1, r, style = {}, { steps, extra = '' } = {}) => S(G.disc(s0, s1, r, F, P, steps ? { steps } : {}), { tone: 'mid', ...style }) + extra;
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const cueG = (name, body) => `<g data-cue="${name}">${body}</g>`;
// a face plate on the face y = fy: a card with three printed rule lines and four screws
const plate = (fy, x0, z0, x1, z1) => [
  `<g transform="${planeY(fy)}">`,
  `<path class="ml-card" d="${flatRect(x0, z0, x1, z1, 0.5)}"/>`,
  `<path class="iso-line" data-tone="lo" data-free="" d="${[0.3, 0.5, 0.7].map((f, i) => `M${(x0 + 1.2).toFixed(1)} ${(-(z1 - (z1 - z0) * f)).toFixed(1)}H${(x1 - 1.2 - i * (x1 - x0) * 0.18).toFixed(1)}`).join('')}"/>`,
  '</g>',
  Dt([[x0 + 0.7, fy, z0 + 0.7], [x1 - 0.7, fy, z0 + 0.7], [x0 + 0.7, fy, z1 - 0.7], [x1 - 0.7, fy, z1 - 0.7]].map(at), { size: 0.36 }),
].join('');
// an I-section along x: bottom flange, web, top flange (painted in that order)
const ibeam = (x0, x1, z0, z1, half, tf, style = { tone: 'mid' }, between = '', front = '') => {
  const pl = { x: x0, y: -half, w: x1 - x0, d: 2 * half, r: 0.3 };
  return box(pl, z0, z0 + tf, style, { steps: 2 })
    + between
    + box({ x: x0, y: -0.7, w: x1 - x0, d: 1.4, r: 0.2 }, z0 + tf, z1 - tf, style, { steps: 2 })
    + front
    + box(pl, z1 - tf, z1, style, { steps: 2, extra: L(k.planOutline(k.insetPlan(pl, 1.4), z1, P, 2), { tone: 'faint' }) });
};

// ---------------------------------------------------------------- set B: the portal
const B = [];
B.push(`<path class="iso-halo" d="${k.haloOf({ x: -COLX - 14, y: -14, w: 2 * COLX + 28, d: 28, r: 6 }, 0, 2, P)}"/>`);
// the column at x = cx: base plate, anchor nuts, flanges and web, cap plate
const column = (cx) => {
  const out = [];
  const bp = { x: cx - 13, y: -13, w: 26, d: 26, r: 0.8 };
  out.push(box(bp, 0, 2, { tone: 'lo' }, { steps: 2 }));
  for (const [x, y] of k.corners(bp, 3.4)) out.push(post(x, y, 1.6, 2, 3.4, { tone: 'mid' }, { steps: 6 }) + post(x, y, 0.8, 3.4, 4.6, { tone: 'hi', crease: 'none' }, { steps: 12 }));
  out.push(box({ x: cx - 8, y: -8, w: 1.4, d: 16, r: 0.2 }, 2, GIR_Z[0] - 1.4, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: cx - 6.6, y: -0.6, w: 13.2, d: 1.2, r: 0.1 }, 2, GIR_Z[0] - 1.4, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: cx + 6.6, y: -8, w: 1.4, d: 16, r: 0.2 }, 2, GIR_Z[0] - 1.4, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: cx - 10, y: -9, w: 20, d: 18, r: 0.4 }, GIR_Z[0] - 1.4, GIR_Z[0], { tone: 'mid' }, { steps: 2 }));
  return out.join('');
};
B.push(column(-COLX), column(COLX));
// the hangers' upper half: a lug under the girder, a clevis with its pin
const clevis = (x, zLug0, zLug1, zFork0, zFork1, pinZ, up) => {
  const out = [];
  out.push(box({ x: x - 2.6, y: -2.4, w: 5.2, d: 0.8, r: 0.2 }, zFork0, zFork1, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: x - 3.2, y: -0.6, w: 6.4, d: 1.2, r: 0.3 }, zLug0, zLug1, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: x - 2.6, y: 1.6, w: 5.2, d: 0.8, r: 0.2 }, zFork0, zFork1, { tone: 'mid' }, { steps: 2 }));
  out.push(disc(frameY([x, 2.4, pinZ]), 0, 0.7, 1.1, { tone: 'hi' }, { extra: Dt([at([x, 3.1, pinZ])], { size: 0.3, tone: 'hi' }) }));
  const zb = up ? zFork0 - 3.2 : zFork1;
  out.push(box({ x: x - 2.6, y: -2.4, w: 5.2, d: 4.8, r: 0.4 }, zb, zb + 3.2, { tone: 'mid' }, { steps: 2 }));
  return out.join('');
};
B.push(cueG('hang', clevis(-ROD.x, GIR_Z[0] - 8, GIR_Z[0], ROD.z1 + 3.2, ROD.z1 + 10, ROD.z1 + 6.6, true) + clevis(ROD.x, GIR_Z[0] - 8, GIR_Z[0], ROD.z1 + 3.2, ROD.z1 + 10, ROD.z1 + 6.6, true)));
// the rods (live: they stretch, one is sawn through)
B.push(cueG('rod', g('rods', '')) + cueG('secC', g('cut', '')));
// the girder with a stiffener pair over each column and a name plate
{
  const stiff = [-COLX, COLX].map((x) => box({ x: x - 0.6, y: 0.7, w: 1.2, d: 6, r: 0.1 }, GIR_Z[0] + 1.6, GIR_Z[1] - 1.6, { tone: 'mid' }, { steps: 2 })).join('');
  B.push(ibeam(-COLX - 12, COLX + 12, GIR_Z[0], GIR_Z[1], 8, 1.6, { tone: 'mid' }, '', stiff + plate(0.71, -10, GIR_Z[0] + 4, 10, GIR_Z[1] - 4)));
}
// the runway group (live: it drops by the rods' stretch): the beam, the lower
// lugs, the trolley with the hoist, the sling and the crate
// The trolley is drawn once at x = 0 and moved along the beam by the page.
const WZ = RB_Z[0] + 1.6 + 2.4; // the wheels' axle height: they run on the bottom flange
const trolB = box({ x: -9, y: -10.4, w: 18, d: 1.2, r: 0.3 }, 88, 106, { tone: 'mid' }, { steps: 2 });
const wheel = (x, y0) => disc(frameY([x, y0, WZ]), 0, 2, 2.4, { tone: 'mid' }, { extra: Dt([at([x, y0 + 2, WZ])], { size: 0.3, tone: 'hi' }) });
const wheelsB = wheel(-5, -5.2) + wheel(5, -5.2);
const wheelsF = wheel(-5, 2.6) + wheel(5, 2.6);
const HOOK = [0, 0, 36];
const LIFT = [[-15, 0, 22], [15, 0, 22]];
const trolF = (() => {
  const out = [];
  out.push(box({ x: -9, y: -10.4, w: 18, d: 21.6, r: 0.4 }, 85, 88, { tone: 'mid' }, { steps: 2 }));
  out.push(box({ x: -9, y: 9.2, w: 18, d: 1.2, r: 0.3 }, 85, 106, { tone: 'mid' }, { steps: 2, extra: Dt([[-5, 10.4, WZ], [5, 10.4, WZ], [-7, 10.4, 87], [7, 10.4, 87]].map(at), { size: 0.4, tone: 'hi' }) }));
  out.push(box({ x: -2, y: -1.5, w: 4, d: 3, r: 0.3 }, 82, 85, { tone: 'mid' }, { steps: 2 }));
  const HB = { x: -7.5, y: -6.5, w: 15, d: 13, r: 2.5 };
  out.push(box(HB, 58, 82, { tone: 'hi' }, { steps: 3, bevel: 0.8, inner: L(k.sideSeam(HB, 78, P, 3), { tone: 'faint' }) + L(k.sideSeam(HB, 62, P, 3), { tone: 'faint' }),
    extra: L(k.planOutline(k.insetPlan(HB, 1.6), 82, P, 3), { tone: 'faint' }) }));
  out.push(cueG('wll', plate(HB.y + HB.d, -5, 65, 5, 74)));
  const FW = frameX([HB.x + HB.w, 0, 72]);
  out.push(disc(FW, 0, 1.2, 6.2, { tone: 'mid' }) + disc(FW, 1.2, 2.2, 1.6, { tone: 'hi' }, { extra: Dt([at([HB.x + HB.w + 2.2, 0, 72])], { size: 0.3, tone: 'hi' }) }));
  // the hand chain hangs from the wheel's rim in a loop
  out.push(`<path class="ml-chain" d="M${at([9.4, -2, 66]).join(' ')}L${at([9.4, -2, 30]).join(' ')}L${at([9.4, 2, 30]).join(' ')}L${at([9.4, 2, 66]).join(' ')}"/>`);
  // the bobbing set: load chain, hook block, hook, sling and crate
  const hs = [];
  hs.push(`<path class="ml-chain" d="M${at([0, 0, 58]).join(' ')}L${at([0, 0, 46]).join(' ')}"/>`);
  hs.push(box({ x: -3, y: -2.4, w: 6, d: 4.8, r: 0.8 }, 40, 46, { tone: 'mid' }, { steps: 2, extra: Dt([at([0, 2.4, 43])], { size: 0.4, tone: 'hi' }) }));
  const hk = [[0, 0, 40], [0, 0, 38], [1.6, 0, 36.6], [1.4, 0, 34.4], [0, 0, 33.6], [-1.4, 0, 34.4], [-1.6, 0, 35.6]].map(at);
  hs.push(`<path class="ml-hook" d="M${hk.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}"/>`);
  const crate = { x: -20, y: -14, w: 40, d: 28, r: 0.6 };
  hs.push(cueG('crate', box(crate, 4, 22, { tone: 'hi' }, { steps: 2, bevel: 0.4, inner: L(k.sideSeam(crate, 10, P, 2), { tone: 'faint' }) + L(k.sideSeam(crate, 16, P, 2), { tone: 'faint' }),
    extra: L(k.planOutline(k.insetPlan(crate, 2.4), 22, P, 2), { tone: 'faint' }) + Dt(k.corners(crate, 1.4).map(([x, y]) => at([x, y, 22])), { size: 0.45 })
      + LIFT.map((p) => disc(frameY([p[0], -1, p[2] + 1.2]), 0, 2, 1.2, { tone: 'mid' })).join('') })));
  hs.push(`<path class="ml-sling" d="M${at(LIFT[0]).map((v) => v.toFixed(1)).join(' ')}L${at([0, 0, 34]).map((v) => v.toFixed(1)).join(' ')}L${at(LIFT[1]).map((v) => v.toFixed(1)).join(' ')}"/>`);
  out.push(g('hookset', hs.join('')));
  return out.join('');
})();
{
  const back = [];
  const front = [];
  back.push(g('trolB', trolB));
  const lugs = clevis(-ROD.x, RB_Z[1], RB_Z[1] + 8, RB_Z[1] + 2, RB_Z[1] + 8.8, RB_Z[1] + 5.4, false)
    + clevis(ROD.x, RB_Z[1], RB_Z[1] + 8, RB_Z[1] + 2, RB_Z[1] + 8.8, RB_Z[1] + 5.4, false);
  const stops = [-RB_X + 2, RB_X - 4].map((x) => box({ x, y: -6.5, w: 2, d: 13, r: 0.2 }, RB_Z[0] + 1.6, RB_Z[0] + 5, { tone: 'mid' }, { steps: 2 })).join('');
  const beam = ibeam(-RB_X, RB_X, RB_Z[0], RB_Z[1], 7, 1.6, { tone: 'mid' }, g('wheelsB', wheelsB) + stops, g('wheelsF', wheelsF));
  front.push(cueG('beam', beam));
  front.push(cueG('hang', lugs));
  front.push(g('trolF', trolF));
  B.push(g('runway', back.join('') + front.join('')));
}
// the force arrows of set A and set B, drawn in world space over the parts
const setB = B.join('');
const world = g('setB', setB);

// ---------------------------------------------------------------- cards (stage space, over the camera)
const hud = [
  g('cS', cueG('secC', g('cSIn', ''))),
  g('cE', g('cEIn', '') + cueG('strain', g('cEStr', '')) + cueG('eLines', g('cELines', ''))),
  g('cK', g('cKIn', '') + cueG('stiffC', g('cKStiff', '')) + cueG('strC', g('cKStr', ''))),
].join('');

// Static paths written with relative line-tos (the helper from the measuring
// film, as in eng.mechanics.tensile): the same points, about a third fewer
// bytes. Each rewrite is read back to prove it exact.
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
const BROD = cam([ROD.x, 0, 250], 300, 168);
const CAM = [
  { from: cam([0, 0, 176], 700, 168), to: BROD, a: 0.1, b: 0.7 },
  { from: BROD, to: cam([ROD.x, 0, 276], 150, 168), a: 0.12, b: 0.3 },
  { from: BROD, to: cam([ROD.x, 0, 210], 520, 168), a: 0.05, b: 0.4 },
  { from: cam([20, 0, 190], 600, 168), to: cam([0, 0, 120], 500, 168), a: 0.5, b: 0.75 },
];

// ---------------------------------------------------------------- the film
// One lesson, one film (film split step 6, 11 Dec 2026): the old film "Kracht, moment en spanning" served
// eng.mechanics.forces (now a text lesson with pictures) and eng.mechanics.stress, which takes the film's id. Its own
// scenes (stress, strain and stiffness of the material, stiff or strong) stay on the portal's hanger rods. A short
// opening names the question, because this film no longer starts in the family's first scene.
const STR = 'eng.mechanics.stress';
const C = {
  COLX, ROD, RB_Z, RB_X, GIR_Z, SPAN, LOAD, AREA, F_ROD, SIG, E_ST, E_AL, LEN, EPS, DL_ST, DL_AL,
  dur: [],
};
const spec = {
  id: 'eng.mechanics.stress',
  title: { nl: 'Spanning, rek en stijfheid', en: 'Stress, strain and stiffness' },
  lessons: [STR],
  checkScope: {
    scenes: ['s1', 's2', 's3', 's4'],
    stageFns: ['render', 'cardS', 'cardE', 'cardK'],
  },
  scenes: [
    {
      id: 's1', lesson: STR, level: 2, still: 0.9, title: { nl: 'De vraag', en: 'The question' },
      beats: [
        { nl: 'Een stalen stang draagt een last. Hoe zwaar werkt hij, en hoeveel rekt hij?', en: 'A steel rod carries a load. How hard does it work, and how much does it stretch?', focus: ['rod'] },
      ],
    },
    {
      id: 's2', lesson: STR, level: 2, still: 0.9, title: { nl: 'Spanning', en: 'Stress' },
      beats: [
        { nl: 'Hoe zwaar heeft de stang het? {t:Spanning|Spanning} is kracht per oppervlak: F / A.', en: 'How hard is the rod working? {t:Stress|Stress} is force per area: F / A.', cue: { Spanning: 'rod' }, focus: ['rod'], points: ['t1.1'] },
        { nl: 'Dat oppervlak is de {t:Doorsnede|doorsnede}: zaag recht door. Ø{n:20} mm geeft {n:314} mm².', en: 'That area is the {t:Cross-section|cross-section}: saw straight through. Ø{n:20} mm gives {n:314} mm².', cue: { Doorsnede: 'secC' }, focus: ['secC'], points: ['t1.1'] },
        { nl: '{n:31.4} kN op {n:314} mm²: {n:31400} / {n:314} = {n:100} MPa. Eén N/mm² is één MPa.', en: '{n:31.4} kN on {n:314} mm²: {n:31400} / {n:314} = {n:100} MPa. One N/mm² is one MPa.', focus: ['secC'], points: ['t1.1', 'ex.text.1'] },
        { nl: 'Spanning beslist, niet kracht: dezelfde kracht is onschuldig voor een dikke staaf, fataal voor een dunne.', en: 'Stress decides, not force: the same force is harmless on a thick bar and fatal on a thin one.', focus: ['secC'], points: ['t1.2'] },
      ],
    },
    {
      id: 's3', lesson: STR, level: 2, still: 0.9, title: { nl: 'Rek en stijfheid van het materiaal', en: 'Strain and the material’s stiffness' },
      beats: [
        { nl: '{t:Rek|Rek}: uitrekken ten opzichte van de lengte, ΔL / L. {n:0.5} mm op {n:1000} mm is {n:0.0005}.', en: '{t:Strain|Strain}: stretch relative to length, ΔL / L. {n:0.5} mm on {n:1000} mm is {n:0.0005}.', cue: { Rek: 'strain' }, focus: ['rod'], points: ['t2.1'] },
        { nl: 'Tot een grens veert metaal terug, als een veer: het elastische gebied.', en: 'Up to a limit, metal springs back like a spring: the elastic range.', focus: ['rod'], points: ['t2.2'] },
        { nl: 'Spanning = {t:Elasticiteitsmodulus|E} × rek. Staal {n:210000}, alu {n:70000}, kunststof {n:2000} tot {n:3000} MPa.', en: 'Stress = {t:Young’s modulus|E} × strain. Steel {n:210000}, alu {n:70000}, plastic {n:2000} to {n:3000} MPa.', cue: { Elasticiteitsmodulus: 'eLines' }, focus: ['eLines'], points: ['t3.1'] },
        { nl: 'Staal: {n:100} / {n:210000} = {n:0.000476}. Over {n:2000} mm is dat {n:0.95} mm.', en: 'Steel: {n:100} / {n:210000} = {n:0.000476}. Over {n:2000} mm that is {n:0.95} mm.', focus: ['strain', 'eLines'], points: ['ex.text.1'] },
        { nl: 'Aluminium: {n:100} / {n:70000} × {n:2000} = {n:2.86} mm, drie keer zoveel. Kunststof zo’n honderd keer.', en: 'Aluminium: {n:100} / {n:70000} × {n:2000} = {n:2.86} mm, three times as much. Plastic about a hundred times.', focus: ['strain', 'eLines'], points: ['t3.2', 'ex.text.2'] },
      ],
    },
    {
      id: 's4', lesson: STR, level: 2, still: 0.9, title: { nl: 'Stijf of sterk?', en: 'Stiff or strong?' },
      beats: [
        { nl: 'Allebei ruim onder hun vloeigrens (alu 6082): sterk genoeg. Maar aluminium beweegt drie keer zoveel.', en: 'Both well below their yield strength (alu 6082): strong enough. But aluminium moves three times as much.', focus: null, points: ['ex.text.2', 'ex.text.3'] },
        { nl: '{t:Stijfheid|Stijfheid}: hoe weinig het doorbuigt of rekt. {t:Sterkte|Sterkte}: hoeveel last tot het bezwijkt.', en: '{t:Stiffness|Stiffness}: how little it bends or stretches. {t:Strength|Strength}: how much load before it fails.', cue: { Stijfheid: 'stiffC', Sterkte: 'strC' }, focus: ['stiffC', 'strC'], points: ['t4.1'] },
        { nl: 'Hogesterktestaal is veel sterker, maar precies even stijf: dezelfde E.', en: 'High-strength steel is much stronger, but just as stiff: the same E.', focus: ['stiffC', 'strC'], points: ['t4.2'] },
        { nl: 'Vorm telt: twee keer zo hoog is acht keer zo stijf. Daarom zijn liggers I-vormig.', en: 'Shape counts: twice as tall is eight times as stiff. That is why beams are I-shaped.', focus: ['beam'], points: ['t5.1'] },
        { nl: 'Vraag dus altijd: gaat dit over breken, of over bewegen?', en: 'So always ask: is this about breaking, or about moving?', focus: null, points: ['t5.2', 'ex.text.3'] },
      ],
    },
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration (v14b)
// What the voice says, per scene and beat. No colons, semicolons or brackets, at most two commas a sentence, no spoken
// arithmetic (rules and results only: the sums are on the captions and the cards), no "/", "×", "=", sigma, epsilon
// or delta. Units are words (kilonewton, megapascal, vierkante millimeter). "doorsnede", newton and kilonewton have
// entries in films/_kit/lexicon.nl.json. "hijsmiddelen", "hogesterktestaal" and "à" are kept out of the Dutch script.
const SAY = [
  [ // s1 the question
    { nl: 'Een stalen stang draagt een last. Hoe zwaar werkt die stang, en hoeveel geeft hij mee? Spanning en rek geven het antwoord.',
      en: 'A steel rod carries a load. How hard does that rod work, and how much does it give? Stress and strain give the answer.' },
  ],
  [ // s2 stress
    { nl: 'Hoe zwaar heeft een stang het? Dat zegt de {t:Spanning|spanning}. Dat is kracht gedeeld door oppervlak, en het gaat hier om mechanische spanning en niet om elektrische.',
      en: 'How hard is a rod working? The {t:Stress|stress} tells you. It is force divided by area, and this is mechanical stress, not electrical.' },
    { nl: 'Dat oppervlak is de {t:Doorsnede|doorsnede}. Dat is het vlak dat je ziet als je het onderdeel recht doorzaagt. Deze trekstang, alleen op trek belast, is {n:20} millimeter dik en heeft een doorsnede van {n:314} vierkante millimeter.',
      en: 'That area is the {t:Cross-section|cross-section}. It is the surface you see if you saw the part straight through. This tie rod, which only carries a pull, is {n:20} millimetres thick and has a cross-section of {n:314} square millimetres.' },
    { nl: 'Hij draagt {n:31.4} kilonewton. Op die doorsnede geeft dat een spanning van {n:100} megapascal. Een newton per vierkante millimeter is precies een megapascal.',
      en: 'It carries {n:31.4} kilonewtons. On that cross-section that gives a stress of {n:100} megapascals. One newton per square millimetre is exactly one megapascal.' },
    { nl: 'Spanning en niet kracht bepaalt of iets bezwijkt. Dezelfde kracht is onschuldig voor een dikke staaf en fataal voor een dunne. Ook {n:10} kilonewton op {n:100} vierkante millimeter is {n:100} megapascal.',
      en: 'Stress, not force, decides whether a part fails. The same force is harmless on a thick bar and fatal on a thin one. And {n:10} kilonewtons on {n:100} square millimetres is also {n:100} megapascals.' },
  ],
  [ // s3 strain and E
    { nl: 'De stang wordt ook iets langer. {t:Rek|Rek} is die lengteverandering gedeeld door de oorspronkelijke lengte. Een staaf van {n:1000} millimeter die {n:0.5} millimeter langer wordt, heeft een rek van {n:0.0005}. In beeld is dit sterk overdreven.',
      en: 'The rod also gets a little longer. {t:Strain|Strain} is that change in length divided by the original length. A bar of {n:1000} millimetres that gets {n:0.5} millimetres longer has a strain of {n:0.0005}. On screen this is greatly exaggerated.' },
    { nl: 'Tot een grens gedraagt metaal zich als een veer. Trek harder en het rekt verder uit, laat los en het veert terug. Dat is het elastische gebied.',
      en: 'Up to a limit, metal behaves like a spring. Pull harder and it stretches further, let go and it springs back. That is the elastic range.' },
    { nl: 'Daar is spanning gelijk aan E maal rek. E, de {t:Elasticiteitsmodulus|elasticiteitsmodulus}, is de stijfheid van het materiaal zelf. Voor staal is dat zo\'n {n:210000} megapascal, voor aluminium {n:70000} en voor veel kunststoffen {n:2000} tot {n:3000}.',
      en: 'There, stress equals E times strain. E, {t:Young’s modulus|Young\'s modulus}, is the stiffness of the material itself. For steel that is about {n:210000} megapascals, for aluminium {n:70000} and for many plastics {n:2000} to {n:3000}.' },
    { nl: 'Onze stalen stang rekt bij {n:100} megapascal maar {n:0.000476}. Over zijn lengte van {n:2000} millimeter is dat {n:0.95} millimeter.',
      en: 'At {n:100} megapascals our steel rod strains by only {n:0.000476}. Over its length of {n:2000} millimetres that is {n:0.95} millimetres.' },
    { nl: 'Dezelfde stang in aluminium rekt {n:2.86} millimeter, drie keer zoveel. Kunststof rekt zo\'n honderd keer zoveel. Tussen staalsoorten verandert E nauwelijks, want goedkoop en duur staal hebben bijna dezelfde E.',
      en: 'The same rod in aluminium stretches {n:2.86} millimetres, three times as much. Plastic stretches about a hundred times as much. Between steel grades E barely changes, because cheap and expensive steel have almost the same E.' },
  ],
  [ // s4 stiff or strong
    { nl: 'Allebei zitten ruim onder hun vloeigrens, de spanning waarbij ze blijvend zouden verbuigen. Dus allebei zijn ze sterk genoeg. Maar moet de stang een machine uitgelijnd houden, dan beweegt de aluminium versie drie keer zoveel.',
      en: 'Both sit well below their yield strength, the stress at which they would bend for good. So both are strong enough. But if the rod must hold a machine in line, the aluminium version moves three times as much.' },
    { nl: '{t:Stijfheid|Stijfheid} is hoe weinig een onderdeel doorbuigt of uitrekt onder belasting. {t:Sterkte|Sterkte} is hoeveel belasting het aankan voordat het blijvend vervormt of breekt. Dat zijn twee verschillende dingen.',
      en: '{t:Stiffness|Stiffness} is how little a part bends or stretches under load. {t:Strength|Strength} is how much load it takes before it bends for good or breaks. Those are two different things.' },
    { nl: 'Staal met een hoge sterkte is veel sterker dan gewoon constructiestaal, maar precies even stijf, met dezelfde E. Buigt een frame te veel door, dan helpt een sterkere kwaliteit niet. Meer materiaal of een betere vorm helpt wel.',
      en: 'High-strength steel is much stronger than ordinary structural steel, but just as stiff, with the same E. If a frame flexes too much, a stronger grade does not help. More material or a better shape does.' },
    { nl: 'Vorm doet er net zoveel toe als materiaal. De buigstijfheid van een balk groeit met de hoogte tot de derde macht. Een balk die twee keer zo hoog is, is acht keer zo stijf. Daarom zijn liggers I-vormig, en wint een buis het van een massieve staaf van hetzelfde gewicht.',
      en: 'Shape matters as much as material. The bending stiffness of a beam grows with its height cubed. A beam twice as tall is eight times as stiff. That is why beams are I-shaped, and why a tube beats a solid rod of the same weight.' },
    { nl: 'In de praktijk zie je het als een frame dat schudt als de machine draait, of een meetklok waarvan de naald beweegt als iemand op de tafel leunt. Vraag dus altijd of het gaat over breken of over bewegen.',
      en: 'In practice you see it as a frame that shakes when the machine runs, or a dial gauge whose needle moves when someone leans on the table. So always ask whether this is about breaking or about moving.' },
  ],
];
// scene length: what the captions and the narration need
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
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
});
// no symbol the voice would read aloud, and no spoken parenthesis, in the script
for (const scene of SAY) for (const line of scene) for (const lang of ['nl', 'en']) {
  if (/[/&σεΔ×=°()²à]|MPa|\bN\b|\bNm\b|\bkN\b|\bmm\b/.test(line[lang].replace(/\{[tn]:[^}]*\}/g, ''))) throw new Error(`narration: a symbol the voice reads aloud in "${line[lang].slice(0, 50)}"`);
}

// ---------------------------------------------------------------- page script and styles
const lean = (src) => src.replace(/^[ \t]*\/\/.*\n/gm, '').replace(/^[ \t]+/gm, '');
const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`;
const stageScript = kitScript() + '\n' + preamble + lean(readFileSync(join(HERE, 'stage.js'), 'utf8'))
  + '\n;\n' + readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8');

// card classes as in eng.mechanics.tensile (mt-*), here with the ml- prefix
const css = `
.ml-card{fill:var(--anatomy-face);stroke:var(--anatomy-lo);stroke-width:var(--anatomy-weight);stroke-linejoin:round}
.ml-cap{fill:var(--anatomy-top);stroke:var(--anatomy-hi);stroke-width:var(--anatomy-weight)}
[data-cue][data-on] .ml-cap{fill:var(--fp-accent)}
[data-cue][data-on] .ml-card{stroke:var(--fp-accent);fill:color-mix(in srgb,var(--fp-accent) 22%,var(--anatomy-face))}
.ml-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.ml-tile{fill:var(--anatomy-shade-2);stroke:var(--anatomy-lo);stroke-width:.8}
.ml-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.ml-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.ml-big{fill:var(--anatomy-strong);font-family:var(--fp-sans);font-weight:700}
.ml-on{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
.ml-axis{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2}
.ml-lim{fill:none;stroke:var(--anatomy-mid);stroke-width:1.4;stroke-dasharray:6 4}
.ml-line{fill:none;stroke:var(--anatomy-hi);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ml-ghost{fill:none;stroke:var(--anatomy-mid);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:2 4}
.ml-dot{fill:var(--anatomy-hi)}
.ml-accl{fill:none;stroke:var(--fp-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.ml-acc{fill:var(--fp-accent);stroke:none}
.ml-accf{fill:color-mix(in srgb,var(--fp-accent) 18%,transparent);stroke:var(--fp-accent);stroke-width:1.4}
.ml-solid{fill:var(--anatomy-shade-2);stroke:var(--anatomy-hi);stroke-width:1.4;stroke-linejoin:round}
.ml-hatch{fill:none;stroke:var(--anatomy-lo);stroke-width:1}
.ml-sling{fill:none;stroke:var(--anatomy-hi);stroke-width:.9;stroke-linecap:round}
.ml-hook{fill:none;stroke:var(--anatomy-hi);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round}
.ml-arrow{fill:none;stroke:var(--fp-accent);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.ml-chain{fill:none;stroke:var(--anatomy-mid);stroke-width:.7;stroke-dasharray:1 .6}
.ml-meter{fill:var(--anatomy-mid)}
.ml-meter[data-top]{fill:var(--fp-accent)}
[data-cue][data-on] .ml-line{stroke:var(--fp-accent);stroke-width:2.8}
[data-cue][data-on] .ml-dot{fill:var(--fp-accent)}
[data-cue][data-on] .ml-txt{fill:var(--fp-accent-text)}
[data-cue][data-on] .ml-tile{stroke:var(--fp-accent);stroke-width:1.6}
[data-cue][data-on] .ml-solid{stroke:var(--fp-accent)}
`;

const label = {
  nl: 'Een hal met twee stalen kolommen en een dakligger, met daaronder aan twee trekstangen van 2 meter een loopbalk met een loopkat, een kettingtakel, een haak, twee stroppen en een kist. De stangen rekken overdreven uit, en één wordt doorgezaagd om de doorsnede te tonen. Kaarten, gemarkeerd als voorbeeld of schema, tonen de spanning, de rek met de elasticiteitsmodulus van staal, aluminium en kunststof, en stijfheid tegenover sterkte.',
  en: 'A hall with two steel columns and a roof girder, and under it, on two tie rods of 2 metres, a runway beam with a trolley, a chain hoist, a hook, two sling legs and a crate. The rods stretch, exaggerated, and one is sawn through to show its cross-section. Cards, marked as example or schematic, show the stress, the strain with the modulus of elasticity of steel, aluminium and plastic, and stiffness against strength.',
};

const { data } = await defineFilm(spec, { svg, script: stageScript, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
