// Dev tool, not shipped. The old scenes and narration of the film of the family eng.switchgear.protection before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const PRO = 'eng.switchgear.protection';
export const SEL = 'eng.switchgear.selectivity';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Een fout op de streng', en: 'A fault on the feeder' },
      beats: [
        B('Een onderstation voedt een streng: een uitgaande MS-kabel van {n:10} kV langs netstations.', 'A substation feeds a feeder: an outgoing MV cable of {n:10} kV past secondary substations.', { focus: 'feeder' }),
        B('Een graafmachine raakt de kabel: kortsluiting. De stroom springt naar duizenden ampère.', 'A digger hits the cable: a short circuit. The current jumps to thousands of amps.', { focus: 'feeder' }),
        B('De beveiliging: meettransformatoren, een relais en de vermogensschakelaar.', 'The protection: measuring transformers, a relay and the circuit breaker.', { focus: ['ct', 'relay', 'cb'] }),
      ],
    },
    {
      id: 's2', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Meten', en: 'Measuring' },
      beats: [
        B('Een {t:Stroomtransformator|stroomtransformator} van {n:400}/{n:1} A maakt van {n:400} A in de kabel {n:1} A.', 'A {t:Current transformer|current transformer} of {n:400}/{n:1} A turns {n:400} A in the cable into {n:1} A.', { cue: { Stroomtransformator: 'ct' }, focus: 'ct' }),
        B('Een {t:Spanningstransformator|spanningstransformator} maakt van {n:10} kV zo’n {n:100} V.', 'A {t:Voltage transformer|voltage transformer} turns {n:10} kV into about {n:100} V.', { cue: { Spanningstransformator: 'vt' }, focus: 'vt' }),
        B('Veilige, standaard waarden voor het relais: {n:1} of {n:5} A, en {n:100} V.', 'Safe, standard values for the relay: {n:1} or {n:5} A, and {n:100} V.', { focus: ['ct', 'vt'] }),
      ],
    },
    {
      id: 's3', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Het relais besluit', en: 'The relay decides' },
      beats: [
        B('Het {t:Beveiligingsrelais|beveiligingsrelais} vergelijkt stroom en spanning met zijn instellingen.', 'The {t:Protection relay|protection relay} compares current and voltage with its settings.', { cue: { Beveiligingsrelais: 'relay' }, focus: 'relay' }),
        B('Een fout? Dan een uitschakelsignaal, en de vermogensschakelaar opent in tientallen milliseconden.', 'A fault? Then a trip signal, and the circuit breaker opens within tens of milliseconds.', { focus: 'cb' }),
        B('Digitale relais leggen gebeurtenissen en foutstromen vast; via testaansluitingen test je ze.', 'Digital relays record events and fault currents; test sockets let you test them.', { focus: 'test' }),
      ],
    },
    {
      id: 's4', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Overstroom in twee trappen', en: 'Overcurrent in two stages' },
      beats: [
        B('{t:Overstroombeveiliging|Overstroombeveiliging}: een ingestelde tijd boven een ingestelde stroom? Afschakelen.', '{t:Overcurrent protection|Overcurrent protection}: above a set current for a set time? Trip.', { cue: { Overstroombeveiliging: 'oc' }, focus: 'oc' }),
        B('De {t:Tijd-stroomkarakteristiek|tijd-stroomkarakteristiek}: een lage trap met vertraging, een hoge trap direct.', 'The {t:Time-current curve|time-current curve}: a low stage with a delay, a high stage at once.', { cue: { 'Tijd-stroomkarakteristiek': 'tcc' }, focus: 'tcc' }),
        B('De lage trap: boven de hoogste belasting, onder de laagste foutstroom aan het eind van de streng.', 'The low stage: above the highest load, below the lowest fault current at the far end of the feeder.', { focus: 'oc' }),
      ],
    },
    {
      id: 's5', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Voorbeeld: de instellingen', en: 'Example: the settings' },
      beats: [
        B('Voorbeeld: maximaal {n:300} A belasting, kleinste fout {n:2000} A, stroomtransformator {n:400}/{n:1} A.', 'Example: {n:300} A maximum load, smallest fault {n:2000} A, CT {n:400}/{n:1} A.', { focus: 'ex' }),
        B('Trap 1: {n:450} A, {n:1.5} keer de belasting, na {n:0.5} s. Aan de relaiskant {n:1.125} A.', 'Stage 1: {n:450} A, {n:1.5} times the load, after {n:0.5} s. On the relay side {n:1.125} A.', { focus: 'ex' }),
        B('Trap 2: {n:4000} A, zonder vertraging.', 'Stage 2: {n:4000} A, no delay.', { focus: 'oc' }),
        B('Fout aan het eind, {n:2000} A: trap 1 na {n:0.5} s. Dichtbij, {n:12000} A: direct, trap 2.', 'Fault at the far end, {n:2000} A: stage 1 after {n:0.5} s. Close by, {n:12000} A: at once, stage 2.', { focus: 'oc' }),
      ],
    },
    {
      id: 's6', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Aardfout', en: 'Earth fault' },
      beats: [
        B('{t:Aardfoutbeveiliging|Aardfoutbeveiliging} meet de som van de drie fasestromen: gezond is die nul.', '{t:Earth-fault protection|Earth-fault protection} measures the sum of the three phase currents: healthy, it is zero.', { cue: { Aardfoutbeveiliging: 'ef' }, focus: 'ef' }),
        B('Hoe groot de aardfoutstroom wordt, hangt af van hoe het {t:Sterpunt|sterpunt} geaard is.', 'How large the earth-fault current gets depends on how the {t:Star point|star point} is earthed.', { cue: { Sterpunt: 'star' }, focus: 'star' }),
        B('Weerstand, spoel of geen aarding. Spoel of geen: kleine stroom, dus gevoelige relais.', 'A resistor, a coil or no earthing. Coil or none: a small current, so sensitive relays.', { focus: 'star' }),
      ],
    },
    {
      id: 's7', lesson: PRO, level: 1, still: 0.92, title: { nl: 'Wie is eigenaar?', en: 'Who owns the settings?' },
      beats: [
        B('Instellingen zijn een engineeringproduct, met een eigenaar en een versie, zoals een tekening.', 'Settings are an engineering product, with an owner and a version, like a drawing.', { focus: 'set' }),
        B('Verandert het net, komt er een zonnepark bij? Controleer de instellingen: omvormers leveren foutstroom.', 'Network changed, a solar park added? Check the settings: inverters feed fault current.', { focus: 'set' }),
        B('Typische fout: ter plaatse aangepast, nooit vastgelegd. Wie is eigenaar, en wanneer gecontroleerd?', 'Typical failure: changed on site, never recorded. Who owns it, and when was it checked?', { focus: 'set' }),
      ],
    },
    {
      id: 's8', lesson: SEL, level: 2, still: 0.92, title: { nl: 'Selectiviteit', en: 'Selectivity' },
      beats: [
        B('{t:Selectiviteit|Selectiviteit}: alleen de beveiliging het dichtst bij de fout schakelt af.', '{t:Selectivity|Selectivity}: only the protection closest to the fault trips.', { cue: { Selectiviteit: 'sel' }, focus: 'sel' }),
        B('{t:Tijdselectiviteit|Tijdselectiviteit}: het relais het dichtst bij de fout is het snelst, de rest wacht langer.', '{t:Time grading|Time grading}: the relay closest to the fault is fastest; the rest wait longer.', { cue: { Tijdselectiviteit: 'tg' }, focus: 'tg' }),
        B('De {t:Tijdtrap|tijdtrap}, meestal {n:0.3} tot {n:0.4} s: openingstijd, naijlen van het relais, meetfouten.', 'The {t:Grading margin|grading margin}, typically {n:0.3} to {n:0.4} s: opening time, relay run-on, measuring errors.', { cue: { Tijdtrap: 'step' }, focus: 'step' }),
        B('{t:Reservebeveiliging|Reservebeveiliging}: faalt de dichtstbijzijnde, dan schakelt de volgende later af.', '{t:Backup protection|Backup protection}: if the closest fails, the next one up trips later.', { cue: { Reservebeveiliging: 'backup' }, focus: 'backup' }),
      ],
    },
    {
      id: 's9', lesson: SEL, level: 2, still: 0.92, title: { nl: 'Eén verkeerde zekering', en: 'One wrong fuse' },
      beats: [
        B('Zekeringen: die erboven minstens zo’n {n:1.6} keer zo groot. Leg de karakteristieken naast elkaar.', 'Fuses: the upstream one at least about {n:1.6} times larger. Compare the curves side by side.', { focus: 'fz' }),
        B('Voorbeeld: zes LS-kabels met {n:250} A. Op één kabel zet een monteur {n:400} A.', 'Example: six LV cables with {n:250} A. On one cable a technician fits {n:400} A.', { focus: 'lv400' }),
        B('Fout op die kabel: de MS-zekering gaat eerst. {n:180} woningen zonder stroom, niet {n:30}.', 'A fault on that cable: the MV fuse goes first. {n:180} homes off, not {n:30}.', { focus: 'mvfuse' }),
        B('Terug naar {n:250} A, en zoek uit waarom hij steeds doorsloeg. Welk apparaat had moeten afschakelen?', 'Back to {n:250} A, and find out why it kept blowing. Which device should have cleared it?', { focus: 'lv400' }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 a fault on the feeder
    B('Hier begint in een onderstation een streng. Dat is een uitgaande middenspanningskabel van {n:10} kilovolt.',
      'Here, in a substation, a feeder starts. It is an outgoing medium-voltage cable of {n:10} kilovolts.'),
    B('Een graafmachine raakt de kabel. Dat geeft een kortsluiting, en de stroom springt naar duizenden ampère.',
      'A digger hits the cable. That is a short circuit, and the current jumps to thousands of amps.'),
    B('Drie delen schakelen de fout af, namelijk meettransformatoren, een beveiligingsrelais en de vermogensschakelaar.',
      'Three parts clear the fault, namely measuring transformers, a protection relay and the circuit breaker.'),
  ],
  [ // s2 measuring
    B('Om elke kabel zit een {t:Stroomtransformator|stroomtransformator}. Bij {n:400} op {n:1} ampère wordt {n:400} ampère in de kabel {n:1} ampère.',
      'Around each cable sits a {t:Current transformer|current transformer}. At {n:400} to {n:1} amp, {n:400} amps in the cable becomes {n:1} amp.'),
    B('Een {t:Spanningstransformator|spanningstransformator} maakt van {n:10} kilovolt zo’n {n:100} volt.',
      'A {t:Voltage transformer|voltage transformer} turns {n:10} kilovolts into about {n:100} volts.'),
    B('Zo krijgt het relais veilige standaardwaarden, {n:1} of {n:5} ampère.',
      'So the relay gets safe, standard values, {n:1} or {n:5} amps.'),
  ],
  [ // s3 the relay decides
    B('Het {t:Beveiligingsrelais|beveiligingsrelais} in de deur, met schermpje en lampjes, vergelijkt stroom en spanning met zijn instellingen.',
      'The {t:Protection relay|protection relay} in the door, with screen and lamps, compares current and voltage with its settings.'),
    B('Ziet het een fout, dan geeft het een uitschakelsignaal. Het relais beslist in enkele tientallen milliseconden, plus de ingestelde vertraging; de vermogensschakelaar opent in nog eens enkele tientallen.',
      'Seeing a fault, it sends a trip signal. The relay decides within a few tens of milliseconds plus the set delay; the circuit breaker opens in a few tens more.'),
    B('Digitale relais leggen gebeurtenissen en foutstromen vast, handig na een uitschakeling. Via testaansluitingen injecteren monteurs teststroom, vaak om de paar jaar. Hoe vaak dat nog moet bij relais die zichzelf controleren, daarover verschillen experts.',
      'Digital relays record events and fault currents, useful after a trip. Through test sockets technicians inject test current, often every few years; experts disagree how often self-checking relays still need it.'),
  ],
  [ // s4 overcurrent in two stages
    B('{t:Overstroombeveiliging|Overstroombeveiliging} schakelt af als de stroom een ingestelde tijd boven een ingestelde waarde blijft.',
      '{t:Overcurrent protection|Overcurrent protection} trips when the current stays above a set value for a set time.'),
    B('Een {t:Tijd-stroomkarakteristiek|tijd-stroomkarakteristiek}, een grafiek van hoe snel een beveiliging afschakelt bij elke stroom, toont meestal twee trappen: een lage met vertraging, voor overbelasting en fouten ver weg, en een hoge, direct, voor zware kortsluiting dichtbij.',
      'A {t:Time-current curve|time-current curve}, a graph of how fast a protection trips at each current, usually shows two stages: a low one with a delay, for overload and distant faults, and a high one, at once, for heavy faults close by.'),
    B('De lage trap ligt boven de hoogste normale belasting en onder de laagste foutstroom. Dat is de stroom van een fout aan het eind van de streng.',
      'The low stage sits above the highest normal load and below the lowest fault current. That is the current of a fault at the end of the feeder.'),
  ],
  [ // s5 the worked example
    B('Een voorbeeld. De maximale belasting is {n:300} ampère, de kleinste foutstroom aan het eind {n:2000} ampère, en de stroomtransformator is {n:400} op {n:1}.',
      'An example. The maximum load is {n:300} amps, the smallest fault current at the end {n:2000} amps, and the current transformer is {n:400} to {n:1}.'),
    B('Trap één staat op {n:450} ampère, {n:1.5} keer de maximale belasting, met {n:0.5} seconde vertraging. Aan de relaiskant van de stroomtransformator is dat {n:1.125} ampère.',
      'Stage one is set at {n:450} amps, {n:1.5} times the maximum load, with a {n:0.5} second delay. On the relay side of the current transformer that is {n:1.125} amps.'),
    B('Trap twee staat op {n:4000} ampère, zonder vertraging.',
      'Stage two is set at {n:4000} amps, with no delay.'),
    B('Een fout aan het eind van {n:2000} ampère schakelt af op trap één, na {n:0.5} seconde. Een fout vlak bij het onderstation van {n:12000} ampère schakelt direct af op trap twee.',
      'A fault at the end of {n:2000} amps trips on stage one, after {n:0.5} seconds. A fault right by the substation of {n:12000} amps trips at once on stage two.'),
  ],
  [ // s6 earth fault
    B('{t:Aardfoutbeveiliging|Aardfoutbeveiliging} kijkt naar stroom die naar aarde weglekt, gemeten als de som van de drie fasestromen. Gezond is die nul.',
      '{t:Earth-fault protection|Earth-fault protection} looks at current leaking to earth, measured as the sum of the three phase currents. When all is well it is zero.'),
    B('Hoe groot die lekstroom wordt, hangt af van hoe het {t:Sterpunt|sterpunt} geaard is. Dat is het gemeenschappelijke punt van de drie wikkelingen in de transformator.',
      'How large that current gets depends on how the {t:Star point|star point} is earthed. That is the common point of the three windings at the transformer.'),
    B('Nederlandse middenspanningsnetten verschillen, want ze zijn geaard via een weerstand, een spoel of helemaal niet. Met spoel of zonder aarding is de stroom klein, dus moeten relais gevoelig zijn. Vaak zijn ze ook richtingsgevoelig, ze zien welke kant hij op gaat.',
      'Dutch medium-voltage networks differ, because they are earthed through a resistor, a coil or not at all. With a coil or none the current is small, so relays must be sensitive. They are often directional too, so they see which way it flows.'),
  ],
  [ // s7 who owns the settings
    B('Instellingen zijn een engineeringproduct. Ze hebben een eigenaar en een versie, als een tekening.',
      'Settings are an engineering product. They have an owner and a version, like a drawing.'),
    B('Een verkeerde instelling geeft onterechte uitschakelingen, of erger, geen. Verandert het net, controleer de instellingen: omvormers van een zon- of windpark leveren zelf foutstroom, en verbergen soms een deel van een fout voor een relais richting onderstation.',
      'A wrong setting causes unwanted trips or, worse, none. When the network changes, check the settings: inverters of a solar or wind park feed fault current that can hide part of a fault from a relay upstream.'),
    B('Een typische fout is een instelling die ter plaatse is aangepast en nooit is vastgelegd. Vraag dus wie eigenaar is van deze instellingen, en wanneer ze voor het laatst tegen het net zijn gecontroleerd.',
      'A typical failure is a setting changed on site and never recorded. So ask who owns these settings, and when they were last checked against the network.'),
  ],
  [ // s8 selectivity
    B('{t:Selectiviteit|Selectiviteit}: alleen de beveiliging het dichtst bij de fout schakelt af; alles dichter bij de bron blijft aan, dus zo min mogelijk klanten zonder stroom. Een fout in een laagspanningskabel laat zijn zekering in het netstation doorslaan, niet de middenspanningszekering van de transformator, laat staan de vermogensschakelaar in het onderstation.',
      '{t:Selectivity|Selectivity}: only the protection closest to the fault trips; everything closer to the source stays on, so the fewest customers lose power. A low-voltage street cable fault blows its fuse in the secondary substation, not the transformer’s medium-voltage fuse, let alone the substation breaker.'),
    B('Bij relais is {t:Tijdselectiviteit|tijdselectiviteit} het meest gebruikt: het dichtstbijzijnde relais is het snelst, elk erboven wacht net wat langer. Ze staan in onderstations, schakelstations en grote klantstations, niet in gewone netstations.',
      'For relays, {t:Time grading|time grading} is most common: the closest relay is fastest, each upstream one waits a little longer. They sit in substations, switching stations and large customer stations, not ordinary secondary ones.'),
    B('De extra vertraging per stap, de {t:Tijdtrap|tijdtrap}, is meestal {n:0.3} tot {n:0.4} seconde: voor de openingstijd van de schakelaar, het naijlen van het relais na de fout, en meetonnauwkeurigheden.',
      'The extra delay per step, the {t:Grading margin|grading margin}, is typically {n:0.3} to {n:0.4} seconds: for the breaker’s opening time, the relay’s run-on after the fault, and measuring tolerances.'),
    B('Dat geeft ook {t:Reservebeveiliging|reservebeveiliging}: opent de dichtstbijzijnde schakelaar niet, dan schakelt de volgende erboven later af, met meer klanten zonder stroom. De prijs is snelheid: bij de bron, waar de foutstroom het hoogst is, wacht het relais het langst. Communicerende relais zijn sneller en blijven selectief; hoe ver je het oprekt, is omstreden.',
      'It also gives {t:Backup protection|backup protection}: if the closest breaker fails, the next one up trips later, with more customers off. The price is speed: near the source, where fault current is highest, the relay waits longest. Communicating relays are faster and stay selective; how far to push it is disputed.'),
  ],
  [ // s9 one wrong fuse
    B('Zekeringen stem je af op grootte en karakteristiek. Bij laagspanningszekeringen van één type is die erboven als vuistregel minstens zo’n {n:1.6} keer zo groot. De middenspanningszekering leg je met haar karakteristiek naast de laagspanningszekeringen, zodat laagspanning eerst gaat.',
      'Fuses are graded by size and curve. Rule of thumb for low-voltage fuses of one type: the upstream one at least about {n:1.6} times larger. Lay the medium-voltage fuse’s curve beside the low-voltage curves, so low voltage goes first.'),
    B('Een voorbeeld. Zes laagspanningskabels hebben elk een zekering van {n:250} ampère. Op één kabel slaat de zekering steeds door, dus een monteur zet er een van {n:400} ampère in.',
      'An example. Six low-voltage cables each have a fuse of {n:250} amps. On one cable the fuse keeps blowing, so a technician fits one of {n:400} amps.'),
    B('Maanden later, bij een fout op die kabel, is die {n:400} ampère te traag. De middenspanningszekering van de transformator gaat eerst. Alle zes kabels zijn dan zonder stroom, dus {n:180} woningen in plaats van {n:30}.',
      'Months later, in a fault on that cable, the {n:400} amp fuse is too slow. The transformer’s medium-voltage fuse goes first. All six cables are then off, so {n:180} homes instead of {n:30}.'),
    B('De oplossing: terug naar {n:250} ampère, en uitzoeken waarom hij doorsloeg: waarschijnlijk een overbelaste kabel om te splitsen of te verzwaren. Ook een nieuw voedingspunt of een kabelstuk naar een andere ring breekt soms de selectiviteit; dan legt één straatkabel een hele ring met {n:2000} klanten plat. Vraag dus: welk apparaat had deze fout moeten afschakelen, en waarom deed het dat niet?',
      'The fix: back to {n:250} amps, and find out why it kept blowing: probably an overloaded cable to split or reinforce. A new feed point or a cable section moved to another ring can also break selectivity; then one street cable takes out a ring of {n:2000} customers. So ask: which device should have cleared this fault, and why didn’t it?'),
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
    return { ...rest, focus: rest.focus !== undefined ? rest.focus : (focus.length ? focus : null), say: { nl: spoken(OLD_SAY[i][bi].nl), en: spoken(OLD_SAY[i][bi].en) }, ...(patch[bi] || {}) };
  });
  const kept = keep ? beats.filter((b, bi) => keep.includes(bi)) : beats;
  for (const x of extra) kept.splice(x.at, 0, x.beat);
  return { id: id || `s${i + 1}`, lesson, level, still: 0.5, title: title || s.title, beats: kept };
}
