// The own stage of the film "Overbijsturen en reactieplannen / Tampering and reaction plans" (lesson eng.spc.tampering): it
// closes the function opened in the stage library of films/eng.quality.spc. Six scenes: the opening, the old scenes 5 to 7 of
// the retired film (chasing noise, the funnel, only on a signal) and the scenes the old film lacked (the reaction plan with the
// suspect parts, automatic feedback with the check after two weeks).
const MAP = [-1, 4, 5, 6, -3, -4];
return { render(si, u) { renderOld(si, MAP[si], u); } };
})();
