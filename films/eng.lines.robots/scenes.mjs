// Dev tool, not shipped. The story of the robot films before the split: the nine scenes of the old film "Een robot
// leren kennen" with their narration, kept in one place. The films eng.lines.robotbasics, eng.lines.robots and
// eng.lines.robotcell pick the scenes they need (scene(i, ...)), patch the beats and add their points.
const RB = 'eng.lines.robotbasics';
const RO = 'eng.lines.robots';
const RC = 'eng.lines.robotcell';
export { RB, RO, RC };
const OLD_SCENES = [
    {
      // v14b: the Basis "how it works" tour of the cell
      id: 's1', lesson: RB, level: 1, still: 0.5, title: { nl: 'Hoe een robotcel werkt', en: 'How a robot cell works' },
      beats: [
        { nl: 'Een robotcel: een robotarm op een vaste voet, met een hek eromheen.', en: 'A robot cell: a robot arm on a fixed base, with a fence around it.', cues: ['fence', 'robot'] },
        { nl: 'Hier pakt hij onderdelen van een band.', en: 'Here it picks parts off a belt.', cues: ['belt'] },
        { nl: 'Hij zet ze op de laadtafel van een machine.', en: 'It puts them on the loading table of a machine.', cues: ['machine'] },
        { nl: 'Buiten het hek: de besturing, de computer met de aandrijvingen van de arm.', en: 'Outside the fence: the controller, the computer with the arm’s drives.', cues: ['ctrl'] },
        { nl: 'Elke cyclus hetzelfde: pakken, verplaatsen, neerzetten, terug.', en: 'Every cycle the same: pick, move, place, back.', cues: ['robot'] },
      ],
    },
    {
      id: 's2', lesson: RB, level: 1, still: 0.5, title: { nl: 'Zes assen en het TCP', en: 'Six axes and the tool centre point' },
      beats: [
        { nl: 'Zes draaiende gewrichten, elk een {t:As|as}: voet, schouder, elleboog en drie in de pols.', en: 'Six turning joints, each an {t:Axis|axis}: base, shoulder, elbow and three in the wrist.', cue: { As: 'axis' } },
        { nl: 'Op de pols een {t:Grijper|grijper}: vingers op perslucht die het product pakken.', en: 'On the wrist a {t:Gripper|gripper}: fingers on compressed air that grip the part.', cue: { Grijper: 'gripper' } },
        { nl: 'De {t:TCP} is de werkende punt van het gereedschap; het programma is een lijst TCP-posities.', en: 'The {t:Tool centre point|tool centre point} is the tool’s working tip; the program is a list of its positions.', cue: { TCP: 'tcp' } },
        { nl: 'Na een botsing kan het gereedschap verbogen zijn: dan zit elk punt ernaast.', en: 'After a crash the tool may be bent: then every point is off.', cues: ['tcp'] },
      ],
    },
    {
      id: 's3', lesson: RB, level: 1, still: 0.5, title: { nl: 'Inleren met de pendant', en: 'Teaching with the pendant' },
      beats: [
        { nl: 'Posities leer je in met de {t:Teach pendant|teach pendant}: een tablet aan een kabel.', en: 'You teach positions with the {t:Teach pendant|teach pendant}: a tablet on a cable.', cue: { 'Teach pendant': 'pendant' } },
        { nl: 'De robot beweegt alleen met de {t:Vrijgaveknop|vrijgaveknop} in de middelste stand.', en: 'The robot only moves with the {t:Enabling switch|enabling switch} held in the middle.', cue: { Vrijgaveknop: 'enable' } },
        { nl: 'In handbediening hooguit {n:250} mm/s: {n:1.5} meter duurt minstens {n:6} s.', en: 'In manual mode at most {n:250} mm/s: {n:1.5} metres takes at least {n:6} s.', cues: ['speed'], read: { nl: '{n:1500} / {n:250} = {n:6} s', en: '{n:1500} / {n:250} = {n:6} s' } },
        { nl: 'In automatisch bedrijf, met niemand in de cel, draait hij op volle snelheid.', en: 'In automatic mode, with nobody in the cell, it runs at full speed.', cues: ['robot'] },
      ],
    },
    {
      id: 's4', lesson: RO, level: 2, still: 0.5, title: { nl: 'Flens, grijper en payload', en: 'Flange, gripper and payload' },
      beats: [
        { nl: 'De {t:Flens|flens}: de ronde montageplaat aan het eind van de pols.', en: 'The {t:Flange|flange}: the round mounting plate at the end of the wrist.', cue: { Flens: 'flange' } },
        { nl: 'Wat erop zit heet {t:End-of-arm tooling|end-of-arm tooling}: hier een grijper.', en: 'What is bolted on is the {t:End-of-arm tooling|end-of-arm tooling}: here a gripper.', cue: { 'End-of-arm tooling': 'eoat' } },
        { nl: '{t:Payload|Payload} is alles aan de flens: {n:4} kg grijper + {n:6} kg product = {n:10} kg.', en: '{t:Payload|Payload} is all that hangs on the flange: a {n:4} kg gripper + a {n:6} kg part = {n:10} kg.', cue: { Payload: 'payload' } },
        { nl: 'Op een robot van {n:10} kg is dat {n:100}%, en het gewicht zit {n:150} mm uit de flens: te veel.', en: 'On a {n:10} kg robot that is {n:100}%, and the weight sits {n:150} mm off the flange: too much.', cues: ['payload'] },
      ],
    },
    {
      id: 's5', lesson: RO, level: 2, still: 0.5, title: { nl: 'Robottypes en afscherming', en: 'Robot types and guarding' },
      beats: [
        { nl: 'Een knikarmrobot met zes assen reikt meestal {n:0.7} tot {n:3} meter ver.', en: 'A six-axis articulated robot usually reaches {n:0.7} to {n:3} metres.', cues: ['robot'] },
        { nl: 'Een {t:SCARA-robot|SCARA-robot} heeft vier assen en is heel snel in een horizontaal vlak.', en: 'A {t:SCARA robot|SCARA robot} has four axes and is very fast in a horizontal plane.', cue: { 'SCARA-robot': 'scara' } },
        { nl: 'Een {t:Cobot|cobot} is gemaakt voor werk naast mensen: hij begrenst kracht en snelheid.', en: 'A {t:Cobot|cobot} is built to work next to people: it limits force and speed.', cue: { Cobot: 'cobot' } },
        { nl: 'Afscherming: een hek, een lichtscherm of een {t:Laserscanner|laserscanner} die afremt als iemand nadert.', en: 'Guarding: a fence, a light curtain or an {t:Area scanner|area scanner} that slows it when someone comes near.', cue: { Laserscanner: 'scanner' }, cues: ['fence'] },
      ],
    },
    {
      id: 's6', lesson: RC, level: 3, still: 0.5, title: { nl: 'De cel rond zijn cyclus', en: 'The cell round its cycle' },
      beats: [
        { nl: 'Meestal bepaalt de machine het tempo: de robot wacht op de deur.', en: 'Usually the machine sets the pace: the robot waits for the door.', cues: ['machine'] },
        { nl: 'Enkele grijper: {n:40} s draaien + {n:20} s stil = {n:60} s, dus {n:60} per uur.', en: 'Single gripper: {n:40} s machining + {n:20} s stopped = {n:60} s, so {n:60} an hour.', cues: ['one'] },
        { nl: 'Een {t:Dubbele grijper|dubbele grijper} wisselt in één bezoek: {n:48} s, {n:75} per uur.', en: 'A {t:Double gripper|double gripper} swaps in one visit: {n:48} s, {n:75} an hour.', cue: { 'Dubbele grijper': 'double' }, cues: ['two'] },
        { nl: 'Een {t:Trilpot|trilpot} schudt kleine onderdelen in één stand, op een bekende plek.', en: 'A {t:Vibratory bowl feeder|vibratory bowl feeder} shakes small parts into one orientation, in a known place.', cue: { Trilpot: 'bowl' } },
      ],
    },
    {
      id: 's7', lesson: RC, level: 3, still: 0.5, title: { nl: 'Lichtscherm en veiligheidsafstand', en: 'Light curtain and safety distance' },
      beats: [
        { nl: 'Een {t:Lichtscherm|lichtscherm}: reik door de stralen en de robot stopt.', en: 'A {t:Light curtain|light curtain}: reach through the beams and the robot stops.', cue: { Lichtscherm: 'curtain' } },
        { nl: 'Remmen kost tijd: de {t:Stoptijd|stoptijd}, van straal onderbroken tot robot stil.', en: 'Braking takes time: the {t:Stopping time|stopping time}, from beam broken to robot still.', cue: { Stoptijd: 'stop' } },
        { nl: 'Daarom een {t:Veiligheidsafstand|veiligheidsafstand}: S = K × T + C, met K = {n:2000} mm/s.', en: 'Hence a {t:Safety distance|safety distance}: S = K × T + C, with K = {n:2000} mm/s.', cue: { Veiligheidsafstand: 'dist' } },
        { nl: 'Resolutie {n:30} mm, T = {n:0.15} s: S = {n:300} + {n:128} = {n:428} mm.', en: 'Resolution {n:30} mm, T = {n:0.15} s: S = {n:300} + {n:128} = {n:428} mm.', cues: ['dist'] },
      ],
    },
];
const OLD_SAY = [
  [ // s1 how a robot cell works
    { nl: 'Dit is een robotcel: een industriële robot, vastgeschroefd aan de vloer, met een hek eromheen.',
      en: 'This is a robot cell: an industrial robot, bolted to the floor, with a fence around it.' },
    { nl: 'Links voert een band onderdelen aan tot tegen een aanslag, zodat elk onderdeel op een bekende plek ligt.',
      en: 'On the left a belt brings parts up to a stop, so each part lies in a known place.' },
    { nl: 'De robot zet ze op de laadtafel van de machine rechts.',
      en: 'The robot puts them on the loading table of the machine on the right.' },
    { nl: 'Buiten het hek staat de besturing, met de aandrijvingen. Elk gewricht heeft een servomotor die naar een exacte positie rijdt.',
      en: 'Outside the fence stands the controller, with the drives. Each joint has a servo motor that drives to an exact position.' },
    { nl: 'Zo herhaalt hij dezelfde cyclus, dag in, dag uit.',
      en: 'So it repeats the same cycle, day in, day out.' },
  ],
  [ // s2 six axes and the TCP
    { nl: 'Elk draaiend gewricht is een {t:As|as}. De voet draait de arm rond, schouder en elleboog tillen, en drie assen in de pols draaien en kantelen de hand.',
      en: 'Each turning joint is an {t:Axis|axis}. The base turns the arm round, shoulder and elbow lift, and three axes in the wrist turn and tilt the hand.' },
    { nl: 'Op de pols zit een {t:Grijper|grijper}: twee vingers die op perslucht om het product sluiten. Het gereedschap bepaalt de klus.',
      en: 'On the wrist sits a {t:Gripper|gripper}: two fingers that close round the part on compressed air. The tool decides the job.' },
    { nl: 'Het programma is een lijst posities van één punt: de {t:TCP}. Dat is de werkende punt van het gereedschap, hier tussen de vingers.',
      en: 'The program is a list of positions of one point: the {t:Tool centre point|tool centre point}, the working tip of the tool, here between the fingers.' },
    { nl: 'Raakt het gereedschap verbogen bij een botsing, dan zit elke positie evenveel naast. Na een crash controleert de insteller de TCP.',
      en: 'If the tool gets bent in a crash, every position is off by the same amount. After a crash, the setter checks the tool centre point.' },
  ],
  [ // s3 teaching with the pendant
    { nl: 'Posities leer je in met de {t:Teach pendant|teach pendant}: een zware tablet aan een kabel, met een joystick en een noodstop.',
      en: 'You teach positions with the {t:Teach pendant|teach pendant}: a heavy tablet on a cable, with a joystick and an emergency stop.' },
    { nl: 'Achterop zit de {t:Vrijgaveknop|vrijgaveknop}, met drie standen. Alleen in het midden beweegt de robot. Laat je los, of knijp je hard van schrik, dan stopt hij.',
      en: 'On the back sits the {t:Enabling switch|enabling switch}, with three positions. The robot only moves in the middle one. Let go, or squeeze hard in a fright, and it stops.' },
    { nl: 'In handbediening beweegt het gereedschap hooguit {n:250} millimeter per seconde. Een punt {n:1.5} meter verderop kost dus minstens {n:6} seconden.',
      en: 'In manual mode the tool moves at most {n:250} millimetres a second. A point {n:1.5} metres away takes at least {n:6} seconds.' },
    { nl: 'Met de cel leeg draait hij in automatisch op volle snelheid. Inleren kan uren kosten; een cyclus daarna seconden.',
      en: 'With the cell empty, it runs in automatic at full speed. Teaching can take hours; a cycle then takes seconds.' },
  ],
  [ // s4 flange, gripper and payload
    { nl: 'Aan het eind van de pols zit de {t:Flens|flens}: een ronde montageplaat.',
      en: 'At the end of the wrist sits the {t:Flange|flange}: a round mounting plate.' },
    { nl: 'Wat erop zit, heet {t:End-of-arm tooling|end-of-arm tooling}: hier een grijper.',
      en: 'What is bolted on is called {t:End-of-arm tooling|end-of-arm tooling}: here a gripper.' },
    { nl: 'De {t:Payload|payload} is wat de robot aan zijn flens mag dragen, inclusief de grijper. {n:4} kilo grijper plus een gietstuk van {n:6} is {n:10} kilo.',
      en: 'The {t:Payload|payload} is what the robot may carry at its flange, including the gripper. A {n:4} kilo gripper plus a {n:6} kilo casting is {n:10} kilos.' },
    { nl: 'Op een robot van {n:10} kilo is dat {n:100} procent, en het gewicht zit {n:150} millimeter uit de flens. Volgens het payloaddiagram mag er dan minder aan.',
      en: 'On a {n:10} kilo robot that is {n:100} percent, and the weight sits {n:150} millimetres off the flange. The payload diagram then allows less.' },
  ],
  [ // s5 robot types and guarding
    { nl: 'Deze knikarmrobot, met zes assen als een mensenarm, reikt meestal {n:0.7} tot {n:3} meter.',
      en: 'This articulated robot has six axes, like a human arm, and usually reaches {n:0.7} to {n:3} metres.' },
    { nl: 'Een {t:SCARA-robot|SCARA-robot} heeft vier assen en zwaait heel snel in een horizontaal vlak: kleine onderdelen oppakken en neerzetten, of schroeven.',
      en: 'A {t:SCARA robot|SCARA robot} has four axes and swings very fast in a horizontal plane: picking and placing small parts, or driving screws.' },
    { nl: 'Een {t:Cobot|cobot} is gemaakt om naast mensen te werken: hij begrenst kracht en snelheid. Maar een cobot met een mes is niet veilig: het gaat om de toepassing.',
      en: 'A {t:Cobot|cobot} is built to work next to people: it limits force and speed. But a cobot with a knife is not safe: it is the application that counts.' },
    { nl: 'Industriële robots werken achter een hek, een lichtscherm, of een {t:Laserscanner|laserscanner} die afremt als iemand een zone in loopt. Elke cel krijgt een risicobeoordeling.',
      en: 'Industrial robots work behind a fence, a light curtain, or an {t:Area scanner|area scanner} that slows the robot when someone walks into a zone. Every cell gets a risk assessment.' },
  ],
  [ // s6 the cell round its cycle
    { nl: 'Meestal bepaalt de machine het tempo: de robot wacht op de deur. De vraag is hoe lang de machine stilstaat terwijl de robot wisselt.',
      en: 'Usually the machine sets the pace: the robot waits for the door. The question is how long the machine stands still while the robot swaps parts.' },
    { nl: 'De draaibank draait {n:40} seconden. Met een enkele grijper staat hij {n:20} seconden stil: samen {n:60} seconden, {n:60} stuks per uur.',
      en: 'The lathe runs for {n:40} seconds. With a single gripper it stands still for {n:20} seconds: {n:60} seconds in all, {n:60} parts an hour.' },
    { nl: 'Een {t:Dubbele grijper|dubbele grijper} komt aan met het ruwe stuk al in de hand en wisselt in één bezoek: {n:8} seconden stil, {n:75} per uur. Check wel de payload.',
      en: 'A {t:Double gripper|double gripper} arrives with the raw part already in hand and swaps in one visit: {n:8} seconds stopped, {n:75} an hour. Do check the payload.' },
    { nl: 'De aanvoer is vaak lastiger dan de robot. Een {t:Trilpot|trilpot} schudt kleine onderdelen langs een spiraalbaan, zodat ze er in één stand uitkomen.',
      en: 'Feeding is often harder than the robot. A {t:Vibratory bowl feeder|vibratory bowl feeder} shakes small parts up a spiral track, so they come out in one orientation.' },
  ],
  [ // s7 light curtain and safety distance
    { nl: 'De open voorkant heeft een {t:Lichtscherm|lichtscherm}: een rij lichtstralen. Onderbreekt een hand een straal, dan stopt de robot.',
      en: 'The open front has a {t:Light curtain|light curtain}: a row of light beams. When a hand breaks a beam, the robot stops.' },
    { nl: 'Maar niet meteen: de {t:Stoptijd|stoptijd} loopt van straal onderbroken tot robot stil. Meet hem op de echte robot, met de echte grijper.',
      en: 'But not at once: the {t:Stopping time|stopping time} runs from beam broken to robot still. Measure it on the real robot, with the real gripper.' },
    { nl: 'Intussen beweegt de hand door. Daarom hangt het scherm op een {t:Veiligheidsafstand|veiligheidsafstand}: S is K maal T plus C, met K tweeduizend millimeter per seconde.',
      en: 'Meanwhile the hand moves on. So the curtain hangs at a {t:Safety distance|safety distance}: S equals K times T plus C, with K two thousand millimetres a second.' },
    { nl: 'Een scherm met een resolutie van {n:30} millimeter geeft een C van {n:128}. Bij {n:0.15} seconde wordt S {n:300} plus {n:128}: {n:428} millimeter. Kom je boven de {n:500} uit, dan reken je opnieuw met een lagere K.',
      en: 'A curtain with a {n:30} millimetre resolution gives a C of {n:128}. At {n:0.15} seconds, S is {n:300} plus {n:128}: {n:428} millimetres. Above {n:500}, you recalculate with a lower K.' },
  ],
];
// The voice does not read colons: a colon or semicolon in the old narration becomes a full stop.
const spoken = (s) => s.replace(/[:;] (\{t:[^|{}]*\|)?(.)/g, (m, term, c) => `. ${term || ''}${c.toUpperCase()}`);
// A picked scene: the old caption, cues as focus, the old narration, then the patch per beat (any field, plus points).
// extra: whole new beats to insert, { at: n, beat }; keep: the old beats to keep (default all); id and title override.
export function scene(i, lesson, level, patch = {}, extra = [], keep = null, id = null, title = null) {
  const s = OLD_SCENES[i];
  const beats = s.beats.map((b, bi) => {
    const focus = [...new Set([...Object.values(b.cue || {}), ...(b.cues || [])])];
    const { cues, ...rest } = b;
    return { ...rest, focus: focus.length ? focus : null, say: { nl: spoken(OLD_SAY[i][bi].nl), en: spoken(OLD_SAY[i][bi].en) }, ...(patch[bi] || {}) };
  });
  const kept = keep ? beats.filter((b, bi) => keep.includes(bi)) : beats;
  for (const x of extra) kept.splice(x.at, 0, x.beat);
  return { id: id || `s${i + 1}`, lesson, level, still: 0.5, title: title || s.title, beats: kept };
}
