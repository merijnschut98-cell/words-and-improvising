// Dev tool, not shipped. Builds the lesson film "Flex: de piek van drie uur / Flex: the three-hour peak" for the lesson
// eng.gridplanning.flex (level 2 of the topic Alternatieven voor netverzwaring of Netplanning en de energietransitie).
// Film split (11 Dec 2026): the old film (this id, "Flex en opslag") served two lessons; the head lesson keeps the id and
// carries every point of the flex lesson: the few hours a feeder is over its limit, congestion management step by step,
// GOPACS with redispatch, curtailment and the congestion service provider, the contracts, the cold store example and the
// limits of flex. Its sister is films/eng.gridplanning.storage. The street, the battery and the stage library are in
// this folder (room.mjs, stage-lib.js); scenes.mjs holds the old scenes the two films pick from.
//
//   node films/eng.gridplanning.flex/build.mjs            build the page
//   node films/eng.gridplanning.flex/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.gridplanning.flex.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, FLEX } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const spec = {
  id: FLEX,
  title: { nl: 'Flex: de piek van drie uur', en: 'Flex: the three-hour peak' },
  lessons: [FLEX],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: [] },
  scenes: [
    scene(0, FLEX, 2, {
      0: { points: ['ex.text.1'] },
      1: { points: ['t1.1'] },
      2: { points: ['t1.2'] },
    }),
    scene(1, FLEX, 2, {
      0: { points: ['t2.1'] },
      1: { points: ['t2.1'] },
      2: { points: ['t2.1'] },
    }),
    scene(2, FLEX, 2, {
      0: { points: ['t2.2'] },
      1: { points: ['t3.1', 't3.2'] },
      2: { points: ['t3.2'] },
    }),
    scene(3, FLEX, 2, {
      0: { points: ['t4.1'] },
      1: { points: ['t4.1', 't4.2'] },
    }),
    scene(4, FLEX, 2, {
      0: { points: ['ex.text.1'] },
      1: { points: ['ex.text.2'] },
      2: { points: ['ex.text.2'] },
      3: { points: ['ex.text.2'] },
    }),
    scene(5, FLEX, 2, {
      0: { points: ['t5.1'] },
      1: { points: ['t5.1'] },
      2: { points: ['t5.1', 't5.2'] },
      3: { points: ['t5.2'] },
    }),
  ],
  skip: [],
};
const label = {
  nl: 'Een maquette van een stuk net: links een onderstation met twee vermogenstransformatoren en de middenspanningsinstallatie. Een middenspanningsstreng loopt langs de stoep naar een netstation en verder naar een koelhuis met koelunits op het dak aan het eind van de straat; vanuit het netstation voedt een laagspanningskabel drie rijtjeshuizen met zonnepanelen, een warmtepomp en een omvormer. Kaarten tonen het dagprofiel van de streng op een winterse werkdag, de stappen van congestiemanagement, GOPACS met redispatch en terugregelen, de contracten, het rekenvoorbeeld van het koelhuis en de grenzen van flex.',
  en: 'A model of a piece of grid: on the left a substation with two power transformers and the medium-voltage switchgear. A medium-voltage feeder runs along the pavement to a distribution substation and on to a cold store with cooling units on its roof at the end of the street; from the distribution substation a low-voltage cable feeds three terraced houses with solar panels, a heat pump and an inverter. Cards show the feeder’s profile on a winter weekday, the steps of congestion management, GOPACS with redispatch and curtailment, the contracts, the cold store example and the limits of flex.',
};
await buildFilm(spec, { cams: CAM.slice(0, 6), label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
