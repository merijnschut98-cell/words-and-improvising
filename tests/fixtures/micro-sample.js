// A fake split lesson for the micro-lesson tests (design 2026-12-10, section 8).
// No real content: one module 'eng.sample' with one lesson in four parts, valid in
// both languages, plus helpers to build broken copies for the validator tests.
export const LESSON_ID = 'eng.sample.grid';
export const PART_IDS = ['push', 'kwh', 'phases', 'peak'];

export const SAMPLE_META = {
  id: 'eng.sample', subject: 'eng', track: 'grid', level: 1,
  title: { en: 'Sample', nl: 'Voorbeeld' }, blurb: { en: 'A sample.', nl: 'Een voorbeeld.' },
  lessons: [LESSON_ID],
  questions: { [LESSON_ID]: 5 },
  parts: { [LESSON_ID]: PART_IDS },
};

const COPY = {
  en: {
    title: 'The sample lesson', gist: 'A part is one point you can finish in a minute or two.',
    pre: { q: 'Which unit measures power?', options: ['Watt', 'Joule', 'Ohm', 'Henry'], answer: 'Watt', why: 'Power is measured in watts.' },
    t1: 'Voltage is the push and current is the flow.', t2: 'Energy is power times time.', t3: 'The grid carries energy over long distances.',
    t4: 'Three phases carry more power through the same wires.',
    example: { kind: 'worked', text: 'A family cooks at six in the evening and the load peaks.' },
    said: 'Power is a rate and energy is an amount.',
    r0: { q: 'What is voltage?', options: ['The push', 'The flow', 'The wire', 'The time'], answer: 'The push', why: 'Voltage is the push.' },
    r1: { q: 'Which of these are units of energy?', kind: 'all', options: ['kWh', 'Joule', 'Watt', 'Ampere'], answers: ['kWh', 'Joule'], why: 'kWh and joule are energy; watt is power.' },
    r2: { q: 'Put the grid levels in order from the power station to the socket.', kind: 'order', items: ['Power station', 'Transmission', 'Distribution', 'Socket'], why: 'Power flows from the station down to the socket.' },
    r3: { q: 'Match the unit to what it measures.', kind: 'match', pairs: [['Watt', 'Power'], ['kWh', 'Energy'], ['Volt', 'Push']], why: 'Each unit measures one thing.' },
    r4: { q: 'Why is the evening a peak?', options: ['Everyone is home', 'The sun is out', 'The wires shrink', 'Prices drop'], answer: 'Everyone is home', why: 'Cooking and charging overlap.' },
    c0: { q: 'What is the best first question about a slow connection?', kind: 'best', options: ['What limits it', 'Who pays', 'What colour', 'How old'], answer: 'What limits it', close: 'Who pays', why: 'Start with the limit.' },
    c1: { q: 'Complete the line.', kind: 'gap', text: 'Power is measured in ___.', accept: ['watt'], choices: ['watt', 'joule', 'ohm', 'henry'], why: 'Watt.' },
    situation: { scene: 'A colleague asks why the grid is full.', ask: 'Explain it in two sentences.', model: 'Peak demand meets limited capacity.', rubric: ['Names the peak', 'Names the limit', 'Plain words'] },
    sayIt: 'Explain the difference between power and energy.',
    terms: [{ term: 'Voltage', def: 'The electrical push.' }, { term: 'Phase', def: 'One of the alternating currents.' }],
    titles: ['Push', 'kW and kWh', 'Phases', 'The peak'],
  },
  nl: {
    title: 'De voorbeeldles', gist: 'Een deel is één punt dat je in een minuut of twee afrondt.',
    pre: { q: 'Welke eenheid meet vermogen?', options: ['Watt', 'Joule', 'Ohm', 'Henry'], answer: 'Watt', why: 'Vermogen meet je in watt.' },
    t1: 'Spanning is de duw en stroom is de stroming.', t2: 'Energie is vermogen maal tijd.', t3: 'Het net draagt energie over lange afstanden.',
    t4: 'Drie fasen dragen meer vermogen door dezelfde draden.',
    example: { kind: 'worked', text: 'Een gezin kookt om zes uur en de belasting piekt.' },
    said: 'Vermogen is een tempo en energie is een hoeveelheid.',
    r0: { q: 'Wat is spanning?', options: ['De duw', 'De stroming', 'De draad', 'De tijd'], answer: 'De duw', why: 'Spanning is de duw.' },
    r1: { q: 'Welke van deze zijn eenheden van energie?', kind: 'all', options: ['kWh', 'Joule', 'Watt', 'Ampère'], answers: ['kWh', 'Joule'], why: 'kWh en joule zijn energie; watt is vermogen.' },
    r2: { q: 'Zet de netniveaus op volgorde van de centrale naar het stopcontact.', kind: 'order', items: ['Centrale', 'Transport', 'Distributie', 'Stopcontact'], why: 'Stroom gaat van de centrale naar het stopcontact.' },
    r3: { q: 'Koppel de eenheid aan wat ze meet.', kind: 'match', pairs: [['Watt', 'Vermogen'], ['kWh', 'Energie'], ['Volt', 'Duw']], why: 'Elke eenheid meet één ding.' },
    r4: { q: 'Waarom is de avond een piek?', options: ['Iedereen is thuis', 'De zon schijnt', 'De draden krimpen', 'De prijzen dalen'], answer: 'Iedereen is thuis', why: 'Koken en laden vallen samen.' },
    c0: { q: 'Wat is de beste eerste vraag bij een trage aansluiting?', kind: 'best', options: ['Wat beperkt het', 'Wie betaalt', 'Welke kleur', 'Hoe oud'], answer: 'Wat beperkt het', close: 'Wie betaalt', why: 'Begin bij de beperking.' },
    c1: { q: 'Maak de zin af.', kind: 'gap', text: 'Vermogen meet je in ___.', accept: ['watt'], choices: ['watt', 'joule', 'ohm', 'henry'], why: 'Watt.' },
    situation: { scene: 'Een collega vraagt waarom het net vol is.', ask: 'Leg het uit in twee zinnen.', model: 'De piekvraag botst op beperkte capaciteit.', rubric: ['Noemt de piek', 'Noemt de beperking', 'Gewone woorden'] },
    sayIt: 'Leg het verschil tussen vermogen en energie uit.',
    terms: [{ term: 'Spanning', def: 'De elektrische duw.' }, { term: 'Fase', def: 'Een van de wisselstromen.' }],
    titles: ['De duw', 'kW en kWh', 'Fasen', 'De piek'],
  },
};

// The lesson in one language. `edit(lesson)` may change the copy before it is returned.
export function sampleLesson(lang, edit = null) {
  const c = structuredClone(COPY[lang]); // a fresh copy each time, so one test's edit never leaks into the next
  const lesson = {
    id: LESSON_ID, title: c.title, gist: c.gist, pre: [c.pre],
    parts: [
      { id: 'push', title: c.titles[0], teach: [c.t1], ask: ['r0', 'c0'] },
      { id: 'kwh', title: c.titles[1], teach: [c.t2, c.t3], ask: ['r1', 'r4'] },
      { id: 'phases', title: c.titles[2], teach: [c.t4], ask: ['r2', 'c1'] },
      { id: 'peak', title: c.titles[3], example: c.example, ask: ['r3'] },
    ],
    said: c.said,
    recall: [c.r0, c.r1, c.r2, c.r3, c.r4],
    practice: [c.c0, c.c1],
    situation: c.situation, sayIt: c.sayIt, terms: c.terms,
  };
  if (edit) edit(lesson);
  return lesson;
}

export const sampleModule = (lang, edit = null) => ({ lessons: [sampleLesson(lang, edit)] });
