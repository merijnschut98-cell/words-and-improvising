// Dev tool, not shipped. Builds the lesson film "De robotcel rond zijn cyclus / The robot cell round its cycle" for the
// lesson eng.lines.robotcell (level 3 of the topic Robots van Lijnen en automatisering). Film split (11 Dec 2026): the
// old film (id eng.lines.robots) served four lessons; this film carries every point of the robotcell lesson: the cycle
// as a row of moves with the machine setting the pace, the double gripper, the feeding (trays, belt with a stop, bowl
// feeder, a camera for loose parts), the gripper per product, the light curtain with the safety distance
// S = K x T + C, the rule above 500 mm, the measured stopping time and the safety-rated zones, and the worked example
// on the lathe. It opens in a short scene. Its sisters are films/eng.lines.robotbasics and films/eng.lines.robots;
// vision became a text lesson. The cell and the stage library are in films/eng.lines.robots (room.mjs, stage-lib.js).
//
//   node films/eng.lines.robotcell/build.mjs            build the page
//   node films/eng.lines.robotcell/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.lines.robotcell.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.lines.robots/room.mjs';
import { scene, RC } from '../eng.lines.robots/scenes.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const { WIDE, LEFT, MACHV, BOWLV, BINV, CURV } = FILM_CAMS;
const KEYS = [
  [WIDE], // s1 opening
  [LEFT, MACHV, MACHV, MACHV, LEFT, BOWLV], // s2 the cycle and the feeding
  [BINV, LEFT], // s3 loose parts and the gripper
  [CURV, CURV, CURV, CURV, CURV, LEFT], // s4 light curtain and safety distance
];
const opening = {
  id: 's1', lesson: RC, level: 3, still: 0.5, title: { nl: 'Een cel rond zijn cyclus', en: 'A cell round its cycle' },
  beats: [{
    nl: 'Een cel ontwerp je rond zijn cyclus: wisselen, aanvoer en veiligheidsafstand.', en: 'You design a cell round its cycle: swapping, feeding and safety distance.', focus: ['robot'],
    say: {
      nl: 'Een cel ontwerp je rond zijn cyclus. We kijken naar het wisselen bij de machine, naar de aanvoer van onderdelen, en naar de afstand tot het lichtscherm.',
      en: 'You design a cell round its cycle. We look at the swapping at the machine, at the feeding of parts, and at the distance to the light curtain.' },
  }],
};
const spec = {
  id: RC,
  title: { nl: 'De robotcel rond zijn cyclus', en: 'The robot cell round its cycle' },
  lessons: [RC],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    opening,
    scene(5, RC, 3, {
      0: { points: ['t1.1'] },
      1: { points: ['t1.1', 'ex.text.1'], say: {
        nl: 'De draaibank draait {n:40} seconden. De robot opent de deur en haalt het klare product eruit. Hij zet het op de afvoer, pakt een ruw stuk en legt het in. Met een enkele grijper staat de draaibank elke keer {n:20} seconden stil. Samen {n:60} seconden, dus {n:60} stuks per uur.',
        en: 'The lathe runs for {n:40} seconds. The robot opens the door and takes the finished part out. It puts it on the outfeed, picks a raw part and loads it. With a single gripper the lathe stands still for {n:20} seconds each time. Together {n:60} seconds, so {n:60} parts an hour.' } },
      2: { points: ['t1.2', 'ex.text.2', 'ex.ask', 'ex.reveal.1', 'ex.reveal.2'], say: {
        nl: 'Een {t:Dubbele grijper|dubbele grijper} komt aan met een ruw stuk in de hand en wisselt in één bezoek. De draaibank staat dan {n:8} seconden stil. De cyclus wordt {n:48} seconden per stuk, dus {n:75} per uur, {n:25} procent meer uit dezelfde draaibank. Check of de afvoer en het volgende ruwe stuk in de {n:40} seconden passen, en check de payload.',
        en: 'A {t:Double gripper|double gripper} arrives with a raw part in hand and swaps in one visit. The lathe then stands still for {n:8} seconds. The cycle becomes {n:48} seconds a part, so {n:75} an hour, {n:25} percent more from the same lathe. Check that the outfeed and the next raw part fit in the {n:40} seconds, and check the payload.' } },
      3: { points: ['t2.1'], say: {
        nl: 'Een {t:Trilpot|trilpot} schudt kleine onderdelen langs een spiraalbaan, zodat ze er in één stand uitkomen.',
        en: 'A {t:Vibratory bowl feeder|vibratory bowl feeder} shakes small parts up a spiral track, so they come out in one orientation.' } },
    }, [
      { at: 0, beat: {
        nl: 'Pakken, verplaatsen, neerzetten, grijper, wachten: de cyclus op een rij.', en: 'Pick, move, place, gripper, wait: the cycle in a row.', focus: ['list'], points: ['t1.1'],
        say: {
          nl: 'Zet elke beweging op een rij. Pakken, verplaatsen, neerzetten. De grijper open en dicht. Wachten op de machinedeur. Meestal bepaalt de machine het tempo, niet de robot.',
          en: 'Put every move in a row. Pick, move, place. The gripper open and close. Waiting for the machine door. Usually the machine sets the pace, not the robot.' } } },
      { at: 4, beat: {
        nl: 'Aanvoer: trays, band met stopper of trilpot, elk onderdeel op een bekende plek.', en: 'Feeding: trays, belt with a stop or bowl feeder, each part in a known place.', focus: ['list'], points: ['t2.1'],
        say: {
          nl: 'De aanvoer van onderdelen is vaak lastiger dan de robot. Hij moet elk onderdeel op een bekende plek vinden. In trays of laden, op een band met een stopper, of uit een trilpot.',
          en: 'Feeding parts is often harder than the robot. It has to find each part in a known place. In trays or drawers, on a belt with a stop, or from a bowl feeder.' } } },
    ], null, 's2', { nl: 'De cyclus en de aanvoer', en: 'The cycle and the feeding' }),
    {
      id: 's3', lesson: RC, level: 3, still: 0.5, title: { nl: 'Losse onderdelen en de grijper', en: 'Loose parts and the gripper' },
      beats: [
        { nl: 'Losse onderdelen in een bak vragen een camera, en die kost tijd en geld.', en: 'Loose parts in a box need a camera, and that costs time and money.', focus: ['bin', 'camera'], points: ['t2.1'],
          say: {
            nl: 'Losse onderdelen in een bak vragen een camera. Een 3D-camera kijkt in de bak en vertelt de robot waar hij moet pakken. Dat kost tijd en geld.',
            en: 'Loose parts in a box need a camera. A 3D camera looks into the box and tells the robot where to pick. That costs time and money.' } },
        { nl: 'De grijper ontwerp je per product: vingervorm, grijpkracht, een sensor.', en: 'You design the gripper per product: finger shape, grip force, a sensor.', focus: ['list'], points: ['t2.2'],
          say: {
            nl: 'De grijper ontwerp je per product. Let op de vingervorm en de grijpkracht, en op een sensor die bevestigt dat hij het product vasthoudt. Vraag hoeveel vingersets het assortiment nodig heeft.',
            en: 'You design the gripper per product. Look at the finger shape and the grip force, and at a sensor that confirms it holds the part. Ask how many finger sets the range needs.' } },
      ],
    },
    scene(6, RC, 3, {
      0: { points: ['t3.1'] },
      1: { points: ['t3.2', 't4.2'], say: {
        nl: 'Maar niet meteen. De {t:Stoptijd|stoptijd} loopt van straal onderbroken tot robot stil. Hij groeit met snelheid en payload, dus meet hem op de echte robot met de echte grijper.',
        en: 'But not at once. The {t:Stopping time|stopping time} runs from beam broken to robot still. It grows with speed and payload, so measure it on the real robot with the real gripper.' } },
      2: { points: ['t3.1', 't3.2'], say: {
        nl: 'Intussen beweegt de hand door. Daarom hangt het scherm op een {t:Veiligheidsafstand|veiligheidsafstand}. Volgens ISO 13855 is S gelijk aan K maal T plus C. K is de naderingssnelheid van een hand, {n:2000} millimeter per seconde.',
        en: 'Meanwhile the hand moves on. So the curtain hangs at a {t:Safety distance|safety distance}. By ISO 13855, S equals K times T plus C. K is the approach speed of a hand, {n:2000} millimetres a second.' } },
      3: { points: ['t3.2', 't4.1', 'ex.text.1'], read: undefined, nl: 'Resolutie {n:30} mm, T = {n:0.15} s: S = {n:428} mm.', en: 'Resolution {n:30} mm, T = {n:0.15} s: S = {n:428} mm.', say: {
        nl: 'C is een toeslag voor vingers die erdoor reiken, {n:8} maal de resolutie d min {n:14}. Die regel geldt tot {n:40} millimeter. Een scherm van {n:30} millimeter geeft een C van {n:128}. Bij {n:0.15} seconde stoptijd komt S op {n:428} millimeter.',
        en: 'C is an allowance for fingers reaching through, {n:8} times the resolution d minus {n:14}. That rule holds up to {n:40} millimetres. A curtain of {n:30} millimetres gives a C of {n:128}. At {n:0.15} seconds of stopping time, S comes to {n:428} millimetres.' } },
    }, [
      { at: 4, beat: {
        nl: 'Boven {n:500} mm: K = {n:1600}, maar nooit onder {n:500} mm.', en: 'Above {n:500} mm: K = {n:1600}, but never under {n:500} mm.', focus: ['dist'], points: ['t4.1'],
        say: {
          nl: 'Komt S boven de {n:500} millimeter uit, dan reken je opnieuw met K gelijk aan {n:1600} millimeter per seconde. Maar nooit onder de {n:500} millimeter. Een scherm van {n:14} millimeter heeft een C van nul.',
          en: 'If S comes out above {n:500} millimetres, you recalculate with K equal to {n:1600} millimetres a second. But never under {n:500} millimetres. A curtain of {n:14} millimetres has a C of zero.' } } },
      { at: 5, beat: {
        nl: 'Veilige zones: de arm komt niet buiten zijn grenzen, dus een kleinere cel.', en: 'Safety zones: the arm stays inside its limits, so a smaller cell.', focus: ['list'], points: ['t4.2'],
        say: {
          nl: 'Robotbesturingen hebben ook veilige zones, safety-rated zones. Dat zijn grenzen voor waar de arm mag komen, bewaakt door gecertificeerde veiligheidssoftware. Zo kan de cel kleiner.',
          en: 'Robot controllers also have safety-rated zones. These are limits for where the arm may go, monitored by certified safety software. That way the cell can be smaller.' } } },
    ], null, 's4', { nl: 'Lichtscherm en veiligheidsafstand', en: 'Light curtain and safety distance' }),
  ],
  skip: [],
};
const label = {
  nl: 'Een robotcel met een zesassige robot, een draaibank met laadtafel rechts, een band met trilpot links, een bak met een 3D-camera en een lichtscherm voor de open voorkant. Kaarten naast de cel tonen per beat wat de tekst noemt: de cyclus op een rij, balken voor enkele en dubbele grijper, een lijst voor aanvoer en grijper, de stoptijd, de veiligheidsafstand met zijn waarden en veilige zones.',
  en: 'A robot cell with a six-axis robot, a lathe with a loading table on the right, a belt with a bowl feeder on the left, a bin with a 3D camera and a light curtain across the open front. Cards next to the cell show per beat what the text names: the cycle in a row, bars for single and double gripper, a list for feeding and gripper, the stopping time, the safety distance with its values and safety zones.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
