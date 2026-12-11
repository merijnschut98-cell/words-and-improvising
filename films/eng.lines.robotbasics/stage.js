// The own stage of the film "Een robot leren kennen / Getting to know a robot" (lesson eng.lines.robotbasics): a pure
// function of (scene, u). It closes the function opened in the stage library of films/eng.lines.robots. Three scenes:
// how a robot cell works, six axes the tool and the tool centre point, teaching with the pendant. SID is the scene's
// picture in the library, MAP the library's beat per beat of the film (a name: a list card of its own).
const SID = [0, 1, 2];
const MAP = [null, [0, 1, 'tools', 2, 3], null];
return { render(si, u) { render(SID[si], si, warpU(si, u, designed(si)), MAP[si]); } };
})();
