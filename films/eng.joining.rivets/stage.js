  // ------------------------------------------------------------ the film "Elke nagel een curve / A curve for every rivet" (lesson eng.joining.rivets)
  // Scenes: 1 the cell and the two kinds of rivets, 2 the cross-section (head height, interlock, residual thickness),
  // 3 the force-displacement curve, the bottom thickness of a clinch point and the drifting mean. The cards of this film
  // are cardsOf (every label tr('nl', 'en', width)).

  // the list cards, by scene and beat
  function cardsOf(si, k, p) {
    const W2 = 292;
    const at = { x: 158, w: 324 };
    if (si === 0 && k === 2) return listCard(tr('kwaliteit blindnagel', 'blind rivet quality', W2), [tr('gat en maat', 'hole and size', W2), tr('braam van de boring', 'burr of the hole', W2), tr('klemdikte in bereik', 'grip within range', W2)], p, { ...at, y: 80 });
    if (si === 1 && k === 3) return listCard(tr('wat telt waarvoor', 'what counts for what', W2), [tr('insluiting: sterkte', 'interlock: strength', W2), tr('kophoogte: corrosie', 'head height: corrosion', W2), tr('restdikte: corrosie', 'residual: corrosion', W2)], p, { ...at, y: 80 });
    if (si === 2 && k === 5) return listCard(tr('wat je nu doet', 'what you do now', W2), [tr('matrijs en stempel', 'die and punch', W2), tr('plaatpartij en dikte', 'sheet batch, thickness', W2), tr('macroslijp maken', 'make a cross-section', W2), tr('wisselinterval vastleggen', 'record the change interval', W2)], p, { ...at, y: 60 });
    return '';
  }

  function render(si, u) {
    const { k, p } = look(si, u);
    const o = { hud: [] };
    let list = '';
    if (si === 0) {
      if (k === 0) o.setterUp = C.UP.setter * (1 - Math.sin(Math.PI * span(p, 0.25, 0.85)));
      if (k === 1) { o.hud = ['scrim', 'blindC']; set(E.blindBody, blindCard(span(p, 0.03, 0.95))); }
      if (k === 2) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 1) {
      if (k === 0) { o.hud = ['scrim', 'sprC']; set(E.sprBody, sprCard(span(p, 0.05, 0.85))); }
      if (k >= 1 && k <= 2) {
        o.hud = ['scrim', 'sectC'];
        const c = sectCard(k);
        set(E.sectBody, c.body); set(E.sectHead, c.head); set(E.sectLock, c.lock); set(E.sectRest, c.rest);
      }
      if (k === 3) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 2) {
      if (k === 0) { o.hud = ['scrim', 'curveC']; set(E.curveBody, curveCard(p)); }
      if (k === 1) { o.hud = ['scrim', 'curveC']; set(E.curveBody, curveCard(1, span(p, 0.15, 0.7))); }
      if (k === 2) { o.hud = ['scrim', 'clinchC']; const c = clinchCard(1, true); set(E.clinchBody, c.body); set(E.clinchDim, c.dim); }
      if (k === 3) { o.hud = ['scrim', 'driftC']; set(E.driftBody, driftCard(1, p)); }
      if (k === 4) { o.hud = ['scrim', 'driftC']; set(E.driftBody, driftCard(2, p)); }
      if (k === 5) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(o);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
