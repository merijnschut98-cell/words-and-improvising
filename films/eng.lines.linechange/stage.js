// The own stage of the film "Omstellen: recept, formaatdelen en SMED / Changeovers: recipe, change parts and SMED"
// (lesson eng.lines.linechange): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.lines.variants. Four scenes: an opening, recipe and change parts, SMED, servo axes. SID is the scene's
// picture in the library (the old scene number minus one), MAP the library's beat per beat of the film.
const SID = [2, 2, 3, 7];
const MAP = [[0], null, null, [2]];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
