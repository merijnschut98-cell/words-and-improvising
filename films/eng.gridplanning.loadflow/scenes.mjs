// Dev tool, not shipped. The old scenes and narration of the film of the family eng.gridplanning.loadflow before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const LF = 'eng.gridplanning.loadflow';
export const RED = 'eng.gridplanning.redundancy';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: LF, level: 2, still: 0.9, title: { nl: 'Wat een loadflow rekent', en: 'What a load flow computes' },
      beats: [
        B('Een onderstation, een streng met een netstation, huizen en een fabriek.', 'A substation, a feeder with a distribution substation, homes and a factory.', { cues: ['t1', 't2', 'feeder', 'station', 'factory'] }),
        B('Een {t:Loadflow|loadflow} rekent de stroom in elke kabel en de spanning op elk punt.', 'A {t:Load flow|load flow} computes the current in every cable and the voltage at every point.', { cue: { Loadflow: 'lf' } }),
        B('Per kabel en trafo: de {t:Belasting|belasting} en de spanning. Rood is boven {n:100}% of buiten de band.', 'Per cable and transformer: the {t:Loading|loading} and the voltage. Red is above {n:100}% or outside the band.', { cue: { Belasting: 'bars' } }),
      ],
    },
    {
      id: 's2', lesson: LF, level: 2, still: 0.9, title: { nl: 'Belastbaarheid', en: 'Rating' },
      beats: [
        B('{t:Belastbaarheid}: de stroom die een kabel continu draagt zonder te warm te worden.', '{t:Rating}: the current a cable carries continuously without overheating.', { cue: { Belastbaarheid: 'rate' } }),
        B('Vuistregel: een aluminium MS-kabel draagt grofweg {n:250} tot {n:300} A, zo’n {n:4} tot {n:5} MVA.', 'Rule of thumb: an aluminium MV cable carries roughly {n:250} to {n:300} A, about {n:4} to {n:5} MVA.', { cues: ['feeder'] }),
        B('Stroom = vermogen / (√3 × spanning): {n:2.5} MVA op {n:10} kV is zo’n {n:144} A.', 'Current = power / (√3 × voltage): {n:2.5} MVA at {n:10} kV is about {n:144} A.', { cues: ['rate'] }),
      ],
    },
    {
      id: 's3', lesson: LF, level: 2, still: 0.9, title: { nl: 'Station en streng', en: 'Station and feeder' },
      beats: [
        B('Een {t:Streng|streng}: één uitgaande MS-kabelroute uit het onderstation, met de netstations erop.', 'A {t:Feeder|feeder}: one outgoing MV cable route from the substation, with its MV stations.', { cue: { Streng: 'feeder' } }),
        B('De stationstrafo draagt de som. Eén streng zit op {n:100}%, de rest op {n:40}%.', 'The station transformer carries the sum. One feeder sits at {n:100}%, the rest at {n:40}%.', { cues: ['t1', 't2'] }),
        B('Groen op de capaciteitskaart is nog geen ruimte op jouw adres.', 'Green on the capacity map is not yet room at your address.', { cues: ['map'] }),
      ],
    },
    {
      id: 's4', lesson: LF, level: 2, still: 0.9, title: { nl: 'Spanning en de slechtste momenten', en: 'Voltage and the worst moments' },
      beats: [
        B('Stroom door de weerstand van de kabel kost spanning: aan het eind een winteravond laag.', 'Current through the cable’s resistance costs voltage: low at the end on a winter evening.', { cues: ['feeder'] }),
        B('{t:Invoeding}: zonnepanelen duwen de spanning op een zonnige middag omhoog.', '{t:Feed-in}: solar panels push the voltage up on a sunny afternoon.', { cue: { Invoeding: 'pv' } }),
        B('{t:Spanningsband|Spanningsband}: bij de klant {n:230} V ±{n:10}%, dus {n:207} tot {n:253} V.', '{t:Voltage band|Voltage band}: at the customer {n:230} V ±{n:10}%, so {n:207} to {n:253} V.', { cue: { Spanningsband: 'band' } }),
        B('Te hoog: omvormers schakelen zich af. De band wordt verdeeld over MS en LS.', 'Too high: inverters switch off. The band is split between MV and LV.', { cues: ['inv'] }),
        B('Afname: de winteravondpiek. Invoeding: een zonnige voorjaarsmiddag met weinig verbruik.', 'Offtake: the winter evening peak. Feed-in: a sunny spring afternoon with low demand.', { cues: ['hp', 'pv'] }),
        B('Vraag altijd: wat is hier maatgevend, afname of invoeding?', 'Always ask: what is decisive here, offtake or feed-in?', { cues: [] }),
      ],
    },
    {
      id: 's5', lesson: LF, level: 2, still: 0.9, title: { nl: 'Voorbeeld: de fabriek', en: 'Example: the factory' },
      beats: [
        B('Voorbeeld: streng {n:300} A, piek {n:210} A. Station {n:80} MVA, piek {n:45} MVA.', 'Example: feeder {n:300} A, peak {n:210} A. Station {n:80} MVA, peak {n:45} MVA.', { cues: ['feeder', 't1', 't2'] }),
        B('De fabriek vraagt {n:2.5} MVA extra. Sales: het station is amper half vol.', 'The factory asks for {n:2.5} MVA more. Sales: the station is barely half full.', { cues: ['factory'] }),
        B('{n:210} + {n:144} = {n:354} A: {n:118}%. De streng is de beperking, niet het station.', '{n:210} + {n:144} = {n:354} A: {n:118}%. The feeder is the limit, not the station.', { cues: ['feeder'] }),
        B('Opties: normaal openpunt verleggen, een eigen kabel, of non-firm tot de verzwaring.', 'Options: move the normally open point, a dedicated cable, or non-firm until reinforced.', { cues: ['feeder'] }),
      ],
    },
    {
      id: 's6', lesson: RED, level: 3, still: 0.9, title: { nl: 'N-1', en: 'N-1' },
      beats: [
        B('{t:N-1}: het net blijft leveren als één willekeurig component uitvalt.', '{t:N-1}: the grid keeps supplying when any single component fails.', { cue: { 'N-1': 'n1' }, cues: ['t1'] }),
        B('Een trafo, een kabel, een lijn of de {t:Rail|rail}.', 'A transformer, a cable, a line or the {t:Busbar|busbar}.', { cue: { Rail: 'rail' } }),
        B('Niet gedekt: twee storingen tegelijk, of een storing tijdens onderhoud.', 'Not covered: two faults at once, or a fault during maintenance.', { cues: ['t2'] }),
        B('Sinds {n:1} januari 2026 eist de Energiewet N-1 op {n:110} kV en hoger: hooguit kort uit.', 'Since {n:1} January 2026 the Energy Act requires N-1 at {n:110} kV and above: a short break at most.', { cues: [] }),
        B('Een MS-ring schakelt om binnen uren. In LS wachten klanten op de reparatie.', 'An MV ring switches over within hours. In LV customers wait for the repair.', { cues: ['feeder'] }),
      ],
    },
    {
      id: 's7', lesson: RED, level: 3, still: 0.9, title: { nl: 'Vaste capaciteit', en: 'Firm capacity' },
      beats: [
        B('Twee trafo’s van {n:40} MVA: {t:Vaste capaciteit|vaste capaciteit} zo’n {n:40} MVA, geen {n:80}.', 'Two {n:40} MVA transformers: {t:Firm capacity|firm capacity} about {n:40} MVA, not {n:80}.', { cue: { 'Vaste capaciteit': 'firm' }, cues: ['t1', 't2'] }),
        B('De helft staat het grootste deel van het jaar stil als reserve.', 'For most of the year, half of it sits idle as reserve.', { cues: ['firm'] }),
        B('Bij kou kan een trafo een paar uur boven zijn grens.', 'In cold weather a transformer can run above its rating for a few hours.', { cues: ['t2'] }),
      ],
    },
    {
      id: 's8', lesson: RED, level: 3, still: 0.9, title: { nl: 'De vluchtstrook', en: 'The emergency lane' },
      beats: [
        B('{t:Non-firm}: de klant gebruikt de reserve, en wordt teruggeregeld bij uitval of onderhoud.', '{t:Non-firm}: the customer uses the reserve, and is curtailed at a fault or in maintenance.', { cue: { 'Non-firm': 'lane' } }),
        B('TenneT noemde dat de {t:Vluchtstrook|vluchtstrook} gebruiken.', 'TenneT called this using the {t:Emergency lane|emergency lane}.', { cue: { Vluchtstrook: 'lane' } }),
        B('In het contract: wie draagt het risico? Het bedrijfsvoeringscentrum stuurt binnen minuten.', 'In the contract: who carries the risk? The control room acts within minutes.', { cues: [] }),
        B('Vraag: is deze grens thermisch, of de N-1-reserve? En als de andere trafo in onderhoud is?', 'Ask: is this limit thermal, or the N-1 reserve? And if the other transformer is in maintenance?', { cues: ['t2'] }),
      ],
    },
    {
      id: 's9', lesson: RED, level: 3, still: 0.9, title: { nl: 'Voorbeeld: 46 MVA op 40', en: 'Example: 46 MVA on 40' },
      beats: [
        B('Voorbeeld: twee trafo’s van {n:40} MVA, piek {n:46} MVA, groei {n:2} MVA per jaar.', 'Example: two {n:40} MVA transformers, peak {n:46} MVA, growing {n:2} MVA a year.', { cues: ['t1', 't2'] }),
        B('Al {n:6} MVA boven N-1. Valt T1 uit, dan draagt T2 {n:46} MVA: {n:115}%.', 'Already {n:6} MVA over N-1. If T1 fails, T2 carries {n:46} MVA: {n:115}%.', { cues: ['t2'] }),
        B('Vast: nee. Maar {n:80} − {n:46} = {n:34} MVA staat normaal stil: non-firm aanbieden.', 'Firm: no. But {n:80} − {n:46} = {n:34} MVA sits idle normally: offer it non-firm.', { cues: ['factory'] }),
        B('Let op de groei: over {n:3} jaar is de piek {n:52} MVA.', 'Watch the growth: in {n:3} years the peak is {n:52} MVA.', { cues: [] }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 what a load flow computes
    B('Een stuk net, van onderstation tot fabriek.',
      'A piece of grid, from substation to factory.'),
    B('Een {t:Loadflow|loadflow} rekent, voor al het verbruik en alle opwek op één moment, de stroom door elke kabel en trafo en de spanning op elk punt.',
      'A {t:Load flow|load flow} computes, for all demand and generation at one moment, the current through every cable and transformer and the voltage at every point.'),
    B('Per stuk: de {t:Belasting|belasting}, de stroom in procent van wat het mag dragen, en de spanning in procent van nominaal. Rood is boven {n:100} procent of buiten de band.',
      'Per asset two numbers: the {t:Loading|loading}, current as a percentage of what it may carry, and the voltage as a percentage of nominal. Red is above {n:100} percent or outside the band.'),
  ],
  [ // s2 rating
    B('{t:Belastbaarheid|Belastbaarheid}: de stroom die een kabel of trafo continu draagt zonder te warm te worden, bij een kabel afhankelijk van doorsnede, grondsoort, grondtemperatuur en kabels ernaast.',
      '{t:Rating|Rating}: the current a cable or transformer carries continuously without overheating. For a cable it depends on cross-section, soil type, soil temperature and nearby cables.'),
    B('Vuistregel: een gangbare aluminium middenspanningskabel draagt grofweg {n:250} tot {n:300} ampère; op {n:10} kilovolt zo’n {n:4} tot {n:5} megavoltampère, ongeveer evenveel megawatt.',
      'Rule of thumb: a common aluminium medium-voltage cable carries roughly {n:250} to {n:300} amps; at {n:10} kilovolts, {n:4} to {n:5} megavolt amperes, about as many megawatts.'),
    B('Stroom is vermogen gedeeld door wortel drie maal de spanning: {n:2.5} megavoltampère op {n:10} kilovolt is zo’n {n:144} ampère.',
      'Current is power divided by root three times the voltage: {n:2.5} megavolt amperes at {n:10} kilovolts is about {n:144} amps.'),
  ],
  [ // s3 station and feeder
    B('Deze kabel is een {t:Streng|streng}: één uitgaande route uit het onderstation, met netstations erop.',
      'This cable is a {t:Feeder|feeder}: one outgoing route from the substation, with stations on it.'),
    B('De stationstrafo draagt de som van strengen die niet tegelijk pieken: één met een bedrijventerrein of drie zonneparken zit op {n:100} procent, de rest op {n:40}.',
      'The station transformer carries the sum of feeders that don’t peak together: one with a business park or three solar farms at {n:100} percent, the rest at {n:40}.'),
    B('Groen op de capaciteitskaart van het station is dus geen ruimte op jouw adres: kijk ook naar de streng en de spanning aan het eind.',
      'So green on the station’s capacity map is not room at your address: check the feeder and the voltage at the end too.'),
  ],
  [ // s4 voltage along the feeder, and the two worst moments
    B('Stroom door de weerstand van de kabel kost spanning: een lange, zwaarbelaste streng eindigt op een winteravond laag.',
      'Current through the cable’s resistance costs voltage: a long, heavily loaded feeder ends low on a winter evening.'),
    B('Bij {t:Invoeding|invoeding}, stroom op het net zetten, loopt een straat vol zonnepanelen op een zonnige middag op.',
      'With {t:Feed-in|feed-in}, putting power onto the grid, a solar street rises on a sunny afternoon.'),
    B('Bij de klant moet het gemiddelde over tien minuten vrijwel altijd binnen {n:230} volt plus of min {n:10} procent blijven, volgens EN 50160: {n:207} tot {n:253} volt, de {t:Spanningsband|spanningsband}.',
      'At the customer the ten-minute average must nearly always stay within {n:230} volts plus or minus {n:10} percent, a European standard: {n:207} to {n:253} volts, the {t:Voltage band|voltage band}.'),
    B('Te hoog, en omvormers schakelen zich af. De planner verdeelt de band over middenspanning en laagspanning.',
      'Too high, and inverters switch off. The planner splits the band between medium and low voltage.'),
    B('Twee slechtste momenten: voor afname de winteravondpiek, met warmtepompen, laadpalen en weinig zon; voor invoeding een zonnige voorjaarsmiddag met weinig verbruik.',
      'Two worst moments: offtake peaks on a winter evening, with heat pumps, chargers and little sun; feed-in on a sunny spring afternoon with low demand.'),
    B('Afnamecongestie en invoedingscongestie. Vraag dus steeds: wat is maatgevend, afname of invoeding?',
      'Offtake or feed-in congestion: always ask which one is decisive here.'),
  ],
  [ // s5 example: the factory
    B('Een voorbeeld: een streng van {n:10} kilovolt mag {n:300} ampère dragen en piekt op een winteravond op {n:210}; het onderstation heeft {n:80} megavoltampère en piekt op {n:45}.',
      'An example: a {n:10} kilovolt feeder rated {n:300} amps peaks at {n:210} on a winter evening; its substation has {n:80} megavolt amperes and peaks at {n:45}.'),
    B('Een fabriek van voedingsmiddelen aan het eind vraagt er {n:2.5} megavoltampère bij, vooral ’s avonds. Sales: het station is amper half vol.',
      'A food factory at the end wants {n:2.5} megavolt amperes more, mostly evenings. Sales: the station is barely half full.'),
    B('Dat is {n:144} ampère: {n:210} plus {n:144} is {n:354}, {n:118} procent. De streng beperkt, niet het station. Check daarna de spanning aan het eind.',
      'That is {n:144} amps: {n:210} plus {n:144} is {n:354}, {n:118} percent. The feeder limits, not the station. Then check the voltage at the end.'),
    B('Opties: het normaal openpunt verleggen, de open schakelaar naar de buurstreng, zodat die een deel overneemt; een eigen kabel vanaf het station; of tot de verzwaring non-firm, dus terugregelbaar, of buiten de avondpiek.',
      'Options: move the normally open point, the open switch to the next feeder, so it takes some load; a dedicated cable from the station; or, until the reinforcement, non-firm, which can be curtailed, or off-peak.'),
  ],
  [ // s6 N-1, and the rules per voltage level
    B('N-1: het net blijft leveren als één willekeurig component uitvalt. N is alles in bedrijf, min één de zwaarste enkele uitval.',
      'N minus one: the grid keeps supplying when any single component fails. N is everything in service, minus one the worst single outage.'),
    B('Een trafo, een kabel, een lijn, of de {t:Rail|rail}: de dikke geleider waar alle in- en uitgaande circuits op aansluiten.',
      'A transformer, a cable, a line, or the {t:Busbar|busbar}: the thick conductor all incoming and outgoing circuits connect to.'),
    B('Het dekt geen twee storingen tegelijk, en geen storing tijdens onderhoud, als er vaak geen reserve is: onderhoud dus bij lage belasting.',
      'It does not cover two faults at once, or a fault during maintenance, when there is often no reserve: so maintain at low load.'),
    B('Sinds {n:1} januari 2026 eist de Energiewet die reserve vanaf {n:110} kilovolt, met de trafo’s naar het regionale net: hooguit een korte onderbreking. De oude Netcode stond tot {n:10} minuten en {n:100} megawatt toe, soms tot {n:6} uur.',
      'Since {n:1} January 2026 the Energy Act requires it from {n:110} kilovolts up, with the transformers to the regional grid: a short break at most. The old Grid Code allowed up to {n:10} minutes and {n:100} megawatts, sometimes {n:6} hours.'),
    B('In een middenspanningsring is de reserve omschakelen, binnen uren. In de laagspanning wacht je op de reparatie.',
      'A medium-voltage ring’s reserve is switching over, within hours; in low voltage you wait for the repair.'),
  ],
  [ // s7 firm capacity
    B('Twee trafo’s van {n:40} megavoltampère geven een {t:Vaste capaciteit|vaste capaciteit} van zo’n {n:40}, geen {n:80}: wat er overblijft als het grootste component eruit ligt.',
      'Two {n:40} megavolt ampere transformers give a {t:Firm capacity|firm capacity} of about {n:40}, not {n:80}: what is left with the largest component out.'),
    B('Meestal staat de helft stil als reserve, bij een paar kabels net zo: half leeg en vol zijn allebei waar.',
      'Most of the year half sits idle as reserve; a pair of cables likewise: half empty and full are both true.'),
    B('Bij kou kan een trafo een paar uur over zijn grens, dus planners rekenen soms iets boven de {n:40}.',
      'A transformer can run over its rating for a few cold hours, so planners sometimes count a bit above {n:40}.'),
  ],
  [ // s8 the emergency lane
    B('Met congestie overal verkopen netbeheerders die reserve als {t:Non-firm|non-firm}: normaal bruikbaar, bij uitval of onderhoud teruggeregeld of afgeschakeld.',
      'With congestion everywhere, operators sell that reserve {t:Non-firm|non-firm}: usable normally, curtailed or disconnected at a fault or in maintenance.'),
    B('TenneT noemde dat de {t:Vluchtstrook|vluchtstrook} gebruiken. Je ruilt leveringszekerheid in voor capaciteit nu.',
      'TenneT called this using the {t:Emergency lane|emergency lane}: trading security of supply for capacity now.'),
    B('Het contract zegt wie dat risico draagt, en het bedrijfsvoeringscentrum moet binnen minuten terugregelen. Valkuil: verkocht, maar nooit getest.',
      'The contract says who carries that risk; the control room must curtail within minutes. Pitfall: sold, but never tested.'),
    B('Experts twisten of strikte N-1 betaalbaar blijft, of dat klanten liever een zeldzame onderbreking nemen dan jaren wachten. Vraag: thermische grens, of N-1-reserve? En als de andere trafo in onderhoud is?',
      'Experts argue whether strict N minus one is affordable, or whether customers prefer a rare break to years of waiting. Ask: a thermal limit, or the reserve? And if the other transformer is in maintenance?'),
  ],
  [ // s9 example: 46 MVA on 40
    B('Een voorbeeld: twee trafo’s van {n:40} megavoltampère. De piek is {n:46} en de groei {n:2} per jaar. Over {n:6} jaar komt er een nieuw station. Er wachten een koelhuis van {n:3} en een batterij van {n:4}.',
      'An example: two {n:40} megavolt ampere transformers, peak {n:46}, growing {n:2} a year, a new station in {n:6} years. Waiting: a cold store of {n:3} and a battery of {n:4}.'),
    B('Al {n:6} boven N-1: valt in de piek een trafo uit, dan draagt de andere {n:46}, {n:115} procent. Een paar koude uren kan dat, als je belasting naar buurstations kunt omschakelen.',
      'Already {n:6} over N minus one: if a transformer fails at peak, the other carries {n:46}, {n:115} percent. That lasts a few cold hours, if you can switch load to neighbouring stations.'),
    B('Vast: nee. Maar {n:80} minus {n:46} is {n:34}, en die staat normaal stil: bied beide non-firm aan, teruggeregeld als een trafo eruit ligt.',
      'Firm: no. But {n:80} minus {n:46} is {n:34}, idle in normal operation: offer both non-firm, curtailed when a transformer is out.'),
    B('En let op de groei: over {n:3} jaar is de piek {n:52}.',
      'And watch the growth: in {n:3} years the peak is {n:52}.'),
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
