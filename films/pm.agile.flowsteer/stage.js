// The stage of the film "Sturen op flow / Steering on flow" (lesson pm.agile.flowsteer): the cards of its five scenes
// (an opening and four of the lesson) and the charts along the bottom, appended to the stage library of
// films/pm.agile.forecast (stage-lib.js opens the function and holds the helpers). A pure function of (scene, u). The
// panel carries one card per scene (the promise and the daily steering, the service level expectation and the
// percentile, work item age and the cumulative flow diagram, utilisation, the sorting machine maker's cycle times);
// the strip the chart of the scene: the twenty cycle times from short to long and the 85th percentile, the ages
// against the limit, the cumulative flow diagram, and waiting time against utilisation. The board in the room shows
// work in every column; one item ages in test.
  // s1: the opening: a promise to the customer and steering on it every day
  function s1() {
    const o = { head: [tr('sturen op flow', 'steering on flow'), DIA] };
    o.open = box(54, tr('een belofte, elke dag', 'a promise, every day'), [tr('wat kan de klant', 'what can the customer'), tr('van je verwachten?', 'expect of you?'), [tr('en wanneer grijp je in?', 'and when do you step in?'), 'pm-on']], true);
    return o;
  }
  // s2: the SLE; the percentile; more than an average
  function s2(b, p) {
    const o = { head: ['SLE', DIA] };
    o.sle = box(54, 'service level expectation', [[tr('Kanban Guide:', 'Kanban Guide:'), 'pm-mute'], tr('een tijd met een kans,', 'a time with a chance,'), tr('85% binnen 8 dagen', '85% within 8 days')], b === 0);
    if (b >= 1) o.pct = op(at(b, p, 1), lines(198, [[tr('percentiel: de waarde', 'percentile: the value'), b === 1 ? 'pm-on' : 'pm-big'], [tr('waar een deel van de', 'below which a share of'), ''], [tr('metingen onder valt', 'the measurements falls'), '']]));
    if (b >= 2) o.avg = op(at(b, p, 2), lines(276, [[tr('meer dan gemiddelde', 'tells more than average'), 'pm-on']]));
    return o;
  }
  // s3: work item age; the control chart; the CFD; growing WIP; conservation of flow
  function s3(b, p) {
    const o = { head: [tr('sturen op flow', 'steering on flow'), DIA] };
    const A = page(b, p, 0, 2);
    o.age = op(A, box(54, 'work item age', [[tr('leeftijd: items onderweg', 'age of items under way'), 'pm-mute'], tr('7 van 8 dagen: nu', '7 of 8 days: discuss now,'), tr('bespreken, niet te laat', 'not when it is late')], b === 0));
    if (b >= 1) o.ctrl = op(A * at(b, p, 1), lines(194, [[tr('vroeg signaal, zoals', 'early signal, like a'), 'pm-big'], [tr('een regelkaart: ingrijpen', 'control chart: step in'), ''], [tr('vóór buiten specificatie', 'before out of spec'), '']]));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.cfd = op(B, box(54, tr('cumulatief', 'cumulative flow'), [[tr('stroomdiagram', 'diagram'), 'pm-big'], [tr('per dag, banden per stap', 'per day, a band a step'), 'pm-mute'], tr('dikker = bottleneck', 'thicker = bottleneck')], b === 2));
    if (b >= 3) o.grow = op(B * at(b, p, 3) * (b === 4 ? 1 - span(p, 0, 0.15) : 1), lines(206, [[tr('in en klaar uit elkaar:', 'in and done apart:'), b === 3 ? 'pm-on' : 'pm-big'], [tr('onderhanden werk groeit', 'work in progress grows'), 'pm-mute']]));
    if (b >= 4) o.cons = op(at(b, p, 4, 0.1, 0.3), lines(200, [[tr('behoud van flow: wat', 'conservation of flow:'), 'pm-on'], [tr('begint, komt gemiddeld', 'what starts, finishes'), ''], [tr('ook af; voorwaarde voor', 'on average; a condition'), ''], [tr('de wet van Little', 'for Little’s law'), '']]));
    return o;
  }
  // s4: utilisation and the queueing factor; Reinertsen; 100 %; for you; the experts
  function s4(b, p) {
    const o = { head: [tr('bezettingsgraad', 'utilisation'), DIA] };
    const A = page(b, p, 0, 3);
    o.util = op(A, box(54, tr('bezettingsgraad', 'utilisation'), [[tr('deel van de tijd bezig', 'share of time busy'), 'pm-mute'], tr('wachttijd ~ b / (1 − b)', 'waiting ~ u / (1 − u)'), tr('80% → 4, 90% → 9', '80% → 4, 90% → 9'), tr('95% → 19', '95% → 19')], b === 0));
    if (b >= 1) o.rein = op(A * at(b, p, 1), lines(222, [[tr('één model; de vorm geldt', 'one model; the shape'), 'pm-mute'], [tr('breed (Reinertsen)', 'holds widely (Reinertsen)'), 'pm-big']]));
    if (b >= 2) o.full = op(A * at(b, p, 2), lines(274, [[tr('100%: geen ruimte', '100%: no room'), 'pm-on']]));
    const B = page(b, p, 3, -1);
    if (b >= 3) o.lean = op(B, box(54, tr('voor jou', 'for you'), [tr('reden voor buffers en', 'reason for buffers and'), tr('heijunka: gelijkmatig', 'heijunka: level'), tr('plannen; kenniswerk', 'scheduling; knowledge'), [tr('varieert veel meer', 'work varies far more'), 'pm-mute']], b === 3));
    if (b >= 4) o.exp = op(B * at(b, p, 4), lines(228, [[tr('vraag: onze SLE? hoeveel', 'ask: our SLE? how many'), 'pm-big'], [tr('items boven de helft?', 'items past half of it?'), 'pm-big'], [tr('welke band groeit?', 'which band is growing?'), 'pm-on']]));
    return o;
  }
  // s5: twenty cycle times; the 85th percentile; the 9-day item; the tail
  function s5(b, p) {
    const o = { head: [tr('SLE afspreken', 'agreeing an SLE'), EX] };
    const A = page(b, p, 0, 2);
    o.sort = op(A, lines(70, [[tr('sorteermachines:', 'sorting machines:'), b === 0 ? 'pm-on' : 'pm-big'], [tr('20 cycle times, gem.', '20 cycle times, avg'), ''], [tr('160 / 20 = 8 dagen', '160 / 20 = 8 days'), ''], [tr('maar waar kan de klant', 'what can the customer'), 'pm-mute'], [tr('op rekenen?', 'count on?'), 'pm-mute']]));
    if (b >= 1) o.p85 = op(A * at(b, p, 1), lines(212, [[tr('85% van 20 = 17; 17e: 11', '85% of 20 = 17; 17th: 11'), 'pm-big'], [tr('SLE: 85% binnen 11 dagen', 'SLE: 85% in 11 days'), 'pm-on']]));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.nine = op(B, box(54, tr('9 dagen in testen', '9 days in testing'), [tr('op de machine: bijna 11', 'on the machine: near 11'), tr('vandaag in het overleg:', 'today, team meeting:'), [tr('wat houdt het op? hulp?', 'what holds it? help?'), 'pm-mute']], b === 2));
    if (b >= 3) o.tail = op(B * at(b, p, 3), lines(192, [[tr('staart: 14, 18, 25 dagen', 'tail: 14, 18, 25 days'), 'pm-big'], [tr('gemeen? bijv. wachten op', 'shared? e.g. waiting for'), ''], [tr('een machine om te testen', 'a machine to test on'), ''], [tr('vaak de echte verbetering', 'often the real gain'), 'pm-on']]));
    return o;
  }
  const CARDS = [s1, s2, s3, s4, s5];

  // ---------------------------------------------------------------- the strip
  // s6 and s9: the twenty cycle times from short to long
  const bx = (i) => 54 + i * 27.5;
  const bh = (v) => v * 2.7;
  const BB = 366;
  function barsSvg(labels, hot) {
    return C.CT.map((v, i) => rect(bx(i), BB - bh(v), 20, bh(v), hot(i) ? 'pm-barhot' : 'pm-bar', 2)
      + (labels ? txt(bx(i) + 10, 391, String(v), hot(i) ? 'pm-on' : 'pm-mute', 'middle') : '')).join('') + path(`M44 ${BB}H608`, 'pm-line');
  }
  const p85x = bx(16) + 24;
  const p85 = (lab) => path(`M${f1(p85x)} 298V${BB}`, 'pm-mark') + txt(p85x - 6, 320, lab, 'pm-on', 'end');
  // s7: the ages of the items under way against the 8 days of the SLE
  const AGES = [2, 5, 3, 7, 1, 4];
  function ageSvg(hotAge) {
    const lim = BASE - 8 * 9;
    return AGES.map((v, i) => { const x = 150 + i * 62; const hot = v === 7 && hotAge; return rect(x, BASE - 9 * v, 36, 9 * v, hot ? 'pm-barhot' : 'pm-bar', 2) + (hot ? txt(x + 44, BASE - 9 * v + 20, '7', 'pm-on') : ''); }).join('')
      + path(`M140 ${BASE}H530`, 'pm-line') + path(`M140 ${lim}H530`, 'pm-over') + txt(16, lim + 8, tr('SLE: 8 d', 'SLE: 8 d'), 'pm-on') + txt(16, BASE - 6, tr('leeftijd', 'age'), 'pm-mute');
  }
  // the cumulative flow diagram: arrived, started and done per day, the middle band growing
  const DAYS = 12;
  const cx = (d) => 140 + d * 38;
  const cy = (n) => BASE - n * 2.2;
  const ARR = (d, k) => 4 + d * 3;
  const STA = (d, k) => 2 + d * 2.8;
  const DON = (d, k) => (k ? d * 2.75 : d * (2.4 - d * 0.1));
  function cfdSvg(k, edge) {
    const line = (f) => Array.from({ length: DAYS }, (_, d) => `${f1(cx(d))} ${f1(cy(f(d, k)))}`);
    const band = (f, g, cls) => path(`M${line(f).join('L')}L${line(g).reverse().join('L')}Z`, cls);
    return band(ARR, STA, 'pm-band3') + band(STA, DON, 'pm-band') + path(`M${line(DON).join('L')}L${f1(cx(DAYS - 1))} ${BASE}L${cx(0)} ${BASE}Z`, 'pm-band2')
      + (edge ? path(`M${line(ARR).join('L')}`, 'pm-curve') + path(`M${line(DON).join('L')}`, 'pm-curve') : '')
      + txt(16, 322, tr('in', 'in'), 'pm-mute') + txt(16, BASE - 6, tr('klaar', 'done'), 'pm-mute');
  }
  // s8: waiting against utilisation, u / (1 − u), with 80, 90 and 95 %
  const ux = (u) => 70 + ((u - 0.5) / 0.5) * 520;
  const uy = (f) => 364 - f * 2.8;
  function curveSvg() {
    const pts = [];
    for (let u = 0.5; u <= 0.955; u += 0.015) pts.push(`${f1(ux(u))} ${f1(uy(u / (1 - u)))}`);
    const dot = (u, f, lab, dx) => `<circle class="pm-dot" cx="${f1(ux(u))}" cy="${f1(uy(f))}" r="5"/>` + txt(ux(u) + dx, uy(f) + 8, lab, 'pm-on', dx < 0 ? 'end' : 'start');
    return path(`M${ux(0.5)} 364H${ux(1)}`, 'pm-line') + path(`M${pts.join('L')}`, 'pm-curve')
      + dot(0.8, 4, '4', -10) + dot(0.9, 9, '9', -10) + dot(0.95, 19, '19', -10)
      + txt(ux(0.8), 390, '80%', 'pm-big', 'middle') + txt(ux(0.9), 390, '90%', 'pm-big', 'middle') + txt(ux(0.95) + 8, 390, '95%', 'pm-big', 'start')
      + txt(16, 322, tr('wacht', 'wait'), 'pm-mute');
  }
  function strip(si, b, p) {
    const L = {};
    if (si === 1) {
      L.sSort = op(b === 0 ? span(p, 0.1, 0.5) : 1, barsSvg(false, (i) => b >= 1 && i <= 16));
      if (b >= 1) L.sPct = op(at(b, p, 1, 0.3, 0.6), p85('85%') + (b >= 2 ? path(`M44 ${f1(BB - bh(8))}H608`, 'pm-over') + txt(48, f1(BB - bh(8) - 6), tr('gem.', 'avg'), 'pm-mute') : ''));
    }
    if (si === 2) {
      if (b < 2) L.sAge = op(b === 0 ? span(p, 0.05, 0.3) : 1, ageSvg(true));
      else if (b < 4) L.sCfd = op(b === 2 ? span(p, 0, 0.25) : 1, cfdSvg(false, false));
      if (b === 3) L.sGrow = op(span(p, 0.1, 0.4), cfdSvg(false, true));
      if (b === 4) L.sCons = op(span(p, 0, 0.3), cfdSvg(true, true));
    }
    if (si === 3) {
      if (b < 3) L.sCurve = op(b === 0 ? span(p, 0.05, 0.4) : 1, curveSvg());
      else if (b === 3) L.sLean = op(span(p, 0, 0.25), row([tr('buffers', 'buffers'), 'heijunka']));
      else L.sLean = op(span(p, 0, 0.25), row([tr('plan < 100%', 'plan < 100%'), tr('kleiner werk', 'smaller work')]));
    }
    if (si === 4) {
      L.sBars = barsSvg(true, (i) => (b === 1 && i === 16) || (b === 3 && i >= 17));
      if (b >= 1 && b < 3) L.sP17 = op(at(b, p, 1, 0.3, 0.6), p85(tr('85%: 11', '85%: 11')));
      if (b === 2) L.sNine = op(span(p, 0.1, 0.4), path(`M44 ${f1(BB - bh(11))}H608`, 'pm-over') + path(`M44 ${f1(BB - bh(9))}H${f1(bx(14) + 20)}`, 'pm-mark') + txt(48, f1(BB - bh(11) - 6), tr('SLE 11 · nu 9', 'SLE 11 · now 9'), 'pm-on'));
    }
    return L;
  }

  // ---------------------------------------------------------------- the board's notes
  // to do, under way, test, done; one item ages in test (ages, the sorting machines' example)
  function notes(si, b) {
    const ageing = (si === 2 && b <= 1) || (si === 4 && b === 2);
    return col(0, 3, 'pm-note') + col(1, 3, 'pm-note') + col(2, 2, (r) => (r === 0 && ageing ? (si === 4 ? 'pm-hotnote' : 'pm-old') : 'pm-note')) + col(3, 4, 'pm-note');
  }

  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const o = CARDS[si](b, p);
    set(E.pHead, txt(X0, 38, o.head[0], 'pm-big') + txt(X1, 38, o.head[1], 'pm-mute', 'end'));
    for (const c of C.CUES) set(E[`p_${c}`], o[c] || '');
    const L = strip(si, b, p);
    for (const k of C.SPARTS) set(E[k], L[k] || '');
    set(E.notesIn, notes(si, b));
    set(E.cMarks, '');
  }

  return { render };
})();
