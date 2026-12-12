// Dev tool, not shipped. Builds the lesson film "Spreiding: gewone en speciale oorzaken / Variation: common and special
// causes" for the lesson eng.quality.variation (level 1 of the topic Spreiding en procesgeschiktheid of Kwaliteit: de
// basis). Film split (11 Dec 2026): the old film (id eng.quality.tolerance) served three lessons and is retired; this film
// carries every point of the variation lesson: spread, mean and sigma, the normal distribution and real data that is not a
// bell, common cause and the system, special cause and its patterns, Deming, the Monday jump with its fix, tampering and the
// question to ask first. It opens with the lathe, the bench and the rack, reuses the old scenes 4 to 6 and adds the beats the
// old film lacked. Tolerances became a text lesson; capability is films/eng.quality.capability. The room (the lathe, the
// bench, the spread rack) and the stage library are in films/eng.quality.tolerance (room.mjs, stage-lib.js).
//
//   node films/eng.quality.variation/build.mjs            build the page
//   node films/eng.quality.variation/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.quality.variation.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.quality.tolerance/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const VAR = 'eng.quality.variation';
const { cam, RACK } = FILM_CAMS;
const CAMS = [
  { from: cam([-100, 0, 60], 640), to: cam([-100, 0, 60], 600) },
  { from: cam([-120, 0, 66], 560), to: cam(RACK, 440, 154), a: 0.1, b: 0.3 },
  { from: cam([-262, 4, 82], 250, 150), to: cam([-258, 4, 84], 230, 150) },
  { from: cam([-226, 10, 62], 200, 200), to: cam([40, -14, 88], 380, 210), a: 0.57, b: 0.67 },
];
const spec = {
  id: VAR,
  title: { nl: 'Spreiding: gewone en speciale oorzaken', en: 'Variation: common and special causes' },
  lessons: [VAR],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['cRuler', 'cShapes', 'cPat', 'cDem', 'rSys', 'hSig', 'rCom', 'rJump', 'rBase', 'tampSvg'] },
  scenes: [
    {
      id: 's1', lesson: VAR, level: 1, still: 0.5, title: { nl: 'De assen van de draaibank', en: 'The shafts of the lathe' },
      beats: [
        { nl: 'Een draaibank maakt assen, de meettafel meet ze, het rek sorteert ze op maat.', en: 'A lathe makes shafts, the bench measures them, the rack sorts them by size.', focus: ['rack'], points: [],
          say: { nl: 'Een draaibank maakt assen, de meettafel meet ze en het rek sorteert ze op maat. Geen twee zijn gelijk. Zo beschrijf je dat verschil, en zo ga je er verstandig mee om.', en: 'A lathe makes shafts, the bench measures them and the rack sorts them by size. No two are the same. This is how you describe that difference, and how to deal with it sensibly.' } },
      ],
    },
    {
      id: 's2', lesson: VAR, level: 1, still: 0.8, title: { nl: 'Spreiding', en: 'Variation' },
      beats: [
        { nl: 'Geen twee assen zijn gelijk, ook niet met een minuut ertussen. Elke as valt in het vak van zijn maat.', en: 'No two shafts are the same, even a minute apart. Each shaft drops into the lane of its size.', focus: ['rack'], points: ['t1.1'],
          say: { nl: 'Geen twee onderdelen zijn gelijk, ook niet van dezelfde machine met een minuut ertussen. Elke gemeten as valt in het vak van zijn maat. Engineers beschrijven die spreiding met twee getallen.', en: 'No two parts are the same, not even from the same machine a minute apart. Each measured shaft drops into the lane of its size. Engineers describe that variation with two numbers.' } },
        { nl: 'Het {t:Gemiddelde|gemiddelde}: waar het proces zit. Van deze {n:25} assen {n:20.003}.', en: 'The {t:Mean|mean}: where the process sits. For these {n:25} shafts {n:20.003}.', cue: { Gemiddelde: 'mean' }, focus: ['mean'], points: ['t1.2', 'ex.text.1'],
          say: { nl: 'Het {t:Gemiddelde|gemiddelde} zegt waar het proces zit. Van deze {n:25} assen is het {n:20.003}.', en: 'The {t:Mean|mean} says where the process sits. For these {n:25} shafts it is {n:20.003}.' } },
        { nl: 'De {t:Standaardafwijking|standaardafwijking} σ: hoe breed het spreidt. Hier {n:0.008} mm.', en: 'The {t:Standard deviation|standard deviation} σ: how wide it spreads. Here {n:0.008} mm.', cue: { Standaardafwijking: 'sigma' }, focus: ['sigma'], points: ['t1.2', 'ex.text.1'],
          say: { nl: 'De {t:Standaardafwijking|standaardafwijking}, sigma, is de typische afstand van een as tot het gemiddelde. Hier is dat {n:0.008} millimeter. Kleine sigma betekent dat de assen dicht bij elkaar liggen. Bij grote sigma liggen ze alle kanten op.', en: 'The {t:Standard deviation|standard deviation}, sigma, is the typical distance of a shaft from the mean. Here that is {n:0.008} millimetres. A small sigma means the shafts lie close together. With a large sigma they lie all over the place.' } },
        { nl: 'De {t:Normale verdeling|normale verdeling}: {n:68}% binnen 1σ, {n:95}% binnen 2σ, {n:99.7}% binnen 3σ.', en: 'The {t:Normal distribution|normal distribution}: {n:68}% within 1σ, {n:95}% within 2σ, {n:99.7}% within 3σ.', cue: { 'Normale verdeling': 'curve' }, focus: ['curve'], points: ['t2.1', 'ex.text.1'],
          say: { nl: 'Veel metingen volgen een {t:Normale verdeling|normale verdeling}, de klokvorm. De meeste delen liggen rond het gemiddelde en steeds minder verder weg. Dan valt {n:68} procent binnen één sigma, {n:95} procent binnen twee en {n:99.7} procent binnen drie.', en: 'Many measurements follow a {t:Normal distribution|normal distribution}, the bell shape. Most parts lie around the mean and fewer and fewer further away. Then {n:68} percent falls within one sigma, {n:95} percent within two and {n:99.7} percent within three.' } },
        { nl: 'Deze assen: 3σ = {n:0.024}, dus {n:19.979} tot {n:20.027}. Spec {n:19.95} tot {n:20.05} (±{n:0.05}).', en: 'These shafts: 3σ = {n:0.024}, so {n:19.979} to {n:20.027}. Spec {n:19.95} to {n:20.05} (±{n:0.05}).', focus: ['curve'], points: ['ex.text.1'],
          say: { nl: 'Bij deze assen ligt bijna alles ruim binnen de specgrenzen.', en: 'For these shafts nearly everything lies well within the spec limits.' } },
        { nl: 'Gemiddeld {n:10.00} en σ {n:0.01}: bijna alles tussen {n:9.97} en {n:10.03}.', en: 'A mean of {n:10.00} and σ of {n:0.01}: nearly all between {n:9.97} and {n:10.03}.', focus: ['ruler'], points: ['t2.2'],
          say: { nl: 'Een andere maat doet hetzelfde. Bij een gemiddelde van {n:10.00} millimeter en een sigma van {n:0.01} ligt bijna alles binnen drie honderdsten van het gemiddelde.', en: 'Another size does the same. With a mean of {n:10.00} millimetres and a sigma of {n:0.01}, nearly everything lies within three hundredths of the mean.' } },
        { nl: 'Echte data is niet altijd een nette klok: slijtage geeft een helling, twee machines twee bulten.', en: 'Real data is not always a neat bell: wear gives a slope, two machines give two bumps.', focus: ['shapes'], points: ['t2.2'],
          say: { nl: 'Echte data is niet altijd een nette klok. Slijtage van het gereedschap geeft een helling. Twee machines door elkaar geven twee bulten.', en: 'Real data is not always a neat bell. Tool wear gives a slope. Two machines mixed together give two bumps.' } },
      ],
    },
    {
      id: 's3', lesson: VAR, level: 1, still: 0.8, title: { nl: 'Gewoon of speciaal', en: 'Common or special' },
      beats: [
        { nl: '{t:Gewone oorzaak|Gewone oorzaak}: vele kleine bronnen die er altijd zijn. Materiaal, warmte, speling.', en: '{t:Common cause|Common cause}: many small sources that are always there. Material, heat, play.', cue: { 'Gewone oorzaak': 'common' }, focus: ['common'], points: ['t3.1', 'ex.text.1'],
          say: { nl: 'Spreiding met een {t:Gewone oorzaak|gewone oorzaak} komt uit vele kleine bronnen die er altijd zijn. Het materiaal, de temperatuur, de speling in de spil en hoe de operator het doet. Dat geeft een stabiele, voorspelbare spreiding. Bij deze assen zie je precies dat, dus blijf van de machine af.', en: 'Spread from a {t:Common cause|common cause} comes from many small sources that are always there. The material, the temperature, the play in the spindle and how the operator does it. That gives a stable, predictable spread. For these shafts that is exactly what you see, so keep your hands off the machine.' } },
        { nl: 'Kleiner maken kan alleen door het systeem te veranderen. Dat besluit het management.', en: 'Only changing the system makes it smaller. That is a management decision.', focus: ['sys'], points: ['t3.2'],
          say: { nl: 'Die spreiding krijg je alleen omlaag door het systeem te veranderen. Een betere machine, een andere opspanning of een andere methode. Dat is een beslissing van het management.', en: 'You only bring that spread down by changing the system. A better machine, another fixture or another method. That is a decision for management.' } },
        { nl: '{t:Speciale oorzaak|Speciale oorzaak}: een concrete gebeurtenis. Je ziet een sprong, een trend of een uitschieter.', en: '{t:Special cause|Special cause}: a specific event. You see a jump, a trend or an outlier.', cue: { 'Speciale oorzaak': 'pat' }, focus: ['pat'], points: ['t4.1'],
          say: { nl: 'Een {t:Speciale oorzaak|speciale oorzaak} komt van een concrete gebeurtenis. Een gebroken beitel, een nieuwe rol staal, een koude machine op maandagochtend of een nieuwe operator. Je ziet een sprong, een trend of een uitschieter, één punt ver van de rest. Die zoek je op, los je op en voorkom je.', en: 'A {t:Special cause|special cause} comes from a specific event. A broken tool, a new coil of steel, a cold machine on Monday morning or a new operator. You see a jump, a trend or an outlier, one point far from the rest. You look for it, fix it and prevent it.' } },
        { nl: 'Deming: meer dan {n:90}% van de problemen zit in het systeem, niet bij mensen.', en: 'Deming: over {n:90}% of the problems sit in the system, not in people.', focus: ['dem'], points: ['t4.2'],
          say: { nl: 'Volgens kwaliteitspionier W. Edwards Deming zit meer dan {n:90} procent van de problemen in het systeem, niet bij mensen.', en: 'According to quality pioneer W. Edwards Deming, over {n:90} percent of the problems sit in the system, not in people.' } },
        { nl: 'Maandag 06:00 gemiddeld {n:20.025}, om 07:00 weer {n:20.005}. Een speciale oorzaak.', en: 'Monday 06:00 a mean of {n:20.025}, at 07:00 back to {n:20.005}. A special cause.', focus: ['jump'], points: ['ex.text.2'],
          say: { nl: 'Maandag om zes uur is het gemiddelde van de eerste {n:10} assen hoog en om zeven uur weer normaal. Die sprong is een speciale oorzaak.', en: 'On Monday at six the average of the first {n:10} shafts is high, and at seven it is normal again. That jump is a special cause.' } },
        { nl: 'Een koude machine. De oplossing: {n:20} minuten opwarmen, niet aan de offsets draaien.', en: 'A cold machine. The fix: a {n:20}-minute warm-up, not turning the offsets.', focus: ['jump'], points: ['ex.text.2'],
          say: { nl: 'De machine is koud na het weekend, en de maten verschuiven tijdens het opwarmen. De oplossing is een opwarmprogramma van {n:20} minuten, niet elk uur aan de offsets draaien.', en: 'The machine is cold after the weekend, and the sizes shift while it warms up. The fix is a warm-up program of {n:20} minutes, not turning the offsets every hour.' } },
      ],
    },
    {
      id: 's4', lesson: VAR, level: 1, still: 0.8, title: { nl: 'Bijsturen op ruis', en: 'Chasing noise' },
      beats: [
        { nl: 'Een stabiel proces. De operator draait na elke as de offset bij met de laatste afwijking.', en: 'A stable process. After every shaft the operator turns the offset by the last deviation.', focus: ['knob'], points: ['t5.1'],
          say: { nl: 'Een operator die het goed bedoelt, stelt na elke as de offset bij. Dat is de correctiewaarde in het machineprogramma. Hij corrigeert met de afwijking van de laatste as.', en: 'An operator who means well adjusts the offset after every shaft. That is the correction value in the machine program. He corrects by the deviation of the last shaft.' } },
        { nl: '{t:Tampering|Tampering} (overbijsturen): bijsturen op ruis. Er komt een tweede ruis bovenop.', en: '{t:Tampering|Tampering}: chasing noise. A second noise lands on top of the first.', cue: { Tampering: 'knob' }, focus: ['knob'], points: ['t5.1'],
          say: { nl: 'Dat heet overbijsturen, in het Engels tampering. Je stuurt bij op ruis. Elke afwijking is vooral toeval, dus wie daarop corrigeert, zet er een tweede ruis bovenop.', en: 'That is called tampering, chasing noise. Each deviation is mostly chance, so correcting for it adds a second noise on top.' } },
        { nl: 'De stapels worden breder: zo’n {n:40}% meer spreiding.', en: 'The stacks get wider: about {n:40}% more spread.', focus: ['rack'], points: ['t5.1'],
          say: { nl: 'De stapels worden breder. De spreiding wordt zo’n {n:40} procent groter.', en: 'The stacks get wider. The spread grows by about {n:40} percent.' } },
        { nl: 'Eerst vragen: is er iets veranderd, of is dit gewoon hoe breed het proces is?', en: 'Ask first: did something change, or is this just how wide the process is?', focus: ['rack'], points: ['t5.2'],
          say: { nl: 'Vraag dus eerst of er iets veranderd is, of dat dit gewoon is hoe breed het proces is. Gewone spreiding behandelen als een speciale oorzaak maakt het erger.', en: 'So ask first whether something has changed, or whether this is just how wide the process is. Treating common spread as a special cause makes it worse.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Drie plekken naast elkaar. Een CNC-draaibank die assen draait: een onderkast met een spaanlade, een behuizing met een venster waarachter de klauwplaat, de as en de revolver met de wisselplaat, een bedieningspaneel met de offsetknop en een signaalzuil. Een meettafel met een micrometer, een bakje assen en een doosje wisselplaten. Een spreidingsrek op een tafel: negentien vakken achter glas en twee poortjes op de specgrenzen; elke gemeten as valt in het vak van zijn maat, zodat de stapels een klokvorm vormen. Erover de grafieken, elk gemarkeerd als voorbeeld: het histogram met gemiddelde, standaardafwijking en klokvorm, een getallenlijn met drie sigma, de vormen van echte data, de verloopkaart met gewone en speciale oorzaken, de patronen van een speciale oorzaak, Deming en de spreiding bij bijsturen.',
  en: 'Three places side by side. A CNC lathe turning shafts: a base cabinet with a chip drawer, an enclosure with a window showing the chuck, the shaft and the turret with its insert, a control panel with the offset knob and a signal tower. A measuring bench with a micrometer, a tray of shafts and a box of inserts. A spread rack on a table: nineteen lanes behind glass and two gates at the spec limits; each measured shaft drops into the lane of its size, so the stacks form a bell curve. Over it the charts, each marked as an example: the histogram with mean, standard deviation and bell curve, a number line with three sigma, the shapes of real data, the run chart with common and special causes, the patterns of a special cause, Deming and the spread under tampering.',
};

await buildFilm(spec, { cams: CAMS, stage: join(HERE, 'stage.js'), label, audit: process.argv.includes('--audit') });
