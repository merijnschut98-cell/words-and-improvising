// Dev tool, not shipped. The old scenes and narration of the control film (film split, family eng.lines.control, 11 Dec
// 2026), picked per film by scene(). Old scenes 1 to 3 (plc) and 6 and 7 (oee_auto) live on; 4 and 5 (safety) and 8 and 9
// (stoppages) went to text lessons. Index here: 0 eyes brain hands, 1 scan cycle, 2 step 3, 3 six machines, 4 hidden bottleneck.
export const PLC = 'eng.lines.plc';
export const OEE = 'eng.lines.oee_auto';
const OLD_SCENES = [
    {
      id: 's1', lesson: PLC, level: 1, still: 0.6, title: { nl: 'Ogen, brein en handen', en: 'Eyes, brain and hands' },
      beats: [
        { nl: 'Een {t:Sensor|sensor} ziet iets: ligt het onderdeel er, is de klem dicht?', en: 'A {t:Sensor|sensor} detects something: is the part there, is the clamp closed?', cue: { Sensor: 'sensor' }, still: 0.15 },
        { nl: 'De PLC in de kast is het brein: hij beslist wat er daarna gebeurt.', en: 'The PLC in the cabinet is the brain: it decides what happens next.', cues: ['plc'], still: 0.4 },
        { nl: 'Een {t:Actuator|actuator} doet iets: hier duwt een luchtcilinder de klem dicht.', en: 'An {t:Actuator|actuator} does something: here an air cylinder pushes the clamp shut.', cue: { Actuator: 'clamp' }, still: 0.65 },
        { nl: 'Sensoren op ingangen, actuatoren op uitgangen: samen de {t:I/O|I/O}.', en: 'Sensors on inputs, actuators on outputs: together the {t:I/O|I/O}.', cue: { 'I/O': 'io' }, still: 0.92 },
      ],
    },
    {
      id: 's2', lesson: PLC, level: 1, still: 0.85, title: { nl: 'De scancyclus', en: 'The scan cycle' },
      beats: [
        { nl: 'De {t:Scancyclus|scancyclus}: ingangen lezen, programma doorlopen, uitgangen schrijven.', en: 'The {t:Scan cycle|scan cycle}: read the inputs, run the program, write the outputs.', cue: { Scancyclus: 'scan' }, still: 0.2 },
        { nl: 'Een scan van {n:10} ms: elke ingang wordt {n:100} keer per seconde gelezen.', en: 'A {n:10} ms scan: every input is read {n:100} times a second.', cues: ['scan'], read: { nl: '1 s / {n:10} ms = {n:100} × per seconde', en: '1 s / {n:10} ms = {n:100} × a second' }, still: 0.42 },
        { nl: 'Een {t:Ladderdiagram|ladderdiagram} lijkt op een schema met sporten: links voorwaarden, rechts acties.', en: 'A {t:Ladder diagram|ladder diagram} looks like a drawing with rungs: conditions left, actions right.', cue: { Ladderdiagram: 'ladder' }, still: 0.65 },
        { nl: 'Onderdeel aanwezig? Dan gaat de uitgang aan en sluit de klem.', en: 'Part present? Then the output switches on and the clamp closes.', cues: ['ladder', 'clamp'], still: 0.9 },
      ],
    },
    {
      id: 's3', lesson: PLC, level: 1, still: 0.6, title: { nl: 'Stap 3: wacht op klem dicht', en: 'Step 3: waiting for clamp closed' },
      beats: [
        { nl: 'Op de {t:HMI|HMI} ziet de operator status, alarmen en recepten.', en: 'On the {t:HMI|HMI} the operator sees the status, alarms and recipes.', cue: { HMI: 'hmi' }, still: 0.15 },
        { nl: 'Het programma loopt in stappen; de volgende komt pas als de voorwaarde er is.', en: 'The program runs in steps; the next one only comes when its condition is met.', cues: ['hmi2'], still: 0.38 },
        { nl: 'De HMI zegt waarop hij wacht: “Stap {n:3}: wacht op klem dicht”.', en: 'The HMI says what it is waiting for: “Step {n:3}: waiting for clamp closed”.', cues: ['hmi2'], still: 0.62 },
        { nl: 'Klem dicht? Dan de sensor. Klem open? Dan de lucht of het ventiel.', en: 'Clamp closed? Then the sensor. Clamp open? Then the air or the valve.', cues: ['clamp', 'sensor'], still: 0.9 },
      ],
    },
    {
      id: 's6', lesson: OEE, level: 3, still: 0.5, title: { nl: 'Zes machines, één lijn', en: 'Six machines, one line' },
      beats: [
        { nl: 'Een bottellijn: zes machines achter elkaar, met vuller, sluiter en etiketteerder.', en: 'A bottling line: six machines in a row, with a filler, a capper and a labeller.', cues: [], still: 0.12 },
        { nl: 'Elke machine boven {n:90}%, maar de lijn haalt een {t:OEE|OEE} van {n:58}%.', en: 'Every machine above {n:90}%, but the line reaches an {t:OEE|OEE} of {n:58}%.', cue: { OEE: 'oee' }, still: 0.4 },
        { nl: 'Een {t:Microstop|microstop}: seconden tot minuten stil, snel gereset, zelden opgeschreven.', en: 'A {t:Micro-stop|micro-stop}: seconds to minutes stopped, quickly reset, rarely written down.', cue: { Microstop: 'lab' }, still: 0.66 },
        { nl: 'Het team wil de vuller vervangen: op papier de langzaamste. Terecht?', en: 'The team wants to replace the filler: the slowest on paper. Rightly?', cues: [], still: 0.92 },
      ],
    },
    {
      id: 's7', lesson: OEE, level: 3, still: 0.7, title: { nl: 'De verborgen bottleneck', en: 'The hidden bottleneck' },
      beats: [
        { nl: '{t:Machinestatussen|Machinestatussen}: draaien, storing, starved of blocked.', en: '{t:Machine states|Machine states}: running, faulted, starved or blocked.', cue: { Machinestatussen: 'states' }, still: 0.15 },
        { nl: 'Vuller {n:71}% draaien, {n:22}% blocked. Sluiter {n:68}%, {n:25}% blocked. Etiketteerder {n:74}%.', en: 'Filler {n:71}% running, {n:22}% blocked. Capper {n:68}%, {n:25}% blocked. Labeller {n:74}%.', cues: ['states'], still: 0.4 },
        { nl: 'De etiketteerder wacht bijna nooit: de {t:Verborgen bottleneck|verborgen bottleneck}.', en: 'The labeller hardly ever waits: the {t:Hidden bottleneck|hidden bottleneck}.', cue: { 'Verborgen bottleneck': 'lab' }, still: 0.65 },
        { nl: '{n:40} stops per uur, de meeste korter dan een minuut: daar zit het verlies.', en: '{n:40} stops an hour, most under a minute: that is where the loss is.', cues: ['lab'], still: 0.92 },
      ],
    },
];
const OLD_SAY = [
  [ // s1 eyes, brain, hands
    { nl: 'Een machine werkt als een mens: met ogen, een brein en handen. De ogen zijn {t:Sensor|sensoren}: ligt er een onderdeel, is de klem dicht, is de druk bereikt?',
      en: 'A machine works like a person: with eyes, a brain and hands. The eyes are {t:Sensor|sensors}: is there a part, is the clamp closed, is the pressure reached?' },
    { nl: 'Het brein is de PLC, een kleine industriële computer in de kast die beslist wat er daarna gebeurt.',
      en: 'The brain is the PLC, the programmable logic controller: a small industrial computer in the cabinet that decides what happens next.' },
    { nl: 'De handen zijn {t:Actuator|actuatoren}: ze laten iets bewegen, zoals een motor, een ventiel of de luchtcilinder die de klem dichtduwt.',
      en: 'The hands are {t:Actuator|actuators}: they make something move, like a motor, a valve or the air cylinder that pushes the clamp shut.' },
    { nl: 'Sensoren zitten op ingangen van de PLC, actuatoren op uitgangen: samen de {t:I/O|I/O}. De meeste zijn aan of uit, meestal op {n:24} volt.',
      en: 'Sensors sit on inputs of the PLC, actuators on outputs: together the {t:I/O|I/O}. Most are on or off, usually at {n:24} volts.' },
  ],
  [ // s2 the scan cycle
    { nl: 'De PLC werkt in rondes, de {t:Scancyclus|scancyclus}: ingangen lezen, het programma van boven naar beneden doorlopen, uitgangen schrijven, en opnieuw.',
      en: 'The PLC works in rounds, the {t:Scan cycle|scan cycle}: read the inputs, run the program from top to bottom, write the outputs, and again.' },
    { nl: 'Eén ronde duurt meestal een paar tot tientallen milliseconden. Bij {n:10} milliseconden leest de PLC elke ingang {n:100} keer per seconde.',
      en: 'One round usually takes a few to a few tens of milliseconds. At {n:10} milliseconds, the PLC reads every input {n:100} times a second.' },
    { nl: 'Het programma staat vaak in een {t:Ladderdiagram|ladderdiagram}, een schema met sporten: links de voorwaarden, rechts wat er moet gebeuren.',
      en: 'The program is often written as a {t:Ladder diagram|ladder diagram}, a drawing with rungs: the conditions on the left, what should happen on the right.' },
    { nl: 'Op deze sport: ligt er een onderdeel en drukt niemand op stop? Dan gaat de uitgang klem sluiten aan.',
      en: 'On this rung: is there a part, and is nobody pressing stop? Then the output close clamp switches on.' },
  ],
  [ // s3 step 3
    { nl: 'De operator praat met de machine via de {t:HMI|HMI}. Dat is het scherm met status, alarmen en recepten.',
      en: 'The operator talks to the machine through the {t:HMI|HMI}, the human-machine interface: the screen with the status, alarms and recipes.' },
    { nl: 'Het programma loopt in stappen: wachten op onderdeel, klemmen, checken, persen, loslaten. Elke stap wacht op zijn voorwaarde; een interlock werkt net zo.',
      en: 'The program runs in steps: wait for a part, clamp, check, press, release. Each step waits for its condition; an interlock works the same way.' },
    { nl: 'Nu valt het station stil. Op de HMI staat: stap {n:3}, wacht op klem dicht. De PLC is niet traag; hij wacht.',
      en: 'Now the station stops. The HMI says: step {n:3}, waiting for clamp closed. The PLC is not slow; it is waiting.' },
    { nl: 'Kijk dus naar de klem. Dicht? Dan ligt het aan de sensor: verschoven, vuil of een kapotte kabel. Open? Dan de lucht of het ventiel.',
      en: 'So look at the clamp. Closed? Then it is the sensor: shifted, dirty or a broken cable. Open? Then the air or the valve.' },
  ],
  [ // s6 six machines
    { nl: 'Nu een bottellijn: zes machines achter elkaar, met de vuller, de sluiter en de etiketteerder.',
      en: 'Now a bottling line: six machines in a row, with the filler, the capper and the labeller.' },
    { nl: '{t:OEE|OEE} is beschikbaarheid maal prestatie maal kwaliteit. Elke machine meldt boven {n:90} procent beschikbaarheid, maar de lijn-OEE is {n:58} procent.',
      en: '{t:OEE|OEE} is availability times performance times quality. Every machine reports above {n:90} percent availability, but the line OEE is {n:58} percent.' },
    { nl: 'Het verborgen verlies: de {t:Microstop|microstop}, seconden tot minuten stil, snel gereset en bijna nooit opgeschreven.',
      en: 'The hidden loss: the {t:Micro-stop|micro-stop}, seconds to minutes stopped, quickly reset and hardly ever written down.' },
    { nl: 'Het team wil de vuller vervangen, op papier de langzaamste. Terecht?',
      en: 'The team wants to replace the filler, the slowest on paper. Rightly?' },
  ],
  [ // s7 the hidden bottleneck
    { nl: 'Elke PLC logt zijn {t:Machinestatussen|machinestatussen}: draaien, storing, starved, wachten op aanvoer, of blocked, niet kwijt kunnen.',
      en: 'Every PLC logs its {t:Machine states|machine states}: running, faulted, starved, waiting for supply, or blocked, unable to pass on.' },
    { nl: 'De vuller draait {n:71} procent, {n:22} procent blocked. De sluiter {n:68} procent, {n:25} procent blocked. De etiketteerder draait {n:74} procent, {n:23} procent in storing.',
      en: 'The filler runs {n:71} percent, {n:22} percent blocked. The capper {n:68} percent, {n:25} percent blocked. The labeller runs {n:74} percent, {n:23} percent faulted.' },
    { nl: 'De etiketteerder wacht bijna nooit: hij is de {t:Verborgen bottleneck|verborgen bottleneck}. Een nieuwe vuller staat alleen vaker blocked.',
      en: 'The labeller hardly ever waits: it is the {t:Hidden bottleneck|hidden bottleneck}. A new filler would just be blocked more often.' },
    { nl: 'Hij logt zo’n {n:40} stops per uur. Pak die microstops aan, en kijk daarna opnieuw: de bottleneck kan verschuiven.',
      en: 'It logs about {n:40} stops an hour. Tackle those micro-stops, then look again: the bottleneck may move.' },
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
    return { ...rest, focus: focus.length ? focus : null, say: { nl: spoken(OLD_SAY[i][bi].nl), en: spoken(OLD_SAY[i][bi].en) }, ...(patch[bi] || {}), ...(patch[bi]?.say ? { say: { nl: spoken(patch[bi].say.nl), en: spoken(patch[bi].say.en) } } : {}) };
  });
  const kept = keep ? beats.filter((b, bi) => keep.includes(bi)) : beats;
  for (const x of extra) kept.splice(x.at, 0, x.beat);
  return { id: id || `s${i + 1}`, lesson, level, still: s.still ?? 0.5, title: title || s.title, beats: kept };
}

// A beat of the film's own: a note panel (stage-lib NOTES) names what the beat says; the picture stays as it was.
export const noteBeat = (at, nl, en, say, points = [], focus = null) => ({ at, beat: { nl, en, focus, say: { nl: spoken(say.nl), en: spoken(say.en) }, points } });
