// Pictures of the Moulding module (film split, 11 Dec 2026): lessons that lost their film and became text lessons.
// Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Machine family: the four press checks, press A against press B, the three press types
// and the energy example in steps. Defects family: how the pattern of a defect points at its cause, three defects
// that show their cause in their shape, a defect solved for good and the 2 x 2 DOE. Setting family: the process window, the cushion clue, the three core studies and the viscosity
// table, the three validation steps and the control limits. Moulds family: the two levels of mould maintenance, internal and external setup, the steps of
// a new mould and the SPI classes. Materials family: the four common plastics, the dryer example, the residual moisture limits and the moisture example.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // clamp: the four checks before a mould goes on a press
  'eng.moulding.clamp.checks': {
    kind: 'table',
    head: [L('Check', 'Check'), L('Rule of thumb', 'Vuistregel')],
    rows: [
      [L('Clamp force', 'Sluitkracht'), L('0.3 to 0.6 tonne per cm²', '0,3 tot 0,6 ton per cm²')],
      [L('Shot volume', 'Shotvolume'), L('20 to 80%', '20 tot 80%')],
      [L('physical fit', 'inbouw'), L('between the tie bars', 'tussen de geleidekolommen')],
      [L('Opening stroke', 'Openingsslag'), L('twice the part’s depth', 'twee keer de diepte van het product')],
    ],
  },

  // clamp: the example, press A against press B
  'eng.moulding.clamp.presses': {
    kind: 'table',
    head: [L('Check', 'Check'), L('Press A', 'Pers A'), L('Press B', 'Pers B')],
    rows: [
      [L('Clamp force', 'Sluitkracht'), L('200 tonnes', '200 ton'), L('250 tonnes', '250 ton')],
      [L('maximum shot volume', 'maximaal shotvolume'), L('120 cm³', '120 cm³'), L('250 cm³', '250 cm³')],
      [L('Barrel utilisation', 'Cilinderbenutting'), L('83%', '83%'), L('40%', '40%')],
    ],
  },

  // electric: the three press types
  'eng.moulding.electric.types': {
    kind: 'table',
    head: [L('Press', 'Pers'), L('Movement', 'beweging')],
    rows: [
      [L('Hydraulic press', 'hydraulische pers'), L('a pump, valves and cylinders', 'een pomp, kleppen en cilinders')],
      [L('All-electric press', 'Volelektrische pers'), L('a servo motor', 'per as een servomotor')],
      [L('Hybrid machine', 'Hybride machine'), L('an electric screw with a hydraulic clamp', 'elektrische schroef met een hydraulische sluiting')],
    ],
  },

  // electric: the energy example in steps
  'eng.moulding.electric.payback': {
    kind: 'flow',
    steps: [
      { label: L('0.3 kWh per kg × 180,000 kg = 54,000 kWh', '0,3 kWh per kg × 180.000 kg = 54.000 kWh') },
      { label: L('× €0.20 = €10,800 a year', '× € 0,20 = € 10.800 per jaar') },
      { label: L('40,000 / 10,800 ≈ 3.7 years', '40.000 / 10.800 ≈ 3,7 jaar') },
    ],
  },

  // diagnose: what the pattern of the defect points at
  'eng.moulding.diagnose.pattern': {
    kind: 'table',
    head: [L('Which cavity', 'welke holte'), L('Points at', 'wijst naar')],
    rows: [
      [L('One cavity', 'Eén holte'), L('the mould', 'de matrijs')],
      [L('All cavities', 'Alle holtes'), L('the process or the material', 'het proces of het materiaal')],
      [L('Now and then', 'Af en toe'), L('something unstable', 'iets instabiels')],
    ],
  },

  // diagnose: defects that show their cause in their shape
  'eng.moulding.diagnose.shape': {
    kind: 'table',
    head: [L('Defect', 'Fout'), L('Means', 'betekent')],
    rows: [
      [L('Jetting', 'Jetting'), L('a snake-like line near the gate', 'een slangetje bij het aanspuitpunt')],
      [L('Sink', 'Inzakplek'), L('holding pressure does not reach that far', 'de nadruk daar niet meer komt')],
      [L('Burn marks', 'Brandplekken'), L('the air there has nowhere to go', 'de lucht kan daar nergens heen')],
    ],
  },

  // defectdata: a defect solved for good
  'eng.moulding.defectdata.solved': {
    kind: 'flow',
    steps: [
      { label: L('the root cause proven with data', 'de grondoorzaak bewezen met data') },
      { label: L('the process window around it known', 'het procesvenster eromheen bekend') },
      { label: L('monitoring that catches the defect', 'bewaking die de fout vangt') },
    ],
  },

  // defectdata: the 2 x 2 DOE, sink depth (tone: the deeper the sink, the higher)
  'eng.moulding.defectdata.doe': {
    kind: 'grid',
    cols: [L('Short time', 'Korte tijd'), L('Long time', 'Lange tijd')],
    rows: [L('Low pressure', 'Lage druk'), L('High pressure', 'Hoge druk')],
    cells: [
      [L('40 µm', '40 µm'), L('24 µm', '24 µm')],
      [L('30 µm', '30 µm'), L('10 µm', '10 µm')],
    ],
    tone: [[3, 1], [2, 0]],
  },

  // process: a wide and a narrow process window
  'eng.moulding.process.window': {
    kind: 'table',
    head: [L('window', 'venster'), L('means', 'betekent')],
    rows: [
      [L('A wide window', 'breed venster'), L('robust', 'robuust')],
      [L('A narrow window', 'smal venster'), L('small variations give scrap', 'kleine schommelingen al afkeur geven')],
    ],
  },

  // process: the clue of a leaking check ring
  'eng.moulding.process.cushion': {
    kind: 'flow',
    steps: [
      { label: L('If the cushion jumps around', 'Springt het restkussen heen en weer'), note: L('the few millimetres of melt left in front of the screw', 'de paar millimeter smelt die na het inspuiten vóór de schroef overblijft') },
      { label: L('the check ring leaks', 'lekt de terugslagring') },
    ],
  },

  // scientific: the three core studies and what each one sets
  'eng.moulding.scientific.studies': {
    kind: 'table',
    head: [L('study', 'studie'), L('for', 'voor')],
    rows: [
      [L('viscosity curve', 'viscositeitscurve'), L('injection speed', 'inspuitsnelheid')],
      [L('pressure drop study', 'drukvalstudie'), L('the pressure reserve', 'de drukreserve')],
      [L('gate freeze study', 'gate-freeze'), L('holding time', 'nadruktijd')],
    ],
  },

  // scientific: the viscosity curve of the example
  'eng.moulding.scientific.viscosity': {
    kind: 'table',
    head: [L('speed', 'snelheid'), L('Relative viscosity', 'relatieve viscositeit')],
    rows: [
      [L('40 mm/s', '40 mm/s'), L('1,280 bar·s', '1.280 bar·s')],
      [L('80 mm/s', '80 mm/s'), L('880 bar·s', '880 bar·s')],
      [L('120 mm/s', '120 mm/s'), L('825 bar·s', '825 bar·s')],
    ],
  },

  // validation: the three steps
  'eng.moulding.validation.steps': {
    kind: 'flow',
    steps: [
      { label: L('IQ, installation qualification', 'IQ, installatiekwalificatie') },
      { label: L('OQ, operational qualification', 'OQ, operationele kwalificatie') },
      { label: L('PQ, performance qualification', 'PQ, prestatiekwalificatie') },
    ],
  },

  // validation: control limits against the OQ limits
  'eng.moulding.validation.limits': {
    kind: 'table',
    head: [L('limits', 'grenzen'), L('weight', 'gewicht')],
    rows: [
      [L('Control limits', 'Regelgrenzen'), L('4.802 to 4.838 g', '4,802 tot 4,838 g')],
      [L('OQ limits', 'OQ-grenzen'), L('4.780 and 4.860 g', '4,780 en 4,860 g')],
    ],
  },

  // mouldcare: the two levels of maintenance
  'eng.moulding.mouldcare.levels': {
    kind: 'table',
    head: [L('levels', 'niveaus'), L('maintenance', 'onderhoud')],
    rows: [
      [L('short checks in the press', 'korte controles in de pers'), L('every shift or day', 'elke dienst of dag')],
      [L('full preventive maintenance', 'het volledige preventieve onderhoud'), L('in the toolroom at the shot interval', 'in de gereedschapmakerij op het shotinterval')],
    ],
  },

  // mouldcare: internal and external setup
  'eng.moulding.mouldcare.setup': {
    kind: 'table',
    head: [L('setup', 'omstellen'), L('SMED', 'SMED')],
    rows: [
      [L('Internal setup', 'Intern omstellen'), L('while the press is stopped', 'als de pers stilstaat')],
      [L('External setup', 'Extern omstellen'), L('while the previous order still runs', 'terwijl de vorige order nog loopt')],
    ],
  },

  // newmould: the steps of a new mould
  'eng.moulding.newmould.steps': {
    kind: 'flow',
    steps: [
      { label: L('a design review of the part', 'een ontwerpreview van het product') },
      { label: L('quotes and mould design', 'offertes en matrijsontwerp') },
      { label: L('steel ordering and machining', 'staal bestellen en bewerken') },
      { label: L('the first trials', 'de eerste proeven') },
      { label: L('corrections', 'correcties') },
      { label: L('release by the customer', 'vrijgave door de klant') },
    ],
  },

  // newmould: the SPI classes and their expected life
  'eng.moulding.newmould.spi': {
    kind: 'table',
    head: [L('SPI class', 'SPI-klasse'), L('life', 'levensduur')],
    rows: [
      [L('Class 101', 'Klasse 101'), L('a million cycles or more', 'een miljoen cycli of meer')],
      [L('Class 102', 'Klasse 102'), L('up to a million', 'tot een miljoen')],
      [L('Class 103', 'Klasse 103'), L('under 500,000', 'onder de 500.000')],
      [L('Class 104', 'Klasse 104'), L('under 100,000', 'onder de 100.000')],
      [L('Class 105', 'Klasse 105'), L('a prototype mould of about 500 cycles', 'een prototypematrijs van zo’n 500 cycli')],
    ],
  },

  // materials: the four common plastics and what they make
  'eng.moulding.materials.plastics': {
    kind: 'table',
    head: [L('plastic', 'kunststof'), L('parts', 'delen')],
    rows: [
      [L('PP', 'PP'), L('caps, crates, car interiors', 'doppen, kratten, auto-interieurs')],
      [L('ABS', 'ABS'), L('housings', 'behuizingen')],
      [L('PA', 'PA'), L('parts under the bonnet', 'delen onder de motorkap')],
      [L('PC', 'PC'), L('lenses and covers', 'lenzen en kappen')],
    ],
  },

  // materials: the dryer example in steps
  'eng.moulding.materials.dryer': {
    kind: 'flow',
    steps: [
      { label: L('4 × 12 = 48 kg', '4 × 12 = 48 kg') },
      { label: L('The night shift lets it run low', 'De nachtdienst laat hem leeg lopen') },
      { label: L('20 / 12 ≈ 1.7 hours', '20 / 12 ≈ 1,7 uur') },
    ],
  },

  // drying: the residual moisture limits
  'eng.moulding.drying.limits': {
    kind: 'table',
    head: [L('plastic', 'kunststof'), L('residual moisture', 'restvocht')],
    rows: [
      [L('PC', 'PC'), L('at most 0.02%', 'maximaal 0,02%')],
      [L('PET', 'PET'), L('at most 0.005%', 'maximaal 0,005%')],
      [L('PA', 'PA'), L('from about 0.03 to 0.15%', 'van zo’n 0,03 tot 0,15%')],
    ],
  },

  // drying: the moisture example in steps
  'eng.moulding.drying.sample': {
    kind: 'flow',
    steps: [
      { label: L('20.000 − 19.994 = 0.006 g', '20,000 − 19,994 = 0,006 g') },
      { label: L('0.006 / 20 = 0.03%', '0,006 / 20 = 0,03%') },
      { label: L('above the 0.02% limit', 'boven de grens van 0,02%') },
    ],
  },
};

// One casing rule for every picture: a table's headings and its first column, and each step of a flow, start with a capital.
const up = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === 'string' ? v.charAt(0).toUpperCase() + v.slice(1) : v])) : x);
const tidy = (pic) => {
  if (pic.kind === 'table') return { ...pic, head: pic.head.map(up), rows: pic.rows.map(([first, ...rest]) => [up(first), ...rest]) };
  if (pic.kind === 'flow') return { ...pic, steps: pic.steps.map((st) => (st.label ? { ...st, label: up(st.label) } : up(st))) };
  return pic;
};
export default Object.fromEntries(Object.entries(PICTURES).map(([id, pic]) => [id, tidy(pic)]));
