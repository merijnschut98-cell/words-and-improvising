// Dev tool, not shipped. The room of the kanban films (film split, step 1, 11 Dec 2026: the old film "Flow op een
// kanbanbord" served pm.agile.board, pm.agile.wip and pm.agile.flowmetrics and is split in three). The shared pm team
// room seen from the front: on the back wall a kanban board with five columns whose cards move per beat (a header
// strip shows each column's WIP limit as slots), a dashed place for the queue of requests, a clock, a strip of eight
// weeks on the side wall, a parts bin on a stand with Toyota's kanban card, and the team (pm.agile.scrum's figures,
// its cast.mjs imported, not edited), one of whom walks from the build column to the test column when he swarms. At
// the right a panel with one card per scene (the stage draws it). The three films import it; each composes its own
// panel blocks, scenes and stage. The stage library is stage-lib.js in this folder; the helpers both agile families
// share are in ../pm.agile.forecast/shared.mjs.
//
// The board's states (cards by column and flags, limits, weeks, the helper) are kept per scene of the old film
// (BOARDS, LIM, WEEKS, HELP, indexed s1 to s9 as index 0 to 8); each film takes the scenes of its lesson.
// The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives somewhere else.
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { allLessons } from '../_kit/build-film.mjs';
import { pmWorld, PM_CSS } from '../_pm/world.mjs';
import { scrumPerson } from '../pm.agile.scrum/cast.mjs';
import { compact } from '../pm.agile.forecast/shared.mjs';

export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
export const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model checks every film uses
export const lessons = await allLessons();
export const assert = (ok, what) => { if (!ok) throw new Error(`model: ${what}`); };
const textOf = (id, lang) => { const l = lessons[lang].get(id); return `${l.teach.join('\n')}\n${l.example.text}\n${l.example.ask || ''}\n${l.example.reveal || ''}`; };
// the film states only what its lesson still says (the build fails if one drifts)
export const says = (id, list, lang = 'nl') => { const t = textOf(id, lang); for (const s of list) assert(t.includes(s), `${id} (${lang}) no longer says "${s}"`); };
// the numbers the cards draw
export const MB = { all: 40, design: 12, waiting: 9, old: 6, blocked: 4 };
const OTHER = MB.all - MB.design - MB.waiting;
assert(OTHER === 19 && MB.old <= MB.waiting, 'machine builder: 19 cards in the other columns, 6 of the 9 waiting are old');
export const DAIRY = { people: 5, wip: 15, build: 4, test: 2, after: 6 };
assert(DAIRY.wip / DAIRY.people === 3 && DAIRY.build + 1 === 5 && DAIRY.build + DAIRY.test === DAIRY.after, 'dairy: 3 per person, a fifth in build, 4 + 2 = 6 at once');
export const little = (wip, tp) => wip / tp;
assert(little(12, 3) === 4 && little(6, 3) === 2 && little(6, 3) === little(12, 3) / 2, 'Little: 12 / 3 = 4 weeks, 6 / 3 = 2 weeks, half');


// ---------------------------------------------------------------- the world
export const W = 640;
export const H = 400;
const AZ = 68;
const ROOM = { w: 300, d: 240, h: 230 };
const FIT = k.boxCorners({ x: -10, y: -10, w: ROOM.w + 10, d: ROOM.d + 10 }, 0, ROOM.h);
export const P = k.fitProjection(FIT, 318, H, { pad: 8, azimuth: AZ, elevation: 24 });
export const w = pmWorld(k, G, P);
export const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
export const cueG = (name, body) => `<g data-cue="${name}">${body}</g>`;
export const r1 = (v) => Math.round(v * 10) / 10;

// the kanban board on the back wall: five columns, a header strip each for its limit
const BOARD = w.board({ x0: 44, x1: 262, z0: 104, z1: 222 });
export const BA = BOARD.area;
const CWD = (BA.x1 - BA.x0 - 6) / 5;
export const COLS = [0, 1, 2, 3, 4].map((i) => ({ x0: r1(BA.x0 + 3 + i * CWD), x1: r1(BA.x0 + 3 + (i + 1) * CWD - 1.5) }));
export const CARD = { w: r1((CWD - 1.5 - 6) / 2), h: 11, py: 14 };
const COLKEYS = ['colTodo', 'colAna', 'colBuild', 'colTest', 'colDone'];
const colRects = COLS.map((c, i) => cueG(COLKEYS[i], `<rect class="pm-col" x="${c.x0}" y="${r1(-BA.z1 + 1)}" width="${r1(c.x1 - c.x0)}" height="${r1(BA.z1 - BA.z0 - 2)}" rx="1"/>`)).join('');
export const Q = { x0: 17 };
const queueSpot = cueG('wait', `<rect class="pm-qd" x="${Q.x0 - 2}" y="${r1(-BA.z1 + 14)}" width="${r1(CARD.w + 4)}" height="84" rx="1"/>`);
const boardFace = `<g transform="${BOARD.face}">${queueSpot}${colRects}${g('bLim', '')}${cueG('cards', g('bCards', ''))}</g>`;
// the eight weeks on the side wall
const CAL = w.calendar({ y0: 44, z0: 120, weeks: 8, cw: 16, ch: 40 });
export const CELLS = Array.from({ length: 8 }, (_, i) => CAL.cell(i).map(r1));
const calMarks = `<g transform="${CAL.face}">${g('cMarks', '')}</g>`;
// Toyota's original: a parts bin on a stand, its kanban card upright in front
export const BIN = { x: 14, y: 196, w: 40, d: 30 };
const bin = cueG('bin', w.halo({ x: BIN.x - 2, y: BIN.y - 2, w: BIN.w + 4, d: BIN.d + 4, r: 3 })
  + w.box({ x: BIN.x, y: BIN.y, w: BIN.w, d: BIN.d, r: 1 }, 0, 58, { tone: 'lo' }, { steps: 2 })
  + w.box({ x: BIN.x + 2, y: BIN.y + 2, w: BIN.w - 4, d: BIN.d - 4, r: 2 }, 58, 78, { tone: 'mid' }, { steps: 2 })
  + w.box({ x: BIN.x + 12, y: BIN.y + BIN.d - 3, w: 16, d: 1.4, r: 0.4 }, 64, 92, { tone: 'hi' }, { steps: 1 }));
// the team: pm.agile.scrum's figures; the helper starts at the build column
export const colMid = (i) => (COLS[i].x0 + COLS[i].x1) / 2;
const HELP0 = { x: r1(colMid(2)), y: 204 };
export const HV = (() => { const a = w.at([colMid(3), HELP0.y, 0]); const b = w.at([HELP0.x, HELP0.y, 0]); return [r1(a[0] - b[0]), r1(a[1] - b[1])]; })();
const fig = (x, y, key, look) => scrumPerson(w, k, G, P, { x, y, key, look, along: 'x' });
const world = [
  w.room(ROOM),
  cueG('board', BOARD.svg) + boardFace,
  cueG('clock', w.clock(282, 196, 11)),
  cueG('weeks', CAL.svg + calMarks),
  bin,
  g('helper', fig(HELP0.x, HELP0.y, 'helper', 'dev')),
  fig(96, 214, 'team', 'dev2'),
  fig(244, 210, 'team', 'sm'),
].join('');
for (const r of ['board', 'cards', 'wait', 'clock', 'weeks', 'bin', 'helper', 'team', ...COLKEYS]) assert(world.includes(`data-cue="${r}"`), `${r} is a cue group`);

// ---------------------------------------------------------------- the board's states
// One string per beat (or a list, played over the beat): a column per card
// (0 to 4, . hidden, s scattered, q queue) and its flags (b blocked, a ageing,
// f faint, h tracked). Card identity is kept, so the stage moves each card.
export const N = 40;
class Board {
  constructor(src) { this.c = src ? [...src.c] : Array(N).fill('.'); this.f = src ? [...src.f] : Array(N).fill(' '); }
  put(ids, col) { for (const i of ids) this.c[i] = String(col); return this; }
  flag(ids, ch) { for (const i of ids) this.f[i] = ch; return this; }
  clear() { this.f.fill(' '); return this; }
  hide() { this.c.fill('.'); this.f.fill(' '); return this; }
  count(col) { return this.c.filter((x) => x === String(col)).length; }
  get s() { for (let c = 0; c < 5; c++) assert(this.count(c) <= 12, `column ${c} holds ${this.count(c)} cards, room for 12`); return `${this.c.join('')}|${this.f.join('').trimEnd()}`; }
}
const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const B = new Board();
export const BOARDS = [];
export const LIM = [];
export const WEEKS = [];
export const HELP = [];
// s1: the board still empty (Toyota's bin first)
BOARDS.push([B.s]); LIM.push(['00000']); WEEKS.push([0]); HELP.push([0]);
// s2: a board with work; one card moves; one gets blocked
B.put([0, 1], 0).put([2, 3], 1).put([4, 5], 2).put([6], 3).put([7, 8], 4);
const s2a = B.s;
B.put([4], 3).flag([4], 'h');
const s2b = B.s;
B.flag([4], ' ').flag([2], 'b');
BOARDS.push([s2a, s2b, s2b, s2b, B.s, B.s]); LIM.push(['00000']); WEEKS.push([0]); HELP.push([0]);
// s3: Toyota's difference and the board without limits, then the machine
// builder's 40 loose notes, sorted: 12 design, 9 waiting (6 old), 19 faint, 4 blocked
const s3a = B.s;
B.hide().put(R(0, 39), 's');
const s3b = B.s;
B.put(R(0, 11), 1).put(R(12, 20), 3).put(R(21, 27), 0).put(R(28, 33), 2).put(R(34, 39), 4).flag(R(21, 39), 'f');
const s3c = B.s;
B.flag(R(12, 17), 'a');
const s3d = B.s;
B.flag(R(0, 3), 'b');
assert(B.count(1) === MB.design && B.count(3) === MB.waiting && B.count(0) + B.count(2) + B.count(4) === OTHER, 'the machine builder board holds 12, 9 and 19');
BOARDS.push([s3a, s3a, s3b, s3c, s3d, B.s]); LIM.push(['00000']); WEEKS.push([0]); HELP.push([0]);
// s4: WIP piling up in build; test limited to 2 and full; idle cards age
B.hide().put(R(15, 17), 0).put(R(0, 3), 1).put(R(4, 10), 2).put([11, 12], 3).put([18, 19], 4);
const s4a = B.s;
B.flag(R(4, 10), 'a');
BOARDS.push([s4a, s4a, s4a, B.s]); LIM.push(['00000', '00020']); WEEKS.push([0]); HELP.push([0]);
// s5: the developer swarms on test, one item done; limits per step; the
// pile-up before test; a stretched limit; one limit on the whole system
B.clear().put([11], 4).flag([11], 'h');
const s5a = B.s;
B.flag([11], ' ');
BOARDS.push([s5a, B.s]); LIM.push(['00020', '00020', '04320', '04320', '04820', 's10']); WEEKS.push([0]); HELP.push([1]);
// s6: the dairy plant: 15 in progress; limits build 4 and test 2; week 1 the
// developer helps test and one item is done; after 6 weeks 6 at once
B.hide().put(R(15, 17), 0).put(R(0, 2), 1).put(R(3, 9), 2).put(R(10, 14), 3);
assert(B.count(1) + B.count(2) + B.count(3) === DAIRY.wip, 'the dairy board starts with 15 in progress');
const s6a = B.s;
B.put([7, 8, 9, 12, 13, 14], '.');
const s6b = B.s;
B.put([10], 4).flag([10], 'h');
const s6c = B.s;
B.flag([10], ' ').put([0], 3).put([1, 2], 4);
assert(B.count(1) + B.count(2) + B.count(3) === DAIRY.after, 'after 6 weeks 6 at once');
BOARDS.push([s6a, s6a, [s6b, s6c], B.s]); LIM.push(['00000', '00420']); WEEKS.push([0, 0, 1, [1, 6]]); HELP.push([0, 0, 1, 0]);
// s7: throughput (cards reach done), age, a tracked card's cycle time, the queue
B.hide().put(R(20, 22), 0).put(R(0, 3), 1).put(R(4, 7), 2).put(R(8, 11), 3).put(R(12, 13), 4);
const s7 = [B.s];
for (const i of [8, 9, 10]) s7.push(B.put([i], 4).s);
B.flag([4, 5, 0], 'a');
const s7b = B.s;
B.clear().put([11], 3).flag([11], 'h');
const s7c0 = B.s;
B.put([11], 4);
const s7c = B.s;
B.flag([11], ' ').put(R(30, 34), 'q');
BOARDS.push([s7, s7b, [s7c0, s7c], s7c, B.s]); LIM.push(['00000']); WEEKS.push([0]); HELP.push([0]);
// s8: Little's law: 12 in progress, 3 a week done, 3 started, for 4 weeks;
// then the WIP halved; one long item in the spread
const cols8 = { 0: [], 1: R(0, 3), 2: R(4, 7), 3: R(8, 11), 4: [] };
let next = 12;
const draw8 = () => { B.hide(); for (const c of [0, 1, 2, 3, 4]) B.put(cols8[c], c); return B.s; };
for (let i = 0; i < 3; i++) cols8[0].push(next++);
const s8a = draw8();
const flow = [];
for (let wk = 0; wk < 4; wk++) {
  cols8[4].push(...cols8[3].splice(0, 3));
  cols8[3].push(...cols8[2].splice(0, 3));
  cols8[2].push(...cols8[1].splice(0, 3));
  cols8[1].push(...cols8[0].splice(0, 3));
  while (cols8[0].length < 3) cols8[0].push(next++);
  cols8[4] = cols8[4].slice(-9);
  assert(cols8[1].length + cols8[2].length + cols8[3].length === 12, 'Little: 12 in progress each week');
  flow.push(draw8());
}
assert(next <= N, 'enough cards for four weeks of flow');
for (const c of [1, 2, 3]) cols8[0].push(...cols8[c].splice(0, 2));
cols8[0] = cols8[0].slice(-9);
const s8c = draw8();
assert(B.count(1) + B.count(2) + B.count(3) === 6, 'WIP halved to 6');
B.flag([cols8[2][0]], 'a');
BOARDS.push([s8a, flow, s8c, s8c, s8c, B.s]); LIM.push(['00000', '00000', 's6']); WEEKS.push([0, [0, 4], 4]); HELP.push([0]);
// s9: the office-furniture team: 12 in progress, stable; then limit 6; then
// arrivals above 3 a week and the queue before the board grows
B.hide().put(R(20, 22), 0).put(R(0, 3), 1).put(R(4, 7), 2).put(R(8, 11), 3).put(R(12, 14), 4);
const s9a = B.s;
B.put([0, 1, 4, 5, 8, 9], 0).put(R(20, 22), '.');
const s9b = B.s;
const qs = [];
for (const i of R(30, 34)) qs.push(B.put([i], 'q').s);
BOARDS.push([s9a, s9a, s9b, s9b, qs]); LIM.push(['00000', '00000', 's6']); WEEKS.push([[0, 8], 8]); HELP.push([0]);
// scattered places for the 40 loose notes (a fixed seed)
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const SC = Array.from({ length: N }, () => [r1(BA.x0 + 2 + rnd() * (BA.x1 - BA.x0 - CARD.w - 4)), r1(-BA.z1 + 4 + rnd() * (BA.z1 - BA.z0 - CARD.h - 6))]);

// ---------------------------------------------------------------- the panel (stage space)

// the board's state before a lesson's own scenes, for an opening: work piling up in the columns, and work in every column
export const OPENING = { wip: s4a, metrics: s7[0] };

// ---------------------------------------------------------------- the panel (stage space)
export const PX = 322;
export const PW = 308;
// The drawing of a film: the room and a panel with one cue group per block of its cards (`cues`).
export function svgOf({ cues }) {
  const hud = g('panel', `<rect class="pm-panel" x="${PX}" y="12" width="${PW}" height="376" rx="10"/>`
    + g('pHead', '') + cues.map((c) => cueG(c, g(`p_${c}`, ''))).join(''));
  return compact(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">${g('world', world)}${g('hud', hud)}</svg>`);
}

// ---------------------------------------------------------------- cameras
// [cx, cy, s]: the stage point (cx, cy) stays put while the room scales by s
export const BOARD_AT = w.at([(BA.x0 + BA.x1) / 2, 0, (BA.z0 + BA.z1) / 2]).map(r1);
export const BIN_AT = w.at([BIN.x + BIN.w / 2, BIN.y, 80]).map(r1);
export const CLOCK_AT = w.at([282, 0, 196]).map(r1);
export const CAL_AT = w.at([0, 110, 140]).map(r1);
export const HELP_AT = w.at([colMid(3), 0, 150]).map(r1);
export const BV = (s) => [BOARD_AT[0], BOARD_AT[1], s];
export const WIDE = [160, 205, 1];

// the data of the stage: the columns, the cards, the queue, the loose notes, the week cells, the helper's walk
export const BASE_C = { N, COLS, CARD, Q, SC, CELLS, HV, BA: { x0: BA.x0, x1: BA.x1, z0: BA.z0, z1: BA.z1 } };

// ---------------------------------------------------------------- styles
const PEOPLE = ':is([data-cue="team"],[data-cue="helper"])';
export const css = PM_CSS + `
.pm-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.pm-card{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:1.4;stroke-linejoin:round}
.pm-hot{fill:color-mix(in srgb,var(--fp-accent) 22%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:2}
.pm-dash{fill:none;stroke:var(--anatomy-mid);stroke-width:1.6;stroke-dasharray:5 4}
.pm-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.pm-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.pm-big{fill:var(--anatomy-strong);font-family:var(--fp-sans);font-weight:700}
.pm-on{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
.pm-line{fill:none;stroke:var(--anatomy-hi);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.pm-ring{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:1.8}
.pm-blk{fill:var(--anatomy-hi);stroke:none}
.pm-note{fill:var(--anatomy-face);stroke:var(--anatomy-hi);stroke-width:.5}
.pm-note2{fill:var(--fp-accent);stroke:none;opacity:.9}
.pm-old{fill:var(--anatomy-mid);stroke:var(--anatomy-hi);stroke-width:.5}
.pm-red{fill:#D64545;stroke:none}
.pm-col{fill:var(--anatomy-shade-0);stroke:var(--anatomy-lo);stroke-width:.5}
.pm-qd{fill:none;stroke:var(--anatomy-mid);stroke-width:.6;stroke-dasharray:2 1.6}
.pm-slot{fill:none;stroke:var(--anatomy-hi);stroke-width:.6}
.pm-slotbar{fill:var(--anatomy-shade-1);stroke:none}
.pm-full{fill:color-mix(in srgb,var(--fp-accent) 45%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:.6}
.pm-strike{fill:none;stroke:var(--anatomy-strong);stroke-width:2.4;stroke-linecap:round}
[data-cue][data-on] .pm-card,[data-cue][data-on] .pm-dash{stroke:var(--fp-accent);stroke-width:2}
[data-cue][data-on] .pm-line,[data-cue][data-on] .pm-ring,[data-cue][data-on] .pm-note,[data-cue][data-on] .pm-old{stroke:var(--fp-accent)}
[data-cue][data-on] .pm-col{fill:color-mix(in srgb,var(--fp-focus) 30%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:1}
[data-cue][data-on] .pm-qd{stroke:var(--fp-accent);stroke-width:1}
[data-cue][data-on] .pm-blk{fill:var(--fp-accent)}
[data-cue][data-on] .pm-txt,[data-cue][data-on] .pm-mute,[data-cue][data-on] .pm-big{fill:var(--fp-focus-text)}
/* dark theme: faces and hands in a light skin tone, not dark silhouettes (as pm.run.conflict) */
.iso:not([data-theme="light"]) ${PEOPLE}:not([data-on])>:is(.iso-solid:last-child,.iso-solid:nth-last-child(3))>:is(.iso-fill,.iso-top,.iso-shade){fill:#C9B8A3}
.iso:not([data-theme="light"]) ${PEOPLE}:not([data-on])>:is(.iso-solid:last-child,.iso-solid:nth-last-child(3))>.iso-shade{fill:#A8957F}
`;
