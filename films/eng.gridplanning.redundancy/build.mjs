// Dev tool, not shipped. Builds the lesson film "Als er iets uitvalt: N-1 / When something fails: N-1" for the lesson
// eng.gridplanning.redundancy (level 3 of the topic Netontwerp en redundantie of Netplanning en de energietransitie).
// Film split (11 Dec 2026): the old film (id eng.gridplanning.loadflow) served two lessons; this lesson now has its own
// film: a short opening, the old scenes on N-1, firm capacity, the emergency lane and the example of 46 MVA on 40, and
// the points the old scenes left to the reading. Its sister is films/eng.gridplanning.loadflow. The street, the
// substation and the stage library are shared with it (room.mjs, stage-lib.js).
//
//   node films/eng.gridplanning.redundancy/build.mjs            build the page
//   node films/eng.gridplanning.redundancy/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridplanning.redundancy.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM, cam, MID, SUB_C } from '../eng.gridplanning.loadflow/room.mjs';
import { scene, RED } from '../eng.gridplanning.loadflow/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: RED, level: 3, still: 0.5, title: { nl: 'Wat als er iets uitvalt?', en: 'What if something fails?' },
  beats: [{
    nl: 'Een onderstation heeft twee trafo’s. Wat als er één uitvalt?', en: 'A substation has two transformers. What if one fails?', focus: ['t1', 't2'],
    say: {
      nl: 'Een onderstation heeft meestal twee transformatoren. Wat gebeurt er met het net als er één uitvalt, en hoeveel capaciteit heb je dan nog? Daar gaat het om bij N-1.',
      en: 'A substation usually has two transformers. What happens to the grid when one of them fails, and how much capacity is left? That is what N-1 is about.' },
  }],
};
const spec = {
  id: RED,
  title: { nl: 'Als er iets uitvalt: N-1', en: 'When something fails: N-1' },
  lessons: [RED],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    opening,
    scene(5, RED, 3, {
      0: { points: ['t1.1'], say: {
        nl: 'N-1 betekent dat het net blijft leveren als één willekeurig component uitvalt. N is alles in bedrijf, min één de zwaarste enkele uitval.',
        en: 'N minus one means the grid keeps supplying when any single component fails. N is everything in service, minus one the worst single outage.' } },
      1: { points: ['t1.1'], say: {
        nl: 'Dat kan een trafo zijn, een kabel of een lijn. Ook de {t:Rail|rail}, de dikke geleider waar alle in- en uitgaande circuits op aansluiten.',
        en: 'That can be a transformer, a cable or a line. Also the {t:Busbar|busbar}, the thick conductor all incoming and outgoing circuits connect to.' } },
      2: { points: ['t1.2'], say: {
        nl: 'Het dekt geen twee storingen tegelijk en geen storing tijdens onderhoud. Dan is er vaak geen reserve, dus plan je onderhoud bij lage belasting.',
        en: 'It does not cover two faults at once, or a fault during maintenance. Then there is often no reserve, so you plan maintenance at low load.' } },
      3: { points: ['t3.1'], say: {
        nl: 'Sinds {n:1} januari 2026 eist de Energiewet die reserve vanaf {n:110} kilovolt, met de trafo’s naar het regionale net. Eén storing mag hooguit een korte onderbreking geven. De oude Netcode stond tot {n:10} minuten en {n:100} megawatt toe, soms tot {n:6} uur.',
        en: 'Since {n:1} January 2026 the Energy Act requires that reserve from {n:110} kilovolts up, with the transformers to the regional grid. One fault may cause a short break at most. The old Grid Code allowed up to {n:10} minutes and {n:100} megawatts, sometimes {n:6} hours.' } },
      4: { points: ['t3.2'] },
    }, [], null, 's2'),
    scene(6, RED, 3, {
      0: { points: ['t2.1'], say: {
        nl: 'Zo’n reserve kost capaciteit. Twee trafo’s van {n:40} megavoltampère geven een {t:Vaste capaciteit|vaste capaciteit} van zo’n {n:40}, geen {n:80}. Dat is wat er overblijft als het grootste component eruit ligt.',
        en: 'Such a reserve costs capacity. Two {n:40} megavolt ampere transformers give a {t:Firm capacity|firm capacity} of about {n:40}, not {n:80}. That is what is left with the largest component out.' } },
      1: { points: ['t2.1', 't2.2'], say: {
        nl: 'Het grootste deel van het jaar staat de helft stil als reserve. Voor een paar kabels geldt hetzelfde, dus het station is half leeg en vol tegelijk.',
        en: 'For most of the year half of it sits idle as reserve. A pair of cables works the same way, so the station is half empty and full at once.' } },
      2: { points: ['t2.2'] },
    }, [], null, 's3'),
    scene(7, RED, 3, {
      0: { points: ['t4.1'] },
      1: { points: ['t4.1'] },
      2: { points: ['t4.2'], say: {
        nl: 'Het contract zegt wie dat risico draagt, en het bedrijfsvoeringscentrum moet binnen minuten terugregelen. Een valkuil is non-firm verkopen zonder ooit te testen of dat lukt.',
        en: 'The contract says who carries that risk, and the control room must curtail within minutes. A pitfall is selling non-firm without ever testing that it works.' } },
      3: { points: ['t5.1', 't5.2'], say: {
        nl: 'Experts twisten of strikte N-1 overal betaalbaar blijft, of dat klanten liever een zeldzame onderbreking nemen dan jaren wachten. Stel twee scherpe vragen. Is deze grens thermisch, of is het de N-1-reserve? En wat als de andere trafo in onderhoud is?',
        en: 'Experts argue whether strict N minus one is affordable everywhere, or whether customers prefer a rare break to years of waiting. Ask two sharp questions. Is this limit thermal, or is it the N minus one reserve? And what if the other transformer is in maintenance?' } },
    }, [], null, 's4'),
    scene(8, RED, 3, {
      0: { points: ['ex.text.1', 'ex.text.2', 'ex.ask'], say: {
        nl: 'Een voorbeeld. Twee trafo’s van {n:40} megavoltampère. De piek is {n:46} en groeit met {n:2} per jaar, en over {n:6} jaar komt er een nieuw station. Er wachten een koelhuis van {n:3} en een batterij van {n:4}. Wat zou jij nu doen?',
        en: 'An example. Two {n:40} megavolt ampere transformers. The peak is {n:46} and grows by {n:2} a year, and a new station is {n:6} years away. A cold store of {n:3} and a battery of {n:4} are waiting. What would you do?' } },
      1: { points: ['ex.reveal.1'], say: {
        nl: 'Het station zit al {n:6} boven N-1. Valt in de piek een trafo uit, dan draagt de andere {n:46}, {n:115} procent. Een paar koude uren kan dat, als je belasting naar buurstations kunt omschakelen.',
        en: 'The station is already {n:6} over N minus one. If a transformer fails at peak, the other carries {n:46}, {n:115} percent. That lasts a few cold hours, if you can switch load to neighbouring stations.' } },
      2: { points: ['ex.reveal.2'], say: {
        nl: 'Nieuwe vaste aanvragen kunnen niet. Maar in normaal bedrijf staat zo’n {n:34} megavoltampère aan trafocapaciteit stil. Bied daarom beide aanvragen non-firm aan, teruggeregeld als een trafo eruit ligt.',
        en: 'New firm requests cannot be met. But in normal operation about {n:34} megavolt amperes of transformer capacity sits idle. So offer both requests non-firm, curtailed when a transformer is out.' } },
      3: { points: ['ex.text.1'], say: {
        nl: 'Let ook op de groei. Over {n:3} jaar is de piek al {n:52}.',
        en: 'Watch the growth too. In {n:3} years the peak is already {n:52}.' } },
    }, [], null, 's5'),
  ],
  skip: [],
};
const label = {
  nl: 'Een maquette van een stuk net: links een onderstation van hoog- naar middenspanning met twee vermogenstransformatoren, T1 en T2, in olieopvangbakken met een brandmuur ertussen, kabelgoten naar de middenspanningsinstallatie en de rail op isolatoren. Een middenspanningsstreng loopt langs de stoep naar een netstation en verder naar een fabriek. Kaarten tonen N-1 op een eenlijnsschema, de vaste capaciteit, de regels per spanningsniveau, de vluchtstrook en het rekenvoorbeeld van 46 MVA op 40.',
  en: 'A model of a piece of grid: on the left a substation from high to medium voltage with two power transformers, T1 and T2, in oil bunds with a fire wall between them, cable trenches to the medium-voltage switchgear and the busbar on insulators. A medium-voltage feeder runs along the pavement to a distribution substation and on to a factory. Cards show N-1 on a one-line diagram, firm capacity, the rules per voltage level, the emergency lane and the example of 46 MVA on 40.',
};
const OPEN_CAM = { from: cam(MID, 650), to: cam(SUB_C, 270, 104), a: 0.25, b: 0.85 };
await buildFilm(spec, { cams: [OPEN_CAM, CAM[5], CAM[6], CAM[7], CAM[8]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
