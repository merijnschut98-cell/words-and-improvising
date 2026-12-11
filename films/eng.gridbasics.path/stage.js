// The own stage of the film "Van onderstation tot stopcontact / From substation to socket" (lesson eng.gridbasics.path): a
// pure function of (scene, u). It closes the function opened in the stage library of this folder. Six scenes: an opening on
// the journey, the substation, the ring and its open point, the distribution substation (with the homes one transformer
// feeds), up to the meter and what you see in the field. SID is the scene's picture in the library (the old scene number
// minus one; 9 the opening), MAP the library's beat per beat of the film (null: the same beats).
const SID = [9, 4, 5, 6, 7, 8];
const MAP = [null, null, null, null, null, null];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
