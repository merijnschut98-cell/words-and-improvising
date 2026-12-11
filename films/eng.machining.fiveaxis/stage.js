  // ------------------------------------------------------------ the film "Vijfassig frezen" (lesson eng.machining.fiveaxis)
  // Scenes: 1 the opening, 2 the trunnion table, 3 3+2 machining, 4 the simultaneous path, 5 when it pays back (held, under cards),
  // 6 the example (3+2 again, under cards). All draw room scene 7 (the trunnion table); SPAN is the part of it each film scene plays.
  // The cards are this film's own.
  const SPAN = [[0, 0.12], [0.12, 0.27], [0.27, 0.74], [0.74, 1], [0.995, 1], [0.27, 0.74]];
  function cardsOf(i, k, p) {
    if (i === 4 && k === 0) {
      return cardSvg(tr('een opspanning minder', 'one setup less', 308), [tr('minder ombouwtijd', 'less changeover', 308), tr('minder handelingen', 'less handling', 308), tr('minder positiefouten', 'fewer position errors', 308), tr('maar duurdere machine', 'but a dearer machine', 308), tr('en kleiner werkbereik', 'and a smaller working range', 308)], p);
    }
    if (i === 4 && k === 1) {
      return cardSvg(tr('goede vragen', 'good questions', 308), [tr('hoeveel opspanningen?', 'how many setups?', 308), tr('afkeur tussen twee kanten?', 'scrap between two sides?', 308), tr('simultaan of alleen 3+2?', 'simultaneous or only 3+2?', 308)], p);
    }
    if (i === 5 && k === 0) {
      return cardSvg(tr('behuizing, vijf kanten', 'housing, five sides', 308), [tr('drieassig: 4 opspanningen', 'three-axis: 4 setups', 308), tr('vijfassig: 1 opspanning', 'five-axis: 1 setup', 308), tr('series van 50, 40 per jaar', 'batches of 50, 40 a year', 308), tr('30 min ombouw per serie', '30 min changeover a batch', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('per serie', 'per batch', 308), [tr('ombouwen: 90 min', 'changeover: 90 min', 308), tr('omspannen: 450 min', 're-clamping: 450 min', 308)], p);
    }
    if (i === 5 && k === 2) {
      return cardSvg(tr('de vraag', 'the question', 308), [tr('uren per jaar?', 'hours a year?', 308), tr('wat wil je nog weten?', 'what else to ask?', 308)], p);
    }
    if (i === 5 && k === 3) {
      return cardSvg(tr('het antwoord', 'the answer', 308), [tr('540 min: 9 uur per serie', '540 min: 9 hours a batch', 308), tr('360 uur per jaar', '360 hours a year', 308), tr('een vijfde van één ploeg', 'a fifth of one shift', 308)], p);
    }
    if (i === 5 && k === 4) {
      return cardSvg(tr('vraag ook naar', 'also ask about', 308), [tr('afkeur tussen twee kanten', 'scrap between two sides', 308), tr('bezetting: uren vullen?', 'load: fill the hours?', 308), tr('machineprijs, uurtarief', 'machine price, rate', 308)], p);
    }
    return '';
  }

  // the scenes under cards sit lower and wider, so the card at the top right covers none of the table
  const CARD_SHIFT = [75, -5];
  function render(i, u) {
    const [a, b] = SPAN[i];
    const old = OLDI[i];
    const keep = CAM[old];
    if (i >= 4) {
      const lower = (c) => [c[0] + CARD_SHIFT[0], c[1] + CARD_SHIFT[1], c[2] * 1.2];
      CAM[old] = { ...keep, from: lower(keep.from), to: lower(keep.to) };
    }
    renderScene(old, a + (b - a) * u);
    CAM[old] = keep;
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
