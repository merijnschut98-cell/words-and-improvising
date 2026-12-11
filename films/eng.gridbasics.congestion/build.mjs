// Dev tool, not shipped. Builds the lesson film "Een vol net / A full grid" for the lesson eng.gridbasics.congestion
// (level 1 of the topic Netcongestie en de energietransitie of Het elektriciteitsnet). Film split (11 Dec 2026): the old
// film carried three scenes on the roles lesson that no longer shows it, and the lesson started at scene 3 (#3). The
// lesson keeps the id and the film now starts at its beginning and only holds its own scenes: a full grid, the waiting
// list, building takes years, only 180 hours, paid to shift and who goes first. The street, the cold store and the stage
// library are in this folder (room.mjs, stage-lib.js); scenes.mjs holds the old scenes.
//
//   node films/eng.gridbasics.congestion/build.mjs            build the page
//   node films/eng.gridbasics.congestion/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridbasics.congestion.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, CONG } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const spec = {
  id: CONG,
  title: { nl: 'Een vol net', en: 'A full grid' },
  lessons: [CONG],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: [] },
  scenes: [
    scene(0, CONG, 1, { 0: { points: ['t1.1'] }, 1: { points: ['t1.1'] }, 2: { points: ['t1.1'] }, 3: { points: ['t1.2'] } }),
    scene(1, CONG, 1, { 0: { points: ['t2.1'] }, 1: { points: ['t2.1'] }, 2: { points: ['t2.2'] }, 3: { points: ['t2.2'] } }),
    scene(2, CONG, 1, { 0: { points: ['t3.1'] }, 1: { points: ['t3.1', 't3.2'] }, 2: { points: ['ex.text.1'] }, 3: { points: ['ex.text.1'] } }),
    scene(3, CONG, 1, { 0: { points: ['t4.1', 'ex.text.2'] }, 1: { points: ['t4.1', 'ex.text.2'] }, 2: { points: ['t4.1'] } }),
    scene(4, CONG, 1, { 0: { points: ['t5.1'] }, 1: { points: ['t5.1'] }, 2: { points: ['ex.text.2'] }, 3: { points: ['t5.2'] }, 4: { points: ['t5.2', 'ex.text.2'] } }),
    scene(5, CONG, 1, { 0: { points: ['t6.1'] }, 1: { points: ['t6.1'] }, 2: { points: ['t6.1'] }, 3: { points: ['t4.2'] } }),
  ],
  skip: [],
};
const label = {
  nl: 'Een straat op een maquette: drie rijtjeshuizen met zonnepanelen en meterkasten, een netstation met open deuren, de transformator en het laagspanningsrek, de straatkabel met moffen en aftakkingen, en aan het eind een koelhuis met een laaddeur en koelunits op het dak. Kaarten tonen de belasting tegen de grens van het net, de wachtrij en een capaciteitskaart, de bouwtijden en het volle onderstation, de belastingduurkromme met 180 uur boven 24 MVA, GOPACS en het schuiven van het koelhuis en de volgorde van voorrang.',
  en: 'A street on a model board: three terraced houses with solar panels and meter boxes, a distribution substation with open doors, its transformer and LV rack, the street cable with joints and branches, and at the end a cold store with a loading door and cooling units on the roof. Cards show the load against the grid limit, the waiting list and a capacity map, the build times and the full substation, the load-duration curve with 180 hours above 24 MVA, GOPACS and the cold store shifting and the priority order.',
};
await buildFilm(spec, { cams: CAM.slice(0, 6), label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
