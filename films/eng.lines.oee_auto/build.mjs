// Dev tool, not shipped. Builds the lesson film "OEE op een geautomatiseerde lijn / OEE on an automated line" for the lesson
// eng.lines.oee_auto (level 3 of the topic Besturing en data of Lijnen en automatisering). Film split (11 Dec 2026): the
// old film (id eng.lines.control) served four lessons and is retired; this film carries every point of the oee_auto
// lesson: the OEE of a bottling line and its micro-stops, the machine states and the hidden bottleneck found in a
// week of PLC data, machines in series, where to measure, and the robot station that is not faster by itself. It opens
// in a short scene, since its first picture is not the start of the family. The room and the stage library are in
// films/eng.lines.control (room.mjs, stage-lib.js).
//
//   node films/eng.lines.oee_auto/build.mjs            build the page
//   node films/eng.lines.oee_auto/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.oee_auto.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, CAM } from '../eng.lines.control/room.mjs';
import { scene, noteBeat, OEE } from '../eng.lines.control/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
// the beats of a picked scene in another order: the example's data before its answer
const order = (sc, idx) => ({ ...sc, beats: idx.map((i) => sc.beats[i]) });
const CAMS = [CAM[5], CAM[5], CAM[6], CAM[6], CAM[6]];
const opening = {
  id: 's1', lesson: OEE, level: 3, still: 0.5, title: { nl: 'Een bottellijn', en: 'A bottling line' },
  beats: [{
    nl: 'Een bottellijn met zes machines, en een verlies dat niemand ziet.', en: 'A bottling line with six machines, and a loss nobody sees.', focus: null,
    say: {
      nl: 'Een bottellijn met zes machines achter elkaar. Op het scherm ziet elke machine er goed uit. Toch haalt de lijn te weinig, en we zoeken waar dat verlies zit.',
      en: 'A bottling line with six machines in a row. On the screen every machine looks fine. Still the line delivers too little, and we look for where that loss sits.' },
  }],
};
const spec = {
  id: OEE,
  title: { nl: 'OEE op een geautomatiseerde lijn', en: 'OEE on an automated line' },
  lessons: [OEE],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5'], stageFns: [] },
  scenes: [
    opening,
    scene(3, OEE, 3, {
      1: { points: ['t1.1', 'ex.text.1'], say: {
        nl: '{t:OEE|OEE} is het deel van de ideale output dat een lijn echt haalt. Beschikbaarheid, dus draait hij. Maal prestatie, dus op volle snelheid. Maal kwaliteit, dus goede producten. Elke machine meldt boven {n:90} procent beschikbaarheid, maar de lijn OEE is {n:58} procent.',
        en: '{t:OEE|OEE} is the share of the ideal output that a line really achieves. Availability, so does it run. Times performance, so at full speed. Times quality, so good products. Every machine reports above {n:90} percent availability, but the line OEE is {n:58} percent.' } },
      2: { points: ['t1.2'] },
      3: { points: ['ex.text.1', 'ex.ask'], nl: 'Het team wil de vuller vervangen. Wat zou jij nu doen?', en: 'The team wants to replace the filler. What would you do now?', say: {
        nl: 'Het team wil de vuller vervangen, de machine die de flessen vult en op papier de langzaamste is. Terecht? Wat zou jij nu doen?',
        en: 'The team wants to replace the filler, the machine that fills the bottles and is the slowest on paper. Rightly? What would you do now?' } },
    }, [noteBeat(2, 'Microstops: vast, verkeerd gelezen, reset. 10 tot 20% van de output.', 'Micro-stops: stuck, misread, reset. 10 to 20% of the output.', {
      nl: 'Een onderdeel dat vastzit in de toevoer, een sensor die verkeerd leest, een operator die op reset drukt. Ze worden zelden opgeschreven, maar kosten vaak {n:10} tot {n:20} procent van de output.',
      en: 'A part stuck in the feeder, a sensor that misreads, an operator who presses reset. They are rarely written down, but often cost {n:10} to {n:20} percent of the output.' }, ['t1.2'], ['lab'])], [1, 2, 3], 's2'),
    order(scene(4, OEE, 3, {
      0: { points: ['t2.2'], say: {
        nl: 'Elke PLC kan de {t:Machinestatussen|machinestatussen} van elk station loggen. Draaien en storing. Starved, wachten op aanvoer. En blocked, het product niet kwijt kunnen.',
        en: 'Every PLC can log the {t:Machine states|machine states} of every station. Running and faulted. Starved, waiting for supply. And blocked, unable to pass the product on.' } },
      1: { points: ['ex.text.2'] },
      2: { points: ['t3.1', 'ex.reveal.1'], say: {
        nl: 'De etiketteerder draait het meest en wacht bijna nooit. Dat is de {t:Verborgen bottleneck|verborgen bottleneck}, ook al is hij op papier niet de langzaamste. Vuller en sluiter staan een kwart van de tijd blocked, dus een nieuwe vuller staat alleen vaker blocked en levert niets op.',
        en: 'The labeller runs the most and hardly ever waits. That is the {t:Hidden bottleneck|hidden bottleneck}, even though on paper it is not the slowest. Filler and capper are blocked a quarter of the time, so a new filler is only blocked more often and gains nothing.' } },
      3: { points: ['ex.text.2'], nl: 'De etiketteerder: {n:40} stops per uur, de meeste korter dan een minuut.', en: 'The labeller: {n:40} stops an hour, most under a minute.', say: {
        nl: 'En de etiketteerder logt zo’n {n:40} stops per uur, de meeste korter dan een minuut.',
        en: 'And the labeller logs about {n:40} stops an hour, most of them under a minute.' } },
    }, [
      noteBeat(1, 'Starved wacht op iets ervoor, blocked kan niet kwijt, erna.', 'Starved waits for something before it, blocked cannot pass on, after it.', {
        nl: 'Is een station vaak starved, dan wacht het op iets ervoor. Is het vaak blocked, dan wacht het op iets erna.',
        en: 'If a station is often starved, it waits for something before it. If it is often blocked, it waits for something after it.' }, ['t2.2'], ['states']),
      noteBeat(2, 'Tel stops per uur, niet alleen uren stilstand.', 'Count stops per hour, not only hours of downtime.', {
        nl: 'Alleen machinedata laat microstops zien. Tel dus stops per uur, en niet alleen de uren stilstand.',
        en: 'Only machine data shows micro-stops. So count stops per hour, and not only the hours of downtime.' }, ['t2.1']),
    ], null, 's3'), [0, 1, 2, 3, 5, 4]),
    {
      id: 's4', lesson: OEE, level: 3, still: 0.5, title: { nl: 'Wat je eraan doet', en: 'What you do about it' },
      beats: [
        ...[
          noteBeat(0, 'Log een week de stopredenen, los de top twee op, kijk naar de buffer.', 'Log the stop reasons for a week, fix the top two, look at the buffer.', {
            nl: 'De etiketteerder verliest bijna een kwart van zijn tijd aan die {n:40} microstops per uur, dus focus daar. Log een week de stopredenen en los de top twee op. Kijk of een grotere buffer vóór de etiketteerder helpt.',
            en: 'The labeller loses almost a quarter of its time to those {n:40} micro-stops an hour, so focus there. Log the stop reasons for a week and fix the top two. See whether a bigger buffer before the labeller helps.' }, ['ex.reveal.2'], ['lab']),
          noteBeat(1, 'Zoek hem in de statusdata en kijk na elke verbetering opnieuw.', 'Find it in the status data and look again after every improvement.', {
            nl: 'Zoek de bottleneck dus op in de statusdata, en zet daar de verbeterkracht en de bufferbescherming neer. Kijk na elke verbetering opnieuw naar de statusdata, want de bottleneck verschuift.',
            en: 'So find the bottleneck in the status data, and put the improvement effort and the buffer protection there. Look at the status data again after every improvement, because the bottleneck moves.' }, ['t3.2', 'ex.reveal.2'], ['states']),
        ].map((x) => x.beat),
      ],
    },
    {
      id: 's5', lesson: OEE, level: 3, still: 0.5, title: { nl: 'Reeksen en robots', en: 'Series and robots' },
      beats: [
        ...[
          noteBeat(0, 'Zonder buffers vermenigvuldigen beschikbaarheden zich.', 'Without buffers, availabilities multiply.', {
            nl: 'In een star gekoppelde lijn, zonder buffers, vermenigvuldigen de beschikbaarheden zich. Vier machines van {n:90} procent geven zo’n {n:66} procent. Vijf van {n:95} procent geven zo’n {n:77} procent. Buffers winnen daar een deel van terug.',
            en: 'In a rigidly coupled line, without buffers, the availabilities multiply. Four machines of {n:90} percent give about {n:66} percent. Five of {n:95} percent give about {n:77} percent. Buffers win a part of that back.' }, ['t4.1']),
          noteBeat(1, 'Meet bij de bottleneck, tegen zijn ideale cyclus.', 'Measure at the bottleneck, against its ideal cycle.', {
            nl: 'Meet de lijn OEE bij de bottleneck of aan het eind van de lijn. Meet die tegen de ideale cyclus van de bottleneck, de snelste cyclus waarvoor hij gebouwd is.',
            en: 'Measure the line OEE at the bottleneck or at the end of the line. Measure it against the ideal cycle of the bottleneck, the fastest cycle it was built for.' }, ['t4.2'], ['lab']),
          noteBeat(2, 'Cyclus 36 s: 100 per uur op papier, echt 75. Een mens haalt 80.', 'Cycle 36 s: 100 an hour on paper, really 75. A person makes 80.', {
            nl: 'Een robot is niet vanzelf sneller. Een robotstation met een cyclus van {n:36} seconden maakt er op papier {n:100} per uur. Met {n:90} procent beschikbaarheid en {n:20} microstops per uur van elk {n:30} seconden haalt hij echt {n:75} per uur. Een mens die steeds {n:45} seconden per product doet, maakt er {n:80}.',
            en: 'A robot is not faster by itself. A robot station with a cycle of {n:36} seconds makes {n:100} an hour on paper. With {n:90} percent availability and {n:20} micro-stops an hour of {n:30} seconds each, it really makes {n:75} an hour. A person who keeps doing {n:45} seconds a product makes {n:80}.' }, ['t5.1']),
          noteBeat(3, 'Hoeveel stops per uur, en hoe lang duurt elke stop?', 'How many stops an hour, and how long does each stop last?', {
            nl: 'De scherpe vraag is dus: hoeveel stops per uur, en hoe lang duurt elke stop?',
            en: 'So the sharp question is: how many stops an hour, and how long does each stop last?' }, ['t5.2'], ['lab']),
        ].map((x) => x.beat),
      ],
    },
  ],
  skip: [],
};
const label = {
  nl: 'Een bottellijn met zes identieke machines op één transportband, met onder meer een vuller, een sluiter en een etiketteerder, elk met een signaallamp en een nummer. Kaarten tonen de OEE van de lijn, de machinestatussen van een week, een uur met stops, machines in reeks en een robot tegen een mens.',
  en: 'A bottling line with six identical machines on one conveyor, among them a filler, a capper and a labeller, each with a signal lamp and a number. Cards show the OEE of the line, the machine states of a week, an hour of stops, machines in series and a robot against a person.',
};
await buildFilm(spec, { cams: CAMS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
