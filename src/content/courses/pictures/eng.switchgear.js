// Pictures of the Switchgear and protection module (film split, 11 Dec 2026): the lesson on the installations lost its film
// and became a text lesson. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the
// lesson that shows it (tests/picture.test.js). Design family: air against gas insulation, and what an RMU holds.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // installations, part fields: air-insulated against gas-insulated switchgear
  'eng.switchgear.installations.airgas': {
    kind: 'table',
    head: [L('Switchgear', 'Installatie'), L('Live parts in', 'Spanningvoerende delen in'), L('Which makes it', 'Daardoor')],
    rows: [
      [L('air-insulated switchgear (AIS)', 'luchtgeïsoleerde installaties (AIS)'), L('air', 'lucht'), L('large', 'groot')],
      [L('gas-insulated switchgear (GIS)', 'gasgeïsoleerde installaties (GIS)'), L('a sealed tank filled with SF6', 'een gesloten tank met SF6'), L('much more compact', 'veel compacter')],
    ],
  },

  // installations, part rmu: the three panels of a ring main unit
  'eng.switchgear.installations.rmu': {
    kind: 'tree',
    root: { label: L('RMU', 'RMU'), children: [
      { label: L('two cable panels for the ring', 'twee kabelvelden voor de ring') },
      { label: L('one transformer panel', 'één transformatorveld') },
    ] },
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
