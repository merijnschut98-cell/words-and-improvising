// Dev tool, not shipped. Builds the lesson film "Een robot leren kennen / Getting to know a robot" for the lesson
// eng.lines.robotbasics (level 1 of the topic Robots van Lijnen en automatisering). Film split (11 Dec 2026): the old
// film (id eng.lines.robots) served four lessons; this film carries every point of the robotbasics lesson: the arm on
// its base with its servo motors and six axes, the controller, the tool that decides the job (gripper, suction cup,
// torch, glue gun), the tool centre point and the check after a crash, the teach pendant with its enabling switch, and
// the worked example on teaching a position. Its sisters are films/eng.lines.robots and films/eng.lines.robotcell;
// vision became a text lesson. The cell and the stage library are in films/eng.lines.robots (room.mjs, stage-lib.js).
//
//   node films/eng.lines.robotbasics/build.mjs            build the page
//   node films/eng.lines.robotbasics/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.robotbasics.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.lines.robots/room.mjs';
import { scene, RB } from '../eng.lines.robots/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const { WIDE, ROBOTV, FEEDV, CTRLV, ARMV, GRIPV, PATHV, CRASHV, SETV, LEFT } = FILM_CAMS;
const KEYS = [
  [WIDE, ROBOTV, FEEDV, CTRLV, WIDE], // s1 how a robot cell works
  [ARMV, GRIPV, LEFT, PATHV, CRASHV], // s2 six axes, the tool and the tool centre point
  [SETV, SETV, SETV, WIDE], // s3 teaching with the pendant
];
const spec = {
  id: RB,
  title: { nl: 'Een robot leren kennen', en: 'Getting to know a robot' },
  lessons: [RB],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    scene(0, RB, 1, { 0: { points: ['t1.1'] }, 3: { points: ['t1.2'] } }),
    scene(1, RB, 1, {
      0: { points: ['t1.1'] },
      1: { points: ['t2.1'], say: {
        nl: 'Op de pols zit een {t:Grijper|grijper}. Twee of drie vingers die op perslucht om het product sluiten.',
        en: 'On the wrist sits a {t:Gripper|gripper}. Two or three fingers that close round the part on compressed air.' } },
      2: { points: ['t3.1'], say: {
        nl: 'Het programma is een lijst posities van één punt. Dat is de {t:TCP}, de werkende punt van het gereedschap, bij een grijper tussen de vingers en bij een lastoorts het puntje van de draad.',
        en: 'The program is a list of positions of one point. That is the {t:Tool centre point|tool centre point}, the working tip of the tool. With a gripper it sits between the fingers, with a torch at the tip of the wire.' } },
      3: { points: ['t3.2'] },
    }, [{ at: 2, beat: {
      nl: 'Zuignap, lastoorts, lijmpistool: het gereedschap bepaalt de klus.', en: 'Suction cup, torch, glue gun: the tool decides the job.', focus: ['list'], points: ['t2.1', 't2.2'],
      say: {
        nl: 'Een zuignap houdt een plat product met vacuüm vast. Voor lassen is het gereedschap een lastoorts, voor lijmen een lijmpistool. Dezelfde robot belaadt vandaag een machine en last morgen. Het gereedschap bepaalt de klus.',
        en: 'A suction cup holds a flat part with vacuum. For welding the tool is a welding torch, for gluing a glue gun. The same robot loads a machine today and welds tomorrow. The tool decides the job.' } } }]),
    scene(2, RB, 1, {
      0: { points: ['t4.1'] },
      1: { points: ['t4.1'] },
      2: { points: ['t4.2', 'ex.text.1', 'ex.text.2'], read: undefined, say: {
        nl: 'In handbediening beweegt het gereedschap hooguit {n:250} millimeter per seconde, de grens uit de veiligheidsnorm ISO 10218-1. Een punt {n:1500} millimeter verderop kost dus minstens {n:6} seconden, en in de praktijk langer. De insteller werkt in kleine stapjes en checkt de positie met het oog.',
        en: 'In manual mode the tool moves at most {n:250} millimetres a second, the limit from the robot safety standard ISO 10218-1. A point {n:1500} millimetres away takes at least {n:6} seconds, and in practice longer. The setter works in small steps and checks the position by eye.' } },
      3: { points: ['t4.2', 'ex.text.2', 'ex.text.3'], say: {
        nl: 'Met de cel leeg draait hij in automatisch op volle snelheid, en dezelfde beweging duurt ruim onder een seconde. Inleren van een nieuw product kan uren kosten. Een cyclus daarna duurt seconden.',
        en: 'With the cell empty, it runs in automatic at full speed, and the same move takes well under a second. Teaching a new product can take hours. A cycle after that takes seconds.' } },
    }),
  ],
  skip: [],
};
const label = {
  nl: 'Een robotcel: een zesassige robotarm op een voet, met een hek, een band met onderdelen links, een machine met laadtafel rechts en de besturing buiten het hek. Per beat licht op wat de tekst noemt: een as, de grijper, het tool centre point, de pendant met vrijgaveknop, en een kaart met gereedschappen.',
  en: 'A robot cell: a six-axis robot arm on a base, with a fence, a belt with parts on the left, a machine with a loading table on the right and the controller outside the fence. Per beat what the text names lights up: an axis, the gripper, the tool centre point, the pendant with its enabling switch, and a card of tools.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
