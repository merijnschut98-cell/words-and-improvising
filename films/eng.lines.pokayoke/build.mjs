// Dev tool, not shipped. Builds the lesson film "Sensoren, interlock en controleren / Sensors, interlock and inspecting"
// for the lesson eng.lines.pokayoke (level 2 of the topic Foutvrij maken of Lijnen en automatisering). Film split
// (11 Dec 2026): the old film (id eng.lines.errorproof) served four lessons and is retired; this film carries every
// point of the pokayoke lesson: the two levels (prevent and detect) and their order, the sensors and the PLC, the
// interlock after the eighth screw, why inspecting by eye is not enough, the signs of a bypassed check, false rejects
// and the worked example on the missing screw. It opens in a short scene. Its sister is films/eng.lines.errors;
// sensors and detection became text lessons. The station and the stage library are in films/eng.lines.errorproof
// (room.mjs, stage-lib.js).
//
//   node films/eng.lines.pokayoke/build.mjs            build the page
//   node films/eng.lines.pokayoke/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.pokayoke.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.errorproof/room.mjs';
import { scene, PK } from '../eng.lines.errorproof/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const WIDE = [-20, -10, 40, 520];
const CAMS = [
  [CAM[4][0]], // s1 opening
  [WIDE, CAM[3][0], CAM[3][1], WIDE, CAM[3][2]], // s2 sensors and the PLC
  [CAM[4][0], CAM[4][1], CAM[4][2], WIDE, CAM[4][3], CAM[4][4], WIDE, WIDE], // s3 the interlock and inspecting
];
const opening = {
  id: 's1', lesson: PK, level: 2, still: 0.5, title: { nl: 'Acht schroeven', en: 'Eight screws' },
  beats: [{
    nl: 'Acht schroeven, en er mag er geen vergeten worden.', en: 'Eight screws, and none may be forgotten.', focus: ['nut'],
    say: {
      nl: 'Op dit station gaan acht schroeven in een behuizing. Hoe zorg je dat er geen vergeten wordt? Eerst de sensoren die meekijken, dan de interlock die pas na de achtste schroef loslaat.',
      en: 'At this station eight screws go into a housing. How do you make sure none is forgotten? First the sensors that watch along, then the interlock that releases only after the eighth screw.' },
  }],
};
const spec = {
  id: PK,
  title: { nl: 'Sensoren, interlock en controleren', en: 'Sensors, interlock and inspecting' },
  lessons: [PK],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    opening,
    scene(3, PK, 2, {
      0: { points: ['t2.1'] },
      1: { points: ['t2.1'], q: 0.95 },
      2: { points: ['t2.2'] },
    }, [
      { at: 0, beat: {
        nl: 'Voorkomen: een {t:Mal|mal} maakt de fout onmogelijk. Detecteren stopt hem meteen.', en: 'Preventing: a {t:Fixture|fixture} makes the error impossible. Detecting stops it at once.', cue: { Mal: 'fixture' }, focus: ['fixture'], points: ['t1.1', 't1.2'],
        say: {
          nl: 'Foutvrij maken kent twee niveaus. Voorkomen maakt de fout onmogelijk, met een {t:Mal|mal} met een pen of een stekker die maar op één manier past. Detecteren ziet de fout meteen en stopt het proces. Voorkomen gaat boven detecteren, en detecteren boven controleren aan het eind.',
          en: 'Error-proofing has two levels. Preventing makes the error impossible, with a {t:Fixture|fixture} with a pin or a plug that fits only one way. Detecting sees the error at once and stops the process. Preventing beats detecting, and detecting beats inspecting at the end.' } } },
      { at: 3, beat: {
        nl: 'Een visioncamera en een momentgestuurde schroefmachine: ook zij melden aan de PLC.', en: 'A vision camera and a torque nutrunner: they too report to the PLC.', focus: null, points: ['t2.1', 't2.2'],
        say: {
          nl: 'Een visioncamera controleert aanwezigheid, positie, kleur of een etiket. Een momentgestuurde schroefmachine controleert elke schroef, het aanhaalmoment en de hoek die hij draaide.',
          en: 'A vision camera checks presence, position, colour or a label. A torque nutrunner checks every screw, the tightening torque and the angle it turned.' } } },
    ], null, 's2', { nl: 'Sensoren en de PLC', en: 'Sensors and the PLC' }),
    scene(4, PK, 2, {
      0: { points: ['t2.2', 'ex.text.1'], say: {
        nl: 'Eerst draaiden operators de {n:8} schroeven met een gewone handschroevendraaier. Bij ongeveer één op de {n:2000} behuizingen miste er een, en de eindcontrole ving zo’n {n:85} procent. Nu meet de schroefmachine van elke schroef moment en hoek, en de PLC telt mee.',
        en: 'First operators drove the {n:8} screws with an ordinary hand screwdriver. About one housing in {n:2000} lacked one, and the final check caught about {n:85} percent. Now the nutrunner measures the torque and angle of every screw, and the PLC counts.' } },
      1: { points: ['t3.1', 't3.2'], say: {
        nl: 'De {t:Interlock|interlock} is een regel in de PLC. De volgende stap mag pas als alle checks OK zijn. De pers gaat pas omlaag als beide productsensoren het bevestigen, en hier laat de klem de behuizing pas los bij acht keer OK. Zonder interlock is een sensor gewoon een lampje dat mensen leren negeren.',
        en: 'The {t:Interlock|interlock} is a rule in the PLC. The next step is allowed only when every check is OK. The press goes down only when both product sensors confirm, and here the clamp releases the housing only at eight OKs. Without an interlock a sensor is just a lamp that people learn to ignore.' } },
      2: { points: ['t4.1'] },
      3: { points: ['t5.1'] },
      4: { points: ['t5.1', 't5.2'] },
    }, [
      { at: 3, beat: {
        nl: 'Een tweede controleur vangt nog niet alles: ga naar de bron.', en: 'A second inspector still does not catch everything: go to the source.', focus: null, points: ['ex.text.2', 'ex.text.3', 'ex.text.4'],
        say: {
          nl: 'De klant heeft dit kwartaal drie keer geklaagd, en de kwaliteitsmanager wil een tweede controleur erbij. Die vangt een deel van wat de eerste mist, maar nog steeds niet alles, en kost elke dienst geld. Ga naar de bron. Een momentgestuurde schroefmachine die de schroeven telt, met een interlock in de PLC, zodat de behuizing pas doorgaat als alle acht OK zijn. Laat de schroefvolgorde op een scherm zien, zodat de operator ziet welke de volgende is.',
          en: 'The customer has complained three times this quarter, and the quality manager wants a second inspector. That one catches part of what the first misses, but still not everything, and costs money every shift. Go to the source. A torque nutrunner that counts the screws, with an interlock in the PLC, so the housing moves on only when all eight are OK. Show the screw order on a screen, so the operator sees which is next.' } } },
      { at: 7, beat: {
        nl: 'Tekenen van een omzeilde check: een weggebogen houder, tape, een sleutel.', en: 'Signs of a bypassed check: a bent holder, tape, a key.', focus: null, points: ['t4.2'],
        say: {
          nl: 'Kijk op de vloer naar een weggebogen sensorhouder, tape over een sensor of een overbruggingssleutel op het paneel. Dat zijn tekenen dat een check wordt ontweken.',
          en: 'On the floor, look for a bent sensor holder, tape over a sensor or a bypass key on the panel. Those are signs that a check is being avoided.' } } },
      { at: 8, beat: {
        nl: 'Vraag: hoe vaak overbrugd, hoe vaak vals alarm?', en: 'Ask: how often bypassed, how often a false alarm?', focus: null, points: ['t5.2'],
        say: {
          nl: 'Engineers discussiëren over hoe streng je een check afstelt. Te ruim laat fouten door, te streng geeft valse afkeur. Vraag hoe vaak elke check wordt overbrugd en hoe vaak hij vals alarm geeft. Dan weet je of hij echt werkt.',
          en: 'Engineers argue about how strict to set a check. Too loose lets errors through, too strict gives false rejects. Ask how often each check is bypassed and how often it gives a false alarm. Then you know whether it really works.' } } },
    ], null, 's3', { nl: 'Interlock en controleren', en: 'Interlock and inspecting' }),
  ],
  skip: [],
};
const label = {
  nl: 'Een montageplek op een werktafel met een mal en klem in het midden, bakken met beugels links achter, de schroefmachine en de pers erboven en de PLC-kast met scherm, signaalzuil en overbruggingssleutel rechts achter. Per beat licht op wat de tekst noemt: sensoren, de klem van de interlock, de teller van de schroeven, de afgekeurde behuizing, de sleutel. Een paneel toont wat het station zelf niet laat zien.',
  en: 'An assembly station on a work table with a fixture and clamp in the middle, bins of brackets at the back left, the nutrunner and the press above and the PLC cabinet with screen, signal tower and bypass key at the back right. Per beat what the text names lights up: sensors, the interlock clamp, the screw counter, the rejected housing, the key. A panel shows what the station itself does not show.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
