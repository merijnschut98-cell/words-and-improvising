// The stage of the film "WIP-limieten: minder starten, meer afmaken / WIP limits: start less, finish more" (lesson pm.agile.wip): the cards of its scenes, appended to the stage library
// stage-lib.js of this family (which opens the function and holds the helpers and the kanban board). A pure function
// of (scene, u). The panel carries one card per scene (an opening, WIP and the WIP limit, swarming and the starting number, the dairy plant); the board in the room moves its cards per beat.
  // s1: the opening: a board where everything is started and little is finished
  function s1() {
    const o = { head: ['WIP', DIA] };
    o.open = box(54, tr('alles tegelijk starten?', 'start everything at once?'), [tr('veel begonnen, weinig af', 'much begun, little done'), [tr('hoe begrens je dat?', 'how do you limit it?'), 'pm-on']], true);
    return o;
  }
  // s2: WIP and the WIP limit; context switching, and work lying idle
  function s2(b, p) {
    const o = { head: ['WIP', DIA] };
    const A = page(b, p, 0, 2);
    o.wip = op(A, box(54, 'WIP: work in progress', [tr('begonnen, niet af', 'started, not done'), [tr('= onderhanden werk', 'same term in a factory'), 'pm-mute'], tr('kost geld, verbergt', 'costs money, hides'), tr('problemen, vertraagt', 'problems, slows down')], b === 0));
    if (b >= 1) o.lim = op(A * at(b, p, 1), box(216, tr('WIP-limiet', 'WIP limit'), [tr('maximum per kolom', 'a maximum per column'), tr('of hele systeem', 'or the whole system'), [tr('testen: hooguit 2', 'test: at most 2'), 'pm-on'], [tr('vol? niets nieuws', 'full? nothing new'), 'pm-mute']], b === 1));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.switch = op(B, box(54, tr('contextwisseling', 'context switching'), [tr('5 dingen tegelijk:', '5 things at once:'), tr('steeds schakelen', 'switching all day'), [tr('Weinberg 1992: ±20%', 'Weinberg 1992: ~20%'), 'pm-on'], [tr('per extra project', 'per extra project'), 'pm-on'], [tr('schatting, geen meting', 'an estimate, not data'), 'pm-mute']], b === 2));
    if (b >= 3) o.idle = op(B * at(b, p, 3), box(244, tr('belangrijker', 'more important'), [tr('elk item ligt langer', 'each item sits idle'), tr('stil; iedereen druk,', 'longer; all are busy,'), [tr('de klant wacht', 'the customer waits'), 'pm-on']], b === 3));
    return o;
  }

  // s3: swarming; the starting number; the buffer and the bottleneck; mistakes
  // and one limit for the whole system
  // and one limit for the whole system
  function s3(b, p) {
    const o = { head: [tr('kolom vol', 'column full'), DIA] };
    const A = page(b, p, 0, 2);
    o.swarm = op(A, box(54, 'swarming', [tr('kolom vol? niets', 'column full? nothing'), tr('nieuws: help rechts', 'new: help finish'), tr('afmaken, samen', 'further right, together'), [tr('één item', 'one item'), 'pm-on']], b === 0));
    if (b >= 1) o.own = op(A * at(b, p, 1), box(216, tr('bijvoorbeeld', 'for example'), [tr('ontwikkelaar test mee,', 'a developer tests,'), tr('engineer doet controle', 'an engineer checks'), [tr('onwennig, maar het', 'feels odd, but the'), 'pm-on'], [tr('team levert meer', 'team delivers more'), 'pm-on']], b === 1));
    const B = page(b, p, 2, 4);
    if (b >= 2) o.startn = op(B, box(54, tr('startgetal', 'starting number'), [tr('± mensen in de stap,', '~ people in the step,'), tr('of iets minder;', 'or a few fewer;'), tr('dan bijstellen', 'then adjust'), [tr('te ruim: niets', 'too loose: no change'), 'pm-mute'], [tr('te krap: wachten', 'too tight: waiting'), 'pm-mute']], b === 2));
    if (b >= 3) o.buffer = op(B * at(b, p, 3), box(242, tr('Lean-blik', 'Lean view'), [tr('supermarkt, vaste', 'a supermarket, a fixed'), tr('buffer', 'buffer'), [tr('ophoping = bottleneck', 'pile-up = bottleneck'), 'pm-on']], b === 3));
    const Cp = page(b, p, 4, -1);
    if (b >= 4) o.errs = op(Cp, box(54, tr('fouten', 'mistakes'), [tr('oprekken bij drukte', 'stretched when busy'), tr('per persoon, niet stap', 'per person, not step'), tr('geen afspraak bij vol', 'no rule for a full one')], b === 4) + cross(X1 - 14, 76));
    if (b >= 5) o.sys = op(Cp * at(b, p, 5), box(192, tr('discussie', 'debate'), [tr('één limiet voor het', 'one limit for the'), tr('hele systeem: simpeler', 'whole system: simpler'), [tr('vraag: klaar, en de', 'ask: done, and the'), 'pm-on'], [tr('volgende kolom vol?', 'next column is full?'), 'pm-on']], b === 5));
    return o;
  }

  // s4: the dairy plant's IT team
  // s4: the dairy plant's IT team
  function s4(b, p) {
    const o = { head: [tr('zuivelfabriek', 'dairy plant'), EX] };
    const A = page(b, p, 0, 2);
    o.dairy = op(A, box(54, tr('IT-team van 5', 'IT team of 5'), [tr('15 items onderhanden', '15 items in progress'), tr('3 per persoon', '3 per person'), [tr('6 weken per wens', '6 weeks per request'), 'pm-on']], b === 0));
    if (b >= 1) o.lims = op(A * at(b, p, 1), lines(220, [[tr('WIP-limieten:', 'WIP limits:'), 'pm-mute'], [tr('bouwen ≤ 4', 'build ≤ 4'), b === 1 ? 'pm-on' : 'pm-big'], [tr('testen ≤ 2', 'test ≤ 2'), b === 1 ? 'pm-on' : 'pm-big']]));
    const B = page(b, p, 2, -1);
    if (b >= 2) o.week1 = op(B, box(54, tr('week 1: testen vol', 'week 1: test full'), [tr('5e in bouwen? nee,', '5th in build? no,'), tr('hij helpt testen', 'he helps test'), [tr('zelfde dag 1 klaar', 'one done that day'), 'pm-on']], b === 2));
    if (b >= 3) o.after6 = op(B * at(b, p, 3), box(204, tr('na 6 weken', 'after 6 weeks'), [tr('6 tegelijk, niet 15', '6 at once, not 15'), [tr('± 2,5 week per wens', '~2.5 weeks a request'), 'pm-on']], true));
    return o;
  }

  // s7: the four flow measures; the trap in the words; lead time
  const CARDS = [s1, s2, s3, s4];

  function render(si, u) {
    camera(si, u);
    const { b, p } = beatOf(si, u);
    const o = CARDS[si](b, p);
    set(E.pHead, txt(X0, 38, o.head[0], 'pm-big') + txt(X1, 38, o.head[1], 'pm-mute', 'end'));
    for (const c of C.CUES) set(E[`p_${c}`], o[c] || '');
    set(E.bCards, board(si, b, p));
    set(E.bLim, limits(si, b, p));
    set(E.cMarks, weeks(si, b, p));
    helper(si, b, p);
  }

  return { render };
})();
