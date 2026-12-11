// Dev tool, not shipped. The old scenes and narration of the film of the family eng.gridplanning.flex before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const FLEX = 'eng.gridplanning.flex';
export const STO = 'eng.gridplanning.storage';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'Een piek van drie uur', en: 'A three-hour peak' },
      beats: [
        B('Een streng van {n:6} MW piekt op een winterse werkdag op {n:5.8} MW, van {n:17}:00 tot {n:20}:00.', 'A {n:6} MW feeder peaks at {n:5.8} MW on a winter weekday, from {n:17}:00 to {n:20}:00.', { cues: ['feeder', 'houses', 'hp'] }),
        B('Congestie zit vaak maar een paar honderd van de {n:8760} uur boven de grens.', 'Congestion is often over the limit for only a few hundred of the {n:8760} hours.', { cues: ['feeder'] }),
        B('Beperk een paar klanten in die uren, en er passen veel meer op hetzelfde net.', 'Limit a few customers in those hours, and many more fit on the same grid.', { cues: ['houses', 'factory'] }),
      ],
    },
    {
      id: 's2', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'Congestiemanagement', en: 'Congestion management' },
      beats: [
        B('{t:Congestiemanagement}: de piek sturen met contracten of betaalde flex.', '{t:Congestion management}: steering the peak with contracts or paid flex.', { cue: { Congestiemanagement: 'cm' }, cues: ['swg'] }),
        B('Eerst onderzoeken, dan pas nee: zo eist de Systeemcode.', 'Study first, only then say no: the System Code requires it.', { cues: ['cm'] }),
        B('Een dag vooruit voorspellen, flexibele klanten oproepen, met meetdata controleren.', 'Forecast a day ahead, call the flexible customers, check with metering data.', { cues: ['cm'] }),
      ],
    },
    {
      id: 's3', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'GOPACS en terugregelen', en: 'GOPACS and curtailment' },
      beats: [
        B('Via {t:GOPACS} vooral {t:Redispatch|redispatch}: binnen het gebied omlaag, erbuiten omhoog.', 'Through {t:GOPACS} mainly {t:Redispatch|redispatch}: down inside the area, up outside it.', { cue: { GOPACS: 'gop', Redispatch: 'redis' } }),
        B('{t:Terugregelen}: invoeding of afname beperken als het net vol zit. Aftoppen is een vaste vorm.', '{t:Curtailment}: limiting feed-in or offtake when the grid is full. Clipping is a fixed form.', { cue: { Terugregelen: 'curt' }, cues: ['pv', 'inv'] }),
        B('Voor redispatch is een congestiedienstverlener verplicht: reageren binnen uren.', 'Redispatch requires a congestion service provider: a response within hours.', { cues: [] }),
      ],
    },
    {
      id: 's4', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'Contracten', en: 'Contracts' },
      beats: [
        B('Een {t:Tijdsafhankelijk contract|tijdsafhankelijk contract}: capaciteit, behalve in de avondpiek.', 'A {t:Time-dependent contract|time-dependent contract}: capacity, except in the evening peak.', { cue: { 'Tijdsafhankelijk contract': 'tw' }, cues: ['factory'] }),
        B('Het {t:Capaciteitsbeperkingscontract|capaciteitsbeperkingscontract}, CBC, maakte grotendeels plaats voor het CSC.', 'The {t:Capacity-limiting contract|capacity-limiting contract}, CBC, largely gave way to the CSC.', { cue: { Capaciteitsbeperkingscontract: 'cbc' } }),
      ],
    },
    {
      id: 's5', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'Voorbeeld: het koelhuis', en: 'Example: the cold store' },
      beats: [
        B('Voorbeeld: een koelhuis vraagt {n:1.5} MW. Het kan voorkoelen en drie uur uit.', 'Example: a cold store asks for {n:1.5} MW. It can pre-cool and stop for three hours.', { cues: ['factory'] }),
        B('Vast past het niet: {n:5.8} + {n:1.5} = {n:7.3} MW, ruim boven de {n:6}.', 'Firm, it does not fit: {n:5.8} + {n:1.5} = {n:7.3} MW, well above {n:6}.', { cues: ['feeder'] }),
        B('Zonder {n:17}:00 tot {n:20}:00 wel: daarbuiten hooguit {n:4.2} + {n:1.5} = {n:5.7} MW.', 'Without {n:17}:00 to {n:20}:00 it does: outside, at most {n:4.2} + {n:1.5} = {n:5.7} MW.', { cues: ['factory'] }),
        B('Blijft het drie uur koud? Hoe meet je? Rekt het venster op naar {n:16}:00 tot {n:21}:00?', 'Does it stay cold for three hours? How do you meter? Will the window grow to {n:16}:00–{n:21}:00?', { cues: ['factory', 'hp'] }),
      ],
    },
    {
      id: 's6', lesson: FLEX, level: 2, still: 0.9, title: { nl: 'De grenzen van flex', en: 'The limits of flex' },
      beats: [
        B('Flex werkt alleen als de klant echt reageert: voorspellen en meten.', 'Flex only works if the customer really responds: forecasting and metering.', { cues: ['factory'] }),
        B('Warmtepompen maken van korte pieken lange winteravonden.', 'Heat pumps turn short peaks into long winter evenings.', { cues: ['hp'] }),
        B('Flex koopt tijd, maar vervangt zelden verzwaren.', 'Flex buys time, but rarely replaces reinforcement.', { cues: ['feeder'] }),
        B('Vraag: hoeveel uur zit deze streng boven zijn grens, en groeit dat?', 'Ask: how many hours is this feeder over its limit, and is that growing?', { cues: [] }),
      ],
    },
    {
      id: 's7', lesson: STO, level: 3, still: 0.9, title: { nl: 'Een batterij: kraan en tank', en: 'A battery: tap and tank' },
      beats: [
        B('Een batterij naast het netstation: nu laden, later ontladen.', 'A battery beside the substation: charge now, discharge later.', { cues: ['bess', 'station'] }),
        B('{t:MW}: het vermogen, de kraan. {t:MWh}: de energie, de tank.', '{t:MW}: the power, the tap. {t:MWh}: the energy, the tank.', { cue: { MW: 'tap', MWh: 'tank' } }),
        B('{n:10} MW / {n:20} MWh levert {n:10} MW, {n:2} uur lang. De meeste houden {n:1} tot {n:4} uur.', '{n:10} MW / {n:20} MWh delivers {n:10} MW for {n:2} hours. Most last {n:1} to {n:4} hours.', { cues: ['bess'] }),
        B('Achter het knelpunt en lokaal gestuurd helpt hij: ’s middags zon laden, ’s avonds leeg.', 'Behind the bottleneck and steered locally it helps: charge on midday sun, empty at night.', { cues: ['pv', 'bess'] }),
        B('{t:Peak shaving}: pieken aftoppen, {t:Achter de meter|achter de meter} bij een fabriek.', '{t:Peak shaving}: cutting peaks, {t:Behind the meter|behind the meter} at a factory.', { cue: { 'Peak shaving': 'shave', 'Achter de meter': 'btm' }, cues: ['factory'] }),
      ],
    },
    {
      id: 's8', lesson: STO, level: 3, still: 0.9, title: { nl: 'Het net of de markt', en: 'The grid or the market' },
      beats: [
        B('Op de {t:Day-aheadmarkt|day-aheadmarkt} volgt een batterij landelijke prijzen, niet jouw streng.', 'On the {t:Day-ahead market|day-ahead market} a battery follows national prices, not your feeder.', { cue: { 'Day-aheadmarkt': 'price' }, cues: ['bess'] }),
        B('Veel wind maakt stroom goedkoop, ook in jouw piek: dan laadt hij op het slechtste moment.', 'Lots of wind makes power cheap, also in your peak: then it charges at the worst moment.', { cues: ['bess', 'feeder'] }),
        B('{t:Tijdsduurgebonden transportrecht}: transport in minstens {n:85}% van de uren.', '{t:Time-duration transport right}: transport in at least {n:85}% of the hours.', { cue: { 'Tijdsduurgebonden transportrecht': 'atr' }, cues: ['bess'] }),
        B('In de overige {n:15}%, tot zo’n {n:1300} uur, mag het net beperken, een dag vooraf gemeld.', 'In the other {n:15}%, up to about {n:1300} hours, the grid may limit it, announced a day ahead.', { cues: ['bess'] }),
        B('Richtlijn 2019/944: netbeheerders mogen zelf geen batterijen bezitten of bedrijven. Ze sturen via contracten.', 'Directive 2019/944: grid operators may not own or operate batteries themselves. They steer through contracts.', { cues: ['station'] }),
        B('Wie bepaalt in het piekuur wat de batterij doet: het net of de markt?', 'Who decides what the battery does in the peak hour: the grid or the market?', { cues: ['bess'] }),
      ],
    },
    {
      id: 's9', lesson: STO, level: 3, still: 0.9, title: { nl: 'Voorbeeld: de buurtbatterij', en: 'Example: the local battery' },
      beats: [
        B('Voorbeeld: een trafo van {n:400} kVA in een dorp piekt op {n:460} kVA, van {n:17}:00 tot {n:20}:00.', 'Example: a {n:400} kVA village transformer peaks at {n:460} kVA, from {n:17}:00 to {n:20}:00.', { cues: ['station', 'houses'] }),
        B('Een coöperatie wil een buurtbatterij van {n:150} kW / {n:300} kWh die op de markt handelt.', 'A cooperative wants a {n:150} kW / {n:300} kWh local battery that trades on the market.', { cues: ['bess'] }),
        B('{n:60} kW × {n:3} uur = {n:180} kWh: het past, als hij om {n:17}:00 vol is.', '{n:60} kW × {n:3} hours = {n:180} kWh: it fits, if it is full at {n:17}:00.', { cues: ['bess'] }),
        B('’s Nachts of vroeg in de middag laden, en van {n:17}:00 tot {n:20}:00 niet handelen.', 'Charge at night or early afternoon, and no trading from {n:17}:00 to {n:20}:00.', { cues: ['bess'] }),
        B('De piek groeit {n:20} kVA per jaar: na {n:2} jaar {n:300} kWh, na {n:3} jaar {n:360} kWh.', 'The peak grows {n:20} kVA a year: after {n:2} years {n:300} kWh, after {n:3} years {n:360} kWh.', { cues: ['houses', 'hp'] }),
        B('Zo koopt flex {n:2} jaar tijd. Daarna gaat de trafo alsnog naar {n:630} kVA.', 'So flex buys {n:2} years. Then the transformer still goes to {n:630} kVA.', { cues: ['station'] }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 a three-hour peak
    B('Deze streng mag {n:6} megawatt dragen. Op winterse werkdagen piekt hij van vijf tot acht ’s avonds op {n:5.8}; daarbuiten nooit boven {n:4.2}.',
      'This feeder may carry {n:6} megawatts. On winter weekdays it peaks at {n:5.8} from five to eight in the evening; otherwise never above {n:4.2}.'),
    B('Netcongestie betekent dat soms meer transport wordt gevraagd dan het net veilig aankan. Dat zijn vaak maar een paar honderd van de {n:8760} uur per jaar.',
      'Congestion means that at times more transport is requested than the grid can safely handle. That is often only a few hundred of the {n:8760} hours a year.'),
    B('Nemen een paar klanten in die uren minder af of voeden ze minder in, dan passen er veel meer op hetzelfde net.',
      'If a few customers use or feed in less in those hours, many more fit on the same grid.'),
  ],
  [ // s2 congestion management
    B('{t:Congestiemanagement|Congestiemanagement} is afname of invoeding op piekmomenten sturen, met contracten of betaalde flexibiliteit.',
      '{t:Congestion management|Congestion management} is steering offtake or feed-in at peak moments, with contracts or paid flexibility.'),
    B('Voordat een netbeheerder nee zegt, moet hij volgens de Systeemcode onderzoeken of dat ruimte maakt.',
      'Before an operator says no, the System Code requires him to study whether that makes room.'),
    B('Zo ja, dan voorspelt hij de piek een dag vooruit, roept hij de flexibele klanten op en controleert hij met meetgegevens of ze geleverd hebben.',
      'If so, he forecasts the peak a day ahead, calls the flexible customers and checks with metering data that they delivered.'),
  ],
  [ // s3 GOPACS, redispatch, curtailment
    B('Via {t:GOPACS|GOPACS}, het gezamenlijke platform van de netbeheerders, koopt hij vooral {t:Redispatch|redispatch} in. Dat is één partij binnen het gebied omlaag en één erbuiten omhoog, zodat de landelijke balans klopt.',
      'Through {t:GOPACS|GOPACS}, the grid operators’ joint platform, it mainly buys {t:Redispatch|redispatch}. That is one party inside the area down and one outside up, so the national balance holds.'),
    B('{t:Terugregelen|Terugregelen} is invoeding of afname beperken als het net vol zit. Aftoppen van zonneparken is een vaste vorm. Wind- en zonneparken kun je ook vragen terug te regelen, tegen vergoeding.',
      '{t:Curtailment|Curtailment} is limiting feed-in or offtake when the grid is full. Clipping solar farms is a fixed form. You can also ask wind and solar farms to curtail, for a fee.'),
    B('Voor redispatch is een congestiedienstverlener verplicht. Die zet de biedingen van klanten op GOPACS, want er moet binnen uren gereageerd worden.',
      'Redispatch requires a congestion service provider. It puts customers’ bids on GOPACS, because the response must come within hours.'),
  ],
  [ // s4 contracts
    B('Contractnamen en voorwaarden veranderen, dus check de actuele regels. Een {t:Tijdsafhankelijk contract|tijdsafhankelijk contract} garandeert capaciteit alleen buiten bepaalde uren, zoals de avondpiek.',
      'Contract names and terms change, so check the current rules. A {t:Time-dependent contract|time-dependent contract} guarantees capacity only outside certain hours, such as the evening peak.'),
    B('Bij het {t:Capaciteitsbeperkingscontract|capaciteitsbeperkingscontract}, CBC, kreeg een klant betaald om op verzoek te beperken. Sinds mei 2026 vervangt het capaciteitssturingscontract, CSC, het grotendeels. Bestaande groepscontracten lopen door.',
      'Under the {t:Capacity-limiting contract|capacity-limiting contract}, CBC, a customer was paid to limit on request. Since May 2026 the capacity steering contract, CSC, has largely replaced it. Existing group contracts continue.'),
  ],
  [ // s5 example: the cold store
    B('Een voorbeeld. Een koelhuis vraagt {n:1.5} megawatt aan. Het kan ’s middags voorkoelen en de compressoren drie uur uitzetten.',
      'An example. A cold store asks for {n:1.5} megawatts. It can pre-cool at midday and stop its compressors for three hours.'),
    B('Met vaste capaciteit past het niet. Samen komt de streng op {n:7.3}, ruim boven de {n:6}.',
      'With firm capacity it does not fit. Together the feeder reaches {n:7.3}, well above {n:6}.'),
    B('Met een tijdsafhankelijk contract dat de uren van vijf tot acht uitsluit past het wel. Daarbuiten komt de streng op hooguit {n:5.7}.',
      'With a time-dependent contract that excludes the hours from five to eight it does fit. Outside that window the feeder reaches {n:5.7} at most.'),
    B('Daarna controleer je drie dingen. Blijft het echt drie uur koud? Hoe meet je dat? En rekken warmtepompen het venster op naar vier tot negen?',
      'Then you check three things. Does it really stay cold for three hours? How do you meter that? And will heat pumps stretch the window to four until nine?'),
  ],
  [ // s6 the limits of flex
    B('Flex werkt alleen als de klant echt reageert, met voorspellen en meten.',
      'Flex only works if the customer really responds, with forecasting and metering.'),
    B('Het wordt lastiger als warmtepompen van korte pieken lange winteravonden maken.',
      'It gets harder as heat pumps turn short peaks into long winter evenings.'),
    B('Flex koopt tijd, maar vervangt zelden verzwaren. Experts twisten of vergoedingen de juiste klanten belonen, of wie toevallig in een congestiegebied zit.',
      'Flex buys time, but rarely replaces reinforcement. Experts argue whether payments reward the right customers, or whoever happens to be in a congestion area.'),
    B('Vraag in elk overleg hoeveel uur per jaar deze streng boven zijn grens zit, en of dat groeit.',
      'In every meeting ask how many hours a year this feeder is over its limit, and whether that is growing.'),
  ],
  [ // s7 the battery: tap and tank, where it helps
    B('Een batterij verschuift energie in de tijd: nu laden, later ontladen.',
      'A battery shifts energy in time: charge now, discharge later.'),
    B('Megawatt is het vermogen, de kraan, hoe snel hij laadt of ontlaadt. Megawattuur is de energie, de tank, hoeveel erin past.',
      'Megawatts are the power, the tap, how fast it charges or discharges. Megawatt hours are the energy, the tank, how much it holds.'),
    B('Een batterij van {n:10} megawatt en {n:20} megawattuur levert {n:2} uur lang vol vermogen. De meeste netbatterijen houden {n:1} tot {n:4} uur vol, dus voor een avondpiek van {n:4} uur heb je genoeg megawattuur nodig, niet alleen megawatt.',
      'A battery of {n:10} megawatts and {n:20} megawatt hours delivers full power for {n:2} hours. Most grid batteries last {n:1} to {n:4} hours, so for an evening peak of {n:4} hours you need enough megawatt hours, not only megawatts.'),
    B('Hij helpt achter het knelpunt, gestuurd op het lokale probleem: in een zongebied ’s middags laden, ’s avonds leeg.',
      'It helps behind the bottleneck, steered on the local problem: in a solar area, charge at midday, empty by evening.'),
    B('{t:Peak shaving|Peak shaving} is pieken aftoppen: met een batterij {t:Achter de meter|achter de meter}, bij de klant, kan een fabriek met een kleinere aansluiting toe. Bij een druk netstation stelt een kleine batterij een trafowissel jaren uit.',
      '{t:Peak shaving|Peak shaving} is cutting peaks: with a battery {t:Behind the meter|behind the meter}, on the customer’s side, a factory manages with a smaller connection. At a busy substation a small battery delays a transformer swap by years.'),
  ],
  [ // s8 the grid or the market
    B('Op de {t:Day-aheadmarkt|day-aheadmarkt} wordt vandaag de prijs per uur of kwartier van morgen bepaald. Een batterij die daar handelt volgt landelijke prijzen, niet jouw streng.',
      'On the {t:Day-ahead market|day-ahead market} today sets the price for each hour or quarter of tomorrow. A battery trading there follows national prices, not your feeder.'),
    B('Veel wind maakt stroom goedkoop, misschien net in jouw piek, dus dan laadt hij op het slechtste moment. Hij vraagt ruimte voor laden én ontladen, en veel batterijen op één prijs maken samen nieuwe pieken.',
      'Wind makes power cheap, maybe right in your peak, so then it charges at the worst moment. It needs room to charge and discharge, and many batteries on one price make new peaks together.'),
    B('Daarom krijgen batterijen vaak non-firm of tijdsgebonden contracten. Een {t:Tijdsduurgebonden transportrecht|tijdsduurgebonden transportrecht}, uit het ATR85-voorstel van TenneT, garandeert transport in minstens {n:85} procent van de uren. Sinds april 2025 is het standaard op dat net.',
      'So batteries often get non-firm or time-bound contracts. A {t:Time-duration transport right|time-duration transport right}, from TenneT’s A T R 85 proposal, guarantees transport in at least {n:85} percent of the hours. Since April 2025 it is standard on that grid.'),
    B('In de overige {n:15} procent mag de netbeheerder beperken, tot zo’n {n:1300} uur, een dag vooraf gemeld. Een aansluiting delen met een zonnepark werkt goed. De batterij vult het gat dat het park laat.',
      'In the other {n:15} percent the operator may limit it, up to about {n:1300} hours, with a day’s notice. Sharing a connection with a solar farm works well. The battery fills the gap the farm leaves.'),
    B('Europese regels verbieden netbeheerders, op smalle uitzonderingen na, batterijen te bezitten of te bedrijven; ze sturen via contracten en prijzen.',
      'European rules bar grid operators, with narrow exceptions, from owning or operating batteries; they steer through contracts and prices.'),
    B('Een valkuil is een contract dat de batterij in de verkeerde uren beperkt, omdat de piek verschoof. Wie bepaalt in het piekuur wat hij doet, het net of de markt?',
      'A pitfall is a contract that limits the battery in the wrong hours, because the peak moved. Who decides what it does in the peak hour, the grid or the market?'),
  ],
  [ // s9 example: the village battery
    B('Een voorbeeld. Het netstation van een dorp heeft {n:400} kilovoltampère en piekt op winterse werkdagen op {n:460}, van vijf tot acht.',
      'An example. A village substation has {n:400} kilovolt amperes and peaks at {n:460} on winter weekdays, from five to eight.'),
    B('Een energiecoöperatie wil een buurtbatterij van {n:150} kilowatt en {n:300} kilowattuur, die op de day-aheadmarkt handelt. Wat zou jij nu doen?',
      'An energy cooperative wants a local battery of {n:150} kilowatts and {n:300} kilowatt hours that trades day-ahead. What would you do now?'),
    B('Neem aan dat kilovoltampère hier gelijk is aan kilowatt. Er is {n:60} kilowatt te veel, {n:3} uur lang, dus {n:180} kilowattuur. Dat past, als de batterij om vijf uur vol is, op een winterdag met weinig zon.',
      'Assume kilovolt amperes equal kilowatts here. There is {n:60} kilowatts too much for {n:3} hours, so {n:180} kilowatt hours. That fits, if the battery is full at five on a winter day with little sun.'),
    B('Dus ’s nachts of vroeg in de middag laden, en van vijf tot acht niet handelen: zet dat in de afspraak.',
      'So charge at night or early afternoon, and no trading from five to eight: put that in the agreement.'),
    B('De piek groeit zo’n {n:20} per jaar. Over {n:2} jaar is de overbelasting {n:100} kilowatt, {n:3} uur lang. Dat is {n:300} kilowattuur, de hele batterij. Over {n:3} jaar is het {n:120} kilowatt en {n:360} kilowattuur, en dat is te veel.',
      'The peak grows about {n:20} a year. In {n:2} years the overload is {n:100} kilowatts for {n:3} hours. That is {n:300} kilowatt hours, the whole battery. In {n:3} years it is {n:120} kilowatts and {n:360} kilowatt hours, and that is too much.'),
    B('Hij koopt zo’n {n:2} jaar; dan gaat de trafo alsnog naar {n:630} kilovoltampère. Flex koopt tijd.',
      'It buys about {n:2} years; then the transformer still goes to {n:630} kilovolt amperes. Flex buys time.'),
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
