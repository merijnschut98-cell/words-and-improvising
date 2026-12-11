// Dev tool, not shipped. The room of the two error-proofing films (film split, family eng.lines.errorproof, 11 Dec 2026):
// one assembly station on a work table, the world of the figure eng.lines.pokayoke grown into a whole cell. Left at
// the back two bins with look-alike brackets (6 and 8 mm), each with a pick-to-light lamp and a hand beam across its
// opening. In the middle the fixture: a plate with a back rail, an end stop and an orientation pin that fits only the
// housing's chamfered corner, a through-beam pair across the housing and a swing clamp that holds the housing until the
// PLC's interlock releases it. Above it a sensor bridge, a press that presses in a bearing and a torque-controlled
// nutrunner on a two-link arm that drives the 8 screws. At the back right the PLC cabinet with its HMI, signal tower
// and bypass key. In front a reject bin, a plate with reference parts and the outfeed tray. Panels in stage space carry
// the counts and the escapes. The films eng.lines.errors and eng.lines.pokayoke each compose their own scenes and
// cameras and stage (stage.js closes the stage library, stage-lib.js). The lessons sensors and detection are text
// lessons now. The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives elsewhere.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineFilm, auditReport, resolveFilm, allLessons } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';

const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model
// Asserted against the worked examples of the four lessons (the build fails if
// a value drifts); the captions' and the narration's {n:...} numbers are then
// checked against the Dutch lesson text by defineFilm.
const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const near = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;
// errors: brackets of 6 and 8 mm; 1 in 5.000 gets the wrong one
const BRACKETS = [6, 8];
const ONE_IN = 5000;
const PPM = 1e6 / ONE_IN;
assert(PPM === 200, '1.000.000 / 5.000 = 200 ppm');
// pokayoke: 8 screws; 1 in 2.000 missing with a hand driver; by eye 80–90 %,
// 400 ppm made with 85 % caught → 60 ppm out; a camera with 3 % false rejects
const SCREWS = 8;
const EYE = 0.85;
const MADE_PK = 400;
assert(near(MADE_PK * (1 - EYE), 60), '400 ppm × 15 % = 60 ppm');
const FALSE_REJECT = 3;
// detection: 1.000 ppm made, 99,9 % caught automatically → 1 ppm, by eye → 150 ppm;
// red rabbit OK at 06:00, passed at 14:00, 60 parts an hour → 480 suspect
const MADE_DT = 1000;
const AUTO = 0.999;
assert(near(MADE_DT * (1 - AUTO), 1) && near(MADE_DT * (1 - EYE), 150), '1.000 ppm: 1 ppm automatic, 150 ppm by eye');
const RR = { ok: 6, fail: 14, rate: 60 };
const SUSPECT = (RR.fail - RR.ok) * RR.rate;
assert(SUSPECT === 480, '(14 − 6) h × 60 = 480 parts');

// ---------------------------------------------------------------- the world (about 1 mm a unit)
// x to the right, y toward the operator, z up; the table top is z = 0.
const W = 640;
const H = 400;
const TABLE = { x: -275, y: -128, w: 545, d: 256, r: 3 };
const FXP = { x: -72, y: -52, w: 144, d: 104, r: 2 }; // fixture plate
const FZ = 10; // fixture plate top, the housing's floor
const HOUSE = { x: -50, y: -35, w: 100, d: 70, cham: 12, h: 32 }; // housing, chamfered at (−50, −35)
const HT = FZ + HOUSE.h; // housing top
const PIN = { x: -46.5, y: -31.5, r: 2.4, top: FZ + 16 };
const BR = { x: -34, y: -13, w: 50, d: 26, tab: 5, tabH: 20 }; // bracket plate and its tab
const THICK = { 6: 4, 8: 5.6 }; // drawn plate thickness of the 6 and 8 mm brackets
const CLIP = { x: 3, y: -6, w: 11, d: 12, h: 6 };
const SCREW_AT = [[-40, -26], [-14, -26], [14, -26], [40, -26], [40, 26], [14, 26], [-14, 26], [-40, 26]];
assert(SCREW_AT.length === SCREWS, 'eight screw holes');
const BEAR = { x: 35, y: 0, r: 8 };
const BINS = [{ x: -258, y: -110, w: 58, d: 60 }, { x: -192, y: -110, w: 58, d: 60 }];
const BIN_H = 34;
const REJ = { x: -262, y: 18, w: 112, d: 96 };
const REJ_H = 28;
const REF = { x: -140, y: 64, w: 104, d: 46, r: 1.5 };
const TRAY = { x: 96, y: -12, w: 150, d: 112, r: 1.5 };
const PRESS = { x: BEAR.x, y: -96, top: 172, cyl: [118, 160], rest: 86 };
const SB = { x: -16, y: -96, z: 84 }; // sensor bridge post, arm height
const SENS = { A: [-16, 0], B: [8.5, 0] };
const CLAMP = { x: 61, y: 45, z: HT + 2 };
const PLC = { x: 140, y: -120, w: 74, d: 34, h: 132 };
const NUT = { x: -118, y: -112, z: 196, l1: 124, l2: 124, park: [-96, -36] };
const TRAYSPOT = [171, 44];
const REJSPOT = [REJ.x + REJ.w / 2, REJ.y + REJ.d / 2];
assert(REJ.w > HOUSE.w && REJ.d > HOUSE.d && TRAY.w > HOUSE.w && TRAY.d > HOUSE.d, 'a housing fits the reject bin and the tray');
assert(Math.hypot(PIN.x - HOUSE.x, PIN.y - HOUSE.y) < HOUSE.cham && (PIN.x + PIN.y) - (HOUSE.x + HOUSE.y + HOUSE.cham) < -PIN.r * Math.SQRT2 * 0.9, 'the pin stands in the chamfered corner');
assert(Math.hypot(NUT.park[0] - NUT.x, NUT.park[1] - NUT.y) < NUT.l1 + NUT.l2, 'the nutrunner reaches its park');
for (const [x, y] of SCREW_AT) assert(Math.hypot(x - NUT.x, y - NUT.y) < NUT.l1 + NUT.l2 - 4, 'the nutrunner reaches every screw');

const FIT = [...k.boxCorners(TABLE, -24, 0), [PLC.x + PLC.w, PLC.y, PLC.h + 30], [PRESS.x, PRESS.y, PRESS.top], [NUT.x, NUT.y, NUT.z + 8]];
const P = k.fitProjection(FIT, W, H, { pad: 6, azimuth: 56, elevation: 30 });
const at = (p) => k.iso(p, P);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const S = (paths, style = {}) => k.solidSvg(paths, { tone: 'mid', ...style });
const box = (plan, z0, z1, style = {}, bevel = 0.4, steps = 2) => S(k.slabOf({ r: 1, ...plan }, z0, z1 - z0, P, steps, bevel), style);
const post = (cx, cy, r, z0, z1, style = {}, steps = 24, bevel = 0) => S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), style);
const seam = (plan, z, inset = 3) => L(k.sideSeam({ r: 1, ...plan }, z, P, inset), { tone: 'faint' });
const g = (key, body) => `<g data-k="${key}">${body}</g>`;
const cue = (name, body) => `<g data-cue="${name}">${body}</g>`;
const hexHead = (cx, cy, z, r = 2.2) => L(k.ring(cx, cy, r, z, P, 6), { tone: 'lo' }) + Dt([at([cx, cy, z])], { size: 0.4, tone: 'hi' });
const faceY = (x, y, z, text, size = 6, tone = 'mid', anchor = 'start') => k.faceTextSvg(k.sideMatrix([x, y], z, P, 'left'), text, { size, tone, anchor });

// ---------------------------------------------------------------- the table
const table = (() => {
  const ticks = k.sideTicks(TABLE.x + 20, TABLE.x + TABLE.w - 20, 5, 5, TABLE.y + TABLE.d, -1, [1.8, 3.4], P);
  const holes = [];
  for (let x = TABLE.x + 30; x < TABLE.x + TABLE.w - 20; x += 40) for (const y of [TABLE.y + 16, TABLE.y + TABLE.d - 16]) holes.push(k.ring(x, y, 1.6, 0, P, 10));
  return `<path class="iso-halo" d="${k.haloOf(k.insetPlan(TABLE, -3), -24, 2, P)}"/>`
    + box(TABLE, -24, 0, { tone: 'lo', inner: seam(TABLE, -9, 2) }, 0.6, 3)
    + L(k.planOutline(k.insetPlan(TABLE, 6), 0, P, 3), { tone: 'faint' })
    + L(holes.join(''), { tone: 'faint' })
    + L(ticks.minor, { tone: 'lo' }) + L(ticks.major, { tone: 'mid' });
})();

// ---------------------------------------------------------------- the bins with pick-to-light
function binParts(b, i) {
  const t = 2.4;
  const floor = box({ x: b.x + t, y: b.y + t, w: b.w - 2 * t, d: b.d - 2 * t, r: 0.3 }, 0, 2, { tone: 'lo' }, 0, 1);
  const back = box({ x: b.x, y: b.y, w: b.w, d: t, r: 0.3 }, 0, BIN_H, {}, 0, 1)
    + box({ x: b.x, y: b.y + t, w: t, d: b.d - t, r: 0.3 }, 0, BIN_H, {}, 0, 1);
  // three brackets lying in the bin: the 8 mm ones are a little thicker
  const th = THICK[BRACKETS[i]];
  const pile = [[-4, -6, 2], [3, 4, 2 + th], [-2, 10, 2]].map(([dx, dy, z]) => {
    const cx = b.x + b.w / 2 + dx;
    const cy = b.y + b.d / 2 + dy - 6;
    return box({ x: cx - 18, y: cy - 9, w: 36, d: 18, r: 0.6 }, z, z + th, { tone: 'hi', crease: 'lo' }, 0.2, 2)
      + L(k.ring(cx - 9, cy, 2.4, z + th, P, 14) + k.ring(cx + 9, cy, 2.4, z + th, P, 14), { tone: 'lo' });
  }).join('');
  const right = box({ x: b.x + b.w - t, y: b.y + t, w: t, d: b.d - t, r: 0.3 }, 0, BIN_H, {}, 0, 1);
  const fy = b.y + b.d;
  const front = box({ x: b.x + t, y: fy - t, w: b.w - 2 * t, d: t, r: 0.3 }, 0, BIN_H, {}, 0, 1)
    + `<path class="ep-plate" d="${k.pathOf([[b.x + 8, fy, 24], [b.x + 30, fy, 24], [b.x + 30, fy, 14], [b.x + 8, fy, 14]].map(at), true)}"/>`
    + faceY(b.x + 10, fy, 16.2, `${BRACKETS[i]} mm`, 6.2, 'hi');
  // the pick-to-light module on the front wall: housing, lamp lens and a push button
  const m = { x: b.x + b.w - 22, y: fy - 4, w: 18, d: 8, r: 0.8 };
  const module = box(m, BIN_H - 2, BIN_H + 8, { tone: 'mid' }, 0.3, 2)
    + post(m.x + m.w - 5, fy + 1.2, 1.6, BIN_H + 8, BIN_H + 9.2, { tone: 'hi' }, 14);
  const lens = `<path class="ep-lens" d="${k.pathOf(k.circleRing(0, 0, 3.4, 20).map(([u, v]) => at([m.x + 6 + u, fy + 0.2, BIN_H + 3 + v])), true)}"/>`;
  // the hand beam across the opening: an emitter and a receiver on the side walls
  const ey = b.y + b.d * 0.62;
  const eyes = box({ x: b.x + t, y: ey - 2.5, w: 4, d: 5, r: 0.4 }, BIN_H - 6, BIN_H - 1, { tone: 'hi' }, 0, 1)
    + box({ x: b.x + b.w - t - 4, y: ey - 2.5, w: 4, d: 5, r: 0.4 }, BIN_H - 6, BIN_H - 1, { tone: 'hi' }, 0, 1);
  return { floor, back, pile, right, front, module, lens, eyes, ey };
}
const BP = BINS.map(binParts);

// ---------------------------------------------------------------- the fixture
const fixture = (() => {
  const bolts = k.corners(FXP, 6);
  const plate = box(FXP, 0, FZ, { inner: seam(FXP, 4, 3) }, 0.6, 3)
    + L(bolts.map(([x, y]) => k.ring(x, y, 2.4, FZ, P, 12)).join(''), { tone: 'lo' })
    + Dt(bolts.map(([x, y]) => at([x, y, FZ])), { size: 0.45 })
    + L(k.planOutline({ x: HOUSE.x - 1, y: HOUSE.y - 1, w: HOUSE.w + 2, d: HOUSE.d + 2, r: 0.5 }, FZ, P, 2), { tone: 'faint' });
  const rail = box({ x: -46, y: -43, w: 92, d: 6, r: 0.4 }, FZ, FZ + 8, { tone: 'hi', crease: 'lo' }, 0, 1)
    + Dt([at([-34, -40, FZ + 8]), at([34, -40, FZ + 8])], { size: 0.4 });
  const stop = box({ x: -58, y: -24, w: 6, d: 50, r: 0.4 }, FZ, FZ + 8, { tone: 'hi', crease: 'lo' }, 0, 1)
    + Dt([at([-55, -16, FZ + 8]), at([-55, 18, FZ + 8])], { size: 0.4 });
  const pin = post(PIN.x, PIN.y, PIN.r + 1.4, FZ, FZ + 2, { tone: 'lo' }, 16)
    + post(PIN.x, PIN.y, PIN.r, FZ + 2, PIN.top, { tone: 'hi', crease: 'none' }, 16) + Dt([at([PIN.x, PIN.y, PIN.top])], { size: 0.4, tone: 'hi' });
  return { plate, rail, stop, pin };
})();
// the through-beam pair: receiver behind the housing, emitter in front of it
const BEAM_X = -30;
const beamRx = box({ x: BEAM_X - 4, y: -51, w: 8, d: 7, r: 0.5 }, FZ, FZ + 18, { tone: 'mid' }, 0.2, 2) + Dt([at([BEAM_X + 2, -44, FZ + 15])], { size: 0.45, tone: 'hi' });
const beamTx = box({ x: BEAM_X - 4, y: 43, w: 8, d: 7, r: 0.5 }, FZ, FZ + 18, { tone: 'mid' }, 0.2, 2) + Dt([at([BEAM_X + 2, 50, FZ + 15])], { size: 0.45, tone: 'hi' });
// the swing clamp body (its arm is drawn by the page)
const clampBody = post(CLAMP.x, CLAMP.y, 8, FZ, FZ + 4, { tone: 'lo' }, 6)
  + post(CLAMP.x, CLAMP.y, 6, FZ + 4, CLAMP.z - 2, { tone: 'mid', inner: L(k.sideArc(CLAMP.x, CLAMP.y, 6, FZ + 14, P, 20), { tone: 'faint' }) }, 28)
  + post(CLAMP.x + 6.5, CLAMP.y + 2, 1.6, FZ + 16, FZ + 22, { tone: 'hi' }, 10);

// ---------------------------------------------------------------- the press (its rod and foot are drawn by the page)
const press = (() => {
  const base = post(PRESS.x, PRESS.y, 13, 0, 3, { tone: 'lo' }, 6) + Dt([0, 1, 2, 3, 4, 5].map((i) => at([PRESS.x + 10 * Math.cos(i * Math.PI / 3 + 0.5), PRESS.y + 10 * Math.sin(i * Math.PI / 3 + 0.5), 3])), { size: 0.4 });
  const column = post(PRESS.x, PRESS.y, 7, 3, PRESS.top - 14, { crease: 'none', inner: L(k.sideArc(PRESS.x, PRESS.y, 7, 40, P, 20), { tone: 'faint' }) }, 28);
  const arm = box({ x: PRESS.x - 8, y: PRESS.y - 9, w: 16, d: 112, r: 1 }, PRESS.top - 14, PRESS.top, { inner: seam({ x: PRESS.x - 8, y: PRESS.y - 9, w: 16, d: 112 }, PRESS.top - 5, 2) }, 0.5, 2)
    + Dt([at([PRESS.x, PRESS.y, PRESS.top]), at([PRESS.x, 0, PRESS.top])], { size: 0.45 });
  const cyl = post(BEAR.x, 0, 11, PRESS.cyl[0], PRESS.cyl[1], { tone: 'hi', crease: 'lo', inner: L(k.sideArc(BEAR.x, 0, 11, PRESS.cyl[1] - 4, P, 24) + k.sideArc(BEAR.x, 0, 11, PRESS.cyl[0] + 4, P, 24), { tone: 'faint' }) }, 32)
    + post(BEAR.x, 0, 4.5, PRESS.cyl[0] - 3, PRESS.cyl[0], { tone: 'mid' }, 6)
    + post(BEAR.x + 10, 8, 1.6, PRESS.cyl[1] - 10, PRESS.cyl[1] - 6, { tone: 'hi' }, 10) + post(BEAR.x + 10, 8, 1.6, PRESS.cyl[0] + 6, PRESS.cyl[0] + 10, { tone: 'hi' }, 10);
  return { base, column, arm, cyl };
})();

// ---------------------------------------------------------------- the sensor bridge
const bridge = (() => {
  const base = post(SB.x, SB.y, 10, 0, 2.4, { tone: 'lo' }, 24) + Dt([at([SB.x - 7, SB.y, 2.4]), at([SB.x + 7, SB.y, 2.4])], { size: 0.4 });
  const column = post(SB.x, SB.y, 4.5, 2.4, SB.z, { crease: 'none' }, 20);
  const arm = box({ x: SB.x - 5, y: SB.y - 5, w: 10, d: 101, r: 0.6 }, SB.z, SB.z + 8, {}, 0.3, 2);
  const cross = box({ x: SB.x - 5, y: -5, w: SENS.B[0] - SB.x + 11, d: 10, r: 0.6 }, SB.z, SB.z + 8, {}, 0.3, 2)
    + Dt([at([SENS.B[0] + 2, 0, SB.z + 8])], { size: 0.4 });
  // the inductive sensor A over the bracket: an M12 barrel, two nuts, a plug
  const [x, y] = SENS.A;
  const indA = post(x, y, 4.2, HT + 11, SB.z, { tone: 'mid', crease: 'none', inner: L(k.knurl(x, y, 4.2, HT + 13, SB.z - 4, 11, P), { tone: 'faint' }) }, 20)
    + post(x, y, 5.6, SB.z - 3, SB.z, { tone: 'hi', crease: 'lo' }, 6)
    + post(x, y, 3.6, SB.z + 8, SB.z + 13, { tone: 'mid' }, 14) + Dt([at([x, y, SB.z + 13])], { size: 0.4, tone: 'hi' });
  return { base, column, arm, cross, indA };
})();
const SA_FACE = HT + 11; // sensor A face height

// ---------------------------------------------------------------- the nutrunner column (arm and tool by the page)
const nutColumn = post(NUT.x, NUT.y, 14, 0, 3, { tone: 'lo' }, 6)
  + post(NUT.x, NUT.y, 6, 3, NUT.z - 2, { crease: 'none', inner: L(k.sideArc(NUT.x, NUT.y, 6, 60, P, 20), { tone: 'faint' }) }, 24)
  + post(NUT.x, NUT.y, 9, NUT.z - 8, NUT.z, { tone: 'hi', crease: 'lo' }, 28);

// ---------------------------------------------------------------- the PLC cabinet
const plc = (() => {
  const b = { x: PLC.x, y: PLC.y, w: PLC.w, d: PLC.d, r: 1 };
  const fy = PLC.y + PLC.d;
  const door = k.pathOf([[PLC.x + 3, fy, 4], [PLC.x + PLC.w - 3, fy, 4], [PLC.x + PLC.w - 3, fy, PLC.h - 4], [PLC.x + 3, fy, PLC.h - 4]].map(at), true);
  const vents = [12, 16, 20].map((z) => k.pathOf([[PLC.x + 10, fy, z], [PLC.x + 30, fy, z], [PLC.x + 30, fy, z + 2], [PLC.x + 10, fy, z + 2]].map(at), true)).join('');
  const screen = k.pathOf([[PLC.x + 10, fy, 118], [PLC.x + 62, fy, 118], [PLC.x + 62, fy, 84], [PLC.x + 10, fy, 84]].map(at), true);
  const body = box(b, 0, PLC.h, { inner: L(door, { tone: 'lo' }) + seam(b, PLC.h - 8, 2) }, 0.6, 2)
    + `<path class="ep-slot" d="${vents}"/>` + `<path class="ep-screen" d="${screen}"/>`
    + Dt([[PLC.x + 6, fy, 10], [PLC.x + 6, fy, PLC.h - 10]].map(at), { size: 0.45 })
    + Dt([[PLC.x + 14, fy, 70], [PLC.x + 22, fy, 70], [PLC.x + 30, fy, 70]].map(at), { size: 0.5, tone: 'hi' });
  const lx = PLC.x + PLC.w - 12;
  const ly = PLC.y + 10;
  const towerBase = post(lx, ly, 6, PLC.h, PLC.h + 3, { tone: 'lo' }, 20);
  const seg = (i) => post(lx, ly, 4.6, PLC.h + 3 + i * 9, PLC.h + 12 + i * 9, { tone: 'mid', crease: 'lo' }, 22);
  const towerLo = seg(0) + seg(1);
  const towerCap = post(lx, ly, 4.8, PLC.h + 30, PLC.h + 32, { tone: 'mid' }, 22) + Dt([at([lx, ly, PLC.h + 32])], { size: 0.4, tone: 'hi' });
  return { body, towerBase, towerLo, towerCap, lx, ly, fy };
})();
// the bypass key switch on the door: a bezel and a key slot
const KEY = [PLC.x + 54, PLC.y + PLC.d, 56];
const keySvg = (() => {
  const ring = k.circleRing(0, 0, 4.4, 22).map(([u, v]) => at([KEY[0] + u, KEY[1] + 0.2, KEY[2] + v]));
  return `<path class="ep-key" d="${k.pathOf(ring, true)}"/>` + L(k.segment([KEY[0], KEY[1] + 0.3, KEY[2] - 2.6], [KEY[0], KEY[1] + 0.3, KEY[2] + 2.6], P), { tone: 'hi', free: true });
})();
// signal cables along the table: sensor bridge and beam receiver to the cabinet
const cables = k.wireSvg(at([SB.x + 10, SB.y, 1]), at([PLC.x, PLC.y + 14, 1]), { via: [at([SB.x + 20, SB.y - 10, 1]), at([PLC.x - 30, SB.y - 10, 1])], tone: 'lo', size: 0.9 })
  + k.wireSvg(at([BEAM_X, -51, 2]), at([BEAM_X + 4, SB.y - 4, 1]), { tone: 'lo', size: 0.9 });

// ---------------------------------------------------------------- the reject bin, the reference plate and the tray (front)
const rejectBin = (() => {
  const b = REJ;
  const t = 2.4;
  const back = box({ x: b.x + t, y: b.y + t, w: b.w - 2 * t, d: b.d - 2 * t, r: 0.3 }, 0, 2, { tone: 'lo' }, 0, 1)
    + box({ x: b.x, y: b.y, w: b.w, d: t, r: 0.3 }, 0, REJ_H, {}, 0, 1)
    + box({ x: b.x, y: b.y + t, w: t, d: b.d - t, r: 0.3 }, 0, REJ_H, {}, 0, 1);
  const fy = b.y + b.d;
  const front = box({ x: b.x + b.w - t, y: b.y + t, w: t, d: b.d - t, r: 0.3 }, 0, REJ_H, {}, 0, 1)
    + box({ x: b.x + t, y: fy - t, w: b.w - 2 * t, d: t, r: 0.3 }, 0, REJ_H, {}, 0, 1)
    + `<path class="ep-plate" d="${k.pathOf([[b.x + 12, fy, 20], [b.x + 44, fy, 20], [b.x + 44, fy, 8], [b.x + 12, fy, 8]].map(at), true)}"/>`
    + L([0, 1, 2].map((i) => k.segment([b.x + 15, fy, 17 - i * 3], [b.x + 15 + [24, 17, 21][i], fy, 17 - i * 3], P)).join(''), { tone: 'lo', free: true });
  return { back, front };
})();
// reference parts: good, without a clip, with a half-seated clip, each on a tagged spot
const REF_PARTS = [{ clip: 1 }, { clip: 0 }, { clip: 0.5 }];
const refPlate = (() => {
  let out = box(REF, 0, 3, { tone: 'lo', inner: seam(REF, 1.5, 2) }, 0.3, 2);
  REF_PARTS.forEach((rp, i) => {
    const cx = REF.x + 18 + i * 34;
    const cy = REF.y + 20;
    out += L(k.planOutline({ x: cx - 15, y: cy - 9, w: 30, d: 18, r: 0.4 }, 3, P, 2), { tone: 'faint' });
    out += box({ x: cx - 13, y: cy - 7, w: 26, d: 14, r: 0.5 }, 3, 6.5, { tone: 'hi', crease: 'lo' }, 0.2, 2);
    if (rp.clip) {
      const ch = 4 * rp.clip;
      out += box({ x: cx + 2, y: cy - 4, w: 7, d: 8, r: 0.4 }, 6.5 + (rp.clip < 1 ? 1.6 : 0), 6.5 + ch + (rp.clip < 1 ? 1.6 : 0), { tone: 'mid' }, 0.1, 1);
    }
    out += box({ x: cx - 6, y: REF.y + REF.d - 9, w: 12, d: 5, r: 0.3 }, 3, 3.4, { tone: 'mid', crease: 'none' }, 0, 1)
      + Dt([at([cx - 3 + i * 3, REF.y + REF.d - 6.5, 3.4])], { size: 0.45, tone: 'hi' });
  });
  return out;
})();
const tray = (() => {
  const t = 2;
  return {
    back: box(TRAY, 0, 2.4, { tone: 'lo' }, 0.2, 2)
      + L([0, 1, 2, 3, 4, 5].map((i) => k.lineOnTop([TRAY.x + 12 + i * 25, TRAY.y + 4], [TRAY.x + 12 + i * 25, TRAY.y + TRAY.d - 4], 2.4, P)).join(''), { tone: 'faint' })
      + box({ x: TRAY.x, y: TRAY.y, w: TRAY.w, d: t, r: 0.3 }, 2.4, 8, {}, 0, 1)
      + box({ x: TRAY.x + TRAY.w - t, y: TRAY.y + t, w: t, d: TRAY.d - 2 * t, r: 0.3 }, 2.4, 8, {}, 0, 1),
    front: box({ x: TRAY.x, y: TRAY.y + TRAY.d - t, w: TRAY.w, d: t, r: 0.3 }, 2.4, 8, {}, 0, 1),
  };
})();

// ---------------------------------------------------------------- the drawing, back to front
const binsBack = BP.map((b, i) => cue(`bin${i}`, b.floor + b.back + b.pile + b.right + b.eyes)).join('');
const binsFront = BP.map((b, i) => cue(`bin${i}`, b.front) + cue('ptl', cue(`ptl${i}`, b.module + b.lens))).join('');
const world = [
  g('table', table),
  cables,
  cue('nut', nutColumn),
  cue('press', press.base + press.column),
  cue('bridge', bridge.base + bridge.column),
  cue('plc', plc.body + plc.towerBase + plc.towerLo) + cue('tower', g('lamp', '')) + cue('plc', plc.towerCap),
  cue('key', keySvg),
  g('hmi', ''),
  cue('bins', binsBack),
  g('beamBins', ''),
  cue('bins', binsFront),
  cue('fixture', fixture.plate + fixture.rail + fixture.stop),
  cue('beam', beamRx),
  cue('fixture', cue('pin', fixture.pin)),
  cue('beam', g('beam', '')),
  cue('house', g('house', '')),
  cue('beam', g('beamStub', '') + beamTx),
  cue('clamp', clampBody + g('clampArm', '')),
  cue('wrong', g('hand', '')),
  cue('press', press.arm + press.cyl + g('pressRod', '')),
  cue('force', g('pressMark', '')),
  cue('bridge', bridge.arm + bridge.cross),
  cue('ind', bridge.indA + g('fieldA', '')),
  cue('sensB', cue('cap', cue('bgs', g('sensB', '')))),
  g('backTray', tray.back),
  cue('defect', cue('quar', g('trayPart', ''))),
  g('frontTray', tray.front),
  rejectBin.back,
  cue('reject', g('rejPart', '')),
  rejectBin.front,
  cue('refs', refPlate),
  cue('nut', g('nutArm', '')),
].join('');
const hud = [g('panelA', ''), cue('ppm', g('ppm', '')), cue('esc', g('esc', '')), cue('force', g('graph', '')), cue('pfmea', g('pfmea', '')), cue('ap', g('apCell', '')), cue('plan', g('plan', '')), g('clock', '')].join('');
// Static paths written with relative line-tos (as in eng.machining.workholding):
// the same points to 0,1, about a third fewer bytes, proved exact per path.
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

// ---------------------------------------------------------------- cameras (one framing per caption beat)
// [x, y, z, width]: the world point at the centre and the world width shown;
// the camera glides to a beat's framing over the first part of that beat.
export const cam = ([x0, y0, z0, w]) => { const [x, y] = at([x0, y0, z0]); return [Math.round(x * 10) / 10, Math.round(y * 10) / 10, w]; };
export const ALL = [-10, -10, 50, 600];
export const CAM = [
  [[-20, -10, 50, 460], [-40, -20, 50, 560], [40, 10, 40, 520]],
  [[-190, -70, 30, 300], [-110, -40, 40, 440], [40, 0, 40, 480], [60, 0, 40, 520]],
  [[-120, -50, 40, 440], [-150, -60, 40, 380], [-90, -40, 40, 500], [-20, -10, 30, 300]],
  [[-10, -5, 55, 250], [-20, 0, 30, 280], [60, -60, 70, 420]],
  [[0, -10, 55, 330], [10, 0, 50, 330], [0, -10, 50, 420], [-110, 20, 40, 480], [130, -80, 70, 330]],
  [[5, 0, 60, 190], [5, 0, 60, 190], [5, 0, 60, 200]],
  [[30, -20, 80, 360], [30, -20, 80, 360], [-80, 50, 30, 380]],
  [ALL, ALL, ALL],
  [[30, -20, 70, 380], [60, 0, 50, 470], [60, 10, 50, 500], [120, 10, 40, 420]],
].map((sc) => sc.map(cam));

export const C = {
  FZ, HT, HOUSE, PIN, BR, THICK, CLIP, SCREW_AT, BEAR, BINS, BIN_H, BIN_EY: BP.map((b) => b.ey), REJ, REJ_H, REF, REF_PARTS, TRAY, TRAYSPOT, REJSPOT,
  PRESS, SB, SENS, SA_FACE, CLAMP, PLC, LAMP: [plc.lx, plc.ly], NUT, BEAM_X, KEY, HMI: { x: PLC.x + 13, y: PLC.y + PLC.d, z: 112 },
  PPM, ONE_IN, EYE, MADE_PK, MADE_DT, AUTO, FALSE_REJECT, RR, SUSPECT, SCREWS,
};

export const css = `
.fp-svg .ep-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.fp-svg .ep-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.fp-svg .ep-acc{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
.fp-svg .ep-hmi{fill:var(--anatomy-text);font-family:var(--anatomy-mono);font-weight:600}
.ep-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.96}
.ep-plate{fill:var(--anatomy-shade-3);stroke:var(--anatomy-mid);stroke-width:.6;vector-effect:non-scaling-stroke}
.ep-screen{fill:var(--anatomy-shade-0);stroke:var(--anatomy-mid);stroke-width:.8;vector-effect:non-scaling-stroke}
.ep-slot{fill:var(--anatomy-shade-1);stroke:var(--anatomy-lo);stroke-width:.5;vector-effect:non-scaling-stroke}
.ep-key{fill:var(--anatomy-shade-1);stroke:var(--anatomy-hi);stroke-width:.8;vector-effect:non-scaling-stroke}
.ep-lens{fill:var(--anatomy-shade-1);stroke:var(--anatomy-hi);stroke-width:.7;vector-effect:non-scaling-stroke}
.ep-lens[data-lit],[data-lit]>.ep-lens{fill:var(--fp-accent);stroke:var(--fp-accent)}
.ep-led{fill:var(--anatomy-shade-1);stroke:var(--anatomy-lo);stroke-width:.6;vector-effect:non-scaling-stroke}
.ep-led[data-lit]{fill:var(--fp-accent);stroke:var(--fp-accent)}
.ep-hole{fill:var(--anatomy-shade-1);stroke:none}
.ep-beam{fill:none;stroke:var(--fp-accent);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:4 4;vector-effect:non-scaling-stroke}
.ep-field{fill:none;stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
.ep-cone{fill:color-mix(in srgb,var(--fp-accent) 20%,transparent);stroke:var(--fp-accent);stroke-width:1;vector-effect:non-scaling-stroke}
.ep-limit{fill:none;stroke:var(--anatomy-text);stroke-width:1.3;stroke-dasharray:4 3;vector-effect:non-scaling-stroke}
.ep-glow{fill:var(--fp-accent);stroke:none}
.ep-skin{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.9;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.ep-sleeve{fill:var(--anatomy-shade-2);stroke:var(--anatomy-hi);stroke-width:.9;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.ep-tag{fill:var(--anatomy-card);stroke:var(--fp-accent);stroke-width:1.2;vector-effect:non-scaling-stroke}
.ep-meter{stroke:none;fill:var(--anatomy-shade-2)}
.ep-meter[data-c="acc"]{fill:var(--fp-accent)}
.ep-meter[data-c="lo"]{fill:var(--anatomy-mid)}
.ep-axis{fill:none;stroke:var(--anatomy-mid);stroke-width:1.2}
.ep-win{fill:color-mix(in srgb,var(--fp-accent) 14%,transparent);stroke:var(--anatomy-text);stroke-width:1.2;stroke-dasharray:4 3}
.ep-curve{fill:none;stroke:var(--anatomy-text);stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round}
.ep-curve[data-c="acc"]{stroke:var(--fp-accent)}
.ep-rule{fill:none;stroke:var(--fp-hair);stroke-width:1}
.ep-ring{fill:none;stroke:var(--fp-accent);stroke-width:2;vector-effect:non-scaling-stroke}
.ep-dark .iso-top{fill:var(--anatomy-shade-1)}
.ep-dark .iso-shade{fill:var(--anatomy-shade-0)}
.ep-lit .iso-fill,.ep-lit .iso-top,.ep-lit .iso-shade{fill:var(--fp-accent)}
.ep-drop{fill:var(--anatomy-lit-top);stroke:var(--fp-accent);stroke-width:.8;vector-effect:non-scaling-stroke}
.ep-flow{fill:none;stroke:var(--fp-accent);stroke-width:1.6;stroke-dasharray:3 6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.ep-spin{fill:none;stroke:var(--fp-accent);stroke-width:1.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
`;
export { svg, P, W, H, at, assert, near };

// ---------------------------------------------------------------- page script
// The page script of a film: the anatomy kit, the preamble (what the stage reads: P, C, this film's CAM, W, H), the
// stage library of this folder, the film's own stage (its scenes and the closing of the stage) and the beat warp.
export function stageScriptOf(ownStage, { cams, dur }) {
  const LIB = readFileSync(join(HERE, 'stage-lib.js'), 'utf8');
  const OWN = readFileSync(ownStage, 'utf8');
  const preamble = `const P = ${JSON.stringify(P)};\nconst C = ${JSON.stringify({ ...C, dur })};\nconst CAM = ${JSON.stringify(cams)};\nconst W = ${W}, H = ${H};\n`;
  return `${kitScript()}\n${preamble}${LIB}\n${OWN}\n;\n${readFileSync(join(HERE, '../_kit/beatwarp.js'), 'utf8')}`;
}

const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
// Builds a film of this room: the scene lengths follow the spoken lines (never shorter than the captions need), the
// reduced-motion stills sit late in each beat, then the page is written. cams: one camera list per scene (one entry per
// beat), as [x, y, z, width] picked through cam().
export async function buildFilm(spec, { cams, label, stage, audit = false }) {
  const keys = cams.map((sc) => sc.map((c) => (c.length === 4 ? cam(c) : c)));
  spec.scenes.forEach((s, si) => {
    if (keys[si].length !== s.beats.length) throw new Error(`camera: scene ${si + 1} needs ${s.beats.length} keys`);
    const capw = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
    const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
    s.dur = Math.ceil(Math.max(minSceneDur(capw + 6), nar / 2.7));
  });
  const again = resolveFilm(spec, await allLessons());
  again.scenes.forEach((s, si) => {
    const st = beatStarts(s, 'nl').map((t) => t / s.dur);
    spec.scenes[si].beats.forEach((b, bi) => {
      const a = st[bi];
      const e = bi + 1 < st.length ? st[bi + 1] : 1;
      b.still = Math.round((a + (b.q ?? 0.82) * (e - a)) * 1000) / 1000;
      delete b.q;
    });
    spec.scenes[si].still = spec.scenes[si].beats[spec.scenes[si].beats.length - 1].still;
  });
  const script = stageScriptOf(stage, { cams: keys, dur: spec.scenes.map((s) => s.dur) });
  const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });
  if (audit) {
    console.log(auditReport(data));
    const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
    if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
    console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  }
  return data;
}
