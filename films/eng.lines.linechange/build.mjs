// Dev tool, not shipped. Builds the lesson film "Omstellen: recept, formaatdelen en SMED / Changeovers: recipe, change parts and SMED" for the lesson eng.lines.linechange
// (level 2 of the topic Varianten of Lijnen en automatisering). Film split (11 Dec 2026): the old film (id
// eng.lines.variants) served four lessons and is retired; this film carries every point of the linechange lesson:
// the recipe as the software half and the change parts as the hardware half, SMED on a filmed changeover with its worked example, and servo axes that make change parts unnecessary. It opens in a short scene. Its sisters are films/eng.lines.mixed and films/eng.lines.sequencing; the lesson variants became a text
// lesson. The line and the stage library are in films/eng.lines.variants (room.mjs, stage-lib.js).
//
//   node films/eng.lines.linechange/build.mjs            build the page
//   node films/eng.lines.linechange/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.linechange.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.variants/room.mjs';
import { scene, LCH } from '../eng.lines.variants/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CAMS = [CAM[2], CAM[2], CAM[3], CAM[7]];
const opening = {
  id: 's1', lesson: LCH, level: 2, still: 0.5, title: { nl: 'Omstellen', en: 'Changing over' },
  beats: [{
    nl: 'Omstellen heeft een software- en een hardwarehelft, en SMED haalt er minuten uit.', en: 'A changeover has a software half and a hardware half, and SMED takes minutes out.', focus: ['hmi'],
    say: {
      nl: 'Een omstelling heeft twee helften, software en hardware. Eerst kijken we wat er in elke helft zit. Daarna halen we met SMED minuten uit een gefilmde omstelling.',
      en: 'A changeover has two halves, software and hardware. First we look at what is in each half. Then we take minutes out of a filmed changeover with SMED.' },
  }],
};
const spec = {
  id: LCH,
  title: { nl: 'Omstellen: recept, formaatdelen en SMED', en: 'Changeovers: recipe, change parts and SMED' },
  lessons: [LCH],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    opening,
    scene(0, LCH, 2, { 0: { points: ['t1.1'] }, 1: { points: ['t1.2'] }, 2: { points: ['t2.1'] }, 3: { points: ['t2.2'], say: {
      nl: 'Goede formaatdelen zijn gemerkt en zitten op paspennen, zodat ze zonder bijstellen goed zitten. Ze gebruiken snelspanners in plaats van bouten. Ze staan klaar op een kar.',
      en: 'Good change parts are marked and sit on locating pins, so they fit without adjusting. They use quick clamps instead of bolts. They wait on a cart.' } } }, [], null, 's2'),
    scene(1, LCH, 2, {
      0: { points: ['ex.text.1'], read: undefined },
      1: { points: ['t3.1'], say: {
        nl: 'Met {t:SMED} splits je {t:Intern werk|intern werk} van {t:Extern werk|extern werk}. Intern werk kan alleen als de lijn stilstaat. Extern werk kan terwijl hij nog draait.',
        en: 'With {t:SMED} you split {t:Internal work|internal work} from {t:External work|external work}. Internal work needs the line stopped. External work can happen while it still runs.' } },
      2: { points: ['t3.2', 'ex.text.2'], say: {
        nl: 'Haal het externe werk uit de stilstand. Zoeken is extern werk, dus zet de delen vóór de stop klaar op de kar. Van de {n:50} minuten gaan de {n:15} minuten zoeken eraf, en er blijven er {n:35} over. De rest stroomlijn je.',
        en: 'Take the external work out of the stop. Searching is external work, so set the parts out on the cart before the stop. Of the {n:50} minutes the {n:15} minutes of searching go, and {n:35} are left. The rest you streamline.' } },
      3: { points: ['ex.text.3', 'ex.text.4'], read: { nl: '{n:70} min per dienst', en: '{n:70} min a shift' } },
    }, [], null, 's3'),
    scene(5, LCH, 2, {
      2: { nl: 'Servo-assen volgen het recept: geen formaatdelen meer.', en: 'Servo axes follow the recipe: no change parts any more.', cue: undefined, focus: ['servo'], points: ['t4.1', 't4.2'], say: {
        nl: 'Automatisering kan formaatdelen helemaal overbodig maken. Een servo-as, een as met een motor die naar een positie uit het recept rijdt, zet zelf een geleiderbreedte of een grijperslag. Dat kost vooraf meer en loont als er vaak omgesteld wordt. Omstellen is dan een recept laden plus een check op het eerste product, een paar minuten in plaats van een uur.',
        en: 'Automation can make change parts unnecessary. A servo axis, an axis with a motor that drives to a position from the recipe, sets a guide width or a gripper stroke itself. That costs more up front and pays off when changeovers are frequent. A changeover is then loading a recipe plus a check on the first product, a few minutes instead of an hour.' } },
    }, [], [2], 's4', { nl: 'Servo-assen', en: 'Servo axes' }),
  ],
  skip: [],
};
const label = {
  nl: 'Een montagelijn met vijf stations boven een band met dragers, een bedieningspaneel met het recept, een kar met formaatdelen en rekken met kits. Per beat licht op wat de tekst noemt: het recept, de grijpervingers, de kar, de interne en externe stappen van de omstelling, de servo-assen. Kaarten tonen het recept en de gefilmde omstelling.',
  en: 'An assembly line with five stations over a conveyor with carriers, an operator panel with the recipe, a cart with change parts and racks of kits. Per beat what the text names lights up: the recipe, the grip fingers, the cart, the internal and external steps of the changeover, the servo axes. Cards show the recipe and the filmed changeover.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
