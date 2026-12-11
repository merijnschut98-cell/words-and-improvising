// Pictures of the Maintenance module (film split, 11 Dec 2026): the two lessons that lost their film and became text
// lessons. Plain data, drawn by src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson that
// shows it (tests/picture.test.js). Strategies: the four strategies and when each fits. Failure: the bathtub curve as
// its three stages in age order, and what each Weibull shape asks of you.
const L = (en, nl) => ({ en, nl });

const PICTURES = {
  // strategies: the four strategies side by side
  'eng.maintenance.strategies.four': {
    kind: 'table',
    head: [L('Strategy', 'Strategie'), L('Use', 'Gebruik')],
    rows: [
      [L('Reactive maintenance', 'Correctief onderhoud'), L('failure is cheap, safe', 'uitval goedkoop en veilig is')],
      [L('Preventive maintenance', 'Preventief onderhoud'), L('parts that clearly wear out with use', 'onderdelen die duidelijk slijten door gebruik')],
      [L('Condition-based maintenance', 'Toestandsafhankelijk onderhoud'), L('act when it crosses a threshold', 'over een grenswaarde')],
      [L('Predictive maintenance', 'Predictief onderhoud'), L('critical, expensive assets', 'kritische, dure assets')],
    ],
  },

  // failure: the bathtub curve in age order
  'eng.maintenance.failure.bathtub': {
    kind: 'flow',
    steps: [
      { label: L('Infant mortality', 'Vroege uitval'), note: L('soon after installation', 'kort na montage') },
      { label: L('Random failure', 'Willekeurig falen'), note: L('a long flat period', 'een lange vlakke periode') },
      { label: L('Wear-out', 'Slijtage'), note: L('rising wear-out', 'oplopende slijtage') },
    ],
  },

  // failure: what each Weibull shape asks of you
  'eng.maintenance.failure.beta': {
    kind: 'table',
    head: [L('Pattern', 'Patroon'), L('Weibull β', 'Weibull β'), L('Fix', 'Pak')],
    rows: [
      [L('Early failure', 'Vroege uitval'), L('below 1', 'onder de 1'), L('fix installation and quality', 'pak montage en kwaliteit aan')],
      [L('Random', 'Willekeurig'), L('around 1', 'rond de 1'), L('use condition monitoring', 'gebruik conditiemonitoring')],
      [L('Wear-out', 'Slijtage'), L('above 1', 'boven de 1'), L('time-based replacement makes sense', 'vervangen op tijd heeft zin')],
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
