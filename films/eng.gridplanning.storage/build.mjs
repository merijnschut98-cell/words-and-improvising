// Dev tool, not shipped. Builds the lesson film "De batterij: het net of de markt / The battery: grid or market" for the
// lesson eng.gridplanning.storage (level 3 of the topic Alternatieven voor netverzwaring of Netplanning en de
// energietransitie). Film split (11 Dec 2026): the old film (id eng.gridplanning.flex) served two lessons; this lesson
// now has its own film: a short opening, the old scenes on the battery as tap and tank, the grid or the market and the
// example of the local battery. Its sister is films/eng.gridplanning.flex. The street, the battery and the stage
// library are shared with it (room.mjs, stage-lib.js).
//
//   node films/eng.gridplanning.storage/build.mjs            build the page
//   node films/eng.gridplanning.storage/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridplanning.storage.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM, cam, MID, BESS_C } from '../eng.gridplanning.flex/room.mjs';
import { scene, STO } from '../eng.gridplanning.flex/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: STO, level: 3, still: 0.5, title: { nl: 'Een batterij naast het netstation', en: 'A battery beside the substation' },
  beats: [{
    nl: 'Een batterij laadt nu en ontlaadt later. Wie bepaalt wanneer: het net of de markt?', en: 'A battery charges now and discharges later. Who decides when: the grid or the market?', focus: ['bess', 'station'],
    say: {
      nl: 'Een batterij naast het netstation laadt nu en ontlaadt later, en kan zo een piek opvangen. Maar wie bepaalt wanneer hij laadt, het net of de markt? Dat bepaalt of hij het net echt helpt.',
      en: 'A battery beside the substation charges now and discharges later, and so can absorb a peak. But who decides when it charges, the grid or the market? That decides whether it really helps the grid.' },
  }],
};
const spec = {
  id: STO,
  title: { nl: 'De batterij: het net of de markt', en: 'The battery: grid or market' },
  lessons: [STO],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    opening,
    scene(6, STO, 3, {
      0: { points: ['t1.1'] },
      1: { points: ['t1.1'] },
      2: { points: ['t1.1', 't1.2'] },
      3: { points: ['t2.1'] },
      4: { points: ['t2.2'] },
    }, [], null, 's2'),
    scene(7, STO, 3, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.1', 't3.2'] },
      2: { points: ['t4.1'] },
      3: { points: ['t4.1', 't4.2'] },
      4: { points: ['t5.1'] },
      5: { points: ['t5.2'] },
    }, [], null, 's3'),
    scene(8, STO, 3, {
      0: { points: ['ex.text.1'] },
      1: { points: ['ex.text.2', 'ex.ask'] },
      2: { points: ['ex.text.1', 'ex.reveal.1'] },
      3: { points: ['ex.reveal.1'] },
      4: { points: ['ex.text.2'], say: {
        nl: 'De piek groeit zo’n {n:20} per jaar. Over {n:2} jaar is de overbelasting {n:300} kilowattuur, de hele batterij. Over {n:3} jaar is het {n:360}, en dat is te veel.',
        en: 'The peak grows about {n:20} a year. In {n:2} years the overload is {n:300} kilowatt hours, the whole battery. In {n:3} years it is {n:360}, and that is too much.' } },
      5: { points: ['ex.reveal.2'] },
    }, [], null, 's4'),
  ],
  skip: [],
};
const label = {
  nl: 'Een maquette van een stuk net: een middenspanningsstreng loopt langs de stoep naar een netstation met open deuren. Naast het netstation staat een buurtbatterij: een container met ribbels, dubbele deuren, een klimaatunit en vijf laadlampjes, met een omvormerkast ervoor. Vanuit het netstation voedt een laagspanningskabel drie rijtjeshuizen met zonnepanelen, een warmtepomp en een omvormer. Kaarten tonen de batterij als kraan en tank, waar een batterij helpt, het net of de markt met het jaar van 85 procent, en het rekenvoorbeeld van de buurtbatterij.',
  en: 'A model of a piece of grid: a medium-voltage feeder runs along the pavement to a distribution substation with open doors. Beside the distribution substation stands a local battery: a corrugated container with double doors, a climate unit and five charge lamps, with a power-conversion cabinet in front of it. From the distribution substation a low-voltage cable feeds three terraced houses with solar panels, a heat pump and an inverter. Cards show the battery as tap and tank, where a battery helps, grid or market with the 85 percent year, and the local battery example.',
};
const OPEN_CAM = { from: cam(MID, 650), to: cam(BESS_C, 260, 104), a: 0.25, b: 0.85 };
await buildFilm(spec, { cams: [OPEN_CAM, CAM[6], CAM[7], CAM[8]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
