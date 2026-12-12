// Dev tool, not shipped. Builds the lesson film "Hoe een machine denkt / How a machine thinks" for the lesson eng.lines.plc
// (level 1 of the topic Besturing en data of Lijnen en automatisering). Film split (11 Dec 2026): the old film (id
// eng.lines.control) served four lessons and is retired; this film carries every point of the plc lesson: sensor, PLC
// and actuator as eyes, brain and hands, the I/O, the scan cycle and the ladder rung, the HMI and the program's steps,
// and the worked example of a press that waits in step 3. It needs no opening: its first scene is the family's start.
// The room and the stage library are in films/eng.lines.control (room.mjs, stage-lib.js).
//
//   node films/eng.lines.plc/build.mjs            build the page
//   node films/eng.lines.plc/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.plc.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.control/room.mjs';
import { scene, noteBeat, PLC } from '../eng.lines.control/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CAMS = [CAM[0], CAM[1], CAM[2]];
const spec = {
  id: PLC,
  title: { nl: 'Hoe een machine denkt', en: 'How a machine thinks' },
  lessons: [PLC],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    scene(0, PLC, 1, {
      0: { points: ['t1.1', 't1.2'] },
      1: { points: ['t1.1'] },
      2: { points: ['t1.1'], say: {
        nl: 'De handen zijn {t:Actuator|actuatoren}: ze laten iets bewegen. Denk aan een luchtcilinder, een motor, een ventiel of een grijper. Hier duwt lucht in de cilinder een zuiger naar buiten, en zo de klem dicht.',
        en: 'The hands are {t:Actuator|actuators}: they make something move. Think of an air cylinder, a motor, a valve or a gripper. Here air in the cylinder pushes a piston out, and so the clamp shut.' } },
      3: { points: ['t2.1'] },
    }, [noteBeat(4, 'Aan of uit, of analoog: een waarde, zoals een druk.', 'On or off, or analog: a value, like a pressure.', {
      nl: 'Niet elke ingang is aan of uit. Sommige zijn analoog en geven een waarde door, zoals een druk of een temperatuur.',
      en: 'Not every input is on or off. Some are analog and pass on a value, like a pressure or a temperature.' }, ['t2.1'])]),
    scene(1, PLC, 1, {
      0: { points: ['t3.1'], say: {
        nl: 'De PLC werkt in rondes, de {t:Scancyclus|scancyclus}. Eerst alle ingangen lezen. Dan het programma van boven naar beneden doorlopen. Dan alle uitgangen schrijven, en opnieuw.',
        en: 'The PLC works in rounds, the {t:Scan cycle|scan cycle}. First read all the inputs. Then run the program from top to bottom. Then write all the outputs, and again.' } },
      1: { points: ['t3.1', 'ex.text.2'], read: { nl: '{n:100} × per seconde', en: '{n:100} × a second' } },
      2: { points: ['t3.2'] },
      3: { points: ['t3.2'] },
    }, [noteBeat(3, 'Ladder, structured text, IEC 61131-3: elk merk eigen software.', 'Ladder, structured text, IEC 61131-3: every brand its own software.', {
      nl: 'Naast ladder bestaat gestructureerde tekst, in het Engels structured text. Een norm legt die talen vast, zodat programma’s van verschillende merken op elkaar lijken. Elk merk heeft wel zijn eigen software.',
      en: 'Besides ladder there is structured text. A standard fixes those languages, so programs of different brands look alike. Each brand does have its own software.' }, ['t3.2'], ['ladder'])]),
    scene(2, PLC, 1, {
      0: { points: ['t4.1'] },
      1: { points: ['t4.2'], say: {
        nl: 'Het programma loopt in stappen. Eerst wachten op een onderdeel en klemmen. Dan checken en persen. Daarna loslaten. Elke stap wacht op zijn voorwaarde.',
        en: 'The program runs in steps. First wait for a part and clamp. Then check, press and release. Each step waits for its condition.' } },
      2: { points: ['ex.text.1', 'ex.text.2'], say: {
        nl: 'Nu valt het station stil en de signaalzuil wordt geel. Op de HMI staat: stap {n:3}, wacht op klem dicht. In stap 2 zette de PLC de uitgang klem sluiten aan, en stap 3 wacht op de ingang klem dicht, een sensor op de cilinder. De PLC is niet traag, hij wacht.',
        en: 'Now the station stops and the signal tower turns yellow. The HMI says: step {n:3}, waiting for clamp closed. In step 2 the PLC switched on the output close clamp, and step 3 waits for the input clamp closed, a sensor on the cylinder. The PLC is not slow, it is waiting.' } },
      3: { points: ['ex.text.3', 't2.2'], say: {
        nl: 'De vraag is bijna altijd: op welke ingang wacht de PLC, en komt die? Kijk dus naar de klem. Dicht? Dan ligt het aan de sensor: verschoven, vuil of een kapotte kabel. Open? Dan de lucht of het ventiel.',
        en: 'The question is almost always: which input is the PLC waiting for, and does it come? So look at the clamp. Closed? Then it is the sensor: shifted, dirty or a broken cable. Open? Then the air or the valve.' } },
    }, [noteBeat(2, 'Een interlock blokkeert de volgende stap tot alle checks OK zijn.', 'An interlock blocks the next step until all checks are OK.', {
      nl: 'Een interlock werkt net zo. Dat is een regel in de PLC die de volgende stap blokkeert, tot alle checks in orde zijn. Daarom kan een vuile of verschoven sensor een hele lijn stilleggen.',
      en: 'An interlock works the same way. It is a rule in the PLC that blocks the next step until all checks are fine. That is why a dirty or shifted sensor can stop a whole line.' }, ['t4.2'], ['hmi2'])]),
  ],
  skip: [],
};
const label = {
  nl: 'Een persstation: een besturingskast zonder deur met een voeding, de PLC, een ingangskaart en een uitgangskaart met lampjes, een veiligheidsrelais en een signaalzuil; een werkbank met een mal en een onderdeel, een aanwezigheidssensor, een klemcilinder met een sensor, een pers en twee ventielen; een bedienpaneel met een HMI-scherm, een noodstop, een startknop en een resetknop. Kaarten tonen een digitaal en een analoog signaal, de scancyclus, een ladderdiagram en dezelfde regel als gestructureerde tekst, en het HMI-scherm met de stappen van het programma en de interlock.',
  en: 'A press station: a control cabinet with its door off holding a power supply, the PLC, an input card and an output card with lamps, a safety relay and a signal tower; a bench with a fixture and a part, a presence sensor, a clamp cylinder with a sensor, a press and two valves; an operator panel with an HMI screen, an emergency stop, a start button and a reset button. Cards show a digital and an analog signal, the scan cycle, a ladder diagram and the same rule as structured text, and the HMI screen with the steps of the program and the interlock.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
