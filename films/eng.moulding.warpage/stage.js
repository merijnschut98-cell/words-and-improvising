// The own stage of the film "Krimp en kromtrekken / Shrinkage and warpage" (lesson eng.moulding.warpage): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.moulding.defects. The cover
// lies on the measuring plate and bows; the cards of the corner effect, the shrinkage per direction and the climate
// cabinet are drawn in stage space. Five scenes: opening, uneven shrinkage, the corner effect, shrinkage and size,
// process or steel.
function render(si, u) {
  const d = designed(si);
  const { k: kb, p } = introBeat(u, d);
  camW = introCamera(E.world, C.KEYS[si], d, u, W, H).w;
  const st = { F: 1, bow: 14 };
  if (si === 0) st.bow = 9 * span(p, 0.1, 0.9) + 9 * span(u, 0.3, 0.95);
  if (si === 1) { st.fibres = kb >= 3 ? 1 : 0; if (kb >= 1) st.hud = ['srcC']; }
  if (si === 2) st.hud = ['cornerC'];
  if (si === 3) { st.fibres = 1; st.hud = kb <= 3 ? ['shrinkC'] : ['condC']; }
  if (si === 4) st.fibres = 0;
  paint(kb, p, st);
}
return { render(si, u) { render(si, warpU(si, u, designed(si))); } };
})();
