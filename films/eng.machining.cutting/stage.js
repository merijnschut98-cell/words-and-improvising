  // ------------------------------------------------------------ the film "Snijsnelheid, voeding en standtijd" (lesson eng.machining.cutting)
  // Scenes: 1 the cut, 2 spindle speed, 3 feed and depth of cut (cards for the feed, the depth and the volume), 4 tool life, 5 what you hear and see. The room scenes they
  // draw are in OLDI (the lathe passes of the old turning film); the cards are this film's own.
  function cardsOf(i, k, p) {
    if (i === 0 && k === 2) {
      return cardSvg(tr('hardmetaal, Vc in m/min', 'carbide, Vc in m/min', 308), [tr('staal 150 tot 300', 'steel 150 to 300', 308), tr('rvs 100 tot 200', 'stainless 100 to 200', 308), tr('aluminium 300 tot 1.000+', 'aluminium 300 to 1,000+', 308), tr('titanium 40 tot 80', 'titanium 40 to 80', 308), tr('HSS in staal zo’n 30', 'HSS in steel about 30', 308)], p);
    }
    if (i === 2 && k === 0) {
      return cardSvg(tr('voeding', 'feed', 308), [tr('draaien: f in mm per omw', 'turning: f in mm per rev', 308), tr('frezen: fz in mm per tand', 'milling: fz in mm per tooth', 308), tr('tafel = fz × tanden × n', 'table = fz × teeth × n', 308)], p);
    }
    if (i === 2 && k === 1) {
      return cardSvg(tr('snedediepte ap', 'depth of cut ap', 308), [tr('hoe diep hij erin gaat', 'how deep it goes in', 308), tr('de stap in de as, in mm', 'the step in the shaft, in mm', 308)], p);
    }
    if (i === 2 && k === 2) {
      return cardSvg(tr('metaal per minuut', 'metal per minute', 308), [tr('Vc × ap × f', 'Vc × ap × f', 308), tr('alle drie even zwaar', 'all three count equally', 308), tr('Vc geeft de meeste warmte', 'Vc gives the most heat', 308)], p);
    }
    if (i === 4 && k === 2) {
      return cardSvg(tr('vraag het de engineer', 'ask the engineer', 308), [tr('catalogus of wat werkte', 'catalogue or what worked', 308), tr('wie bepaalde ze?', 'who set them?', 308), tr('wanneer getest?', 'last tested when?', 308)], p);
    }
    return '';
  }

  function render(i, u) {
    renderScene(OLDI[i], u);
    const { k, p } = beat(i, u);
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)));
  }
  return { render };
})();
