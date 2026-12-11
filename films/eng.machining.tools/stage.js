  // ------------------------------------------------------------ the film "Slijtage, koeling en gereedschapsbeheer" (lesson eng.machining.tools)
  // Scenes: 1 to 3 room scene 5 (how an edge wears: the loupe, the built-up edge, the spindle load), 4 the sister tool and 5 its
  // end held under a card (room scene 6, third beat), 6 coolant, 7 its end held under a card, 8 presetting (room scene 6, second
  // beat), 9 the example (the end held under cards). SC says per film scene which room scene it draws, the part of its time
  // (a to b), the caption beat of the room scene (bi) the drawing needs, whether its progress runs with the film scene
  // (run) or is held at its end, and the card side. The room scenes are beat driven; renderScene takes the beat as given here.
  const SC = [
    { a: 0, b: 0.3, bi: 0, run: true, card: 'left' },
    { a: 0.3, b: 0.6, bi: 1, run: true, card: 'left' },
    { a: 0.6, b: 1, bi: 2, run: true },
    { a: 0.6, b: 0.6, bi: 2, run: true },
    { a: 0.6, b: 0.6, bi: 2, run: false, card: 'right' },
    { a: 0, b: 0.45, bi: 0, run: true, card: 'right' },
    { a: 0.45, b: 0.45, bi: 0, run: false, card: 'right' },
    { a: 0.6, b: 0.6, bi: 1, run: 'first', card: 'right' },
    { a: 0.6, b: 0.6, bi: 2, run: false, card: 'right' },
  ];
  const LEFT = { x: 10, w: 330 };
  function cardsOf(i, k, p) {
    if (i === 0 && k === 1) {
      return cardSvg(tr('twee soorten slijtage', 'two kinds of wear', 298), [tr('vrijloopslijtage', 'flank wear', 298), tr('dof randje langs de kant', 'dull band along the edge', 298), tr('kolkslijtage', 'crater wear', 298), tr('kuiltje bovenop', 'hollow on top', 298)], p, LEFT);
    }
    if (i === 1 && k === 0) {
      return cardSvg(tr('elk type, een oorzaak', 'each type, one cause', 298), [tr('uitbrokkelen: stukjes eruit', 'chipping: pieces break out', 298), tr('opbouwsnede: plakken', 'built-up edge: sticking', 298), tr('snelheid, warmte, trilling', 'speed, heat, vibration', 298)], p, LEFT);
    }
    if (i === 4 && k === 0) {
      return cardSvg(tr('te laat, te vroeg', 'too late, too early', 308), [tr('te laat: afkeur', 'too late: scrap', 308), tr('te vroeg: snijkanten verspild', 'too early: edges wasted', 308), tr('plaat €12, 4 kanten', 'insert €12, 4 edges', 308), tr('€3 per snijkant', '€3 per edge', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('refractometer', 'refractometer', 308), [tr('een druppel emulsie', 'a drop of emulsion', 308), tr('leest het olieaandeel af', 'reads the oil share', 308), tr('goed: 5 tot 8% olie', 'good: 5 to 8% oil', 308)], p);
    }
    if (i === 6 && k === 0) {
      return cardSvg(tr('de emulsie in balans', 'the emulsion in balance', 308), [tr('te mager: roest, bacteriën', 'too lean: rust, bacteria', 308), tr('te mager: korte standtijd', 'too lean: short tool life', 308), tr('te vet: schuim, huid', 'too fat: foam, skin', 308), tr('70 bar: spanen breken', '70 bar: chips break', 308)], p);
    }
    if (i === 7 && k === 1) {
      return cardSvg(tr('klaarzetten', 'kitting', 308), [tr('alle gereedschap', 'all the tools', 308), tr('voor de volgende order', 'for the next order', 308), tr('vooraf verzamelen', 'collect beforehand', 308)], p, { x: 10, y: 44 });
    }
    if (i === 7 && k === 2) {
      return cardSvg(tr('goede vragen', 'good questions', 308), [tr('hoe is de grens bepaald?', 'how was the limit set?', 308), tr('hoe vaak breekt er eerder', 'how often does one break', 308), tr('een gereedschap?', 'before the limit?', 308)], p, { x: 10, y: 44 });
    }
    if (i === 8 && k === 0) {
      return cardSvg(tr('wisselen op 80', 'changing at 80', 308), [tr('€12, 4 kanten: €3 per kant', '€12, 4 edges: €3 per edge', 308), tr('80 stuks per kant', '80 parts per edge', 308), tr('€0,0375 per stuk', '€0.0375 per part', 308)], p);
    }
    if (i === 8 && k === 1) {
      return cardSvg(tr('oprekken naar 100', 'stretching to 100', 308), [tr('bespaart €0,0075 per stuk', 'saves €0.0075 per part', 308), tr('€7,50 per 1.000 stuks', '€7.50 per 1,000 parts', 308), tr('1 breuk per 1.000 stuks', '1 break per 1,000 parts', 308), tr('stuk €45, stilstand €45', 'part €45, downtime €45', 308), tr('riskeert €90', 'risks €90', 308)], p);
    }
    return '';
  }

  // the scenes under cards sit lower and wider, so the card covers none of the lathe; the card of the left side moves the lathe right
  function render(i, u) {
    const s = SC[i];
    const old = OLDI[i];
    const keep = CAM[old];
    const { k, p } = beat(i, u);
    if (s.card) {
      const lower = (c) => [c[0] + c[2] * (s.card === 'left' ? -0.18 : 0.2), c[1] - c[2] * 0.12, c[2] * 1.4];
      CAM[old] = { ...keep, from: lower(keep.to), to: lower(keep.to) };
    }
    const pr = s.run === true ? u : s.run === 'first' ? (k === 0 ? p : 1) : 1;
    renderScene(old, s.a + (s.b - s.a) * (s.run === true ? u : 1), { b: s.bi, p: pr });
    CAM[old] = keep;
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
