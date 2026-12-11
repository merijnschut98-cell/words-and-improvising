// Dev tool, not shipped. Builds the lesson film "Sturen op flow / Steering on flow" for the lesson pm.agile.flowsteer
// (level 4 of the topic Kanban en flow, in Agile werken). Film split, step 1 (11 Dec 2026): the old film "Voorspellen
// en sturen op flow" served pm.agile.forecast and this lesson and ran 314 s; it is split. This lesson gets its own
// film: a short opening (the scenes of the lesson do not start the family film) and the four scenes of the lesson,
// with gap beats where the old scenes left a point to a card. Its sister is films/pm.agile.forecast; the room, the
// stage library and the helpers are in that folder (room.mjs, stage-lib.js, shared.mjs).
//
//   node films/pm.agile.flowsteer/build.mjs            build the page
//   node films/pm.agile.flowsteer/build.mjs --audit    build, then report pace, terms and word counts
//
// Writes src/content/courses/films/pm.agile.flowsteer.html: one offline page. A film that will be rendered to video,
// so all stage and card text is 22 units.
//
// Checklist (lesson point: scene and beat; "card" = on the card or the strip only, not spoken):
//   opening (s1): a team, a board, a promise to the customer and daily steering; no term of the lesson yet
//   t1 the service level expectation, 85 % within 8 days (s2 b1); a percentile from your own data (s2 b2); more than an
//     average (s2 b3)
//   t2 steer on work item age, 7 of 8 days (s3 b1); an early signal like a control chart (s3 b2)
//   t3 the cumulative flow diagram, a thicker band is the bottleneck (s3 b3); arrivals and done drifting apart (s3 b4);
//     conservation of flow (s3 b5)
//   t4 utilisation and waiting time, 80, 90, 95 % (s4 b1); one model, Reinertsen, 100 % (s4 b2, b3)
//   t5 for the Lean consultant: buffers and heijunka (s4 b4); the experts and the questions (s4 b5)
//   example: the sorting machines' twenty cycle times, the average of 8 days (s5 b1); the 85th percentile, 11 days, and
//     the SLE (s5 b2); the 9-day item (s5 b3); the tail of 14, 18 and 25 days (s5 b4)
//
// Facts as the lesson credits them, and no more: the SLE as the Kanban Guide's; the control chart, buffers and heijunka
// are likenesses as the lesson words them; Donald Reinertsen showed that product development at high utilisation gets
// stuck in queues. Every count is the lesson's own and asserted below (0.8 / 0.2 = 4, 0.9 / 0.1 = 9, 0.95 / 0.05 = 19;
// the twenty days sum to 160, 160 / 20 = 8; 85 % of 20 = 17, the 17th is 11).
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { k, kitScript, W, H, lessons, assert, says, sum, throwFails, css, CT, BOARD_AT, TABLE_AT, MID } from '../pm.agile.forecast/room.mjs';
import { svgOf } from '../pm.agile.forecast/room.mjs';
import { BASE_C } from '../pm.agile.forecast/room.mjs';
import { sizeScenes, setStills, checkSay, pageScript } from '../pm.agile.forecast/shared.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const HERE = dirname(fileURLToPath(import.meta.url));
const FAM = join(HERE, '../pm.agile.forecast');
const ID = 'pm.agile.flowsteer';
const FS = 'pm.agile.flowsteer';

// ---------------------------------------------------------------- the model
says(FS, ['Een service level expectation (SLE) is volgens de Kanban Guide een verwachting voor hoe lang een item duurt, met een kans erbij: bijvoorbeeld “85% van de items is binnen 8 dagen klaar”',
  'Je haalt hem uit je eigen data met een percentiel: de waarde waar een bepaald deel van de metingen onder valt. Het 85e percentiel van de cycle times is de tijd waarbinnen 85% van de items klaar was. Dat zegt een klant meer dan een gemiddelde',
  'Met de SLE stuur je dagelijks op work item age, de leeftijd van items die nog onderweg zijn. Nadert een item de grens, bijvoorbeeld 7 van de 8 dagen, dan bespreek je het nu, niet als het al te laat is',
  'Dat is een vroeg signaal, vergelijkbaar met een regelkaart: je grijpt in voordat het product buiten de specificatie valt',
  'Een cumulatief stroomdiagram (cumulative flow diagram) toont per dag hoeveel items er in elke stap zitten, gestapeld als gekleurde banden. Wordt een band dikker, dan hoopt werk zich daar op: daar zit je bottleneck. Lopen de lijnen voor binnenkomst en klaar uit elkaar, dan groeit het onderhanden werk',
  'Dat raakt aan behoud van flow (conservation of flow): wat begint moet gemiddeld ook afkomen. Dat is een voorwaarde om de wet van Little te mogen gebruiken',
  'Bezettingsgraad is het deel van de beschikbare tijd dat mensen of machines bezig zijn. In het eenvoudigste wachtrijmodel groeit de wachttijd met bezetting / (1 − bezetting): bij 80% is dat 4, bij 90% 9, bij 95% 19',
  'De precieze getallen gelden alleen voor dat model, maar de vorm geldt breed: Donald Reinertsen liet zien dat productontwikkeling bij hoge bezetting vastloopt in wachtrijen. Een team op 100% heeft geen ruimte voor het onverwachte',
  'Voor jou als Lean-consultant: dit ken je als de reden voor buffers en heijunka, gelijkmatig plannen. Het verschil is dat variatie in kenniswerk veel groter is dan op een lijn',
  'Waar experts over discussiëren: sommigen zeggen dat je ver onder 100% moet plannen, anderen dat je beter variatie verkleint door werk kleiner te maken. Vragen die je geloofwaardig maken: “Wat is onze SLE, en hoeveel items staan er nu boven de helft ervan?” “Welke band op het diagram groeit?”',
  'Een team voor machinesoftware bij een fabrikant van sorteermachines kijkt naar de cycle times van de laatste 20 afgeronde items, in werkdagen, van kort naar lang: 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 11, 14, 18, 25',
  'Het gemiddelde is 160 / 20 = 8 dagen. Maar de klant wil weten waar hij op kan rekenen', 'Eén item staat nu al 9 werkdagen in “testen op de machine”',
  '85% van 20 is 17: het 17e item in de gesorteerde rij is 11 dagen. SLE: “85% van de items is binnen 11 werkdagen klaar.” Het item van 9 dagen nadert die grens; bespreek het vandaag in het teamoverleg: wat houdt het op, kan iemand helpen?',
  'Let ook op de staart: 14, 18 en 25 dagen. Kijk wat die items gemeen hadden, bijvoorbeeld wachten op een machine om op te testen. Dat is vaak de echte verbetering']);
says(FS, ['A service level expectation (SLE) is, by the Kanban Guide', 'similar to a control chart', 'Donald Reinertsen showed that product development at high utilisation gets stuck in queues',
  'For you as a Lean consultant: you know this as the reason for buffers and heijunka, level scheduling', 'A machine-software team at a maker of sorting machines'], 'en');
assert(lessons.nl.get(FS).terms.map((t) => t.term).join() === 'Service level expectation,Percentiel,Cumulatief stroomdiagram,Behoud van flow,Bezettingsgraad', 'the five terms of flowsteer (nl)');
assert(lessons.en.get(FS).terms.map((t) => t.term).join() === 'Service level expectation,Percentile,Cumulative flow diagram,Conservation of flow,Utilisation', 'the five terms of flowsteer (en)');
for (const lang of ['nl', 'en']) {
  const f = lessons[lang].get(FS).film;
  assert(!f || f === ID, `${FS} (${lang}) has film ${f}: never overwrite another film`);
}
// utilisation in the simplest queueing model
const wait = (u) => Math.round((u / (1 - u)) * 100) / 100;
assert(wait(0.8) === 4 && wait(0.9) === 9 && wait(0.95) === 19, 'u / (1 - u) at 80, 90, 95% is 4, 9, 19');
// the sorting machines' cycle times
assert(CT.length === 20 && sum(CT) === 160 && sum(CT) / 20 === 8, 'twenty cycle times, 160 / 20 = 8 days');
assert(CT.every((v, i) => i === 0 || CT[i - 1] <= v), 'the cycle times run from short to long');
assert(0.85 * 20 === 17 && CT[16] === 11, '85% of 20 is 17; the 17th is 11 days');
assert(CT.slice(-3).join() === '14,18,25', 'the tail: 14, 18, 25');
throwFails();

// ---------------------------------------------------------------- the panel, the strip and the cameras
const CUES = ['open', 'sle', 'pct', 'avg', 'age', 'ctrl', 'cfd', 'grow', 'cons', 'util', 'rein', 'full', 'lean', 'exp', 'sort', 'p85', 'nine', 'tail'];
const SPARTS = ['sSort', 'sPct', 'sAge', 'sCfd', 'sGrow', 'sCons', 'sCurve', 'sLean', 'sBars', 'sP17', 'sNine', 'sTail'];
const svg = svgOf({ cues: CUES, sparts: SPARTS, id: 'fs' });
const CAM = [
  { from: MID, to: [BOARD_AT[0], BOARD_AT[1] + 20, 1.06] },
  { from: MID, to: [BOARD_AT[0], BOARD_AT[1] + 30, 1.1] },
  { from: [BOARD_AT[0], BOARD_AT[1] + 30, 1.1], to: MID },
  { from: MID, to: [TABLE_AT[0], TABLE_AT[1] - 20, 1.08] },
  { from: [BOARD_AT[0], BOARD_AT[1] + 20, 1.04], to: [BOARD_AT[0] + 20, BOARD_AT[1] + 30, 1.12] },
];
const C = { ...BASE_C, CUES, SPARTS, CAM_N: CAM.length };

// ---------------------------------------------------------------- the film
const sc = (id, title, beats) => ({ id, lesson: FS, level: 4, still: 0.9, title, beats });
const spec = {
  id: ID,
  title: { nl: 'Sturen op flow', en: 'Steering on flow' },
  lessons: [FS],
  strictFocus: true,
  checkScope: {
    scenes: ['s1', 's2', 's3', 's4', 's5'],
    stageFns: ['s1', 's2', 's3', 's4', 's5', 'barsSvg', 'ageSvg', 'cfdSvg', 'curveSvg', 'strip', 'render'],
  },
  scenes: [
    sc('s1', { nl: 'Een belofte aan de klant', en: 'A promise to the customer' }, [
      { nl: 'Een team werkt items af over een bord. Wat kan de klant van je verwachten, en wanneer grijp je in?', en: 'A team works items across a board. What can the customer expect of you, and when do you step in?', focus: ['open', 'board', 'team'] },
    ]),
    sc('s2', { nl: 'Service level expectation', en: 'Service level expectation' }, [
      { nl: 'Een {t:Service level expectation|service level expectation}: een tijd met een kans, zoals {n:85}% binnen {n:8} dagen.', en: 'A {t:Service level expectation|service level expectation}: a time with a probability, such as {n:85}% within {n:8} days.', cue: { 'Service level expectation': 'sle' }, focus: ['sle', 'clock'], points: ['t1.1'] },
      { nl: 'Uit eigen data, met een {t:Percentiel|percentiel}: de waarde waar een deel van de metingen onder valt.', en: 'From your own data, with a {t:Percentile|percentile}: the value below which a share of the measurements falls.', cue: { Percentiel: 'pct' }, focus: ['pct', 'sSort', 'sPct'], points: ['t1.2'] },
      { nl: 'Het {n:85}e percentiel van de cycle times zegt een klant meer dan een gemiddelde.', en: 'The {n:85}th percentile of the cycle times tells a customer more than an average.', focus: ['avg', 'sPct'], points: ['t1.2'] },
    ]),
    sc('s3', { nl: 'Leeftijd en stroomdiagram', en: 'Age and flow diagram' }, [
      { nl: 'Stuur dagelijks op work item age. Nadert een item de grens, {n:7} van de {n:8} dagen? Bespreek het nu.', en: 'Steer daily on work item age. An item nearing the limit, {n:7} of the {n:8} days? Discuss it now.', focus: ['age', 'sAge', 'notes'], points: ['t2.1'] },
      { nl: 'Een vroeg signaal, vergelijkbaar met een regelkaart: ingrijpen voor het buiten de specificatie valt.', en: 'An early signal, similar to a control chart: step in before it falls outside specification.', focus: ['ctrl', 'sAge'], points: ['t2.2'] },
      { nl: 'Een {t:Cumulatief stroomdiagram|cumulatief stroomdiagram}: items per stap als banden. Dikkere band: bottleneck.', en: 'A {t:Cumulative flow diagram|cumulative flow diagram}: items per step as bands. Thicker band: bottleneck.', cue: { 'Cumulatief stroomdiagram': 'cfd' }, focus: ['cfd', 'sCfd'], points: ['t3.1'] },
      { nl: 'Lopen binnenkomst en klaar uit elkaar, dan groeit het onderhanden werk.', en: 'If arrivals and done drift apart, work in progress is growing.', focus: ['grow', 'sGrow'], points: ['t3.1'] },
      { nl: '{t:Behoud van flow|Behoud van flow}: wat begint, komt gemiddeld ook af. Voorwaarde voor de wet van Little.', en: '{t:Conservation of flow|Conservation of flow}: what starts must on average also finish. A condition for Little’s law.', cue: { 'Behoud van flow': 'cons' }, focus: ['cons', 'sCons'], points: ['t3.2'] },
    ]),
    sc('s4', { nl: 'Bezetting en wachttijd', en: 'Utilisation and waiting' }, [
      { nl: '{t:Bezettingsgraad|Bezettingsgraad}: bij {n:80}% groeit de wachttijd met factor {n:4}, bij {n:90}% {n:9}, bij {n:95}% {n:19}.', en: '{t:Utilisation|Utilisation}: at {n:80}% waiting time grows by a factor {n:4}, at {n:90}% {n:9}, at {n:95}% {n:19}.', cue: { Bezettingsgraad: 'util' }, focus: ['util', 'sCurve'], points: ['t4.1'] },
      { nl: 'Getallen van één model. Reinertsen liet zien: productontwikkeling loopt bij hoge bezetting vast in wachtrijen.', en: 'Numbers from one model. Reinertsen showed: product development at high utilisation gets stuck in queues.', focus: ['rein', 'sCurve'], points: ['t4.2'] },
      { nl: 'Een team op {n:100}% heeft geen ruimte voor het onverwachte.', en: 'A team at {n:100}% has no room for the unexpected.', focus: ['full', 'team'], points: ['t4.2'] },
      { nl: 'Voor jou: dit ken je als reden voor buffers en heijunka. Maar kenniswerk varieert veel meer dan op een lijn.', en: 'For you: the reason for buffers and heijunka. But knowledge work varies far more than on a line.', focus: ['lean', 'sLean', 'jij'], points: ['t5.1'] },
      { nl: 'Experts twisten: ver onder {n:100}% plannen, of variatie verkleinen met kleiner werk? Vraag: wat is onze SLE?', en: 'Experts argue: plan well below {n:100}%, or reduce variation with smaller work? Ask: what is our SLE?', focus: ['exp', 'sLean'], points: ['t5.2'] },
    ]),
    sc('s5', { nl: 'Voorbeeld: een SLE afspreken', en: 'Example: agreeing an SLE' }, [
      { nl: 'Sorteermachines: {n:20} cycle times, gemiddeld {n:8} werkdagen. Waar kan de klant op rekenen?', en: 'Sorting machines: {n:20} cycle times, on average {n:8} working days. What can the customer count on?', focus: ['sort', 'sBars'], points: ['ex.text.1', 'ex.text.2'] },
      { nl: '{n:85}% van {n:20} is {n:17}. Het {n:17}e is {n:11} dagen. SLE: {n:85}% binnen {n:11} werkdagen.', en: '{n:85}% of {n:20} is {n:17}. The {n:17}th is {n:11} days. SLE: {n:85}% within {n:11} working days.', focus: ['p85', 'sP17'], points: ['ex.ask', 'ex.reveal.1'] },
      { nl: 'Eén item staat al {n:9} dagen in testen op de machine. Bespreek het vandaag: wat houdt het op?', en: 'One item has been {n:9} days in testing on the machine. Discuss it today: what is holding it up?', focus: ['nine', 'sNine', 'notes', 'team'], points: ['ex.text.3', 'ex.reveal.1'] },
      { nl: 'De staart: {n:14}, {n:18} en {n:25} dagen. Wat hadden die gemeen? Daar zit vaak de echte verbetering.', en: 'The tail: {n:14}, {n:18} and {n:25} days. What did they have in common? Often the real improvement.', focus: ['tail', 'sTail'], points: ['ex.text.1', 'ex.reveal.1'] },
    ]),
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration
// What the voice says: no symbol the voice would read aloud, no spoken parenthesis or quote, no digits, no spoken
// arithmetic (the sums stay on the captions and the cards). Dutch checked with espeak-ng phonemes, English with
// en_GB-alan. Written around because espeak-ng misreads it: "Eén" at a sentence start (written Één).
const SAY = [
  [ // s1 the opening
    { nl: 'Een team werkt items af over een bord. Hier gaat het om de belofte die je een klant doet, en hoe je er elke dag op stuurt.',
      en: 'A team works items across a board. Here it is about the promise you make a customer, and how you steer on it every day.' },
  ],
  [ // s2 the SLE; the percentile
    { nl: 'Een {t:Service level expectation|service level expectation} is volgens de Kanban Guide een verwachting. Die zegt hoe lang een item duurt, met een kans erbij, zoals vijfentachtig procent binnen acht dagen.',
      en: 'A {t:Service level expectation|service level expectation} is, by the Kanban Guide, an expectation. It says how long an item takes, with a probability, say eighty-five percent within eight days.' },
    { nl: 'Je haalt hem uit je eigen data met een {t:Percentiel|percentiel}. Het vijfentachtigste percentiel van de cycle times is de tijd waarbinnen vijfentachtig procent klaar was.',
      en: 'You take it from your own data with a {t:Percentile|percentile}. The eighty-fifth percentile of cycle times is the time within which eighty-five percent were done.' },
    { nl: 'Dat zegt een klant meer dan een gemiddelde.',
      en: 'That tells a customer more than an average.' },
  ],
  [ // s3 work item age; the cumulative flow diagram; conservation of flow
    { nl: 'Met de SLE stuur je dagelijks op work item age. Nadert een item de grens, zoals zeven van acht dagen, bespreek het dan nu.',
      en: 'With the SLE you steer daily on work item age. If an item nears the limit, say seven of eight days, discuss it now.' },
    { nl: 'Dat lijkt op een regelkaart, waarop je ingrijpt voordat het product buiten de specificatie valt.',
      en: 'Similar to a control chart, where you step in before the product falls outside specification.' },
    { nl: 'Een {t:Cumulatief stroomdiagram|cumulatief stroomdiagram} toont per dag de items per stap als gestapelde banden. Wordt een band dikker, dan zit daar je bottleneck.',
      en: 'A {t:Cumulative flow diagram|cumulative flow diagram} shows the items per step per day as stacked bands. A band getting thicker is your bottleneck.' },
    { nl: 'Lopen binnenkomst en klaar uit elkaar, dan groeit het onderhanden werk.',
      en: 'If arrivals and done drift apart, work in progress is growing.' },
    { nl: 'Dat raakt aan {t:Behoud van flow|behoud van flow}. Wat begint moet gemiddeld ook afkomen, een voorwaarde voor de wet van Little.',
      en: 'That touches on {t:Conservation of flow|conservation of flow}. What starts must on average also finish, a condition for Little\'s law.' },
  ],
  [ // s4 utilisation; Reinertsen; for you; the experts
    { nl: 'De {t:Bezettingsgraad|bezettingsgraad} is het deel van de tijd dat mensen of machines bezig zijn. In het eenvoudigste wachtrijmodel schiet de wachttijd omhoog. Bij tachtig procent bezetting is de factor vier, bij negentig negen en bij vijfennegentig negentien.',
      en: '{t:Utilisation|Utilisation} is the share of time people or machines are busy. In the simplest queueing model waiting time shoots up. At eighty percent utilisation the factor is four, at ninety nine and at ninety-five nineteen.' },
    { nl: 'Die getallen gelden alleen voor dat model, maar Donald Reinertsen liet zien dat productontwikkeling bij hoge bezetting vastloopt in wachtrijen.',
      en: 'Those numbers hold only for that model, but Donald Reinertsen showed product development at high utilisation gets stuck in queues.' },
    { nl: 'Een team op honderd procent heeft geen ruimte voor het onverwachte.',
      en: 'A team at a hundred percent has no room for the unexpected.' },
    { nl: 'Als Lean-consultant ken je dit als de reden voor buffers en heijunka, al varieert kenniswerk veel meer dan op een lijn.',
      en: 'As a Lean consultant you know this as the reason for buffers and heijunka, though knowledge work varies far more than on a line.' },
    { nl: 'Experts twisten of je ver onder honderd procent plant, of variatie verkleint met kleiner werk. Vraag je team wat jullie SLE is.',
      en: 'Experts argue whether to plan well below a hundred percent, or reduce variation with smaller work. Ask your team what your SLE is.' },
  ],
  [ // s5 the sorting machine maker's cycle times
    { nl: 'Een team voor machinesoftware bij een maker van sorteermachines rondde twintig items af, gemiddeld in acht werkdagen. Maar waar kan de klant op rekenen?',
      en: 'A machine-software team at a sorting-machine maker finished twenty items, on average in eight working days. But what can the customer count on?' },
    { nl: 'Sorteer de tijden van kort naar lang. Het zeventiende item van de twintig duurde elf dagen, dus de SLE wordt vijfentachtig procent binnen elf werkdagen.',
      en: 'Sort the times from short to long. The seventeenth item of the twenty took eleven days, so the SLE becomes eighty-five percent within eleven working days.' },
    { nl: 'Één item staat al negen dagen in testen op de machine en nadert die grens. Bespreek het vandaag. Wat houdt het op, kan iemand helpen?',
      en: 'One item has been nine days in testing on the machine, near that limit. Discuss it today. What holds it up, can someone help?' },
    { nl: 'Kijk ook naar de staart van veertien, achttien en vijfentwintig dagen. Wat hadden die gemeen? Daar zit vaak de echte verbetering.',
      en: 'Look at the tail too, fourteen, eighteen and twenty-five days. What did those share? That is often the real improvement.' },
  ],
];
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
});
checkSay(SAY, {
  nl: /\b(Donald|Reinertsen|productontwikkeling|wachtrijmodel|wachtrijen|machinesoftware|service level expectation|cycle times|item|Eén|flow|Kanban Guide)\b/,
  en: /\b(Reinertsen|heijunka)\b/,
});
sizeScenes(spec, SAY, 300);
setStills(spec, lessons);

// ---------------------------------------------------------------- page
const script = pageScript({
  here: FAM, kitScript, ownStage: join(HERE, 'stage.js'),
  preamble: `const C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`,
});
const label = {
  nl: 'Een teamruimte. Aan de achterwand een bord met vier kolommen vol kaartjes: te doen, onderweg, testen en klaar, met één kaartje dat in testen blijft hangen; ernaast een klok met de dagen van de belofte. Jij, de adviseur in petrol, staat bij het bord; twee teamleden, en de sponsor aan het eind van de tafel, met een laptop. Rechts een paneel met per scène een kaart, gemarkeerd als schema of voorbeeld. Onderaan per scène een grafiek: de cycle times van kort naar lang met het vijfentachtigste percentiel, de leeftijd van de items tegen de grens, het cumulatief stroomdiagram, de wachttijd tegen de bezettingsgraad en de twintig cycle times van de sorteermachines.',
  en: 'A team room. On the back wall a board with four columns of notes: to do, under way, test and done, with one note that stays stuck in test; beside it a clock with the days of the promise. You, the consultant in petrol, stand at the board; two team members, and the sponsor at the end of the table, with a laptop. At the right a panel with one card per scene, marked as diagram or example. Along the bottom a chart per scene: the cycle times from short to long with the 85th percentile, the age of the items against the limit, the cumulative flow diagram, waiting time against utilisation and the twenty cycle times of the sorting machines.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  const words = (lang) => data.scenes.reduce((a, s) => a + s.beats.reduce((n, b) => n + b.voice[lang].split(/\s+/).filter(Boolean).length, 0), 0);
  console.log(`narration words: nl ${words('nl')}, en ${words('en')}`);
  const sizes = new Set([...`${svg}\n${readFileSync(join(HERE, 'stage.js'), 'utf8')}\n${readFileSync(join(FAM, 'stage-lib.js'), 'utf8')}`.matchAll(/font-size="(\d+)"/g)].map((m) => Number(m[1])));
  if ([...sizes].some((s) => s < 22)) throw new Error(`stage text under 22 units: ${[...sizes].join(', ')}`);
  console.log(`stage font sizes: ${[...sizes].join(', ')}`);
}
