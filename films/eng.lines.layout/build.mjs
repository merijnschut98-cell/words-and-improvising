// Dev tool, not shipped. Builds the lesson film "Lijntypes, buffers en inspectie / Line types, buffers and inspection"
// for the lesson eng.lines.layout (level 2 of the topic Lijnontwerp of Lijnen en automatisering). Film split (11 Dec
// 2026): the old film (id eng.lines.design) served four lessons and is retired; this film carries every point of the
// layout lesson (paced, unpaced and cell, the hard-linked line with its signal towers and multiplying availabilities,
// the buffer and its size, what a buffer costs, where to inspect, and the worked example). It opens in a short scene,
// then reuses the old scenes on line types and on the hard-linked line, with a new scene on where to inspect. Its
// sisters are films/eng.lines.linebasics and films/eng.lines.buffers; simulation became a text lesson. The line and
// the stage library are in films/eng.lines.design (room.mjs, stage-lib.js).
//
//   node films/eng.lines.layout/build.mjs            build the page
//   node films/eng.lines.layout/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.layout.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS, SCENARIOS, PLACES2, DT } from '../eng.lines.design/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const LA = 'eng.lines.layout';
const { WHOLE, MID, LEFT, LINK } = FILM_CAMS;
const JAM = 240;
const CYC2 = [40, 40, 40, 40];
const KEYS = [
  [WHOLE, WHOLE], // s1 a line
  [WHOLE, WHOLE, LEFT], // s2 paced, unpaced or cell
  [MID, LINK, LINK, WHOLE, MID, WHOLE, WHOLE], // s3 hard-linked, then buffers
  [WHOLE, MID, MID, WHOLE], // s4 where to inspect
];
const SC = [
  [{ b0: 0, b1: 1, paced: true, period: 40, T: [0, 100, 200] }],
  SCENARIOS.s4,
  [
    { b0: 0, b1: 3, cyc: CYC2, cap: [1, 1, 1], init: [1, 1, 1], stops: [[], [], [[40, 40 + JAM]], []], T: [0, 60, 130, 190, 280] },
    { b0: 4, b1: 6, cyc: CYC2, cap: [1, PLACES2, PLACES2], init: [1, 0, PLACES2], stops: [[], [], [[20, 20 + JAM]], []], T: [0, 110, 200, 290] },
  ],
  [{ b0: 0, b1: 3, cyc: [40, 38, 42, 36], cap: [2, 2, 2], init: [1, 1, 0], stops: [], T: [0, 60, 120, 180, 240] }],
];
void DT;
const spec = {
  id: LA,
  title: { nl: 'Lijntypes, buffers en inspectie', en: 'Line types, buffers and inspection' },
  lessons: [LA],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: LA, level: 2, still: 0.5, title: { nl: 'Een lijn', en: 'A line' },
      beats: [
        { nl: 'Een lijn is een rij stations; het product gaat er op volgorde langs.', en: 'A line is a row of stations; the product passes them in order.', focus: ['station'], points: ['t1.1'],
          say: { nl: 'Een lijn is een rij stations, werkplekken die elk één vast deel van het werk doen. Het product gaat er op volgorde langs.', en: 'A line is a row of stations, workplaces that each do one fixed part of the work. The product passes them in order.' } },
        { nl: 'Hoe is zo’n lijn ingericht, en wat gebeurt er als één station stilvalt?', en: 'How is such a line set up, and what happens when one station stops?', focus: null,
          say: { nl: 'Hoe is zo’n lijn ingericht, en wat gebeurt er als één station stilvalt?', en: 'How is such a line set up, and what happens when one station stops?' } },
      ],
    },
    {
      id: 's2', lesson: LA, level: 2, still: 0.5, title: { nl: 'Getakt, vrij of cel', en: 'Paced, unpaced or cell' },
      beats: [
        { nl: 'Een {t:Getakte lijn|getakte lijn} schuift alles tegelijk door, op de takt. Elk station moet op tijd klaar zijn.', en: 'A {t:Paced line|paced line} moves everything on together, on the takt. Every station must finish in time.', cue: { 'Getakte lijn': 'belt' }, focus: ['belt'], points: ['t1.2'],
          say: { nl: 'In een {t:Getakte lijn|getakte lijn} beweegt alles op een vast ritme, de takt. Dat is de tijd die je per product hebt, bijvoorbeeld {n:60} seconden als de klant er {n:60} per uur nodig heeft. Een transportband schuift het product door en elk station moet op tijd klaar zijn. Zo werkt autoassemblage.', en: 'In a {t:Paced line|paced line} everything moves at a fixed rhythm, the takt. That is the time you have per product, for example {n:60} seconds if the customer needs {n:60} an hour. A conveyor moves the product on and every station must finish in time. This is how car assembly works.' } },
        { nl: 'In een vrije lijn geeft elk station door als het klaar is, met kleine wachtrijen ertussen.', en: 'In an unpaced line each station passes on when it is done, with small queues in between.', focus: ['belt'], points: ['t2.1'],
          say: { nl: 'In een vrije lijn geeft elk station zijn product door als het klaar is. Meestal gaat dat op pallets, platte dragers waar het product op ligt, over een band die doorloopt. Er zijn kleine wachtrijen tussen de stations.', en: 'In an unpaced line each station passes its product on when it is done. Usually that is on pallets, flat carriers the product lies on, over a belt that keeps running. There are small queues between the stations.' } },
        { nl: 'Een {t:Cel|cel}: machines in een U, met een paar operators die met het werk meelopen.', en: 'A {t:Cell|cell}: machines in a U, with a few operators who walk with the work.', cue: { Cel: 'cell' }, focus: ['cell'], points: ['t2.2'],
          say: { nl: 'Een {t:Cel|cel} is een compacte groep machines, vaak in een U-vorm, met één tot een paar operators die met het werk meelopen. Cellen passen bij kleinere aantallen en veel varianten, getakte lijnen bij hoge en stabiele volumes.', en: 'A {t:Cell|cell} is a compact group of machines, often in a U shape, with one to a few operators who walk with the work. Cells suit smaller numbers and many variants, paced lines high and stable volumes.' } },
      ],
    },
    {
      id: 's3', lesson: LA, level: 2, still: 0.5, title: { nl: 'Star gekoppeld en buffers', en: 'Hard-linked and buffers' },
      beats: [
        { nl: 'Vier stations van {n:40} seconden, plek voor {n:1} product ertussen. Station 3 loopt {n:4} minuten vast.', en: 'Four stations of {n:40} seconds, room for {n:1} product between. Station 3 jams for {n:4} minutes.', focus: ['ram2'], points: ['ex.text.1', 'ex.text.2'],
          say: { nl: 'Een vrije assemblagelijn heeft vier stations van elk zo’n {n:40} seconden per product. Station 3 is een inpers-unit, een kleine pers die een lager strak in een behuizing drukt. Hij loopt een paar keer per dienst vast, telkens zo’n {n:4} minuten. Tussen de stations is plek voor {n:1} product.', en: 'A free assembly line has four stations of about {n:40} seconds a product each. Station 3 is a press-fit unit, a small press that drives a bearing tightly into a housing. It jams a few times per shift, each time for about {n:4} minutes. Between the stations there is room for {n:1} product.' } },
        { nl: '{t:Star gekoppeld|Star gekoppeld}: één stop legt alles stil. Op de signaalzuilen één rood, de rest geel.', en: '{t:Hard-linked|Hard-linked}: one stop stops everything. On the stack lights one red, the rest yellow.', cue: { 'Star gekoppeld': 'linked' }, focus: ['linked', 'stack'], points: ['t5.1', 'ex.text.2'],
          say: { nl: 'Een {t:Star gekoppeld|star gekoppelde} lijn heeft stations zonder buffers ertussen. Op de vloer zie je dan één signaalzuil rood worden en de rest geel, wachten. Binnen een minuut of twee staan station 1 en 2 stil en wacht station 4.', en: 'A {t:Hard-linked|hard-linked} line has stations without buffers between them. On the floor you see one stack light go red and the rest go yellow, waiting. Within a minute or two stations 1 and 2 stand still and station 4 waits.' } },
        { nl: 'Station 1 en 2 sneller maken helpt niet: ze zijn blocked, ze kunnen hun product niet kwijt.', en: 'Speeding up stations 1 and 2 does not help: they are blocked, they cannot pass their product on.', focus: ['stack'], points: ['ex.text.2', 'ex.text.3'],
          say: { nl: 'Het team wil station 1 en 2 sneller maken. Dat helpt niks. Ze zijn blocked, ze kunnen hun product niet kwijt aan station 3.', en: 'The team wants to speed up stations 1 and 2. That helps nothing. They are blocked, they cannot pass their product on to station 3.' } },
        { nl: 'Zonder buffer vermenigvuldigen beschikbaarheden: acht stations van {n:95}% geven zo’n {n:66}%.', en: 'Without a buffer availabilities multiply: eight stations at {n:95}% give about {n:66}%.', focus: ['linked'], points: ['t5.2'],
          say: { nl: 'Vraag bij elk station wat hier gebeurt als het station ernaast stilvalt. Is het antwoord dat dan alles stilstaat, dan vermenigvuldigen de beschikbaarheden zich. Beschikbaarheid is het deel van de tijd dat een station kan draaien. Acht stations van {n:95}% geven zo’n {n:66}% voor de lijn.', en: 'At each station ask what happens here when the station next to it stops. If the answer is that everything stops, the availabilities multiply. Availability is the share of time a station can run. Eight stations at {n:95}% give about {n:66}% for the line.' } },
        { nl: 'Een {t:Buffer|buffer} is een wachtrij tussen twee stations. Zes plekken ervoor en erna vangen de stop op.', en: 'A {t:Buffer|buffer} is a queue between two stations. Six places before and after absorb the stop.', cue: { Buffer: 'buffer' }, focus: ['buffer'], points: ['t3.1', 'ex.text.4'],
          say: { nl: 'Een {t:Buffer|buffer} is een kleine wachtrij tussen twee stations. Valt een station stil, dan vangt de buffer ervoor op wat er nog aankomt. De buffer erna houdt het volgende station aan de gang. Hier zijn dat zo’n {n:6} plekken ervoor en {n:6} erna, bij een stop van {n:4} minuten en {n:40} seconden per product.', en: 'A {t:Buffer|buffer} is a small queue between two stations. When a station stops, the buffer before it takes what still arrives. The buffer after it keeps the next station going. Here that is about {n:6} places before and {n:6} after, for a stop of {n:4} minutes and {n:40} seconds a product.' } },
        { nl: 'Reken een buffer op de stop die je wilt overbruggen. Hij kost ruimte en voorraad en verstopt problemen.', en: 'Size a buffer on the stop you want to bridge. It costs space and stock, and it hides problems.', focus: ['buffer'], points: ['t3.2', 't5.2'],
          say: { nl: 'Reken een buffer op de stop die je wilt overbruggen. Een stop van {n:3} minuten bij een cyclus van {n:30} seconden vraagt plek voor {n:6} stuks. Buffers kosten ruimte en voorraad en ze verstoppen problemen, dus leg ze bewust neer. Productie wil grote buffers voor output, verbeteraars willen kleine zodat problemen zichtbaar worden.', en: 'Size a buffer on the stop you want to bridge. A stop of {n:3} minutes at a cycle of {n:30} seconds needs room for {n:6} pieces. Buffers cost space and stock and they hide problems, so place them deliberately. Production wants big buffers for output, improvers want small ones so problems stay visible.' } },
        { nl: 'Pak daarna de storingen zelf aan, en check of station 3 ook het langzaamst is.', en: 'Then tackle the stops themselves, and check whether station 3 is also the slowest.', focus: ['bn'], points: ['ex.text.4'],
          say: { nl: 'Pak daarna de storingen zelf aan, want buffers vangen stops op en halen ze niet weg. En check of station 3 ook het langzaamst is, want dan heeft het de meeste bescherming nodig.', en: 'Then tackle the stops themselves, because buffers absorb stops and do not remove them. And check whether station 3 is also the slowest, because then it needs the most protection.' } },
      ],
    },
    {
      id: 's4', lesson: LA, level: 2, still: 0.5, title: { nl: 'Waar inspecteer je', en: 'Where to inspect' },
      beats: [
        { nl: 'Inspecteer direct na de stap die het risico geeft: dan leer je snel.', en: 'Inspect right after the step that carries the risk: then you learn fast.', focus: ['insR', 'insC'], points: ['t4.1'],
          say: { nl: 'Waar inspecteer je op een lijn? Direct na de stap die het risico geeft, zodat je snel leert.', en: 'Where do you inspect on a line? Right after the step that carries the risk, so you learn fast.' } },
        { nl: 'Inspecteer vóór een dure of onomkeerbare stap, zoals lakken of een behuizing dichtlassen.', en: 'Inspect before an expensive or irreversible step, like painting or welding a housing shut.', focus: ['insD'], points: ['t4.1'],
          say: { nl: 'Inspecteer ook vóór een dure of onomkeerbare stap, zoals lakken of een behuizing dichtlassen. Je houdt een fout product tegen voordat je er meer waarde in stopt of het voorgoed dichtmaakt.', en: 'Also inspect before an expensive or irreversible step, like painting or welding a housing shut. You stop a faulty product before you put more value into it or close it for good.' } },
        { nl: 'En vóór de bottleneck: die verspilt dan nooit tijd aan een fout product.', en: 'And before the bottleneck: it then never wastes time on a faulty product.', focus: ['bn', 'insC'], points: ['t4.1'],
          say: { nl: 'En inspecteer vóór de bottleneck, het langzaamste station dat de output van de hele lijn bepaalt. Dan verspilt dat station nooit tijd aan een fout product.', en: 'And inspect before the bottleneck, the slowest station that sets the output of the whole line. Then that station never wastes time on a faulty product.' } },
        { nl: 'Een eindtest vangt ook fouten, maar laat: als al het werk er al in zit.', en: 'An end test also catches faults, but late: when all the work is already in.', focus: ['insE'], points: ['t4.2'],
          say: { nl: 'Een eindtest vangt ook fouten, maar laat. Dan zit al het werk er al in.', en: 'An end test also catches faults, but late. By then all the work is already in.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een assemblagelijn met vier stations boven één transportband. Elk station is een portaal met een pneumatische cilinder en een signaalzuil; voetafdrukken op de vloer en zones op de band lichten op bij de stations waar het over gaat. Producten gaan van station naar station, in een getakte lijn gelijk, in een vrije lijn met wachtrijen of buffers ertussen. Een kaart toont een cel in U-vorm.',
  en: 'An assembly line with four stations over one belt conveyor. Each station is a portal with a pneumatic cylinder and a stack light; footprints on the floor and zones on the belt light up at the stations the beat is about. Products travel from station to station, together in a paced line, with queues or buffers between them in an unpaced line. A card shows a U-shaped cell.',
};
await buildFilm(spec, { keys: KEYS, sc: SC, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
