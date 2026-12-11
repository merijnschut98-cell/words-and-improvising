// Pictures of the Moulding module (film split, 11 Dec 2026): lessons that lost their film and became text lessons.
// Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Machine family: the four press checks, press A against press B, the three press types
// and the energy example in steps. Defects family: how the pattern of a defect points at its cause, three defects
// that show their cause in their shape, a defect solved for good and the 2 x 2 DOE. Setting family: the process window, the cushion clue, the three core studies and the viscosity
// table, the three validation steps and the control limits.
const L = (en, nl) => ({ en, nl });

export default {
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
      [L('gate freeze study', 'gate-freeze-studie'), L('holding time', 'nadruktijd')],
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
};
