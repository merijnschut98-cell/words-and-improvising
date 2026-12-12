// The own stage of the film "Kluwen, kristal en krimp / Tangle, crystal and shrinkage" (lesson eng.moulding.polymers): a
// pure function of (scene, u). It closes the function opened in the stage library of films/eng.moulding.materials. Four
// scenes: the opening on the press, the two families, post-shrinkage and cracks, shrinkage and the mould.
// A mould for ABS with PP shot into it: the part comes out about one millimetre short.
function swapCard(p) {
  let c = FULL();
  const x0 = 40;
  const len = 300;
  const y = 90;
  const h = 70;
  const g = span(p, 0.15, 0.7);
  c += R(x0 - 16, y - 16, len * 1.005 + 32, h + 32, 'fp-shape', 4);
  c += R(x0, y, len * 1.005, h, 'fp-shape2', 2);
  c += R(x0 + 3, y + 8, lerp(len * 1.005, len * 0.99, g) - 6, h - 16, 'fp-meter2', 2);
  c += T(x0 + len / 2, y - 26, tx('matrijs voor ABS', 'mould for ABS'), 19, 'middle', 'fp-small');
  c += T(170, 230, 'PP', 22, 'middle', 'fp-big');
  c += T(170, 266, tx('zo’n 1 % kleiner dan de holte', 'about 1 % smaller than the cavity'), 20, 'middle', 'fp-small');
  if (p > 0.6) c += cross(450, 120) + T(170, 302, tx('een millimeter te klein', 'a millimetre too small'), 20, 'middle', 'fp-big');
  if (p > 0.8) c += T(170, 338, tx('eerst een proef en metingen', 'first a trial and measurements'), 19, 'middle', 'fp-small');
  return c;
}
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  const cw = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const ph = u * C.dur[si] * 1.6;
  const st = { cw, ph };
  if (si === 1) {
    const [b, am, tg, semi, cr] = coolCard(kb, p, ph);
    st.base = b;
    st.slots = { 'c-amorf': am, 'c-tg': tg, 'c-semi': semi, 'c-cryst': cr };
  }
  if (si === 2) {
    const [b, cav, mid, post, crack] = shrinkCard(kb + 2, p);
    st.base = b + mid;
    st.slots = { 'c-cavity': cav, 'c-post': post, 'c-crack': crack };
  }
  if (si === 3) {
    if (kb < 2) {
      const [b, cav, mid] = shrinkCard(kb, p);
      st.base = b + mid;
      st.slots = { 'c-cavity': cav };
    } else st.base = swapCard(p);
  }
  paint(st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
