// The stage of the film "Cycle time, throughput en de wet van Little / Cycle time, throughput and Little's law" (lesson pm.agile.flowmetrics): the cards of its scenes, appended to the stage library
// stage-lib.js of this family (which opens the function and holds the helpers and the kanban board). A pure function
// of (scene, u). The panel carries one card per scene (an opening, four flow measures, Little's law, the office-furniture maker); the board in the room moves its cards per beat.
  // s1: the opening: work in every column, cards moving to done: how fast, and what goes with what
  function s1() {
    const o = { head: [tr('flowmaten', 'flow measures'), DIA] };
    o.open = box(54, tr('hoe snel loopt het?', 'how fast does it run?'), [tr('en wat hangt waarmee', 'and what goes with'), tr('samen?', 'what?'), [tr('dat meet je', 'you measure it'), 'pm-on']], true);
    return o;
  }
  // s2: the four flow measures; the trap in the words; lead time
  function s2(b, p) {
    const o = { head: [tr('flowmaten', 'flow measures'), DIA] };
    const A = page(b, p, 0, 3);
    o.tp = op(A, txt(X0, 72, tr('Kanban Guide: minimaal 4', 'Kanban Guide: at least 4'), 'pm-mute') + box(90, 'WIP · throughput', [tr('items af per week', 'items done per week')], b === 0));
    if (b >= 1) o.age = op(A * at(b, p, 1), box(172, 'work item age', [tr('onaf item: hoe lang', 'unfinished: how long'), tr('al onderweg', 'under way so far')], b === 1));
    if (b >= 2) o.ct = op(A * at(b, p, 2), box(280, 'cycle time', [tr('begin → klaar, afgerond', 'start → done, finished'), [tr('punten: je afspraak', 'points: your agreement'), 'pm-mute']], b === 2));
    const B = page(b, p, 3, -1);
    if (b >= 3) o.trap = op(B, box(54, tr('valkuil: woorden', 'trap: the words'), [tr('Lean: cyclustijd =', 'Lean: cycle time ='), tr('tijd per stuk, 45 s', 'time per unit, 45 s'), [tr('Kanban: begin → klaar', 'Kanban: start → done'), 'pm-on'], [tr('fabriek: doorlooptijd', 'factory: throughput time'), 'pm-mute']], b === 3));
    if (b >= 4) o.lt = op(B * at(b, p, 4), box(216, 'lead time', [tr('vanaf de aanvraag,', 'from the request,'), tr('met wachten vooraf', 'waiting included'), [tr('spreek af wat je', 'agree which one'), 'pm-on'], [tr('bedoelt', 'you mean'), 'pm-on']], b === 4));
    return o;
  }

  // s3: Little's law, its example, halving; its conditions, Vacanti, the spread
  // s3: Little's law, its example, halving; its conditions, Vacanti, the spread
  function s3(b, p) {
    const o = { head: [tr('wet van Little', 'Little’s law'), DIA] };
    const A = page(b, p, 0, 3);
    o.little = op(A, rect(X0 - 6, 52, CW + 12, 110, b === 0 ? 'pm-hot' : 'pm-dash', 8) + lines(76, [['John Little, 1961', 'pm-mute'], ['cycle time =', 'pm-big'], [tr('WIP ÷ throughput', 'WIP ÷ throughput'), 'pm-big'], [tr('gemiddeld', 'on average'), 'pm-mute']], X0 + 4));
    if (b >= 1) o.ex12 = op(A * at(b, p, 1), box(170, tr('12 onderhanden', '12 in progress'), [tr('3 per week af', '3 a week done'), [tr('→ gemiddeld 4 weken', '→ 4 weeks on average'), 'pm-on'], [tr('fabriek: hetzelfde', 'factory: the same'), 'pm-mute'], [tr('periode, niet één item', 'a period, not one item'), 'pm-mute']], b === 1));
    if (b >= 2) o.half = op(A * at(b, p, 2), lines(372, [[tr('WIP ÷ 2 → tijd ÷ 2', 'WIP ÷ 2 → time ÷ 2'), 'pm-on']]));
    const B = page(b, p, 3, -1);
    if (b >= 3) o.stable = op(B, box(54, tr('voorwaarde: stabiel', 'condition: stable'), [tr('in = uit, gemiddeld', 'in = out, on average'), tr('WIP begin ≈ eind', 'WIP start ≈ end'), [tr('stapel groeit? dan', 'pile growing? then'), 'pm-mute'], [tr('klopt de som niet', 'the sum fails'), 'pm-mute']], b === 3));
    if (b >= 4) o.vacanti = op(B * at(b, p, 4), box(212, 'Vacanti', [tr('verband achteraf,', 'averages after the fact,'), tr('geen voorspelmachine', 'no forecasting machine')], b === 4));
    if (b >= 5) o.alike = op(B * at(b, p, 5) * (b === 6 ? 1 - span(p, 0, 0.15) : 1), lines(332, [[tr('Lean = Kanban:', 'Lean = Kanban:'), 'pm-mute'], [tr('minder WIP: kortere', 'less WIP: shorter'), 'pm-on'], [tr('doorlooptijden', 'throughput times'), 'pm-on']]));
    if (b >= 6) o.spread = op(at(b, p, 6, 0.1, 0.3), lines(332, [[tr('fout: alleen gemiddelde', 'mistake: only average'), 'pm-mute'], [tr('kijk naar de spreiding', 'look at the spread'), 'pm-on'], [tr('klok: begin en eind?', 'clock: start and stop?'), 'pm-txt']]));
    return o;
  }

  // s4: the office-furniture maker, the faded example and its reveal
  // s4: the office-furniture maker, the faded example and its reveal
  function s4(b, p) {
    const o = { head: [tr('meubelfabriek', 'furniture maker'), EX] };
    const A = page(b, p, 0, 2);
    o.furn = op(A, box(54, tr('8 weken gemeten', '8 weeks measured'), [tr('12 onderhanden', '12 in progress'), tr('3 per week uit, 3 in', '3 a week out, 3 in'), [tr('stabiel', 'stable'), 'pm-on']], b === 0));
    if (b >= 1) o.calc4 = op(A * at(b, p, 1), box(190, tr('12 ÷ 3 = 4 weken', '12 ÷ 3 = 4 weeks'), [tr('gemeten 4,2: klopt', 'measured 4.2: a match'), [tr('plantmanager: te', 'plant manager: too'), 'pm-mute'], [tr('lang voor kleine wensen', 'long for small requests'), 'pm-mute']], b === 1));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.calc2 = op(B, box(54, tr('WIP-limiet 6', 'WIP limit 6'), [tr('nog 3 per week af', 'still 3 a week done'), [tr('6 ÷ 3 = 2 weken', '6 ÷ 3 = 2 weeks'), 'pm-on']], b === 2));
    if (b >= 3) o.watch = op(B * at(b, p, 3), box(160, tr('bewaak', 'watch'), [tr('throughput blijft 3', 'throughput stays 3'), tr('geen werk naast bord', 'no work off the board'), [tr('meet na 4 weken', 'measure after 4 weeks'), 'pm-mute']], b === 3));
    if (b >= 4) o.queue = op(B * at(b, p, 4), box(288, tr('instroom > 3 per week?', 'arrivals > 3 a week?'), [tr('rij vóór bord groeit,', 'the queue grows, seen'), [tr('zit in de lead time', 'in lead time, not cycle'), 'pm-on']], b === 4));
    return o;
  }
  const CARDS = [s1, s2, s3, s4];

  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const o = CARDS[si](b, p);
    set(E.pHead, txt(X0, 38, o.head[0], 'pm-big') + txt(X1, 38, o.head[1], 'pm-mute', 'end'));
    for (const c of C.CUES) set(E[`p_${c}`], o[c] || '');
    set(E.bCards, board(si, b, p));
    set(E.bLim, limits(si, b, p));
    set(E.cMarks, weeks(si, b, p));
    helper(si, b, p);
  }

  return { render };
})();
