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
};
