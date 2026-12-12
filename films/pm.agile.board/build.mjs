// Dev tool, not shipped. Builds the lesson film "Kanban: het werk zichtbaar maken / Kanban: making the work visible"
// for the lesson pm.agile.board (level 1 of the topic Kanban en flow, in Agile werken). Film split, step 1 (11 Dec
// 2026): the old film "Flow op een kanbanbord" (pm.agile.kanban) served three lessons and ran 339 s; it is split into
// pm.agile.board, pm.agile.wip and pm.agile.flowmetrics and its id retires. This film carries every point of its own
// lesson (scenes s1 to s3 of the old film, whose scenes start the family film, so it needs no opening). The room, the
// stage library and the board states are in this folder (room.mjs, stage-lib.js); the helpers both agile families
// share are in ../pm.agile.forecast/shared.mjs.
//
//   node films/pm.agile.board/build.mjs            build the page
//   node films/pm.agile.board/build.mjs --audit    build, then report pace, terms and word counts
//
// Writes src/content/courses/films/pm.agile.board.html: one offline page. A film that will be rendered to video, so
// all stage and card text is 22 units.
//
// Checklist (lesson point: scene and beat; "card" = on the card only, not spoken):
//   t1 Toyota, Taiichi Ohno, a card with a bin of parts; empty bin, the card goes back, pull (s1 b1, b2); in knowledge
//     work the flow of work made visible and steered, David Anderson from 2004, his book in 2010 (s1 b3)
//   t2 the 2020 Kanban Guide's definition (s1 b4); the board with a column per step and cards moving right (s2 b1, b2)
//   t3 start where you are, no fixed roles or sprints, alongside Scrum (s2 b3); the Definition of Workflow (s2 b4)
//   t4 blocked cards with a red sticker, the gold mine (s2 b5); the Lean view, an andon (s2 b6)
//   t5 an honest difference with Toyota, the card describes work (s3 b1); the mistake of cards without a limit (s3 b2)
//   example: the machine builder's 40 loose notes (s3 b3); the columns as the work really flows (s3 b4); after an hour 12
//     in design, 9 waiting, 6 over 3 weeks, 4 blocked, started and done (s3 b5, b6). The lesson gives no split of
//     the other 19 cards, so they are drawn faint and the card says the split is illustrative.
//
// Facts checked (2026-11-13): kanban as the card of Taiichi Ohno's Toyota Production System (Ohno, 1978, English 1988);
// David J. Anderson's Kanban (Blue Hole Press, 2010), his first kanban system at Microsoft from 2004; The Kanban Guide
// (Daniel Vacanti and John Coleman, ProKanban.org, December 2020): "a strategy for optimizing the flow of value through
// a process that uses a visual, pull-based system" and a Definition of Workflow.
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { k, kitScript, HERE, W, H, lessons, assert, says, MB, svgOf, css, BASE_C, BOARDS, LIM, WEEKS, HELP, BOARD_AT, BIN_AT, WIDE, BV } from './room.mjs';
import { sizeScenes, setStills, checkSay, pageScript } from '../pm.agile.forecast/shared.mjs';
import { join } from 'node:path';

const ID = 'pm.agile.board';
const BO = 'pm.agile.board';

// ---------------------------------------------------------------- the model
says(BO, ['Toyota-productiesysteem van Taiichi Ohno: een kaart bij een bak onderdelen', 'Is de bak leeg, dan gaat de kaart terug en is dat het signaal om bij te maken',
  'trekt verbruik de productie aan, pull, en ontstaat er geen overproductie', 'In kenniswerk, zoals IT en engineering', 'de stroom van werk zichtbaar te maken en te sturen',
  'David Anderson maakte die vanaf 2004 bekend; zijn boek verscheen in 2010', 'De Kanban Guide van 2020 definieert Kanban als een strategie om de stroom van waarde door een proces te optimaliseren, met een visueel systeem gebaseerd op pull',
  '“te doen”, “analyse”, “bouwen”, “testen”, “klaar”', 'een stuk werk zoals een wens of een storing, is een kaart die van links naar rechts schuift',
  'Kanban begint waar je nu bent. Je tekent het werk zoals het echt loopt, niet zoals het op papier hoort', 'Er zijn geen vaste rollen of sprints; je kunt Kanban ook naast Scrum gebruiken',
  'wat een werkitem is, wanneer werk begint en klaar is, welke stappen er zijn, hoe je onderhanden werk beperkt, welke regels er gelden, en hoe lang een item meestal mag duren',
  'wachten op een leverancier, een besluit of een testomgeving, markeer je als geblokkeerd, vaak met een rode sticker', 'de goudmijn van het bord: ze laten zien waar het systeem hapert',
  'een visueel managementbord, en een geblokkeerde kaart is als een andon, het signaal dat een lijn stilstaat', 'een signaal voor een standaardonderdeel dat steeds hetzelfde is',
  'De kaart beschrijft werk, geen voorraad', 'Dan is het een takenlijst aan de muur, nog geen pullsysteem', '“Wanneer telt werk hier als begonnen, en wanneer als klaar?”',
  'Bij een machinebouwer heeft de afdeling engineering een whiteboard met 40 losse post-its. Niemand weet wat er echt loopt',
  '“aangevraagd”, “ontwerp”, “controle” (een tweede engineer kijkt mee), “wacht op klant”, “vrijgegeven” (de tekening gaat naar productie)',
  'Na een uur hangen alle 40 kaarten. 12 staan in “ontwerp”, 9 in “wacht op klant”, waarvan 6 al langer dan 3 weken', '4 kaarten zijn geblokkeerd door een missende klantspecificatie',
  'begonnen is als een engineer de kaart pakt; klaar is als de tekening vrijgegeven is']);
says(BO, ['Taiichi Ohno’s Toyota Production System', 'David Anderson made it known from 2004; his book came out in 2010', 'a visual, pull-based system'], 'en');
assert(lessons.nl.get(BO).terms.map((t) => t.term).join() === 'Kanban,Kanbanbord,Werkitem,Definition of Workflow,Geblokkeerd', 'the five terms of board');
for (const lang of ['nl', 'en']) assert(!lessons[lang].get(BO).film || lessons[lang].get(BO).film === ID, `no other film is wired to ${BO}`);
assert(MB.all === 40 && MB.design === 12 && MB.waiting === 9 && MB.old === 6 && MB.blocked === 4, 'the machine builder: 40, 12, 9, 6, 4');

// ---------------------------------------------------------------- the panel and the cameras
const CUES = ['toyota', 'pull', 'anderson', 'guide',
  'cols', 'item', 'start', 'dow', 'blk', 'andon',
  'diff', 'mistake', 'mb', 'cols5', 'count', 'blk4'];
const svg = svgOf({ cues: CUES });
const CAM = [
  { from: WIDE, to: [BIN_AT[0] + 30, BIN_AT[1] - 20, 1.1] },
  { from: WIDE, to: BV(1.5) },
  { from: BV(1.45), to: BV(1.55) },
];
// the board states of the old scenes s1 to s3
const SCENES = [0, 1, 2];
const C = { ...BASE_C, CUES, BOARD: SCENES.map((i) => BOARDS[i]), LIM: SCENES.map((i) => LIM[i]), WEEKS: SCENES.map((i) => WEEKS[i]), HELP: SCENES.map((i) => HELP[i]) };

// ---------------------------------------------------------------- the film
const sc = (id, title, beats) => ({ id, lesson: BO, level: 1, still: 0.9, title, beats });
const spec = {
  id: ID,
  title: { nl: 'Kanban: het werk zichtbaar maken', en: 'Kanban: making the work visible' },
  lessons: [BO],
  strictFocus: true,
  checkScope: {
    scenes: ['s1', 's2', 's3'],
    stageFns: ['s1', 's2', 's3', 'board', 'limits', 'weeks', 'helper', 'render'],
  },
  scenes: [
    sc('s1', { nl: 'Van Toyota naar kenniswerk', en: 'From Toyota to knowledge work' }, [
      { nl: 'Toyota, Taiichi Ohno: een kaart bij een bak onderdelen.', en: 'Toyota, Taiichi Ohno: a card with a bin of parts.', focus: ['toyota', 'bin'], points: ['t1.1'] },
      { nl: 'Bak leeg? De kaart gaat terug: maak bij. Verbruik trekt de productie: pull.', en: 'Bin empty? The card goes back: make more. Use pulls production: pull.', focus: ['pull', 'bin'], points: ['t1.1'] },
      { nl: 'In kenniswerk: de stroom van werk zichtbaar maken en sturen. David Anderson, vanaf 2004, boek 2010.', en: 'In knowledge work: making the flow of work visible and steering it. David Anderson, from 2004, book 2010.', focus: 'anderson', points: ['t1.2'] },
      { nl: '{t:Kanban|Kanban}, Kanban Guide 2020: de stroom van waarde optimaliseren, visueel en met pull.', en: '{t:Kanban|Kanban}, Kanban Guide 2020: optimising the flow of value, visual and pull-based.', cue: { Kanban: 'guide' }, focus: 'guide', points: ['t2.1'] },
    ]),
    sc('s2', { nl: 'Het bord', en: 'The board' }, [
      { nl: 'Het {t:Kanbanbord|kanbanbord}: een kolom per stap in het werk.', en: 'The {t:Kanban board|Kanban board}: a column for each step of the work.', cue: { Kanbanbord: 'cols' }, focus: ['cols', 'board'], points: ['t2.2'] },
      { nl: 'Elk {t:Werkitem|werkitem}, een wens of een storing, is een kaart die naar rechts schuift.', en: 'Each {t:Work item|work item}, a request or a fault, is a card moving to the right.', cue: { Werkitem: 'item' }, focus: ['item', 'cards'], points: ['t2.2'] },
      { nl: 'Begin waar je bent: teken het werk zoals het echt loopt. Geen vaste rollen of sprints.', en: 'Start where you are: draw the work as it really flows. No fixed roles or sprints.', focus: ['start', 'board'], points: ['t3.1'] },
      { nl: '{t:Definition of Workflow|Definition of Workflow}: de gedeelde afspraak over het bord.', en: '{t:Definition of Workflow|Definition of Workflow}: the shared agreement about the board.', cue: { 'Definition of Workflow': 'dow' }, focus: 'dow', points: ['t3.2'] },
      { nl: '{t:Geblokkeerd|Geblokkeerd}: wacht op een leverancier, besluit of testomgeving. Rode sticker.', en: '{t:Blocked|Blocked}: waiting on a supplier, a decision or a test environment. Red sticker.', cue: { Geblokkeerd: 'blk' }, focus: ['blk', 'cards'], points: ['t4.1'] },
      { nl: 'Lean-blik: een visueel managementbord; een geblokkeerde kaart is een andon.', en: 'Lean view: a visual management board; a blocked card is an andon.', focus: 'andon', points: ['t4.2'] },
    ]),
    sc('s3', { nl: 'Voorbeeld: de machinebouwer', en: 'Example: the machine builder' }, [
      { nl: 'Anders dan Toyota: geen standaardonderdeel. Elk item is anders; de kaart beschrijft werk.', en: 'Unlike Toyota: no standard part. Each item differs; the card describes work, not stock.', focus: 'diff', points: ['t5.1'] },
      { nl: 'Fout: kaarten zonder grens. Dan is het een takenlijst, geen pullsysteem.', en: 'Mistake: cards with no limit. Then it is a to-do list, not a pull system.', focus: ['mistake', 'cards'], points: ['t5.2'] },
      { nl: 'Machinebouwer, engineering: een whiteboard met {n:40} losse post-its.', en: 'A machine builder’s engineering: a whiteboard with {n:40} loose sticky notes.', focus: ['mb', 'cards'], points: ['ex.text.1'] },
      { nl: 'Kolommen zoals het echt loopt: aangevraagd, ontwerp, controle, wacht op klant, vrijgegeven.', en: 'Columns as it really flows: requested, design, check, waiting for customer, released.', focus: ['cols5', 'board'], points: ['ex.text.2'] },
      { nl: 'Na een uur alle {n:40}: {n:12} in ontwerp, {n:9} wachten op de klant, {n:6} al langer dan {n:3} weken.', en: 'After an hour all {n:40}: {n:12} in design, {n:9} waiting for the customer, {n:6} for over {n:3} weeks.', focus: ['count', 'colAna', 'colTest'], points: ['ex.text.3'] },
      { nl: '{n:4} geblokkeerd: de klantspecificatie mist. Klaar is als de tekening is vrijgegeven.', en: '{n:4} blocked: no customer spec. Done is when the drawing is released.', focus: ['blk4', 'cards'], points: ['ex.text.3'] },
    ]),
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration
// What the voice says, per scene and beat: no symbol the voice would read aloud, no spoken parenthesis, quote or
// colon, no digits, no spoken arithmetic. Dutch checked with espeak-ng phonemes through Piper's own bridge
// (nl_NL-alex). Read as written: Kanban, kanbanbord, werkitem, geblokkeerd, andon, goudmijn, pullsysteem with the
// poel rule of films/_kit/timeline.mjs, testomgeving, machinebouwer, klantspecificatie, Toyota with the Tojota rule,
// Taiichi Ohno, David Anderson and the Kanban Guide with their rules there. Said around because espeak-ng misreads
// them (they stay in the captions and on the cards): whiteboard, plantmanager. Years in words. Card-only points
// (each on screen at least 4 s): Anderson's book of 2010, "niet zoals op papier", "ook naast Scrum", "geen voorraad",
// "niemand weet wat er loopt", the second engineer of the check and the missing customer specification.
const SAY = [
  [ // s1 from Toyota to knowledge work
    { nl: 'Kanban komt uit het Toyota-productiesysteem van Taiichi Ohno. Een kaart hoort bij een bak onderdelen.',
      en: 'Kanban comes from Taiichi Ohno\'s Toyota Production System. A card goes with a bin of parts.' },
    { nl: 'Is de bak leeg, dan gaat de kaart terug en maakt iemand bij. Verbruik trekt de productie aan, dat is pull, en dan is er geen overproductie.',
      en: 'When the bin is empty the card goes back and someone makes more. Consumption pulls production, so there is no overproduction.' },
    { nl: 'In kenniswerk maakt Kanban de stroom van werk zichtbaar en stuurbaar. David Anderson maakte het vanaf tweeduizend vier bekend.',
      en: 'In knowledge work Kanban makes the flow of work visible and steerable. David Anderson made it known from two thousand four.' },
    { nl: 'De Kanban Guide noemt {t:Kanban|Kanban} een strategie om de stroom van waarde te optimaliseren, visueel en met pull.',
      en: 'The Kanban Guide calls {t:Kanban|Kanban} a strategy to optimise the flow of value, visual and pull-based.' },
  ],
  [ // s2 the board
    { nl: 'Het {t:Kanbanbord|kanbanbord} heeft een kolom per stap, van te doen tot klaar.',
      en: 'The {t:Kanban board|Kanban board} has a column per step, from to do to done.' },
    { nl: 'Elk {t:Werkitem|werkitem}, een wens of een storing, is een kaart die van links naar rechts schuift.',
      en: 'Each {t:Work item|work item}, a request or a fault, is a card moving from left to right.' },
    { nl: 'Begin waar je bent en teken het werk zoals het echt loopt. Geen vaste rollen of sprints.',
      en: 'Start where you are and draw the work as it really flows. No fixed roles or sprints.' },
    { nl: 'De {t:Definition of Workflow|Definition of Workflow} is de gedeelde afspraak over het bord. Begin en klaar, stappen, limieten en regels.',
      en: 'The {t:Definition of Workflow|Definition of Workflow} is the shared agreement about the board. Start and done, steps, limits and rules.' },
    { nl: 'Kan een kaart niet verder, dan is ze {t:Geblokkeerd|geblokkeerd}, vaak met een rode sticker. Zulke kaarten tonen waar het systeem hapert.',
      en: 'A card that cannot move on is {t:Blocked|blocked}, often with a red sticker. Such cards show where the system stutters.' },
    { nl: 'Voor jou als Lean-consultant is het een visueel managementbord, en een geblokkeerde kaart is een andon.',
      en: 'For you as a Lean consultant it is a visual management board, and a blocked card is an andon.' },
  ],
  [ // s3 the honest difference, and the machine builder
    { nl: 'Een eerlijk verschil. Bij Toyota een standaardonderdeel, hier is elk item anders. De kaart beschrijft werk.',
      en: 'An honest difference. At Toyota a standard part, here every item differs. The card describes work.' },
    { nl: 'Een typische fout is een bord vol kaarten zonder grens. Dan is het een takenlijst, nog geen pullsysteem.',
      en: 'A typical mistake is a board full of cards with no limit. Then it is a to-do list, not yet a pull system.' },
    { nl: 'Een voorbeeld. Bij een machinebouwer heeft de afdeling engineering veertig losse post-its, en niemand weet wat er echt loopt.',
      en: 'An example. At a machine builder the engineering department has forty loose sticky notes, and nobody knows what is really running.' },
    { nl: 'Je tekent de kolommen zoals het werk echt loopt, van aangevraagd tot vrijgegeven.',
      en: 'You draw the columns as the work really flows, from requested to released.' },
    { nl: 'Na een uur hangen alle veertig. Twaalf in ontwerp, negen wachten op de klant, zes daarvan al langer dan drie weken.',
      en: 'An hour later all forty are up. Twelve in design, nine waiting for the customer, six of them for over three weeks.' },
    { nl: 'Vier zijn geblokkeerd. Begonnen is als iemand de kaart pakt, klaar als de tekening is vrijgegeven.',
      en: 'Four are blocked. Started is when someone takes the card, done when the drawing is released.' },
  ],
];
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
});
checkSay(SAY, {
  nl: /\b(\w*manager\w*|whiteboard|work in progress|vuistregel|Guide|Ohno|Anderson|Workflow|[Tt]hroughput|[Cc]ycle time|[Ll]ead time|[Ww]ork item age|pull\w*|flowmaten|engineer\w*|onderhanden|John|Lean-team|e-?mail|WIP(?=,))\b|(^|[.?!;]\s)Eén\b/,
  en: /\b(Ury|WIP(?=,))\b/,
});
sizeScenes(spec, SAY, 300);
setStills(spec, lessons);

// ---------------------------------------------------------------- page
const script = pageScript({
  here: HERE, kitScript, ownStage: join(HERE, 'stage.js'),
  preamble: `const C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`,
});
const label = {
  nl: 'Een teamruimte. Aan de achterwand een kanbanbord met vijf kolommen, waarop kaartjes van links naar rechts schuiven; links van het bord een plek voor de rij wensen die nog wachten, rechts een klok. Vooraan een bak onderdelen op een standaard met een kanbankaart, het origineel van Toyota, en drie teamleden. Rechts een paneel met per scène een kaart, gemarkeerd als voorbeeld of schema: van Toyota naar kenniswerk; het bord, het werkitem, de Definition of Workflow en geblokkeerde kaarten; de machinebouwer met veertig post-its.',
  en: 'A team room. On the back wall a kanban board with five columns, where cards move from left to right; left of the board a place for the queue of requests still waiting, at the right a clock. In front a parts bin on a stand with a kanban card, Toyota\'s original, and three team members. At the right a panel with one card per scene, marked as example or diagram: from Toyota to knowledge work; the board, the work item, the Definition of Workflow and blocked cards; the machine builder with forty sticky notes.',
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
void BOARD_AT;
