// The own stage of the film "Heijunka en een vaste volgorde / Heijunka and a fixed sequence" (lesson
// eng.lines.sequencing): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.lines.variants. Three scenes: an opening, heijunka, a fixed order and a flexible line. SID is the scene's
// picture in the library (the old scene number minus one), MAP the library's beat per beat of the film.
const SID = [6, 6, 7];
const MAP = [[0], null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
