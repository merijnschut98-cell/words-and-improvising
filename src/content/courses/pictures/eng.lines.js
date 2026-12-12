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
    // the long Dutch terms sit in the wide column, so they are never broken at 360 px
    head: [L('when', 'als'), L('Collaborative', 'Collaboratief')],
    rows: [
      [L('when someone enters', 'als iemand binnenkomt'), L('a monitored stop', 'een bewaakte stop')],
      [L('a scanner slows the robot as people come closer', 'een scanner de robot afremt als mensen dichterbij komen'), L('speed and separation monitoring', 'snelheids- en afstandsbewaking')],
      [L('contact is allowed but kept below limits per body region', 'contact mag maar onder grenzen per lichaamsdeel'), L('power and force limiting', 'kracht- en vermogensbegrenzing')],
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

  // sensors: what each sensor sees
  'eng.lines.sensors.table': {
    kind: 'table',
    head: [L('Sensor', 'Sensor'), L('Sees', 'Ziet')],
    rows: [
      [L('inductive sensor', 'inductieve sensor'), L('only metal', 'alleen metaal')],
      [L('capacitive sensor', 'capacitieve sensor'), L('plastic, wood or liquid', 'kunststof, hout of vloeistof')],
      [L('photoelectric sensor', 'foto-elektrische sensor'), L('light', 'licht')],
      [L('camera', 'camera'), L('presence, position, colour and codes', 'aanwezigheid, positie, kleur en codes')],
    ],
  },

  // sensors: proving a sensor with reference parts
  'eng.lines.sensors.validate': {
    kind: 'flow',
    steps: [
      { label: L('Build reference parts', 'Maak referentiedelen') },
      { label: L('Run each one many times', 'Laat elk referentiedeel vaak langskomen') },
      { label: L('every bad part is rejected and every good one accepted', 'elk fout deel wordt afgekeurd en elk goed deel goedgekeurd') },
      { label: L('the control plan', 'het control plan') },
    ],
  },

  // detection: the order of preference
  'eng.lines.detection.order': {
    kind: 'flow',
    steps: [
      { label: L('make the mistake impossible', 'maak de vergissing onmogelijk') },
      { label: L('detect it at the station and stop', 'detecteer hem op het station en stop') },
      { label: L('detect it later', 'detecteer hem later') },
      { label: L('inspect last', 'met het oog keuren') },
    ],
  },

  // detection: the reaction plan when a check fails
  'eng.lines.detection.reaction': {
    kind: 'flow',
    steps: [
      { label: L('stop', 'stoppen') },
      { label: L('repair the check and verify it again', 'de check repareren en opnieuw verifiëren') },
      { label: L('contain everything made since the last successful check', 'alles blokkeren (containment) wat sinds de laatste goede check is gemaakt') },
    ],
  },

  // variants: running in batches against running mixed
  'eng.lines.variants.ways': {
    kind: 'table',
    head: [L('In batches', 'In series'), L('mixed', 'gemengd')],
    rows: [
      [L('a run of one variant', 'een tijd lang één variant'), L('no switch at all', 'zonder omschakelen')],
      [L('then a switch to the next', 'dan omschakelen naar de volgende'), L('only works when the stations need no new parts or settings per variant', 'alleen als de stations per variant geen andere onderdelen of instellingen nodig hebben')],
    ],
  },

  // variants: four switches against two on the worked example
  'eng.lines.variants.batches': {
    kind: 'table',
    head: [L('4 times per shift', '4 keer per dienst'), L('2 switches per shift', '2 keer omstellen per dienst')],
    rows: [
      [L('80 minutes without output', '80 minuten zonder output'), L('the loss is 40 minutes', 'het verlies 40 minuten')],
      [L('340 machines', '340 machines'), L('the output 380', 'de output 380')],
    ],
  },

  // safety: the order of measures, and the three questions that set the performance level
  'eng.lines.safety.order': {
    kind: 'flow',
    steps: [
      { label: L('design the hazard away', 'het gevaar wegontwerpen') },
      { label: L('guard it', 'afschermen') },
      { label: L('warn and instruct', 'waarschuwen en instrueren') },
    ],
  },
  'eng.lines.safety.level': {
    kind: 'flow',
    steps: [
      { label: L('how severe is the injury', 'hoe ernstig is het letsel') },
      { label: L('how often is someone exposed', 'hoe vaak loopt iemand het risico') },
      { label: L('can they get out of the way', 'kan hij nog wegkomen') },
      { label: L('performance level', 'performance level') },
    ],
  },

  // stoppages: the same stops in a Pareto chart twice, and the daily routine at the line
  'eng.lines.stoppages.pareto': {
    kind: 'table',
    head: [L('By count', 'Op aantal'), L('By lost minutes', 'Op verloren minuten')],
    rows: [
      [L('micro-stops', 'microstops'), L('the long breakdowns', 'de lange storingen')],
    ],
  },
  'eng.lines.stoppages.routine': {
    kind: 'flow',
    steps: [
      { label: L('looks at yesterday’s top stops', 'bekijkt de topstops van gisteren') },
      { label: L('gives each one an owner', 'geeft elke stop een eigenaar') },
      { label: L('checks the Pareto again after a fix', 'checkt het pareto-diagram opnieuw na een verbetering') },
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
