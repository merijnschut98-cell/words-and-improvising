// Dev tool, not shipped. The old scenes and narration of the film of the family eng.gridbasics.load before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const BAS = 'eng.gridbasics.basics';
export const LOAD = 'eng.gridbasics.load';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: BAS, level: 1, still: 0.9, title: { nl: 'Spanning en stroom', en: 'Voltage and current' },
      beats: [
        { nl: 'Een straat, een netstation en een kabel onder de stoep naar elk huis.', en: 'A street, a distribution substation and a cable under the pavement to every home.', cues: ['houses', 'station', 'cable'] },
        { nl: '{t:Spanning}: de elektrische druk, in volt. In huis {n:230} V.', en: '{t:Voltage}: the electrical push, in volts. At home {n:230} V.', cue: { Spanning: 'volt' } },
        { nl: '{t:Stroomsterkte}, kortweg stroom: hoeveel er doorstroomt, in ampère.', en: '{t:Current}: how much flows, in amperes.', cue: { Stroomsterkte: 'amp' }, cues: ['cable'] },
        { nl: 'Vermogen = spanning × stroom, in watt. Duizend watt is één {t:kW}.', en: 'Power = voltage × current, in watts. A thousand watts is one {t:kW}.', cue: { kW: 'watt' } },
        { nl: 'Een waterkoker van {n:2000} W op {n:230} V trekt zo’n {n:8.7} A.', en: 'A {n:2000} W kettle on {n:230} V draws about {n:8.7} A.', cues: ['watt'] },
      ],
    },
    {
      id: 's2', lesson: BAS, level: 1, still: 0.9, title: { nl: 'Vermogen en energie', en: 'Power and energy' },
      beats: [
        { nl: '{t:kWh}: energie, vermogen maal tijd.', en: '{t:kWh}: energy, power times time.', cue: { kWh: 'kwh' }, cues: ['meter'] },
        { nl: 'De waterkoker: {n:2} kW, {n:3} minuten: {n:2} × {n:0.05} uur = {n:0.1} kWh.', en: 'The kettle: {n:2} kW for {n:3} minutes: {n:2} × {n:0.05} h = {n:0.1} kWh.', cues: ['kwh'] },
        { nl: 'Een gezin verbruikt zo’n {n:2700} kWh per jaar: gemiddeld {n:0.31} kW.', en: 'A family uses about {n:2700} kWh a year: on average {n:0.31} kW.', cues: ['meter'] },
        { nl: 'Je betaalt per kWh, maar het net wordt gebouwd voor het hoogste vermogen.', en: 'You pay per kWh, but the grid is built for the highest power.', cues: ['cable'] },
      ],
    },
    {
      id: 's3', lesson: BAS, level: 1, still: 0.9, title: { nl: 'Wisselstroom, drie fasen', en: 'AC, three phases' },
      beats: [
        { nl: '{t:Wisselstroom}: de spanning gaat {n:50} keer per seconde heen en weer.', en: '{t:Alternating current}: the voltage swings back and forth {n:50} times a second.', cue: { Wisselstroom: 'wave' } },
        { nl: 'Een transformator zet wisselspanning omhoog en omlaag, zoals in dit netstation.', en: 'A transformer steps AC voltage up and down, as in this distribution substation.', cues: ['trafo'] },
        { nl: '{t:Driefasig}: drie fasen, elk een derde periode verschoven, plus de nul.', en: '{t:Three-phase}: three phases, each a third of a cycle apart, plus neutral.', cue: { Driefasig: 'cable' }, cues: ['phases'] },
        { nl: '{n:230} V tussen fase en nul, {n:400} V tussen twee fasen.', en: '{n:230} V phase to neutral, {n:400} V between two phases.', cues: ['phases'] },
      ],
    },
    {
      id: 's4', lesson: BAS, level: 1, still: 0.9, title: { nl: 'Eén huis, één dag', en: 'One home, one day' },
      beats: [
        { nl: 'De aansluiting: {n:3} × {n:25} A, maximaal zo’n {n:17} {t:kVA}.', en: 'The connection: {n:3} × {n:25} A, at most about {n:17} {t:kVA}.', cue: { kVA: 'conn' }, cues: ['meter'] },
        { nl: 'Een dag in één huis: meestal weinig. Over het jaar gemiddeld {n:0.31} kW.', en: 'A day in one home: mostly little. Over the year {n:0.31} kW on average.', cues: [] },
        { nl: 'Om 18:00 uur: oven {n:3}, waterkoker {n:2}, vaatwasser {n:2}: samen {n:7} kW.', en: 'At 18:00: oven {n:3}, kettle {n:2}, dishwasher {n:2}: together {n:7} kW.', cues: [] },
        { nl: 'Een auto erbij die laadt op {n:11} kW: {n:18} kW, meer dan {n:17} kVA.', en: 'Add a car charging at {n:11} kW: {n:18} kW, above {n:17} kVA.', cues: ['ev'] },
      ],
    },
    {
      id: 's5', lesson: LOAD, level: 2, still: 0.9, title: { nl: 'Niet iedereen tegelijk', en: 'Not everyone at once' },
      beats: [
        { nl: 'Eén netstation van {n:400} kVA voedt {n:150} woningen.', en: 'One {n:400} kVA distribution substation feeds {n:150} homes.', cues: ['station', 'houses'] },
        { nl: '{t:Gelijktijdigheid}: welk deel van ieders maximum tegelijk optreedt.', en: '{t:Simultaneity}: how much of everyone’s maximum happens at once.', cue: { Gelijktijdigheid: 'sim' } },
        { nl: '{t:Piekbelasting}: de hoogste belasting van het jaar, meestal op een winteravond.', en: '{t:Peak load}: the highest load of the year, usually on a winter evening.', cue: { Piekbelasting: 'peak' } },
        { nl: '{n:150} × {n:1.5} kVA = {n:225} kVA: {n:56}% van de transformator.', en: '{n:150} × {n:1.5} kVA = {n:225} kVA: {n:56}% of the transformer.', cues: ['trafo'] },
      ],
    },
    {
      id: 's6', lesson: LOAD, level: 2, still: 0.9, title: { nl: 'kVA en kW', en: 'kVA and kW' },
      beats: [
        { nl: '{t:kVA}: schijnbaar vermogen, alles wat kabel en transformator dragen.', en: '{t:kVA}: apparent power, all that cable and transformer carry.', cue: { kVA: 'trafo' }, cues: ['pfC'] },
        { nl: '{t:Arbeidsfactor}, cos φ: het nuttige deel. Woningen: {n:0.9} tot {n:1}.', en: '{t:Power factor}, cos φ: the useful share. Homes: {n:0.9} to {n:1}.', cue: { Arbeidsfactor: 'pfC' } },
        { nl: 'Een transformator van {n:400} kVA levert zo’n {n:360} tot {n:400} kW.', en: 'A {n:400} kVA transformer delivers about {n:360} to {n:400} kW.', cues: ['trafo'] },
      ],
    },
    {
      id: 's7', lesson: LOAD, level: 2, still: 0.9, title: { nl: 'Een koude avond', en: 'A cold evening' },
      beats: [
        { nl: '{n:50} warmtepompen van {n:3} kW, allemaal op zo’n {n:80}%: + {n:120} kVA.', en: '{n:50} heat pumps of {n:3} kW, all at about {n:80}%: + {n:120} kVA.', cues: ['hp'] },
        { nl: '{n:40} auto’s laden op {n:11} kW, zo’n {n:30}% tegelijk: + {n:132} kVA.', en: '{n:40} cars charge at {n:11} kW, about {n:30}% at once: + {n:132} kVA.', cues: ['ev'] },
        { nl: 'Nieuwe piek: {n:225} + {n:120} + {n:132} = {n:477} kVA, {n:119}% van de transformator.', en: 'New peak: {n:225} + {n:120} + {n:132} = {n:477} kVA, {n:119}% of the transformer.', cues: ['trafo'] },
        { nl: 'Het jaarverbruik groeit veel minder: de piek wordt meer dan twee keer zo hoog.', en: 'The yearly energy grows far less: the peak more than doubles.', cues: [] },
      ],
    },
    {
      id: 's8', lesson: LOAD, level: 2, still: 0.9, title: { nl: 'Een zonnige middag', en: 'A sunny midday' },
      beats: [
        { nl: '’s Middags een piek de andere kant op: elk dak levert tegelijk terug.', en: 'At midday a peak the other way: every roof feeds back at once.', cues: ['pv'] },
        { nl: 'De {t:Omvormer|omvormer} zet de gelijkstroom van de panelen om naar wisselstroom.', en: 'The {t:Inverter|inverter} turns the panels’ DC into AC for the grid.', cue: { Omvormer: 'inv' } },
        { nl: 'Veel teruglevering: de spanning aan het eind van de kabel stijgt.', en: 'Lots of feed-in: the voltage at the end of the cable rises.', cues: ['cable'] },
        { nl: 'Boven zo’n {n:253} V ({n:230} V plus {n:10}%) schakelt de omvormer af.', en: 'Above about {n:253} V ({n:230} V plus {n:10}%) the inverter switches off.', cues: ['inv'] },
      ],
    },
    {
      id: 's9', lesson: LOAD, level: 2, still: 0.9, title: { nl: 'De scherpe vraag', en: 'The sharp question' },
      beats: [
        { nl: 'Met welke gelijktijdigheid reken je voor warmtepompen en laadpalen?', en: 'Which simultaneity do you assume for heat pumps and chargers?', cues: ['hp', 'ev'] },
        { nl: 'Te laag: overbelast in de eerste koude week. Te hoog: straten jaren te vroeg open.', en: 'Too low: overloaded in the first cold week. Too high: streets dug up years early.', cues: [] },
        { nl: 'Slim laden (smart charging) spreidt het laden over de nacht en kan de piek verlagen.', en: 'Smart charging spreads charging over the night and can cut the peak.', cues: ['ev'] },
        { nl: 'Vraag dus: op welke gelijktijdigheid is dit plan gebaseerd?', en: 'So ask: which simultaneity is this plan based on?', cues: [] },
      ],
    },
];
const OLD_SAY = [
  [ // s1 voltage and current
    { nl: 'Een gewone straat. Aan het eind staat een netstation; onder de stoep loopt een kabel naar elk huis.',
      en: 'An ordinary street. At the end stands a distribution substation; under the pavement a cable runs to every home.' },
    { nl: 'Elektriciteit in die kabel lijkt op water in een leiding. De {t:Spanning|spanning} is de druk, in volt: in een Nederlands huis {n:230} volt.',
      en: 'Electricity in that cable is like water in a pipe. The {t:Voltage|voltage} is the push, in volts: {n:230} volts in a Dutch home.' },
    { nl: 'De {t:Stroomsterkte|stroomsterkte}, kortweg stroom, is hoeveel er stroomt, in ampère. Stroom maakt kabels warm en laat zekeringen doorslaan.',
      en: 'The {t:Current|current} is how much flows, in amperes. Current heats cables and blows fuses.' },
    { nl: 'Vermogen is hoe snel er energie wordt gebruikt: spanning maal stroom, in watt. Duizend watt is één kilowatt.',
      en: 'Power is how fast energy is used: voltage times current, in watts. A thousand watts is one kilowatt.' },
    { nl: 'Een waterkoker van {n:2000} watt trekt op {n:230} volt dus zo’n {n:8.7} ampère.',
      en: 'So a {n:2000} watt kettle on {n:230} volts draws about {n:8.7} amps.' },
  ],
  [ // s2 power and energy
    { nl: 'Vermogen is de stand van nu. Energie is vermogen maal tijd, opgeteld, in kilowattuur.',
      en: 'Power is the reading of the moment. Energy is power times time, added up, in kilowatt hours.' },
    { nl: 'Staat die waterkoker {n:3} minuten aan, dan is dat {n:2} kilowatt maal {n:0.05} uur: {n:0.1} kilowattuur.',
      en: 'If the kettle runs for {n:3} minutes, that is {n:2} kilowatts times {n:0.05} hours: {n:0.1} kilowatt hours.' },
    { nl: 'Een gemiddeld gezin verbruikt zo’n {n:2700} kilowattuur per jaar. Over de {n:8760} uur van een jaar is dat gemiddeld maar {n:0.31} kilowatt.',
      en: 'An average family uses about {n:2700} kilowatt hours a year. Spread over the {n:8760} hours of a year, that is on average only {n:0.31} kilowatts.' },
    { nl: 'Je betaalt per kilowattuur, maar kabels en transformatoren moeten het hoogste vermogen op één moment dragen: het net wordt gebouwd voor kilowatt.',
      en: 'You pay per kilowatt hour, but cables and transformers must carry the highest power at any one moment: the grid is built for kilowatts.' },
  ],
  [ // s3 AC and three phases
    { nl: 'Het net werkt met {t:Wisselstroom|wisselstroom}: de spanning gaat {n:50} keer per seconde heen en weer, {n:50} hertz. Zonnepanelen en batterijen geven gelijkstroom, die één kant op loopt.',
      en: 'The grid runs on {t:Alternating current|alternating current}: the voltage swings back and forth {n:50} times a second, {n:50} hertz. Solar panels and batteries give direct current, which flows one way only.' },
    { nl: 'Wisselstroom won omdat een transformator de spanning makkelijk omhoog en omlaag zet. Hier maakt hij van middenspanning laagspanning voor de straat.',
      en: 'AC won because a transformer can easily step its voltage up and down. Here it turns medium voltage into low voltage for the street.' },
    { nl: 'De kabel in de straat is {t:Driefasig|driefasig}: drie fasen, elk een derde periode verschoven, plus een nul als terugleider.',
      en: 'The street cable is {t:Three-phase|three-phase}: three phases, each a third of a cycle apart, plus a neutral as the return wire.' },
    { nl: 'Tussen fase en nul staat {n:230} volt, tussen twee fasen {n:400}. Warmtepompen en laadpalen gebruiken vaak alle drie.',
      en: 'Between a phase and neutral there are {n:230} volts, between two phases {n:400}. Heat pumps and car chargers often use all three.' },
  ],
  [ // s4 one home, one day
    { nl: 'Een gangbare huisaansluiting is {n:3} keer {n:25} ampère: maximaal zo’n {n:17} kilovoltampère, de maat voor wat een kabel of zekering moet dragen.',
      en: 'A common house connection is {n:3} times {n:25} amps: at most about {n:17} kilovolt amperes, the unit for what a cable or fuse must carry.' },
    { nl: 'Een dag in één huis: meestal vraagt het weinig, vaak minder dan het jaargemiddelde.',
      en: 'A day in one home: mostly it asks little, often less than the yearly average.' },
    { nl: 'Maar om zes uur staan oven, waterkoker en vaatwasser tegelijk aan: {n:3} plus {n:2} plus {n:2} is {n:7} kilowatt.',
      en: 'But at six in the evening the oven, the kettle and the dishwasher run together: {n:3} plus {n:2} plus {n:2} is {n:7} kilowatts.' },
    { nl: 'Laadt er ook een elektrische auto op {n:11} kilowatt, dan trekt het huis {n:18} kilowatt: meer dan de aansluiting toelaat. De hoofdzekering kan eruit vliegen.',
      en: 'If an electric car also charges at {n:11} kilowatts, the house draws {n:18} kilowatts: more than the connection allows. The main fuse may blow.' },
  ],
  [ // s5 not everyone at once
    { nl: 'Terug naar de wijk. Dit netstation heeft een transformator van {n:400} kilovoltampère en voedt {n:150} woningen.',
      en: 'Back to the district. This distribution substation has a {n:400} kilovolt ampere transformer and feeds {n:150} homes.' },
    { nl: 'Ze pieken niet allemaal tegelijk. De een kookt om zes uur, de ander om half acht. Dat heet {t:Gelijktijdigheid|gelijktijdigheid}, en het is welk deel van ieders maximum tegelijk optreedt.',
      en: 'Those homes do not all peak at once. One cooks at six, another at half past seven. That is {t:Simultaneity|simultaneity}, how much of everyone’s maximum happens at the same moment.' },
    { nl: 'De {t:Piekbelasting|piekbelasting} is de hoogste belasting van het jaar, meestal op een koude winteravond. Traditioneel rekenden planners met {n:1} tot {n:1.5} kilovoltampère per woning, ver onder de {n:17} kilovoltampère van de aansluiting. Daarom zijn veel oude laagspanningsnetten relatief licht uitgevoerd.',
      en: 'The {t:Peak load|peak load} is the highest load of the year, usually on a cold winter evening. Traditionally planners counted {n:1} to {n:1.5} kilovolt amperes per home, far below the {n:17} kilovolt amperes of the connection. That is why many old low-voltage networks were built relatively light.' },
    { nl: 'Zo komt de piek op {n:225} kilovoltampère, en op zijn drukste moment is de transformator voor {n:56} procent belast.',
      en: 'So the peak comes to {n:225} kilovolt amperes, and at its busiest moment the transformer is {n:56} percent loaded.' },
  ],
  [ // s6 kVA and kW
    { nl: 'Waarom geef je de capaciteit van een kabel of transformator op in kilovoltampère en niet in kilowatt? Ze dragen alle stroom, ook een deel dat door motoren en elektronica alleen heen en weer stroomt. Dat totaal heet schijnbaar vermogen, en daar rekent het net in.',
      en: 'Why do you give the capacity of a cable or transformer in kilovolt amperes and not in kilowatts? They carry all the current, also a part that motors and electronics only push back and forth. That total is the apparent power, and the grid counts in it.' },
    { nl: 'Het nuttige deel is het vermogen in kilowatt. De verhouding tussen de twee is de {t:Arbeidsfactor|arbeidsfactor}, of cos phi. Voor woningen meestal {n:0.9} tot {n:1}.',
      en: 'The useful part is the power in kilowatts. The ratio of the two is the {t:Power factor|power factor}, or cos phi. For homes usually {n:0.9} to {n:1}.' },
    { nl: 'Een transformator van {n:400} kilovoltampère levert dus zo’n {n:360} tot {n:400} kilowatt.',
      en: 'So a {n:400} kilovolt ampere transformer delivers about {n:360} to {n:400} kilowatts.' },
  ],
  [ // s7 a cold evening
    { nl: 'Nu krijgen {n:50} woningen een warmtepomp van {n:3} kilowatt. Op een koude avond draaien ze allemaal tegelijk, een gelijktijdigheid van bijna één. Elk draait op zo’n {n:80} procent, en samen komt er {n:120} kilovoltampère bij.',
      en: 'Now {n:50} homes get a {n:3} kilowatt heat pump. On a cold evening they all run at once, a simultaneity close to one. Each runs at about {n:80} percent, and together that adds {n:120} kilovolt amperes.' },
    { nl: 'En {n:40} woningen laden na het werk een auto op maximaal {n:11} kilowatt, zo’n {n:30} procent tegelijk. Dat is nog eens {n:132} kilovoltampère erbij.',
      en: 'And {n:40} homes charge a car after work at up to {n:11} kilowatts, about {n:30} percent at the same moment. That is another {n:132} kilovolt amperes.' },
    { nl: 'De nieuwe piek wordt {n:477} kilovoltampère. Dat is {n:119} procent van de transformator.',
      en: 'The new peak is {n:477} kilovolt amperes. That is {n:119} percent of the transformer.' },
    { nl: 'Het jaarverbruik groeit veel minder hard, maar de piek wordt meer dan twee keer zo hoog. Daarom zegt het jaarverbruik van een warmtepomp weinig. Het net voelt de avond, niet het jaar.',
      en: 'The yearly energy grows far less, but the peak more than doubles. That is why the yearly use of a heat pump says little. The grid feels the evening, not the year.' },
  ],
  [ // s8 a sunny noon
    { nl: 'Op een zonnige middag komt er een piek de andere kant op, want alle daken leveren tegelijk terug. Het net moet ruimte hebben voor pieken waar het nooit voor ontworpen is.',
      en: 'On a sunny afternoon a peak comes the other way, because every roof feeds back at the same time. The grid must have room for peaks it was never designed for.' },
    { nl: 'De {t:Omvormer|omvormer} zet de gelijkstroom van de panelen om naar wisselstroom. Hier hangt dat kastje buiten aan de zijgevel.',
      en: 'The {t:Inverter|inverter} turns the panels’ direct current into alternating current. Here that box hangs outside on the end wall.' },
    { nl: 'Al die teruglevering duwt de spanning omhoog, het meest aan het eind van een lange kabel.',
      en: 'All that feed-in pushes the voltage up, most at the end of a long cable.' },
    { nl: 'Boven zo’n {n:253} volt schakelt de omvormer af. Dat is de Europese bovengrens van {n:230} volt plus {n:10} procent. Panelen die steeds uitvallen zijn dus vaak een spanningsprobleem, en geen kapotte omvormer.',
      en: 'Above about {n:253} volts the inverter switches off. That is the European upper limit of {n:230} volts plus {n:10} percent. Panels that keep dropping out are therefore often a voltage problem, and not a broken inverter.' },
  ],
  [ // s9 the sharp question
    { nl: 'Experts discussiëren over de gelijktijdigheid van warmtepompen en laadpalen.',
      en: 'Experts argue about the simultaneity of heat pumps and chargers.' },
    { nl: 'Reken je te laag, dan raakt het net overbelast in de eerste koude week. Reken je te hoog, dan gaan straten jaren te vroeg open.',
      en: 'Assume too low, and the grid overloads in the first cold week. Too high, and streets are dug up years too early.' },
    { nl: 'Slim laden spreidt het laden van auto’s over de nacht en kan de piek flink verlagen. Maar dat lukt alleen als mensen het toestaan.',
      en: 'Smart charging spreads car charging over the night and can cut the peak a lot. But that only works if people allow it.' },
    { nl: 'Vraag dus altijd op welke gelijktijdigheid dit plan is gebaseerd, en waar dat getal vandaan komt.',
      en: 'So always ask which simultaneity this plan is based on, and where that number comes from.' },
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
