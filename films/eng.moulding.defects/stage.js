// The own stage of the film "Hoe een fout ontstaat / How a defect forms" (lesson eng.moulding.defects): a pure
// function of (scene, u). It closes the function opened in stage-lib.js (the mould half, the melt, the defects and
// the cards). Five scenes: how the cavity fills, short shots and burn marks, flash, sink marks and weld lines, warpage.
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const st = { F: 1 };
  if (si === 0) {
    if (kb === 0) st.F = 0;
    if (kb === 1) st.F = span(p, 0.05, 0.9) * 0.62;
    if (kb === 2) { st.F = lerp(0.62, 1, span(p, 0.1, 0.85)); st.air = true; st.airPush = span(p, 0.2, 0.9); }
    if (kb === 3) { st.pack = 1 - span(p, 0.3, 0.45); st.solid = span(p, 0.2, 0.7); st.lift = span(p, 0.72, 0.95); }
  }
  if (si === 1) {
    if (kb === 0) st.F = lerp(0.3, SHORT, span(p, 0.05, 0.7));
    if (kb === 1) { st.F = SHORT; st.air = true; st.clog = true; }
    if (kb === 2) { st.F = lerp(SHORT, 1, span(p, 0.05, 0.5)); st.clog = true; st.air = st.F < 0.995; st.burn = span(p, 0.35, 0.9); }
  }
  if (si === 2) {
    if (kb === 0) { st.wear = 0.35; st.flash = span(p, 0.1, 0.8); }
    if (kb === 1) { st.wear = 0.35; st.flash = 0.8; }
    if (kb === 2) { st.wear = 0.35; st.flash = 1 - span(p, 0.15, 0.6); }
    if (kb === 3) { st.wear = lerp(0.35, 1, span(p, 0, 0.3)) * (1 - span(p, 0.6, 0.85)); st.flash = 1.25 * span(p, 0.05, 0.35) * (1 - span(p, 0.6, 0.85)); }
  }
  if (si === 3) {
    if (kb <= 1) { st.rib = kb === 0; st.hud = ['sinkC']; }
    if (kb === 2) st.F = lerp(0.35, 1, span(p, 0.05, 0.8));
    if (kb === 3) st.splay = span(p, 0.1, 0.7);
  }
  if (si === 4) {
    if (kb === 0) st.bow = 9 * span(p, 0.2, 0.9);
    if (kb === 1) { st.bow = lerp(9, 18, span(p, 0.05, 0.85)); st.hud = ['clockC']; }
    if (kb === 2) st.bow = 18;
  }
  paint(kb, p, st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
