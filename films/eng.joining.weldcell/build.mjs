// Dev tool, not shipped. Builds the lesson film "De lasrobotcel / The welding robot cell" for the lesson
// eng.joining.weldcell (level 1 of the topic Lassen in productie of Lassen en verbinden). Film split (11 Dec 2026): the
// old family film "De lasrobotcel" served four lessons and is split and its page retired (it had no video); this lesson
// gets its own film: what is in the cell, the fixture and the two-station positioner, the worked example of the
// frame cell (6 minutes welding, 4 loading, 0,3 turning), the torch cleaning, the extraction, the safety and what a
// consultant measures. The cell, its cards and the stage library are shared with eng.joining.fixturing
// (../eng.joining.weldcell/room.mjs and stage-lib.js).
//
//   node films/eng.joining.weldcell/build.mjs            build the page
//   node films/eng.joining.weldcell/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.weldcell.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, WIDE, ROBOTV, FEEDV, PENDV, STATV, TABLEV, CLEANV, FUMEV, CURTV, css, stageScriptOf, k, label } from '../eng.joining.weldcell/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const WC = 'eng.joining.weldcell';

const spec = {
  id: WC,
  title: { nl: 'De lasrobotcel', en: 'The welding robot cell' },
  lessons: [WC],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: ['cardsOf', 'cycleSet', 'render'] },
  scenes: [
    {
      id: 's1', lesson: WC, level: 1, still: 0.9, title: { nl: 'Wat er in de cel staat', en: 'What is in the cell' },
      beats: [
        { nl: 'Een lasrobotcel: een afgeschermde ruimte waarin een robot last.', en: 'A robot welding cell: a guarded space in which a robot welds.', focus: ['fence'], points: ['t1.1'],
          say: { nl: 'Dit is een lasrobotcel, een afgeschermde ruimte waarin een robot last.', en: 'This is a robot welding cell, a guarded space in which a robot welds.' } },
        { nl: 'Het hart: een robotarm met zes assen, met een MAG-toorts op de pols.', en: 'At its heart: a six-axis robot arm, with a MAG torch on its wrist.', focus: ['robot', 'torch'], points: ['t1.1'],
          say: { nl: 'Het hart is een robotarm met zes assen, met een MAG-toorts op de pols.', en: 'At its heart is a robot arm with six axes, with a MAG torch on its wrist.' } },
        { nl: 'De stroombron levert de stroom; de draadaanvoer duwt draad van het vat naar de toorts.', en: 'The power source delivers the current; the wire feeder pushes wire from the drum to the torch.', focus: ['feed'], points: ['t1.1'],
          say: { nl: 'Erachter staan de stroombron en het draadaanvoerapparaat. De stroombron levert de lasstroom en het draadaanvoerapparaat duwt de draad van een haspel of vat naar de toorts.', en: 'Behind it stand the power source and the wire feeder. The power source delivers the welding current and the wire feeder pushes the wire from a spool or drum to the torch.' } },
        { nl: 'De robot volgt een programma: punten, met per las de draadsnelheid en lassnelheid.', en: 'The robot follows a program: points, with the wire feed speed and travel speed per weld.', focus: ['pendant', 'prog'], points: ['t1.2'],
          say: { nl: 'De robot volgt een programma. Dat is een reeks punten, met per las de instellingen zoals draadsnelheid en lassnelheid.', en: 'The robot follows a program. That is a series of points, with the settings per weld such as wire feed speed and travel speed.' } },
      ],
    },
    {
      id: 's2', lesson: WC, level: 1, still: 0.9, title: { nl: 'Twee stations', en: 'Two stations' },
      beats: [
        { nl: 'Het werkstuk zit in een {t:Lasmal|lasmal}: aanslagen en klemmen houden elk deel op zijn plek.', en: 'The workpiece sits in a {t:Welding fixture|welding fixture}: stops and clamps hold every part in place.', cue: { Lasmal: 'fixture' }, focus: ['fixture'], points: ['t2.1'],
          say: { nl: 'Het werkstuk zit in een {t:Lasmal|lasmal}, een opspanmal met aanslagen en klemmen die alle delen op de juiste plek houdt.', en: 'The workpiece sits in a {t:Welding fixture|welding fixture}, a clamping jig with stops and clamps that holds all parts in the right place.' } },
        { nl: 'De mal staat op een {t:Positioner|positioner}: een draaitafel, zodat de robot zo vlak mogelijk last.', en: 'The fixture stands on a {t:Positioner|positioner}: a turntable, so the robot welds as flat as possible.', cue: { Positioner: 'positioner' }, focus: ['positioner'], points: ['t2.1'],
          say: { nl: 'De mal staat vaak op een {t:Positioner|positioner}, een draai- of kanteltafel. Die draait het werkstuk zo dat de robot zoveel mogelijk vlak kan lassen, de makkelijkste en snelste positie.', en: 'The fixture often stands on a {t:Positioner|positioner}, a rotating or tilting table. It turns the workpiece so the robot can weld flat as much as possible, the easiest and fastest position.' } },
        { nl: 'Twee stations: de operator laadt de ene kant terwijl de robot op de andere last.', en: 'Two stations: the operator loads one side while the robot welds on the other.', focus: ['positioner', 'fixture'], points: ['t2.2'],
          say: { nl: 'Veel cellen hebben twee stations, een draaitafel met twee kanten. De operator laadt de ene kant terwijl de robot op de andere last.', en: 'Many cells have two stations, a turntable with two sides. The operator loads one side while the robot welds on the other.' } },
        { nl: 'Een cel last frames: {n:6} minuten lassen, {n:4} minuten laden, {n:0.3} minuut de tafel draaien.', en: 'A cell welds frames: {n:6} minutes welding, {n:4} minutes loading, {n:0.3} minutes turning the table.', focus: ['one'], points: ['ex.text.1'],
          say: { nl: 'Neem een cel die frames last voor bedbodems. De robot last {n:6} minuten per frame, de operator heeft {n:4} minuten nodig om te laden, en het draaien van de tafel kost {n:0.3} minuut.', en: 'Take a cell that welds frames for bed bases. The robot welds {n:6} minutes per frame, the operator needs {n:4} minutes to load, and turning the table takes {n:0.3} minutes.' } },
        { nl: 'Eén station: de robot wacht tijdens het laden. {n:10} minuten per frame, {n:6} frames per uur.', en: 'One station: the robot waits while loading. {n:10} minutes per frame, {n:6} frames an hour.', focus: ['one'], points: ['ex.text.2'],
          say: { nl: 'Met één station wacht de robot tijdens het laden. Dat is {n:10} minuten per frame, dus {n:6} frames per uur.', en: 'With one station the robot waits while loading. That is {n:10} minutes per frame, so {n:6} frames an hour.' } },
        { nl: 'Twee stations: laden tijdens het lassen. {n:6.3} minuten per frame, {n:9.5} per uur.', en: 'Two stations: loading while welding. {n:6.3} minutes per frame, {n:9.5} an hour.', focus: ['two'], points: ['ex.text.2'],
          say: { nl: 'Met twee stations laadt de operator terwijl de robot last. Dat is {n:6.3} minuten per frame, en {n:9.5} frames per uur.', en: 'With two stations the operator loads while the robot welds. That is {n:6.3} minutes per frame, and {n:9.5} frames an hour.' } },
        { nl: 'Zo’n {n:59}% meer met dezelfde robot. Duurt laden langer dan lassen, dan wacht de robot.', en: 'About {n:59}% more from the same robot. If loading takes longer than welding, the robot waits.', focus: ['two'], points: ['ex.text.3'],
          say: { nl: 'Dat is zo’n {n:59} procent meer output met dezelfde robot. Duurt het laden langer dan het lassen, dan wacht de robot op de operator en helpt een tweede station niet meer.', en: 'That is about {n:59} percent more output from the same robot. If loading takes longer than welding, the robot waits for the operator and a second station no longer helps.' } },
      ],
    },
    {
      id: 's3', lesson: WC, level: 1, still: 0.9, title: { nl: 'Schoon, afgezogen, veilig', en: 'Clean, extracted, safe' },
      beats: [
        { nl: 'De {t:Toortsreiniging|toortsreiniging} ruimt spatten uit het mondstuk, spuit anti-spat en knipt de draad.', en: 'The {t:Torch cleaning station|torch cleaning station} clears spatter, sprays anti-spatter and cuts the wire.', cue: { Toortsreiniging: 'clean' }, focus: ['clean'], points: ['t3.1'],
          say: { nl: 'Naast de robot staat een {t:Toortsreiniging|toortsreiniging}. Daar laat de robot de spatten uit het gasmondstuk ruimen, anti-spat erop spuiten en de draad op lengte knippen. Zonder die reiniging raakt de gasstroom verstoord en krijg je porositeit, gasbelletjes in de las.', en: 'Next to the robot stands a {t:Torch cleaning station|torch cleaning station}. There the robot has the spatter cleared from the gas nozzle, anti-spatter sprayed on and the wire cut to length. Without that cleaning the gas flow gets disturbed and you get porosity, gas bubbles in the weld.' } },
        { nl: '{t:Afzuiging|Afzuiging} haalt de lasrook weg; schermen houden het uv-licht binnen.', en: '{t:Fume extraction|Fume extraction} removes the fumes; screens keep the UV light in.', cue: { Afzuiging: 'fume' }, focus: ['fume'], points: ['t3.2'],
          say: { nl: 'Lassen geeft rook en fel uv-licht. {t:Afzuiging|Afzuiging} boven de cel of aan de toorts haalt de lasrook weg, en lasgordijnen of dichte panelen houden het licht binnen.', en: 'Welding gives fumes and bright UV light. {t:Fume extraction|Fume extraction} above the cell or at the torch removes the fumes, and welding curtains or solid panels keep the light in.' } },
        { nl: 'Een hek, en bij het laden een {t:Lichtscherm|lichtscherm}: straal onderbroken, dan stopt de beweging.', en: 'A fence, and at loading a {t:Light curtain|light curtain}: break a beam and motion stops.', cue: { Lichtscherm: 'curtain' }, focus: ['fence', 'curtain'], points: ['t4.1'],
          say: { nl: 'Dan de veiligheid. Een hek rond de cel, en deuren met een schakelaar die de robot stopt. Bij het laadstation staat een {t:Lichtscherm|lichtscherm}, een gordijn van onzichtbare lichtstralen. Breekt iemand een straal, dan stopt de beweging aan die kant.', en: 'Then safety. A fence around the cell, and doors with a switch that stops the robot. At the loading station stands a {t:Light curtain|light curtain}, a curtain of invisible light beams. If someone breaks a beam, motion on that side stops.' } },
        { nl: 'Wat een consultant meet: boogtijd, laadtijd, en wie op wie wacht.', en: 'What a consultant measures: arc time, loading time, and who waits for whom.', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Een consultant meet hier drie dingen. Hoeveel van de cyclustijd brandt de boog echt? Hoe lang laadt de operator? En wacht de robot op de mens, of de mens op de robot?', en: 'A consultant measures three things here. How much of the cycle time does the arc really burn? How long does the operator load? And does the robot wait for the human, or the human for the robot?' } },
      ],
    },
  ],
  skip: [],
};

// the scene lengths follow the words: the captions are readable, the narration fits (about 2.7 words a second)
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}

// ---------------------------------------------------------------- cameras: one framing per beat of every scene
const KEYS = [
  [WIDE, ROBOTV, FEEDV, PENDV], // s1: what is in the cell
  [STATV, TABLEV, TABLEV, WIDE, WIDE, WIDE, WIDE], // s2: the fixture, the positioner, two stations, the numbers
  [CLEANV, FUMEV, CURTV, WIDE], // s3: clean, extracted, safe, what a consultant measures
];

const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
