// Dev tool, not shipped. The room of the forecasting films (film split, step 1, 11 Dec 2026: the old film "Voorspellen
// en sturen op flow" served pm.agile.forecast and pm.agile.flowsteer and is split in two). The shared pm team room: on
// the back wall a whiteboard with four columns of notes, a clock, on the side wall a strip of twelve weeks, a table with
// a laptop, you at the board, two team members and the sponsor; at the top right a panel with one card per scene and
// along the bottom a strip with the chart of the scene (the stage draws both, stage.js of each film). The films
// pm.agile.forecast and pm.agile.flowsteer import it; each composes its own panel blocks and strip parts, its stage
// and its scenes. The stage library is stage-lib.js in this folder; the helpers both agile families share are
// shared.mjs.
//
// The drawing is the shared pm world (films/_pm/world.mjs, read-only here) and pm.agile.scrum's figures (its cast.mjs,
// imported, not edited). The kit comes from the anatomy skill; point ANATOMY_SKILL at its folder if it lives
// somewhere else on your machine.
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { allLessons } from '../_kit/build-film.mjs';
import { pmWorld, PM_CSS } from '../_pm/world.mjs';
import { scrumPerson } from '../pm.agile.scrum/cast.mjs';
import { compact } from './shared.mjs';

export const SKILL = process.env.ANATOMY_SKILL
  ?? '/root/.claude/skills/synced/59baa0b0-2d6e-4f06-b18f-f0d55a7a3cd1_1e0d6f08-7fe3-4a9a-a188-69ec2a55ed01/anatomy';
export const k = await import(pathToFileURL(join(SKILL, 'kit/iso-kit.mjs')).href);
export const G = await import(pathToFileURL(join(SKILL, 'kit/lathe.mjs')).href);
export const { kitScript } = await import(pathToFileURL(join(SKILL, 'scripts/inline-kit.mjs')).href);
export const HERE = dirname(fileURLToPath(import.meta.url));

// ---------------------------------------------------------------- the model checks every film uses
export const lessons = await allLessons();
export const FAILS = [];
export const assert = (ok, what) => { if (!ok) FAILS.push(what); };
const textOf = (id, lang) => { const l = lessons[lang].get(id); return `${l.teach.join('\n')}\n${l.example.text}\n${l.example.ask || ''}\n${l.example.reveal || ''}`; };
// the film states only what its lesson still says (the build fails if one drifts)
export const says = (id, list, lang = 'nl') => { const t = textOf(id, lang); for (const s of list) assert(t.includes(s), `${id} (${lang}) no longer says "${s}"`); };
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const throwFails = (where = 'model') => { if (FAILS.length) throw new Error(`${where}:\n  ${FAILS.join('\n  ')}`); };

// ---------------------------------------------------------------- the world
export const W = 640;
export const H = 400;
const AZ = 58;
const ROOM = { w: 280, d: 220, h: 220 };
export const RW = 326; // the room's window on the stage: x 0..326, y 0..290
export const RH = 290;
const FIT = k.boxCorners({ x: -10, y: -10, w: ROOM.w + 10, d: ROOM.d + 10 }, 0, ROOM.h);
export const P = k.fitProjection(FIT, RW, RH, { pad: 6, azimuth: AZ, elevation: 24 });
export const w = pmWorld(k, G, P);
export const g = (key, body, extra = '') => `<g data-k="${key}"${extra}>${body}</g>`;
export const cueG = (name, body) => `<g data-cue="${name}">${body}</g>`;
export const r1 = (v) => Math.round(v * 10) / 10;

// the kanban board: four columns (a header bar each and a divider), the notes
// drawn by stage.js into "notesIn" in the board's face plane (u = x, v = -z)
const BX0 = 40;
const BX1 = 196;
const BOARD = w.board({ x0: BX0, x1: BX1, z0: 100, z1: 196 });
const NOTES = { u0: BX0 + 9, du: 37, v0: -184, dv: 10.4, w: 20, h: 7.4 };
const heads = [0, 1, 2, 3].map((c) => `<path class="pm-rule" style="stroke-width:1.6" d="M${NOTES.u0 + c * NOTES.du} -189H${NOTES.u0 + c * NOTES.du + NOTES.w}"/>`).join('')
  + [1, 2, 3].map((c) => `<path class="pm-rule" d="M${NOTES.u0 + c * NOTES.du - 8.5} -191V-104"/>`).join('');
const boardSvg = cueG('board', BOARD.svg + `<g transform="${BOARD.face}">${heads}</g>`);
const notesSvg = cueG('notes', `<g transform="${BOARD.face}">${g('notesIn', '')}</g>`);
// twelve weeks on the side wall, marked per scene by stage.js
const CAL = w.calendar({ y0: 40, z0: 132, weeks: 12, cw: 11, ch: 22 });
const CELLS = Array.from({ length: 12 }, (_, i) => CAL.cell(i).map(r1));
const weeksSvg = cueG('weeks', CAL.svg + `<g transform="${CAL.face}">${g('cMarks', '')}</g>`);
const TABLE = { x: 120, y: 120, w: 112, d: 60, h: 74 };
export const TZ = TABLE.h;
const world = [
  w.room(ROOM),
  boardSvg,
  notesSvg,
  weeksSvg,
  cueG('clock', w.clock(236, 176, 12)),
  w.person({ x: 20, y: 54, role: 'jij', along: 'x', reach: [44, 6, 150] }),
  g('team', scrumPerson(w, k, G, P, { x: 140, y: 88, key: 'team', look: 'dev2', along: 'x' })
    + scrumPerson(w, k, G, P, { x: 196, y: 92, key: 'team', look: 'sm', along: 'x' })),
  w.table(TABLE),
  cueG('laptop', w.laptop({ x: 160, y: 150, z: TZ, toward: 1 })),
  w.stack({ x: 196, y: 152, z: TZ, n: 3 }),
  w.cup(136, 164, TZ),
  w.person({ x: 262, y: 156, role: 'sponsor', along: 'y' }),
].join('');
for (const r of ['jij', 'sponsor', 'team', 'board', 'notes', 'weeks', 'clock', 'laptop']) assert(world.includes(`data-cue="${r}"`), `${r} is a cue group`);
throwFails();

// ---------------------------------------------------------------- the panel and the strip (stage space)
export const PX = 328;
export const PW = 304;
export const STRIP = { y0: 294, y1: 396 };
// The drawing of a film: the room, a panel with one cue group per block of its cards (`cues`) and a strip with one
// cue group per chart part (`sparts`).
export function svgOf({ cues, sparts, id }) {
  const hud = g('panel', `<rect class="pm-panel" x="${PX}" y="10" width="${PW}" height="278" rx="10"/>`
    + g('pHead', '') + cues.map((c) => cueG(c, g(`p_${c}`, ''))).join(''))
    + g('strip', `<rect class="pm-panel" x="8" y="${STRIP.y0}" width="624" height="${STRIP.y1 - STRIP.y0}" rx="10"/>`
    + sparts.map((c) => cueG(c, g(c, ''))).join(''));
  return compact(`<svg class="iso-svg fp-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="">`
    + `<clipPath id="${id}-room"><rect x="0" y="0" width="${RW}" height="${RH}"/></clipPath>`
    + `<g clip-path="url(#${id}-room)">${g('world', world)}</g>${g('hud', hud)}</svg>`);
}

// ---------------------------------------------------------------- cameras
// [cx, cy, s]: the stage point (cx, cy) stays put while the room scales by s
const AT = (p) => w.at(p).map(r1);
export const BOARD_AT = AT([118, 0, 150]);
export const TABLE_AT = AT([170, 150, TZ]);
export const CAL_AT = AT([0, 100, 150]);
export const SPONSOR_AT = AT([250, 156, 120]);
export const MID = [RW / 2, RH / 2, 1];

// ---------------------------------------------------------------- the data of the stage
export const TP = [3, 6, 5, 4, 7, 5, 6, 4, 5, 5];
export const CT = [2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 14, 18, 25];
export const BASE_C = { NOTES, CELLS, TP, CT };

// ---------------------------------------------------------------- styles
const PEOPLE = ':is([data-cue="jij"],[data-cue="sponsor"],[data-cue="team"])';
export const css = PM_CSS + `
.pm-panel{fill:var(--anatomy-shade-0);stroke:var(--fp-hair);stroke-width:1;opacity:.97}
.pm-card{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:1.4;stroke-linejoin:round}
.pm-hot{fill:color-mix(in srgb,var(--fp-accent) 22%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:2}
.pm-txt{fill:var(--anatomy-text);font-family:var(--fp-sans);font-weight:600}
.pm-mute{fill:var(--anatomy-muted);font-family:var(--fp-sans);font-weight:500}
.pm-big{fill:var(--anatomy-strong);font-family:var(--fp-sans);font-weight:700}
.pm-on{fill:var(--fp-accent-text);font-family:var(--fp-sans);font-weight:700}
.pm-blk{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1.2}
.pm-bar{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1}
.pm-barhot{fill:color-mix(in srgb,var(--fp-accent) 45%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:1.2}
.pm-over{fill:color-mix(in srgb,var(--fp-accent) 30%,transparent);stroke:var(--fp-accent);stroke-width:1.4;stroke-dasharray:4 3}
.pm-band{fill:color-mix(in srgb,var(--fp-accent) 18%,var(--anatomy-face));stroke:var(--fp-accent);stroke-width:1.2;stroke-linejoin:round}
.pm-band2{fill:var(--anatomy-shade-2);stroke:var(--anatomy-mid);stroke-width:1;stroke-linejoin:round}
.pm-band3{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:1;stroke-linejoin:round}
.pm-line{fill:none;stroke:var(--anatomy-hi);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pm-curve{fill:none;stroke:var(--fp-accent);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.pm-mark{fill:none;stroke:var(--fp-accent);stroke-width:3;stroke-linecap:round}
.pm-dot{fill:var(--fp-accent);stroke:var(--anatomy-face);stroke-width:1.2}
.pm-note{fill:var(--anatomy-face);stroke:var(--anatomy-mid);stroke-width:.5}
.pm-old{fill:var(--anatomy-strong);stroke:var(--anatomy-strong);stroke-width:.5}
.pm-hotnote{fill:var(--fp-accent);stroke:var(--fp-accent);stroke-width:.5}
.pm-wk{fill:color-mix(in srgb,var(--fp-accent) 40%,transparent);stroke:var(--fp-accent);stroke-width:.4}
.pm-wkhot{fill:var(--fp-accent);stroke:var(--fp-accent);stroke-width:.4}
[data-cue][data-on] .pm-card{stroke:var(--fp-accent);stroke-width:2}
[data-cue][data-on] .pm-blk,[data-cue][data-on] .pm-bar{fill:var(--anatomy-face);stroke:var(--fp-focus);stroke-width:2}
[data-cue][data-on] .pm-barhot,[data-cue][data-on] .pm-over,[data-cue][data-on] .pm-band,[data-cue][data-on] .pm-band2,[data-cue][data-on] .pm-band3{stroke:var(--fp-focus);stroke-width:2.2}
[data-cue][data-on] .pm-line,[data-cue][data-on] .pm-curve,[data-cue][data-on] .pm-mark{stroke:var(--fp-focus)}
[data-cue][data-on] .pm-note,[data-cue][data-on] .pm-hotnote,[data-cue][data-on] .pm-old{stroke:var(--fp-focus-text);stroke-width:.8}
[data-cue][data-on] .pm-on{fill:var(--fp-focus-text)}
[data-cue][data-on] .pm-txt,[data-cue][data-on] .pm-mute,[data-cue][data-on] .pm-big{fill:var(--fp-focus-text)}
/* dark theme: faces and hands in a light skin tone, not dark silhouettes (as pm.run.conflict) */
.iso:not([data-theme="light"]) ${PEOPLE}:not([data-on])>:is(.iso-solid:last-child,.iso-solid:nth-last-child(3))>:is(.iso-fill,.iso-top,.iso-shade){fill:#C9B8A3}
.iso:not([data-theme="light"]) ${PEOPLE}:not([data-on])>:is(.iso-solid:last-child,.iso-solid:nth-last-child(3))>.iso-shade{fill:#A8957F}
`;
