// Dev tool, not shipped. The old scenes and narration of the film of the family eng.gridbasics.path before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const LEV = 'eng.gridbasics.levels';
export const PATH = 'eng.gridbasics.path';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: LEV, level: 1, still: 0.9, title: { nl: 'Waarom hoogspanning', en: 'Why high voltage' },
      beats: [
        B('Een lijn op masten brengt de stroom van ver naar het onderstation.', 'A line on towers brings power from far away to the substation.', { cues: ['tower', 'yard'] }),
        B('Vermogen = spanning × stroom. Het verlies in de kabel groeit met het kwadraat van de stroom.', 'Power = voltage × current. The loss in a cable grows with the square of the current.', { cues: ['loss'] }),
        B('{n:10} keer de spanning: {n:10} keer minder stroom, {n:100} keer minder verlies.', '{n:10} times the voltage: {n:10} times less current, {n:100} times less loss.', { cues: ['loss'] }),
        B('Voorbeeld: een windpark van {n:100} MW. Op {n:10} kV is dat zo’n {n:5800} A, op {n:150} kV zo’n {n:385} A.', 'Example: a {n:100} MW wind farm. At {n:10} kV that is about {n:5800} A, at {n:150} kV about {n:385} A.', { cues: [] }),
        B('{n:15} keer minder stroom, zo’n {n:225} keer minder verlies. Ver weg hoog, dichtbij omlaag.', '{n:15} times less current, about {n:225} times less loss. High over distance, down near the user.', { cues: ['tower'] }),
      ],
    },
    {
      id: 's2', lesson: LEV, level: 1, still: 0.9, title: { nl: 'De spanningsniveaus', en: 'The voltage levels' },
      beats: [
        B('Bovenaan extra hoogspanning: {n:380} en {n:220} kV.', 'At the top extra-high voltage: {n:380} and {n:220} kV.', { cues: ['ehs'] }),
        B('{t:Hoogspanning}: {n:150} en {n:110} kV, zoals deze lijn.', '{t:High voltage}: {n:150} and {n:110} kV, like this line.', { cue: { Hoogspanning: 'hs' }, cues: ['tower'] }),
        B('{t:TenneT}, eigendom van de Staat, beheert alles van {n:110} kV en hoger.', '{t:TenneT}, owned by the State, runs everything from {n:110} kV up.', { cue: { TenneT: 'tso' }, cues: ['tower'] }),
        B('Daaronder de regionale netbeheerders. Soms eerst tussenspanning: zo’n {n:50} of {n:25} kV.', 'Below that the regional operators. Sometimes an intermediate voltage first: about {n:50} or {n:25} kV.', { cues: ['ts'] }),
      ],
    },
    {
      id: 's3', lesson: LEV, level: 1, still: 0.9, title: { nl: 'Midden- en laagspanning', en: 'Medium and low voltage' },
      beats: [
        B('{t:Middenspanning}: meestal {n:10} tot {n:20} kV, van het onderstation naar de netstations.', '{t:Medium voltage}: mostly {n:10} to {n:20} kV, from the substation to the distribution substations.', { cue: { Middenspanning: 'feeder' }, cues: ['ms'] }),
        B('Grote klanten, zoals fabrieken en kassen, hangen direct aan middenspanning.', 'Large customers, such as factories and greenhouses, connect straight to medium voltage.', { cues: ['feeder'] }),
        B('{t:Laagspanning}: {n:400}/{n:230} V, de straatkabels en de huisaansluiting.', '{t:Low voltage}: {n:400}/{n:230} V, the street cables and the house connection.', { cue: { Laagspanning: 'cable' }, cues: ['houses'] }),
        B('Het windpark: op een {n:150} kV-station van TenneT. Een losse windturbine: op middenspanning.', 'The wind farm: on a TenneT {n:150} kV station. A single wind turbine: on medium voltage.', { cues: ['conn'] }),
      ],
    },
    {
      id: 's4', lesson: LEV, level: 1, still: 0.9, title: { nl: 'Wie beheert wat', en: 'Who runs what' },
      beats: [
        B('De {t:Regionale netbeheerder|regionale netbeheerder} bezit en beheert het MS- en LS-net: Enexis, Liander, Stedin en kleinere.', 'The regional operator, the {t:DSO}, owns and runs the MV and LV grid: Enexis, Liander, Stedin and others.', { cue: { 'Regionale netbeheerder': 'dso' }, cues: ['feeder', 'station', 'cable'] }),
        B('Elk heeft een monopolie in zijn eigen gebied.', 'Each has a monopoly in its own area.', { cues: ['dso'] }),
        B('In het onderstation de grens: TenneT de HS-kant, de regionale netbeheerder de MS-kant en de kabels.', 'In the substation the boundary: TenneT the HV side, the DSO the MV side and the cables.', { cues: ['dso'] }),
        B('Loopt een project vast? Vraag: zit de grens aan de HS- of de MS-kant, en wie moet in actie komen?', 'Project stuck? Ask: is the limit on the HV or the MV side, and who must act?', { cues: [] }),
      ],
    },
    {
      id: 's5', lesson: PATH, level: 2, still: 0.9, title: { nl: 'Het onderstation', en: 'The substation' },
      beats: [
        B('Het {t:Onderstation|onderstation}: een omheind terrein met grote transformatoren.', 'The {t:Substation|substation}: a fenced yard with big transformers.', { cue: { Onderstation: 'yard' }, cues: ['t1', 't2'] }),
        B('Hier twee van {n:150} naar {n:10} kV. Elders komt ook {n:110} kV binnen, of gaat {n:20} kV uit.', 'Here two from {n:150} to {n:10} kV. Elsewhere {n:110} kV comes in, or {n:20} kV goes out.', { cues: ['t1', 't2'] }),
        B('De MS-rail (busbar): een dikke koperen staaf. Alle MS-kabels vertrekken daarvandaan.', 'The MV busbar: a thick copper bar. Every MV cable leaves from it.', { cues: ['rail', 'swg'] }),
        B('Hier komen het landelijke en het regionale net samen: TenneT de HS-kant, de netbeheerder de MS-kant.', 'Here the national and the regional grid meet: TenneT the HV side, the DSO the MV side.', { cues: ['t1', 't2', 'tower'] }),
        B('Hier ligt vaak de capaciteit voor een hele stad of regio vast.', 'The capacity for a whole city or region is often fixed here.', { cues: ['t1', 't2'] }),
      ],
    },
    {
      id: 's6', lesson: PATH, level: 2, still: 0.9, title: { nl: 'De ring en het openpunt', en: 'The ring and its open point' },
      beats: [
        B('Een {n:10} kV-kabel vertrekt in een ring langs {n:12} netstations, en komt terug.', 'A {n:10} kV cable leaves in a ring past {n:12} distribution substations, and comes back.', { cues: ['ring', 'feeder'] }),
        B('Eén schakelaar staat open: het {t:Normaal openpunt|normaal openpunt}. Elke helft krijgt van één kant stroom.', 'One switch stays open: the {t:Normally open point|normally open point}. Each half is fed from one side.', { cue: { 'Normaal openpunt': 'nop' } }),
        B('Een gesloten ring vraagt een veel ingewikkelder beveiliging (protection) om fouten te vinden.', 'A closed ring needs far more complex protection to find faults.', { cues: ['ring'] }),
        B('Fout tussen netstation {n:6} en {n:7}: de schakelaars aan beide kanten gaan open.', 'A fault between station {n:6} and {n:7}: the switches at both ends are opened.', { cues: [] }),
        B('Dan het normaal openpunt dicht: netstation {n:7} krijgt weer stroom van de andere kant.', 'Then the normally open point is closed: station {n:7} is fed again from the other side.', { cues: ['nop'] }),
      ],
    },
    {
      id: 's7', lesson: PATH, level: 2, still: 0.9, title: { nl: 'In het netstation', en: 'Inside the distribution substation' },
      beats: [
        B('Het {t:Netstation|netstation}, of wijktrafo: het stenen huisje of de groene kast in je straat.', 'The {t:Distribution substation|distribution substation}: the small brick building or green cabinet in your street.', { cue: { Netstation: 'station' } }),
        B('De MS-installatie (switchgear): de schakelaars voor de ring.', 'The MV switchgear: the switches for the ring.', { cues: ['rmu'] }),
        B('De transformator: {n:10} kV naar {n:400} V, hier {n:400} kVA. Meestal {n:400} of {n:630} kVA.', 'The transformer: {n:10} kV to {n:400} V, here {n:400} kVA. Mostly {n:400} or {n:630} kVA.', { cues: ['trafo'] }),
        B('Het LS-rek: een zekering per uitgaande straatkabel. Hier zes.', 'The LV rack: a fuse for each outgoing street cable. Here six.', { cues: ['rack'] }),
        B('In kantoren en bij grote klanten staat de MS-apparatuur vaak in een aparte {t:MS-ruimte|MS-ruimte}.', 'In offices and at large customers the MV equipment is often in a separate {t:MV room|MV room}.', { cue: { 'MS-ruimte': 'msr' } }),
      ],
    },
    {
      id: 's8', lesson: PATH, level: 2, still: 0.9, title: { nl: 'Tot en met de meter', en: 'Up to the meter' },
      beats: [
        B('LS-kabels lopen door de straten, elk voor tientallen woningen. Deze voedt er {n:35}.', 'LV cables run down the streets, each for dozens of homes. This one feeds {n:35}.', { cues: ['cable', 'houses'] }),
        B('Elk huis heeft een aansluitkabel tot de {t:Hoofdzekering|hoofdzekering}: hier {n:3} × {n:25} A.', 'Each home has a connection cable up to the {t:Main fuse|main fuse}: here {n:3} × {n:25} A.', { cue: { Hoofdzekering: 'meter' }, cues: ['fuse'] }),
        B('Daarna de meter. Tot en met de meter is alles van de netbeheerder, daarna van de eigenaar.', 'Then the meter. Up to and including the meter it is the grid operator’s, after it the owner’s.', { cues: ['meter'] }),
      ],
    },
    {
      id: 's9', lesson: PATH, level: 2, still: 0.9, title: { nl: 'Wat je in het veld ziet', en: 'What you see in the field' },
      beats: [
        B('Vaak wordt het openpunt nog met de hand geschakeld: eerst rijdt een monteur naar het station.', 'The open point is often still switched by hand: a fitter drives to the station first.', { cues: ['station'] }),
        B('Nieuwere stations: afstandsbediening en kortsluitverklikkers (fault passage indicators).', 'Newer stations: remote control and fault passage indicators.', { cues: ['rmu'] }),
        B('Daarom duurt herstel in het ene gebied {n:30} minuten en in het andere {n:2} uur.', 'That is why restoring takes {n:30} minutes in one area and {n:2} hours in another.', { cues: [] }),
        B('Vraag dus: waar zit het openpunt, en kunnen we het op afstand schakelen?', 'So ask: where is the open point, and can we switch it remotely?', { cues: [] }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 why high voltage
    B('Waarom komt de stroom op zo’n hoge spanning binnen?',
      'Why does power arrive at such a high voltage?'),
    B('Vermogen is spanning maal stroom, en de warmte die een kabel verliest, groeit met het kwadraat van de stroom.',
      'Power is voltage times current, and the heat a cable loses grows with the square of the current.'),
    B('{n:10} keer de spanning geeft voor hetzelfde vermogen {n:10} keer minder stroom, en {n:100} keer minder verlies.',
      '{n:10} times the voltage gives the same power with {n:10} times less current, and {n:100} times less loss.'),
    B('Een windpark levert {n:100} megawatt. Op {n:10} kilovolt is dat zo’n {n:5800} ampère, veel te veel voor een normale kabel. Op {n:150} kilovolt zo’n {n:385}.',
      'A wind farm delivers {n:100} megawatts. At {n:10} kilovolts that is about {n:5800} amps, far too much for a normal cable. At {n:150} kilovolts about {n:385}.'),
    B('{n:15} keer minder stroom, en zo’n {n:225} keer minder verlies. Daarom gaat vermogen ver op heel hoge spanning, en zetten transformatoren het pas dicht bij de gebruiker omlaag.',
      '{n:15} times less current, about {n:225} times less loss. So power travels far at very high voltage, and transformers step it down only near the user.'),
  ],
  [ // s2 the levels
    B('Van boven naar beneden: eerst extra hoogspanning, {n:380} en {n:220} kilovolt.',
      'From the top down: first extra-high voltage, {n:380} and {n:220} kilovolts.'),
    B('Dan {t:Hoogspanning|hoogspanning}: {n:150} en {n:110} kilovolt, zoals deze lijn.',
      'Then {t:High voltage|high voltage}: {n:150} and {n:110} kilovolts, like this line.'),
    B('Beide beheert {t:TenneT}, de landelijke netbeheerder, eigendom van de Staat.',
      'Both are run by {t:TenneT}, the national transmission operator, owned by the state.'),
    B('Daaronder nemen de regionale netbeheerders het over, in sommige regio’s eerst met een tussenspanning van zo’n {n:50} of {n:25} kilovolt.',
      'Below that the regional operators take over, in some regions first with an intermediate voltage of about {n:50} or {n:25} kilovolts.'),
  ],
  [ // s3 MV and LV
    B('{t:Middenspanning|Middenspanning} is meestal {n:10} tot {n:20} kilovolt: van het onderstation naar de netstations in de straten.',
      '{t:Medium voltage|Medium voltage} is mostly {n:10} to {n:20} kilovolts: from the substation to the distribution substations in the streets.'),
    B('Grote klanten, zoals fabrieken en kassen, hangen er rechtstreeks aan.',
      'Large customers, such as factories and greenhouses, connect to it directly.'),
    B('{t:Laagspanning|Laagspanning} is {n:400} volt tussen de fasen en {n:230} naar de nul: de kabels in de straat en de huisaansluiting. Bijna elke woning en elk klein bedrijf hangt daaraan.',
      '{t:Low voltage|Low voltage} is {n:400} volts between phases and {n:230} to neutral: the street cables and the house connection. Nearly every home and small business is on it.'),
    B('Het windpark komt dus op een station van {n:150} kilovolt van TenneT; een losse windturbine of een klein zonnepark op het middenspanningsnet.',
      'So the wind farm connects to a TenneT {n:150} kilovolt station; a single turbine or small solar park to the medium-voltage grid.'),
  ],
  [ // s4 who runs what, and the boundary in the substation
    B('Het net op middenspanning en laagspanning is van de {t:Regionale netbeheerder|regionale netbeheerder}, die het ook beheert: Enexis, Liander en Stedin, plus kleinere zoals Westland Infra, Coteq en Rendo.',
      'The medium- and low-voltage grid is owned and run by the regional operator, the {t:DSO}: Enexis, Liander, Stedin, and smaller ones such as Westland Infra, Coteq and Rendo.'),
    B('Elk heeft een monopolie in zijn eigen gebied. Enexis in grote delen van het noorden, oosten en zuiden. Liander vooral in Gelderland, Noord-Holland, Flevoland en Friesland. Stedin vooral in Zuid-Holland, Utrecht en Zeeland.',
      'Each has a monopoly in its own area. Enexis in large parts of the north, east and south. Liander mainly in Gelderland, North Holland, Flevoland and Friesland. Stedin mainly in South Holland, Utrecht and Zeeland.'),
    B('Met TenneT komt de netbeheerder samen in het onderstation: TenneT heeft de kant van de hoogspanning, de netbeheerder die van de middenspanning en de uitgaande kabels. Wie de transformator daartussen bezit, verschilt per station.',
      'TenneT and the regional operator meet in the substation. TenneT runs the high-voltage side, the operator the medium-voltage side and the outgoing cables. Who owns the transformer in between differs per station.'),
    B('Loopt een project vast, vraag dan: zit de grens bij TenneT of bij ons, en wie moet in actie komen?',
      'When a project stalls, ask: is the limit on TenneT’s side or ours, and who must act?'),
  ],
  [ // s5 the substation
    B('Eerst het onderstation. TenneT levert {n:150} kilovolt aan het {t:Onderstation|onderstation}, een omheind terrein met grote transformatoren.',
      'First the substation. TenneT delivers {n:150} kilovolts to the {t:Substation|substation}, a fenced yard with big transformers.'),
    B('Hier staan er twee, van {n:150} naar {n:10} kilovolt. Elders komt er ook {n:110} kilovolt binnen, of gaat er {n:20} uit.',
      'Here there are two, from {n:150} to {n:10} kilovolts. Elsewhere {n:110} kilovolts may come in, or {n:20} go out.'),
    B('Ze voeden de MS-rail, een dikke koperen staaf op {n:10} kilovolt. Alle kabels sluiten daarop aan en vertrekken alle kanten op.',
      'They feed the MV busbar, a thick copper bar at {n:10} kilovolts. Every cable connects to it and leaves in every direction.'),
    B('Hier komen het landelijke en het regionale net samen.',
      'Here the national and the regional grid meet.'),
    B('En hier ligt vaak de capaciteit voor een hele stad of regio vast.',
      'And the capacity of a whole city or region is often fixed here.'),
  ],
  [ // s6 the ring
    B('Kabels op middenspanning liggen in ringen. Deze kabel van {n:10} kilovolt gaat langs {n:12} netstations en terug naar het onderstation.',
      'Medium-voltage cables lie in rings. This {n:10} kilovolt cable runs past {n:12} distribution substations and back to the substation.'),
    B('De ring wordt op één punt open bedreven, het {t:Normaal openpunt|normaal openpunt}. Dat is de schakelaar in een MS-ring die openstaat. Je sluit hem om een deel van de andere kant te voeden, en zo krijgt elke helft van één kant stroom.',
      'The ring is run open at one point, the {t:Normally open point|normally open point}. That is the switch in an MV ring that is kept open. You close it to feed a section from the other side, and so each half is fed from one side.'),
    B('Een gesloten ring zou een veel ingewikkelder beveiliging vragen om een fout te vinden.',
      'A closed ring would need far more complex protection to find a fault.'),
    B('Valt de kabel tussen netstation {n:6} en {n:7} uit, dan schakelt het onderstation die helft af. De bedrijfsvoerders openen de schakelaars aan beide kanten van het kapotte stuk.',
      'If the cable fails between station {n:6} and {n:7}, the substation trips that half. The operators open the switches at both ends of the broken section.'),
    B('Dan sluiten ze het normaal openpunt, en krijgt netstation {n:7} weer stroom van de andere kant. Zo hebben de meeste klanten weer stroom terwijl de kabel gerepareerd wordt.',
      'Then they close the normally open point, and station {n:7} is fed again from the other side. So most customers have power back while the cable is repaired.'),
  ],
  [ // s7 inside the netstation
    B('Dit is netstation {n:7}. Een {t:Netstation|netstation}, ook wel wijktrafo of trafohuisje, is het stenen gebouwtje of de groene kast in je straat.',
      'This is station {n:7}. A {t:Distribution substation|distribution substation} is the small brick building or the green cabinet in your street.'),
    B('Binnen eerst de schakelinstallatie voor de ring, die hier binnenkomt en doorgaat.',
      'Inside, first the switchgear for the ring, which comes in here and goes on.'),
    B('Dan de transformator, van {n:10} kilovolt naar {n:400} volt, hier {n:400} kilovoltampère. Meestal is die {n:400} of {n:630} kilovoltampère, bij oudere {n:250} en bij sommige nieuwe {n:1000}.',
      'Then the transformer, from {n:10} kilovolts to {n:400} volts, here {n:400} kilovolt amperes. Mostly it is {n:400} or {n:630} kilovolt amperes, with older ones {n:250} and some new ones {n:1000}.'),
    B('Dan het laagspanningsrek, met een zekering per kabel die de straat in gaat. Hier zijn dat er zes.',
      'Then the low-voltage rack, with a fuse for each outgoing street cable. Here there are six.'),
    B('Bij kantoren en grote klanten staat de middenspanningsapparatuur vaak in een aparte {t:MS-ruimte|MS-ruimte}.',
      'In offices and at large customers the medium-voltage equipment is often in a separate {t:MV room|MV room}.'),
  ],
  [ // s8 up to the meter
    B('Kabels op laagspanning lopen door de straten, elk voor tientallen woningen. Deze voedt er {n:35}.',
      'Low-voltage cables run down the streets, each for dozens of homes. This one feeds {n:35}.'),
    B('Naar elk huis loopt een aansluitkabel tot aan de {t:Hoofdzekering|hoofdzekering}, de zekering die de hele aansluiting beveiligt. Hier is dat {n:3} keer {n:25} ampère.',
      'A connection cable runs to each home up to the {t:Main fuse|main fuse}, the fuse that protects the whole connection. Here that is {n:3} times {n:25} amps.'),
    B('Daarna de meter in de meterkast. Tot en met de meter is alles van de netbeheerder, daarna van de eigenaar.',
      'Then the meter in the meter cupboard. Up to and including the meter it is the grid operator’s; after it, the owner’s.'),
  ],
  [ // s9 the field
    B('In het veld wordt het openpunt vaak nog met de hand geschakeld, en dan rijdt een monteur eerst naar het station.',
      'In the field the open point is often still switched by hand, and then a fitter first drives to the station.'),
    B('Nieuwere stations krijgen afstandsbediening en kortsluitverklikkers. Dat zijn kastjes die laten zien langs welk stuk de foutstroom ging.',
      'Newer stations get remote control and fault passage indicators. Those are boxes that show which section the fault current passed.'),
    B('Daarom duurt herstel in het ene gebied {n:30} minuten en in het andere {n:2} uur.',
      'That is why restoring power takes {n:30} minutes in one area and {n:2} hours in another.'),
    B('Vraag dus waar het openpunt zit, en of we het op afstand kunnen schakelen.',
      'So ask where the open point is, and whether we can switch it remotely.'),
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
