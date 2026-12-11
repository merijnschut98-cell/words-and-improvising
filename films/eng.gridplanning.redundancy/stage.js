// The own stage of the film "Als er iets uitvalt: N-1 / When something fails: N-1" (lesson eng.gridplanning.redundancy): a
// pure function of (scene, u). It closes the function opened in the stage library of films/eng.gridplanning.loadflow.
// Five scenes: an opening on the two transformers, N-1 and the rules per level, firm capacity, the emergency lane, the
// example. SID is the scene's picture in the library (the old scene number minus one; 9 the opening), MAP the library's
// beat per beat of the film (null: the same beats).
const SID = [9, 5, 6, 7, 8];
const MAP = [null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
