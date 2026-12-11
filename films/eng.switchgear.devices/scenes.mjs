// Dev tool, not shipped. The old scenes and narration of the film of the family eng.switchgear.devices before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const DEV = 'eng.switchgear.devices';
export const INS = 'eng.switchgear.installations';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: INS, level: 1, still: 0.92, title: { nl: 'Een netstation', en: 'A secondary substation' },
      beats: [
        B('Een netstation in de straat: de MS-schakelinstallatie en de transformator.', 'A secondary substation in the street: the MV switchgear and the transformer.', { cues: [] }),
        B('Het MS-deel is een {t:RMU|RMU}: één compact blok in een stalen tank.', 'The MV part is an {t:RMU|RMU}: one compact block in a steel tank.', { cue: { RMU: 'rmu' } }),
        B('Elk {t:Veld|veld} is één kast: twee voor de ring, één voor de transformator.', 'Each {t:Panel|panel} is one cabinet: two for the ring, one for the transformer.', { cue: { Veld: 'panel' } }),
        B('Vraag bij elke schakelaar: wat kan hij inschakelen, en wat kan hij onderbreken?', 'Ask of every switch: what can it make, and what can it break?', { cues: [] }),
      ],
    },
    {
      id: 's2', lesson: DEV, level: 1, still: 0.92, title: { nl: 'De vermogensschakelaar', en: 'The circuit breaker' },
      beats: [
        B('In het onderstation begint elke MS-kabel bij een {t:Vermogensschakelaar|vermogensschakelaar}.', 'In the substation, every MV feeder starts at a {t:Circuit breaker|circuit breaker}.', { cue: { Vermogensschakelaar: 'cb' } }),
        B('Hij schakelt belasting, en onderbreekt ook kortsluitstromen: meestal {n:16} tot {n:25} kA.', 'It switches load and also breaks short-circuit currents: typically {n:16} to {n:25} kA.', { cues: ['cb'] }),
        B('Een beveiligingsrelais ziet de fout en geeft hem de opdracht om te openen.', 'A protection relay sees the fault and tells it to open.', { cues: ['relay'] }),
        B('De contacten gaan open in een {t:Vacuümschakelbuis|vacuümschakelbuis}; de boog dooft bij een nuldoorgang.', 'The contacts part in a {t:Vacuum interrupter|vacuum interrupter}; the arc dies at a current zero.', { cue: { Vacuümschakelbuis: 'vib' } }),
      ],
    },
    {
      id: 's3', lesson: DEV, level: 1, still: 0.92, title: { nl: 'Het kortsluitvermogen', en: 'The fault level' },
      beats: [
        B('Het {t:Kortsluitvermogen|kortsluitvermogen}: hoe hard een fout op die plek aankomt.', 'The {t:Fault level|fault level}: how hard a fault hits at that point.', { cue: { Kortsluitvermogen: 'fl' } }),
        B('Vlak bij een onderstation in een {n:10} kV-net: ruwweg {n:15} tot {n:20} kA.', 'Near a substation in a {n:10} kV grid: roughly {n:15} to {n:20} kA.', { cues: ['fl'] }),
        B('De schakelaar moet zwaarder zijn dan het kortsluitvermogen op zijn plek.', 'The breaker must be rated above the fault level where it sits.', { cues: ['fl'] }),
        B('Voorbeeld: een schakelaar van {n:20} kA ziet {n:8} kA en opent in zo’n {n:0.3} s.', 'Example: a {n:20} kA breaker sees {n:8} kA and opens in about {n:0.3} s.', { cues: ['fl'] }),
      ],
    },
    {
      id: 's4', lesson: DEV, level: 1, still: 0.92, title: { nl: 'Lastscheider en zekering', en: 'Load-break switch and fuse' },
      beats: [
        B('Terug in het netstation: de twee ringvelden hebben een {t:Lastscheider|lastscheider}.', 'Back in the secondary substation: the two ring panels have a {t:Load-break switch|load-break switch}.', { cue: { Lastscheider: 'ring' } }),
        B('Hij schakelt belasting en kan inschakelen op een fout, maar onderbreekt geen kortsluiting.', 'It switches load and can close onto a fault, but cannot break a short circuit.', { cues: ['ring'] }),
        B('De transformator van {n:400} kVA krijgt een lastscheider met een {t:Zekering|zekering} per fase.', 'The {n:400} kVA transformer gets a load-break switch with a {t:Fuse|fuse} per phase.', { cue: { Zekering: 'fuse' } }),
        B('Bij een fout smelt de zekering door, één keer; daarna moet er een nieuwe in.', 'On a fault the fuse melts, once; then a new one must go in.', { cues: ['fuse'] }),
      ],
    },
    {
      id: 's5', lesson: DEV, level: 1, still: 0.92, title: { nl: 'Scheiden en aarden', en: 'Isolating and earthing' },
      beats: [
        B('Een {t:Scheider|scheider} bedien je alleen stroomloos: hij maakt een veilige scheiding.', 'You operate a {t:Disconnector|disconnector} only without current: it makes a safe gap.', { cue: { Scheider: 'iso' } }),
        B('Een {t:Aardingsschakelaar|aardingsschakelaar} verbindt het spanningsloze deel met aarde.', 'An {t:Earthing switch|earthing switch} connects the dead section to earth.', { cue: { Aardingsschakelaar: 'earth' } }),
        B('Eerst scheiden, dan aarden; de vergrendeling (interlock) blokkeert de verkeerde volgorde.', 'Isolate first, then earth; the interlock blocks the wrong order.', { cues: ['lock'] }),
        B('Een scheider onder belasting bedienen kan een vlamboog geven: hitte, licht en druk.', 'Operating a disconnector under load can cause an arc flash: heat, light and pressure.', { cues: ['iso'] }),
      ],
    },
    {
      id: 's6', lesson: INS, level: 1, still: 0.92, title: { nl: 'Lucht of gas', en: 'Air or gas' },
      beats: [
        B('In een onderstation een rij velden, elk met schakelaar, meettransformatoren en relais.', 'In a substation, a row of panels, each with a breaker, measuring transformers and a relay.', { cues: [] }),
        B('Een {t:Luchtgeïsoleerde installatie|luchtgeïsoleerde installatie} is groot: lucht isoleert, dus afstand.', '{t:Air-insulated switchgear|Air-insulated switchgear} is large: air insulates, so it needs distance.', { cue: { 'Luchtgeïsoleerde installatie': 'ais' } }),
        B('Een {t:Gasgeïsoleerde installatie|gasgeïsoleerde installatie} zit in een tank met {t:SF6|SF6}: compact.', '{t:Gas-insulated switchgear|Gas-insulated switchgear} sits in a tank of {t:SF6|SF6}: compact.', { cue: { 'Gasgeïsoleerde installatie': 'gis', SF6: 'sf6' } }),
        B('Een drukmeter laat zien of het gas er nog in zit.', 'A pressure gauge shows the gas is still in.', { cues: ['gauge'] }),
      ],
    },
    {
      id: 's7', lesson: INS, level: 1, still: 0.92, title: { nl: 'SF6 eruit', en: 'SF6 out' },
      beats: [
        B('Maar SF6 is een heel sterk broeikasgas: zo’n {n:23500} keer CO2 per kilo.', 'But SF6 is a very strong greenhouse gas: about {n:23500} times CO2 per kilogram.', { cues: ['sf6'] }),
        B('Voorbeeld: {n:20000} RMU’s met {n:1.5} kg is {n:30} ton; {n:0.1}% lek is {n:30} kg per jaar.', 'Example: {n:20000} RMUs with {n:1.5} kg is {n:30} t; a {n:0.1}% leak is {n:30} kg a year.', { cues: ['sf6'] }),
        B('Dat is ruwweg {n:700} ton CO2-equivalent per jaar.', 'That is roughly {n:700} t of CO2 equivalent a year.', { cues: ['sf6'] }),
        B('Nieuw tot {n:24} kV vanaf 2026, tot {n:52} kV vanaf 2030: in principe zonder SF6, met vacuüm.', 'New up to {n:24} kV from 2026, up to {n:52} kV from 2030: in principle without SF6, with vacuum.', { cues: ['vib'] }),
      ],
    },
    {
      id: 's8', lesson: DEV, level: 1, still: 0.92, title: { nl: 'Wat kan hij?', en: 'What can it do?' },
      beats: [
        B('Een installatie staat er {n:30} tot {n:50} jaar. Vraag dus: welk type is het?', 'An installation stays {n:30} to {n:50} years. So ask: which type is it?', { cues: ['rmu'] }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 a secondary substation
    B('Links in het netstation de schakelinstallatie voor de middenspanning, rechts de transformator.',
      'In this secondary substation, the medium-voltage switchgear is on the left, the transformer on the right.'),
    B('Een schakelinstallatie schakelt, beveiligt en scheidt delen van het net. Hier is dat een {t:RMU|RMU}. Dat is één compact blok in een gesloten stalen tank.',
      'Switchgear switches, protects and isolates parts of the grid. Here it is an {t:RMU|RMU}, a ring main unit: one compact block in a sealed steel tank.'),
    B('Die heeft drie {t:Veld|velden}: één kast per kabel of transformator. Twee velden koppelen het station in de ring, het derde voedt de transformator. Een lijntekening op de voorkant toont welke schakelaar open, dicht of geaard is.',
      'It has three {t:Panel|panels}: one cabinet per cable or transformer. Two panels link the station into the ring; the third feeds the transformer. A line drawing on the front shows which switch is open, closed or earthed.'),
    B('Vraag bij elk apparaat twee dingen. Wat kan hij inschakelen, en wat kan hij onderbreken?',
      'Ask two things of every device. What can it make, and what can it break?'),
  ],
  [ // s2 the circuit breaker
    B('In het onderstation begint elke middenspanningskabel naar een ring van netstations bij een {t:Vermogensschakelaar|vermogensschakelaar}.',
      'In the substation, every medium-voltage feeder to a ring of stations starts at a {t:Circuit breaker|circuit breaker}.'),
    B('Die schakelt belasting. Ook een kortsluiting onderbreekt hij, telkens opnieuw. Meestal is hij gebouwd voor {n:16} tot {n:25} kiloampère.',
      'It switches load. It also breaks a short circuit, again and again. It is typically rated for {n:16} to {n:25} kiloamps.'),
    B('Een beveiligingsrelais meet de stroom. Ziet het een fout, dan laat het de schakelaar openen.',
      'A protection relay measures the current. When it sees a fault, it tells the breaker to open.'),
    B('Gaan de contacten uit elkaar, dan springt er een boog over. In een {t:Vacuümschakelbuis|vacuümschakelbuis} dooft die bij een nuldoorgang van de stroom.',
      'As the contacts part, an arc jumps across. In a {t:Vacuum interrupter|vacuum interrupter} it goes out at a current zero.'),
  ],
  [ // s3 the fault level
    B('Hoe zwaar? Dat hangt af van het {t:Kortsluitvermogen|kortsluitvermogen}. Dat is hoe hard een kortsluiting op die plek aankomt.',
      'How heavy? That depends on the {t:Fault level|fault level}. That is how hard a short circuit hits at that point.'),
    B('Vlak bij een onderstation is dat in een net van {n:10} kilovolt een paar honderd megavoltampère. Dat is ruwweg {n:15} tot {n:20} kiloampère.',
      'Near a substation it is a few hundred megavolt-amperes in a {n:10} kilovolt grid. That is roughly {n:15} to {n:20} kiloamps.'),
    B('Elke vermogensschakelaar moet zwaarder zijn dan het kortsluitvermogen op zijn plek.',
      'Every circuit breaker must be rated above the fault level where it sits.'),
    B('Een voorbeeld. Een graafmachine raakt een kabel van de ring. Het relais ziet {n:8} kiloampère, en de schakelaar van {n:20} kiloampère opent in zo’n {n:0.3} seconde.',
      'An example: a digger hits a ring cable. The relay sees {n:8} kiloamps, and the {n:20} kiloamp breaker opens in about {n:0.3} seconds.'),
  ],
  [ // s4 load-break switch and fuse
    B('Terug in het netstation. De twee velden voor de ring hebben een {t:Lastscheider|lastscheider}: daarmee schakelen monteurs delen van de ring in en uit.',
      'Back in the secondary substation, the two ring panels each have a {t:Load-break switch|load-break switch}, for switching sections of the ring in and out.'),
    B('Een lastscheider schakelt de normale belasting, en kan inschakelen op een fout, maar geen kortsluiting onderbreken. In het voorbeeld opent dus eerst de vermogensschakelaar. Daarna opent een monteur de lastscheiders rond het kapotte stuk, en gaat de vermogensschakelaar weer in.',
      'A load-break switch switches the normal load, and can close onto a fault, but cannot break a short circuit. So when the digger strikes, the breaker opens first. Then a technician opens the load-break switches around the damaged section, and the breaker goes back in.'),
    B('Het derde veld voedt de transformator van {n:400} kilovoltampère, met een lastscheider en een {t:Zekering|zekering} per fase.',
      'The third panel feeds the {n:400} kilovolt-ampere transformer, through a load-break switch and a {t:Fuse|fuse} per phase.'),
    B('Bij een fout smelt de zekering door, één keer. Daarna moet er een nieuwe in.',
      'On a fault the fuse melts, once. Then a new one must go in.'),
  ],
  [ // s5 isolating and earthing
    B('Voor werk achter een veld is er de {t:Scheider|scheider}. Die bedien je alleen stroomloos: hij maakt een veilige scheiding.',
      'For work behind a panel there is the {t:Disconnector|disconnector}. You operate it only without current: it makes a safe gap.'),
    B('De {t:Aardingsschakelaar|aardingsschakelaar} verbindt het spanningsloze deel met aarde. Komt er per ongeluk toch spanning op, dan gaat de stroom naar aarde, niet door een mens.',
      'The {t:Earthing switch|earthing switch} connects the dead section to earth. If voltage comes back by mistake, the current flows to earth, not through a person.'),
    B('In een RMU is dat vaak één schakelaar met drie standen, namelijk dicht, open en geaard. Een vergrendeling blokkeert de verkeerde volgorde, zoals een kabel aarden die nog onder spanning staat.',
      'In an RMU this is often one three-position switch, namely closed, open and earthed. An interlock blocks the wrong order, such as earthing a cable that is still live.'),
    B('Een scheider onder belasting bedienen, of inschakelen op een fout die de schakelaar niet aankan, kan een vlamboog geven: hitte, licht en druk die de bediener verbranden. Goede schakelinstallaties zijn beproefd op een interne boog: de klap gaat weg van de bediener.',
      'Operating a disconnector under load, or closing a switch onto a fault it cannot handle, can cause an arc flash: heat, light and pressure that burn the operator. Good switchgear is tested against an internal arc and vents the blast away from the operator.'),
  ],
  [ // s6 air or gas
    B('In een onderstation staat een rij velden, elk met een vermogensschakelaar, meettransformatoren die stroom en spanning terugschalen, en een beveiligingsrelais.',
      'A substation has a row of panels, each with a circuit breaker, measuring transformers that scale current and voltage down, and a protection relay.'),
    B('Een {t:Luchtgeïsoleerde installatie|luchtgeïsoleerde schakelinstallatie} is groot: de lucht tussen de delen onder spanning isoleert, en dat vraagt afstand.',
      '{t:Air-insulated switchgear|Air-insulated switchgear} is large: air between the live parts insulates them, so it needs distance.'),
    B('Een {t:Gasgeïsoleerde installatie|gasgeïsoleerde schakelinstallatie} zet die delen in een gesloten tank met {t:SF6|SF6}, een isolerend gas, en is veel compacter. Ook veel RMU’s zijn met SF6 geïsoleerd. Veel netstations hebben nog oudere types met vaste kunsthars, zoals de Magnefix, soms met extra regels voor het bedienen.',
      '{t:Gas-insulated switchgear|Gas-insulated switchgear} puts those parts in a sealed tank of {t:SF6|SF6}, an insulating gas, and is much more compact. Many RMUs are SF6-insulated too. Many stations still have older types, like the resin-insulated Magnefix, some with extra operating rules.'),
    B('Een drukmeter op de voorkant laat zien of het gas er nog in zit.',
      'A pressure gauge on the front shows the gas is still in.'),
  ],
  [ // s7 SF6 out
    B('{t:SF6|SF6} isoleert en dooft bogen extreem goed. Maar het is het sterkste broeikasgas dat veel gebruikt wordt: zo’n {n:23500} keer CO2, per kilo.',
      '{t:SF6|SF6} insulates and quenches arcs extremely well. But it is the strongest greenhouse gas in common use: about {n:23500} times CO2, per kilogram.'),
    B('Een voorbeeld: {n:20000} RMU’s met elk {n:1.5} kilo gas is {n:30} ton. Lekt er {n:0.1} procent per jaar weg, dan is dat {n:30} kilo.',
      'An example: {n:20000} RMUs with {n:1.5} kilograms of gas each is {n:30} tonnes. If {n:0.1} percent leaks each year, that is {n:30} kilograms.'),
    B('Maal {n:23500} is dat ruwweg {n:700} ton CO2-equivalent, elk jaar.',
      'Times {n:23500}, that is roughly {n:700} tonnes of CO2 equivalent, every year.'),
    B('Daarom mogen nieuwe schakelinstallaties tot {n:24} kilovolt volgens de Europese F-gassenverordening vanaf 2026 in principe geen SF6 meer gebruiken, en tot {n:52} kilovolt vanaf 2030. De nieuwe types onderbreken de boog in vacuüm, en isoleren met droge lucht of vaste isolatie.',
      'So under the EU F-gas Regulation, new switchgear up to {n:24} kilovolts may in principle no longer use SF6 from 2026, and up to {n:52} kilovolts from 2030. New types break the arc in vacuum and insulate with dry air or solid materials.'),
  ],
  [ // s8 what can it do
    B('Een schakelinstallatie staat er {n:30} tot {n:50} jaar, dus die keuze weegt zwaar. Vraag altijd: welk type is het? Het antwoord zegt hoe hij bediend, onderhouden en vervangen wordt. En wat houdt iemand tegen die hem verkeerd gebruikt? Oudere schakelinstallaties missen een deel van de vergrendelingen.',
      'Switchgear stays {n:30} to {n:50} years, so the choice matters. Always ask: which type is it? The answer tells you how it is operated, maintained and replaced. And what stops someone using it wrong? Older units lack some of the interlocks.'),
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
