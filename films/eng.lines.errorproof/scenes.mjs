// Dev tool, not shipped. The story of the error-proofing films before the split: the first five scenes of the old film
// "Foutvrij maken" with their narration, kept in one place. The films eng.lines.errors and eng.lines.pokayoke pick the
// scenes they need (scene(i, ...)), patch the beats and add their points.
export const ER = 'eng.lines.errors';
export const PK = 'eng.lines.pokayoke';
const OLD_SCENES = [
    {
      id: 's1', lesson: ER, level: 1, title: { nl: 'Een montageplek', en: 'An assembly station' },
      beats: [
        { nl: 'Een montageplek: een stalen beugel komt op een behuizing, met clip, schroeven en een lager.', en: 'An assembly station: a steel bracket goes on a housing, with a clip, screws and a bearing.', cues: ['house'] },
        { nl: 'Links de bakken met beugels, midden de houder, erboven de schroefmachine en de pers.', en: 'On the left the bins of brackets, in the middle the holder, above it the nutrunner and the press.', cues: ['bins', 'nut', 'press'] },
        { nl: 'Elke handeling gebeurt hier honderden keren per dag.', en: 'Every action here happens hundreds of times a day.' },
      ],
    },
    {
      id: 's2', lesson: ER, level: 1, title: { nl: 'Een vergissing', en: 'A mistake' },
      beats: [
        { nl: 'Twee beugels, {n:6} en {n:8} mm, lijken op elkaar en liggen naast elkaar.', en: 'Two brackets, {n:6} and {n:8} mm, look alike and lie side by side.', cues: ['bins'] },
        { nl: 'Een {t:Vergissing|vergissing}: na een onderbreking pakt de hand de verkeerde beugel.', en: 'A {t:Mistake|mistake}: after an interruption the hand picks the wrong bracket.', cue: { Vergissing: 'wrong' } },
        { nl: 'Het {t:Defect|defect} is het foute product dat de klant krijgt.', en: 'The {t:Defect|defect} is the faulty product the customer gets.', cue: { Defect: 'defect' } },
        { nl: '1 op de {n:5000}: {n:1000000} / {n:5000} = {n:200} {t:ppm|ppm}, per miljoen stuks.', en: '1 in {n:5000}: {n:1000000} / {n:5000} = {n:200} {t:ppm|ppm}, parts per million.', cue: { ppm: 'ppm' } },
      ],
    },
    {
      id: 's3', lesson: ER, level: 1, title: { nl: 'Poka-yoke', en: 'Poka-yoke' },
      beats: [
        { nl: '{t:Poka-yoke|Poka-yoke} maakt een vergissing onmogelijk, of vangt hem meteen.', en: '{t:Poka-yoke|Poka-yoke} makes a mistake impossible, or catches it at once.', cue: { 'Poka-yoke': 'ptl' }, cues: ['pin'] },
        { nl: '{t:Pick-to-light|Pick-to-light}: de goede bak licht op, een lichtstraal ziet de hand.', en: '{t:Pick-to-light|Pick-to-light}: the right bin lights up, a light beam sees the hand.', cue: { 'Pick-to-light': 'ptl' } },
        { nl: 'De verkeerde bak? Dan blijft de klem dicht: een stop, geen waarschuwing.', en: 'The wrong bin? Then the clamp stays shut: a stop, not a warning.', cues: ['clamp', 'tower'] },
        { nl: 'De {t:Mal|mal} heeft een pen: de behuizing past er maar op één manier in.', en: 'The {t:Fixture|fixture} has a pin: the housing fits only one way round.', cue: { Mal: 'fixture' } },
      ],
    },
    {
      id: 's4', lesson: PK, level: 2, title: { nl: 'Sensoren en de PLC', en: 'Sensors and the PLC' },
      beats: [
        { nl: 'Een {t:Inductieve sensor|inductieve sensor} ziet de stalen beugel, zonder hem aan te raken.', en: 'An {t:Inductive sensor|inductive sensor} sees the steel bracket without touching it.', cue: { 'Inductieve sensor': 'ind' } },
        { nl: 'Een {t:Foto-elektrische sensor|foto-elektrische sensor}: de behuizing onderbreekt de lichtstraal.', en: 'A {t:Photoelectric sensor|photoelectric sensor}: the housing breaks the light beam.', cue: { 'Foto-elektrische sensor': 'beam' }, q: 0.95 },
        { nl: 'Ze melden het aan de {t:PLC|PLC}, de computer die de machine aanstuurt.', en: 'They report to the {t:PLC|PLC}, the computer that runs the machine.', cue: { PLC: 'plc' } },
      ],
    },
    {
      id: 's5', lesson: PK, level: 2, title: { nl: 'Pas na 8 schroeven', en: 'Only after 8 screws' },
      beats: [
        { nl: 'De schroefmachine meet bij elke schroef het moment en de hoek. De PLC telt mee.', en: 'The nutrunner measures the torque and angle of every screw. The PLC counts.', cues: ['nut'] },
        { nl: 'Pas na {n:8} keer OK laat de {t:Interlock|interlock} de behuizing los: de klem gaat open.', en: 'Only after {n:8} OKs does the {t:Interlock|interlock} release the housing: the clamp opens.', cue: { Interlock: 'clamp' } },
        { nl: 'Met het oog vang je zo’n {n:85}%: van {n:400} ppm fout komt {n:60} ppm bij de klant.', en: 'By eye you catch about {n:85}%: of {n:400} ppm made, {n:60} ppm reach the customer.', cues: ['esc'] },
        { nl: 'Een {t:Valse afkeur|valse afkeur}: de check keurt een goede behuizing af.', en: 'A {t:False reject|false reject}: the check turns down a good housing.', cue: { 'Valse afkeur': 'reject' } },
        { nl: 'Bij {n:3}% valse afkeur vindt iemand al snel de overbruggingssleutel.', en: 'At {n:3}% false rejects someone soon finds the bypass key.', cues: ['key'] },
      ],
    },
];
const OLD_SAY = [
  [ // s1 how it works
    { nl: 'Een montageplek aan een lijn. De operator legt een behuizing in de houder en zet er een stalen beugel en een kunststof clip op. Dan gaan er schroeven in, en perst de pers er een lager in.',
      en: 'An assembly station on a line. The operator lays a housing in the holder and puts a steel bracket and a plastic clip on it. Then screws go in, and the press presses in a bearing.' },
    { nl: 'Links de bakken met beugels, erboven de schroefmachine en de pers.',
      en: 'On the left the bins of brackets, above them the nutrunner and the press.' },
    { nl: 'Dit gebeurt honderden keren per dag, dus zelfs een heel kleine foutkans geeft elke week foute producten.',
      en: 'This happens hundreds of times a day, so even a tiny chance of error gives faulty products every week.' },
  ],
  [ // s2 a mistake
    { nl: 'De lijn bouwt twee kachels, met een beugel van {n:6} of van {n:8} millimeter. Die lijken bijna hetzelfde en liggen naast elkaar.',
      en: 'The line builds two heaters: with a {n:6} millimetre bracket, or an {n:8}. They look almost the same, and lie side by side.' },
    { nl: 'Na een onderbreking pakt de operator uit de verkeerde bak: een {t:Vergissing|vergissing}, de menselijke handeling die misgaat. Iedereen vergist zich soms.',
      en: 'After an interruption the operator picks from the wrong bin: a {t:Mistake|mistake}, the human action that goes wrong. Everyone makes mistakes now and then.' },
    { nl: 'Gaat hij zo door, dan krijgt de klant een {t:Defect|defect}: een fout product. Shigeo Shingo zei: vergissingen gebeuren, defecten hoeven niet, als je de vergissing op tijd vangt.',
      en: 'If it moves on like this, the customer gets a {t:Defect|defect}: a faulty product. Shigeo Shingo said: mistakes happen, defects need not, if you catch the mistake in time.' },
    { nl: 'Je telt fouten in {t:ppm|ppm}, per miljoen stuks. Eén op de {n:5000} is {n:200} ppm. Vraag niet wie het deed, maar hoe het kon gebeuren.',
      en: 'You count defects in {t:ppm|ppm}, parts per million. One in {n:5000} is {n:200} ppm. Do not ask who did it, but how it could happen.' },
  ],
  [ // s3 poka-yoke
    { nl: 'Shingo’s antwoord was {t:Poka-yoke|poka-yoke}, Japans voor het vermijden van onbedoelde fouten: simpele middelen die een vergissing onmogelijk maken, of meteen vangen.',
      en: 'Shingo’s answer was {t:Poka-yoke|poka-yoke}, Japanese for avoiding inadvertent errors: simple devices that make a mistake impossible, or catch it at once.' },
    { nl: 'Hier is dat {t:Pick-to-light|pick-to-light}: bij de goede bak brandt een lampje, en een lichtstraal ziet of de hand erin ging.',
      en: 'Here that is {t:Pick-to-light|pick-to-light}: a lamp lights at the right bin, and a light beam sees whether the hand went in.' },
    { nl: 'Gaat de hand in de verkeerde bak, dan blijft de klem dicht. Een stop is sterker dan een waarschuwing: een zoemer mis je in een lawaaiige hal.',
      en: 'If the hand goes into the wrong bin, the clamp stays shut. A stop is stronger than a warning: you miss a buzzer in a noisy hall.' },
    { nl: 'Nog beter: maak de fout onmogelijk. De {t:Mal|mal} zet de behuizing op zijn plek; zijn pen past alleen in de schuine hoek, dus verkeerd om kan niet.',
      en: 'Better still: make the error impossible. The {t:Fixture|fixture} puts the housing in place; its pin fits only the chamfered corner, so the wrong way round is impossible.' },
  ],
  [ // s4 sensors and the PLC
    { nl: 'Kan dat niet, detecteer de fout dan en stop. Een {t:Inductieve sensor|inductieve sensor} ziet metaal op een paar millimeter, zonder aanraken: hier de beugel.',
      en: 'If you cannot, detect the error and stop. An {t:Inductive sensor|inductive sensor} sees metal a few millimetres away, without touching: here the bracket.' },
    { nl: 'Een {t:Foto-elektrische sensor|foto-elektrische sensor} werkt met licht: de behuizing in de mal onderbreekt de straal.',
      en: 'A {t:Photoelectric sensor|photoelectric sensor} works with light: the housing in the fixture breaks the beam.' },
    { nl: 'Ze melden het aan de {t:PLC|PLC}: de kleine industriële computer die de machine aanstuurt.',
      en: 'They report to the {t:PLC|PLC}: the small industrial computer that runs the machine.' },
  ],
  [ // s5 interlock and false rejects
    { nl: 'Eerst miste bij één op de {n:2000} behuizingen een van de {n:8} schroeven. Nu meet de schroefmachine van elke schroef moment en hoek; de PLC telt mee.',
      en: 'Before, one housing in {n:2000} lacked one of its {n:8} screws. Now the nutrunner measures the torque and angle of every screw; the PLC counts.' },
    { nl: 'De {t:Interlock|interlock} is een regel in de PLC: de volgende stap pas als alle checks OK zijn. Pas bij acht keer OK laat de klem de behuizing los.',
      en: 'The {t:Interlock|interlock} is a rule in the PLC: the next step only when every check is OK. Only at eight OKs does the clamp release the housing.' },
    { nl: 'Een extra controleur? Met het oog vang je meestal {n:80} tot {n:90} procent. Van {n:400} ppm fout, bij {n:85} procent gevangen, komt nog {n:60} ppm bij de klant.',
      en: 'An extra inspector? By eye you usually catch {n:80} to {n:90} percent. Of {n:400} ppm made, with {n:85} percent caught, {n:60} ppm still reach the customer.' },
    { nl: 'Let ook op {t:Valse afkeur|valse afkeur}: een goed product dat de check afkeurt. Te ruim laat fouten door, te streng geeft valse afkeur.',
      en: 'Watch for a {t:False reject|false reject} too: a good product the check turns down. Too loose lets defects through; too tight gives false rejects.' },
    { nl: 'Keurt een camera {n:3} procent goede producten af, dan vindt iemand de overbruggingssleutel. Vraag dus hoe vaak elke check wordt overbrugd.',
      en: 'If a camera rejects {n:3} percent good products, someone finds the bypass key. So ask how often each check is bypassed.' },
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
  return { id: id || `s${i + 1}`, lesson, level, still: s.still ?? 0.5, title: title || s.title, beats: kept };
}
