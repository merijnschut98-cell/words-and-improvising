// Dev tool, not shipped. Builds the lesson film "Procesgeschiktheid: Cp en Cpk / Capability: Cp and Cpk" for the lesson
// eng.quality.capability (level 2 of the topic Spreiding en procesgeschiktheid of Kwaliteit: de basis). Film split (11 Dec
// 2026): the old film (id eng.quality.tolerance) served three lessons and is retired; this film carries every point of the
// capability lesson: capability and Cp with the share of the tolerance the spread uses, the bore of the worked example, Cpk and
// what a shifted process does to it, the targets in ppm, short term against overall (Ppk), what the gap between Cp and Cpk
// tells you to fix and how many parts a study needs. It opens with the rack of the example, reuses the old scenes 7 to 9 and
// adds the beats the old film lacked. The room and the stage library are in films/eng.quality.tolerance (room.mjs, stage-lib.js).
//
//   node films/eng.quality.capability/build.mjs            build the page
//   node films/eng.quality.capability/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.quality.capability.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.quality.tolerance/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const CPB = 'eng.quality.capability';
const { cam, RACK } = FILM_CAMS;
const CAMS = [
  { from: cam([-100, 0, 60], 640), to: cam(RACK, 530, 114), a: 0.2, b: 0.8 },
  { from: cam(RACK, 440, 154), to: cam(RACK, 420, 154) },
  { from: cam(RACK, 420, 154), to: cam(RACK, 410, 154) },
  { from: cam([-100, 0, 60], 640, 150), to: cam([-100, 0, 60], 610, 150) },
];
const spec = {
  id: CPB,
  title: { nl: 'Procesgeschiktheid: Cp en Cpk', en: 'Capability: Cp and Cpk' },
  lessons: [CPB],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['cUse', 'cFix', 'cSize', 'hPpm', 'pTot'] },
  scenes: [
    {
      id: 's1', lesson: CPB, level: 2, still: 0.5, title: { nl: 'De boringen in het rek', en: 'The bores in the rack' },
      beats: [
        { nl: 'Vijftig boringen liggen in het rek, tussen de twee grenzen. Past de spreiding?', en: 'Fifty bores sit in the rack, between the two limits. Does the spread fit?', focus: ['rack'], points: [],
          say: { nl: 'In het rek liggen {n:50} gemeten boringen, tussen de twee specgrenzen. De vraag is of de spreiding in de tolerantie past, en of het proces in het midden zit.', en: 'In the rack lie {n:50} measured bores, between the two spec limits. The question is whether the spread fits in the tolerance, and whether the process sits in the middle.' } },
      ],
    },
    {
      id: 's2', lesson: CPB, level: 2, still: 0.75, title: { nl: 'Past het?', en: 'Does it fit?' },
      beats: [
        { nl: '{t:Procesgeschiktheid|Procesgeschiktheid}: past de spreiding van het proces in de tolerantie?', en: '{t:Capability|Capability}: does the spread of the process fit the tolerance?', cue: { Procesgeschiktheid: 'rack' }, focus: ['rack'], points: ['t1.1'],
          say: { nl: '{t:Procesgeschiktheid|Procesgeschiktheid} zegt of een proces binnen de tolerantie kan blijven. Je vergelijkt de spreiding van het proces met de breedte van de tolerantie.', en: '{t:Capability|Capability} says whether a process can stay within the tolerance. You compare the spread of the process with the width of the tolerance.' } },
        { nl: '{t:Cp|Cp} = tolerantiebreedte gedeeld door 6σ. Tolerantie {n:0.10}, 6σ {n:0.075}: Cp {n:1.33}.', en: '{t:Cp|Cp} = tolerance width divided by 6σ. Tolerance {n:0.10}, 6σ {n:0.075}: Cp {n:1.33}.', cue: { Cp: 'use' }, focus: ['use'], points: ['t1.2'],
          say: { nl: '{t:Cp|Cp} is de tolerantiebreedte gedeeld door zes sigma, omdat drie sigma aan weerszijden {n:99.7} procent van de delen bevat. Neem een tolerantie van {n:0.10} millimeter en een sigma van {n:0.0125}. Dan is zes sigma {n:0.075} en de Cp {n:1.33}. De spreiding gebruikt driekwart van de tolerantie.', en: '{t:Cp|Cp} is the tolerance width divided by six sigma, because three sigma on either side holds {n:99.7} percent of the parts. Take a tolerance of {n:0.10} millimetres and a sigma of {n:0.0125}. Then six sigma is {n:0.075} and the Cp is {n:1.33}. The spread uses three quarters of the tolerance.' } },
        { nl: 'Boring Ø{n:30} +{n:0.04}/0. {n:50} delen: gemiddeld {n:30.026}, σ {n:0.004}.', en: 'Bore Ø{n:30} +{n:0.04}/0. {n:50} parts: a mean of {n:30.026}, σ {n:0.004}.', focus: ['rack'], points: ['ex.text.1'],
          say: { nl: 'Een voorbeeld. Een boring van {n:30} millimeter, nul tot plus {n:0.04}, heeft grenzen {n:30.000} en {n:30.040}. Vijftig delen geven gemiddeld {n:30.026} met een sigma van {n:0.004}.', en: 'An example. A bore of {n:30} millimetres, zero to plus {n:0.04}, has limits {n:30.000} and {n:30.040}. Fifty parts give a mean of {n:30.026} with a sigma of {n:0.004}.' } },
        { nl: 'De tolerantie is {n:0.040} breed, 6σ is {n:0.024}: Cp {n:1.67}. De spreiding is prima.', en: 'The tolerance is {n:0.040} wide, 6σ is {n:0.024}: Cp {n:1.67}. The spread is fine.', focus: ['cp'], points: ['ex.text.1'],
          say: { nl: 'De tolerantie is {n:0.040} breed en zes sigma is {n:0.024}. Daarmee is de Cp van deze boring {n:1.67}. De spreiding is prima.', en: 'The tolerance is {n:0.040} wide and six sigma is {n:0.024}. So the Cp of this bore is {n:1.67}. The spread is fine.' } },
        { nl: 'Cp kijkt alleen naar de breedte, alsof het proces precies in het midden zit.', en: 'Cp looks only at the width, as if the process sat exactly in the middle.', focus: ['cp'], points: ['t1.2'],
          say: { nl: 'Cp kijkt alleen naar de breedte. Het zegt alleen of het proces zou passen als het precies in het midden zat.', en: 'Cp looks only at the width. It only says whether the process would fit if it sat exactly in the middle.' } },
      ],
    },
    {
      id: 's3', lesson: CPB, level: 2, still: 0.6, title: { nl: 'Waar het nu zit', en: 'Where it sits now' },
      beats: [
        { nl: '{t:Cpk|Cpk}: van het gemiddelde tot de dichtstbijzijnde grens, gedeeld door 3σ.', en: '{t:Cpk|Cpk}: from the mean to the nearest limit, divided by 3σ.', cue: { Cpk: 'cpk' }, focus: ['cpk'], points: ['t2.1'],
          say: { nl: '{t:Cpk|Cpk} telt het centreren mee. Het is de afstand van het gemiddelde tot de dichtstbijzijnde specgrens, gedeeld door drie sigma.', en: '{t:Cpk|Cpk} counts the centring too. It is the distance from the mean to the nearest spec limit, divided by three sigma.' } },
        { nl: 'Hetzelfde proces {n:0.025} naar de bovengrens: Cp blijft {n:1.33}, Cpk wordt {n:0.67}.', en: 'The same process {n:0.025} toward the upper limit: Cp stays {n:1.33}, Cpk becomes {n:0.67}.', focus: ['use'], points: ['t2.2'],
          say: { nl: 'Schuif hetzelfde proces {n:0.025} millimeter naar de bovengrens. Dan is er nog {n:0.025} over, en dat is te weinig voor drie sigma. De Cpk wordt {n:0.67}. Cp blijft {n:1.33}, maar nu maak je afkeur. Cpk is nooit hoger dan Cp. Ze zijn alleen gelijk als het proces precies in het midden zit.', en: 'Shift the same process {n:0.025} millimetres toward the upper limit. Then {n:0.025} is left, and that is too little for three sigma. The Cpk becomes {n:0.67}. Cp stays {n:1.33}, but now you make scrap. Cpk is never higher than Cp. They are only equal when the process sits exactly in the middle.' } },
        { nl: 'De boring: gemiddeld {n:30.026} zit dicht tegen de bovengrens, Cpk {n:1.17}. Te laag voor {n:1.33}.', en: 'The bore: a mean of {n:30.026} sits close to the upper limit, Cpk {n:1.17}. Too low for {n:1.33}.', focus: ['cpk'], points: ['ex.text.2'],
          say: { nl: 'Terug naar de boring. Het gemiddelde {n:30.026} zit dicht tegen de bovengrens, dus de Cpk is {n:1.17}. Dat is niet geschikt tegen een doel van {n:1.33}.', en: 'Back to the bore. The mean {n:30.026} sits close to the upper limit, so the Cpk is {n:1.17}. That is not good enough against a target of {n:1.33}.' } },
        { nl: 'Eén offset van −{n:0.006}: gemiddeld {n:30.020}, Cpk {n:1.67}. Geen investering.', en: 'One offset of −{n:0.006}: a mean of {n:30.020}, Cpk {n:1.67}. No investment.', focus: ['cpk', 'rack'], points: ['ex.text.2'],
          say: { nl: 'Een offset van min {n:0.006} zet het gemiddelde op {n:30.020}. Dan is de Cpk {n:1.67}. Eén offset, geen investering.', en: 'An offset of minus {n:0.006} puts the mean at {n:30.020}. Then the Cpk is {n:1.67}. One offset, no investment.' } },
        { nl: 'Doel {n:1.33}: zo’n {n:63} {t:ppm|ppm} buiten spec. Cpk {n:1.67}: minder dan {n:1} ppm.', en: 'Target {n:1.33}: about {n:63} {t:ppm|ppm} out of spec. Cpk {n:1.67}: under {n:1} ppm.', cue: { ppm: 'ppm' }, focus: ['ppm'], points: ['t3.1'],
          say: { nl: 'Als doel is {n:1.33} het gangbare minimum voor lopende productie. Gecentreerd liggen de grenzen dan op vier sigma. Dat zijn zo’n {n:63} {t:ppm|ppm}, delen per miljoen, buiten de spec. Voor nieuwe processen en veiligheidskenmerken vragen klanten {n:1.67}, dat is vijf sigma, met minder dan {n:1} ppm erbuiten.', en: 'As a target, {n:1.33} is the usual minimum for running production. Centred, the limits then sit at four sigma. That is about {n:63} {t:ppm|ppm}, parts per million, out of spec. For new processes and safety characteristics customers ask {n:1.67}, that is five sigma, with under {n:1} ppm outside.' } },
        { nl: 'Cpk {n:1.0}: zo’n {n:2700} ppm. Eronder maak je elke dag afkeur.', en: 'Cpk {n:1.0}: about {n:2700} ppm. Below that you make scrap every day.', focus: ['ppm'], points: ['t3.2'],
          say: { nl: 'Bij een Cpk van {n:1.0} zijn dat zo’n {n:2700} ppm. Onder de {n:1.0} maak je elke dag afkeur en heb je meestal honderd procent controle nodig.', en: 'At a Cpk of {n:1.0} that is about {n:2700} ppm. Below {n:1.0} you make scrap every day and usually need a hundred percent inspection.' } },
      ],
    },
    {
      id: 's4', lesson: CPB, level: 2, still: 0.6, title: { nl: 'Over dagen', en: 'Over days' },
      beats: [
        { nl: 'Cp en Cpk gebruiken de korte termijn: kleine groepjes delen direct na elkaar.', en: 'Cp and Cpk use the short term: small groups of parts made one after another.', focus: ['ppk'], points: ['t4.1'],
          say: { nl: 'Cp en Cpk gebruiken de korte-termijnspreiding. Dat is de spreiding binnen kleine groepjes delen die direct na elkaar gemaakt zijn.', en: 'Cp and Cpk use the short-term spread. That is the spread within small groups of parts made directly one after another.' } },
        { nl: '{t:Ppk|Ppk} gebruikt de totale spreiding, ook het verloop over uren en dagen.', en: '{t:Ppk|Ppk} uses the overall spread, including the drift over hours and days.', cue: { Ppk: 'ppk' }, focus: ['ppk'], points: ['t4.1'],
          say: { nl: '{t:Ppk|Ppk} gebruikt de totale spreiding van alle gemeten delen, inclusief het verloop tussen uren en dagen. Klanten vragen hem bij een opstartstudie, vaak met een Ppk van minstens {n:1.67}.', en: '{t:Ppk|Ppk} uses the overall spread of all measured parts, including the drift between hours and days. Customers ask for it in a launch study, often with a Ppk of at least {n:1.67}.' } },
        { nl: 'Ppk veel lager dan Cpk? Dan zwerft het proces. Alleen zinvol bij een stabiel proces.', en: 'Ppk far below Cpk? Then the process wanders. Only meaningful for a stable process.', focus: ['ppk'], points: ['t4.2'],
          say: { nl: 'Ligt de Ppk veel lager dan de Cpk, dan zwerft het proces in de tijd. En geen van deze getallen zegt iets als het proces niet stabiel was tijdens de meting.', en: 'If the Ppk is far below the Cpk, the process wanders over time. And none of these numbers means anything if the process was not stable during the measurement.' } },
        { nl: 'Cp hoog, Cpk laag: centreren. Allebei laag: de spreiding moet omlaag.', en: 'Cp high, Cpk low: centre it. Both low: the spread must come down.', focus: ['fix'], points: ['t5.1'],
          say: { nl: 'Het verschil tussen Cp en Cpk vertelt je de oplossing. Cp hoog en Cpk laag betekent centreren, vaak met één offset. Allebei laag betekent dat de spreiding omlaag moet. Dat vraagt om opspanning, machine of methode, en dat kost echt geld.', en: 'The difference between Cp and Cpk tells you the fix. Cp high and Cpk low means centring, often with one offset. Both low means the spread must come down. That takes fixture, machine or method, and that costs real money.' } },
        { nl: 'Een Cpk uit {n:30} delen zegt weinig. Neem {n:50} of {n:100} delen, in {n:25} steekproeven.', en: 'A Cpk from {n:30} parts says little. Take {n:50} or {n:100} parts, in {n:25} subgroups.', focus: ['size'], points: ['t5.2'],
          say: { nl: 'Een Cpk uit {n:30} delen heeft een grote foutmarge. Voor een machinestudie willen klanten meestal minstens {n:50} delen. Voor een processtudie zo’n {n:100} of meer, in {n:25} steekproeven. De scherpe vraag is dus hoeveel stuks, over hoeveel dagen.', en: 'A Cpk from {n:30} parts has a large margin of error. For a machine study customers usually want at least {n:50} parts. For a process study about {n:100} or more, in {n:25} subgroups. So the sharp question is how many parts, over how many days.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Drie plekken naast elkaar. Een CNC-draaibank met venster, klauwplaat en offsetknop, een meettafel met een micrometer en een spreidingsrek op een tafel: negentien vakken achter glas en twee poortjes op de specgrenzen; de gemeten boringen vallen in het vak van hun maat, zodat de stapels een klokvorm vormen. Erover de grafieken, elk gemarkeerd als voorbeeld: een balk met de tolerantie en de zes sigma van het proces, het histogram met Cp en Cpk, de doelen in ppm, de korte-termijnkrommen met de totale spreiding voor Ppk, de twee oplossingen bij een lage Cpk en het aantal delen voor een studie.',
  en: 'Three places side by side. A CNC lathe with window, chuck and offset knob, a measuring bench with a micrometer and a spread rack on a table: nineteen lanes behind glass and two gates at the spec limits; the measured bores drop into the lane of their size, so the stacks form a bell curve. Over it the charts, each marked as an example: a bar with the tolerance and the six sigma of the process, the histogram with Cp and Cpk, the targets in ppm, the short-term curves with the overall spread for Ppk, the two fixes for a low Cpk and the number of parts for a study.',
};

await buildFilm(spec, { cams: CAMS, stage: join(HERE, 'stage.js'), label, audit: process.argv.includes('--audit') });
