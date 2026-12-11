// The own stage of the film "Vulstoffen en recyclaat / Fillers and recyclate" (lesson eng.moulding.fillers): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.moulding.materials. Five
// scenes: the opening on the press, glass fibre and wear, fibres in the flow, recyclate, choosing per part.
// the share of filler on a scale from 0 to 50 percent of the weight
function loadCard(p) {
  let c = rightCard() + T(CM, 46, tx('vulstof', 'filler'), 22, 'middle', 'fp-big');
  const x0 = CX + 24;
  const w = CW - 48;
  const at50 = (v) => x0 + (w * v) / 50;
  c += R(x0, 110, w, 22, 'fp-shape2', 4);
  const a = span(p, 0.1, 0.5);
  c += R(at50(15), 110, (at50(50) - at50(15)) * a, 22, 'fp-band2', 4);
  c += T(x0, 156, '0', 19, 'middle', 'fp-small') + T(x0 + w, 156, '50 %', 19, 'end', 'fp-small');
  const b = span(p, 0.4, 0.7);
  c += `<g style="opacity:${b}">${mark(M([[at50(30), 100], [at50(30), 142]]), 'fp-arrow')}${T(at50(30), 90, 'GF30', 20, 'middle', 'fp-big')}</g>`;
  const d = span(p, 0.6, 0.9);
  c += `<g style="opacity:${d}">${T(CM, 230, tx('glasvezel', 'glass fibre'), 21, 'middle', 'fp-big')}${T(CM, 260, tx('stijver en sterker', 'stiffer and stronger'), 19, 'middle', 'fp-small')}${T(CM, 310, tx('talk, mineraal', 'talc, mineral'), 21, 'middle', 'fp-big')}${T(CM, 340, tx('goedkoop stijver', 'cheaply stiffer'), 19, 'middle', 'fp-small')}</g>`;
  return c;
}
// a list that fills row by row; a row may have two lines
function listCard(title, rows, p) {
  let c = rightCard() + T(CM, 46, title, 22, 'middle', 'fp-big');
  let y = 96;
  rows.forEach((row, i) => {
    const o = span(p, 0.08 + (0.8 * i) / rows.length, 0.2 + (0.8 * i) / rows.length);
    const lines = row.split('\n');
    c += `<g style="opacity:${o}">${mark(`M${CX + 18} ${f1(y - 6)}l6 6l12 -14`, 'fp-arrow')}${lines.map((l, j) => T(CX + 46, y + j * 24, l, 19, 'start', j ? 'fp-small' : 'fp-big')).join('')}</g>`;
    y += 28 + lines.length * 22;
  });
  return c;
}
// the price of one bracket: block, grams, euros
function priceCard(p, rho, eur, name, ask) {
  let s = rightCard() + T(CM, 46, name, 22, 'middle', 'fp-big');
  s += R(CX + 30, 70, 70, 70, 'fp-shape2', 4) + mark(M([[CX + 30, 70], [CX + 50, 54], [CX + 120, 54], [CX + 100, 70]]) + M([[CX + 120, 54], [CX + 120, 124], [CX + 100, 140]]), 'fp-hatchc');
  s += T(CX + 140, 112, `${C.BRACKET.cm3} cm³`, 22, 'start', 'fp-big');
  const g = Math.round(C.BRACKET.cm3 * rho);
  if (ask) return s + T(CM, 250, '?', 60, 'middle', 'fp-big');
  const a = span(p, 0.15, 0.45);
  const b = span(p, 0.45, 0.75);
  s += `<g style="opacity:${a}">${T(CM, 192, `× ${num(rho, 2)} g/cm³`, 20, 'middle', 'fp-small')}${T(CM, 232, `= ${g} g`, 26, 'middle', 'fp-big')}</g>`;
  s += `<g style="opacity:${b}">${T(CM, 276, `× € ${num(eur, 2)} / kg`, 20, 'middle', 'fp-small')}${T(CM, 322, `≈ € ${num((g / 1000) * eur, 3)}`, 28, 'middle', 'fp-big')}${T(CM, 356, tx('per stuk', 'per part'), 19, 'middle', 'fp-small')}</g>`;
  return s;
}
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  const cw = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const ph = u * C.dur[si] * 1.6;
  const st = { cw, ph };
  if (si === 1) {
    if (kb === 0) st.base = loadCard(p);
    if (kb === 1) { const [b, c] = abrCard(); st.base = b; st.slots = { 'c-abr': c }; }
  }
  if (si === 2) {
    const [b, melt, fib, an] = plateCard(kb === 0 ? 1 : 2, kb === 2 ? 1 : p);
    st.base = b + melt + (kb === 2 ? T(CM + 100, 40, tx('vulsimulatie', 'fill simulation'), 20, 'middle', 'fp-big') : '');
    st.slots = kb === 1 ? { 'c-fibre': fib, 'c-aniso': an } : { 'c-fibre': fib };
    if (kb === 2) st.slots = { 'c-fibre': fib };
  }
  if (si === 3) {
    const [b, bags, mfi] = recyCard(kb === 0 ? 0 : p);
    st.base = b;
    st.slots = kb === 0 ? { 'c-recy': bags } : { 'c-recy': bags, 'c-mfi': mfi };
  }
  if (si === 4) {
    if (kb === 0) st.base = listCard(tx('prijs per stuk', 'price per part'), [tx('volume', 'volume'), tx('× dichtheid', '× density'), tx('× prijs per kilo', '× price per kilo')], p);
    if (kb === 1) st.base = listCard(tx('een expert weegt ook', 'an expert also weighs'), [tx('stijfheid bij temperatuur', 'stiffness at temperature'), tx('kromtrekken', 'warpage'), tx('matrijsslijtage', 'mould wear'), tx('leverzekerheid', 'security of supply'), tx('recyclebaarheid', 'recyclability')], p);
    if (kb === 2) st.base = listCard(tx('beugel 50 cm³', 'bracket 50 cm³'), ['PA66 GF30\n€ 4,00 / kg · 1,36 g/cm³'.replace(/,/g, EN ? '.' : ','), 'PP GF30\n€ 2,20 / kg · 1,12 g/cm³'.replace(/,/g, EN ? '.' : ',')], p);
    if (kb === 3) st.base = priceCard(p, C.BRACKET.rho, C.BRACKET.eur, 'PA66 GF30', false);
    if (kb === 4) st.base = priceCard(p, C.BRACKET_PP.rho, C.BRACKET_PP.eur, 'PP GF30', true);
    if (kb === 5) st.base = priceCard(p, C.BRACKET_PP.rho, C.BRACKET_PP.eur, 'PP GF30', false);
    if (kb === 6) st.base = listCard(tx('check voor de overstap', 'check before switching'), [tx('stijfheid en kruip\nbij gebruikstemperatuur', 'stiffness and creep\nat use temperature'), tx('kromtrekken', 'warpage'), tx('holtemaat, andere krimp', 'cavity size, other shrinkage'), tx('vrijgave door de klant', 'release by the customer')], p);
  }
  paint(st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
