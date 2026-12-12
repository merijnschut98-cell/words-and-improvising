// The stage of the film "Voorspellen zonder schijnzekerheid / Forecasting without false certainty" (lesson
// pm.agile.forecast): the cards of its five scenes and the charts along the bottom, appended to stage-lib.js (which
// opens the function and holds the helpers). A pure function of (scene, u). The panel carries one card per scene
// (the cone, a probability and a throughput range, the simulation, NoEstimates and Goodhart's law, the go-live
// date); the strip the chart of the scene: the cone and its narrowing, the probability over the end date, the range
// of weeks, the histogram of runs, the steps of NoEstimates and Goodhart, the throughput bars and the share of runs
// done. The board in the room gets its notes, the week strip its marks.
  // s1: the cone; the range at the initial idea; how it narrows
  function s1(b, p) {
    const o = { head: [tr('de kegel', 'the cone'), DIA] };
    o.cone = box(54, tr('onzekerheidskegel', 'cone of uncertainty'), [[tr('Boehm, 1981; later', 'Boehm, 1981; later'), 'pm-mute'], [tr('uitgewerkt: McConnell', 'worked out: McConnell'), 'pm-mute'], tr('hoe vroeger, hoe breder', 'the earlier, the wider')], b === 0);
    if (b >= 1) o.range = op(at(b, p, 1), lines(194, [[tr('eerste idee: 0,25× tot 4×', 'initial idea: 0.25× to 4×'), b === 1 ? 'pm-on' : 'pm-big'], [tr('grotendeels ervarings-', 'largely expert judgement,'), 'pm-mute'], [tr('oordeel, geen harde', 'not hard measurement'), 'pm-mute'], [tr('meting', ''), 'pm-mute']]));
    if (b >= 2) o.narrow = op(page(b, p, 2, -1), card(184, 100, 'pm-hot') + lines(212, [[tr('smalt alleen door', 'narrows only by'), 'pm-on'], [tr('✓ werkende stukken', '✓ working pieces'), 'pm-big'], [tr('✗ alleen tijd', '✗ time on its own'), 'pm-big']], X0 + 4));
    if (b >= 2) o.range = op(b === 2 ? 1 - span(p, 0, 0.15) : 0, o.range);
    return o;
  }
  // s2: a probability, not a date; the sponsor chooses; throughput; the range
  function s2(b, p) {
    const o = { head: [tr('een kans', 'a chance'), DIA] };
    const A = page(b, p, 0, 2);
    o.prob = op(A, box(54, tr('85% kans:', 'an 85% chance:'), [tr('klaar vóór 1 maart', 'done before 1 March'), [tr('geen datum, een kans', 'not a date, a chance'), 'pm-mute']], b === 0));
    if (b >= 1) o.honest = op(A * at(b, p, 1), lines(180, [[tr('eerlijker dan', 'more honest than'), 'pm-big'], [tr('één datum; de opdracht-', 'one date; the sponsor'), ''], [tr('gever kiest zelf hoeveel', 'chooses how much'), ''], [tr('zekerheid hij wil', 'certainty he wants'), '']]));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.tp = op(B, box(54, 'throughput', [tr('items af per week,', 'items finished a week,'), [tr('uit historische data', 'from historical data'), 'pm-mute']], b === 2));
    if (b >= 3) o.calc = op(B * at(b, p, 3), lines(182, [[tr('4 tot 8 per week, 60 open', '4 to 8 a week, 60 open'), 'pm-mute'], [tr('60 / 8 = 7,5 weken', '60 / 8 = 7.5 weeks'), 'pm-big'], [tr('60 / 4 = 15 weken', '60 / 4 = 15 weeks'), 'pm-on']]));
    return o;
  }
  // s3: the simulation; reading off 50 and 85 %; Vacanti and Magennis
  function s3(b, p) {
    const o = { head: ['Monte Carlo', DIA] };
    o.mc = box(54, tr('maakt het preciezer:', 'makes it more precise:'), [tr('trek weken uit de', 'draw weeks from the'), tr('historie: 5, 7, 4, 6 …', 'history: 5, 7, 4, 6 …'), tr('tel op tot 60 af', 'add up to 60 done')], b === 0);
    if (b >= 1) o.read = op(at(b, p, 1), lines(208, [[tr('duizenden einddata:', 'thousands of end dates:'), 'pm-mute'], [tr('50% klaar na … weken', '50% done after … weeks'), 'pm-big'], [tr('85% klaar na … weken', '85% done after … weeks'), 'pm-on']]));
    if (b >= 2) {
      const f = span(p, 0.02, 0.2);
      o.mc = op(1 - f, o.mc);
      o.read = op(1 - f, o.read);
      o.vac = op(f, box(54, tr('Daniel Vacanti en', 'Daniel Vacanti and'), [tr('Troy Magennis: populair', 'Troy Magennis: popular'), tr('in agile teams', 'in agile teams'), [tr('werkt alleen als de', 'only works if the way'), 'pm-mute'], [tr('manier van werken', 'of working stays'), 'pm-mute'], [tr('ongeveer gelijk blijft', 'roughly the same'), 'pm-mute']], true));
    }
    return o;
  }
  // s4: NoEstimates; critics; Goodhart; serving the measure; for you; the questions
  function s4(b, p) {
    const o = { head: ['NoEstimates', DIA] };
    const A = page(b, p, 0, 2);
    o.noest = op(A, box(54, tr('beweging, rond 2012', 'a movement, ~2012'), [tr('niet elk item schatten,', 'don’t estimate each item,'), tr('werk klein knippen,', 'cut work small,'), tr('voorspellen met aantal', 'forecast with the count')], b === 0));
    if (b >= 1) o.critic = op(A * at(b, p, 1), lines(210, [[tr('critici: investeren', 'critics: investing'), 'pm-big'], [tr('vraagt om een grootte', 'needs a size'), 'pm-mute']]));
    const B = page(b, p, 2, 4);
    if (b >= 2) o.good = op(B, box(54, tr('wet van Goodhart', 'Goodhart’s law'), [[tr('terugkerend probleem:', 'a recurring problem:'), 'pm-mute'], tr('maat wordt doel → geen', 'measure becomes target'), tr('goede maat meer', '→ no good measure')], b === 2));
    if (b >= 3) o.serve = op(B * at(b, p, 3), lines(204, [[tr('velocity of punten', 'velocity or points'), 'pm-big'], [tr('als doel: men bedient', 'as a target: people'), ''], [tr('de maat, niet het werk', 'serve the measure'), 'pm-on']]));
    const Cc = page(b, p, 4, -1);
    if (b >= 4) o.you = op(Cc, box(54, tr('voor jou', 'for you'), [tr('bandbreedtes uit eigen', 'ranges from the team’s'), [tr('teamdata, geen gevoel', 'own data, not a feeling'), 'pm-mute']], b === 4));
    if (b >= 5) o.askf = op(Cc * at(b, p, 5), lines(182, [[tr('op welke data?', 'what data?'), 'pm-big'], [tr('hoeveel % zekerheid?', 'what % of certainty?'), 'pm-big'], [tr('backlog +20%: en dan?', 'backlog +20%: then?'), 'pm-big'], [tr('wanneer bijwerken?', 'when do we update?'), 'pm-on']]));
    return o;
  }
  // s5: the packaging-film maker: 48 items; ten weeks; the simulation; the sum; the slowest week; the advice; what to add
  function s5(b, p) {
    const o = { head: [tr('livegangdatum', 'go-live date'), EX] };
    const A = page(b, p, 0, 3);
    o.film = op(A, lines(70, [[tr('verpakkingsfolie: oud', 'packaging film: old'), b === 0 ? 'pm-on' : 'pm-big'], [tr('labelsysteem vervangen', 'labelling system out'), 'pm-mute'], [tr('48 items, klein: elk', '48 small items, each'), ''], [tr('een paar dagen werk', 'a few days of work'), '']]));
    if (b >= 1) o.hist = op(A * at(b, p, 1), lines(184, [[tr('10 weken: samen 50,', '10 weeks: total 50,'), b === 1 ? 'pm-on' : 'pm-big'], [tr('gemiddeld 5 per week', 'average 5 a week'), 'pm-mute']]));
    if (b >= 2) o.sim = op(A * at(b, p, 2), lines(250, [[tr('10.000 runs, zie strook', '10,000 runs, see below'), 'pm-on']]));
    const B = page(b, p, 3, 6);
    if (b >= 3) o.sum = op(B, box(54, tr('48 / 5 = 9,6 → ±10 wk', '48 / 5 = 9.6 → ~10 wk'), [[tr('klopt: de meeste runs', 'matches: most runs'), 'pm-mute'], [tr('klaar in week 10', 'done in week 10'), 'pm-mute']], b === 3));
    if (b >= 4) o.slow = op(B * at(b, p, 4), lines(178, [[tr('traagst: 48 / 3 = 16 wk', 'slowest: 48 / 3 = 16 wk'), 'pm-big'], [tr('elke week zo traag:', 'every week that slow:'), 'pm-mute'], [tr('onwaarschijnlijk', 'unlikely'), 'pm-mute']]));
    if (b >= 5) o.advise = op(B * at(b, p, 5), lines(264, [[tr('85% zeker: 11 weken', '85% sure: 11 weeks'), 'pm-on']]));
    if (b >= 6) o.add = op(page(b, p, 6, -1), box(54, tr('zeg erbij', 'add'), [tr('10 weken historie: weinig,', '10 weeks history: little,'), [tr('spreiding wellicht groter', 'spread probably wider'), 'pm-mute'], tr('geldt voor 48 items:', 'holds for 48 items:'), tr('groeit de lijst, schuift', 'list grows, date moves'), tr('de datum; elke week bij,', 'update every week, see'), tr('verschuiving vroeg zien', 'a shift early')], true));
    return o;
  }
  const CARDS = [s1, s2, s3, s4, s5];

  // ---------------------------------------------------------------- the strip
  // s1: the cone, 4× above and 0.25× below at the left, 1× at the right
  const CONE = { x0: 112, x1: 580, mid: 345, half: 41 };
  const coneH = (x) => CONE.half * Math.pow(1 - (x - CONE.x0) / (CONE.x1 - CONE.x0), 1.3);
  function coneSvg() {
    const top = [];
    const bot = [];
    for (let i = 0; i <= 24; i++) { const x = lerp(CONE.x0, CONE.x1, i / 24); top.push(`${f1(x)} ${f1(CONE.mid - coneH(x))}`); bot.push(`${f1(x)} ${f1(CONE.mid + coneH(x))}`); }
    return path(`M${top.join('L')}L${bot.reverse().join('L')}Z`, 'pm-band')
      + path(`M${CONE.x0} ${CONE.mid}H${CONE.x1}`, 'pm-line')
      + txt(18, 320, '4×', 'pm-big') + txt(18, 386, tr('0,25×', '0.25×'), 'pm-big') + txt(588, 352, '1×', 'pm-big');
  }
  // the narrowing in steps: only where a working piece is delivered (✓)
  function narrowSvg(t) {
    const drops = [210, 330, 450];
    let top = `M${CONE.x0} ${f1(CONE.mid - CONE.half)}`;
    let bot = `M${CONE.x0} ${f1(CONE.mid + CONE.half)}`;
    let marks = '';
    drops.forEach((x, i) => {
      if (t < (i + 1) / 4) return;
      const h0 = i === 0 ? CONE.half : coneH(drops[i - 1]);
      top += `H${x}V${f1(CONE.mid - coneH(x))}`;
      bot += `H${x}V${f1(CONE.mid + coneH(x))}`;
      marks += txt(x + 4, f1(CONE.mid - h0 + 18), '✓', 'pm-on');
    });
    return path(top, 'pm-curve') + path(bot, 'pm-curve') + marks;
  }
  // s2: the probability over the end date, 85 % before the marker
  function dateSvg() {
    const g = (x) => Math.exp(-0.5 * Math.pow((x - 300) / 80, 2));
    const pts = [];
    for (let x = 60; x <= 560; x += 20) pts.push(`${x} ${f1(BASE - 66 * g(x))}`);
    const m = 383;
    const fill = [];
    for (let x = 60; x <= m; x += 20) fill.push(`${x} ${f1(BASE - 66 * g(x))}`);
    fill.push(`${m} ${f1(BASE - 66 * g(m))}`);
    return path(`M60 ${BASE}L${fill.join('L')}L${m} ${BASE}Z`, 'pm-band') + path(`M${pts.join('L')}`, 'pm-line')
      + path(`M40 ${BASE}H600`, 'pm-line') + path(`M${m} 304V${BASE}`, 'pm-mark')
      + txt(230, 374, '85%', 'pm-big', 'middle') + txt(m + 8, 322, tr('1 maart', '1 March'), 'pm-on');
  }
  // the range: 60 items at 8 or 4 a week, 7.5 to 15 weeks
  const wx = (wk) => 150 + wk * 29;
  function rangeSvg(a) {
    let ticks = '';
    for (let i = 0; i <= 16; i++) ticks += `M${f1(wx(i))} 352v${i % 5 ? 5 : 9}`;
    return txt(16, 352, tr('60 items', '60 items'), 'pm-big') + path(`M${wx(0)} 352H${wx(16)}${ticks}`, 'pm-line')
      + op(a, rect(wx(7.5), 316, wx(15) - wx(7.5), 30, 'pm-barhot', 4) + txt(wx(7.5), 384, tr('7,5', '7.5'), 'pm-big', 'middle')
        + txt(624, 384, tr('15 weken', '15 weeks'), 'pm-big', 'end'));
  }
  // s3: the histogram of end weeks over thousands of runs; the 50 and 85 % lines
  const HB = [1, 3, 7, 12, 14, 11, 7, 4, 2, 1];
  const hx = (i) => 130 + i * 38;
  function histSvg(g) {
    return HB.map((v, i) => rect(hx(i), BASE - 5 * v * g, 32, 5 * v * g, 'pm-bar', 2)).join('') + path(`M110 ${BASE}H520`, 'pm-line')
      + txt(16, 352, tr('runs', 'runs'), 'pm-mute');
  }
  // the weeks by which 50 and 85 % of the runs are done (the bins' running share)
  const share = (q) => { const all = HB.reduce((a, v) => a + v, 0); let acc = 0; for (let i = 0; i < HB.length; i++) { acc += HB[i]; if (acc / all >= q) return i; } return HB.length - 1; };
  const qLine = (q, lab) => { const x = hx(share(q)) + 32; return path(`M${x} 300V${BASE}`, 'pm-mark') + txt(x + 6, 320, lab, 'pm-on'); };
  // s5: the ten weeks of throughput, the average; the share of runs done by week 10, 11, 12
  function tpSvg(hot) {
    const out = C.TP.map((v, i) => { const x = 24 + i * 50; const h = 9 * v; return rect(x, BASE - h, 34, h, hot && v === 3 ? 'pm-barhot' : 'pm-bar', 2) + txt(x + 17, BASE - 6, String(v), hot && v === 3 ? 'pm-on' : 'pm-big', 'middle'); });
    return out.join('') + path(`M16 ${BASE}H520`, 'pm-line') + path(`M16 ${BASE - 45}H520`, 'pm-over') + txt(530, BASE - 37, tr('gem. 5', 'avg 5'), 'pm-on');
  }
  const CUM = [[10, 75, '≈75%'], [11, 98, '98%'], [12, 100, null]];
  function cumSvg(hot, line) {
    const x0 = 132;
    const full = 480;
    const out = CUM.map(([wk, pc, lab], i) => {
      const y = 300 + i * 30;
      return txt(16, y + 21, wk === 10 ? tr('≤ 10 wk', '≤ 10 wk') : wk === 11 ? tr('≤ 11 wk', '≤ 11 wk') : tr('≤ 12 wk', '≤ 12 wk'), 'pm-big') + rect(x0, y, full * (pc / 100), 25, i === hot ? 'pm-barhot' : 'pm-bar', 3) + txt(x0 + full * (pc / 100) - 8, y + 21, lab || tr('vrijwel alle', 'practically all'), i === hot ? 'pm-on' : 'pm-big', 'end');
    }).join('');
    return out + (line ? path(`M${f1(x0 + full * 0.85)} 298V356`, 'pm-mark') : '');
  }
  function strip(si, b, p) {
    const L = {};
    if (si === 0) {
      L.sCone = op(b === 0 ? span(p, 0.05, 0.4) : 1, coneSvg());
      if (b >= 2) L.sNarrow = narrowSvg(b === 2 ? span(p, 0.1, 0.9) : 1);
    }
    if (si === 1) {
      if (b < 2) L.sDate = op(b === 0 ? span(p, 0.05, 0.4) : 1, dateSvg());
      else L.sRange = op(b === 2 ? span(p, 0, 0.2) : 1, rangeSvg(at(b, p, 3, 0.1, 0.4)));
    }
    if (si === 2) {
      L.sHist = histSvg(b === 0 ? span(p, 0.1, 0.9) : 1);
      if (b >= 1) { L.sP50 = op(at(b, p, 1, 0.1, 0.3), qLine(0.5, '50%')); L.sP85 = op(at(b, p, 1, 0.4, 0.6), qLine(0.85, '85%')); }
    }
    if (si === 3) {
      if (b < 2) L.sRow = op(b === 0 ? span(p, 0.05, 0.3) : 1, row([tr('klein knippen', 'cut small'), tr('tellen', 'count'), tr('voorspellen', 'forecast')], b === 0 ? 1 : -1));
      else if (b < 4) L.sGood = op(b === 2 ? span(p, 0, 0.2) : 1, row([tr('maat', 'measure'), tr('doel', 'target'), tr('geen goede maat', 'no good measure')], b === 3 ? 2 : 1));
      else L.sAsk = op(b === 4 ? span(p, 0, 0.2) : 1, row([tr('data?', 'data?'), tr('zeker?', 'certain?'), '+20%?', tr('bijwerken?', 'update?')], b === 5 ? 2 : -1));
    }
    if (si === 4) {
      if (b < 2 || b === 4) L.sTp = op(b === 0 ? span(p, 0.1, 0.4) : 1, tpSvg(b === 4));
      else L.sCum = op(b === 2 ? span(p, 0, 0.25) : 1, cumSvg(b === 5 || b === 6 ? 1 : b === 3 ? 0 : -1, b >= 5));
    }
    return L;
  }

  // ---------------------------------------------------------------- the board's notes and the weeks
  function notes(si) {
    if (si === 0) return col(0, 8, 'pm-note');
    if (si <= 3) return col(0, 6, 'pm-note') + col(1, 2, 'pm-note') + col(2, 1, 'pm-note') + col(3, 3, 'pm-note');
    return col(0, 8, 'pm-note') + col(3, 6, 'pm-note');
  }
  function weeks(si, b) {
    let s = '';
    if (si === 1 && b >= 2) for (let i = 0; i < 8; i++) s += cell(i, 'pm-wk');
    if (si === 4 && b >= 1) {
      for (let i = 0; i < 10; i++) s += cell(i, 'pm-wk');
      if (b >= 5) s += cell(10, 'pm-wkhot');
    }
    return s;
  }

  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const o = CARDS[si](b, p);
    set(E.pHead, txt(X0, 38, o.head[0], 'pm-big') + txt(X1, 38, o.head[1], 'pm-mute', 'end'));
    for (const c of C.CUES) set(E[`p_${c}`], o[c] || '');
    const L = strip(si, b, p);
    for (const k of C.SPARTS) set(E[k], L[k] || '');
    set(E.notesIn, notes(si));
    set(E.cMarks, weeks(si, b));
  }

  return { render };
})();
