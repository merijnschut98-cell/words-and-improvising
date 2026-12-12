  // ------------------------------------------------------------ the film "Het bewerkingscentrum" (lesson eng.machining.mill)
  // Scenes: 1 the machine and its magazine (room scene 1), 2 the axes and the horizontal kind (room scene 1 held at its end, under
  // cards), 3 the face mill (room scene 2), 4 the end mill and the pocket (the first part of room scene 3), 5 the contour (its last
  // part), 6 the program (the end of room scene 3 held, under cards). The room scenes they draw are in OLDI; SPAN is the part of the
  // room scene each film scene plays; the cards are this film's own.
  const SPAN = [[0, 1], [0.93, 1], [0, 1], [0, 0.6], [0.6, 1], [0.985, 1]];
  function cardsOf(i, k, p) {
    if (i === 1 && k === 0) {
      return cardSvg(tr('drie assen', 'three axes', 308), [tr('X: links-rechts', 'X: left-right', 308), tr('Y: voor-achter', 'Y: front-back', 308), tr('Z: op-neer', 'Z: up-down', 308), tr('tafel in X en Y, spil in Z', 'table X and Y, spindle Z', 308)], p);
    }
    if (i === 1 && k === 1) {
      return cardSvg(tr('horizontaal centrum', 'horizontal centre', 308), [tr('spil ligt plat', 'spindle lies flat', 308), tr('tafel draait: vier kanten', 'table turns: four sides', 308), tr('twee pallets', 'two pallets', 308), tr('laden terwijl de ander draait', 'load while the other runs', 308)], p);
    }
    if (i === 3 && k === 2) {
      // at the left, so the cutter that the beat names stays in view
      return cardSvg(tr('tanden van de frees', 'teeth of the cutter', 244), [tr('vaak hardmetaal', 'often carbide', 244), tr('meer tanden: sneller', 'more teeth: faster', 244), tr('minder spaanruimte', 'less chip room', 244)], p, { x: 8, w: 276 });
    }
    if (i === 5 && k === 0) {
      return cardSvg(tr('programma, per stuk', 'program, per part', 308), [tr('T1 vlakfrees: 1 min', 'T1 face mill: 1 min', 308), tr('T2 kamer voorfrezen: 3 min', 'T2 rough pocket: 3 min', 308), tr('T3 afwerken: 2 min', 'T3 finishing: 2 min', 308), tr('T4 en T5 gaten: 1 min', 'T4 and T5 holes: 1 min', 308)], p);
    }
    if (i === 5 && k === 1) {
      return cardSvg(tr('per stuk', 'per part', 308), [tr('frezen en boren: 7 min', 'milling and drilling: 7 min', 308), tr('laden en lossen: 1 min', 'loading, unloading: 1 min', 308), tr('samen: 8 min', 'together: 8 min', 308), tr('binnenhoeken: radius 4 mm', 'inside corners: radius 4 mm', 308)], p);
    }
    return '';
  }

  // a plan view of a horizontal centre, in a panel under the card while the second beat of scene 2 names it: the spindle lies flat,
  // the table turns the block (four sides to the cutter) and a second pallet waits outside the door to be loaded
  function horizSvg(p) {
    const ox = 288;
    const oy = 212;
    const cx = ox + 178;
    const cy = oy + 98;
    const t = span(p, 0.05, 0.62) * 3;
    const n = Math.min(3, Math.floor(t));
    const q = Math.min(1, t - n);
    const ang = 90 * (n + q * q * (3 - 2 * q));
    const swap = span(p, 0.7, 0.9);
    const ar = (x1, x2, y) => `<path class="fm-path" d="M${f1(x1)} ${f1(y)}H${f1(x2)}"/><path class="fm-path" d="${arrowHead([x1, y], [x2, y], 8, true)}"/>`;
    return `<rect class="fp-card" x="${ox}" y="${oy}" width="340" height="176" rx="10"/>`
      + cardText(ox + 16, oy + 30, tr('bovenaanzicht', 'top view', 300), 20, 'start', 'fp-label')
      + `<rect class="fm-tool" x="${ox + 18}" y="${cy - 9}" width="74" height="18" rx="3"/><rect class="fm-tool" x="${ox + 92}" y="${cy - 4}" width="30" height="8" rx="2"/>`
      + cardText(ox + 18, cy + 32, tr('spil ligt plat', 'spindle lies flat', 300), 16, 'start', 'fp-small')
      + `<circle class="fm-path" cx="${f1(cx)}" cy="${f1(cy)}" r="46"/><rect class="fm-tool" x="${f1(cx - 24)}" y="${f1(cy - 24)}" width="48" height="48" rx="3" transform="rotate(${f1(ang)} ${f1(cx)} ${f1(cy)})"/>`
      + `<rect class="fm-bite" x="${f1(cx - 24)}" y="${f1(cy - 24)}" width="6" height="48" transform="rotate(${f1(ang)} ${f1(cx)} ${f1(cy)})"/>`
      + cardText(cx, cy + 64, tr('tafel draait', 'table turns', 300), 16, 'middle', 'fp-small')
      + `<path class="fm-path" d="M${f1(ox + 250)} ${f1(oy + 52)}V${f1(oy + 160)}" stroke-dasharray="4 4"/>`
      + `<rect class="fm-path" x="${f1(ox + 268)}" y="${f1(cy - 28)}" width="56" height="56" rx="3"/>`
      + cardText(ox + 296, cy + 46, tr('pallet 2', 'pallet 2', 300), 16, 'middle', 'fp-small')
      + (swap > 0.01 ? `<g style="opacity:${swap.toFixed(2)}">${ar(cx + 56, ox + 262, cy - 10)}${ar(ox + 262, cx + 56, cy + 12)}</g>` : '');
  }

  // the held program scene sits lower and wider, so the card at the top right covers none of the block
  const CARD_SHIFT = [0, -55];
  // the three axes of the machine, drawn at the front left of the table while the first beat of scene 2 names them
  function axesOf(p) {
    const ax = span(p, 0.3, 0.7);
    if (ax <= 0.01) return '';
    const o = [-120, 90, 62];
    return [['X', [90, 0, 0]], ['Y', [0, 90, 0]], ['Z', [0, 0, 90]]].map(([name, d]) => {
      const a = at(o);
      const b = at([o[0] + d[0] * ax, o[1] + d[1] * ax, o[2] + d[2] * ax]);
      const l = at([o[0] + d[0] * 1.25, o[1] + d[1] * 1.25, o[2] + d[2] * 1.25]);
      return mark(pathOf([a, b])) + mark(arrowHead(a, b, 7)) + `<g style="opacity:${ax.toFixed(2)}">${label(l[0], l[1] + 5, name, 24)}</g>`;
    }).join('');
  }
  // the axes scene holds the machine at the left, so the cards at the right cover none of it
  const HELD = (() => { const [x, y] = at([170, -30, 175]); return { from: [x, y, 800], to: [x, y, 800] }; })();
  function render(i, u) {
    const [a, b] = SPAN[i];
    if (i === 1) {
      const keep = CAM[0];
      CAM[0] = HELD;
      renderScene(OLDI[i], b);
      CAM[0] = keep;
    } else if (i === 5) {
      const keep = CAM[2];
      const to = keep.to;
      const w = to[2] * 1.3;
      CAM[2] = { from: [to[0] + CARD_SHIFT[0], to[1] + CARD_SHIFT[1], w], to: [to[0] + CARD_SHIFT[0], to[1] + CARD_SHIFT[1], w] };
      renderScene(OLDI[i], b);
      CAM[2] = keep;
    } else renderScene(OLDI[i], a + (b - a) * u);
    const { k, p } = beat(i, u);
    set(E.axes, i === 1 && k === 0 ? axesOf(p) : '');
    set(E.card, cardsOf(i, k, span(p, 0, 0.6)) + (i === 1 && k === 1 ? horizSvg(p) : ''));
  }
  return { render };
})();
