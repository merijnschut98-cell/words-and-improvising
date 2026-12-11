// Pictures of the SPC module (film split, 11 Dec 2026): the lesson that lost its film and became a text lesson. Plain data,
// drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that shows it
// (tests/picture.test.js). Charts: which control chart for which data, and what mixing cavities in one subgroup does.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // charts: the chart for the data
  'eng.spc.charts.choice': {
    kind: 'table',
    head: [L('Data', 'Data'), L('Chart', 'Kaart')],
    rows: [
      [L('subgroups of 2 to 9 parts', 'subgroepen van 2 tot 9'), L('X-bar and R', 'X-gemiddelde en R')],
      [L('about 10 or more', 'ongeveer 10 of meer'), L('X-bar and S', 'X-gemiddelde en S')],
      [L('the fraction defective', 'de fractie afkeur'), L('p chart', 'p-kaart')],
      [L('the number defective', 'het aantal afgekeurde stuks'), L('np chart', 'np-kaart')],
      [L('units are the same size', 'eenheden even groot'), L('c chart', 'c-kaart')],
      [L('unit size varies', 'de grootte varieert'), L('u chart', 'u-kaart')],
    ],
  },

  // charts: the mould with four cavities, from the mistake to the fix
  'eng.spc.charts.cavity': {
    kind: 'flow',
    steps: [
      { label: L('the subgroup mixes four cavities', 'de subgroep mengt vier holtes') },
      { label: L('the range measures the difference between cavities', 'de range meet het verschil tussen de holtes') },
      { label: L('chart per cavity', 'een kaart per holte') },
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
