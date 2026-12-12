// Dev tool, not shipped. Builds the lesson film "Robottypes, payload en de echte cyclus / Robot types, payload and the
// real cycle" for the lesson eng.lines.robots (level 2 of the topic Robots van Lijnen en automatisering). Film split
// (11 Dec 2026): the old film (this id, "Een robot leren kennen") served four lessons; this folder keeps the id for the
// head lesson and carries every point of it: the six-axis arm and its jobs, SCARA, delta and cobot, payload and the
// payload diagram, the real cycle against the datasheet time, the guarding with risk assessment, CE and standards, and
// the worked example on the casting robot. It opens in a short scene. Its sisters are films/eng.lines.robotbasics and
// films/eng.lines.robotcell; vision became a text lesson. The cell and the stage library are in this folder
// (room.mjs, stage-lib.js); scenes.mjs holds the old scenes the three films pick from.
//
//   node films/eng.lines.robots/build.mjs            build the page
//   node films/eng.lines.robots/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.robots.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from './room.mjs';
import { scene, RO } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const { WIDE, REACHV, WRISTV, LEFT, MACHV, FLOORV } = FILM_CAMS;
const KEYS = [
  [WIDE], // s1 opening
  [REACHV, LEFT, LEFT, LEFT, LEFT], // s2 robot types
  [WRISTV, WRISTV, LEFT, LEFT], // s3 payload
  [LEFT, MACHV, MACHV], // s4 the real cycle
  [FLOORV, LEFT], // s5 guarding
];
const opening = {
  id: 's1', lesson: RO, level: 2, still: 0.5, title: { nl: 'Een robot beoordelen', en: 'Judging a robot' },
  beats: [{
    nl: 'Welk type past, wat mag hij dragen, hoe snel is hij echt en hoe is hij afgeschermd?', en: 'Which type fits, what may it carry, how fast is it really and how is it guarded?', focus: ['robot'],
    say: {
      nl: 'Een robot kiezen is meer dan naar het bereik kijken. Welk type past? Wat mag hij dragen? Hoe snel is hij echt, en hoe schermen we hem af?',
      en: 'Choosing a robot is more than looking at its reach. Which type fits? What may it carry? How fast is it really, and how do we guard it?' },
  }],
};
const spec = {
  id: RO,
  title: { nl: 'Robottypes, payload en de echte cyclus', en: 'Robot types, payload and the real cycle' },
  lessons: [RO],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    opening,
    scene(4, RO, 2, {
      0: { points: ['t1.1'], say: {
        nl: 'Deze knikarmrobot heeft zes assen, als een mensenarm met schouder, elleboog en pols. Hij reikt meestal {n:0.7} tot {n:3} meter en tilt van een paar kilo tot meer dan een ton.',
        en: 'This articulated robot has six axes, like a human arm with shoulder, elbow and wrist. It usually reaches {n:0.7} to {n:3} metres and lifts from a few kilos to over a tonne.' } },
      1: { points: ['t2.1'] },
      2: { points: ['t2.2'], say: {
        nl: 'Een {t:Cobot|cobot} is gemaakt om naast mensen te werken. Hij begrenst kracht en snelheid en stopt bij aanraking. De meeste tillen {n:3} tot {n:20} kilo, een paar ongeveer {n:30}.',
        en: 'A {t:Cobot|cobot} is built to work next to people. It limits force and speed and stops on contact. Most lift {n:3} to {n:20} kilos, a few about {n:30}.' } },
    }, [
      { at: 1, beat: {
        nl: 'Typisch: lassen, palletiseren en machines beladen.', en: 'Typical: welding, palletising and loading machines.', focus: ['list'], points: ['t1.2'],
        say: {
          nl: 'Typische klussen zijn lassen en palletiseren, dozen op een pallet stapelen. Ook machinebelading, een machine vullen en leeghalen.',
          en: 'Typical jobs are welding and palletising, stacking boxes on a pallet. Also machine loading, filling and emptying a machine.' } } },
      { at: 3, beat: {
        nl: 'Een deltarobot hangt boven een band en pakt lichte producten razendsnel.', en: 'A delta robot hangs above a belt and picks light products very fast.', focus: ['list'], points: ['t2.1'],
        say: {
          nl: 'Een deltarobot hangt boven een band aan drie dunne armen en pakt lichte producten, zoals koekjes, razendsnel.',
          en: 'A delta robot hangs above a belt on three thin arms and picks light products, like biscuits, very fast.' } } },
    ], [0, 1, 2], 's2', { nl: 'Robottypes', en: 'Robot types' }),
    scene(3, RO, 2, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.1'] },
      2: { points: ['t3.1', 't3.2', 'ex.text.1'], say: {
        nl: 'De {t:Payload|payload} is wat de robot aan zijn flens mag dragen, inclusief de grijper, en geldt voor gewicht dicht bij de flens. Een team wil gietstukken van {n:6} kilo uit een machine laten halen, en de integrator stelt een robot van {n:10} kilo voor. Met een grijper van {n:4} kilo is dat {n:10} kilo.',
        en: 'The {t:Payload|payload} is what the robot may carry at its flange, including the gripper, and it holds for weight close to the flange. A team wants a robot to take castings of {n:6} kilos out of a machine, and the integrator proposes a robot of {n:10} kilos. With a gripper of {n:4} kilos that makes {n:10} kilos.' } },
      3: { points: ['ex.text.2', 'ex.text.3'], say: {
        nl: 'Op een robot van {n:10} kilo is dat {n:100} procent, en door de vorm van het gietstuk zit het gewicht {n:150} millimeter uit de flens. Het payloaddiagram in de datasheet, het technische blad van de fabrikant, laat dan minder toe. Vraag dat diagram op, en kijk naar een robot uit de {n:20} kilo klasse of een lichtere grijper.',
        en: 'On a {n:10} kilo robot that is {n:100} percent, and because of the casting’s shape the weight sits {n:150} millimetres off the flange. The payload diagram in the datasheet, the maker’s technical sheet, then allows less. Ask for that diagram, and look at a robot from the {n:20} kilo class or a lighter gripper.' } },
    }, [], null, 's3', { nl: 'Payload', en: 'Payload' }),
    {
      id: 's4', lesson: RO, level: 2, still: 0.5, title: { nl: 'De echte cyclus', en: 'The real cycle' },
      beats: [
        { nl: 'Datasheet: {n:4} s beweging. Doelcyclus: {n:12} s.', en: 'Datasheet: {n:4} s of motion. Target cycle: {n:12} s.', focus: ['list'], points: ['ex.text.2'],
          say: {
            nl: 'Snelheden in de datasheet zijn topwaarden. Volgens de datasheet duurt de beweging {n:4} seconden, en de doelcyclus is {n:12} seconden. Dat lijkt ruim genoeg.',
            en: 'Speeds in the datasheet are peak values. By the datasheet the motion takes {n:4} seconds, and the target cycle is {n:12} seconds. That looks like plenty.' } },
        { nl: 'Echt: ook grijperacties ({n:0.2} tot {n:0.5} s elk), langzaam plaatsen en wachten. Samen {n:7} tot {n:9} s.', en: 'Real: also gripper actions ({n:0.2} to {n:0.5} s each), slow placing and waiting. Together {n:7} to {n:9} s.', focus: ['list'], points: ['t4.1', 'ex.text.4'],
          say: {
            nl: 'Een echte cyclus heeft ook optrekken en afremmen, een langzame laatste nadering om precies te plaatsen, en {n:0.2} tot {n:0.5} seconde voor elke keer dat de grijper opent of sluit. Dan nog wachten op de machinedeur of de band. Samen is dat vaak {n:7} tot {n:9} seconden.',
            en: 'A real cycle also has speeding up and braking, a slow last approach to place precisely, and {n:0.2} to {n:0.5} seconds each time the gripper opens or closes. Then waiting for the machine door or the belt. Together that is often {n:7} to {n:9} seconds.' } },
        { nl: 'Zegt een engineer dat de robot op de deur wacht, dan bepaalt de machine het tempo.', en: 'When an engineer says the robot waits for the door, the machine sets the pace.', focus: ['list'], points: ['t4.2', 'ex.text.4'],
          say: {
            nl: 'Op de vloer hoor je het. Een snelle zwiep, een pauze tijdens het plaatsen, de klik van de grijper. Zegt een engineer dat de robot op de deur wacht, dan bepaalt de machine het tempo, niet de robot. Leg de echte cyclus naast de doelcyclus, en naast de machinecyclus die de robot moet bijhouden.',
            en: 'On the floor you hear it. A fast swish, a pause while placing, the click of the gripper. When an engineer says the robot waits for the door, the machine sets the pace, not the robot. Put the real cycle next to the target cycle, and next to the machine cycle the robot must keep up with.' } },
      ],
    },
    scene(4, RO, 2, {
      3: { points: ['t5.1'], say: {
        nl: 'Industriële robots werken achter afscherming. Een hek met beveiligde deuren, waar een open deur de robot stil zet. Een lichtscherm. Of een {t:Laserscanner|laserscanner} die afremt of stopt als iemand een zone in loopt.',
        en: 'Industrial robots work behind guarding. A fence with safeguarded doors, where an open door stops the robot. A light curtain. Or an {t:Area scanner|area scanner} that slows or stops it when someone walks into a zone.' } },
    }, [{ at: 1, beat: {
      nl: 'Elke cel: risicobeoordeling, CE-markering en de normen ISO 10218.', en: 'Every cell: a risk assessment, CE marking and the ISO 10218 standards.', focus: ['list'], points: ['t5.1', 't5.2'],
      say: {
        nl: 'Elke cel heeft een risicobeoordeling nodig, een schriftelijke check van hoe hij iemand kan verwonden. Ook een CE-markering, de Europese verklaring dat hij aan de veiligheidsregels voldoet. Collaboratief gaat over de toepassing, niet de robot. Een cobot met een mes is niet veilig. De normen zijn ISO 10218 deel 1 voor de robot en deel 2 voor de cel.',
        en: 'Every cell needs a risk assessment, a written check of how it can hurt someone. Also a CE marking, the European declaration that it meets the safety rules. Collaborative is about the application, not the robot. A cobot with a knife is not safe. The standards are ISO 10218 part 1 for the robot and part 2 for the cell.' } } }],
    [3], 's5', { nl: 'Afscherming', en: 'Guarding' }),
  ],
  skip: [],
};
const label = {
  nl: 'Een robotcel met een zesassige robot op een voet, een hek, een band links en een machine rechts. Kaarten naast de cel tonen per beat wat de tekst noemt: een SCARA-robot en een cobot, een lijst met typische klussen, de belasting aan de flens met het payloaddiagram, balken voor datasheettijd, doel en echte cyclus, en een lijst met afscherming.',
  en: 'A robot cell with a six-axis robot on a base, a fence, a belt on the left and a machine on the right. Cards next to the cell show per beat what the text names: a SCARA robot and a cobot, a list of typical jobs, the load on the flange with the payload diagram, bars for datasheet time, target and real cycle, and a list of guarding.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
