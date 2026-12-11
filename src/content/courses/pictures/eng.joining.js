// Pictures of the Joining module (film split pilot, 11 Dec 2026): the two spot-welding lessons that lost their
// film and became text lessons. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the
// text of the lesson that shows it (tests/picture.test.js). Four static structures: the three steps of reading a
// peel button, a table of what a peel test and an ultrasonic check show for a good and a suspect weld, the weld lobe
// from its minimum to expulsion, and a table of the lobe with and without zinc.
const L = (en, nl) => ({ en, nl });

export default {
  // spotquality: measuring the button of a peel test
  'eng.joining.spotquality.button': {
    kind: 'flow',
    steps: [
      { label: L('Measure the largest and smallest diameter', 'Je meet de grootste en de kleinste diameter'), note: L('at right angles', 'haaks op elkaar') },
      { label: L('average them', 'neemt het gemiddelde') },
      { label: L('The requirement is 4√t', 'De eis is 4√t') },
    ],
  },

  // spotquality: what the peel test and the ultrasonic check show
  'eng.joining.spotquality.checks': {
    kind: 'table',
    head: [L('Check', 'Controle'), L('Good weld', 'Goed punt'), L('Suspect', 'Verdacht')],
    rows: [
      [L('Peel test', 'Peeltest'), L('a button out of the sheet', 'knoop uit de plaat'), L('interfacial fracture', 'grensvlakbreuk')],
      [L('Ultrasonic', 'Ultrasoon'), L('echoes at the spacing of the whole stack', 'echo’s op de afstand van het hele pakket'), L('echoes at the spacing of the top sheet', 'echo’s op de afstand van de bovenste plaat')],
    ],
  },

  // spotlobe: the lobe from its bottom to its top
  'eng.joining.spotlobe.window': {
    kind: 'flow',
    steps: [
      { label: L('the current at which the nugget just reaches minimum size', 'de stroom waarbij de lens net de minimummaat haalt'), note: L('at the bottom', 'onderkant') },
      { label: L('its width in kA is your margin', 'de breedte in kA is je marge'), note: L('the weld lobe', 'het lasvenster') },
      { label: L('the current at which expulsion starts', 'de stroom waarbij uitspatten begint'), note: L('at the top', 'bovenkant') },
    ],
  },

  // spotlobe: zinc narrows the lobe
  'eng.joining.spotlobe.zinc': {
    kind: 'table',
    head: [L('Stack-up', 'Plaatcombinatie'), L('Without zinc', 'Zonder zinklaag'), L('Galvanised DP600', 'Verzinkt DP600')],
    rows: [
      [L('Weld lobe', 'Lasvenster'), L('6.9 to 9.1 kA', '6,9 tot 9,1 kA'), L('7.6 to 9.0 kA', '7,6 tot 9,0 kA')],
    ],
  },
};
