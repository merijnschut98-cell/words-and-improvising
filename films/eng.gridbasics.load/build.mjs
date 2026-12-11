// Dev tool, not shipped. Builds the lesson film "Een avondpiek in de straat / An evening peak in the street" for the lesson
// eng.gridbasics.load (level 2 of the topic Belasting en vermogen of Netbasis). Film split (11 Dec 2026): the old film
// carried four scenes on the basics lesson that no longer shows it, and started at scene 5 (#5). The lesson keeps the id
// and the film now only holds its own scenes: a short opening, kVA and kW, not everyone at once, the cold evening with
// heat pumps and cars, the sunny midday and the inverter, and the sharp question about simultaneity. The street, the
// substation and the stage library are in this folder (room.mjs, stage-lib.js); scenes.mjs holds the old scenes.
//
//   node films/eng.gridbasics.load/build.mjs            build the page
//   node films/eng.gridbasics.load/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridbasics.load.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, LOAD } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: LOAD, level: 2, still: 0.5, title: { nl: 'Een wijk aan één netstation', en: 'A district on one substation' },
  beats: [
    {
      nl: 'Eén netstation voedt een hele wijk.', en: 'One distribution substation feeds a whole district.', focus: ['station', 'houses'],
      say: {
        nl: 'Een netstation voedt een hele wijk. Niet elke woning gebruikt op hetzelfde moment haar maximum.',
        en: 'A distribution substation feeds a whole district. Not every home uses its maximum at the same moment.' },
    },
    {
      nl: 'De transformator moet de drukste avond aankunnen.', en: 'The transformer must handle the busiest evening.', focus: ['trafo'],
      say: {
        nl: 'Toch moet de transformator de drukste avond aankunnen. Hoe bepaal je die?',
        en: 'Still, the transformer must handle the busiest evening. How do you work that out?' },
    },
  ],
};
const spec = {
  id: LOAD,
  title: { nl: 'Een avondpiek in de straat', en: 'An evening peak in the street' },
  lessons: [LOAD],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: [] },
  scenes: [
    opening,
    scene(5, LOAD, 2, { 0: { points: ['t1.1'] }, 1: { points: ['t1.1', 't1.2'] }, 2: { points: ['t1.2'] } }, [], null, 's2'),
    scene(4, LOAD, 2, { 0: { points: ['ex.text.1'] }, 1: { points: ['t2.1'] }, 2: { points: ['t2.2'] }, 3: { points: ['ex.text.1'] } }, [], null, 's3'),
    scene(6, LOAD, 2, { 0: { points: ['t3.1', 'ex.text.2'] }, 1: { points: ['t3.1', 'ex.text.2'] }, 2: { points: ['ex.text.3'] }, 3: { points: ['t3.2', 'ex.text.3'] } }, [], null, 's4'),
    scene(7, LOAD, 2, { 0: { points: ['t4.1'] }, 1: { points: ['t5.1'] }, 2: { points: ['t5.1'] }, 3: { points: ['t5.1', 't5.2'] } }, [], null, 's5'),
    scene(8, LOAD, 2, { 0: { points: ['t6.1'] }, 1: { points: ['t6.1'] }, 2: { points: ['t6.1'] }, 3: { points: ['t6.2'] } }, [], null, 's6'),
  ],
  skip: [],
};
const label = {
  nl: 'Een straat op een maquette: drie rijtjeshuizen met zonnepanelen, meterkasten, een warmtepomp, een omvormer, een auto aan een laadpaal en een lantaarnpaal, en aan het eind een netstation met open deuren, de transformator en het laagspanningsrek. De straatkabel loopt langs de stoep met een aftakking naar elk huis. Kaarten tonen de arbeidsfactor, de 150 woningen van het netstation, de winteravond met warmtepompen en auto’s, de spanning langs de kabel op een zonnige middag en slim laden.',
  en: 'A street on a model board: three terraced houses with solar panels, meter boxes, a heat pump, an inverter, a car at a charge point and a street lamp, and at the end a distribution substation with open doors, its transformer and LV rack. The street cable runs along the pavement with a branch to each house. Cards show the power factor, the 150 homes on the distribution substation, the winter evening with heat pumps and cars, the voltage along the cable at midday on a sunny day, and smart charging.',
};
await buildFilm(spec, { cams: [CAM[4], CAM[5], CAM[4], CAM[6], CAM[7], CAM[8]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
