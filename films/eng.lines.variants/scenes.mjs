// Dev tool, not shipped. The story of the variant films before the split: scenes s3 to s8 of the old film
// "Omstellen en varianten" (recipe and change parts, SMED, the mix at station 5, spreading heavy variants, heijunka, a
// fixed order) with their narration, kept in one place. Index 0 is the old scene s3. The films eng.lines.linechange,
// eng.lines.mixed and eng.lines.sequencing pick the scenes they need (scene(i, ...)), patch the beats and add their
// points. The old scenes s1 and s2 (lesson variants) became a text lesson.
export const LCH = 'eng.lines.linechange';
export const MXD = 'eng.lines.mixed';
export const SEQ = 'eng.lines.sequencing';
const OLD_SCENES = [
    {
      id: 's3', lesson: LCH, level: 2, still: 0.5, title: { nl: 'Recept en formaatdelen', en: 'Recipe and change parts' },
      beats: [
        { nl: 'De softwarehelft van omstellen: het {t:Recept|recept}, de instellingen per variant in de PLC.', en: 'The software half of a changeover: the {t:Recipe|recipe}, the settings per variant in the PLC.', cue: { Recept: 'hmi' } },
        { nl: 'De operator scant de order, en de machine laadt het juiste recept.', en: 'The operator scans the order, and the machine loads the right recipe.', cues: ['hmi'] },
        { nl: 'De hardwarehelft: het {t:Formaatdeel|formaatdeel}, een deel dat per variant verschilt, zoals een grijpervinger.', en: 'The hardware half: {t:Change part|change parts}, such as grip fingers that differ per variant.', cue: { Formaatdeel: 'fingers' } },
        { nl: 'Goede formaatdelen zitten op paspennen, met snelspanners, en staan klaar op een kar.', en: 'Good change parts sit on locating pins, with quick clamps, ready on a cart.', cues: ['cart'] },
      ],
    },
    {
      id: 's4', lesson: LCH, level: 2, still: 0.5, title: { nl: 'SMED: de omstelling gefilmd', en: 'SMED: the changeover filmed' },
      beats: [
        { nl: 'Gefilmd: {n:15} min zoeken, {n:20} min {n:6} delen wisselen, {n:15} min bijstellen. Samen {n:50}.', en: 'Filmed: {n:15} min searching, {n:20} min swapping {n:6} parts, {n:15} min adjusting. {n:50} in all.', cues: ['smed'] },
        { nl: '{t:SMED}: splits {t:Intern werk|intern werk}, alleen bij stilstand, van {t:Extern werk|extern werk}.', en: '{t:SMED}: split {t:Internal work|internal work}, only with the line stopped, from {t:External work|external work}.', cue: { SMED: 'smed', 'Intern werk': 'int', 'Extern werk': 'ext' } },
        { nl: 'Zoeken is extern werk: zet de delen vóór de stop klaar. Dan nog {n:35} minuten.', en: 'Searching is external work: set the parts out before the stop. Then {n:35} minutes are left.', cues: ['ext', 'cart'] },
        { nl: 'Paspennen en snelspanners: wisselen {n:10} minuten, bijstellen {n:5}. Samen {n:15}.', en: 'Locating pins and quick clamps: swapping {n:10} minutes, adjusting {n:5}. {n:15} in all.', cues: ['int'], read: { nl: '{n:2} × {n:35} = {n:70} min per dienst', en: '{n:2} × {n:35} = {n:70} min a shift' } },
      ],
    },
    {
      id: 's5', lesson: MXD, level: 3, still: 0.5, title: { nl: 'Station 5 en de mix', en: 'Station 5 and the mix' },
      beats: [
        { nl: '{t:Werkinhoud|Werkinhoud}: de seconden werk per product. Station {n:5}: S {n:100}, M {n:120}, L {n:160}.', en: '{t:Work content|Work content}: the seconds of work per product. Station {n:5}: S {n:100}, M {n:120}, L {n:160}.', cue: { Werkinhoud: 'work' } },
        { nl: 'Takt {n:120} s, mix {n:50}% S, {n:30}% M, {n:20}% L: gemiddeld {n:118} s. Op papier past het.', en: 'Takt {n:120} s, mix {n:50}% S, {n:30}% M, {n:20}% L: {n:118} s on average. On paper it fits.', cues: ['work'], read: { nl: '{n:0.5} × {n:100} + {n:0.3} × {n:120} + {n:0.2} × {n:160} = {n:118}', en: '{n:0.5} × {n:100} + {n:0.3} × {n:120} + {n:0.2} × {n:160} = {n:118}' } },
        { nl: 'Maar L zit {n:40} s boven de takt. Twee L achter elkaar: {n:80} s achter.', en: 'But L is {n:40} s over takt. Two L in a row: {n:80} s behind.', cues: ['lag'] },
        { nl: 'Eén S geeft maar {n:20} s terug. De operator schuift het volgende station in.', en: 'One S gives back only {n:20} s. The operator drifts into the next station.', cues: ['lag'] },
      ],
    },
    {
      id: 's6', lesson: MXD, level: 3, still: 0.5, title: { nl: 'Zware varianten spreiden', en: 'Spreading heavy variants' },
      beats: [
        { nl: 'Een {t:Volgorderegel|volgorderegel}: na elke L minstens twee S. Dan blijft het bij {n:40} s.', en: 'A {t:Sequencing rule|sequencing rule}: after every L at least two S. Then it stays at {n:40} s.', cue: { Volgorderegel: 'rule' }, cues: ['lag'] },
        { nl: 'Een {t:Vliegende kracht|vliegende kracht} springt bij waar een zware cyclus uitloopt.', en: 'A {t:Floater|floater} helps out where a heavy cycle runs over.', cue: { 'Vliegende kracht': 'floater' } },
        { nl: 'Een {t:Voormontage|voormontage} bouwt een deel van het L-werk ernaast, als één module.', en: 'A {t:Sub-assembly|sub-assembly} builds part of the L work beside the line, as one module.', cue: { Voormontage: 'sub' } },
        { nl: 'Weinig plek voor veel varianten: {t:Aanvoer in volgorde|aanvoer in volgorde}, onderdelen in bouwvolgorde.', en: 'Little room for many variants: {t:Sequenced supply|sequenced supply}, parts in build order.', cue: { 'Aanvoer in volgorde': 'rack' } },
      ],
    },
    {
      id: 's7', lesson: SEQ, level: 4, still: 0.5, title: { nl: 'Heijunka', en: 'Heijunka' },
      beats: [
        { nl: '{t:Heijunka}: mix en volume egaal over de dag, in een klein patroon dat zich herhaalt.', en: '{t:Heijunka}: mix and volume even over the day, in a small pattern that repeats.', cue: { Heijunka: 'pattern' } },
        { nl: 'Het lesvoorbeeld, een lasstation: per dag {n:180} A, {n:120} B, {n:60} C. Takt {n:70} s, {n:3} : {n:2} : {n:1}.', en: 'The lesson’s welding station: a day of {n:180} A, {n:120} B, {n:60} C. Takt {n:70} s, {n:3} : {n:2} : {n:1}.', cues: ['pattern'], read: { nl: '{n:25200} / {n:360} = {n:70} s', en: '{n:25200} / {n:360} = {n:70} s' } },
        { nl: 'Patroon A B A C A B, {n:60} keer per dag. De {t:Heijunka box|heijunka box} geeft het vrij.', en: 'Pattern A B A C A B, {n:60} times a day. The {t:Heijunka box|heijunka box} releases it.', cue: { 'Heijunka box': 'hbox' } },
        { nl: 'Alle C aan het eind: de lasser {n:30} minuten achter. Met het patroon hooguit {n:30} seconden.', en: 'All C at the end: the welder {n:30} minutes behind. With the pattern {n:30} seconds at most.', cues: ['pattern'], read: { nl: '{n:60} × {n:30} s = {n:1800} s', en: '{n:60} × {n:30} s = {n:1800} s' } },
      ],
    },
    {
      id: 's8', lesson: SEQ, level: 4, still: 0.5, title: { nl: 'Volgorde vast, lijn flexibel', en: 'A fixed order, a flexible line' },
      beats: [
        { nl: '{t:Bevroren volgorde|Bevroren volgorde}: het laatste stuk vóór de lijn verandert niet meer.', en: '{t:Frozen sequence|Frozen sequence}: the last stretch before the line no longer changes.', cue: { 'Bevroren volgorde': 'frozen' } },
        { nl: 'Leveranciers leveren in die volgorde. Een spoedorder ertussen geeft ontbrekende onderdelen.', en: 'Suppliers deliver in that order. A rush order pushed in gives missing parts.', cues: ['frozen', 'rack'] },
        { nl: '{t:Flexibele automatisering|Flexibele automatisering}: servo-assen volgen het recept, zonder omstellen.', en: '{t:Flexible automation|Flexible automation}: servo axes follow the recipe, without a changeover.', cue: { 'Flexibele automatisering': 'servo' } },
        { nl: 'Elke variant in elke volgorde. Pas dan kost heijunka geen omsteltijd.', en: 'Every variant in any order. Only then does heijunka cost no changeover time.', cues: ['servo', 'carriers'] },
      ],
    },
];
const OLD_SAY = [
  [ // s3 recipe and change parts
    { nl: 'Op een geautomatiseerde lijn heeft omstellen twee helften. De softwarehelft is het {t:Recept|recept}: een opgeslagen set instellingen per variant in de PLC, zoals snelheden, posities en robotprogramma’s.',
      en: 'On an automated line a changeover has two halves. The software half is the {t:Recipe|recipe}: a stored set of settings per variant in the PLC, such as speeds, positions and robot programs.' },
    { nl: 'Een verkeerd recept is een klassieke fout. Dus scant de operator de order, en laadt de machine het juiste.',
      en: 'A wrong recipe is a classic mistake. So the operator scans the order, and the machine loads the right one.' },
    { nl: 'De hardwarehelft is het {t:Formaatdeel|formaatdeel}: een onderdeel dat per variant verschilt, zoals deze grijpervingers.',
      en: 'The hardware half is the {t:Change part|change parts}: parts that differ per variant, such as these grip fingers.' },
    { nl: 'Goede formaatdelen zijn gemerkt, zitten op paspennen zodat ze zonder bijstellen goed zitten, gebruiken snelspanners in plaats van bouten, en staan klaar op een kar.',
      en: 'Good change parts are marked, sit on locating pins so they fit without adjusting, use quick clamps instead of bolts, and wait on a cart.' },
  ],
  [ // s4 SMED
    { nl: 'Film een omstelling van {n:50} minuten: {n:15} minuten zoeken, {n:20} minuten {n:6} formaatdelen wisselen, en {n:15} minuten bijstellen en proefdraaien.',
      en: 'Film a changeover of {n:50} minutes: {n:15} minutes searching, {n:20} minutes swapping {n:6} change parts, and {n:15} minutes adjusting and running trials.' },
    { nl: 'Met {t:SMED}, de methode van Shingo, splits je {t:Intern werk|intern werk}, dat alleen kan als de lijn stilstaat, van {t:Extern werk|extern werk}, dat kan terwijl hij nog draait.',
      en: 'With {t:SMED}, Shingo’s method, you split {t:Internal work|internal work}, which needs the line stopped, from {t:External work|external work}, which can happen while it still runs.' },
    { nl: 'Zoeken is extern werk. Zet de delen vóór de stop klaar op de kar: nog {n:35} minuten.',
      en: 'Searching is external work. Set the parts out on the cart before the stop: {n:35} minutes left.' },
    { nl: 'Paspennen en snelspanners brengen wisselen naar {n:10} minuten, en bijstellen naar {n:5}. Samen {n:15}. Bij twee omstellingen per dienst wint de lijn {n:70} minuten.',
      en: 'Locating pins and quick clamps bring swapping down to {n:10} minutes, and adjusting to {n:5}. {n:15} in all. With two changeovers a shift, the line gains {n:70} minutes.' },
  ],
  [ // s5 station 5 and the mix
    { nl: 'Op een gemengde lijn heeft elke variant per station een andere {t:Werkinhoud|werkinhoud}: de seconden werk aan dat product. Op station {n:5}: klein {n:100}, middel {n:120}, groot {n:160} seconden.',
      en: 'On a mixed line each variant has its own {t:Work content|work content} at each station: the seconds of work on that product. At station {n:5}: small {n:100}, medium {n:120}, large {n:160} seconds.' },
    { nl: 'De takt is {n:120} seconden, de mix {n:50} procent klein, {n:30} middel en {n:20} groot. Gewogen gemiddeld {n:118} seconden: op papier past het.',
      en: 'The takt is {n:120} seconds, the mix {n:50} percent small, {n:30} medium and {n:20} large. A weighted average of {n:118} seconds: on paper it fits.' },
    { nl: 'Maar de operator werkt elke cyclus zoals hij komt. Een grote zit {n:40} seconden boven de takt; twee achter elkaar zetten hem {n:80} seconden achter.',
      en: 'But the operator handles each cycle as it comes. A large one is {n:40} seconds over takt; two in a row put him {n:80} seconds behind.' },
    { nl: 'Een kleine geeft maar {n:20} terug. Hij schuift het volgende station in, en roept om hulp.',
      en: 'A small one gives back only {n:20}. He drifts into the next station, and calls for help.' },
  ],
  [ // s6 spreading heavy variants
    { nl: 'De volgorde telt dus net zo zwaar als de mix. Een {t:Volgorderegel|volgorderegel}: na elke grote minstens twee kleine. Dan blijft het bij {n:40} seconden.',
      en: 'So the order matters as much as the mix. A {t:Sequencing rule|sequencing rule}: after every large one, at least two small ones. Then it stays at {n:40} seconds.' },
    { nl: 'Een {t:Vliegende kracht|vliegende kracht}, een extra operator, springt bij waar een zware cyclus uitloopt.',
      en: 'A {t:Floater|floater}, an extra operator, helps wherever a heavy cycle runs over.' },
    { nl: 'Op termijn gaat variantwerk naar een {t:Voormontage|voormontage}: een zijstation dat een module bouwt, die in één keer op de lijn gaat.',
      en: 'In time, variant work moves to a {t:Sub-assembly|sub-assembly}: a side station that builds a module, which goes onto the line in one go.' },
    { nl: 'En voor alle varianten is geen plek aan de lijn. Dus kits, of {t:Aanvoer in volgorde|aanvoer in volgorde}: onderdelen in dezelfde volgorde als de producten.',
      en: 'And there is no room at the line for every variant. So kits, or {t:Sequenced supply|sequenced supply}: parts in the same order as the products.' },
  ],
  [ // s7 heijunka
    { nl: '{t:Heijunka} is egaliseren: mix en volume gelijkmatig over de dag bouwen, in een klein patroon dat zich herhaalt, in plaats van grote blokken.',
      en: '{t:Heijunka} is levelling: building the mix and volume evenly over the day, in a small repeating pattern, instead of big blocks.' },
    { nl: 'Het voorbeeld uit de les is een lasstation voor elektrische fietsen. De dagvraag is {n:180} A, {n:120} B en {n:60} C, met een takt van {n:70} seconden: een verhouding van {n:3} staat tot {n:2} staat tot {n:1}. Op de lijn hier staan ze voor klein, middel en groot.',
      en: 'The lesson’s example is a welding station for e-bike frames. Day demand is {n:180} A, {n:120} B and {n:60} C, with a takt of {n:70} seconds: a ratio of {n:3} to {n:2} to {n:1}. On the line here they stand for small, medium and large.' },
    { nl: 'Dus: A, B, A, C, A, B, {n:60} keer per dag. Een {t:Heijunka box|heijunka box} legt het patroon vast met kanbankaarten, een vakje per tijdsblok.',
      en: 'So: A, B, A, C, A, B, {n:60} times a day. A {t:Heijunka box|heijunka box} fixes the pattern with kanban cards, a slot per time interval.' },
    { nl: 'Komen alle zware C aan het eind van de dag, dan raakt de lasser {n:30} minuten achter: de dagelijkse overuren. Met het patroon loopt hij na één C hooguit {n:30} seconden uit, en de drie A’s daarna winnen dat terug. Maar alleen als wisselen geen omsteltijd kost.',
      en: 'If all the heavy C come at the end of the day, the welder falls {n:30} minutes behind: the daily overtime. With the pattern he runs at most {n:30} seconds over after one C, and the three A-frames after it win that back. But only if switching costs no changeover time.' },
  ],
  [ // s8 frozen sequence, flexible automation
    { nl: 'Ligt de volgorde vast, dan leveren leveranciers erin. Dat vraagt een {t:Bevroren volgorde|bevroren volgorde}: het laatste stuk vóór de lijn, vaak een aantal uren, dat niet meer verandert.',
      en: 'Once the order is fixed, suppliers deliver in it. That needs a {t:Frozen sequence|frozen sequence}: the last stretch before the line, often several hours, that no longer changes.' },
    { nl: 'Een spoedorder die je erin duwt, breekt de aanvoer, en geeft ontbrekende onderdelen.',
      en: 'A rush order pushed in breaks the supply, and gives missing parts.' },
    { nl: '{t:Flexibele automatisering|Flexibele automatisering} kan elke variant aan zonder om te stellen: servo-assen die het recept volgen, grijpers die op alles passen.',
      en: '{t:Flexible automation|Flexible automation} handles every variant without a changeover: servo axes that follow the recipe, grippers that fit everything.' },
    { nl: 'Het kost vooraf meer, maar dan bouwt elk station elke variant in elke volgorde. Vraag dus eerst: wat kost wisselen hier?',
      en: 'It costs more up front, but then every station builds every variant in any order. So ask first: what does switching cost here?' },
  ],
];


// The voice does not read colons: a colon or semicolon in the old narration becomes a full stop.
const spoken = (s) => s.replace(/[:;] (\{t:[^|{}]*\|)?(.)/g, (m, term, c) => `. ${term || ''}${c.toUpperCase()}`);
// A picked scene: the old caption, cues as focus, the old narration, then the patch per beat (any field, plus points).
// extra: whole new beats to insert, { at: n, beat }; keep: the old beats to keep (default all); id and title override.
export function scene(i, lesson, level, patch = {}, extra = [], keep = null, id = null, title = null) {
  const s = OLD_SCENES[i];
  const beats = s.beats.map((b, bi) => {
    const focus = [...new Set([...Object.values(b.cue || {}), ...(b.cues || [])])];
    const { cues, ...rest } = b;
    return { ...rest, focus: focus.length ? focus : null, say: { nl: spoken(OLD_SAY[i][bi].nl), en: spoken(OLD_SAY[i][bi].en) }, ...(patch[bi] || {}) };
  });
  const kept = keep ? beats.filter((b, bi) => keep.includes(bi)) : beats;
  for (const x of extra) kept.splice(x.at, 0, x.beat);
  return { id: id || `s${i + 1}`, lesson, level, still: s.still ?? 0.5, title: title || s.title, beats: kept };
}
