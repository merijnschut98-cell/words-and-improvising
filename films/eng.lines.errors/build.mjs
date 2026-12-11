// Dev tool, not shipped. Builds the lesson film "Een vergissing en poka-yoke / A mistake and poka-yoke" for the lesson
// eng.lines.errors (level 1 of the topic Foutvrij maken of Lijnen en automatisering). Film split (11 Dec 2026): the old
// film (id eng.lines.errorproof) served four lessons and is retired; this film carries every point of the errors
// lesson: a station that repeats an action hundreds of times a day, the mistake and the defect, ppm, asking how instead
// of who, poka-yoke and its two strengths (warning and stop), the pick-to-light and the fixture pin, examples at home,
// and the worked example with two options. Its sister is films/eng.lines.pokayoke; sensors and detection became text
// lessons. The station and the stage library are in films/eng.lines.errorproof (room.mjs, stage-lib.js).
//
//   node films/eng.lines.errors/build.mjs            build the page
//   node films/eng.lines.errors/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.errors.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.errorproof/room.mjs';
import { scene, ER } from '../eng.lines.errorproof/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OPT = [-20, -10, 40, 520];
const CAMS = [
  CAM[0], // s1 the station
  CAM[1], // s2 a mistake
  [...CAM[2], OPT, OPT], // s3 poka-yoke, examples at home, the two options
];
const spec = {
  id: ER,
  title: { nl: 'Een vergissing en poka-yoke', en: 'A mistake and poka-yoke' },
  lessons: [ER],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    scene(0, ER, 1, { 2: { points: ['t1.1'] } }),
    scene(1, ER, 1, {
      0: { points: ['ex.text.1'] },
      1: { points: ['t2.1'] },
      2: { points: ['t2.1'] },
      3: { points: ['ex.text.1', 't1.2'], nl: '{n:1} op de {n:5000} is {n:200} {t:ppm|ppm}, per miljoen stuks.', en: '{n:1} in {n:5000} is {n:200} {t:ppm|ppm}, parts per million.', say: {
        nl: 'Je telt fouten in {t:ppm|ppm}, per miljoen stuks. Eén op de {n:5000} is {n:200} ppm. De vraag is niet wie het deed, maar hoe het kon gebeuren. Mensen de schuld geven zorgt dat ze fouten verstoppen. Het proces aanpassen haalt ze weg.',
        en: 'You count defects in {t:ppm|ppm}, parts per million. One in {n:5000} is {n:200} ppm. The question is not who did it, but how it could happen. Blaming people makes them hide mistakes. Changing the process removes them.' } },
    }),
    scene(2, ER, 1, {
      0: { points: ['t2.2'] },
      1: { points: ['t4.1'] },
      2: { points: ['t3.1', 't3.2'], say: {
        nl: 'Poka-yoke heeft twee sterktes. Een waarschuwing meldt de vergissing met een lampje of een zoemer, en de operator moet reageren. Gaat de hand in de verkeerde bak, dan blijft de klem dicht. Een stop is sterker, want een zoemer mis je in een lawaaiige hal of negeer je na het honderdste valse alarm.',
        en: 'Poka-yoke has two strengths. A warning reports the mistake with a lamp or a buzzer, and the operator has to react. If the hand goes into the wrong bin, the clamp stays shut. A stop is stronger, because you miss a buzzer in a noisy hall or ignore it after the hundredth false alarm.' } },
      3: { points: ['t4.1'], focus: ['fixture'], nl: 'De mal heeft een pen: de behuizing past er maar op één manier in.', en: 'The fixture has a pin: the housing fits only one way round.', cue: undefined, say: {
        nl: 'Nog beter is de fout onmogelijk maken. De mal zet de behuizing op zijn plek. Zijn pen past alleen in de schuine hoek, dus verkeerd om kan niet. Zo zijn er meer voorbeelden. Een stekker die maar op één manier past.',
        en: 'Better still is making the error impossible. The fixture puts the housing in place. Its pin fits only the chamfered corner, so the wrong way round is impossible. There are more examples. A plug that fits only one way.' } },
    }, [
      { at: 4, beat: {
        nl: 'Thuis: een auto die alleen start met de rem ingetrapt.', en: 'At home: a car that starts only with the brake pressed.', focus: null, points: ['t4.2'],
        say: {
          nl: 'Thuis kom je het ook tegen. Een auto die alleen start als je de rem intrapt. Of een dieselpistool dat te breed is voor de vulopening van een benzineauto.',
          en: 'You meet it at home too. A car that starts only when you press the brake. Or a diesel nozzle that is too wide for the filler opening of a petrol car.' } } },
      { at: 5, beat: {
        nl: 'Optie 1: een bord. Optie 2: pick-to-light met een stop.', en: 'Option 1: a sign. Option 2: pick-to-light with a stop.', focus: null, points: ['ex.text.2', 'ex.text.3'],
        say: {
          nl: 'Terug naar de kachels. Optie 1 is een bord boven de bakken. Beter dan niks, maar mensen lezen borden na een tijdje niet meer. Optie 2 is pick-to-light met een stop. Het systeem weet welke versie eraan komt, laat de goede bak oplichten, checkt of de hand daarin ging en houdt de pallet anders tegen. Dat pakt de oorzaak aan, de verwarring tussen twee onderdelen die op elkaar lijken.',
          en: 'Back to the heaters. Option 1 is a sign above the bins. Better than nothing, but people stop reading signs after a while. Option 2 is pick-to-light with a stop. The system knows which version is coming, lights the right bin, checks that the hand went in it and otherwise holds the pallet. That tackles the cause, the confusion between two parts that look alike.' } } },
    ], null, 's3', undefined),
  ],
  skip: [],
};
const label = {
  nl: 'Een montageplek op een werktafel. Links achter twee bakken met beugels van 6 en 8 mm, elk met een pick-to-light-lampje en een lichtstraal over de opening. In het midden een mal met een aanslag en een pen die alleen in de schuine hoek van de behuizing past, en een klem die de behuizing vasthoudt. Erboven de schroefmachine en de pers, rechts achter de PLC-kast. Een paneel toont per beat wat de tekst noemt.',
  en: 'An assembly station on a work table. At the back left two bins of 6 and 8 mm brackets, each with a pick-to-light lamp and a light beam across the opening. In the middle a fixture with a stop and a pin that fits only the chamfered corner of the housing, and a clamp that holds the housing. Above it the nutrunner and the press, at the back right the PLC cabinet. A panel shows per beat what the text names.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
