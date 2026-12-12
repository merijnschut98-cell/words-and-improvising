// Dev tool, not shipped. Builds the lesson film "Van onderstation tot stopcontact / From substation to socket" for the
// lesson eng.gridbasics.path (level 2 of the topic Het net van hoog naar laag of Het elektriciteitsnet). Film split
// (11 Dec 2026): the old film carried four scenes on the levels lesson that no longer shows it. The lesson keeps the id
// and the film now only holds its own scenes: a short opening on the journey of a house in Tilburg, the substation, the
// ring with its normally open point and a cable fault, the distribution substation with the homes one transformer feeds,
// the line up to the meter and what you see in the field. The model of the grid and the stage library are in this folder
// (room.mjs, stage-lib.js); scenes.mjs holds the old scenes.
//
//   node films/eng.gridbasics.path/build.mjs            build the page
//   node films/eng.gridbasics.path/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridbasics.path.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, PATH } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: PATH, level: 2, still: 0.5, title: { nl: 'De reis van een huis in Tilburg', en: 'The journey of a house in Tilburg' },
  beats: [{
    nl: 'Een huis in Tilburg: van hoogspanningslijn tot meter.', en: 'A house in Tilburg: from high-voltage line to meter.', focus: ['tower'],
    say: {
      nl: 'Een huis in Tilburg krijgt stroom na een hele reis. Die begint bij de hoogspanningslijn, loopt via een onderstation en een ring van netstations, en eindigt bij de meter.',
      en: 'A house in Tilburg gets its power after a long journey. It starts at the high-voltage line, runs through a substation and a ring of distribution substations, and ends at the meter.' },
  }],
};
const gapHomes = {
  nl: 'Planners rekenen met {n:2} kVA piek per woning: een trafo van {n:630} kVA voedt ruwweg {n:300} woningen.',
  en: 'Planners count {n:2} kVA peak per home: a {n:630} kVA transformer feeds roughly {n:300} homes.', focus: ['trafo'], points: ['t4.1'],
  say: {
    nl: 'Planners rekenen met zo’n {n:2} kilovoltampère piekbelasting per woning. Een transformator van {n:630} kilovoltampère voedt dus ruwweg {n:300} woningen, nog zonder marge voor groei.',
    en: 'Planners count about {n:2} kilovolt amperes of peak load per home. So a {n:630} kilovolt ampere transformer feeds roughly {n:300} homes, still without margin for growth.' },
};
const gapPeak = {
  nl: 'Warmtepompen en auto’s verhogen die piek: netstations zijn vaak een knelpunt.',
  en: 'Heat pumps and cars raise that peak: distribution substations are often a bottleneck.', focus: ['trafo'], points: ['t4.2'],
  say: {
    nl: 'Warmtepompen en elektrische auto’s verhogen die piek. Daarom zijn netstations vaak een knelpunt.',
    en: 'Heat pumps and electric cars raise that peak. That is why distribution substations are often a bottleneck.' },
};
const spec = {
  id: PATH,
  title: { nl: 'Van onderstation tot stopcontact', en: 'From substation to socket' },
  lessons: [PATH],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: [] },
  scenes: [
    opening,
    scene(4, PATH, 2, {
      0: { points: ['t1.1', 'ex.text.1'] }, 1: { points: ['t1.1', 'ex.text.1'] }, 2: { points: ['t1.1'] }, 3: { points: ['t1.2'] }, 4: { points: ['t1.2'] },
    }, [], null, 's2'),
    scene(5, PATH, 2, {
      0: { points: ['t2.1', 'ex.text.1'] }, 1: { points: ['t2.1'] }, 2: { points: ['t2.1'] }, 3: { points: ['t2.2', 'ex.text.3'] }, 4: { points: ['t2.2', 'ex.text.3'] },
    }, [], null, 's3'),
    scene(6, PATH, 2, {
      0: { points: ['t3.1', 'ex.text.2'] }, 1: { points: ['t3.1'] }, 2: { points: ['t3.1', 'ex.text.2'] }, 3: { points: ['t3.1', 'ex.text.2'] }, 4: { points: ['t3.2'] },
    }, [{ at: 5, beat: gapHomes }, { at: 6, beat: gapPeak }], null, 's4'),
    scene(7, PATH, 2, { 0: { points: ['t5.1', 'ex.text.2'] }, 1: { points: ['t5.1', 'ex.text.2'] }, 2: { points: ['t5.2'] } }, [], null, 's5'),
    scene(8, PATH, 2, { 0: { points: ['t6.1'] }, 1: { points: ['t6.1'] }, 2: { points: ['t6.1'] }, 3: { points: ['t6.2'] } }, [], null, 's6'),
  ],
  skip: [],
};
const label = {
  nl: 'Een maquette van het net van mast tot meterkast: links een vakwerkmast met een hoogspanningslijn van TenneT naar een portaal in een omheind onderstation, een gespannen rail naar een tweede portaal en afgaande draden naar de doorvoeren van twee vermogenstransformatoren in olieopvangbakken met een brandmuur ertussen, kabelgoten naar de middenspanningsinstallatie en de rail op isolatoren. Vanuit de installatie loopt een middenspanningsringkabel langs de stoep naar een netstation met open deuren, met een ringkabelinstallatie, een transformator en een laagspanningsrek, en verder naar het volgende station; vanuit het netstation voedt een laagspanningskabel drie rijtjeshuizen met zonnepanelen en meterkasten. Kaarten tonen de grens in het onderstation, de ring met het normaal openpunt en een kabelfout, het netstation van binnen en een MS-ruimte, de woningen die één transformator voedt, de huisaansluiting met de hoofdzekering en de meter, en herstel met de hand of op afstand.',
  en: 'A model of the grid from tower to meter cupboard: on the left a lattice tower with a TenneT high-voltage line to a gantry in a fenced substation, a strung bus to a second gantry and droppers to the bushings of two power transformers in oil bunds with a fire wall between them, cable trenches to the medium-voltage switchgear and the busbar on insulators. From the switchgear a medium-voltage ring cable runs along the pavement to a distribution substation with open doors, holding a ring main unit, a transformer and a low-voltage rack, and on to the next station; from the distribution substation a low-voltage cable feeds three terraced houses with solar panels and meter boxes. Cards show the boundary in the substation, the ring with its normally open point and a cable fault, the inside of the distribution substation and an MV room, the homes one transformer feeds, the house connection with the main fuse and the meter, and restoring by hand or remotely.',
};
await buildFilm(spec, { cams: [CAM[0], CAM[4], CAM[5], CAM[6], CAM[7], CAM[8]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
