// Dev tool, not shipped. Builds the lesson film "Aandraaien: moment en voorspanning / Tightening: torque and preload"
// for the lesson eng.joining.bolting (level 2 of the topic Boutverbindingen of Lassen en verbinden). Film split
// (11 Dec 2026): the old film "Een bout aandraaien" served four lessons (bolts, bolting, tightening, jointdesign) and
// ran 340 s; it is split. This lesson keeps the id and gets its own film: the opening of the old film (a joint as a
// spring), the old scenes on tightening, on where the torque goes and on angle and audit, and gap beats for the points
// the old film missed (the property class and the preload of the lesson's own M10, the tools, the logged result, the
// paint mark, why bolts come loose and what helps). bolts and tightening became text lessons with pictures; jointdesign
// has its own film (films/eng.joining.jointdesign). The joint, the cards and the stage library are in this folder
// (room.mjs, stage-lib.js).
//
//   node films/eng.joining.bolting/build.mjs            build the page
//   node films/eng.joining.bolting/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.bolting.html: one offline page. The worked example of the lesson runs
// through it: a seat frame on four M10 bolts set to 50 Nm plus or minus 10 %, five breakaway torques (53, 52, 31, 54
// and 52 Nm) and a spindle log that shows four times OK.
import { join } from 'node:path';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, C, WIDE, JOINT, NUT, RUNC, HEADL, JOINTL, NUTL, WRENCHR, cam, css, stageScriptOf, k, HERE } from './room.mjs';

const ID = 'eng.joining.bolting';
const L2 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Aandraaien: moment en voorspanning', en: 'Tightening: torque and preload' },
  lessons: [L2],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cardsOf', 'slideSvg', 'kNText', 'render'] },
  scenes: [
    {
      id: 's1', lesson: L2, level: 2, still: 0.9, title: { nl: 'Een bout als veer', en: 'A bolt as a spring' },
      beats: [
        { nl: 'Een bout door twee platen, met sluitringen en een moer.', en: 'A bolt through two plates, with washers and a nut.', focus: ['bolt', 'washer', 'plates', 'nut'],
          say: { nl: 'Een bout door twee stalen platen, met sluitringen en een moer.', en: 'A bolt through two steel plates, with washers and a nut.' } },
        { nl: 'Aandraaien rekt de bout een fractie van een millimeter, als een stijve veer.', en: 'Tightening stretches the bolt a fraction of a millimetre, like a stiff spring.', focus: ['mbolt'], points: ['t1.1'],
          say: { nl: 'Aandraaien rekt de bout een fractie van een millimeter, als een stijve veer.', en: 'Tightening stretches the bolt a fraction of a millimetre, like a stiff spring.' } },
        { nl: 'Die spanning is de {t:Voorspanning|voorspanning}: zij houdt de verbinding bij elkaar, niet het moment.', en: 'That tension is the {t:Preload|preload}: it holds the joint together, not the torque.', cue: { Voorspanning: 'clamp' }, focus: ['clamp', 'mplates'], points: ['t1.1'],
          say: { nl: 'Die spanning heet {t:Voorspanning|voorspanning}. Zij klemt de platen op elkaar en houdt de verbinding bij elkaar, niet het moment.', en: 'That tension is called {t:Preload|preload}. It clamps the plates together and holds the joint together, not the torque.' } },
      ],
    },
    {
      id: 's2', lesson: L2, level: 2, still: 0.9, title: { nl: 'Moment, klasse en klemkracht', en: 'Torque, class and clamp load' },
      beats: [
        { nl: 'Het {t:Aanhaalmoment|aanhaalmoment} is de draaikracht op de sleutel: {n:50} Nm is {n:200} N op {n:25} cm.', en: '{t:Torque|Torque} is the turning force on the wrench: {n:50} Nm is {n:200} N on {n:25} cm.', cue: { Aanhaalmoment: 'torque' }, focus: ['torque', 'runner'], points: ['t1.2'],
          say: { nl: 'Het {t:Aanhaalmoment|aanhaalmoment} is de draaikracht op de sleutel, in newtonmeter. {n:50} newtonmeter is een duw van {n:200} newton op een sleutel van {n:25} centimeter.', en: '{t:Torque|Torque} is the turning force on the wrench, in newton metres. {n:50} newton metres is a push of {n:200} newtons on a wrench of {n:25} centimetres.' } },
        { nl: 'M10: draad van {n:10} mm. Klasse 8.8 is {n:800} MPa treksterkte; de vloeigrens is {n:80}% daarvan.', en: 'M10: a thread of {n:10} mm. Class 8.8 is {n:800} MPa tensile strength; yield is {n:80}% of that.', focus: ['klasse', 'yield'], points: ['t2.1'],
          say: { nl: 'Een M10 heeft een draad van {n:10} millimeter. Klasse acht punt acht op de kop is {n:800} megapascal treksterkte. De vloeigrens, waarboven hij blijvend rekt, ligt op {n:80}% daarvan.', en: 'An M10 has a thread of {n:10} millimetres. Class eight point eight on the head is {n:800} megapascals tensile strength. The yield strength, above which it stretches for good, lies at {n:80}% of that.' } },
        { nl: 'Zo’n {n:49} Nm geeft een M10 in 8.8 ongeveer {n:25} kN voorspanning; bij {n:37} kN vloeit hij.', en: 'About {n:49} Nm gives an M10 in 8.8 roughly {n:25} kN of preload; at {n:37} kN it yields.', focus: ['mbolt', 'clamp'], read: { nl: '{n:49} Nm → {n:25} kN', en: '{n:49} Nm → {n:25} kN' }, points: ['t2.2'],
          say: { nl: 'Zo’n {n:49} newtonmeter geeft een M10 ongeveer {n:25} kilonewton voorspanning, ruwweg {n:2.5} ton. Bij {n:37} kilonewton gaat hij vloeien.', en: 'Some {n:49} newton metres give an M10 about {n:25} kilonewtons of preload, roughly {n:2.5} tonnes. At {n:37} kilonewtons it yields.' } },
      ],
    },
    {
      id: 's3', lesson: L2, level: 2, still: 0.9, title: { nl: 'Waar het moment heen gaat', en: 'Where the torque goes' },
      beats: [
        { nl: 'Van het moment gaat {n:50}% naar wrijving onder de kop, {n:40}% in de draad; {n:10}% rekt de bout.', en: 'Of the torque {n:50}% goes to friction under the head, {n:40}% in the thread; {n:10}% stretches the bolt.', focus: ['pie'], points: ['t3.1'],
          say: { nl: 'Het moment is een indirecte maat. Grofweg {n:50}% gaat naar wrijving onder de kop, {n:40}% naar wrijving in de draad en maar {n:10}% rekt de bout.', en: 'Torque is only an indirect measure. Roughly {n:50}% goes to friction under the head, {n:40}% to friction in the thread and only {n:10}% stretches the bolt.' } },
        { nl: 'Olie, coating, vuil of roest: {n:25} tot {n:30}% meer of minder voorspanning bij hetzelfde moment.', en: 'Oil, coating, dirt or rust: {n:25} to {n:30}% more or less preload at the same torque.', focus: ['scatter'], points: ['t3.2'],
          say: { nl: 'Olie, coating, vuil of roest verandert de wrijving. Hetzelfde moment geeft dan {n:25} tot {n:30}% meer of minder voorspanning. Een geoliede bout op een droog moment kan zelfs voorbij zijn vloeigrens rekken.', en: 'Oil, coating, dirt or rust changes the friction. The same torque then gives {n:25} to {n:30}% more or less preload. An oiled bolt tightened to a dry torque can even stretch past its yield point.' } },
        { nl: 'Zelfs onder goede omstandigheden spreidt de voorspanning zo’n ±{n:25}%.', en: 'Even under good conditions the preload scatters about ±{n:25}%.', focus: ['scatter'], points: ['t3.2'],
          say: { nl: 'Zelfs onder goede omstandigheden spreidt de voorspanning bij aandraaien op moment zo’n {n:25}% naar boven en naar beneden.', en: 'Even under good conditions the preload scatters by about {n:25}% up and down when tightening on torque.' } },
      ],
    },
    {
      id: 's4', lesson: L2, level: 2, still: 0.9, title: { nl: 'Gereedschap en hoek', en: 'Tools and angle' },
      beats: [
        { nl: 'Klikmomentsleutel voor handwerk, pulsgereedschap, en een {t:Schroefspindel|schroefspindel} die moment en hoek regelt.', en: 'Click wrench for hand work, pulse tool, and a {t:Nutrunner|nutrunner} that controls torque and angle.', cue: { Schroefspindel: 'runner' }, focus: ['wrench', 'runner'], points: ['t4.1'],
          say: { nl: 'Voor handwerk is er de klikmomentsleutel. Pulsgereedschap draait met lucht in korte stoten aan. Een {t:Schroefspindel|schroefspindel} regelt en logt moment en hoek.', en: 'For hand work there is the click torque wrench. Pulse tools tighten with air in short bursts. A {t:Nutrunner|nutrunner} controls and logs torque and angle.' } },
        { nl: 'In de autoassemblage staat het resultaat van wielen en remmen per auto opgeslagen.', en: 'In car assembly the result for wheels and brakes is stored per car.', focus: ['list'], points: ['t4.1'],
          say: { nl: 'In de autoassemblage staat het resultaat van veiligheidsverbindingen, zoals wielen en remmen, per auto opgeslagen.', en: 'In car assembly the result of safety joints, such as wheels and brakes, is stored for every car.' } },
        { nl: '{t:Moment-hoek|Moment-hoek}: eerst een laag moment, dan een vaste hoek verder.', en: '{t:Torque-angle|Torque-angle}: first a low torque, then a fixed extra angle.', cue: { 'Moment-hoek': 'angle' }, focus: ['angle', 'nut'], points: ['t4.2'],
          say: { nl: 'Nauwkeuriger is {t:Moment-hoek|moment-hoek}. Eerst een laag moment dat de delen tegen elkaar trekt, dan een vaste hoek verder.', en: 'More precise is {t:Torque-angle|torque-angle}. First a low torque that pulls the parts together, then a fixed extra angle.' } },
      ],
    },
    {
      id: 's5', lesson: L2, level: 2, still: 0.9, title: { nl: 'De audit', en: 'The audit' },
      beats: [
        { nl: 'Een audit meet het {t:Losbreekmoment|losbreekmoment} met een gekalibreerde sleutel.', en: 'An audit measures the {t:Breakaway torque|breakaway torque} with a calibrated wrench.', cue: { Losbreekmoment: 'audit' }, focus: ['wrench', 'audit'], points: ['t4.2'],
          say: { nl: 'Een audit meet het {t:Losbreekmoment|losbreekmoment}, het moment waarbij een bout verder gaat draaien, met een gekalibreerde sleutel.', en: 'An audit measures the {t:Breakaway torque|breakaway torque}, the torque at which a bolt starts to turn again, with a calibrated wrench.' } },
        { nl: 'Of een verfstreep over bout en onderdeel: gebroken betekent gedraaid.', en: 'Or a paint stripe across bolt and part: broken means turned.', focus: ['paint'], points: ['t4.2'],
          say: { nl: 'Of een verfstreep over bout en onderdeel. Is de streep gebroken, dan draaide de bout nog.', en: 'Or a paint stripe across bolt and part. If the stripe is broken, the bolt has turned.' } },
        { nl: 'Voorbeeld: vier M10-bouten op {n:50} Nm ±{n:10}%. De audit meet {n:53}, {n:52}, {n:31}, {n:54} en {n:52} Nm.', en: 'Example: four M10 bolts at {n:50} Nm ±{n:10}%. The audit reads {n:53}, {n:52}, {n:31}, {n:54} and {n:52} Nm.', focus: ['audit'], points: ['ex.text.1'],
          say: { nl: 'Een stoelframe met vier bouten staat op {n:50} newtonmeter, plus of min {n:10}%. Het losbreekmoment ligt normaal dicht daarbij, vaak iets erboven. De audit vindt één keer {n:31}, en dat is een probleem.', en: 'A seat frame with four bolts is set to {n:50} newton metres, plus or minus {n:10}%. The breakaway torque is normally close to that, often a little above. The audit finds one at {n:31}, and that is a problem.' } },
        { nl: 'Het log toont vier keer OK, maar twee op dezelfde bout; de vierde was op gevoel.', en: 'The log shows four times OK, but two on the same bolt; the fourth was by feel.', focus: ['audit'], points: ['ex.text.2'],
          say: { nl: 'Het log toont vier keer goed, maar twee keer dezelfde bout, want een al vaste bout nog eens aandraaien geeft direct goed. En de vierde bout was op gevoel aangedraaid.', en: 'The log shows four times good, but the same bolt twice, because tightening an already tight bolt again gives good straight away. And the fourth bolt was tightened by feel.' } },
        { nl: 'De oplossing: positiebewaking, zodat elke positie één keer telt.', en: 'The fix: position monitoring, so each position counts once.', focus: ['list'], points: ['ex.text.3'],
          say: { nl: 'De oplossing is positiebewaking, zodat elke boutpositie maar één keer telt.', en: 'The fix is position monitoring, so each bolt position counts only once.' } },
      ],
    },
    {
      id: 's6', lesson: L2, level: 2, still: 0.9, title: { nl: 'Waarom bouten loskomen', en: 'Why bolts come loose' },
      beats: [
        { nl: 'Trillingen laten de verbinding zijdelings schuiven: de moer draait terug.', en: 'Vibration slides the joint sideways: the nut turns back.', focus: ['nut', 'plates'], points: ['t5.1'],
          say: { nl: 'Trillingen laten de verbinding zijdelings schuiven, en dan draait de moer terug.', en: 'Vibration makes the joint slide sideways, and then the nut turns back.' } },
        { nl: '{t:Zetting|Zetting}: ruwe vlakken of verf worden platgedrukt, en voorspanning verdwijnt.', en: '{t:Settling|Settling}: rough surfaces or paint flatten, and preload is lost.', cue: { Zetting: 'settle' }, focus: ['settle'], points: ['t5.1'],
          say: { nl: 'Of door {t:Zetting|zetting}. Ruwe vlakken of verf onder de kop worden platgedrukt.', en: 'Or through {t:Settling|settling}. Rough surfaces or paint under the head flatten.' } },
        { nl: 'Of er was vanaf het begin te weinig voorspanning.', en: 'Or there was too little preload from the start.', focus: ['clamp'], points: ['t5.1'],
          say: { nl: 'Of er was vanaf het begin te weinig voorspanning.', en: 'Or there was too little preload from the start.' } },
        { nl: 'Juiste voorspanning, langere bouten, flenskoppen en geen verf in de verbinding.', en: 'The right preload, longer bolts, flange heads and no paint in the joint.', focus: ['list'], points: ['t5.2'],
          say: { nl: 'Het middel is de juiste voorspanning. Langere bouten rekken meer, dus zetting kost minder. Ook helpen flenskoppen en geen verf.', en: 'The remedy is the right preload. Longer bolts stretch more, so settling costs less. Flange heads and no paint help too.' } },
        { nl: 'Veerringen helpen niet in trillingsproeven; schroefdraadborging wel.', en: 'Spring washers do not help in vibration tests; thread locking does.', focus: ['lock', 'lockb'], points: ['t5.2'],
          say: { nl: 'Veerringen helpen niet in trillingsproeven. Schroefdraadborging, een lijm die in de draad uithardt, wel.', en: 'Spring washers do not help in vibration tests. Thread locking, an adhesive that cures in the thread, does.' } },
        { nl: 'De vraag: welke voorspanning hebben we nodig, en hoe weten we dat we die halen?', en: 'The question: what preload do we need, and how do we know we reach it?', focus: ['list'], points: ['t5.2'],
          say: { nl: 'Een goede vraag is welke voorspanning we nodig hebben, en hoe we weten dat we die halen.', en: 'A good question is what preload we need, and how we know we reach it.' } },
      ],
    },
  ],
  skip: [],
};

// the scene lengths follow the words: the captions are readable, the narration fits (about 2.7 words a second)
const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}

// ---------------------------------------------------------------- cameras: one framing per beat of every scene
const NUTC = cam([0, 0, 40], 100); // the paint stripe, close
const KEYS = [
  [JOINT, WIDE, WIDE], // s1: the joint, then the section card
  [RUNC, HEADL, JOINTL], // s2: the spindle comes down and the torque card, the class on the right, the preload
  [WIDE, WIDE, WIDE], // s3: cards over the bench
  [WRENCHR, RUNC, NUTL], // s4: the wrench on the right and its card on the left, the spindle, the nut
  [WRENCHR, NUTC, WRENCHR, WIDE, WIDE], // s5
  [JOINTL, JOINTL, JOINTL, WIDE, JOINTL, WIDE], // s6: the section on the right, the nut on the left
];

// ---------------------------------------------------------------- page
const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });
const label = {
  nl: 'Een boutverbinding in doorsnede op een werkbank: een zeskantbout door twee stalen platen op twee steunblokken, met sluitringen en een moer, een schroefspindel erboven, een momentsleutel en een flesje borgmiddel; daarover kaarten met het aanhaalmoment, de sterkteklasse, waar het moment heen gaat, de spreiding in voorspanning, het moment-hoekverloop, een audit van losbreekmomenten en de redenen waarom bouten loskomen.',
  en: 'A bolted joint in section on a workbench: a hex bolt through two steel plates on two support blocks, with washers and a nut, a nutrunner above, a torque wrench and a bottle of threadlocker; over it cards with the torque, the property class, where the torque goes, the scatter in preload, the torque-angle curve, an audit of breakaway torques and the reasons why bolts come loose.',
};

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
