// Dev tool, not shipped. Builds the lesson film "Station 5 en de mix / Station 5 and the mix" for the lesson eng.lines.mixed
// (level 3 of the topic Varianten of Lijnen en automatisering). Film split (11 Dec 2026): the old film (id
// eng.lines.variants) served four lessons and is retired; this film carries every point of the mixed lesson:
// work content per variant, the weighted average that hides the heavy variant, the cycle that runs over, the sequencing rule, the floater, the pre-assembly, kits and sequenced supply, and the worked example on station 5. It opens in a short scene. Its sisters are films/eng.lines.linechange and films/eng.lines.sequencing; the lesson variants became a text
// lesson. The line and the stage library are in films/eng.lines.variants (room.mjs, stage-lib.js).
//
//   node films/eng.lines.mixed/build.mjs            build the page
//   node films/eng.lines.mixed/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.mixed.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.variants/room.mjs';
import { scene, MXD } from '../eng.lines.variants/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CAMS = [CAM[4], CAM[4], CAM[5]];
const opening = {
  id: 's1', lesson: MXD, level: 3, still: 0.5, title: { nl: 'Een gemengde lijn', en: 'A mixed line' },
  beats: [{
    nl: 'Een lijn bouwt meerdere varianten door elkaar. Past dat bij station 5?', en: 'A line builds several variants mixed. Does that suit station 5?', focus: ['work'],
    say: {
      nl: 'Een lijn die meerdere varianten door elkaar bouwt, heeft per station een andere werkinhoud. We kijken naar station vijf, en naar wat de volgorde ermee doet.',
      en: 'A line that builds several variants mixed has a different work content at each station. We look at station five, and at what the sequence does to it.' },
  }],
};
const spec = {
  id: MXD,
  title: { nl: 'Station 5 en de mix', en: 'Station 5 and the mix' },
  lessons: [MXD],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    opening,
    scene(2, MXD, 3, {
      0: { points: ['t1.1', 't1.2', 'ex.text.1'] },
      1: { points: ['t2.1', 'ex.text.2'], read: { nl: '{n:118} s', en: '{n:118} s' }, say: {
        nl: 'Balanceren is het werk zo verdelen dat elk station net onder de takt van {n:120} seconden zit. Op een gemengde lijn doe je dat op het gewogen gemiddelde. Met aandelen van {n:0.5}, {n:0.3} en {n:0.2} voor {n:100}, {n:120} en {n:160} seconden komt het op {n:118} seconden. Op papier past het.',
        en: 'Balancing is spreading the work so each station sits just under the takt of {n:120} seconds. On a mixed line you do that on the weighted average. With shares of {n:0.5}, {n:0.3} and {n:0.2} for {n:100}, {n:120} and {n:160} seconds it comes to {n:118} seconds. On paper it fits.' } },
      2: { points: ['t3.1', 'ex.reveal.1'] },
      3: { points: ['t3.1', 'ex.reveal.1', 'ex.ask'], say: {
        nl: 'Een kleine geeft maar {n:20} terug. De operator schuift het volgende station in en roept om hulp. Wat zou jij nu doen?',
        en: 'A small one gives back only {n:20}. The operator drifts into the next station and calls for help. What would you do now?' } },
    }, [], null, 's2'),
    scene(3, MXD, 3, {
      0: { points: ['t4.1', 'ex.reveal.2', 't4.2'], say: {
        nl: 'De volgorde telt net zo zwaar als de mix. Een {t:Volgorderegel|volgorderegel} spreidt zware varianten, bijvoorbeeld nooit twee zware achter elkaar. De planner maakt de volgorde met die regels, zodat de lijn elk uur een voorspelbare mix ziet. Na elke grote minstens twee kleine winnen samen {n:40} seconden terug. Planning wil varianten vaak gegroepeerd bouwen, voor materiaal of testen. Vraag waarom ze groepjes vrijgeven.',
        en: 'The order matters as much as the mix. A {t:Sequencing rule|sequencing rule} spreads heavy variants, for example never two heavy ones in a row. The planner builds the sequence with those rules, so the line sees a predictable mix every hour. After every large one at least two small ones win back {n:40} seconds together. Planning often wants to build variants grouped, for material or testing. Ask why they release groups.' } },
      1: { points: ['t3.2'] },
      2: { points: ['t2.2'] },
      3: { points: ['t5.1', 't5.2'], say: {
        nl: 'Voor alle varianten is geen plek aan de lijn. Dus kits, of {t:Aanvoer in volgorde|aanvoer in volgorde}. Onderdelen komen in dezelfde volgorde als de producten. Op de vloer zie je bij elk station een scherm met de volgende variant. De scherpe vraag is dan gebalanceerd bij welke mix.',
        en: 'There is no room at the line for every variant. So kits, or {t:Sequenced supply|sequenced supply}. Parts come in the same order as the products. On the floor you see a screen at each station with the next variant. The sharp question is then balanced at which mix.' } },
    }, [], null, 's3'),
  ],
  skip: [],
};
const label = {
  nl: 'Een montagelijn met vijf stations boven een band met dragers in drie maten, een rek met kits achter station 4 en 5, een voormontagetafel voorin en een vliegende kracht. Per beat licht op wat de tekst noemt: de werkinhoud, de achterstand, de volgorderegel, de vliegende kracht, de voormontage, de aanvoer in volgorde.',
  en: 'An assembly line with five stations over a conveyor with carriers in three sizes, a rack of kits behind stations 4 and 5, a pre-assembly table in front and a floater. Per beat what the text names lights up: the work content, the lag, the sequencing rule, the floater, the sub-assembly, the sequenced supply.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
