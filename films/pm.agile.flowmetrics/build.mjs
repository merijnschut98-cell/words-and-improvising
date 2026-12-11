// Dev tool, not shipped. Builds the lesson film "Cycle time, throughput en de wet van Little / Cycle time, throughput and
// Little's law" for the lesson pm.agile.flowmetrics (level 3 of the topic Kanban en flow, in Agile werken). Film split,
// step 1 (11 Dec 2026): a short opening plus the three scenes of the lesson (s7 to s9 of the old film
// pm.agile.kanban). Room, stage library and board states are in films/pm.agile.board.
//
//   node films/pm.agile.flowmetrics/build.mjs            build the page
//   node films/pm.agile.flowmetrics/build.mjs --audit    build, then report pace, terms and word counts
//
// Checklist (lesson point: scene and beat):
//   t1 four flow measures, WIP, throughput (s2 b1); work item age (s2 b2); cycle time, begin and done agreed in the
//     Definition of Workflow (s2 b3)
//   t2 the trap: Lean cycle time per unit at a station, 45 seconds (s2 b4); Kanban cycle time, lead time, agree (s2 b5)
//   t3 Little's law, John Little 1961 (s3 b1); 12 items, 3 a week, 4 weeks, averages only (s3 b2)
//   t4 halve the WIP (s3 b3); the system must be stable, Vacanti (s3 b4, b5)
//   t5 where Lean and Kanban are most alike (s3 b6); mistake: only the average, the clock question (s3 b7)
//   example: furniture maker, 8 weeks, 12, 3 and 3 (s4 b1); 4 weeks, measured 4.2 (s4 b2); limit 6, 2 weeks (s4 b3);
//     keep throughput, nothing past the board (s4 b4); the queue before the board, lead time (s4 b5)
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { k, kitScript, HERE as FAM, W, H, lessons, assert, says, svgOf, css, BASE_C, BOARDS, LIM, WEEKS, HELP, BOARD_AT, CAL_AT, CLOCK_AT, WIDE, BV, OPENING } from '../pm.agile.board/room.mjs';
import { sizeScenes, setStills, checkSay, pageScript } from '../pm.agile.forecast/shared.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'pm.agile.flowmetrics';
const FM = ID;


assert(lessons.nl.get(FM).terms.map((t) => t.term).join() === 'Throughput,Cycle time,Lead time,Work item age,Wet van Little', 'the five terms of flowmetrics');
for (const lang of ['nl', 'en']) assert(!lessons[lang].get(FM).film || lessons[lang].get(FM).film === ID, `no other film is wired to ${FM}`);
assert(12 / 3 === 4 && 6 / 3 === 2, 'little: 12 / 3 = 4 weeks, 6 / 3 = 2 weeks');

const CUES = ['open', 'tp', 'age', 'ct', 'trap', 'lt', 'little', 'ex12', 'half', 'stable', 'vacanti', 'alike', 'spread', 'furn', 'calc4', 'calc2', 'watch', 'queue'];
const svg = svgOf({ cues: CUES });
const CAM = [
  { from: WIDE, to: BV(1.4) },
  { from: BV(1.45), to: [(BOARD_AT[0] + CLOCK_AT[0]) / 2, BOARD_AT[1], 1.45] },
  { from: [(BOARD_AT[0] + CAL_AT[0]) / 2, BOARD_AT[1] + 20, 1.1], to: BV(1.45) },
  { from: [CAL_AT[0] + 40, CAL_AT[1], 1.1], to: BV(1.45) },
];
const OLD = [6, 7, 8];
const C = {
  ...BASE_C, CUES,
  BOARD: [[OPENING.metrics], ...OLD.map((i) => BOARDS[i])], LIM: [['00000'], ...OLD.map((i) => LIM[i])],
  WEEKS: [[0], ...OLD.map((i) => WEEKS[i])], HELP: [[0], ...OLD.map((i) => HELP[i])],
};

const sc = (id, title, beats) => ({ id, lesson: FM, level: 3, still: 0.9, title, beats });
const spec = {
  id: ID,
  title: { nl: 'Cycle time, throughput en de wet van Little', en: 'Cycle time, throughput and Little’s law' },
  lessons: [FM],
  strictFocus: true,
  checkScope: {
    scenes: ['s1', 's2', 's3', 's4'],
    stageFns: ['s1', 's2', 's3', 's4', 'board', 'limits', 'weeks', 'helper', 'render'],
  },
  scenes: [
    sc('s1', { nl: 'Hoe snel loopt het?', en: 'How fast does it run?' }, [
      { nl: 'Een bord toont wat er loopt. Maar hoe snel, en wat hangt waarmee samen?', en: 'A board shows what is running. But how fast, and what goes with what?', focus: ['open', 'board', 'cards'] },
    ]),
    sc('s2', { nl: 'Vier flowmaten', en: 'Four flow measures' }, [
      { nl: 'Kanban Guide: vier flowmaten. WIP, en {t:Throughput|throughput}: items af per week.', en: 'Kanban Guide: four flow measures. WIP, and {t:Throughput|throughput}: items done per week.', cue: { Throughput: 'tp' }, focus: ['tp', 'colDone'], points: ['t1.1'] },
      { nl: '{t:Work item age|Work item age}: hoe lang een onaf item al onderweg is.', en: '{t:Work item age|Work item age}: how long an unfinished item has been under way.', cue: { 'Work item age': 'age' }, focus: ['age', 'cards'], points: ['t1.1'] },
      { nl: '{t:Cycle time|Cycle time}: begin tot klaar van een afgerond item, zoals je dat afsprak.', en: '{t:Cycle time|Cycle time}: start to finish of a completed item, as you agreed them.', cue: { 'Cycle time': 'ct' }, focus: ['ct', 'clock', 'cards'], points: ['t1.1', 't1.2'] },
      { nl: 'Valkuil: in Lean is cyclustijd de tijd per stuk op een station, zoals {n:45} seconden.', en: 'Trap: in Lean, cycle time is the time per unit at one station, such as {n:45} seconds.', focus: 'trap', points: ['t2.1'] },
      { nl: '{t:Lead time|Lead time}: vanaf de aanvraag van de klant, met wachten vooraf. Spreek af wat je bedoelt.', en: '{t:Lead time|Lead time}: from the customer’s request, waiting included. Agree what you mean.', cue: { 'Lead time': 'lt' }, focus: ['lt', 'wait'], points: ['t2.2'] },
    ]),
    sc('s3', { nl: 'De wet van Little', en: 'Little’s law' }, [
      { nl: '{t:Wet van Little|Wet van Little}, John Little, 1961: gemiddelde cycle time = WIP ÷ throughput.', en: '{t:Little’s law|Little’s law}, John Little, 1961: average cycle time = WIP ÷ throughput.', cue: { 'Wet van Little': 'little' }, focus: 'little', points: ['t3.1'] },
      { nl: '{n:12} onderhanden, {n:3} per week af: gemiddeld {n:4} weken. Alleen voor gemiddelden.', en: '{n:12} in progress, {n:3} a week done: on average {n:4} weeks. Averages only.', focus: ['ex12', 'cards', 'weeks'], points: ['t3.2'] },
      { nl: 'Halveer de WIP bij gelijke throughput: de gemiddelde cycle time halveert.', en: 'Halve the WIP at equal throughput: the average cycle time halves.', focus: ['half', 'cards'], points: ['t4.1'] },
      { nl: 'Voorwaarde: stabiel. Wat binnenkomt gaat eruit; de WIP aan begin en eind ongeveer gelijk.', en: 'Condition: stable. What comes in goes out; WIP about equal at start and end.', focus: ['stable', 'colTodo', 'colDone'], points: ['t4.2'] },
      { nl: 'Vacanti: een verband tussen gemiddelden achteraf, geen voorspelmachine.', en: 'Vacanti: a relation between averages after the fact, not a forecasting machine.', focus: 'vacanti', points: ['t4.2'] },
      { nl: 'Lean en Kanban lijken hier het meest op elkaar: minder onderhanden werk, kortere doorlooptijd.', en: 'Lean and Kanban are most alike here: less work in progress, shorter lead times.', focus: ['alike', 'cards'], points: ['t5.1'] },
      { nl: 'Fout: alleen het gemiddelde. Kijk naar de spreiding. Waar begint en eindigt de klok?', en: 'Mistake: only the average. Look at the spread. Where does the clock start and stop?', focus: ['spread', 'clock'], points: ['t5.2'] },
    ]),
    sc('s4', { nl: 'Voorbeeld: de meubelfabriek', en: 'Example: the furniture maker' }, [
      { nl: 'Kantoormeubelen, {n:8} weken gemeten: {n:12} onderhanden, {n:3} per week uit en {n:3} binnen.', en: 'Office furniture, {n:8} weeks measured: {n:12} in progress, {n:3} a week out and {n:3} in.', focus: ['furn', 'weeks', 'cards'], points: ['ex.text.1'] },
      { nl: '{n:12} ÷ {n:3} = {n:4} weken; gemeten {n:4.2}. De plantmanager: te lang voor kleine wensen.', en: '{n:12} ÷ {n:3} = {n:4} weeks; measured {n:4.2}. The plant manager: too long for small requests.', focus: ['calc4', 'clock'], points: ['ex.text.2', 'ex.text.3'] },
      { nl: 'WIP-limiet {n:6}, nog steeds {n:3} per week af: {n:6} ÷ {n:3} = {n:2} weken, de helft.', en: 'WIP limit {n:6}, still {n:3} a week done: {n:6} ÷ {n:3} = {n:2} weeks, half.', focus: ['calc2', 'cards'], points: ['ex.ask', 'ex.reveal.1'] },
      { nl: 'Bewaak: de throughput blijft {n:3} per week; geen werk stiekem buiten het bord om.', en: 'Watch: throughput stays at {n:3} a week; no work slipping past the board.', focus: ['watch', 'board'], points: ['ex.reveal.1'] },
      { nl: 'Meer dan {n:3} per week binnen? De rij groeit: zie lead time. Meet na {n:4} weken opnieuw.', en: 'More than {n:3} a week in? The queue grows: see lead time. Measure again after {n:4} weeks.', focus: ['queue', 'wait'], points: ['ex.reveal.1'] },
    ]),
  ],
  skip: [],
};

// What the voice says: no digits, no colon, semicolon, parenthesis or quote, no spoken arithmetic.
const SAY = [
  [
    { nl: 'Een bord toont wat er loopt. Maar hoe snel loopt het, en wat hangt waarmee samen? Dat meet je met een paar kengetallen.',
      en: 'A board shows what is running. But how fast does it run, and what goes with what? You measure that with a few numbers.' },
  ],
  [
    { nl: 'De Kanban Guide noemt vier flowmaten. Eerst de WIP en de {t:Throughput|throughput}, hoeveel items er per week afkomen.',
      en: 'The Kanban Guide names four flow measures. First WIP and {t:Throughput|throughput}, how many items finish per week.' },
    { nl: 'De {t:Work item age|work item age} is hoe lang een onaf item al onderweg is.',
      en: '{t:Work item age|Work item age} is how long an unfinished item has been under way.' },
    { nl: 'En de {t:Cycle time|cycle time} is begin tot klaar van een afgerond item, volgens je afspraken in de Definition of Workflow.',
      en: 'And {t:Cycle time|cycle time} is start to finish of a completed item, as your Definition of Workflow sets them.' },
    { nl: 'Een valkuil in woorden. In Lean is cyclustijd de tijd per stuk op een station, zoals vijfenveertig seconden. Kanban bedoelt wat de fabriek doorlooptijd noemt.',
      en: 'A trap in words. In Lean, cycle time is the time per unit at a station, say forty-five seconds. Kanban means what a factory calls throughput time.' },
    { nl: 'Met {t:Lead time|lead time} bedoelen veel teams de tijd vanaf de aanvraag, wachten inbegrepen. Spreek af welke je bedoelt.',
      en: 'Many teams mean by {t:Lead time|lead time} the time from the request, waiting included. Agree which you mean.' },
  ],
  [
    { nl: 'De {t:Wet van Little|wet van Little}, bewezen door John Little in negentienhonderdeenenzestig, zegt dat de gemiddelde cycle time de gemiddelde WIP is gedeeld door de gemiddelde throughput.',
      en: '{t:Little’s law|Little\'s law}, proved by John Little in 1961, says average cycle time is average WIP divided by average throughput.' },
    { nl: 'Twaalf items onderweg en drie per week af geven gemiddeld vier weken. Het geldt voor gemiddelden, niet voor één item.',
      en: 'Twelve items in progress and three a week done give four weeks on average. It holds for averages, not for one item.' },
    { nl: 'Halveer de WIP bij gelijke throughput, en de gemiddelde cycle time halveert. Daarom werken WIP-limieten.',
      en: 'Halve the WIP at equal throughput, and the average cycle time halves. That is why WIP limits work.' },
    { nl: 'Voorwaarde is dat het systeem stabiel is. Wat binnenkomt gaat er gemiddeld uit, en de WIP blijft ongeveer gelijk. Een groeiende stapel breekt het.',
      en: 'The condition is a stable system. What comes in goes out on average, and WIP stays about level. A growing pile breaks it.' },
    { nl: 'Vacanti benadrukt dat het een verband tussen gemiddelden achteraf is, en geen voorspelmachine.',
      en: 'Vacanti stresses that it is a relation between averages after the fact, not a forecasting machine.' },
    { nl: 'Hier lijken Lean en Kanban het meest op elkaar. Minder werk tegelijk geeft kortere doorlooptijden.',
      en: 'Here Lean and Kanban are most alike. Less work in progress gives shorter lead times.' },
    { nl: 'Een typische fout is alleen het gemiddelde melden. Kijk naar de spreiding, en vraag waar de klok begint en eindigt.',
      en: 'A typical mistake is reporting only the average. Look at the spread, and ask where the clock starts and stops.' },
  ],
  [
    { nl: 'Een meubelfabrikant meet acht weken. Gemiddeld twaalf items onderweg, drie per week af en drie per week binnen. Dat is stabiel.',
      en: 'A furniture maker measures eight weeks. On average twelve items in progress, three a week out and three a week in. That is stable.' },
    { nl: 'Dat geeft vier weken, en gemeten is het vier komma twee. Dat klopt. Maar voor kleine wensen is het te lang.',
      en: 'That gives four weeks, and measured it is four point two. A match. But the plant manager finds it too long for small requests.' },
    { nl: 'De WIP-limiet gaat naar zes, met nog steeds drie per week af. Dan wordt het twee weken, de helft.',
      en: 'The WIP limit goes to six, still three a week done. That makes two weeks, half.' },
    { nl: 'Bewaak wel dat de throughput drie per week blijft, en dat geen werk buiten het bord om loopt.',
      en: 'But make sure throughput stays at three a week, and no work runs past the board.' },
    { nl: 'Komen er meer dan drie per week binnen, dan groeit de rij vóór het bord. Dat zie je in de lead time, niet in de cycle time. Meet na vier weken opnieuw.',
      en: 'If more than three a week come in, the queue before the board grows. You see that in lead time, not cycle time. Measure again after four weeks.' },
  ],
];
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
});
checkSay(SAY, {
  nl: /\b(\w*manager\w*|whiteboard|work in progress|vuistregel|Guide|Ohno|Anderson|Vacanti|Workflow|[Tt]hroughput|[Cc]ycle time|[Ll]ead time|[Ww]ork item age|pull\w*|flowmaten|engineer\w*|onderhanden|John|Lean-team|e-?mail|WIP(?=,))\b|(^|[.?!;]\s)Eén\b/,
  en: /\b(Ury|WIP(?=,))\b/,
});
sizeScenes(spec, SAY, 300);
setStills(spec, lessons);

// ---------------------------------------------------------------- page
const script = pageScript({
  here: FAM, kitScript, ownStage: join(HERE, 'stage.js'),
  preamble: `const C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`,
});
const label = {
  nl: 'Een teamruimte. Aan de achterwand een kanbanbord met vijf kolommen, waarop kaartjes van links naar rechts schuiven; rechts een klok, aan de zijwand een strook van acht weken. Rechts een paneel met per scène een kaart, gemarkeerd als voorbeeld of schema: hoe snel loopt het; vier flowmaten; de wet van Little; de meubelfabriek.',
  en: 'A team room. On the back wall a kanban board with five columns, where cards move from left to right; at the right a clock, on the side wall a strip of eight weeks. At the right a panel with one card per scene, marked as example or diagram: how fast does it run; four flow measures; Little’s law; the furniture maker.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  const words = (lang) => data.scenes.reduce((a, s) => a + s.beats.reduce((n, b) => n + b.voice[lang].split(/\s+/).filter(Boolean).length, 0), 0);
  console.log(`narration words: nl ${words('nl')}, en ${words('en')}`);
}
void says;
