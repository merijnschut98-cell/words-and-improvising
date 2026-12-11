// Dev tool, not shipped. Builds the lesson film "De kappen in de praktijk / Keeping the tips in shape" for the lesson
// eng.joining.spotwear (level 2 of the topic Puntlassen of Lassen en verbinden). Film split pilot (11 Dec 2026): the
// old film "Een puntlas in 300 ms" served four lessons; this lesson now has its own film: a short opening, the old
// scene on wear (counter, dresser, tip change) and gap beats for the points the old scene missed (the stepper rule and
// the worked example, the imprint, the cooling water, the alignment and the order of a good setter).
// The robot, its gun and the stage library are shared with eng.joining.spot (room.mjs, stage-lib.js).
//
//   node films/eng.joining.spotwear/build.mjs            build the page
//   node films/eng.joining.spotwear/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.spotwear.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svgOf, P, W, H, C, SB, WELDS, DRESS_X, cam, css, stageScriptOf, beatTimes, k } from '../eng.joining.spot/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.joining.spotwear';
const L2 = 'eng.joining.spotwear';

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'De kappen in de praktijk', en: 'Keeping the tips in shape' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['loupeSvg', 'counterSvg', 'stepperSvg', 'imprintSvg', 'checkSvg', 'drawWorld', 'render'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.5, title: { nl: 'Een tang aan het werk', en: 'A gun at work' },
      beats: [
        { nl: 'Een lastang last de hele dag door; zijn kappen slijten bij elk punt.', en: 'A weld gun welds all day; its tips wear with every weld.', focus: 'gun',
          say: { nl: 'Een puntlastang last de hele dag door, en zijn kappen slijten bij elk punt. Een insteller houdt dat in de gaten. Zo ziet dat er in de praktijk uit.', en: 'A spot-weld gun welds all day, and its tips wear with every weld. A setter keeps an eye on that. This is what that looks like in practice.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.6, title: { nl: 'Frezen en wisselen', en: 'Dressing and changing' },
      beats: [
        { nl: 'De {t:Puntenteller|puntenteller} telt punten sinds het frezen: na {n:100} tot {n:300} punten naar de frees.', en: 'The {t:Weld counter|weld counter} counts welds since dressing: after {n:100} to {n:300} welds to the dresser.', cue: { Puntenteller: 'counter' }, focus: 'counter', points: ['t1.1'],
          say: { nl: 'Elke tang heeft een {t:Puntenteller|puntenteller}. De besturing telt de punten sinds het laatste frezen. Na een vast aantal, op verzinkt staal vaak {n:100} tot {n:300}, zwaait de robot naar de frees.', en: 'Every gun has a {t:Weld counter|weld counter}. The control counts the welds since the last dressing. After a fixed number, on galvanised steel often {n:100} to {n:300}, the robot swings to the dresser.' } },
        { nl: 'De frees snijdt een dun laagje van de kap: het kapvlak is weer Ø{n:6} mm.', en: 'The dresser cuts a thin layer off the tip: the tip face is Ø{n:6} mm again.', focus: 'dresser', points: ['t1.1'],
          say: { nl: 'De frees snijdt een dun laagje van de koperen kap, zodat het kapvlak weer de juiste maat heeft, bijvoorbeeld {n:6} millimeter.', en: 'The dresser cuts a thin layer off the copper tip, so the tip face has the right size again, for example {n:6} millimetres.' } },
        { nl: 'Na vaak frezen is de kap te kort: een {t:Kappenwissel|kappenwissel}.', en: 'After many dressings the tip is too short: a {t:Cap change|cap change}.', cue: { Kappenwissel: 'cap' }, focus: 'cap', points: ['t1.2'],
          say: { nl: 'Na een aantal keer frezen is de kap te kort. Dan volgt een {t:Kappenwissel|kappenwissel}. Een automatische wisselaar trekt de oude kap eraf en drukt een nieuwe op de schacht, de watergekoelde houder.', en: 'After a number of dressings the tip is too short. Then comes a {t:Cap change|cap change}. An automatic changer pulls the old tip off and presses a new one onto the shank, the water-cooled holder.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.9, title: { nl: 'De stepper', en: 'The stepper' },
      beats: [
        { nl: 'De stepper verhoogt de stroom zodat de stroomdichtheid gelijk blijft: nieuw = oud × (d2 / d1)².', en: 'The stepper raises the current so the current density stays the same: new = old × (d2 / d1)².', focus: 'stepper', points: ['t2.1'],
          say: { nl: 'Tussen twee keer frezen groeit het kapvlak weer. De stepper verhoogt dan de stroom, zodat de stroom per vierkante millimeter kapvlak gelijk blijft. De regel is dat de nieuwe stroom gelijk is aan de oude stroom, maal de nieuwe doorsnede gedeeld door de oude, in het kwadraat.', en: 'Between two dressings the tip face grows again. The stepper then raises the current, so the current per square millimetre of tip face stays the same. The rule is that the new current equals the old current, times the new diameter divided by the old one, squared.' } },
        { nl: 'Voorbeeld: {n:9.0} kA op Ø{n:6} mm is {n:28.3} mm², dus {n:318} A per mm².', en: 'Example: {n:9.0} kA on Ø{n:6} mm is {n:28.3} mm², so {n:318} A per mm².', read: { nl: '{n:9000} A / {n:28.3} mm² = {n:318} A/mm²', en: '{n:9000} A / {n:28.3} mm² = {n:318} A/mm²' }, focus: 'stepper', points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld last een tang op {n:9.0} kiloampère met een kapvlak van {n:6} millimeter. Dat is {n:28.3} vierkante millimeter, dus {n:9000} gedeeld door {n:28.3} is {n:318} ampère per vierkante millimeter.', en: 'In the example a gun welds at {n:9.0} kiloamps with a tip face of {n:6} millimetres. That is {n:28.3} square millimetres, so {n:9000} divided by {n:28.3} is {n:318} amps per square millimetre.' } },
        { nl: 'Na {n:250} punten is het kapvlak Ø{n:6.5} mm: {n:10.6} kA, {n:17}% meer.', en: 'After {n:250} welds the tip face is Ø{n:6.5} mm: {n:10.6} kA, {n:17}% more.', read: { nl: '{n:9.0} × {n:33.2} / {n:28.3} = {n:10.6} kA', en: '{n:9.0} × {n:33.2} / {n:28.3} = {n:10.6} kA' }, focus: 'stepper', points: ['ex.text.2'],
          say: { nl: 'Na {n:250} punten is het kapvlak {n:6.5} millimeter, dus {n:33.2} vierkante millimeter. Om {n:318} ampère per vierkante millimeter te houden is {n:10.6} kiloampère nodig, {n:17} procent meer. De stepper loopt daar in stapjes naartoe en springt na het frezen terug naar {n:9.0} kiloampère.', en: 'After {n:250} welds the tip face is {n:6.5} millimetres, so {n:33.2} square millimetres. To keep {n:318} amps per square millimetre you need {n:10.6} kiloamps, {n:17} percent more. The stepper walks up to that in small steps and jumps back to {n:9.0} kiloamps after dressing.' } },
        { nl: 'Bij Ø{n:7.5} mm zou {n:14.1} kA nodig zijn, {n:56}% meer: een nieuwe freesbeitel.', en: 'At Ø{n:7.5} mm {n:14.1} kA would be needed, {n:56}% more: a new dresser blade.', read: { nl: '{n:9.0} × {n:44.2} / {n:28.3} = {n:14.1} kA', en: '{n:9.0} × {n:44.2} / {n:28.3} = {n:14.1} kA' }, focus: 'stepper', points: ['ex.text.3'],
          say: { nl: 'Maar de freesbeitel is bot en het kapvlak groeit door naar {n:7.5} millimeter, dus {n:44.2} vierkante millimeter. Dan zou {n:14.1} kiloampère nodig zijn, {n:56} procent meer. Dat haalt geen stepper zonder spatten. De oplossing is een nieuwe freesbeitel.', en: 'But the dresser blade is blunt and the tip face keeps growing to {n:7.5} millimetres, so {n:44.2} square millimetres. Then {n:14.1} kiloamps would be needed, {n:56} percent more. No stepper reaches that without spatter. The fix is a new dresser blade.' } },
        { nl: 'Na het frezen springt de stepper terug: een korte curve betekent dat de frees werkt.', en: 'After dressing the stepper jumps back: a short curve means the dresser works.', focus: 'stepper', points: ['t2.2'],
          say: { nl: 'Na het frezen springt de stepper terug naar de basisstroom. Een korte stepper-curve betekent dat de frees zijn werk doet. Staat de stepper al op een hoog percentage, dan maskeert hij slijtage die de frees had moeten weghalen.', en: 'After dressing the stepper jumps back to the base current. A short stepper curve means the dresser does its job. If the stepper already sits at a high percentage, it masks wear the dresser should have removed.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.9, title: { nl: 'Controleren', en: 'Checking' },
      beats: [
        { nl: 'Een {t:Kapafdruk|kapafdruk} op carbonpapier: rond, gecentreerd en op maat.', en: 'A {t:Tip imprint|tip imprint} on carbon paper: round, centred and true to size.', cue: { Kapafdruk: 'imprint' }, focus: 'imprint', points: ['t3.1'],
          say: { nl: 'De insteller controleert het frezen met een {t:Kapafdruk|kapafdruk}. De tang knijpt op een stukje papier met carbon, en de afdruk laat zien of het kapvlak rond, gecentreerd en op maat is. Nieuwere cellen meten dat met een camera na elke freesbeurt.', en: 'The setter checks the dressing with a {t:Tip imprint|tip imprint}. The gun squeezes a piece of carbon paper, and the print shows whether the tip face is round, centred and true to size. Newer cells measure that with a camera after every dressing.' } },
        { nl: 'Ook het {t:Koelwater|koelwater}: valt het weg, dan paddenstoelen de kappen snel uit.', en: 'Also the {t:Cooling water|cooling water}: if it fails, the tips mushroom out fast.', cue: { Koelwater: 'water' }, focus: 'water', points: ['t3.2'],
          say: { nl: 'Hij checkt ook het {t:Koelwater|koelwater}. De kappen worden van binnen gekoeld. Valt het debiet weg, dan worden ze heet en zacht en paddenstoelen ze in een paar honderd punten uit. Een dichtgeslibd filter is een bekende oorzaak.', en: 'He also checks the {t:Cooling water|cooling water}. The tips are cooled from inside. If the flow drops, they get hot and soft and mushroom out within a few hundred welds. A clogged filter is a known cause.' } },
        { nl: 'De {t:Uitlijning|uitlijning}: staan de kappen scheef, dan wordt de lens ovaal en te klein.', en: 'The {t:Alignment|alignment}: if the tips are skewed, the nugget turns oval and too small.', cue: { Uitlijning: 'align' }, focus: 'align', points: ['t4.1'],
          say: { nl: 'Dan de {t:Uitlijning|uitlijning}. De twee kappen moeten recht tegenover elkaar staan. Staan ze scheef of verschoven, dan wordt de lens ovaal en te klein, en slijten de kappen scheef.', en: 'Then the {t:Alignment|alignment}. The two tips must face each other squarely. If they are skewed or shifted, the nugget turns oval and too small, and the tips wear unevenly.' } },
        { nl: 'Eerst kappen, frees, water, uitlijning en kracht; pas daarna de stroom.', en: 'First tips, dresser, water, alignment and force; only then the current.', focus: 'check', points: ['t4.2'],
          say: { nl: 'Zo werkt een goede insteller. Eerst checkt hij de kappen en de frees. Dan het koelwater, de uitlijning en de tangkracht. Daarvoor zet hij een krachtmeter tussen de kappen. Pas daarna gaat hij aan de stroom zitten. Meer stroom op een slechte kap geeft spatten en deuken, geen betere las.', en: 'This is how a good setter works. First he checks the tips and the dresser. Then the cooling water, the alignment and the gun force. For that he puts a force meter between the tips. Only then does he touch the current. More current on a bad tip gives spatter and dents, not a better weld.' } },
      ],
    },
  ],
  skip: [],
};

const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}
beatTimes(spec.scenes, plainWords, beatStarts);

// ---------------------------------------------------------------- cameras
// scene 2: along the joint, then (beat 2) over to the dresser, where the tip change is shown
const dressAt = C.B[1][1];
const CAM = [
  { from: cam([WELDS[7] - 10, -40, 90], 480, [180, 220]), to: cam([WELDS[7] + 10, -40, 90], 440, [180, 220]) },
  { from: cam([WELDS[7], -40, SB + 10], 420, [180, 220]), to: cam([DRESS_X - 20, 0, SB + 20], 360, [190, 220]), a: dressAt, b: dressAt + 0.05 },
  { from: cam([WELDS[7], 0, SB], 300, [190, 230]), to: cam([WELDS[7], 0, SB], 280, [190, 230]) },
  { from: cam([WELDS[7], 0, SB], 280, [190, 230]), to: cam([WELDS[7], 0, SB], 260, [190, 230]) },
];

// ---------------------------------------------------------------- page
const svg = svgOf(['lead', 'loupe', 'counter', 'stepper', 'imprint', 'check']);
const script = stageScriptOf(join(HERE, 'stage.js'), { cams: CAM });
const label = {
  nl: 'Een robot met een puntlastang boven twee overlappende stalen platen en een kappenfrees; daarnaast de puntenteller, de stroom van de stepper tegen het aantal punten, een kapafdruk op carbonpapier, een doorsnede van het laspunt en de volgorde van een goede insteller.',
  en: 'A robot with a spot-weld gun over two overlapping steel sheets and a tip dresser; beside them the weld counter, the stepper current against the number of welds, a tip imprint on carbon paper, a section of the weld and the order of a good setter.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
