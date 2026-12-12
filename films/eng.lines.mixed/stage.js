// The own stage of the film "Station 5 en de mix / Station 5 and the mix" (lesson eng.lines.mixed): a pure function of
// (scene, u). It closes the function opened in the stage library of films/eng.lines.variants. Three scenes: an opening,
// station 5 and the mix, spreading heavy variants. SID is the scene's picture in the library (the old scene number
// minus one), MAP the library's beat per beat of the film.
const SID = [4, 4, 5];
const MAP = [[0], null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
