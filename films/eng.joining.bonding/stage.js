  // ------------------------------------------------------------ the film "Lijmen, klinken, clinchen / Bonding, riveting, clinching" (lesson eng.joining.bonding)
  // Scenes: 1 why not weld (the tray, the melting points, the bead and rivets, what adhesive does and asks), 2 shear or
  // peel (the families, the bond line you cannot look into), 3 riveting and clinching (blind rivet, self-piercing rivet,
  // quality, clinch), 4 choosing and checking. The cards of this film are cardsOf (every label tr('nl', 'en', width)).

  // the list cards, by scene and beat
  function cardsOf(si, k, p) {
    const W2 = 292;
    const at = { x: 158, w: 324 };
    if (si === 0 && k === 3) return listCard(tr('wat lijm doet', 'what adhesive does', W2), [tr('koud verbinden', 'joins cold', W2), tr('dicht af tegen water', 'seals against water', W2), tr('dempt trillingen', 'damps vibration', W2), tr('spreidt de belasting', 'spreads the load', W2)], p, { ...at, y: 60 });
    if (si === 0 && k === 4) return listCard(tr('lijm vraagt', 'adhesive needs', W2), [tr('schoon en ontvet', 'clean, degreased', W2), tr('tijd om uit te harden', 'time to cure', W2), tr('epoxy: oven, 180 °C', 'epoxy: oven, 180 °C', W2)], p, { ...at, y: 80 });
    if (si === 1 && k === 3) return listCard(tr('kijken kan niet', 'no way to look', W2), [tr('zit hij erin?', 'is it there?', W2), tr('is hij uitgehard?', 'has it cured?', W2), tr('hecht hij?', 'does it stick?', W2)], p, { ...at, y: 80 });
    if (si === 2 && k === 2) return listCard(tr('kwaliteit nagel', 'rivet quality', W2), [tr('kophoogte', 'head height', W2), tr('kracht en slag', 'force and stroke', W2), tr('doorgezaagde proef', 'sawn-open test', W2)], p, { ...at, y: 80 });
    if (si === 2 && k === 4) return listCard(tr('clinchen', 'clinching', W2), [tr('apparaten en deuren', 'appliances and doors', W2), tr('zwakker dan lassen', 'weaker than a weld', W2), tr('goedkoop en snel', 'cheap and quick', W2), tr('ook met gelakte plaat', 'fine with paint', W2)], p, { ...at, y: 60 });
    if (si === 3 && k === 2) return listCard(tr('vier vragen', 'four questions', W2), [tr('moet het los?', 'must it come apart?', W2), tr('welke materialen?', 'which materials?', W2), tr('afpellen of afschuiven?', 'peel or shear?', W2), tr('hoe controleren?', 'how do we check?', W2)], p, { ...at, y: 60 });
    if (si === 3 && k === 3) return listCard(tr('in productie', 'in production', W2), [tr('camera: elke rups', 'camera: every bead', W2), tr('gereedschap: elke nagel', 'tool: every rivet', W2), tr('per ploeg één bak open', 'one tray a shift, sawn', W2)], p, { ...at, y: 80 });
    return '';
  }

  function render(si, u) {
    const { k, p } = look(si, u);
    const o = { hud: [] };
    let list = '';
    if (si === 0) {
      if (k === 1) { o.hud = ['meltC']; set(E.meltBody, meltCard(p)); }
      if (k === 2) o.setterUp = C.UP.setter * (1 - Math.sin(Math.PI * span(p, 0.25, 0.85)));
      if (k >= 3) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 1) {
      if (k === 0) { o.hud = ['scrim', 'famC']; set(E.famBody, famCard(p)); }
      if (k === 1 || k === 2) {
        o.hud = ['scrim', 'lapC'];
        set(E.lapBase, lapBase(tx('spanning in de lijm', 'stress in the adhesive')));
        set(E.lapShear, k === 1 ? lapShear(span(p, 0.05, 0.6)) : '');
        set(E.lapPeel, k === 2 ? lapPeel(span(p, 0.05, 0.9)) : '');
        set(E.lapText, '');
      }
      if (k === 3) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 2) {
      if (k === 0) { o.hud = ['scrim', 'blindC']; set(E.blindBody, blindCard(span(p, 0.03, 0.95))); }
      if (k === 1) { o.hud = ['scrim', 'sprC']; set(E.sprBody, sprCard(span(p, 0.05, 0.85))); }
      if (k === 3) { o.hud = ['scrim', 'clinchC']; const c = clinchCard(span(p, 0.05, 0.85), false); set(E.clinchBody, c.body); set(E.clinchDim, ''); }
      if (k === 2 || k === 4) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    } else if (si === 3) {
      if (k === 1) { o.hud = ['scrim', 'chooseC']; set(E.chooseBody, chooseCard()); }
      if (k >= 2) { o.hud = ['scrim', 'listC']; list = cardsOf(si, k, span(p, 0, 0.8)); }
    }
    set(E.listBody, list);
    draw(o);
  }

  return {
    render(si, u) { render(si, warpU(si, u, designed(si))); },
  };
})();
