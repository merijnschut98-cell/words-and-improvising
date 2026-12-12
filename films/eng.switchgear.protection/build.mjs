// Dev tool, not shipped. Builds the lesson film "Van kortsluiting tot uitschakeling / From short circuit to trip" for the
// lesson eng.switchgear.protection (level 1 of the topic Beveiliging of Schakelinstallaties en beveiliging). Film split
// (11 Dec 2026): the old film (this id) served two lessons; the head lesson keeps the id and carries every point of the
// protection lesson: the three parts of a protection, the relay and its trip, overcurrent in two stages, the worked example
// of the settings, the earth fault and the star point, the digital relay, the settings with an owner and the test sockets.
// Its sister is films/eng.switchgear.selectivity. The substation, the street and the stage library are in this folder
// (room.mjs, stage-lib.js); scenes.mjs holds the old scenes the two films pick from.
//
//   node films/eng.switchgear.protection/build.mjs            build the page
//   node films/eng.switchgear.protection/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.switchgear.protection.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, PRO } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const spec = {
  id: PRO,
  title: { nl: 'Van kortsluiting tot uitschakeling', en: 'From short circuit to trip' },
  lessons: [PRO],
  strictFocus: true,
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6', 's7'], stageFns: [] },
  scenes: [
    scene(0, PRO, 1, { 2: { points: ['t1.1'] } }),
    scene(1, PRO, 1, { 0: { points: ['t1.1'] }, 1: { points: ['t1.1'] }, 2: { points: ['t1.1'] } }),
    scene(2, PRO, 1, { 0: { points: ['t1.2', 't5.1'] }, 1: { points: ['t1.2'] }, 2: { points: ['t4.1', 't5.1', 't5.2'] } }),
    scene(3, PRO, 1, {
      0: { points: ['t2.1'] },
      1: { points: ['t2.1'], cue: null, focus: 'tcc',
        nl: 'De tijd-stroomkarakteristiek: een lage trap met vertraging, een hoge trap direct.', en: 'The time-current curve: a low stage with a delay, a high stage at once.',
        say: {
          nl: 'Een grafiek van hoe snel een beveiliging afschakelt bij elke stroom toont meestal twee trappen. Een lage met vertraging, voor overbelasting en fouten ver weg. En een hoge, direct, voor zware kortsluiting dichtbij.',
          en: 'A graph of how fast a protection trips at each current usually shows two stages. A low one with a delay, for overload and distant faults. And a high one, at once, for heavy faults close by.' } },
      2: { points: ['t2.2'] },
    }),
    scene(4, PRO, 1, { 0: { points: ['ex.text.1'] }, 1: { points: ['ex.text.1'] }, 2: { points: ['ex.text.2'] }, 3: { points: ['ex.text.2'] } }),
    scene(5, PRO, 1, { 0: { points: ['t3.1'] }, 1: { points: ['t3.2'] }, 2: { points: ['t3.2'] } }),
    scene(6, PRO, 1, { 0: { points: ['t4.1'] }, 1: { points: ['t4.2'] }, 2: { points: ['t5.2'] } }),
  ],
  skip: [],
};
const label = {
  nl: 'Een veld in een onderstation met de deur van de kabelruimte open: drie kabels met elk een stroomtransformator, een spanningstransformator, de deur van de vermogensschakelaar met een venster, en het beveiligingsrelais met schermpje, lampjes en testaansluitingen. Een streng loopt in een kabelgoot naar een netstation met een RMU, een transformator en een laagspanningsrek met zes zekeringen. Kaarten tonen de meettransformatoren, het relais, de tijd-stroomkarakteristiek met het voorbeeld, de aardfout en het sterpunt en de instellingen.',
  en: 'A substation feeder panel with its cable compartment door open: three cables each with a current transformer, a voltage transformer, the circuit breaker door with a window, and the protection relay with screen, lamps and test sockets. A feeder runs in a cable trench to a secondary substation with an RMU, a transformer and an LV rack with six fuses. Cards show the measuring transformers, the relay, the time-current curve with the worked example, the earth fault and the star point and the settings.',
};
await buildFilm(spec, { cams: CAM.slice(0, 7), label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
