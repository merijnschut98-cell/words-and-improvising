// Dev tool, not shipped. The room of the two defect films (film split, family eng.moulding.defects, 11 Dec 2026: the
// old film "Hoe een fout ontstaat" served four lessons and is split): a moving mould half out of the press, laid on
// the toolroom bench with its parting face up, so we look straight into the cavity: the cold runner with its sprue
// puller, the gate, the cavity of a flat cover (200 x 100 mm, gated at one short end) with a core pin for a hole, two
// rib grooves and ejector pins, the vents and their relief channels, guide pillars, cooling-water nipples and a cavity
// pressure sensor. Beside it a measuring plate, where a moulded cover lies and warps. The films eng.moulding.defects
// and eng.moulding.warpage import it; each composes its own scenes, cameras and stage (stage-lib.js is the shared
// stage library in this folder). The lessons diagnose and defectdata are text lessons now.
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
// defects: vents 0,01–0,05 mm deep; a PP crate flashes after 80.000 shots,
// 180 → 220 t hides a worn parting line, repaired and back on 180 t
const VENT = { min: 0.01, max: 0.05 };
const CRATE = { shots: 80000, clamp: 180, raised: 220 };
assert(CRATE.raised > CRATE.clamp && VENT.min < VENT.max, 'crate and vents');
// defects: measure warp-sensitive parts after a fixed wait, e.g. 24 h
const WAIT_H = 24;
// warpage: PA6 GF30 cover 200 × 100 mm, 0,3 % along and 0,7 % across, steel at one 0,5 %
const SH = { L: 200, W: 100, along: 0.003, across: 0.007, one: 0.005 };
const STEEL = { L: SH.L * (1 + SH.one), W: SH.W * (1 + SH.one) };
const PART = { L: Math.round(STEEL.L * (1 - SH.along) * 10) / 10, W: Math.round(STEEL.W * (1 - SH.across) * 10) / 10 };
const PER = { L: Math.round(SH.L * (1 + SH.along) * 10) / 10, W: Math.round(SH.W * (1 + SH.across) * 10) / 10 };
assert(near(STEEL.L, 201) && near(STEEL.W, 100.5), 'steel 201,0 × 100,5');
assert(PART.L === 200.4 && PART.W === 99.8, 'part 200,4 × 99,8');
assert(PER.L === 200.6 && PER.W === 100.7, 'steel per direction 200,6 × 100,7');
assert(SH.across / SH.along >= 2 && SH.across / SH.along <= 3, 'across shrinks 2–3 × along');
// conditioning: a fixed time in a fixed climate, e.g. 23 °C and 50 % RH (the standard
// atmosphere of ISO 291); the lesson gives no time, so the film names none
const COND = { T: 23, rh: 50 };
const HALVES_DT = 10; // "zo’n 10 °C verschil tussen de helften kan al genoeg zijn"

// ---------------------------------------------------------------- the world
// x along the flow (gate at x = −100, end of fill at x = +100), y across, z up;
// the parting face is the plane z = 0. World units are millimetres.
const W = 640;
const H = 400;
const X = [1, 0, 0];
const Y = [0, 1, 0];
const Z = [0, 0, 1];
const CAV = { x0: -100, x1: 100, y0: -50, y1: 50, d: 6 };
const RUN = { x0: -150, x1: -104, h: 4, d: 4 };
const GATE = { x0: -104, x1: -100, h: 2, d: 2.5 };
const PIN = { x: -20, y: 0, r: 12 };
const RIBS = [30, 62]; // rib grooves across the cavity floor, 6 wide
const EJ = [[-70, -28], [-70, 28], [10, -28], [10, 28], [80, -28], [80, 28]];
const VENTS = [-34, 0, 34];
const SENSOR = { x: 90, y: -14, r: 3.2 };
const PLATE = { x: -170, y: -110, w: 340, d: 220, r: 2 };
const CLAMPP = { x: -184, y: -122, w: 368, d: 244, r: 2 };
const BENCH = { x: -250, y: -175, w: 730, d: 330, r: 3 };
const MPLATE = { x: 222, y: -80, w: 228, d: 160, r: 2 }; // the measuring plate
const MP_TOP = -54;
const PILLARS = [[-148, -88], [148, -88], [-148, 88], [148, 88]];
const Z_BENCH = -112;

const FIT = [...k.boxCorners(BENCH, Z_BENCH - 20, 46)];
const P = k.fitProjection(FIT, W, H, { pad: 6, azimuth: 52, elevation: 38 });
const at = (p) => k.iso(p, P);
const L = (d, style) => k.lineSvg(d, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const slab = (plan, z0, z1, style = {}, bevel = 0.6) => S(k.slabOf({ r: 0.8, ...plan }, z0, z1 - z0, P, 4, bevel), style);
const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
const top = (pts, z, cls) => `<path class="${cls}" d="${k.onTop(pts, z, P, true)}"/>`;
const rectXY = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const ringXY = (cx, cy, r, n = 28) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * Math.PI * 2), cy + r * Math.sin((i / n) * Math.PI * 2)]);
const dots = (pts, size = 0.55, tone = 'mid') => k.dotsSvg(pts.map(at), { size, tone });
const V = k.towardViewer(P);

// A pocket cut into a face at z = 0: its floor, then the inner walls that face
// the viewer (a wall is seen when its inward normal points at the viewer).
function pocket(ring, depth, { floor = 'fp-bore', rim = 'fp-cutline', z = 0 } = {}) {
  let s = top(ring, z - depth, floor);
  // the inward normal of edge a → b points from its middle toward the ring's centre
  const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length;
  const cy = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length];
    let n = [-(b[1] - a[1]), b[0] - a[0]];
    if (n[0] * (cx - (a[0] + b[0]) / 2) + n[1] * (cy - (a[1] + b[1]) / 2) < 0) n = [-n[0], -n[1]];
    const len = Math.hypot(n[0], n[1]) || 1;
    const facing = (n[0] * V[0] + n[1] * V[1]) / len;
    if (facing <= 0.02) return;
    const q = [[a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], z - depth], [a[0], a[1], z - depth]].map(at);
    s += `<path class="${facing > 0.7 ? 'fp-wall' : 'fp-wall2'}" d="${k.pathOf(q, true)}"/>`;
  });
  return s + `<path class="${rim}" d="${k.onTop(ring, z, P, true)}"/>`;
}
const ccw = (x0, x1, y0, y1) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]];

// ---------------------------------------------------------------- static parts, back to front
const bench = [
  slab(BENCH, Z_BENCH - 22, Z_BENCH, { tone: 'lo' }, 1),
  L(k.sideSeam(BENCH, Z_BENCH - 6, P, 4), { tone: 'faint' }),
  // a ruler strip along the bench's near edge, with ticks every 10 mm
  slab({ x: BENCH.x + 20, y: BENCH.y + BENCH.d - 22, w: 300, d: 14, r: 0.5 }, Z_BENCH, Z_BENCH + 1.2, { tone: 'lo', crease: 'lo' }, 0.3),
  ...(() => { const t = k.topTicks(BENCH.x + 26, BENCH.x + 314, 10, 5, BENCH.y + BENCH.d - 22, Z_BENCH + 1.2, [4, 8], P); return [L(t.minor, { tone: 'lo' }), L(t.major, { tone: 'mid' })]; })(),
].join('');

const clampPlate = [
  slab(CLAMPP, -86, -62, { tone: 'lo' }, 0.8),
  // the clamp slots at both ends, where the mould is bolted to the platen
  ...[-1, 1].flatMap((sx) => [-70, 70].map((y) => top(rectXY(sx > 0 ? 172 : -184, sx > 0 ? 184 : -172, y - 9, y + 9), -62, 'fp-bore'))),
  dots([[-178, -100, -62], [178, -100, -62], [-178, 100, -62], [178, 100, -62]], 0.6),
].join('');

// the mould half: the cavity plate on its support plate, seams on the sides
const plate = [
  slab(PLATE, -62, 0, { tone: 'mid', inner: L(k.sideSeam(PLATE, -34, P, 4), { tone: 'lo' }) }, 0.8),
  // screws of the cavity plate on the face, and the plate's engraved number field
  dots([[-160, -100, 0], [160, -100, 0], [-160, 100, 0], [160, 100, 0], [0, -100, 0], [0, 100, 0]], 0.6),
  ...[[-160, -100], [160, -100], [-160, 100], [160, 100], [0, -100], [0, 100]].map(([x, y]) => L(k.onTop(ringXY(x, y, 3.2, 16), 0, P, true), { tone: 'lo' })),
  top(rectXY(-150, -112, 74, 96), 0, 'fp-label-plate'),
  ...[80, 85, 90].map((y) => L(k.onTop([[-146, y], [y === 90 ? -126 : -118, y]], 0, P), { tone: 'lo', free: true })),
].join('');

// cooling water: nipples on the near side face (y = +110), each on a drilled channel
const nipples = [-120, -40, 40, 120].map((x) => [
  S(G.solidOf([[0, 6.5], [3, 6.5], [3, 4.6], [9, 4.6], [9, 5.6], [12, 5.6], [12, 3.6], [15, 3.6]], G.frameOf([x, 110, -24], Y, X, Z), P), { tone: 'mid', crease: 'lo' }),
].join('')).join('');
// the channel ends on the right side face (x = +170), plugged
const plugs = [-70, 0, 70].map((y) => L(G.circleOf(G.frameOf([170, y, -24], X, Y, Z), 0, 4.2, P), { tone: 'mid' }) + dots([[170.2, y, -24]], 0.5)).join('');
// a label plate on the near face: mould number, cavities, material
const label = [
  `<path class="fp-label-plate" d="${k.pathOf([[50, 110, -10], [110, 110, -10], [110, 110, -26], [50, 110, -26]].map(at), true)}"/>`,
  ...[-14, -18, -22].map((z) => L(k.pathOf([[54, 110, z], [z === -22 ? 86 : 104, 110, z]].map(at)), { tone: 'lo', free: true })),
  dots([[52, 110, -12], [108, 110, -12], [52, 110, -24], [108, 110, -24]], 0.45),
].join('');

// the feed system and the cavity, cut into the face
const RUNNER = ccw(RUN.x0, RUN.x1, -RUN.h, RUN.h);
const GATER = ccw(GATE.x0, GATE.x1, -GATE.h, GATE.h);
const CAVR = ccw(CAV.x0, CAV.x1, CAV.y0, CAV.y1);
const cavity = [
  pocket(RUNNER, RUN.d),
  // the sprue puller at the runner's start: a cold-slug well with an undercut
  top(ringXY(RUN.x0, 0, 6.5, 20), 0, 'fp-bore'), L(k.onTop(ringXY(RUN.x0, 0, 6.5, 20), 0, P, true), { tone: 'mid' }),
  top(ringXY(RUN.x0, 0, 3.6, 16), -6, 'fp-deep'),
  pocket(GATER, GATE.d),
  pocket(CAVR, CAV.d),
  // two rib grooves across the cavity floor (the thick ribs of the cover)
  ...RIBS.map((x) => pocket(ccw(x, x + 6, CAV.y0, CAV.y1), 10, { z: -CAV.d, floor: 'fp-deep' })),
  // ejector pins flush with the floor
  ...EJ.map(([x, y]) => top(ringXY(x, y, 3.4, 16), -CAV.d + 0.05, 'fp-steel') + L(k.onTop(ringXY(x, y, 3.4, 16), -CAV.d + 0.05, P, true), { tone: 'mid' })),
].join('');
// vents: shallow lands from the cavity edge, then deeper relief channels to the plate's edge
const vents = VENTS.map((y) => top(rectXY(CAV.x1, CAV.x1 + 14, y - 5, y + 5), -0.05, 'fp-vent') + `<path class="fp-mark" d="${k.onTop(rectXY(CAV.x1, CAV.x1 + 14, y - 5, y + 5), 0, P, true)}"/>`).join('');
const relief = VENTS.map((y) => pocket(ccw(CAV.x1 + 14, 170, y - 6, y + 6), 2)).join('');
// the gate (lit when named) and the cavity outline (the "cavity" cue)
const gateMark = `<path class="fp-mark" d="${k.onTop(rectXY(GATE.x0 - 3, GATE.x1 + 3, -6, 6), 0.1, P, true)}"/>`;
const cavMark = `<path class="fp-mark" d="${k.onTop(CAVR, 0.1, P, true)}"/>`;

// guide pillars at the corners, with a lube groove; far ones before the cavity content, near ones after
const pillar = ([x, y]) => [
  S(G.solidOf([[0, 13], [4, 13]], G.frameOf([x, y, 0], Z, X, Y), P), { tone: 'mid', crease: 'lo' }),
  S(G.solidOf([[0, 9], [26, 9], [26, 8.2], [29, 8.2], [29, 9], [40, 9], [44, 6.5]], G.frameOf([x, y, 4], Z, X, Y), P), { tone: 'hi', crease: 'lo' }),
].join('');
const farPillars = PILLARS.filter(([, y]) => y < 0).map(pillar).join('');
const nearPillars = PILLARS.filter(([, y]) => y > 0).map(pillar).join('');

// the core pin for the hole, standing 2 mm proud of the face
const corePin = S(k.cylinder(PIN.x, PIN.y, PIN.r, -CAV.d, CAV.d + 2, P, 32, 0.4), { tone: 'hi', crease: 'lo' })
  + L(k.onTop(ringXY(PIN.x, PIN.y, PIN.r - 3, 24), 2, P, true), { tone: 'lo' });
// the cavity pressure sensor near the end of fill: a flush pin, its cable out
// through a relief channel to a connector block on the near face
const sensor = [
  top(ringXY(SENSOR.x, SENSOR.y, SENSOR.r, 18), -CAV.d + 0.08, 'fp-sens'),
  `<path class="fp-mark" d="${k.onTop(ringXY(SENSOR.x, SENSOR.y, SENSOR.r + 1.4, 18), -CAV.d + 0.08, P, true)}"/>`,
].join('');
const sensorCable = [
  slab({ x: 128, y: 110, w: 26, d: 10, r: 0.6 }, -20, -4, { tone: 'mid', crease: 'lo' }, 0.4),
  dots([[134, 120, -8], [148, 120, -8]], 0.55, 'hi'),
  S(G.solidOf([[0, 2.2], [26, 2.2]], G.frameOf([141, 120, -12], Y, X, Z), P), { tone: 'lo', crease: 'none' }),
].join('');

// the measuring plate (granite) with its grid, on the bench to the right
const mplate = [
  slab(MPLATE, Z_BENCH, MP_TOP, { tone: 'mid' }, 1.2),
  L(k.sideSeam(MPLATE, MP_TOP - 8, P, 4), { tone: 'faint' }),
  ...[0, 1, 2, 3, 4].map((i) => L(k.onTop([[MPLATE.x + 8, MPLATE.y + 16 + i * 32], [MPLATE.x + MPLATE.w - 8, MPLATE.y + 16 + i * 32]], MP_TOP, P), { tone: 'faint' })),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => L(k.onTop([[MPLATE.x + 16 + i * 32.6, MPLATE.y + 8], [MPLATE.x + 16 + i * 32.6, MPLATE.y + MPLATE.d - 8]], MP_TOP, P), { tone: 'faint' })),
].join('');
// a height gauge standing at the far edge of the plate, its probe over the cover's end
const GAUGE = { x: 412, y: -66 };
const gauge = [
  slab({ x: GAUGE.x - 14, y: GAUGE.y - 10, w: 28, d: 20, r: 1 }, MP_TOP, MP_TOP + 8, { tone: 'mid' }, 0.6),
  S(k.cylinder(GAUGE.x, GAUGE.y, 3.2, MP_TOP + 8, 70, P, 20), { tone: 'mid', crease: 'lo' }),
  slab({ x: GAUGE.x - 6, y: GAUGE.y - 4, w: 12, d: 30, r: 0.6 }, MP_TOP + 50, MP_TOP + 56, { tone: 'hi', crease: 'lo' }, 0.3),
  S(k.cylinder(GAUGE.x, GAUGE.y + 24, 1.4, MP_TOP + 30, 20, P, 12), { tone: 'hi', crease: 'lo' }),
].join('');

// ---------------------------------------------------------------- the drawing, back to front
const world = [
  g('bench', bench),
  g('clampP', clampPlate),
  g('plate', plate),
  g('plugs', plugs),
  g('farP', farPillars),
  g('cavity', cavity),
  g('relief', relief),
  g('vents', vents, ' data-cue="vent"'),
  g('wear', '', ' data-cue="wear"'),
  g('melt', '', ' data-cue="short"'),
  g('splay', '', ' data-cue="splay"'),
  g('weld', '', ' data-cue="weld"'),
  g('front', '', ' data-cue="front"'),
  g('sensorS', sensor, ''),
  g('air', '', ' data-cue="air"'),
  g('burn', '', ' data-cue="burn"'),
  g('flash', '', ' data-cue="flash"'),
  g('rib', '', ' data-cue="rib"'),
  g('pack', '', ' data-cue="pack"'),
  g('pin', corePin),
  g('gate', gateMark, ' data-cue="gate"'),
  g('cavM', cavMark, ' data-cue="cavity"'),
  g('nipples', nipples + label),
  g('cable', sensorCable, ''),
  g('nearP', nearPillars),
  g('mplate', mplate),
  `<g data-cue="diff">${g('part', '', ' data-cue="warp"')}</g>`,
  g('gauge', gauge),
].join('');

// ---------------------------------------------------------------- cards (stage space, not under the camera)
const slot = (cue, key) => `<g data-cue="${cue}">${g(key, '')}</g>`;
const hud = [
  g('sinkC', [g('sinkBase', ''), slot('sink', 'sinkBody'), slot('void', 'voidBody')].join('')),
  g('shrinkC', slot('shrink', 'shrinkBody')),
  g('cornerC', slot('corner', 'cornerBody')),
  g('srcC', slot('src', 'srcBody')),
  g('condC', slot('cond', 'condBody')),
  g('clockC', slot('clock', 'clockBody')),
].join('');
// Page weight: drop a line point within 0.2 units of the last one kept (plain M/L/Z paths only).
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
export const svg = slim(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`);

// ---------------------------------------------------------------- cameras: [cx, cy, w] per beat
// cam(p, w, s): world point p at stage point s, w wide
const cam = (p, w, s = [W / 2, H / 2]) => { const [x, y] = at(p); const kk = w / W; return [Math.round((x + (W / 2 - s[0]) * kk) * 10) / 10, Math.round((y + (H / 2 - s[1]) * kk) * 10) / 10, w]; };
const MOULD = cam([0, 0, -30], 470);
const CAVV = cam([0, 0, -6], 330);
const CAV_L = cam([-10, 0, -6], 330, [190, 214]);
const END = cam([60, 0, -6], 250);
const GATEV = cam([-80, 0, -6], 250);
const CORNER = cam([90, -40, 0], 220);
const PARTV = cam([336, 0, -50], 330);
const PART_L = cam([336, 0, -50], 380, [190, 214]);
const WHOLE = cam([110, -10, -50], 680);
export const FILM_CAMS = { MOULD, CAVV, CAV_L, END, GATEV, CORNER, PARTV, PART_L, WHOLE };
export { P, W, H, at, g, near, assert, CAV, RUN, GATE, PIN, RIBS, VENTS, SENSOR, MPLATE, MP_TOP, GAUGE };

// ---------------------------------------------------------------- page script
// The page script of a film: the anatomy kit (tree-shaken to what the scripts name), the preamble (what the stage
// reads: P, C with this film's cameras per beat and scene lengths), the audio warp, the stage library of this folder
// and the film's own stage (its scenes and the closing of the function).
const lean = (src) => src.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('//')).join('\n');
export function stageScriptOf(ownStage, { keys, dur }) {
  const LIB = lean(readFileSync(join(HERE, 'stage-lib.js'), 'utf8'));
  const OWN = lean(readFileSync(ownStage, 'utf8'));
  const WARP = readFileSync(join(HERE, '../_kit/audio-warp.js'), 'utf8');
  const C = { W, H, CAV, RUN, GATE, PIN, RIBS, VENTS, SENSOR, MPLATE, MP_TOP, GAUGE, KEYS: keys, dur, CRATE, WAIT_H, SH, STEEL, PART, PER, COND, HALVES_DT };
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify(C)};\nconst W = ${W}, H = ${H};\n`;
  const RUNJ = ['timeline.mjs', 'player-runtime.js'].map((f) => readFileSync(join(HERE, '../_kit', f), 'utf8')).join('\n');
  const kit = shake(kitScript(), `${LIB}\n${OWN}\n${WARP}\n${RUNJ}`);
  return `${kit.prelude}${kit.body}\n${preamble}${WARP}\n${LIB}\n${OWN}`;
}

export const css = `
.iso{--fp-burn:#010605}
.iso[data-theme="light"]{--fp-burn:#3A2A1E}
.fp-svg .fp-label{font-family:var(--fp-sans);font-weight:600}
.fp-svg .fp-small{font-family:var(--fp-sans);font-weight:500}
.fp-svg .fp-big{font-family:var(--fp-sans);font-weight:700}
.fp-svg .fp-tx{fill:var(--anatomy-text)}
.fp-cutline{fill:none;stroke:var(--anatomy-mid);stroke-width:.8;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-bore{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.fp-deep{fill:var(--anatomy-halo);fill-opacity:.55;stroke:none}
.fp-wall{fill:var(--anatomy-shade-2);stroke:var(--anatomy-lo);stroke-width:.5;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-wall2{fill:var(--anatomy-shade-1);stroke:var(--anatomy-lo);stroke-width:.5;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-steel{fill:var(--anatomy-face);stroke:none}
.fp-sens{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
.fp-vent{fill:var(--anatomy-shade-1);stroke:none}
.fp-clog{fill:var(--anatomy-lo);stroke:none}
.fp-label-plate{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:.7;vector-effect:non-scaling-stroke}
.fp-melt{fill:color-mix(in srgb,var(--anatomy-hi) 42%,var(--anatomy-card));stroke:var(--anatomy-mid);stroke-width:.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-solid{fill:color-mix(in srgb,var(--anatomy-hi) 70%,var(--anatomy-card));stroke:none}
.fp-film{fill:color-mix(in srgb,var(--anatomy-hi) 42%,var(--anatomy-card));fill-opacity:.8;stroke:var(--anatomy-hi);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-burn{fill:var(--fp-burn);stroke:none}
.fp-wear{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.8;stroke-dasharray:3 2;vector-effect:non-scaling-stroke}
.fp-splay{fill:none;stroke:var(--anatomy-paper);stroke-width:1.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-jet{fill:none;stroke:color-mix(in srgb,var(--anatomy-hi) 42%,var(--anatomy-card));stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}
.fp-jet-edge{fill:none;stroke:var(--anatomy-hi);stroke-width:6.2;stroke-linecap:round;stroke-linejoin:round}
.fp-airdot{fill:var(--anatomy-mid)}
.fp-pt{fill:var(--anatomy-top);stroke:var(--anatomy-hi);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-ps{fill:var(--anatomy-shade-2);stroke:var(--anatomy-hi);stroke-width:.7;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-fibre{fill:none;stroke:var(--anatomy-mid);stroke-width:.8;stroke-linecap:round;vector-effect:non-scaling-stroke}
.fp-hud-bg{fill:var(--anatomy-shade-0);stroke:none;opacity:.97}
.fp-frame{fill:none;stroke:var(--anatomy-mid);stroke-width:1;vector-effect:non-scaling-stroke}
.fp-shape{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fp-shape2{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:1.2;vector-effect:non-scaling-stroke}
.fp-hot{fill:color-mix(in srgb,var(--anatomy-hi) 42%,var(--anatomy-card));stroke:none}
.fp-meter{fill:var(--anatomy-mid)}
.fp-meter2{fill:var(--anatomy-lo)}
.fp-band2{fill:var(--anatomy-mid);opacity:.22}
.fp-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-dasharray:5 4;vector-effect:non-scaling-stroke}
.fp-arrow{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-curve{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.fp-curve2{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2;stroke-linejoin:round;opacity:.7;vector-effect:non-scaling-stroke}
.fp-zone{fill:none;stroke:none}
[data-cue][data-on] .fp-vent{fill:var(--fp-accent);fill-opacity:.55}
[data-cue][data-on] .fp-melt,[data-cue][data-on] .fp-film,[data-cue][data-on] .fp-hot{fill:color-mix(in srgb,var(--fp-accent) 50%,var(--anatomy-card))}
[data-cue][data-on] .fp-film,[data-cue][data-on] .fp-sens{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-jet{stroke:color-mix(in srgb,var(--fp-accent) 55%,var(--anatomy-card))}
[data-cue][data-on] .fp-jet-edge,[data-cue][data-on] .fp-splay{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-airdot{fill:var(--fp-accent)}
[data-cue][data-on] .fp-wear{stroke:var(--fp-accent);fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-pt{fill:var(--anatomy-lit-top);stroke:var(--fp-accent)}
[data-cue][data-on] .fp-ps{fill:var(--anatomy-lit-shade);stroke:var(--fp-accent)}
[data-cue][data-on] .fp-fibre{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-meter{fill:var(--fp-accent)}
[data-cue][data-on] .fp-shape,[data-cue][data-on] .fp-shape2,[data-cue][data-on] .fp-frame{stroke:var(--fp-accent);stroke-width:1.8}
[data-cue][data-on] .fp-shape{fill:var(--anatomy-lit-shade)}
[data-cue][data-on] .fp-dash,[data-cue][data-on] .fp-arrow,[data-cue][data-on] .fp-curve{stroke:var(--fp-accent)}
[data-cue][data-on] .fp-band2{fill:var(--fp-accent);opacity:.3}
[data-cue][data-on] .fp-zone{fill:var(--fp-accent);fill-opacity:.28;stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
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
