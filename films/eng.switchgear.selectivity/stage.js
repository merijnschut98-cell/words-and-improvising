// The own stage of the film "Wie schakelt af? / Who trips?" (lesson eng.switchgear.selectivity): a pure function of
// (scene, u). It closes the function opened in the stage library of films/eng.switchgear.protection. Three scenes: an
// opening on a fault in a street cable, selectivity and time grading, the example of the one wrong fuse. SID is the scene's
// picture in the library (the old scene number minus one; 9 the opening), MAP the library's beat per beat of the film
// (null: the same beats).
const SID = [9, 7, 8];
const MAP = [null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
