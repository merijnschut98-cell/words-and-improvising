// Pictures of the Lines and automation module (film split, 11 Dec 2026): lessons that lost their film and became text
// lessons. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that
// shows it (tests/picture.test.js). Design family: Little's check on the worked example and the stops of a model
// against real stops.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // simulation: Little's law as the quick check on the worked example
  'eng.lines.simulation.little': {
    kind: 'flow',
    steps: [
      { label: L('WIP = throughput × lead time', 'onderhanden werk = output × doorlooptijd') },
      { label: L('40 / 112 = 0.36 hour', '40 / 112 = 0,36 uur') },
      { label: L('close to the planned 20 minutes', 'dicht bij de geplande 20 minuten') },
    ],
  },

  // simulation: the stops in the model against real stops
  'eng.lines.simulation.stops': {
    kind: 'table',
    head: [L('The model', 'Het model'), L('Real stops', 'Echte stops')],
    rows: [
      [L('exactly 3 minutes every 2 hours', 'precies 3 minuten per 2 uur'), L('some last 30 seconds, some 20 minutes', 'sommige duren 30 seconden, andere 20 minuten')],
      [L('fixed stops', 'vaste stops'), L('they cluster', 'ze komen in clusters')],
    ],
  },

  // vision: the collaborative modes the film showed in two of its beats
  'eng.lines.vision.modes': {
    kind: 'table',
    head: [L('Collaborative', 'Collaboratief'), L('when', 'als')],
    rows: [
      [L('a monitored stop', 'een bewaakte stop'), L('when someone enters', 'als iemand binnenkomt')],
      [L('speed and separation monitoring', 'snelheids- en afstandsbewaking'), L('a scanner slows the robot as people come closer', 'een scanner de robot afremt als mensen dichterbij komen')],
      [L('power and force limiting', 'kracht- en vermogensbegrenzing'), L('contact is allowed but kept below limits per body region', 'contact mag maar onder grenzen per lichaamsdeel')],
    ],
  },

  // vision: the cobot at half speed against the takt
  'eng.lines.vision.takt': {
    kind: 'flow',
    steps: [
      { label: L('at half speed the motion takes 12 seconds', 'op halve snelheid duurt de beweging 12 seconden') },
      { label: L('12 + 4 = 16 seconds', '12 + 4 = 16 seconden') },
      { label: L('16 seconds against a takt of 14', '16 seconden tegen een takt van 14') },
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
