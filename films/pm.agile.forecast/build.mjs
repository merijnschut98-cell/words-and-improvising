// Dev tool, not shipped. Builds the lesson film "Voorspellen zonder schijnzekerheid / Forecasting without false
// certainty" for the lesson pm.agile.forecast (level 4 of the topic Backlog en schatten, in Agile werken). Film split,
// step 1 (11 Dec 2026): the old film "Voorspellen en sturen op flow" served this lesson and pm.agile.flowsteer and ran
// 314 s; it is split. This one keeps the id and carries every point of its own lesson (scenes s1 to s5 of the old
// film); its sister is films/pm.agile.flowsteer. The room, the stage library and the helpers are in this folder
// (room.mjs, stage-lib.js, shared.mjs).
//
//   node films/pm.agile.forecast/build.mjs            build the page
//   node films/pm.agile.forecast/build.mjs --audit    build, then report pace, terms and word counts
//
// Writes src/content/courses/films/pm.agile.forecast.html: one offline page. A film that will be rendered to video
// (Merijn, 2026-11-12: render every reviewed pm film), so all stage and card text is 22 units.
//
// Checklist (lesson point: scene and beat; "card" = on the card or the strip only, not spoken):
//   t1 the cone of uncertainty, Boehm 1981, McConnell; the earlier, the wider (s1 b1); 0.25 to 4 times the estimate,
//     largely expert judgement (s1 b2); it only narrows by removing uncertainty, time alone does not (s1 b3)
//   t2 a probability, not a date; the sponsor chooses (s2 b1, b2); throughput from history (s2 b3); 60 open at 4 to 8
//     a week is 7.5 to 15 weeks (s2 b4)
//   t3 Monte Carlo draws weeks from the real history until 60 items are done (s3 b1); read off 50 % and 85 % (s3 b2);
//     Vacanti and Magennis, only if the way of working stays the same (s3 b3)
//   t4 NoEstimates, around 2012, and its critics (s4 b1, b2); Goodhart's law and serving the measure (s4 b3, b4)
//   t5 for you: ranges from the team's own data (s4 b5); the questions for a steering committee (s4 b6)
//   example: the packaging-film maker, 48 items, ten weeks of throughput, 10,000 runs (s5 b1 to b3); the quick sum, the
//     slowest week, the advice of 11 weeks and what to add (s5 b4 to b7)
//
// Facts as the lesson credits them, and no more: the cone of uncertainty is a model from Barry Boehm in 1981, later
// worked out by Steve McConnell; Daniel Vacanti and Troy Magennis made the Monte Carlo forecast popular in agile
// teams; NoEstimates took off around 2012. Every count is the lesson's own and asserted below (60 / 8 = 7.5; 60 / 4 =
// 15; the ten weeks sum to 50, average 5; 48 / 5 = 9.6; 48 / 3 = 16).
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { sayable } from '../_kit/timeline.mjs';
import { k, kitScript, HERE, W, H, lessons, assert, says, sum, throwFails, svgOf, css, BASE_C, TP, BOARD_AT, TABLE_AT, CAL_AT, SPONSOR_AT, MID } from './room.mjs';
import { sizeScenes, setStills, checkSay, pageScript } from './shared.mjs';
import { join } from 'node:path';
import { readFileSync } from 'node:fs';

const ID = 'pm.agile.forecast';
const FC = 'pm.agile.forecast';

// ---------------------------------------------------------------- the model
says(FC, ['De onzekerheidskegel is een model van Barry Boehm uit 1981, later uitgewerkt door Steve McConnell: hoe vroeger in een project, hoe breder de bandbreedte van een schatting',
  'Bij het eerste idee kan het werk ergens tussen 0,25 en 4 keer de schatting uitkomen; die getallen zijn grotendeels ervaringsoordeel, geen harde meting',
  'De kegel smalt alleen als je echt onzekerheid wegneemt, bijvoorbeeld door werkende stukken op te leveren. Tijd laten verstrijken alleen helpt niet',
  'Een probabilistische voorspelling geeft geen datum, maar een kans: “85% kans dat het voor 1 maart af is.” Dat is eerlijker dan één datum, en de opdrachtgever kan zelf kiezen hoeveel zekerheid hij wil',
  'De basis is historische data, vaak de throughput: het aantal items dat het team per week afmaakt. Haalt het team 4 tot 8 items per week en staan er 60 open, dan is dat 60 / 8 = 7,5 tot 60 / 4 = 15 weken',
  'Een Monte Carlo-simulatie maakt dat preciezer. De computer trekt duizenden keren willekeurig weken uit de echte historie, bijvoorbeeld 5, 7, 4, 6, en telt op tot de 60 items af zijn. Zo ontstaan duizenden mogelijke einddata',
  'Daaruit lees je af: in 50% van de runs klaar na zoveel weken, in 85% na zoveel. Daniel Vacanti en Troy Magennis maakten dit populair in agile teams. Het werkt alleen als de manier van werken ongeveer gelijk blijft',
  'NoEstimates is een beweging die rond 2012 op gang kwam: stop met tijd steken in schatten van elk item, knip werk klein en voorspel met het aantal items. Critici zeggen dat je voor investeringsbeslissingen wel een grootte moet weten',
  'Een terugkerend probleem is de wet van Goodhart: zodra een maat een doel wordt, is het geen goede maat meer. Maak je velocity of het aantal punten een doel, dan gaan mensen de maat bedienen in plaats van het werk',
  'Voor jou: dit sluit aan op wat je over schatten met bandbreedtes weet. Het verschil is dat je hier de data van het team zelf gebruikt in plaats van een gevoel',
  '“Op welke data is deze datum gebaseerd?” “Met hoeveel procent zekerheid?” “Wat gebeurt er met de datum als de backlog met 20% groeit?” “Wanneer werken we de voorspelling bij?”',
  'Een team bij een fabrikant van verpakkingsfolie vervangt het oude labelsysteem. De stuurgroep wil een livegangdatum. Nog open: 48 items, allemaal klein, gemiddeld een paar dagen werk',
  'Throughput van de laatste 10 weken, in afgemaakte items per week: 3, 6, 5, 4, 7, 5, 6, 4, 5, 5. Samen 50, gemiddeld 5 per week',
  'Een Monte Carlo-simulatie met 10.000 runs geeft: ongeveer 3 op de 4 runs klaar binnen 10 weken, 98% binnen 11 weken, vrijwel alle binnen 12 weken',
  'Welke datum adviseer je de stuurgroep, en wat zeg je erbij? Controleer eerst of de uitkomst van de simulatie klopt met een snelle eigen som',
  'Snelle som: 48 / 5 = 9,6, dus rond 10 weken bij een gemiddelde week; dat past bij de simulatie, waarin de meeste runs in week 10 klaar zijn. Met de traagste week, 3 items: 48 / 3 = 16 weken, maar alle weken zo traag is onwaarschijnlijk',
  'Binnen 10 weken is maar zo’n 75%, dus voor 85% zekerheid adviseer je 11 weken als toezegging. Tien weken historie is weinig, dus de echte spreiding is waarschijnlijk groter',
  'Zeg erbij: dit geldt voor 48 items; groeit de lijst, dan schuift de datum. We werken de voorspelling elke week bij, zodat jullie een verschuiving vroeg zien']);
says(FC, ['The cone of uncertainty is a model from Barry Boehm in 1981, later worked out by Steve McConnell', 'Daniel Vacanti and Troy Magennis made this popular in agile teams',
  'A team at a packaging-film manufacturer is replacing the old labelling system'], 'en');
assert(lessons.nl.get(FC).terms.map((t) => t.term).join() === 'Onzekerheidskegel,Probabilistische voorspelling,Monte Carlo-simulatie,NoEstimates,Wet van Goodhart', 'the five terms of forecast (nl)');
assert(lessons.en.get(FC).terms.map((t) => t.term).join() === 'Cone of uncertainty,Probabilistic forecast,Monte Carlo simulation,NoEstimates,Goodhart’s law', 'the five terms of forecast (en)');
for (const lang of ['nl', 'en']) {
  const f = lessons[lang].get(FC).film;
  assert(!f || f === ID, `${FC} (${lang}) has film ${f}: never overwrite another film`);
}
assert(60 / 8 === 7.5 && 60 / 4 === 15, '60 / 8 = 7.5 and 60 / 4 = 15 weeks');
assert(TP.length === 10 && sum(TP) === 50 && sum(TP) / TP.length === 5, 'ten weeks, together 50, on average 5');
assert(48 / 5 === 9.6 && Math.min(...TP) === 3 && 48 / 3 === 16, '48 / 5 = 9.6; the slowest week 3; 48 / 3 = 16');
throwFails();

// ---------------------------------------------------------------- the panel, the strip and the cameras
const CUES = ['cone', 'range', 'narrow',
  'prob', 'honest', 'tp', 'calc',
  'mc', 'read', 'vac',
  'noest', 'critic', 'good', 'serve', 'you', 'askf',
  'film', 'hist', 'sim', 'sum', 'slow', 'advise', 'add'];
const SPARTS = ['sCone', 'sNarrow', 'sDate', 'sRange', 'sHist', 'sP50', 'sP85', 'sRow', 'sGood', 'sAsk', 'sTp', 'sCum'];
const svg = svgOf({ cues: CUES, sparts: SPARTS, id: 'fc' });
const CAM = [
  { from: MID, to: [BOARD_AT[0], BOARD_AT[1] + 30, 1.08] },
  { from: [CAL_AT[0] + 30, CAL_AT[1], 1.04], to: [SPONSOR_AT[0], SPONSOR_AT[1], 1.08] },
  { from: MID, to: [TABLE_AT[0], TABLE_AT[1], 1.12] },
  { from: [BOARD_AT[0], BOARD_AT[1] + 20, 1.06], to: MID },
  { from: [TABLE_AT[0], TABLE_AT[1], 1.06], to: [CAL_AT[0] + 30, CAL_AT[1], 1.08] },
];
const C = { ...BASE_C, CUES, SPARTS, CAM_N: CAM.length };

// ---------------------------------------------------------------- the film
const sc = (id, level, title, beats) => ({ id, lesson: FC, level, still: 0.9, title, beats });
const spec = {
  id: ID,
  title: { nl: 'Voorspellen zonder schijnzekerheid', en: 'Forecasting without false certainty' },
  lessons: [FC],
  strictFocus: true,
  checkScope: {
    scenes: ['s1', 's2', 's3', 's4', 's5'],
    stageFns: ['s1', 's2', 's3', 's4', 's5', 'coneSvg', 'narrowSvg', 'dateSvg', 'rangeSvg', 'histSvg', 'tpSvg', 'cumSvg', 'strip', 'render'],
  },
  scenes: [
    sc('s1', 4, { nl: 'De onzekerheidskegel', en: 'The cone of uncertainty' }, [
      { nl: '{t:Onzekerheidskegel|Onzekerheidskegel} (Boehm, 1981): hoe vroeger in een project, hoe breder de bandbreedte.', en: '{t:Cone of uncertainty|Cone of uncertainty} (Boehm, 1981): the earlier in a project, the wider the range.', cue: { Onzekerheidskegel: 'cone' }, focus: ['cone', 'sCone'], points: ['t1.1'] },
      { nl: 'Bij het eerste idee: {n:0.25} tot {n:4} keer de schatting. Grotendeels ervaringsoordeel, geen harde meting.', en: 'At the initial idea: {n:0.25} to {n:4} times the estimate. Largely expert judgement, not hard measurement.', focus: ['range', 'sCone'], points: ['t1.1'] },
      { nl: 'De kegel smalt alleen als je onzekerheid wegneemt, zoals met werkende stukken. Tijd alleen helpt niet.', en: 'The cone only narrows if you remove uncertainty, such as with working pieces. Time alone does not help.', focus: ['narrow', 'sNarrow', 'team'], points: ['t1.2'] },
    ]),
    sc('s2', 4, { nl: 'Een kans, geen datum', en: 'A probability, not a date' }, [
      { nl: 'Een {t:Probabilistische voorspelling|probabilistische voorspelling}: {n:85}% kans dat het voor {n:1} maart af is.', en: 'A {t:Probabilistic forecast|probabilistic forecast}: an {n:85}% chance it is done before {n:1} March.', cue: { 'Probabilistische voorspelling': 'prob' }, focus: ['prob', 'sDate'], points: ['t2.1'] },
      { nl: 'Eerlijker dan één datum: de opdrachtgever kiest zelf hoeveel zekerheid hij wil.', en: 'More honest than one date: the sponsor chooses how much certainty he wants.', focus: ['honest', 'sponsor'], points: ['t2.1'] },
      { nl: 'De basis: historische data, vaak de throughput, het aantal items dat het team per week afmaakt.', en: 'The basis: historical data, often the throughput, the number of items the team finishes per week.', focus: ['tp', 'notes', 'weeks'], points: ['t2.2'] },
      { nl: '{n:4} tot {n:8} items per week, {n:60} open: {n:60} / {n:8} = {n:7.5} tot {n:60} / {n:4} = {n:15} weken.', en: '{n:4} to {n:8} items a week, {n:60} open: {n:60} / {n:8} = {n:7.5} to {n:60} / {n:4} = {n:15} weeks.', focus: ['calc', 'sRange'], points: ['t2.2'] },
    ]),
    sc('s3', 4, { nl: 'Monte Carlo', en: 'Monte Carlo' }, [
      { nl: 'Een {t:Monte Carlo-simulatie|Monte Carlo-simulatie} trekt duizenden keren weken uit de historie, tot {n:60} af.', en: 'A {t:Monte Carlo simulation|Monte Carlo simulation} draws weeks from the history, thousands of times, until {n:60} are done.', cue: { 'Monte Carlo-simulatie': 'mc' }, focus: ['mc', 'laptop', 'sHist'], points: ['t3.1'] },
      { nl: 'Duizenden einddata: in {n:50}% van de runs klaar na zoveel weken, in {n:85}% na zoveel.', en: 'Thousands of end dates: done after so many weeks in {n:50}% of runs, after so many in {n:85}%.', focus: ['read', 'sP50', 'sP85'], points: ['t3.2'] },
      { nl: 'Daniel Vacanti en Troy Magennis maakten dit populair. Werkt alleen bij een ongeveer gelijke manier van werken.', en: 'Daniel Vacanti and Troy Magennis made this popular. Only works if the way of working stays roughly the same.', focus: ['vac', 'team'], points: ['t3.2'] },
    ]),
    sc('s4', 4, { nl: 'NoEstimates en Goodhart', en: 'NoEstimates and Goodhart' }, [
      { nl: '{t:NoEstimates|NoEstimates}, rond 2012: niet elk item schatten, werk klein knippen, voorspellen met het aantal.', en: '{t:NoEstimates|NoEstimates}, around 2012: don’t estimate each item, cut work small, forecast with the count.', cue: { NoEstimates: 'noest' }, focus: ['noest', 'sRow'], points: ['t4.1'] },
      { nl: 'Critici: voor investeringsbeslissingen moet je wel een grootte weten.', en: 'Critics: for investment decisions you do need to know a size.', focus: ['critic', 'sponsor'], points: ['t4.1'] },
      { nl: 'De {t:Wet van Goodhart|wet van Goodhart}: zodra een maat een doel wordt, is het geen goede maat meer.', en: '{t:Goodhart’s law|Goodhart’s law}: when a measure becomes a target, it ceases to be a good measure.', cue: { 'Wet van Goodhart': 'good' }, focus: ['good', 'sGood'], points: ['t4.2'] },
      { nl: 'Velocity of punten als doel: mensen bedienen de maat in plaats van het werk.', en: 'Velocity or points as a target: people serve the measure instead of the work.', focus: ['serve', 'sGood', 'team'], points: ['t4.2'] },
      { nl: 'Voor jou: bandbreedtes, maar uit de data van het team zelf in plaats van een gevoel.', en: 'For you: ranges again, but from the team’s own data instead of a feeling.', focus: ['you', 'jij'], points: ['t5.1'] },
      { nl: 'Vraag: op welke data? Hoeveel procent zekerheid? En als de backlog {n:20}% groeit? Wanneer bijwerken?', en: 'Ask: what data? What percentage of certainty? And if the backlog grows {n:20}%? When do we update?', focus: ['askf', 'sAsk', 'sponsor'], points: ['t5.2'] },
    ]),
    sc('s5', 4, { nl: 'Voorbeeld: een livegangdatum', en: 'Example: a go-live date' }, [
      { nl: 'Verpakkingsfolie, nieuw labelsysteem: nog {n:48} kleine items open. De stuurgroep wil een livegangdatum.', en: 'Packaging film, new labelling system: {n:48} small items open. The steering committee wants a date.', focus: ['film', 'notes', 'sponsor'], points: ['ex.text.1'] },
      { nl: 'Throughput van de laatste {n:10} weken: samen {n:50}, gemiddeld {n:5} per week.', en: 'Throughput over the last {n:10} weeks: total {n:50}, average {n:5} a week.', focus: ['hist', 'sTp', 'weeks'], points: ['ex.text.2'] },
      { nl: 'Simulatie, {n:10000} runs: {n:3} op de {n:4} binnen {n:10} weken, {n:98}% binnen {n:11}, vrijwel alle binnen {n:12}.', en: 'Simulation, {n:10000} runs: {n:3} in {n:4} within {n:10} weeks, {n:98}% within {n:11}, practically all within {n:12}.', focus: ['sim', 'sCum', 'laptop'], points: ['ex.text.3'] },
      { nl: 'Welke datum adviseer je? Eerst een snelle som: {n:48} / {n:5} = {n:9.6}, rond {n:10} weken.', en: 'Which date do you advise? First a quick sum: {n:48} / {n:5} = {n:9.6}, about {n:10} weeks.', focus: ['sum', 'sCum'], points: ['ex.ask', 'ex.reveal.1'] },
      { nl: 'Traagste week, {n:3} items: {n:48} / {n:3} = {n:16} weken. Alle weken zo traag is onwaarschijnlijk.', en: 'Slowest week, {n:3} items: {n:48} / {n:3} = {n:16} weeks. Every week that slow is unlikely.', focus: ['slow', 'sTp'], points: ['ex.reveal.1'] },
      { nl: 'Binnen {n:10} weken is maar zo’n {n:75}%. Voor {n:85}% zekerheid: {n:11} weken als toezegging.', en: 'Within {n:10} weeks is only about {n:75}%. For {n:85}% certainty: {n:11} weeks as the commitment.', focus: ['advise', 'sCum', 'sponsor'], points: ['ex.reveal.1'] },
      { nl: 'Zeg erbij: weinig historie, en dit geldt voor {n:48} items. Groeit de lijst, dan schuift de datum.', en: 'Add: little history, and this holds for {n:48} items. If the list grows, the date moves.', focus: ['add', 'weeks', 'jij'], points: ['ex.reveal.1'] },
    ]),
  ],
  skip: [],
};

// ---------------------------------------------------------------- the narration
// What the voice says, per scene and beat: no symbol the voice would read aloud, no spoken parenthesis or quote,
// no digits, no spoken arithmetic (the sums stay on the captions and the cards), few colons and comma lists. Dutch
// checked with espeak-ng phonemes through Piper's own bridge, English with en_GB-alan. Written around because
// espeak-ng misreads it: "Eén" at a sentence start (written Één).
const SAY = [
  [ // s1 the cone of uncertainty
    { nl: 'De {t:Onzekerheidskegel|onzekerheidskegel} is een model van Barry Boehm uit negentienhonderdeenentachtig, later uitgewerkt door Steve McConnell. Hoe vroeger in een project, hoe breder de bandbreedte.',
      en: 'The {t:Cone of uncertainty|cone of uncertainty} is a model from Barry Boehm in nineteen eighty-one, later worked out by Steve McConnell. The earlier in a project, the wider the range.' },
    { nl: 'Bij het eerste idee ligt het tussen nul komma vijfentwintig en vier keer de schatting. Grotendeels ervaringsoordeel, geen harde meting.',
      en: 'At the initial idea it lands at zero point two five to four times the estimate. Largely expert judgement, not hard measurement.' },
    { nl: 'De kegel smalt alleen als je echt onzekerheid wegneemt, zoals met werkende stukken. Tijd alleen helpt niet.',
      en: 'The cone only narrows if you really remove uncertainty, say with working pieces. Time alone doesn\'t help.' },
  ],
  [ // s2 a probability; throughput; the range
    { nl: 'Een {t:Probabilistische voorspelling|probabilistische voorspelling} geeft geen datum maar een kans, zoals vijfentachtig procent kans dat het voor één maart af is.',
      en: 'A {t:Probabilistic forecast|probabilistic forecast} gives not a date but a probability, say an eighty-five percent chance it is done before the first of March.' },
    { nl: 'Dat is eerlijker, en de opdrachtgever kiest zelf hoeveel zekerheid hij wil.',
      en: 'That\'s more honest, and the sponsor chooses how much certainty he wants.' },
    { nl: 'De basis is historische data, vaak de throughput, de items die het team per week afmaakt.',
      en: 'The basis is historical data, often the throughput, the items the team finishes per week.' },
    { nl: 'Vier tot acht per week bij zestig open geeft zevenenhalf tot vijftien weken.',
      en: 'Four to eight a week with sixty open gives seven and a half to fifteen weeks.' },
  ],
  [ // s3 the Monte Carlo simulation
    { nl: 'Een {t:Monte Carlo-simulatie|Monte Carlo-simulatie} trekt duizenden keren willekeurig weken uit de echte historie, tot zestig items af zijn.',
      en: 'A {t:Monte Carlo simulation|Monte Carlo simulation} draws random weeks from the real history thousands of times, until sixty items are done.' },
    { nl: 'Zo ontstaan duizenden einddata. Je leest af wanneer vijftig procent van de runs klaar is, en wanneer vijfentachtig.',
      en: 'That gives thousands of end dates. You read off when fifty percent of runs are done, and when eighty-five.' },
    { nl: 'Daniel Vacanti en Troy Magennis maakten dit populair in agile teams. Het werkt alleen als de manier van werken ongeveer gelijk blijft.',
      en: 'Daniel Vacanti and Troy Magennis made this popular in agile teams. It only works if the way of working stays roughly the same.' },
  ],
  [ // s4 NoEstimates; Goodhart's law; for you; the questions
    { nl: '{t:NoEstimates|NoEstimates} kwam rond tweeduizend twaalf op gang. Stop met schatten per item, knip werk klein en voorspel met het aantal items.',
      en: '{t:NoEstimates|NoEstimates} took off around twenty twelve. Stop estimating each item, cut work small and forecast by counting items.' },
    { nl: 'Critici zeggen dat je voor investeringsbeslissingen wel een grootte moet weten.',
      en: 'Critics say you need a size for investment decisions.' },
    { nl: 'Een terugkerend probleem is de {t:Wet van Goodhart|wet van Goodhart}. Zodra een maat een doel wordt, is het geen goede maat meer.',
      en: 'A recurring problem is {t:Goodhart’s law|Goodhart\'s law}. When a measure becomes a target, it ceases to be a good measure.' },
    { nl: 'Maak je velocity of punten een doel, dan bedienen mensen de maat in plaats van het werk.',
      en: 'Make velocity or points a target, and people serve the measure instead of the work.' },
    { nl: 'Bandbreedten ken je al van schatten. Het verschil is dat de data hier van het team zelf komt, niet van gevoel.',
      en: 'You know ranges from estimating. The difference is that here the data comes from the team itself, not from a feeling.' },
    { nl: 'Vraag in de stuurgroep op welke data de datum rust en hoe zeker hij is. En wat doet twintig procent meer backlog?',
      en: 'In the steering committee, ask what data the date rests on and how certain it is. And what does twenty percent more backlog do?' },
  ],
  [ // s5 the packaging-film maker's go-live date
    { nl: 'Een team bij een maker van verpakkingsfolie vervangt het labelsysteem. Nog achtenveertig kleine items staan open, en de stuurgroep wil een livegangdatum.',
      en: 'A team at a packaging-film maker replaces the labelling system. Forty-eight small items are open, and the steering committee wants a go-live date.' },
    { nl: 'In tien weken maakte het team vijftig items af, gemiddeld vijf per week.',
      en: 'In ten weeks the team finished fifty items, five a week on average.' },
    { nl: 'Tienduizend runs geven drie op de vier klaar binnen tien weken en achtennegentig procent binnen elf. Vrijwel alle binnen twaalf.',
      en: 'Ten thousand runs give three in four done within ten weeks and ninety-eight percent within eleven. Practically all within twelve.' },
    { nl: 'Welke datum adviseer je? Eerst een snelle controle. Bij gemiddeld vijf per week zijn achtenveertig items rond tien weken werk, zoals de simulatie.',
      en: 'Which date do you advise? First a quick check. At five a week on average, forty-eight items are about ten weeks of work, matching the simulation.' },
    { nl: 'In de traagste week komen er maar drie af, dat geeft zestien weken. Maar alle weken zo traag is onwaarschijnlijk.',
      en: 'In the slowest week only three get done, which gives sixteen weeks. But every week that slow is unlikely.' },
    { nl: 'Binnen tien weken is maar zo\'n vijfenzeventig procent. Voor vijfentachtig procent zekerheid adviseer je elf weken als toezegging.',
      en: 'Within ten weeks is only about seventy-five percent. For eighty-five percent certainty, advise eleven weeks as the commitment.' },
    { nl: 'Zeg erbij dat tien weken historie weinig is, dus de spreiding is waarschijnlijk groter. Groeit de lijst, dan schuift de datum. Die werken we elke week bij.',
      en: 'Add that ten weeks is little history, so the spread is probably wider. If the list grows, the date moves. We update it weekly.' },
  ],
];
spec.scenes.forEach((s, si) => {
  if (!SAY[si] || SAY[si].length !== s.beats.length) throw new Error(`narration: scene ${si + 1} needs ${s.beats.length} lines`);
  s.beats.forEach((b, bi) => { b.say = SAY[si][bi]; });
});
checkSay(SAY, {
  nl: /\b(onzekerheidskegel|Boehm|Steve|McConnell|Troy|Magennis|NoEstimates|backlog|verpakkingsfolie|labelsysteem|Eén|flow)\b/,
  en: /\b(Boehm|Vacanti|Magennis)\b/,
});
sizeScenes(spec, SAY, 300);
setStills(spec, lessons);

// ---------------------------------------------------------------- page
const script = pageScript({
  here: HERE, kitScript, ownStage: join(HERE, 'stage.js'),
  preamble: `const C = ${JSON.stringify(C)};\nconst CAM = ${JSON.stringify(CAM)};\nconst W = ${W}, H = ${H};\n`,
});
const label = {
  nl: 'Een teamruimte. Aan de achterwand een bord met vier kolommen vol kaartjes: de open items en het werk onderweg; ernaast een klok. Op de zijwand een strook van twaalf weken. Op tafel een laptop voor de simulatie. Jij, de adviseur in petrol, staat bij het bord; twee teamleden, en de sponsor aan het eind van de tafel. Rechts een paneel met per scène een kaart, gemarkeerd als schema of voorbeeld. Onderaan per scène een grafiek: de onzekerheidskegel, de kans op een einddatum, de bandbreedte in weken, het histogram van de runs, de stappen van NoEstimates en Goodhart, de throughput per week en het deel van de runs dat klaar is.',
  en: 'A team room. On the back wall a board with four columns of notes: the open items and the work under way; beside it a clock. On the side wall a strip of twelve weeks. On the table a laptop for the simulation. You, the consultant in petrol, stand at the board; two team members, and the sponsor at the end of the table. At the right a panel with one card per scene, marked as diagram or example. Along the bottom a chart per scene: the cone of uncertainty, the chance of an end date, the range in weeks, the histogram of runs, the steps of NoEstimates and Goodhart, the throughput per week and the share of runs that are done.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
  const words = (lang) => data.scenes.reduce((a, s) => a + s.beats.reduce((n, b) => n + b.voice[lang].split(/\s+/).filter(Boolean).length, 0), 0);
  console.log(`narration words: nl ${words('nl')}, en ${words('en')}`);
  const sizes = new Set([...`${svg}\n${readFileSync(join(HERE, 'stage.js'), 'utf8')}\n${readFileSync(join(HERE, 'stage-lib.js'), 'utf8')}`.matchAll(/font-size="(\d+)"/g)].map((m) => Number(m[1])));
  if ([...sizes].some((s) => s < 22)) throw new Error(`stage text under 22 units: ${[...sizes].join(', ')}`);
  console.log(`stage font sizes: ${[...sizes].join(', ')}`);
}
void sayable;
