// Dev tool, not shipped. Builds the lesson film "WIP-limieten: minder starten, meer afmaken / WIP limits: start less,
// finish more" for the lesson pm.agile.wip (level 2 of the topic Kanban en flow, in Agile werken). Film split, step 1
// (11 Dec 2026): the old film "Flow op een kanbanbord" (pm.agile.kanban) served three lessons; this lesson gets its
// own film: a short opening (its scenes do not start the family film) and the three scenes of the lesson (s4 to s6 of
// the old film). Its sisters are films/pm.agile.board and films/pm.agile.flowmetrics; the room, the stage library and
// the board states are in films/pm.agile.board (room.mjs, stage-lib.js).
//
//   node films/pm.agile.wip/build.mjs            build the page
//   node films/pm.agile.wip/build.mjs --audit    build, then report pace, terms and word counts
//
// Writes src/content/courses/films/pm.agile.wip.html: one offline page. A film that will be rendered to video, so all
// stage and card text is 22 units.
//
// Checklist (lesson point: scene and beat; "card" = on the card only, not spoken):
//   opening (s1): a board where much is begun and little is done; no term of the lesson yet
//   t1 WIP, onderhanden werk, costs money, hides problems, slows everything (s2 b1); the WIP limit, full means nothing
//     new, a pull system (s2 b2)
//   t2 five things at once, context switching, Weinberg 1992, about 20 %, an estimate (s2 b3); each item lies idle
//     longer (s2 b4)
//   t3 a full column: help finish further right, swarming (s3 b1); a developer helps test, the team delivers more (s3 b2)
//   t4 the starting number, about the people in the step or fewer, then adjust (s3 b3); the Lean view, a supermarket or
//     buffer, the limit shows the bottleneck (s3 b4)
//   t5 mistakes (s3 b5); one limit on the whole system, the question for a team (s3 b6)
//   example: the dairy plant, 5 people, 15 items, 6 weeks, limits 4 and 2 (s4 b1, b2); week 1, test full, the developer
//     helps test (s4 b3); after 6 weeks 6 at once, about 2.5 weeks (s4 b4)
//
// Facts: Gerald Weinberg, Quality Software Management, vol. 1 (1992): about 20 % lost to switching per extra project, a
// rule of thumb. The starting-number rule, the supermarket and andon comparisons and the example are the lesson's own.
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { k, kitScript, HERE as FAM, W, H, lessons, assert, says, DAIRY, svgOf, css, BASE_C, BOARDS, LIM, WEEKS, HELP, BOARD_AT, CAL_AT, HELP_AT, WIDE, BV, OPENING } from '../pm.agile.board/room.mjs';
import { sizeScenes, setStills, checkSay, pageScript } from '../pm.agile.forecast/shared.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'pm.agile.wip';
const WI = 'pm.agile.wip';

// ---------------------------------------------------------------- the model
says(WI, ['WIP staat voor work in progress: werk dat begonnen is maar nog niet af. In de fabriek heet dat onderhanden werk', 'Het kost geld, verbergt problemen en maakt alles trager',
  'een afgesproken maximum aan werkitems tegelijk in een kolom of in het hele systeem, bijvoorbeeld “testen: hooguit 2”', 'Staat de kolom vol, dan mag je niets nieuws beginnen. Dat maakt het bord pas een pullsysteem',
  'Gerald Weinberg gaf in 1992 als vuistregel dat iemand bij elk extra project zo’n 20% van zijn tijd verliest aan schakelen; dat is een schatting uit ervaring, geen meting',
  'elk item ligt langer stil, omdat iedereen aan iets anders werkt. Klanten wachten langer, ook al is iedereen druk', 'Niet iets nieuws pakken, maar kijken wat je rechts op het bord kunt helpen afmaken. Dat heet swarming',
  'Een ontwikkelaar helpt testen; een engineer doet de controle voor een collega', 'Maar het team levert meer op',
  'ongeveer het aantal mensen in de stap, of iets minder, en dan bijstellen. Te ruim en er verandert niets; te krap en mensen wachten', 'een supermarktvoorraad of een vaste buffer tussen twee machines',
  'De limiet maakt de bottleneck zichtbaar, omdat het werk zich daar ophoopt', 'limieten die bij elke drukte worden opgerekt; limieten per persoon in plaats van per stap; en geen afspraak wat je doet als een kolom vol zit',
  'sommigen beginnen met een limiet op het hele systeem in plaats van per kolom, omdat dat eenvoudiger is', '“Wat doe jij als je klaar bent en de volgende kolom zit vol?”',
  'Een IT-team van 5 mensen bij een zuivelfabriek heeft 15 werkitems onderhanden: 3 per persoon. Een wens doet er gemiddeld 6 weken over', 'bouwen hooguit 4, testen hooguit 2',
  'Week 1: testen zit vol met 2 items', 'maar dan staat er een vijfde in bouwen. Hij helpt in plaats daarvan met testen. Eén item gaat dezelfde dag naar klaar',
  'Na 6 weken staan er nog 6 items tegelijk onderhanden in plaats van 15, en een wens doet er gemiddeld zo’n 2,5 weken over']);
says(WI, ['In the factory it is the same term', 'Gerald Weinberg gave in 1992 as a rule of thumb'], 'en');
assert(lessons.nl.get(WI).terms.map((t) => t.term).join() === 'WIP,WIP-limiet,Contextwisseling,Swarming', 'the four terms of wip');
for (const lang of ['nl', 'en']) assert(!lessons[lang].get(WI).film || lessons[lang].get(WI).film === ID, `no other film is wired to ${WI}`);
assert(DAIRY.wip / DAIRY.people === 3 && DAIRY.build + DAIRY.test === DAIRY.after, 'dairy: 3 per person, 4 + 2 = 6 at once');

// ---------------------------------------------------------------- the panel and the cameras
const CUES = ['open', 'wip', 'lim', 'switch', 'idle', 'swarm', 'own', 'startn', 'buffer', 'errs', 'sys', 'dairy', 'lims', 'week1', 'after6'];
const svg = svgOf({ cues: CUES });
const CAM = [
  { from: WIDE, to: BV(1.4) },
  { from: BV(1.45), to: [BOARD_AT[0], BOARD_AT[1] + 30, 1.3] },
  { from: BV(1.35), to: [HELP_AT[0], HELP_AT[1] + 20, 1.45] },
  { from: BV(1.45), to: [(BOARD_AT[0] + CAL_AT[0]) / 2, BOARD_AT[1] + 20, 1.15] },
];
// the board states: the opening, then the old scenes s4 to s6
const OLD = [3, 4, 5];
const C = {
  ...BASE_C, CUES,
  BOARD: [[OPENING.wip], ...OLD.map((i) => BOARDS[i])], LIM: [['00000'], ...OLD.map((i) => LIM[i])],
  WEEKS: [[0], ...OLD.map((i) => WEEKS[i])], HELP: [[0], ...OLD.map((i) => HELP[i])],
};

// ---------------------------------------------------------------- the film
const sc = (id, title, beats) => ({ id, lesson: WI, level: 2, still: 0.9, title, beats });
const spec = {
  id: ID,
  title: { nl: 'WIP-limieten: minder starten, meer afmaken', en: 'WIP limits: start less, finish more' },
  lessons: [WI],
  strictFocus: true,
  checkScope: {
    scenes: ['s1', 's2', 's3', 's4'],
    stageFns: ['s1', 's2', 's3', 's4', 'board', 'limits', 'weeks', 'helper', 'render'],
  },
  scenes: [
    sc('s1', { nl: 'Alles tegelijk starten', en: 'Starting everything at once' }, [
      { nl: 'Een bord toont het werk per stap. Maar wat als het team alles tegelijk start en er weinig afkomt?', en: 'A board shows the work per step. But what if the team starts everything at once and little gets done?', focus: ['open', 'board', 'cards'] },
    ]),
    sc('s2', { nl: 'WIP en de limiet', en: 'WIP and the limit' }, [
      { nl: '{t:WIP|WIP}: work in progress, begonnen maar niet af. In de fabriek: onderhanden werk.', en: '{t:WIP|WIP}: work in progress, started but not done. The same term in a factory.', cue: { WIP: 'wip' }, focus: ['wip', 'cards'], points: ['t1.1'] },
      { nl: '{t:WIP-limiet|WIP-limiet}: een maximum per kolom of voor het hele systeem. Testen: hooguit {n:2}.', en: '{t:WIP limit|WIP limit}: a maximum per column or for the whole system. Test: at most {n:2}.', cue: { 'WIP-limiet': 'lim' }, focus: ['lim', 'colTest'], points: ['t1.2'] },
      { nl: '{t:Contextwisseling|Contextwisseling}: Weinberg, 1992: zo’n {n:20}% per extra project. Een schatting.', en: '{t:Context switching|Context switching}: Weinberg, 1992: about {n:20}% per extra project. An estimate.', cue: { Contextwisseling: 'switch' }, focus: ['switch', 'team'], points: ['t2.1'] },
      { nl: 'Belangrijker: elk item ligt langer stil. Iedereen druk, de klant wacht.', en: 'More important: each item sits idle longer. Everyone busy, the customer waits.', focus: ['idle', 'cards'], points: ['t2.2'] },
    ]),
    sc('s3', { nl: 'Kolom vol: help afmaken', en: 'Column full: help finish' }, [
      { nl: 'Kolom vol? Niets nieuws pakken: help rechts afmaken. Dat is {t:Swarming|swarming}.', en: 'Column full? Pick nothing new: help finish further right. That is {t:Swarming|swarming}.', cue: { Swarming: 'swarm' }, focus: ['swarm', 'helper'], points: ['t3.1'] },
      { nl: 'Een ontwikkelaar helpt testen. Onwennig, niet je eigen werk, maar het team levert meer.', en: 'A developer helps test. It feels odd, not your own work, but the team delivers more.', focus: ['own', 'helper'], points: ['t3.2'] },
      { nl: 'Startgetal: ongeveer het aantal mensen in de stap, of iets minder. Dan bijstellen.', en: 'Starting number: about the number of people in the step, or a few fewer. Then adjust.', focus: ['startn', 'board'], points: ['t4.1'] },
      { nl: 'Lean: een supermarkt of vaste buffer. De limiet toont de bottleneck: daar hoopt werk zich op.', en: 'Lean: a supermarket or a fixed buffer. The limit shows the bottleneck: work piles up there.', focus: ['buffer', 'colBuild'], points: ['t4.2'] },
      { nl: 'Fouten: oprekken bij drukte; per persoon, niet per stap; geen afspraak als het vol zit.', en: 'Mistakes: stretching when busy; per person, not per step; no agreement for a full column.', focus: ['errs', 'colBuild'], points: ['t5.1'] },
      { nl: 'Discussie: één limiet voor het hele systeem. Vraag: wat doe jij als de volgende kolom vol zit?', en: 'Debate: one limit for the whole system. Ask: what do you do when the next column is full?', focus: ['sys', 'board'], points: ['t5.2'] },
    ]),
    sc('s4', { nl: 'Voorbeeld: de zuivelfabriek', en: 'Example: the dairy plant' }, [
      { nl: 'Zuivelfabriek, IT-team van {n:5}: {n:15} items onderhanden, {n:3} per persoon, {n:6} weken per wens.', en: 'Dairy plant, IT team of {n:5}: {n:15} items in progress, {n:3} each, {n:6} weeks per request.', focus: ['dairy', 'cards'], points: ['ex.text.1'] },
      { nl: 'WIP-limieten: bouwen hooguit {n:4}, testen hooguit {n:2}.', en: 'WIP limits: build at most {n:4}, test at most {n:2}.', focus: ['lims', 'colBuild', 'colTest'], points: ['ex.text.1'] },
      { nl: 'Week {n:1}: testen vol. Een vijfde in bouwen? Nee: hij helpt testen. Eén item klaar.', en: 'Week {n:1}: test full. A fifth in build? No: he helps test. One item done.', focus: ['week1', 'helper', 'colTest'], points: ['ex.text.2'] },
      { nl: 'Na {n:6} weken: {n:6} tegelijk in plaats van {n:15}; een wens duurt zo’n {n:2.5} week.', en: 'After {n:6} weeks: {n:6} at once instead of {n:15}; a request takes about {n:2.5} weeks.', focus: ['after6', 'weeks'], points: ['ex.text.3'] },
    ]),
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration
// What the voice says: no symbol the voice would read aloud, no spoken parenthesis, quote, colon or semicolon, no
// digits, no spoken arithmetic. Dutch checked with espeak-ng phonemes through Piper's own bridge (nl_NL-alex). Read as
// written: swarming, contextwisseling, pullsysteem with the poel rule of films/_kit/timeline.mjs, zuivelfabriek,
// supermarktvoorraad, bottleneck, Gerald Weinberg and onderhanden through the rules there. WIP is said as letters; it
// is never put right before a comma (espeak-ng reads it as the word "wip" there). Said around: vuistregel, "work in
// progress" (said "begonnen maar niet af").
const SAY = [
  [ // s1 the opening
    { nl: 'Een bord toont het werk per stap. Maar wat als het team alles tegelijk start en er weinig afkomt? Hier leer je hoe je dat begrenst.',
      en: 'A board shows the work per step. But what if the team starts everything at once and little gets done? Here you learn how to limit that.' },
  ],
  [ // s2 WIP and the limit
    { nl: '{t:WIP|WIP} is begonnen maar niet af. In de fabriek heet dat onderhanden werk. Het kost geld, verbergt problemen en vertraagt.',
      en: '{t:WIP|WIP} is work in progress, started and not done, as in the factory. It costs money, hides problems and slows things.' },
    { nl: 'Een {t:WIP-limiet|WIP-limiet} is een maximum per kolom of voor het hele systeem, zoals testen hooguit twee. Is de kolom vol, dan begin je niets nieuws, en dat is pull.',
      en: 'A {t:WIP limit|WIP limit} is a maximum per column or for the whole system, such as test at most two. When the column is full you start nothing new, and that is pull.' },
    { nl: 'Vijf dingen tegelijk is schakelen, en {t:Contextwisseling|contextwisseling} kost tijd. Gerald Weinberg schatte zo\'n twintig procent per extra project.',
      en: 'Five things at once means switching, and {t:Context switching|context switching} costs time. Gerald Weinberg estimated about twenty percent per extra project.' },
    { nl: 'Erger nog is dat elk item langer stil ligt. Iedereen is druk, en de klant wacht.',
      en: 'Worse still, each item sits idle longer. Everyone is busy, and the customer waits.' },
  ],
  [ // s3 column full: help finish
    { nl: 'Zit een kolom vol? Pak niets nieuws, maar help rechts afmaken. Dat is {t:Swarming|swarming}, samen een item afmaken.',
      en: 'Column full? Pick nothing new, but help finish further right. That is {t:Swarming|swarming}, finishing one item together.' },
    { nl: 'Een ontwikkelaar helpt testen, of een engineer doet de controle voor een collega. Onwennig, maar het team levert meer.',
      en: 'A developer helps test, or an engineer does a colleague\'s check. Odd, but the team delivers more.' },
    { nl: 'Het startgetal is ongeveer het aantal mensen in de stap, of iets minder, en dan bijstellen. Te ruim verandert niets, te krap laat mensen wachten.',
      en: 'The starting number is about the people in the step, or a few fewer, then adjust. Too loose changes nothing, too tight leaves people waiting.' },
    { nl: 'Lean kent dit als een supermarkt of een vaste buffer. De limiet maakt de bottleneck zichtbaar, want daar hoopt het werk zich op.',
      en: 'Lean knows this as a supermarket or a fixed buffer. The limit makes the bottleneck visible, because work piles up there.' },
    { nl: 'Typische fouten zijn limieten oprekken bij drukte en limieten per persoon in plaats van per stap. Ook is er geen afspraak als een kolom vol zit.',
      en: 'Typical mistakes are stretching limits when busy and limits per person instead of per step. Also no rule for a full column.' },
    { nl: 'Sommigen kiezen één limiet voor het hele systeem. Vraag een team wat het doet als de volgende kolom vol zit.',
      en: 'Some use one limit for the whole system. Ask a team what it does when the next column is full.' },
  ],
  [ // s4 the dairy plant
    { nl: 'Een IT-team van vijf bij een zuivelfabriek heeft vijftien werkitems onderhanden. Een wens duurt zes weken.',
      en: 'An IT team of five at a dairy plant has fifteen work items in progress. A request takes six weeks.' },
    { nl: 'De limieten zijn bouwen hooguit vier en testen hooguit twee.',
      en: 'The limits are build at most four and test at most two.' },
    { nl: 'In week één zit testen vol. Een vijfde in bouwen? Nee, de ontwikkelaar helpt testen, en een item is dezelfde dag klaar.',
      en: 'In week one test is full. A fifth in build? No, the developer helps test, and an item is done that day.' },
    { nl: 'Na zes weken zijn er zes tegelijk in plaats van vijftien, en een wens duurt zo\'n tweeënhalve week.',
      en: 'After six weeks there are six at once, not fifteen, and a request takes about two and a half weeks.' },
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
  nl: 'Een teamruimte. Aan de achterwand een kanbanbord met vijf kolommen, waarop kaartjes van links naar rechts schuiven; boven elke kolom een strook met de WIP-limiet als vakjes, die oplicht als de kolom vol zit; rechts een klok. Aan de zijwand een strook van acht weken. Vooraan drie teamleden, van wie één van de kolom bouwen naar de kolom testen loopt om te helpen. Rechts een paneel met per scène een kaart, gemarkeerd als voorbeeld of schema: alles tegelijk starten; WIP en de WIP-limiet; swarming en het startgetal; de zuivelfabriek.',
  en: 'A team room. On the back wall a kanban board with five columns, where cards move from left to right; above each column a strip with its WIP limit as slots, which lights up when the column is full; at the right a clock. On the side wall a strip of eight weeks. In front three team members, one of whom walks from the build column to the test column to help. At the right a panel with one card per scene, marked as example or diagram: starting everything at once; WIP and the WIP limit; swarming and the starting number; the dairy plant.',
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
