// Dev tool, not shipped. Builds the lesson film "Heijunka en een vaste volgorde / Heijunka and a fixed sequence" for the lesson eng.lines.sequencing
// (level 4 of the topic Varianten of Lijnen en automatisering). Film split (11 Dec 2026): the old film (id
// eng.lines.variants) served four lessons and is retired; this film carries every point of the sequencing lesson:
// heijunka, its gain and its price, the pattern from a day demand, the heijunka box, the frozen sequence and supply in sequence, the limits of levelling, flexible automation and the questions to ask, and the worked example on the e-bike frames. It opens in a short scene. Its sisters are films/eng.lines.linechange and films/eng.lines.mixed; the lesson variants became a text
// lesson. The line and the stage library are in films/eng.lines.variants (room.mjs, stage-lib.js).
//
//   node films/eng.lines.sequencing/build.mjs            build the page
//   node films/eng.lines.sequencing/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.sequencing.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.variants/room.mjs';
import { scene, SEQ } from '../eng.lines.variants/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CAMS = [CAM[6], CAM[6], CAM[7]];
const opening = {
  id: 's1', lesson: SEQ, level: 4, still: 0.5, title: { nl: 'Egaliseren', en: 'Levelling' },
  beats: [{
    nl: 'Blokken per variant, of een klein patroon dat zich herhaalt?', en: 'Blocks per variant, or a small pattern that repeats?', focus: ['pattern'],
    say: {
      nl: 'Bouw je eerst alle A, dan alle B, dan alle C? Of een klein patroon dat zich herhaalt? We zoeken het patroon voor een lasstation, en kijken wat een vaste volgorde van de lijn vraagt.',
      en: 'Do you build all the A first, then all the B, then all the C? Or a small pattern that repeats? We look for the pattern for a welding station, and look at what a fixed sequence asks of the line.' },
  }],
};
const spec = {
  id: SEQ,
  title: { nl: 'Heijunka en een vaste volgorde', en: 'Heijunka and a fixed sequence' },
  lessons: [SEQ],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    opening,
    scene(4, SEQ, 4, {
      0: { points: ['t1.1'] },
      1: { points: ['t2.1', 'ex.text.1', 'ex.text.2'], read: { nl: '{n:70} s', en: '{n:70} s' }, say: {
        nl: 'Een lijn last frames voor e-bikes in één dienst van {n:420} minuten. De dagvraag is {n:180} A, {n:120} B en {n:60} C, dus de takt is {n:70} seconden. Op het lasstation kost A {n:60} seconden, B {n:70} en C {n:100}. Het gewogen gemiddelde is precies {n:70}. Maar planning bouwt ’s ochtends A, dan B, en aan het eind alle C-frames. De verhouding is {n:3} staat tot {n:2} staat tot {n:1}.',
        en: 'A line welds frames for e-bikes in one shift of {n:420} minutes. Day demand is {n:180} A, {n:120} B and {n:60} C, so the takt is {n:70} seconds. At the welding station A takes {n:60} seconds, B {n:70} and C {n:100}. The weighted average is exactly {n:70}. But planning builds A in the morning, then B, and all the C frames at the end. The ratio is {n:3} to {n:2} to {n:1}.' } },
      2: { points: ['t2.2', 'ex.reveal.1', 'ex.ask'], say: {
        nl: 'Welk patroon stel je voor? A B A C A B, {n:60} keer per dag. Een {t:Heijunka box|heijunka box} legt het vast met kanbankaarten, een vakje per tijdsblok. Een ronde van zes frames bevat {n:420} seconden laswerk, precies zes takten, dus elke ronde eindigt in balans. C kost {n:100} en loopt {n:30} seconden uit, en de A-frames ervoor winnen er elk {n:10} terug.',
        en: 'Which pattern do you propose? A B A C A B, {n:60} times a day. A {t:Heijunka box|heijunka box} fixes it with kanban cards, a slot per time interval. A round of six frames holds {n:420} seconds of welding, exactly six takts, so every round ends in balance. C takes {n:100} and runs {n:30} seconds over, and the A frames before it win back {n:10} each.' } },
      3: { points: ['ex.reveal.2', 't1.2'], read: { nl: '{n:30} min', en: '{n:30} min' }, say: {
        nl: 'Alle C in een blok van {n:60} zet de lasser {n:30} minuten achter, de dagelijkse overuren. Met het patroon blijft dat hooguit {n:30} seconden. De winst is een rustige mix van zwaar en licht werk, een gelijkmatige vraag voor leveranciers en weinig voorraad per variant. De prijs is veel meer wissels, dus het werkt alleen als wisselen weinig kost.',
        en: 'All C in a block of {n:60} puts the welder {n:30} minutes behind, the daily overtime. With the pattern it stays at most {n:30} seconds. The gain is a calm mix of heavy and light work, an even demand for suppliers and little stock per variant. The price is many more changes, so it works only when switching costs little.' } },
    }, [], null, 's2'),
    scene(5, SEQ, 4, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.1', 't3.2'], say: {
        nl: 'Een spoedorder die je erin duwt, breekt de aanvoer en geeft ontbrekende onderdelen. Egaliseren heeft ook grenzen. Waar wisselen echt tijd kost, zoals een kleurwissel in een spuiterij, groeperen fabrieken varianten in kleine blokken.',
        en: 'A rush order pushed in breaks the supply and gives missing parts. Levelling has limits too. Where switching really costs time, like a colour change in a paint shop, plants group variants in small blocks.' } },
      2: { points: ['t4.1'] },
      3: { points: ['t4.2'] },
    }, [], null, 's3'),
  ],
  skip: [],
};
const label = {
  nl: 'Een montagelijn met vijf stations boven een band met dragers, een heijunka-box voorin links, een rek met kits en een rij dragers in een bevroren volgorde. Per beat licht op wat de tekst noemt: het patroon, de heijunka box, de bevroren volgorde, de aanvoer in volgorde, de servo-assen.',
  en: 'An assembly line with five stations over a conveyor with carriers, a heijunka box at the front left, a rack of kits and a row of carriers in a frozen sequence. Per beat what the text names lights up: the pattern, the heijunka box, the frozen sequence, the sequenced supply, the servo axes.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
