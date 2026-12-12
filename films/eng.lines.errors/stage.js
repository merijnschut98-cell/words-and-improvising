// The own stage of the film "Een vergissing en poka-yoke / A mistake and poka-yoke" (lesson eng.lines.errors): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.lines.errorproof. Three
// scenes: the assembly station, a mistake, poka-yoke. SID is the scene's picture in the library, MAP the library's beat
// per beat of the film (a name: a note panel of its own).
const SID = [0, 1, 2];
const MAP = [null, null, [0, 1, 2, 3, 'home', 'options']];
return { render(si, u) { render(SID[si], si, u, MAP[si]); } };
})();
