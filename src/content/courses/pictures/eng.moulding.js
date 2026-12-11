// Pictures of the Moulding module (film split, 11 Dec 2026): lessons that lost their film and became text lessons.
// Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Machine family: the four press checks, press A against press B, the three press types
// and the energy example in steps.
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
};
