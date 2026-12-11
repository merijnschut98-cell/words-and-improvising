  // ------------------------------------------------------------ the film "Frezen: de strategie" (lesson eng.machining.millstrategy)
  // Scenes: 1 the opening and 2 climb against conventional (room scene 5, the two loupes), 3 chip thinning (the light side cut of room
  // scene 6), 4 the trochoidal path and 5 what the process engineer weighs (held) and 6 the example (the trochoidal slot of room scene 6, played again; the
  // last two sit under cards). SPAN is the part of the room scene each film scene plays. The cards are this film's own.
  const SPAN = [[0, 0.16], [0.16, 1], [0, 0.66], [0.7, 0.985], [0.985, 0.985], [0.7, 0.985]];
  function cardsOf(i, k, p) {
    if (i === 4 && k === 0) {
      return cardSvg(tr('volle sleuf of trochoïdaal', 'full slot or trochoidal', 308), [tr('sleuf: frees rondom belast', 'slot: cutter loaded all round', 308), tr('sleuf: kans op trilling', 'slot: chance of vibration', 308), tr('trochoïdaal: meer volume', 'trochoidal: more volume', 308), tr('maar langer programma', 'but a longer program', 308)], p);
    }
    if (i === 4 && k === 1) {
      return cardSvg(tr('goede vragen', 'good questions', 308), [tr('fz gecorrigeerd voor ae?', 'fz corrected for ae?', 308), tr('hoeveel snijlengte?', 'how much cutting length?', 308), tr('wat zegt het volume?', 'what does the volume say?', 308)], p);
    }
    if (i === 5 && k === 0) {
      return cardSvg(tr('kamer in staal', 'pocket in steel', 308), [tr('Ø10, 4 tanden', 'Ø10, 4 teeth', 308), tr('6.000 omw/min, ae 1 mm', '6,000 rpm, ae 1 mm', 308), tr('fz 0,05 mm uit de catalogus', 'fz 0.05 mm from catalogue', 308), tr('tafelvoeding 1.200 mm/min', 'table feed 1,200 mm/min', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('de echte spaan', 'the real chip', 308), [tr('hex = 0,6 × fz', 'hex = 0.6 × fz', 308), tr('maar 0,03 mm dik', 'only 0.03 mm thick', 308), tr('de frees schraapt', 'the cutter rubs', 308), tr('en slijt snel', 'and wears fast', 308)], p);
    }
    if (i === 5 && k === 2) {
      return cardSvg(tr('de vraag', 'the question', 308), [tr('welke fz?', 'which fz?', 308), tr('welke tafelvoeding?', 'which table feed?', 308), tr('spaan weer 0,05 mm', 'chip 0.05 mm again', 308)], p);
    }
    if (i === 5 && k === 3) {
      return cardSvg(tr('het antwoord', 'the answer', 308), [tr('fz 0,083 mm', 'fz 0.083 mm', 308), tr('tafelvoeding 2.000 mm/min', 'table feed 2,000 mm/min', 308), tr('zo’n 67% sneller', 'about 67% faster', 308)], p);
    }
    if (i === 5 && k === 4) {
      return cardSvg(tr('daarna', 'then', 308), [tr('probeer op één kamer', 'try it on one pocket', 308), tr('kijk: spanen, spilbelasting', 'look: chips, spindle load', 308), tr('leg vast in de CAM-set', 'record in the CAM set', 308)], p);
    }
    return '';
  }

  // the scenes under cards sit lower and wider, so the card at the top right covers none of the cut
  const CARD_SHIFT = [0, -55];
  function render(i, u) {
    const [a, b] = SPAN[i];
    const old = OLDI[i];
    const keep = CAM[old];
    if (i >= 4) {
      const lower = (c) => [c[0] + CARD_SHIFT[0], c[1] + CARD_SHIFT[1], c[2] * 1.3];
      CAM[old] = { ...keep, from: lower(keep.from), to: lower(keep.to) };
    }
    renderScene(old, a + (b - a) * u);
    CAM[old] = keep;
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
