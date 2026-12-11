// Dev tool, not shipped. Builds the lesson film "Een regelkaart slaat alarm / A control chart raises the alarm" for the lesson
// eng.quality.spc (Regelkaarten (SPC), level 2 of the topic SPC en regelkaarten of Kwaliteit: de basis). Film split (11 Dec
// 2026): the old film served three lessons; this lesson keeps the film id with the first four scenes (the five shafts every
// hour, the X-bar and R chart, seven rising in a row, stop and look) and the beats the lesson adds: where the chart comes from,
// what the limits sit on, control limits against spec limits, the four rules with the trade-off of more rules and the sharp
// question at the board. Tampering is films/eng.spc.tampering; the chart choice became a text lesson with a picture. The
// room (the lathe, the bench, the SPC board, the funnel table) and the stage library are in this folder (room.mjs,
// stage-lib.js).
//
//   node films/eng.quality.spc/build.mjs            build the page
//   node films/eng.quality.spc/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.quality.spc.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from './room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SPC = 'eng.quality.spc';
const { cam } = FILM_CAMS;
const CAMS = [
  { from: cam([-60, 0, 50], 660), to: cam([-100, 0, 55], 480), a: 0.3, b: 0.6 },
  { from: cam([20, -20, 72], 330, 110), to: cam([30, -20, 72], 300, 105) },
  { from: cam([30, -20, 72], 300, 105), to: cam([30, -20, 72], 290, 105) },
  { from: cam([-95, 0, 62], 570), to: cam([-175, 10, 50], 330), a: 0.5, b: 0.72 },
];
const spec = {
  id: SPC,
  title: { nl: 'Een regelkaart slaat alarm', en: 'A control chart raises the alarm' },
  lessons: [SPC],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['cShew', 'cSigma3', 'cSpecs', 'cTrade', 'cAsk'] },
  scenes: [
    {
      id: 's1', lesson: SPC, level: 2, still: 0.85, title: { nl: 'Elk uur vijf assen', en: 'Five shafts every hour' },
      beats: [
        { nl: '{t:SPC|SPC}: een lopend proces bewaken met eenvoudige statistiek, zodat je een verandering op tijd ziet.', en: '{t:SPC|SPC}: watching a running process with simple statistics, so you see a change in time.', cue: { SPC: 'board' }, focus: ['board'], points: ['t1.1'],
          say: { nl: 'Een draaibank maakt de hele dag dezelfde as. {t:SPC|SPC} is statistische procesbeheersing. Je bewaakt het proces terwijl het draait, zodat je een verandering ziet voordat er slechte delen van komen.', en: 'A lathe makes the same shaft all day. {t:SPC|SPC} is statistical process control. You watch the process while it runs, so you see a change before it makes bad parts.' } },
        { nl: 'Deze draaibank maakt assen Ø{n:20} ±{n:0.05}.', en: 'This lathe makes shafts Ø{n:20} ±{n:0.05}.', focus: ['lathe'], points: ['ex.text.1'],
          say: { nl: 'Deze assen moeten {n:20} millimeter dik zijn, plus-min vijf honderdste.', en: 'These shafts must be {n:20} millimetres in diameter, plus or minus five hundredths.' } },
        { nl: 'Elk uur een {t:Steekproef|steekproef}: {n:5} assen direct na elkaar, alle vijf gemeten.', en: 'Every hour a {t:Subgroup|subgroup}: {n:5} shafts made one after another, all five measured.', cue: { Steekproef: 'sample' }, focus: ['sample'], points: ['t2.1', 'ex.text.1'],
          say: { nl: 'Elk uur neemt de operator een {t:Steekproef|steekproef} van {n:5} assen die direct na elkaar gemaakt zijn. Hij meet ze alle vijf.', en: 'Every hour the operator takes a {t:Subgroup|subgroup} of {n:5} shafts made one after another. He measures all five.' } },
        { nl: 'Op het bord de {t:Regelkaart|regelkaart}: een meting in de tijd, met een middellijn en twee grenzen.', en: 'On the board the {t:Control chart|control chart}: a measurement over time, with a centre line and two limits.', cue: { Regelkaart: 'board' }, focus: ['board'], points: ['t1.1'],
          say: { nl: 'De uitkomst gaat op de {t:Regelkaart|regelkaart} naast de machine. Dat is een meting uitgezet in de tijd, met een middellijn en twee regelgrenzen.', en: 'The result goes on the {t:Control chart|control chart} next to the machine. That is a measurement plotted over time, with a centre line and two control limits.' } },
        { nl: 'Bedacht door Walter Shewhart bij Bell Labs in de jaren twintig. Hij hangt nog op borden.', en: 'Invented by Walter Shewhart at Bell Labs in the 1920s. It still hangs on boards.', focus: ['shewhart'], points: ['t1.2'],
          say: { nl: 'Walter Shewhart bedacht de regelkaart in de jaren twintig bij Bell Labs. Hij hangt nog steeds op borden naast machines.', en: 'Walter Shewhart devised the control chart in the 1920s at Bell Labs. It still hangs on boards next to machines.' } },
      ],
    },
    {
      id: 's2', lesson: SPC, level: 2, still: 0.7, title: { nl: 'Gemiddelde en range', en: 'Average and range' },
      beats: [
        { nl: 'De {t:X-bar/R-kaart|X-bar/R-kaart}: boven het gemiddelde van de vijf, onder hun range.', en: 'The {t:X-bar/R chart|X-bar/R chart}: the average of the five on top, their range below.', cue: { 'X-bar/R-kaart': 'xbar' }, focus: ['xbar'], points: ['t2.1'],
          say: { nl: 'De klassieker is de {t:X-bar/R-kaart|X-bar- en R-kaart}. Bovenaan het gemiddelde van de vijf, de X-bar. Onderaan de range. Dat is de grootste waarde min de kleinste.', en: 'The classic is the {t:X-bar/R chart|X-bar and R chart}. At the top the average of the five, the X-bar. At the bottom the range. That is the largest value minus the smallest.' } },
        { nl: 'X-bar laat zien of het midden verschuift, R of de spreiding verandert.', en: 'X-bar shows whether the centre moves, R whether the spread changes.', focus: ['chart'], points: ['t2.1'],
          say: { nl: 'X-bar laat zien of het midden verschuift. De range laat zien of de spreiding verandert.', en: 'X-bar shows whether the centre moves. The range shows whether the spread changes.' } },
        { nl: '{t:Regelgrenzen|Regelgrenzen} uit de eigen data van het proces: {n:19.9885} tot {n:20.0115}.', en: '{t:Control limits|Control limits} from the process’s own data: {n:19.9885} to {n:20.0115}.', cue: { Regelgrenzen: 'limits' }, focus: ['limits'], points: ['ex.text.1'],
          say: { nl: 'Het totaalgemiddelde is {n:20.000} en de gemiddelde range {n:0.020}. Met de tabelconstante {n:0.577} voor vijf stuks komen de {t:Regelgrenzen|regelgrenzen} op {n:19.9885} en {n:20.0115}.', en: 'The grand average is {n:20.000} and the average range {n:0.020}. With the table constant {n:0.577} for five parts the {t:Control limits|control limits} come out at {n:19.9885} and {n:20.0115}.' } },
        { nl: 'De grenzen liggen op ±3σ van wat je uitzet, berekend uit de eigen data.', en: 'The limits sit at ±3σ of what you plot, worked out from the process’s own data.', focus: ['sigma3'], points: ['t2.2'],
          say: { nl: 'De regelgrenzen liggen op drie sigma van wat je uitzet. Bij X-bar zijn dat drie sigma van de gemiddelden, berekend uit de eigen data van het proces.', en: 'The control limits sit at three sigma of what you plot. For X-bar that is three sigma of the averages, worked out from the process’s own data.' } },
        { nl: 'Spec is wat de klant vraagt, regelgrenzen wat het proces doet. Spec hoort niet op deze kaart.', en: 'Spec is what the customer needs, control limits what the process does. Spec stays off this chart.', focus: ['limits'], points: ['t3.1'],
          say: { nl: 'Regelgrenzen zijn geen specgrenzen. Specgrenzen zijn wat de klant nodig heeft. Regelgrenzen zijn wat het proces normaal doet.', en: 'Control limits are not spec limits. Spec limits are what the customer needs. Control limits are what the process normally does.' } },
        { nl: 'Binnen de regelgrenzen kan buiten spec zijn, en andersom.', en: 'Inside the control limits can be out of spec, and the other way round.', focus: ['specs'], points: ['t3.2'],
          say: { nl: 'Een punt kan binnen de regelgrenzen liggen en toch buiten spec. Dan is het proces niet capabel. Of het ligt buiten de regelgrenzen en nog binnen spec. Dan is er iets veranderd, en grijp je in voordat het afkeur wordt. Specgrenzen horen niet op een X-bar-kaart, want gemiddelden spreiden minder dan losse delen.', en: 'A point can lie inside the control limits and still be out of spec. Then the process is not capable. Or it lies outside the control limits and still inside spec. Then something has changed, and you step in before it becomes scrap. Spec limits do not belong on an X-bar chart, because averages spread less than single parts.' } },
      ],
    },
    {
      id: 's3', lesson: SPC, level: 2, still: 0.75, title: { nl: 'Zeven keer omhoog', en: 'Seven up in a row' },
      beats: [
        { nl: 'Om 10:00 {n:20.002}, dan {n:20.004}, {n:20.005}, {n:20.006}: allemaal binnen de grenzen.', en: 'At 10:00 {n:20.002}, then {n:20.004}, {n:20.005}, {n:20.006}: all inside the limits.', focus: ['chart'], points: ['ex.text.2'],
          say: { nl: 'Uur na uur vult de kaart zich. Om tien uur is het gemiddelde {n:20.002}, dan {n:20.004}, {n:20.005} en {n:20.006}. Allemaal binnen de regelgrenzen.', en: 'Hour by hour the chart fills. At ten o’clock the average is {n:20.002}, then {n:20.004}, {n:20.005} and {n:20.006}. All inside the control limits.' } },
        { nl: 'Dan {n:20.008}, {n:20.009} en om 16:00 {n:20.011}. Ver binnen spec.', en: 'Then {n:20.008}, {n:20.009} and at 16:00 {n:20.011}. Far inside spec.', focus: ['chart'], points: ['ex.text.2'],
          say: { nl: 'Daarna {n:20.008}, {n:20.009} en om vier uur {n:20.011}. Alles binnen de grenzen, en ver binnen spec.', en: 'Then {n:20.008}, {n:20.009} and at four o’clock {n:20.011}. All inside the limits, and far inside spec.' } },
        { nl: 'Maar zeven keer op rij omhoog: een trend. De regel gaat af.', en: 'But seven rising in a row: a trend. The rule fires.', focus: ['chart'], points: ['ex.text.2', 't4.1'],
          say: { nl: 'Maar zeven keer op rij omhoog gebeurt bijna nooit bij toeval. Dit is een trend, en de regel gaat af.', en: 'But seven rising in a row hardly ever happens by chance. This is a trend, and the rule fires.' } },
        { nl: 'Vier regels: een punt buiten een grens, {n:7} aan één kant, {n:6} stijgend, 2 van 3 voorbij 2σ.', en: 'Four rules: a point outside a limit, {n:7} on one side, {n:6} rising, 2 of 3 beyond 2σ.', focus: null, points: ['t4.1'],
          say: { nl: 'Vier regels signaleren een speciale oorzaak. Eén punt buiten een regelgrens. Zeven punten op rij aan één kant van de middellijn, sommige fabrieken nemen er acht of negen. Zes of meer punten die steeds stijgen of dalen. Twee van de drie punten voorbij twee sigma aan dezelfde kant. Bij elk daarvan stop je en kijk je.', en: 'Four rules signal a special cause. One point outside a control limit. Seven points in a row on one side of the centre line, some plants use eight or nine. Six or more points that keep rising or falling. Two of three points beyond two sigma on the same side. At each of them you stop and look.' } },
        { nl: 'Meer regels vangen meer veranderingen, maar geven ook meer loos alarm.', en: 'More rules catch more changes, but also give more false alarms.', focus: ['trade'], points: ['t4.2'],
          say: { nl: 'Dat is de afweging. Meer regels vangen meer veranderingen. Maar ze geven ook meer loos alarm.', en: 'That is the trade-off. More rules catch more changes. But they also give more false alarms.' } },
      ],
    },
    {
      id: 's4', lesson: SPC, level: 2, still: 0.8, title: { nl: 'Stoppen en kijken', en: 'Stop and look' },
      beats: [
        { nl: 'Het {t:Reactieplan|reactieplan}: wat doet de operator als een regel afgaat, en wie belt hij?', en: 'The {t:Reaction plan|reaction plan}: what does the operator do when a rule fires, and who does he call?', cue: { Reactieplan: 'plan' }, focus: ['plan'], points: ['t5.1'],
          say: { nl: 'Het zwakke punt in de meeste fabrieken is dat de kaarten keurig worden ingevuld, maar niemand reageert. Elke kaart heeft een {t:Reactieplan|reactieplan} nodig. Wat doet de operator als een regel afgaat, wie belt hij, en wat gebeurt er met de delen sinds de laatste goede meting?', en: 'The weak point in most plants is that the charts are filled in neatly, but nobody reacts. Every chart needs a {t:Reaction plan|reaction plan}. What does the operator do when a rule fires, who does he call, and what happens to the parts since the last good check?' } },
        { nl: 'Hij stopt en kijkt naar de wisselplaat: versleten. Om 16:10 zit er een nieuwe in.', en: 'He stops and checks the insert: worn. At 16:10 a new one is in.', focus: ['insert'], points: ['ex.text.3'],
          say: { nl: 'Hij stopt en kijkt naar de wisselplaat, het verwisselbare snijpuntje. Versleten. Om tien over vier zit er een nieuwe in.', en: 'He stops and checks the insert, the replaceable cutting tip. Worn. At ten past four a new one is in.' } },
        { nl: 'Alles sinds de laatste goede meting wordt apart gezet en gecontroleerd.', en: 'Everything since the last good check is held and checked.', focus: ['crate'], points: ['t5.1'],
          say: { nl: 'Alles wat sinds de laatste goede meting is gemaakt, gaat apart in de krat om gecontroleerd te worden.', en: 'Everything made since the last good check goes aside into the crate to be checked.' } },
        { nl: 'Geen enkele as buiten spec: de plaat is gewisseld voordat er één deel fout was.', en: 'Not one shaft out of spec: the insert was changed before a single part was wrong.', focus: ['crate'], points: ['ex.text.3'],
          say: { nl: 'Geen enkele as is buiten spec geweest. De wisselplaat is verwisseld voordat er één deel fout was.', en: 'Not one shaft was out of spec. The insert was changed before a single part was wrong.' } },
        { nl: 'Een kaart zonder reactie is behang. Scherpe vraag: wanneer liet deze kaart voor het laatst iemand stoppen?', en: 'A chart without a reaction is wallpaper. Sharp question: when did this chart last make someone stop?', focus: ['ask'], points: ['t5.2'],
          say: { nl: 'Een kaart zonder reactie is behang. Een scherpe vraag bij het bord is dus wanneer deze kaart voor het laatst iemand de machine heeft laten stilzetten.', en: 'A chart without a reaction is wallpaper. So a sharp question at the board is when this chart last made someone stop the machine.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Drie plekken naast elkaar. Een CNC-draaibank die assen draait, met een venster, een bedieningspaneel met een uitlezing en een signaalzuil. Een meettafel met een micrometer, een bakje assen en een rode quarantainekrat. Een SPC-bord op een standaard met een X-bar- en een R-kaart en een reactieplan. Rechts een trechter boven een papieren doel. Erover de grafieken, elk gemarkeerd als voorbeeld: de X-bar/R-kaart met regelgrenzen, een plaquette van Shewhart, de drie sigma van de gemiddelden, regelgrenzen tegenover specgrenzen, de vier regels met de afweging tussen vangsten en loos alarm, en de vraag bij het bord.',
  en: 'Three places side by side. A CNC lathe turning shafts, with a window, a control panel with a readout and a signal tower. A measuring bench with a micrometer, a tray of shafts and a red quarantine crate. An SPC board on a stand with an X-bar chart, an R chart and a reaction plan. To the right a funnel over a paper target. Over it the charts, each marked as an example: the X-bar/R chart with control limits, a plaque for Shewhart, the three sigma of the averages, control limits against spec limits, the four rules with the trade-off between catches and false alarms, and the question at the board.',
};

await buildFilm(spec, { cams: CAMS, stage: join(HERE, 'stage.js'), label, audit: process.argv.includes('--audit') });
