// The own stage of the film "De batterij: het net of de markt / The battery: grid or market" (lesson
// eng.gridplanning.storage): a pure function of (scene, u). It closes the function opened in the stage library of
// films/eng.gridplanning.flex. Four scenes: an opening on the battery, tap and tank, the grid or the market, the local
// battery. SID is the scene's picture in the library (the old scene number minus one; 9 the opening), MAP the library's
// beat per beat of the film (null: the same beats).
const SID = [9, 6, 7, 8];
const MAP = [null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
