// Dev tool, not shipped. Builds the lesson film "Een puntlas in 300 ms / A spot weld in 300 ms" for the lesson
// eng.joining.spot (level 1 of the topic Puntlassen of Lassen en verbinden). Film split pilot (11 Dec 2026): the old
// film served four lessons (spot, spotwear, spotquality, spotlobe) and ran 285 s; it is split. This one keeps the id and
// carries every point of its own lesson (s0 to s4 of the old film, a scene on the lens rule and the numbers of the
// worked example). Its sister is films/eng.joining.spotwear; spotquality and spotlobe became text lessons. The robot,
// its gun and the stage library are in this folder (room.mjs, stage-lib.js).
//
//   node films/eng.joining.spot/build.mjs            build the page
//   node films/eng.joining.spot/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.spot.html: one offline page. The worked example of the lesson runs
// through it: 1,2 mm galvanised sheets on 9,5 kA and a Ø6 tip face (336 A per mm²), a jammed dresser, 500 welds later
// Ø7,5 (215 A per mm², 36 % less), and a lens of 3,8 mm under the minimum of 4,4 mm.
import { join } from 'node:path';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { beatStarts, wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svgOf, P, W, H, C, SB, WELDS, DRESS_X, cam, css, stageScriptOf, beatTimes, k, HERE } from './room.mjs';

const ID = 'eng.joining.spot';
const L1 = 'eng.joining.spot';

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Een puntlas in 300 ms', en: 'A spot weld in 300 ms' },
  lessons: [L1],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['dentSvg', 'loupeSvg', 'biwSvg', 'timelineSvg', 'heatSvg', 'stepperSvg', 'ruleSvg', 'drawWorld', 'render'] },
  scenes: [
    {
      id: 's1', lesson: L1, level: 1, still: 0.66, title: { nl: 'Hoe puntlassen werkt', en: 'How spot welding works' },
      beats: [
        { nl: 'Puntlassen verbindt overlappende stalen platen op losse punten, zoals steken.', en: 'Spot welding joins overlapping steel sheets at single points, like stitches.', focus: 'sheets', points: ['t1.1'],
          say: { nl: 'Twee of drie stalen platen liggen over elkaar. Puntlassen verbindt ze op losse punten, als steken.', en: 'Two or three steel sheets overlap. Spot welding joins them at single points, like stitches.' } },
        { nl: 'Een lastang aan een robot knijpt de platen tussen twee koperen elektroden.', en: 'A weld gun on a robot squeezes the sheets between two copper electrodes.', focus: 'gun', points: ['t1.1', 't3.1'],
          say: { nl: 'Een lastang is een zware tang aan een robot. Hij knijpt de platen tussen twee koperen elektroden, de kappen. De elektrodekracht is zo’n {n:2} tot {n:4} kilonewton. Eén kilonewton is ongeveer het gewicht van {n:100} kilo.', en: 'A weld gun is a heavy gun on a robot. It squeezes the sheets between two copper electrodes, the tips. The electrode force is about {n:2} to {n:4} kilonewtons. One kilonewton is roughly the weight of {n:100} kilos.' } },
        { nl: 'De transformator maakt een enorme stroom: {n:8} tot {n:12} kA, bij een lage spanning.', en: 'The transformer makes a huge current: {n:8} to {n:12} kA, at a low voltage.', focus: 'transformer', points: ['t1.1'],
          say: { nl: 'De transformator op de tang maakt een enorme stroom van {n:8} tot {n:12} kiloampère, dus {n:8000} tot {n:12000} ampère. Hij loopt maar {n:200} tot {n:400} milliseconden, bij een paar volt.', en: 'The transformer on the gun makes a huge current of {n:8} to {n:12} kiloamps, so {n:8000} to {n:12000} amps. It flows for only {n:200} to {n:400} milliseconds, at a few volts.' } },
        { nl: 'De stroom loopt van kap naar kap; waar de platen elkaar raken, smelt het staal.', en: 'The current runs from tip to tip; where the sheets touch, the steel melts.', focus: 'caps', points: ['t1.2'],
          say: { nl: 'De stroom loopt van kap naar kap, door beide platen. Het metaal biedt weerstand en wordt heet waar de platen elkaar raken, en daar smelt het staal.', en: 'The current runs from tip to tip, through both sheets. The metal resists the current and gets hot where the sheets touch, and there the steel melts.' } },
        { nl: 'Water koelt de kappen van binnen, zodat het koper zelf niet smelt.', en: 'Water cools the tips from inside, so the copper itself does not melt.', focus: 'water',
          say: { nl: 'Water koelt de kappen van binnen, zodat het koper zelf niet smelt.', en: 'Water cools the tips from inside, so the copper itself does not melt.' } },
      ],
    },
    {
      id: 's2', lesson: L1, level: 1, still: 0.8, title: { nl: 'Duizenden punten', en: 'Thousands of welds' },
      beats: [
        { nl: 'Een {t:Body-in-white|body-in-white} heeft {n:4000} tot {n:5000} laspunten.', en: 'A {t:Body-in-white|body-in-white} has {n:4000} to {n:5000} spot welds.', cue: { 'Body-in-white': 'biw' }, focus: 'biw', points: ['t2.1'],
          say: { nl: 'Een {t:Body-in-white|body-in-white}, de kale carrosserie voor het lakken, telt {n:4000} tot {n:5000} laspunten. Op de vloer zie je vonkenregens, en bij elk punt hoor je een scherpe klak.', en: 'A {t:Body-in-white|body-in-white}, the bare car body before painting, has {n:4000} to {n:5000} spot welds. On the floor you see showers of sparks, and at every weld you hear a sharp clack.' } },
        { nl: 'Snel, goedkoop en zonder geschoolde lasser.', en: 'Fast, cheap and no skilled welder needed.', focus: 'gun', points: ['t2.2'],
          say: { nl: 'Puntlassen is snel, minder dan een seconde per punt. Het is goedkoop en het vraagt geen geschoolde lasser.', en: 'Spot welding is fast, less than a second a weld. It is cheap and it needs no skilled welder.' } },
        { nl: 'Alleen op overlappende plaat van {n:0.6} tot {n:3} mm; van buiten zie je niet of een punt goed is.', en: 'Only on overlapping sheet of {n:0.6} to {n:3} mm; from outside you cannot see if a weld is good.', focus: 'sheets', points: ['t2.2'],
          say: { nl: 'Maar het werkt alleen op overlappende plaat, meestal {n:0.6} tot {n:3} millimeter dik. En van buiten zie je niet of een punt goed is.', en: 'But it only works on overlapping sheet, usually {n:0.6} to {n:3} millimetres thick. And from outside you cannot see if a weld is good.' } },
      ],
    },
    {
      id: 's3', lesson: L1, level: 1, still: 0.9, title: { nl: 'Knijpen, stroom, vasthouden', en: 'Squeeze, weld, hold' },
      beats: [
        { nl: 'Knijpen, dan {n:300} ms stroom, dan nog even vasthouden.', en: 'Squeeze, then {n:300} ms of current, then hold for a moment.', focus: 'timeline', points: ['t3.1'],
          say: { nl: 'Nu vertraagd. Een punt hangt af van drie hoofdinstellingen, de stroom, de lastijd en de elektrodekracht. De tang knijpt eerst, dan loopt {n:9.5} kiloampère {n:300} milliseconden lang, en daarna houdt hij nog even vast.', en: 'Now slowed down. A weld depends on three main settings, the current, the weld time and the electrode force. The gun squeezes first, then {n:9.5} kiloamps flow for {n:300} milliseconds, and then it holds on a moment.' } },
        { nl: 'Tussen de platen groeit een {t:Laslens|laslens}: gesmolten staal, {n:4} tot {n:7} mm breed.', en: 'Between the sheets a {t:Nugget|nugget} grows: molten steel, {n:4} to {n:7} mm across.', cue: { Laslens: 'nugget' }, focus: 'nugget', points: ['t1.2'],
          say: { nl: 'Tussen de platen groeit een lensje gesmolten staal, dat stolt tot de las. Dat is de {t:Laslens|laslens}, {n:4} tot {n:7} millimeter breed. Er is geen toevoegmateriaal en er is geen gas.', en: 'Between the sheets a lens of molten steel grows, which freezes into the weld. That is the {t:Nugget|nugget}, {n:4} to {n:7} millimetres across. There is no filler material and no gas.' } },
        { nl: '{t:Stroomdichtheid|Stroomdichtheid}: {n:9500} A over {n:28.3} mm² is {n:336} A per mm².', en: '{t:Current density|Current density}: {n:9500} A over {n:28.3} mm² is {n:336} A per mm².', cue: { Stroomdichtheid: 'face' }, focus: 'face', read: { nl: '{n:9500} A / {n:28.3} mm² = {n:336} A/mm²', en: '{n:9500} A / {n:28.3} mm² = {n:336} A/mm²' }, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld last de tang twee verzinkte platen van {n:1.2} millimeter op {n:9.5} kiloampère, {n:300} milliseconden en {n:3} kilonewton. Het kapvlak is {n:6} millimeter in doorsnede, dus {n:28.3} vierkante millimeter. De stroom per vierkante millimeter is de {t:Stroomdichtheid|stroomdichtheid}. {n:9500} ampère door {n:28.3} vierkante millimeter geeft {n:336}.', en: 'In the example the gun welds two galvanised sheets of {n:1.2} millimetres at {n:9.5} kiloamps, {n:300} milliseconds and {n:3} kilonewtons. The tip face is {n:6} millimetres across, so {n:28.3} square millimetres. The current per square millimetre is the {t:Current density|current density}. {n:9500} amps through {n:28.3} square millimetres gives {n:336}.' } },
      ],
    },
    {
      id: 's4', lesson: L1, level: 1, still: 0.6, title: { nl: 'Te veel, te weinig', en: 'Too much, too little' },
      beats: [
        { nl: 'Warmte groeit met de stroom in het kwadraat: {n:10}% meer stroom, {n:21}% meer warmte.', en: 'Heat grows with the current squared: {n:10}% more current, {n:21}% more heat.', focus: 'heat', read: { nl: '1,1² = 1,21', en: '1.1² = 1.21' }, points: ['t3.1'],
          say: { nl: 'Warmte is stroom in het kwadraat, maal weerstand, maal tijd. Tien procent meer stroom geeft dus zo’n {n:21} procent meer warmte.', en: 'Heat is current squared, times resistance, times time. Ten percent more current therefore gives about {n:21} percent more heat.' } },
        { nl: 'Te veel warmte: {t:Uitspatten|uitspatten}. Gesmolten staal spat als vonken weg.', en: 'Too much heat: {t:Expulsion|expulsion}. Molten steel sprays out as sparks.', cue: { Uitspatten: 'spatter' }, focus: 'spatter', points: ['t3.2'],
          say: { nl: 'Te veel warmte geeft {t:Uitspatten|uitspatten}. Gesmolten metaal spat als vonken weg, met diepe deuken en een zwakkere verbinding als gevolg.', en: 'Too much heat gives {t:Expulsion|expulsion}. Molten metal sprays out as sparks, with deep dents and a weaker joint as the result.' } },
        { nl: 'Te weinig: een plakpunt, dat er goed uitziet maar niets houdt.', en: 'Too little: a stick weld that looks fine but holds nothing.', focus: 'nugget', points: ['t3.2'],
          say: { nl: 'Te weinig warmte geeft een kleine lens of geen lens. Dat is een plakpunt, dat er goed uitziet maar niets houdt.', en: 'Too little heat gives a small nugget or none. That is a stick weld, which looks fine but holds nothing.' } },
      ],
    },
    {
      id: 's5', lesson: L1, level: 1, still: 0.9, title: { nl: 'Hoe groot moet de lens zijn?', en: 'How big must the lens be?' },
      beats: [
        { nl: 'De lensdiameter is de kwaliteitsmaat: minstens 4 × √t.', en: 'The nugget diameter is the quality measure: at least 4 × √t.', focus: ['rule', 'nugget'], points: ['t4.1'],
          say: { nl: 'De lensdiameter is de kwaliteitsmaat. Een gangbare vuistregel is dat de lens minstens vier maal de wortel uit t moet zijn. Daarin is t de dikte van de dunste plaat in millimeter.', en: 'The nugget diameter is the quality measure. A common rule of thumb is that the nugget must be at least four times the square root of t. There t is the thickness of the thinnest sheet in millimetres.' } },
        { nl: '{n:1} mm plaat: lens van {n:4} mm. {n:2} mm plaat: {n:5.7} mm.', en: '{n:1} mm sheet: a {n:4} mm nugget. {n:2} mm sheet: {n:5.7} mm.', focus: 'rule', points: ['t4.1'],
          say: { nl: 'Voor {n:1} millimeter plaat is dat {n:4} millimeter. Voor {n:2} millimeter plaat is het zo’n {n:5.7} millimeter. Autobouwers verschillen, want sommige eisen vijf maal de wortel uit t. Kijk dus in de specificatie.', en: 'For {n:1} millimetre sheet that is {n:4} millimetres. For {n:2} millimetre sheet it is about {n:5.7} millimetres. Carmakers differ, because some demand five times the square root of t. So look in the specification.' } },
        { nl: 'De maat zie je niet: je breekt proefstukken of meet met ultrageluid.', en: 'You cannot see the size: you break test pieces or measure with ultrasound.', focus: 'rule', points: ['t4.2'],
          say: { nl: 'De maat ken je alleen door proefstukken uit elkaar te breken, met de beiteltest of de peeltest, of door met ultrageluid te meten. Vraag dus hoe vaak we de lenzen per robot controleren, en wat er gebeurt als er een te klein is.', en: 'You only know the size by breaking test pieces apart, with the chisel test or the peel test, or by measuring with ultrasound. So ask how often we check the nuggets per robot, and what happens when one is too small.' } },
      ],
    },
    {
      id: 's6', lesson: L1, level: 1, still: 0.5, title: { nl: 'Kappen slijten', en: 'Tips wear' },
      beats: [
        { nl: 'De kappen slijten: platter en breder.', en: 'The tips wear: flatter and wider.', focus: ['cap', 'face'], points: ['t5.1'],
          say: { nl: 'De koperen kappen slijten. Ze paddenstoelen uit, worden platter en breder, en dezelfde stroom verdeelt zich over een groter vlak.', en: 'The copper tips wear. They mushroom out, get flatter and wider, and the same current spreads over a larger area.' } },
        { nl: 'Na {n:500} punten is het kapvlak Ø{n:7.5} mm: {n:215} A per mm², {n:36}% minder.', en: 'After {n:500} welds the tip face is Ø{n:7.5} mm: {n:215} A per mm², {n:36}% less.', focus: 'face', read: { nl: '{n:9500} A / {n:44.2} mm² = {n:215} A/mm²', en: '{n:9500} A / {n:44.2} mm² = {n:215} A/mm²' }, points: ['t5.1', 'ex.text.2'],
          say: { nl: 'De stroom per vierkante millimeter kapvlak daalt, en de lens krimpt. In het voorbeeld loopt de kappenfrees vast en niemand merkt het. Na {n:500} punten is het kapvlak {n:7.5} millimeter, dus {n:44.2} vierkante millimeter. De stroomdichtheid zakt naar {n:215}, dat is {n:36} procent minder.', en: 'The current per square millimetre of tip face drops, and the nugget shrinks. In the example the tip dresser jams and nobody notices. After {n:500} welds the tip face is {n:7.5} millimetres, so {n:44.2} square millimetres. The current density falls to {n:215}, which is {n:36} percent less.' } },
        { nl: 'De lens krimpt van {n:5.5} naar {n:3.8} mm, onder het minimum van {n:4.4} mm.', en: 'The nugget shrinks from {n:5.5} to {n:3.8} mm, under the minimum of {n:4.4} mm.', focus: 'nugget', read: { nl: '4 × √{n:1.2} = {n:4.4} mm', en: '4 × √{n:1.2} = {n:4.4} mm' }, points: ['ex.text.3'],
          say: { nl: 'De lens krimpt van {n:5.5} naar zo’n {n:3.8} millimeter. Dat is onder het minimum van de fabriek, want vier maal de wortel uit {n:1.2} is {n:4.4}. De dagelijkse beiteltest vangt het, maar twee ploegen aan carrosserieën moeten worden nagekeken.', en: 'The nugget shrinks from {n:5.5} to about {n:3.8} millimetres. That is under the minimum of the factory, because four times the square root of {n:1.2} is {n:4.4}. The daily chisel test catches it, but two shifts of car bodies must be re-checked.' } },
        { nl: '{t:Kappenfrezen|Kappenfrezen}: een kleine frees snijdt de kappen weer op maat.', en: '{t:Tip dressing|Tip dressing}: a small cutter reshapes the tips.', cue: { Kappenfrezen: 'dresser' }, focus: 'dresser', points: ['t2.1', 't5.2'],
          say: { nl: 'Daarom zwaait de tang om de paar honderd punten naar de kappenfrees. Die snijdt de koperen kappen weer in vorm. Dat heet {t:Kappenfrezen|kappenfrezen}. Op verzinkt staal gebeurt het vaak om de {n:200} punten, omdat zink het koper aantast.', en: 'So every few hundred welds the gun swings to the tip dresser. It cuts the copper tips back into shape. That is called {t:Tip dressing|tip dressing}. On galvanised steel it often happens every {n:200} welds, because zinc attacks the copper.' } },
        { nl: 'De {t:Stepper|stepper} verhoogt de stroom stap voor stap tot het volgende frezen.', en: 'The {t:Stepper|stepper} raises the current step by step until the next dressing.', cue: { Stepper: 'stepper' }, focus: 'stepper', points: ['t5.2'],
          say: { nl: 'De tweede tegenmaatregel is de {t:Stepper|stepper}. Dat is een besturingsfunctie die de stroom verhoogt naarmate het aantal punten oploopt. Zo blijft de stroomdichtheid gelijk tot het volgende frezen.', en: 'The second countermeasure is the {t:Stepper|stepper}. It is a control function that raises the current as the number of welds goes up. That keeps the current density the same until the next dressing.' } },
        { nl: 'Punten te klein? Check eerst de frees, pas dan de stroom.', en: 'Welds too small? Check the dresser first, the current after.', focus: 'dresser',
          say: { nl: 'Zijn de punten te klein? Kijk dan eerst of de frees echt snijdt, en pas daarna naar de stroom. Niet zomaar de stroom opdraaien.', en: 'Are the welds too small? First check that the dresser really cuts, and only then the current. Do not just turn the current up.' } },
      ],
    },
  ],
  skip: [],
};

// the scene lengths follow the words: the captions are readable, the narration fits (about 2.8 words a second)
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}
beatTimes(spec.scenes, plainWords, beatStarts);

// ---------------------------------------------------------------- cameras (one move per scene)
// the intro, beat by beat: the sheets, the gun on its robot, the transformer, the tips, the hoses
C.INTRO = [cam([0, 0, SB], 500), cam([WELDS[0] + 10, -70, 110], 470), cam([WELDS[0], -150, 96], 270), cam([WELDS[0], 0, SB + 4], 200), cam([WELDS[0] + 6, -64, 100], 340)];
const dressAt = C.B[5][3]; // the beat in which the gun goes to the dresser
const CAM = [
  { intro: true },
  { from: cam([-20, -40, 80], 470, [170, 230]), to: cam([10, -40, 80], 440, [170, 230]) },
  { from: cam([WELDS[2], 0, SB], 300, [190, 230]), to: cam([WELDS[2], 0, SB], 240, [180, 220]) },
  { from: cam([WELDS[4], 0, SB], 260, [180, 220]), to: cam([WELDS[4], 0, SB], 240, [180, 220]) },
  { from: cam([WELDS[4], 0, SB], 260, [180, 220]), to: cam([WELDS[4], 0, SB], 240, [180, 220]) },
  { from: cam([WELDS[5], 0, SB + 20], 360, [190, 220]), to: cam([DRESS_X - 20, 0, SB + 20], 360, [190, 220]), a: dressAt, b: dressAt + 0.05 },
];

// ---------------------------------------------------------------- page
const svg = svgOf(['lead', 'loupe', 'biw', 'timeline', 'heat', 'stepper', 'rule']);
const script = stageScriptOf(join(HERE, 'stage.js'), { cams: CAM });
const label = {
  nl: 'Een robot met een puntlastang boven twee overlappende stalen platen op een opspantafel: de transformator, de koperen elektrodekappen, de koelwaterslangen en een kappenfrees; daarnaast een doorsnede van het laspunt met de groeiende laslens, een carrosserie, een tijdgrafiek, een regel voor de lensmaat en de stroom van de stepper.',
  en: 'A robot with a spot-weld gun over two overlapping steel sheets on a fixture table: the transformer, the copper electrode tips, the cooling-water hoses and a tip dresser; beside them a section of the weld with the growing nugget, a car body, a time chart, a rule for the nugget size and the current of the stepper.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
