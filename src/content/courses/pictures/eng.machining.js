// Pictures of the Machining module (film split, 11 Dec 2026): the lessons of this module that lost their film and became
// text lessons. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that
// shows it (tests/picture.test.js). Static structures only.
const L = (en, nl) => ({ en, nl });

export default {
  // holequality: the same shifted hole as a distance and as a position
  'eng.machining.holequality.position': {
    kind: 'table',
    head: [L('Hole', 'Gat'), L('Distance', 'Afstand'), L('Position', 'Positie')],
    rows: [
      [L('0.03 and 0.04 mm', '0,03 en 0,04 mm'), L('0.05 mm', '0,05 mm'), L('0.10', '0,10')],
      [L('0.06 mm', '0,06 mm'), L('0.06 mm', '0,06 mm'), L('0.12', '0,12')],
    ],
  },

  // holequality: what shifts the position of a hole
  'eng.machining.holequality.causes': {
    kind: 'tree',
    root: { label: L('shifted position', 'verschoven positie'), children: [
      { label: L('a drill that wanders without spotting', 'een boor die zonder aanboren wegloopt') },
      { label: L('a big overhang', 'een grote uitsteeklengte') },
      { label: L('a fixture that does not locate well', 'een mal die niet goed positioneert') },
      { label: L('a wrong offset', 'een verkeerde offset') },
      { label: L('a machine warming up', 'een machine die opwarmt') },
    ] },
  },

  // toolbasics: the ISO code CNMG 120408 read letter by letter
  'eng.machining.toolbasics.code': {
    kind: 'table',
    head: [L('ISO insert code', 'ISO-code'), L('CNMG 120408', 'CNMG 120408')],
    rows: [
      [L('C', 'C'), L('the shape', 'de vorm')],
      [L('N', 'N'), L('no clearance angle under the edge', 'geen vrijloophoek onder de snijkant')],
      [L('M', 'M'), L('the tolerance class', 'de tolerantieklasse')],
      [L('G', 'G'), L('a hole for clamping', 'een gat om te klemmen')],
      [L('12', '12'), L('the edge length', 'de snijkantlengte')],
      [L('04', '04'), L('the thickness', 'de dikte')],
      [L('08', '08'), L('the nose radius', 'de hoekradius')],
    ],
  },

  // toolbasics: the ISO material groups and their colours
  'eng.machining.toolbasics.groups': {
    kind: 'table',
    head: [L('Material group', 'Materiaalgroep'), L('Colour', 'Kleur'), L('Material', 'Materiaal')],
    rows: [
      [L('P', 'P'), L('blue', 'blauw'), L('steel', 'staal')],
      [L('M', 'M'), L('yellow', 'geel'), L('stainless steel', 'roestvast staal')],
      [L('K', 'K'), L('red', 'rood'), L('cast iron', 'gietijzer')],
      [L('N', 'N'), L('green', 'groen'), L('aluminium and other non-ferrous metals', 'aluminium en andere non-ferrometalen')],
      [L('S', 'S'), L('brown', 'bruin'), L('heat-resistant alloys and titanium', 'hittebestendige legeringen en titaan')],
      [L('H', 'H'), L('grey', 'grijs'), L('hardened steel', 'gehard staal')],
    ],
  },

  // toollife: what a change of speed does to the tool life (n = 0.25)
  'eng.machining.toollife.speed': {
    kind: 'table',
    head: [L('Speed', 'Snelheid'), L('Tool life', 'Standtijd')],
    rows: [
      [L('Raise the speed 25 %', 'Zet de snelheid 25 % hoger'), L('0.41 × T1', '0,41 × T1')],
      [L('slow down 20 %', '20 % langzamer'), L('more than doubles', 'verdubbelt ruim')],
    ],
  },

  // toollife: tool management in three steps
  'eng.machining.toollife.management': {
    kind: 'flow',
    steps: [
      { label: L('a counter per tool in the control', 'een teller per gereedschap in de besturing') },
      { label: L('a sister tool', 'een zustergereedschap') },
      { label: L('tool monitoring', 'gereedschapsbewaking') },
    ],
  },

  // toolcost: the three pieces of the cost per part and what faster cutting does to each
  'eng.machining.toolcost.pieces': {
    kind: 'table',
    head: [L('Piece', 'Deel'), L('Faster cutting', 'Sneller snijden')],
    rows: [
      [L('Machine time', 'Machinetijd'), L('shrinks', 'kleiner')],
      [L('Tool changes', 'Wissels'), L('grows', 'groter')],
      [L('Tool cost', 'Gereedschap'), L('grows', 'groter')],
    ],
  },

  // toolcost: the two levers on the economic tool life
  'eng.machining.toolcost.levers': {
    kind: 'table',
    head: [L('Levers', 'Hefbomen'), L('Economic tool life', 'Economische standtijd'), L('So', 'Dus')],
    rows: [
      [L('A shorter change time', 'Een kortere wisseltijd'), L('shorter', 'korter'), L('cut faster', 'sneller snijden')],
      [L('An expensive tool', 'Duur gereedschap'), L('longer', 'langer'), L('slower and gentler', 'rustiger lopen')],
    ],
  },
};
