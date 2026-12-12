// Pictures of the Quality module (film split, 11 Dec 2026): the lesson that lost its film and became a text lesson.
// Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Tolerance: the two kinds of tolerance as limits, and what a nonconforming part costs at each step.
// The SPC module (eng.spc) keeps its pictures in pictures/eng.spc.js.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // tolerance: the limits of an equal and an unequal tolerance
  'eng.quality.tolerance.limits': {
    kind: 'table',
    head: [L('Nominal', 'Nominale maat'), L('Lower spec limit', 'Ondergrens'), L('Upper spec limit', 'Bovengrens')],
    rows: [
      [L('Ø20 ±0.05', 'Ø20 ±0,05'), L('19.95', '19,95'), L('20.05', '20,05')],
      [L('Ø12 +0.018/0', 'Ø12 +0,018/0'), L('12.000', '12,000'), L('12.018', '12,018')],
    ],
  },

  // tolerance: the 1-10-100 rule, what the same fault costs at each step
  'eng.quality.tolerance.cost': {
    kind: 'flow',
    steps: [
      { label: L('€1 at the machine', '€1 bij de machine') },
      { label: L('€10 at assembly', '€10 bij de assemblage') },
      { label: L('€100 at the customer', '€100 bij de klant') },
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
