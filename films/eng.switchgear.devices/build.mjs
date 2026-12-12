// Dev tool, not shipped. Builds the lesson film "Wat kan deze schakelaar? / What can this switch do?" for the lesson
// eng.switchgear.devices (level 1 of the topic Schakelapparaten of Schakelinstallaties en beveiliging). Film split
// (11 Dec 2026): the old film (this id) served two lessons; the lesson on the installations (air or gas, SF6) is now a text
// lesson with pictures. This lesson keeps the id and carries every point: what switchgear does and the two questions, the
// circuit breaker, the fault level, the load-break switch and the fuse, the disconnector and the earthing switch, the arc
// flash and the table of what each switch can do. The station and the stage library are in this folder (room.mjs,
// stage-lib.js); scenes.mjs holds the old scenes this film picks from.
//
//   node films/eng.switchgear.devices/build.mjs            build the page
//   node films/eng.switchgear.devices/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.switchgear.devices.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from './room.mjs';
import { scene, DEV } from './scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const opening = {
  id: 's1', lesson: DEV, level: 1, still: 0.92, title: { nl: 'Een netstation', en: 'A secondary substation' },
  beats: [
    {
      nl: 'Een netstation in de straat: de schakelinstallatie schakelt, beveiligt en scheidt delen van het net.', en: 'A secondary substation in the street: the switchgear switches, protects and isolates parts of the grid.', focus: ['rmu'], points: ['t1.1'],
      say: {
        nl: 'In dit netstation staat een schakelinstallatie. Die schakelt, beveiligt en scheidt delen van het net.',
        en: 'This secondary substation holds switchgear. It switches, protects and isolates parts of the grid.' },
    },
    {
      nl: 'Vraag bij elk apparaat: wat kan hij inschakelen, en wat kan hij onderbreken?', en: 'Ask of every device: what can it make, and what can it break?', focus: null, points: ['t1.1'],
      say: {
        nl: 'Vraag bij elk apparaat twee dingen. Wat kan hij inschakelen, en wat kan hij onderbreken?',
        en: 'Ask two things of every device. What can it make, and what can it break?' },
    },
  ],
};
const spec = {
  id: DEV,
  title: { nl: 'Wat kan deze schakelaar?', en: 'What can this switch do?' },
  lessons: [DEV],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's8'], stageFns: [] },
  scenes: [
    opening,
    scene(1, DEV, 1, {
      0: { points: ['t2.2'] },
      1: { points: ['t1.2'] },
      2: { points: ['t1.2'] },
      3: { points: ['t1.2'], cue: null, focus: ['vib'],
        nl: 'De contacten gaan open in een vacuümschakelbuis; de boog dooft bij een nuldoorgang.', en: 'The contacts part in a vacuum interrupter; the arc dies at a current zero.',
        say: {
          nl: 'Gaan de contacten uit elkaar, dan springt er een boog over. In een vacuümbuis dooft die bij een nuldoorgang van de stroom.',
          en: 'As the contacts part, an arc jumps across. In a vacuum tube it goes out at a current zero.' } },
    }),
    scene(2, DEV, 1, {
      0: { points: ['t2.1'] },
      1: { points: ['t2.1'] },
      2: { points: ['t2.1'] },
      3: { points: ['ex.text.1'] },
    }),
    scene(3, DEV, 1, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.1', 'ex.text.2'] },
      2: { points: ['t3.2', 'ex.text.1'] },
      3: { points: ['t3.2'] },
    }),
    scene(4, DEV, 1, {
      0: { points: ['t4.1'] },
      1: { points: ['t4.2'] },
      2: { points: ['t4.2'] },
      3: { points: ['t5.1'], say: {
        nl: 'Een scheider onder belasting bedienen, of inschakelen op een fout die de schakelaar niet aankan, kan een vlamboog geven. Dat is een klap van hitte, licht en druk die de bediener verbrandt. Goede schakelinstallaties zijn beproefd op een interne boog, en de klap gaat weg van de bediener. Weten wat elk apparaat kan is basisveiligheid, geen weetje.',
        en: 'Operating a disconnector under load, or closing a switch onto a fault it cannot handle, can cause an arc flash. That is a blast of heat, light and pressure that can burn the operator. Good switchgear is tested against an internal arc and vents the blast away from the operator. Knowing what each device can do is basic safety, not trivia.' } },
    }),
    scene(7, DEV, 1, {
      0: { points: ['t5.2'],
        nl: 'Een installatie staat er tientallen jaren. Vraag dus: welk type is het?', en: 'An installation stays for decades. So ask: which type is it?',
        say: {
        nl: 'Dit is de tabel. Wat kan elk apparaat inschakelen, en wat onderbreken? Een schakelinstallatie staat er tientallen jaren, dus die keuze weegt zwaar. Experts discussiëren over vergrendelingen tegenover training. Vergrendelingen houden de meeste fouten tegen, maar oudere installaties missen er een deel van. Vraag dus altijd welk type het is, wat de schakelaar kan onderbreken, en wat iemand tegenhoudt die hem verkeerd gebruikt.',
        en: 'This is the table. What can each device make, and what can it break? Switchgear stays for decades, so the choice matters. Experts argue about interlocks against training. Interlocks stop most mistakes, but older installations lack some of them. So always ask which type it is, what the switch can break, and what stops someone using it wrong.' } },
    }),
  ],
  skip: [],
};
const label = {
  nl: 'Een netstation: een RMU met drie velden, elk met een lijntekening van het circuit en bedieningsgaten, een drukmeter en een hangslot, en een kabel naar een transformator met koelribben. Kaarten tonen een vacuümschakelbuis met de boog en de stroom door nul, het kortsluitvermogen met het voorbeeld, een MS-zekering, de schakelaar met drie standen en de vergrendeling, en een tabel van wat elke schakelaar kan.',
  en: 'A secondary substation: an RMU with three panels, each with a line drawing of its circuit and operating sockets, a pressure gauge and a padlock, and a cable to a transformer with cooling fins. Cards show a vacuum interrupter with its arc and the current through zero, the fault level with the worked example, an MV fuse, the three-position switch and its interlock, and a table of what each switch can do.',
};
await buildFilm(spec, { cams: [CAM[0], CAM[1], CAM[2], CAM[3], CAM[4], CAM[7]], label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
