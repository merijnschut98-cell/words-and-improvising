// Dev tool, not shipped. Builds the lesson film "Lijmen, klinken, clinchen / Bonding, riveting, clinching" for the lesson
// eng.joining.bonding (level 1 of the topic Lijmen en mechanisch verbinden of Lassen en verbinden). Film split (11 Dec
// 2026): the old family film served four lessons and is split; this lesson keeps the id and gets its own film: the
// battery tray as the opening (why not weld), what structural adhesive does and asks, shear and peel, the bond line you
// cannot look into, blind and self-piercing rivets and how their quality is checked, clinching, how engineers choose and
// what is checked in production. The tray, its cards and the stage library are shared with eng.joining.rivets
// (room.mjs, stage-lib.js).
//
//   node films/eng.joining.bonding/build.mjs            build the page
//   node films/eng.joining.bonding/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.joining.bonding.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, WIDE, LEFTV, JOINT, TRAYV, css, stageScriptOf, k, label } from './room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const BO = 'eng.joining.bonding';

const spec = {
  id: BO,
  title: { nl: 'Lijmen, klinken, clinchen', en: 'Bonding, riveting, clinching' },
  lessons: [BO],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: ['cardsOf', 'render'] },
  scenes: [
    {
      id: 's1', lesson: BO, level: 1, still: 0.9, title: { nl: 'Waarom niet lassen', en: 'Why not weld' },
      beats: [
        { nl: 'Een batterijbak: aluminium profielen op stalen dwarsliggers. Lassen kan hier niet.', en: 'A battery tray: aluminium extrusions on steel crossmembers. Welding is out here.', focus: ['alu', 'steel'], points: ['ex.text.1'],
          say: { nl: 'Een batterijbak voor een elektrische bestelbus, met aluminium profielen op stalen dwarsliggers. Lassen kan hier niet.', en: 'A battery tray for an electric delivery van, with aluminium extrusions on steel crossmembers. Welding is out here.' } },
        { nl: 'Aluminium smelt rond {n:660} °C, staal rond {n:1500} °C, en waar ze mengen worden ze bros.', en: 'Aluminium melts near {n:660} °C, steel near {n:1500} °C, and where they mix they turn brittle.', focus: ['melt'], points: ['ex.text.1'],
          say: { nl: 'Aluminium smelt rond {n:660} graden, staal pas rond {n:1500}, en waar ze mengen ontstaan brosse kristallen. Daarom verbinden we ze koud.', en: 'Aluminium melts at about {n:660} degrees and steel only at about {n:1500}. Where they mix, brittle crystals form. So we join them cold.' } },
        { nl: '{n:14} meter {t:Constructielijm|constructielijm} plus {n:96} klinknagels, om de {n:30} mm.', en: '{n:14} metres of {t:Structural adhesive|structural adhesive} plus {n:96} rivets, every {n:30} mm.', cue: { Constructielijm: 'bead' }, focus: ['bead', 'rivets'], points: ['ex.text.2'],
          say: { nl: 'Het ontwerp is {n:14} meter dragende {t:Constructielijm|constructielijm} en {n:96} zelfponsende klinknagels, om de {n:30} millimeter. De nagels houden de delen vast terwijl de lijm in de oven uithardt.', en: 'The design is {n:14} metres of load-bearing {t:Structural adhesive|structural adhesive} and {n:96} self-piercing rivets, every {n:30} millimetres. The rivets hold the parts while the adhesive cures in the oven.' } },
        { nl: 'Lijm verbindt verschillende materialen zonder warmte, dicht af, dempt en verdeelt de belasting.', en: 'Adhesive joins different materials without heat, seals, damps and spreads the load.', focus: ['list'], points: ['t1.1'],
          say: { nl: 'Constructielijmen zijn epoxy, polyurethaan en acrylaat. Ze dichten af tegen water en dempen trillingen. Ze verdelen de belasting over een vlak in plaats van een paar punten, en dat helpt tegen vermoeiing.', en: 'Structural adhesives are epoxy, polyurethane and acrylic. They seal against water and damp vibration. They spread the load over an area instead of a few points, and that helps against fatigue.' } },
        { nl: 'Lijm vraagt schone, ontvette oppervlakken en tijd om uit te harden: epoxy in de lakoven, {n:180} °C.', en: 'Adhesive needs clean, degreased surfaces and time to cure: epoxy in the paint oven, {n:180} °C.', focus: ['list'], points: ['t1.2'],
          say: { nl: 'Lijm vraagt schone, ontvette oppervlakken en tijd om uit te harden. In de carrosseriebouw hardt epoxy uit in de lakoven, bij zo’n {n:180} graden.', en: 'Adhesive needs clean, degreased surfaces and time to cure. In car body building, epoxy cures in the paint oven, at about {n:180} degrees.' } },
      ],
    },
    {
      id: 's2', lesson: BO, level: 1, still: 0.9, title: { nl: 'Afschuiven of afpellen', en: 'Shear or peel' },
      beats: [
        { nl: 'Epoxy, polyurethaan en acrylaat: de families van dragende lijm.', en: 'Epoxy, polyurethane and acrylic: the families of structural adhesive.', focus: ['fam'], points: ['t1.1'],
          say: { nl: 'Epoxy is stijf en sterk, polyurethaan taaier en buigzamer, en acrylaat hardt snel uit.', en: 'Epoxy is stiff and strong, polyurethane tougher and more flexible, and acrylic cures fast.' } },
        { nl: 'Bij {t:Afschuiving|afschuiving} schuiven de delen langs elkaar: het hele lijmvlak draagt.', en: 'In {t:Shear|shear} the parts slide along each other: the whole bond area carries.', cue: { Afschuiving: 'shear' }, focus: ['shear'], points: ['t2.1'],
          say: { nl: 'Lijm is sterk op {t:Afschuiving|afschuiving}. De delen schuiven langs elkaar en het hele lijmvlak draagt mee.', en: 'Adhesive is strong in {t:Shear|shear}. The parts slide along each other and the whole bond area carries the load.' } },
        { nl: 'Bij {t:Afpellen|afpellen} trek je één rand open, als een sticker: een dun lijntje draagt alles.', en: 'In {t:Peel|peel} you pull one edge open, like a sticker: a thin line carries it all.', cue: { Afpellen: 'peel' }, focus: ['peel'], points: ['t2.1'],
          say: { nl: 'Maar lijm is zwak op {t:Afpellen|afpellen}. Trek je één rand open, zoals je een sticker lostrekt, dan zit alle belasting op een dun lijntje.', en: 'But adhesive is weak in {t:Peel|peel}. Pull one edge open, like peeling off a sticker, and all the load sits on a thin line.' } },
        { nl: 'In een lijmnaad kun je niet kijken: zit hij erin, is hij uitgehard, hecht hij?', en: 'You cannot look into a bond line: is it there, has it cured, does it stick?', focus: ['list'], points: ['t2.2'],
          say: { nl: 'En je kunt niet in een lijmnaad kijken. Zit hij erin en is hij uitgehard, en hecht hij wel? Een goede vraag is dan hoe we elke lijmnaad in productie controleren.', en: 'And you cannot look into a bond line. Is it there and has it cured, and does it stick? A good question is then how we check every bond line in production.' } },
      ],
    },
    {
      id: 's3', lesson: BO, level: 1, still: 0.9, title: { nl: 'Klinken en clinchen', en: 'Riveting and clinching' },
      beats: [
        { nl: 'Een blindklinknagel zet je vanaf één kant: de doorn stuikt de kraag op en breekt af.', en: 'A blind rivet is set from one side: the mandrel upsets the tail and snaps off.', focus: ['blind'], points: ['t3.1'],
          say: { nl: 'Een blindklinknagel, een popnagel, zet je vanaf één kant met een handtang. De doorn trekt de achterkant op tot een kraag en breekt dan af.', en: 'A blind rivet, a pop rivet, is set from one side with a hand tool. The mandrel pulls the far end up into a collar and then snaps off.' } },
        { nl: '{t:Zelfponsende klinknagels|Zelfponsende klinknagels} snijden door de bovenplaat en spreiden in de onderste.', en: '{t:Self-piercing rivets|Self-piercing rivets} cut through the top sheet and flare in the bottom one.', cue: { 'Zelfponsende klinknagels': 'spr' }, focus: ['spr'], points: ['t3.1'],
          say: { nl: '{t:Zelfponsende klinknagels|Zelfponsende klinknagels} worden door de bovenste plaat geperst en spreiden uit in de onderste, zonder voorgeboord gat. Een standaardmethode voor aluminium carrosserieën.', en: '{t:Self-piercing rivets|Self-piercing rivets} are pressed through the top sheet and flare out in the bottom one, without a pre-drilled hole. A standard method for aluminium bodies.' } },
        { nl: 'Kwaliteit: de kophoogte, kracht en slag van het gereedschap, doorgezaagde proefverbindingen.', en: 'Quality: the head height, the force and stroke of the tool, sawn-open test joints.', focus: ['list'], points: ['t3.2'],
          say: { nl: 'Massieve klinknagels zie je nog in de luchtvaart. De kwaliteit controleer je via de kophoogte, de kracht en slag die het gereedschap vastlegde, en doorgezaagde proefverbindingen.', en: 'Solid rivets you still see in aviation. You check the quality through the head height, the force and stroke the tool recorded, and sawn-open test joints.' } },
        { nl: '{t:Clinchen|Clinchen}: een stempel drukt beide platen in een matrijs, tot een knoop die haakt.', en: '{t:Clinching|Clinching}: a punch presses both sheets into a die, into a button that interlocks.', cue: { Clinchen: 'clinch' }, focus: ['clinch'], points: ['t4.1'],
          say: { nl: '{t:Clinchen|Clinchen} gaat met een stempel van hard staal. Die drukt beide platen in een matrijs tot een knoop die in elkaar haakt, zoals twee papieren bekertjes. Geen extra onderdeel en geen warmte.', en: '{t:Clinching|Clinching} uses a hard steel punch. It presses both sheets into a die until a button interlocks, like two paper cups. No extra part and no heat.' } },
        { nl: 'Clinchen is meestal zwakker dan een laspunt, maar goedkoop, snel en prima met gelakte plaat.', en: 'Clinching is usually weaker than a spot weld, but cheap, quick and fine with painted sheet.', focus: ['list'], points: ['t4.2'],
          say: { nl: 'Je ziet het in ventilatiekanalen, huishoudelijke apparaten en autodeuren. Meestal zwakker dan een laspunt, maar goedkoop, snel en prima met gecoate of gelakte plaat.', en: 'You see it in ventilation ducts, household appliances and car doors. Usually weaker than a spot weld, but cheap, quick and fine with coated or painted sheet.' } },
      ],
    },
    {
      id: 's4', lesson: BO, level: 1, still: 0.9, title: { nl: 'Kiezen en controleren', en: 'Choosing and checking' },
      beats: [
        { nl: 'Lijm plus nagels: de lijm draagt de afschuiving, de nagels vangen het afpellen aan de uiteinden.', en: 'Adhesive plus rivets: the adhesive carries the shear, the rivets catch the peel at the ends.', focus: ['bead', 'rivets'], points: ['ex.text.2'],
          say: { nl: 'Lijm plus nagels dus. De lijm draagt de afschuiving en houdt water buiten, en de nagels vangen het afpellen aan de uiteinden van de rups op.', en: 'Adhesive plus rivets, then. The adhesive carries the shear and keeps water out, and the rivets catch the peel at the ends of the bead.' } },
        { nl: 'Zelfde staal: lassen. Gemengd: lijm plus nagels. Moet het los voor service: bouten.', en: 'Same steel: weld. Mixed: adhesive plus rivets. Must it come apart for service: bolts.', focus: ['choose'], points: ['t5.1'],
          say: { nl: 'Voor hetzelfde staal met hoge sterkte, goedkoop, kies je lassen. Voor gemengde materialen, stijfheid bij een crash en afdichting kies je lijm plus klinknagels. En moet het uit elkaar voor service, dan bouten.', en: 'For the same steel with high strength, cheap, you choose welding. For mixed materials, stiffness in a crash and sealing you choose adhesive plus rivets. And if it must come apart for service, bolts.' } },
        { nl: 'Vier vragen: moet het los, welke materialen, afpellen of afschuiving, hoe controleren we het?', en: 'Four questions: must it come apart, which materials, peel or shear, how do we check it?', focus: ['list'], points: ['t5.2'],
          say: { nl: 'Vier vragen helpen. Moet het uit elkaar en welke materialen komen samen? Is de belasting afpellen of afschuiving, en hoe controleren we de verbinding in productie?', en: 'Four questions help. Must it come apart and which materials meet? Is the load peel or shear, and how do we check the joint in production?' } },
        { nl: 'In productie: een camera checkt elke rups, het gereedschap legt elke nagel vast, één bak per ploeg open.', en: 'In production: a camera checks every bead, the tool records every rivet, one tray per shift sawn open.', focus: ['list'], points: ['ex.text.3'],
          say: { nl: 'In productie checkt een camera elke rups op onderbrekingen, legt het klinkgereedschap kracht en slag van elke nagel vast, en wordt per ploeg één bak opengezaagd om kophoogte en lijmdekking te controleren.', en: 'In production a camera checks every bead for gaps, the riveting tool records force and stroke of every rivet, and per shift one tray is sawn open to check head height and adhesive coverage.' } },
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
const KEYS = [
  [WIDE, LEFTV, JOINT, WIDE, WIDE], // s1: the tray corner, the melting points, the bead and the rivets
  [WIDE, WIDE, WIDE, WIDE], // s2
  [TRAYV, JOINT, WIDE, WIDE, WIDE], // s3
  [JOINT, WIDE, WIDE, WIDE], // s4
];

const script = stageScriptOf(join(HERE, 'stage.js'), { keys: KEYS, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity|object/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
