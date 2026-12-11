// Dev tool, not shipped. Builds the lesson film "Een lijn lezen / Reading a line" for the lesson eng.lines.linebasics
// (level 1 of the topic Lijnontwerp of Lijnen en automatisering). Film split (11 Dec 2026): the old film (id
// eng.lines.design) served four lessons and is retired; this film carries every point of the linebasics lesson (an
// assembly line and its stations, following one product, transport and pallets, manual, semi-automatic and automatic
// stations with guarding and the stack light, the cycle time, the bottleneck, the takt and the worked example).
// Its sisters are films/eng.lines.layout and films/eng.lines.buffers; simulation became a text lesson. The line and
// the stage library are in films/eng.lines.design (room.mjs, stage-lib.js).
//
//   node films/eng.lines.linebasics/build.mjs            build the page
//   node films/eng.lines.linebasics/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.linebasics.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS, SCENARIOS } from '../eng.lines.design/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const LB = 'eng.lines.linebasics';
const { WHOLE, START, MID, OPV, PRESS, TEST, STACK, LEFT } = FILM_CAMS;
const KEYS = [
  [WHOLE, WHOLE, MID, START], // s1 along the line
  [OPV, PRESS, TEST, STACK], // s2 person or machine
  [LEFT, LEFT, LEFT, LEFT], // s3 time every station
];
const SC = [SCENARIOS.s1, SCENARIOS.s2, SCENARIOS.s3];
const spec = {
  id: LB,
  title: { nl: 'Een lijn lezen', en: 'Reading a line' },
  lessons: [LB],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: LB, level: 1, still: 0.5, title: { nl: 'Langs de lijn', en: 'Along the line' },
      beats: [
        { nl: 'Een assemblagelijn: een rij {t:Station|stations}, elk met één vast deel werk.', en: 'An assembly line: a row of {t:Station|stations}, each doing one fixed part of the work.', cue: { Station: 'station' }, focus: ['station'], points: ['t1.1'],
          say: { nl: 'Dit is een assemblagelijn voor waterpompen. Een rij {t:Station|stations}, werkplekken waar telkens één vast deel van het werk gebeurt, zoals een afdichting plaatsen of schroeven aandraaien.', en: 'This is an assembly line for water pumps. A row of {t:Station|stations}, workplaces where one fixed part of the work is done, like fitting a seal or tightening screws.' } },
        { nl: 'Transport: met de hand, over een rollenbaan, een {t:Transportband|transportband} of pallets.', en: 'Transport: by hand, a roller track, a {t:Conveyor|conveyor} or pallets.', cue: { Transportband: 'belt' }, focus: ['belt'], points: ['t3.2'],
          say: { nl: 'Het transport schuift het product door. Dat kan met de hand of over een rollenbaan. Of op een {t:Transportband|transportband}, een bewegende band of ketting. Pallets zijn platte dragers die over de band rijden en het product vasthouden.', en: 'Transport moves the product on. That can be by hand or over a roller track. Or on a {t:Conveyor|conveyor}, a moving belt or chain. Pallets are flat carriers that ride over the belt and hold the product.' } },
        { nl: 'Bij elk station komt er iets bij: huis, waaier, deksel, test. Aan het eind is de pomp af.', en: 'Each station adds something: housing, impeller, cover, test. At the end the pump is done.', focus: ['station'], points: ['t1.1'],
          say: { nl: 'Bij elk station komt er iets bij. Eerst het pomphuis, dan de waaier en het deksel met zes schroeven. Tot slot de test. Aan het eind is de pomp af.', en: 'Each station adds something. First the pump housing, then the impeller and the cover with six screws. Finally the test. At the end the pump is done.' } },
        { nl: 'Volg één product, tel de stations en vraag bij elk: wat komt erbij, en doet een mens of een machine dat?', en: 'Follow one product, count the stations and ask at each: what is added, and does a person or a machine do it?', focus: ['station'], points: ['t1.2'],
          say: { nl: 'Loop je langs een lijn, volg dan één product van begin tot eind. Tel de stations en vraag bij elk wat er bij komt, en of een mens of een machine dat doet.', en: 'When you walk along a line, follow one product from start to end. Count the stations and ask at each what is added, and whether a person or a machine does it.' } },
      ],
    },
    {
      id: 's2', lesson: LB, level: 1, still: 0.5, title: { nl: 'Mens of machine', en: 'Person or machine' },
      beats: [
        { nl: 'Handmatig: een mens met handgereedschap, zoals bij huis en deksel.', en: 'Manual: a person with hand tools, like here at the housing and the cover.', focus: ['op'], points: ['t4.1'],
          say: { nl: 'Een handmatig station is een mens met handgereedschap, zoals hier bij het huis en het deksel.', en: 'A manual station is a person with hand tools, like here at the housing and the cover.' } },
        { nl: 'Halfautomatisch: de mens legt in, een pers doet het werk.', en: 'Semi-automatic: the person loads, a press does the work.', focus: ['ram1', 'op1'], points: ['t4.1'],
          say: { nl: 'Halfautomatisch is de mens die inlegt en start, en een machine doet het werk. Dat is een pers of een schroefunit. Deze pers drukt de waaier op zijn plek.', en: 'Semi-automatic means the person loads and starts, and a machine does the work. That is a press or a screw unit. This press pushes the impeller into place.' } },
        { nl: 'Volautomatisch: de machine doet alles, achter hekken of een lichtscherm.', en: 'Fully automatic: the machine does it all, behind fences or a light curtain.', focus: ['guard'], points: ['t4.1', 't4.2'],
          say: { nl: 'Volautomatisch doet een robot of machine alles, zoals deze test. Je herkent het aan de afscherming. Dat zijn hekken, of een lichtscherm dat de machine stopt als iemand erdoor reikt.', en: 'Fully automatic means a robot or machine does it all, like this test. You recognise it by the guarding. That is fences, or a light curtain that stops the machine when someone reaches through.' } },
        { nl: 'De {t:Signaalzuil|signaalzuil}: meestal groen draait, geel wacht, rood storing.', en: 'The {t:Stack light|stack light}: usually green running, yellow waiting, red fault.', cue: { Signaalzuil: 'stack' }, focus: ['stack'], points: ['t4.2'],
          say: { nl: 'Ook de {t:Signaalzuil|signaalzuil} verraadt een automatisch station. Dat is de lampenpaal op de machine. Meestal betekent groen draaien, geel wachten en rood een storing. Dat kan per fabriek verschillen.', en: 'The {t:Stack light|stack light} also gives an automatic station away. That is the lamp column on the machine. Usually green means running, yellow waiting and red a fault. That can differ per plant.' } },
      ],
    },
    {
      id: 's3', lesson: LB, level: 1, still: 0.5, title: { nl: 'Klok elk station', en: 'Time every station' },
      beats: [
        { nl: 'Klok de {t:Cyclustijd|cyclustijd} van elk station: {n:50}, {n:55}, {n:65} en {n:45} seconden.', en: 'Time the {t:Cycle time|cycle time} of each station: {n:50}, {n:55}, {n:65} and {n:45} seconds.', cue: { Cyclustijd: 'cyc' }, focus: ['cyc'], points: ['t2.1', 'ex.text.2'],
          say: { nl: 'De {t:Cyclustijd|cyclustijd} is de tijd die een station nodig heeft voor één product. Je meet hem met een stopwatch over tien producten en neemt de waarde die je meestal ziet. Hier {n:50}, {n:55}, {n:65} en {n:45} seconden.', en: 'The {t:Cycle time|cycle time} is the time a station needs for one product. You measure it with a stopwatch over ten products and take the value you usually see. Here {n:50}, {n:55}, {n:65} and {n:45} seconds.' } },
        { nl: 'Het traagste station is de {t:Bottleneck|bottleneck}: de lijn gaat niet sneller dan {n:65} seconden.', en: 'The slowest station is the {t:Bottleneck|bottleneck}: the line cannot beat {n:65} seconds.', cue: { Bottleneck: 'bn' }, focus: ['bn'], points: ['t2.2'],
          say: { nl: 'Het station met de langste cyclustijd is de {t:Bottleneck|bottleneck}. De hele lijn kan niet sneller dan dat station. Staan er stations van {n:30}, {n:40} en {n:35} seconden, dan komt er elke {n:40} seconden een product uit.', en: 'The station with the longest cycle time is the {t:Bottleneck|bottleneck}. The whole line cannot go faster than that station. With stations of {n:30}, {n:40} and {n:35} seconds, a product comes out every {n:40} seconds.' } },
        { nl: 'De {t:Takt|takt} is de tijd per product voor de klant: {n:60} seconden per pomp.', en: '{t:Takt|Takt} is the time per product for the customer: {n:60} seconds per pump.', cue: { Takt: 'takt' }, read: { nl: '{n:420} pompen in {n:7} uur ({n:25200} s)', en: '{n:420} pumps in {n:7} hours ({n:25200} s)' }, focus: ['takt'], points: ['t3.1', 'ex.text.1', 'ex.text.2'],
          say: { nl: 'De {t:Takt|takt} is de andere kant. Het is de tijd die je per product hebt om de klantvraag te halen. {n:960} producten in {n:480} minuten geeft {n:30} seconden. Hier wil de klant {n:420} pompen in een dienst van {n:7} uur, dus {n:60} seconden. Elke cyclustijd moet op of onder de takt blijven, anders loopt de lijn achter.', en: '{t:Takt|Takt} is the other side. It is the time you have per product to meet customer demand. {n:960} products in {n:480} minutes gives {n:30} seconds. Here the customer wants {n:420} pumps in a shift of {n:7} hours, so {n:60} seconds. Every cycle time must stay at or under takt, or the line falls behind.' } },
        { nl: '{n:65} is boven de takt: {n:387} pompen per dienst, {n:33} te weinig. Daar kijk je eerst.', en: '{n:65} is above takt: {n:387} pumps per shift, {n:33} short. That is where you look first.', focus: ['bn'], points: ['ex.text.3'],
          say: { nl: 'Het dekselstation zit met {n:65} seconden boven de takt. De lijn maakt zo {n:387} pompen per dienst, {n:33} te weinig. Daar kijk je dus als eerste.', en: 'The cover station, at {n:65} seconds, is above takt. The line makes {n:387} pumps per shift, {n:33} short. So that is where you look first.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een assemblagelijn met vier stations boven één transportband. Elk station is een portaal met een pneumatische cilinder en een signaalzuil. Achter de handmatige stations staan operators, voor de automatische test staat een lichtscherm. Pompen gaan van station naar station en krijgen er telkens iets bij: huis, waaier, deksel, testlabel. Een kaart toont de cyclustijden naast de takt.',
  en: 'An assembly line with four stations over one belt conveyor. Each station is a portal with a pneumatic cylinder and a stack light. Operators stand behind the manual stations, and a light curtain guards the automatic test. Pumps travel from station to station and gain a part at each: housing, impeller, cover, test label. A card shows the cycle times next to the takt.',
};
await buildFilm(spec, { keys: KEYS, sc: SC, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
