// Pictures of the Joining module (film split pilot, 11 Dec 2026): the two spot-welding lessons that lost their
// film and became text lessons. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the
// text of the lesson that shows it (tests/picture.test.js). Three static structures: the three steps of reading a
// peel button, a table of what a peel test and an ultrasonic check show for a good and a suspect weld, and a grid of the weld lobe by current with and without zinc.
// Film split of the bolting family (11 Dec 2026): a table of the property classes and a table of the tightening factor per method.
// Film split of the bonding family (11 Dec 2026): a table of the two fracture types of a pulled lap joint and the four questions a manager asks.
// Film split of the production family (11 Dec 2026): a table of the four parts of the cost of a metre of weld and a table of the execution class against the ISO 3834 part.
const L = (en, nl) => ({ en, nl });

export default {
  // spotquality: measuring the button of a peel test
  'eng.joining.spotquality.button': {
    kind: 'flow',
    steps: [
      { label: L('Measure the largest and smallest diameter', 'Meet de grootste en de kleinste diameter'), note: L('at right angles', 'haaks op elkaar') },
      { label: L('Take the average', 'Neem het gemiddelde') },
      { label: L('Compare it with the requirement', 'Vergelijk dat met de eis') },
    ],
  },

  // spotquality: what the peel test and the ultrasonic check show
  'eng.joining.spotquality.checks': {
    kind: 'table',
    head: [L('Check', 'Controle'), L('Good weld', 'Goed punt'), L('Suspect', 'Verdacht')],
    rows: [
      [L('Peel test', 'Peeltest'), L('a button out of the sheet', 'knoop uit de plaat'), L('breaks through the weld plane', 'breekt door het lasvlak')],
      [L('Ultrasonic', 'Ultrasoon'), L('echoes at the spacing of the whole stack', 'echo’s op de afstand van het hele pakket'), L('echoes at the spacing of the top sheet', 'echo’s op de afstand van de bovenste plaat')],
    ],
  },

  // spotlobe: the lobe by current, without and with zinc (tone 0 too small, 1 inside the lobe, 3 expulsion)
  'eng.joining.spotlobe.zinc': {
    kind: 'grid',
    cols: [L('Without zinc', 'Zonder zinklaag'), L('Galvanised DP600', 'Verzinkt DP600')],
    rows: [L('6.9', '6,9'), L('7.6', '7,6'), L('8.7 kA', '8,7 kA'), L('9.0', '9,0'), L('9.1', '9,1')],
    cells: [
      [L('weld lobe', 'lasvenster'), L('too small', 'te klein')],
      [L('weld lobe', 'lasvenster'), L('weld lobe', 'lasvenster')],
      [L('weld lobe', 'lasvenster'), L('weld lobe', 'lasvenster')],
      [L('weld lobe', 'lasvenster'), L('expulsion', 'uitspatten')],
      [L('expulsion', 'uitspatten'), L('expulsion', 'uitspatten')],
    ],
    tone: [[1, 0], [1, 1], [1, 1], [1, 3], [3, 3]],
    yTitle: L('kA', 'kA'),
  },

  // bolts: what the property class says
  'eng.joining.bolts.classes': {
    kind: 'table',
    head: [L('Class', 'Klasse'), L('Tensile strength', 'Treksterkte'), L('Yield strength', 'Vloeigrens')],
    rows: [
      [L('8.8', '8.8'), L('800 MPa', '800 MPa'), L('640 MPa', '640 MPa')],
      [L('10.9', '10.9'), L('1,000 MPa', '1.000 MPa'), L('900 MPa', '900 MPa')],
    ],
  },

  // tightening: the scatter of each method as a tightening factor (lower is less scatter)
  'eng.joining.tightening.factors': {
    kind: 'table',
    head: [L('Method', 'Methode'), L('Tightening factor', 'Aanhaalfactor')],
    rows: [
      [[L('Torque control', 'Aandraaien op moment'), L('estimated friction', 'geschatte wrijving')], L('1.6 to 2.0', '1,6 tot 2,0')],
      [[L('Torque control', 'Aandraaien op moment'), L('measured friction', 'gemeten wrijving')], L('1.4 to 1.6', '1,4 tot 1,6')],
      [L('Torque-angle', 'Moment-hoek'), L('1.2 to 1.4', '1,2 tot 1,4')],
    ],
  },

  // adhesives: what the fracture surface of a pulled lap joint says
  'eng.joining.adhesives.fracture': {
    kind: 'table',
    head: [L('Failure', 'Breuk'), L('Fracture surface', 'Breukvlak'), L('Means', 'Betekent')],
    rows: [
      [L('Cohesive failure', 'Cohesieve breuk'), L('adhesive on both parts', 'lijm op beide delen'), L('adhesion was good', 'de hechting was goed')],
      [L('Adhesive failure', 'Adhesieve breuk'), L('one bare side', 'één kale kant'), L('adhesion failed', 'de hechting faalde')],
    ],
  },

  // choosejoint: the four questions of a manager
  'eng.joining.choosejoint.questions': {
    kind: 'flow',
    steps: [
      { label: L('which materials touch', 'welke materialen raken elkaar') },
      { label: L('what must come apart', 'wat moet los') },
      { label: L('what does it cost per year', 'wat kost het per jaar') },
      { label: L('how do we check it in series', 'hoe controleren we het in serie') },
    ],
  },

  // arcon: the four parts of the cost of a metre of weld
  'eng.joining.arcon.costparts': {
    kind: 'table',
    head: [L('Part', 'Deel'), L('per metre of weld', 'per meter las')],
    rows: [
      [L('Labour and machine', 'Arbeid en machine'), L('arc time per metre divided by the operating factor, times the hourly rate', 'boogtijd per meter gedeeld door de bedrijfsfactor, maal het uurtarief')],
      [L('Wire', 'Draad'), L('weld metal per metre divided by the deposition efficiency', 'lasmetaal per meter gedeeld door het neersmeltrendement')],
      [L('Gas', 'Gas'), L('litres per minute times minutes of arc time', 'liters per minuut maal minuten boogtijd')],
      [L('Power', 'Stroom'), L('usually the smallest item', 'meestal de kleinste post')],
    ],
  },

  // weldsystem: which ISO 3834 part an execution class asks for
  'eng.joining.weldsystem.classes': {
    kind: 'table',
    head: [L('Execution class', 'Uitvoeringsklasse'), L('ISO 3834', 'ISO 3834')],
    rows: [
      [L('EXC1', 'EXC1'), L('part 4', 'deel 4')],
      [L('EXC2', 'EXC2'), L('part 3', 'deel 3')],
      [L('EXC3 and EXC4', 'EXC3 en EXC4'), L('part 2', 'deel 2')],
    ],
  },
};
