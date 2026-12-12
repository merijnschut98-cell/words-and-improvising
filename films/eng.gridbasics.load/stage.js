// The own stage of the film "Een avondpiek in de straat / An evening peak in the street" (lesson eng.gridbasics.load): a
// pure function of (scene, u). It closes the function opened in the stage library of this folder. Six scenes: an opening
// on the district, kVA and kW, not everyone at once, a cold evening, a sunny midday and the sharp question. SID is the
// scene's picture in the library (the old scene number minus one; 9 the opening), MAP the library's beat per beat of the
// film (null: the same beats).
const SID = [9, 5, 4, 6, 7, 8];
const MAP = [null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
