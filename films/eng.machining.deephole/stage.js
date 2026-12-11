  // ------------------------------------------------------------ the film "Diep boren" (lesson eng.machining.deephole)
  // Scenes: 1 the opening and L/D (the end of room scene 5 held under a card), 2 the limit of the twist drill and 3 pecking, 4 coolant
  // through the spindle (room scene 5 in parts), 5 the gun drill (room scene 6), 6 the weighing and 7 the example (the end of
  // room scene 5 held under cards). SPAN is the part of the room scene each film scene plays; the cards are this film's own.
  const SPAN = [[0.995, 1], [0, 0.3], [0.3, 0.6], [0.6, 1], [0, 1], [0.995, 1], [0.995, 1]];
  function cardsOf(i, k, p) {
    if (i === 0 && k === 0) {
      return cardSvg(tr('diep is een getal', 'deep is a number', 308), [tr('L = diepte, 90 mm', 'L = depth, 90 mm', 308), tr('D = diameter, 6 mm', 'D = diameter, 6 mm', 308), tr('L/D = 15 × D', 'L/D = 15 × D', 308)], p);
    }
    if (i === 5 && k === 0) {
      return cardSvg(tr('pikken of koelen', 'pecking or coolant', 308), [tr('pikken: goedkope boor', 'pecking: cheap drill', 308), tr('geen koeling door spil', 'no coolant through spindle', 308), tr('koeling: dure boor', 'coolant: dear carbide drill', 308), tr('een paar stuks: pikken', 'a few pieces: pecking', 308), tr('series: koeling', 'series: coolant', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('in de spanenbak', 'in the chip bin', 308), [tr('lange slierten', 'long strings', 308), tr('blauw verkleurde spanen', 'chips discoloured blue', 308), tr('afvoer schiet tekort', 'evacuation falls short', 308)], p);
    }
    if (i === 6 && k === 0) {
      return cardSvg(tr('optie A: pikken', 'option A: pecking', 308), [tr('Ø6, 90 mm = 15 × D', 'Ø6, 90 mm = 15 × D', 308), tr('10.000 stuks per jaar', '10,000 pieces a year', 308), tr('snijden 54 s', 'cutting 54 s', 308), tr('terugtrekken 30 s', 'retracting 30 s', 308), tr('samen 84 s', 'together 84 s', 308)], p);
    }
    if (i === 6 && k === 1) {
      return cardSvg(tr('optie B: koeling', 'option B: coolant', 308), [tr('hardmetaal, 400 mm/min', 'carbide, 400 mm/min', 308), tr('zonder pikken', 'no pecking', 308), tr('tijd per gat?', 'time per hole?', 308), tr('uren per jaar?', 'hours a year?', 308)], p);
    }
    if (i === 6 && k === 2) {
      return cardSvg(tr('het antwoord', 'the answer', 308), [tr('B: 13,5 s per gat', 'B: 13.5 s per hole', 308), tr('scheelt 70,5 s per gat', 'saves 70.5 s per hole', 308), tr('705.000 s per jaar', '705,000 s a year', 308), tr('196 uur per jaar', '196 hours a year', 308)], p);
    }
    if (i === 6 && k === 3) {
      return cardSvg(tr('daartegenover', 'against that', 308), [tr('duurdere boor', 'dearer drill', 308), tr('machine met koeling', 'machine with coolant', 308), tr('geleidegat', 'pilot hole', 308), tr('haalt de machine de druk?', 'does it reach the pressure?', 308), tr('is de vloeistof gefilterd?', 'is the coolant filtered?', 308)], p);
    }
    return '';
  }

  // the scenes under cards sit lower and wider, so the card at the top right covers none of the hole
  function render(i, u) {
    const [a, b] = SPAN[i];
    const old = OLDI[i];
    const keep = CAM[old];
    const carded = i === 0 || i === 5 || i === 6;
    if (carded) {
      const lower = (c) => [c[0] + c[2] * 0.2, c[1] - c[2] * 0.12, c[2] * 1.4];
      CAM[old] = { ...keep, from: lower(keep.to), to: lower(keep.to) };
    }
    renderScene(old, carded ? b : a + (b - a) * u);
    CAM[old] = keep;
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
