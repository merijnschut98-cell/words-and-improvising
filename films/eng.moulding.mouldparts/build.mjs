// Dev tool, not shipped. Builds the lesson film "Delen van de matrijs / Parts of the mould" for the lesson
// eng.moulding.mouldparts (level 2 of the topic Matrijzen of Spuitgieten). Film split (11 Dec 2026): the old film
// (id eng.moulding.moulds) served four lessons and is retired. This film has a short opening, the old scenes on gates
// and cooling and on releasing the part, and beats that carry the rest of the lesson (the route of the plastic, the
// ejector plate, the cost of slides, the worked example with its runner share, regrind and the hot-runner question).
// Its sister is films/eng.moulding.tooling; the mould and the stage library are in films/eng.moulding.moulds.
//
//   node films/eng.moulding.mouldparts/build.mjs            build the page
//   node films/eng.moulding.mouldparts/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.moulding.mouldparts.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.moulding.moulds/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const MP = 'eng.moulding.mouldparts';
const { SPRV, RUNV, OPENV, LEFT_M, LEFT_O, GATEV, GATEO, DRAFTV, HOLEV, SLIDEW } = FILM_CAMS;
const KEYS = [
  [OPENV], // s1 opening
  [RUNV, GATEV, GATEO, LEFT_M], // s2 gates and cooling
  [LEFT_O, DRAFTV, HOLEV, SLIDEW, SLIDEW], // s3 releasing the part
  [LEFT_M, LEFT_M, LEFT_M, SPRV], // s4 a housing in two cavities
];
const spec = {
  id: MP,
  title: { nl: 'Delen van de matrijs', en: 'Parts of the mould' },
  lessons: [MP],
  checkScope: { scenes: ['s1', 's2', 's3', 's4'], stageFns: [] },
  scenes: [
    {
      id: 's1', lesson: MP, level: 2, still: 0.5, title: { nl: 'Twee helften', en: 'Two halves' },
      beats: [
        { nl: 'Twee helften: de vaste tegen de spuitmond, de bewegende met de uitwerpers.', en: 'Two halves: the fixed one against the nozzle, the moving one with the ejectors.', focus: ['parting'], points: ['t1.1'],
          say: { nl: 'Een matrijs heeft twee helften. De vaste helft zit tegen de spuitmond en vormt meestal de zichtkant van het product. De bewegende helft gaat open en bevat de uitwerpers.', en: 'A mould has two halves. The fixed half sits against the nozzle and usually forms the show side of the part. The moving half opens and holds the ejectors.' } },
      ],
    },
    {
      id: 's2', lesson: MP, level: 2, still: 0.5, title: { nl: 'Aanspuiting en koeling', en: 'Gates and cooling' },
      beats: [
        { nl: 'De {t:Aanspuitkegel|aanspuitkegel} brengt de smelt binnen; verdeelkanalen verdelen hem; het aanspuitpunt laat hem in.', en: 'The {t:Sprue|sprue} brings the melt in; runners spread it; the gate lets it into the cavity.', cue: { Aanspuitkegel: 'sprue' }, focus: ['sprue', 'runner', 'gate'], points: ['t1.2'],
          say: { nl: 'De weg van de kunststof begint bij de {t:Aanspuitkegel|aanspuitkegel}, een kegelvormig kanaal. Verdeelkanalen verdelen hem over de holtes. Het aanspuitpunt, de smalle ingang van elke holte, laat hem binnen. Dat is expres smal. Het bevriest als eerste, wat de nadruk beëindigt, en laat een klein merkje achter.', en: 'The route of the plastic starts at the {t:Sprue|sprue}, a cone-shaped channel. Runners spread it over the cavities. The gate, the narrow entrance of each cavity, lets it in. That is narrow on purpose. It freezes first, which ends the holding pressure, and leaves a small mark.' } },
        { nl: 'Een randaanspuiting zit op de deellijn; een {t:Tunnelaanspuiting|tunnelaanspuiting} er schuin onder.', en: 'An edge gate sits on the parting line; a {t:Tunnel gate|tunnel gate} at an angle below it.', cue: { Tunnelaanspuiting: 'tunnel' }, focus: ['tunnel'], points: ['t2.1'],
          say: { nl: 'Een randaanspuiting zit op de deellijn, waar de helften elkaar raken. Dat is eenvoudig, maar het aanspuitmateriaal moet eraf geknipt worden. Een {t:Tunnelaanspuiting|tunnelaanspuiting} is schuin onder de deellijn geboord.', en: 'An edge gate sits on the parting line, where the halves meet. That is simple, but the gate material has to be cut off. A {t:Tunnel gate|tunnel gate} is drilled at an angle below the parting line.' } },
        { nl: 'Bij openen en uitwerpen breekt het aanspuitpunt vanzelf af: geen nabewerking.', en: 'As the mould opens and ejects, the gate shears off by itself: no trimming.', focus: ['tunnel'], points: ['t2.1'],
          say: { nl: 'Bij het uitwerpen schuift het aanspuitmateriaal vanzelf af. Dat scheelt nabewerking.', en: 'On ejection the gate material slides off by itself. That saves trimming.' } },
        { nl: 'Koelkanalen lopen door de platen; in een hoge kern gaat het water op en neer.', en: 'Cooling channels run through the plates; in a tall core the water goes up and down.', focus: ['cool', 'core'], points: ['t2.2'],
          say: { nl: 'Koelkanalen lopen door de platen. Waar een boor niet komt, zoals in een hoge kern, wordt water in de kern op en neer geleid. De ontluchting, heel ondiepe sleufjes, laat de lucht eruit.', en: 'Cooling channels run through the plates. Where a drill cannot reach, such as in a tall core, water is guided up and down inside the core. The vents, very shallow slots, let the air out.' } },
      ],
    },
    {
      id: 's3', lesson: MP, level: 2, still: 0.5, title: { nl: 'Lossen', en: 'Releasing the part' },
      beats: [
        { nl: 'Het product blijft op de kern; een {t:Uitwerppen|uitwerppen} laat een klein rond merkje achter.', en: 'The part stays on the core; an {t:Ejector pin|ejector pin} leaves a small round mark.', cue: { Uitwerppen: 'pins' }, focus: ['pins'], points: ['t3.1'],
          say: { nl: 'Als de matrijs opengaat, blijft het product op de kern van de bewegende helft. Een {t:Uitwerppen|uitwerppen} is een stalen pen die het product eraf duwt. Hij laat een klein rond merkje achter, meestal aan de binnenkant. Grote dunne producten worden door een hele plaat afgeduwd, zodat ze niet vervormen.', en: 'When the mould opens, the part stays on the core of the moving half. An {t:Ejector pin|ejector pin} is a steel pin that pushes the part off. It leaves a small round mark, usually on the inside. Large thin parts are pushed off by a whole plate, so they do not distort.' } },
        { nl: 'Wanden in de openingsrichting krijgen een {t:Lossingshoek|lossingshoek}, vaak zo’n {n:1}° per kant.', en: 'Walls in the opening direction get a {t:Draft angle|draft angle}, often about {n:1}° per side.', cue: { Lossingshoek: 'draft' }, focus: ['draft'], points: ['t3.2'],
          say: { nl: 'Elke wand in de openingsrichting heeft een {t:Lossingshoek|lossingshoek} nodig, een kleine helling van vaak zo’n {n:1} graad per kant. Dan komt het product los zonder te schrapen. Een structuuroppervlak heeft meer nodig.', en: 'Every wall in the opening direction needs a {t:Draft angle|draft angle}, a small slope of often about {n:1} degree per side. Then the part comes free without scraping. A textured surface needs more.' } },
        { nl: 'Dit zijgat voor een clip is een {t:Ondersnijding|ondersnijding}: het blokkeert het rechte lossen.', en: 'This side hole for a clip is an {t:Undercut|undercut}: it blocks straight release.', cue: { Ondersnijding: 'undercut' }, focus: ['undercut'], points: ['t4.1'],
          say: { nl: 'Een {t:Ondersnijding|ondersnijding} is elke vorm die het rechte lossen blokkeert. Een zijgat, een snaphaak of schroefdraad.', en: 'An {t:Undercut|undercut} is any shape that blocks straight release. A side hole, a snap hook or a thread.' } },
        { nl: 'Een schuine pen trekt de {t:Schuif|schuif} opzij; pas daarna duwen de uitwerppennen.', en: 'An angled pin pulls the {t:Slide|slide} aside; only then do the ejector pins push.', cue: { Schuif: 'slide' }, focus: ['slide', 'pins'], points: ['t4.1'],
          say: { nl: 'Een {t:Schuif|schuif} is een stalen blok dat opzij beweegt, aangedreven door een schuine pen terwijl de matrijs opengaat. Hij maakt de ondersnijding vrij voor het uitwerpen.', en: 'A {t:Slide|slide} is a steel block that moves sideways, driven by an angled pin while the mould opens. It frees the undercut for ejection.' } },
        { nl: 'Elke schuif kost geld en slijt: kan de ontwerper de ondersnijding vermijden?', en: 'Every slide costs money and wears: can the designer avoid the undercut?', focus: ['slide'], points: ['t4.2'],
          say: { nl: 'Schuiven maken een product mogelijk. Maar elke schuif kost geld, heeft bewegende delen die slijten en vraagt onderhoud. De vraag of de ontwerper deze ondersnijding kan vermijden is vaak duizenden euro’s waard.', en: 'Slides make a part possible. But every slide costs money, has moving parts that wear and needs maintenance. The question whether the designer can avoid this undercut is often worth thousands of euros.' } },
      ],
    },
    {
      id: 's4', lesson: MP, level: 2, still: 0.5, title: { nl: 'Een behuizing in twee holtes', en: 'A housing in two cavities' },
      beats: [
        { nl: 'Een matrijs met {n:2} holtes voor een behuizing: kegel, koudkanaal, tunnelaanspuiting, een schuif per holte.', en: 'A mould with {n:2} cavities for a housing: sprue, cold runner, tunnel gate, one slide per cavity.', focus: ['tunnel', 'slide'], points: ['ex.text.1'],
          say: { nl: 'Een tweevoudige matrijs voor een behuizing. De weg is spuitmond, aanspuitkegel, een koudkanaal en dan een tunnelaanspuiting in elke holte. Elke behuizing heeft een clip aan de zijkant, dus elke holte heeft een schuif.', en: 'A two-cavity mould for a housing. The route is nozzle, sprue, a cold runner and then a tunnel gate in each cavity. Each housing has a clip on the side, so each cavity has a slide.' } },
        { nl: 'Product {n:18} g, aanspuitmateriaal {n:6} g: een shot van {n:42} g, {n:14} % aanspuitmateriaal.', en: 'Part {n:18} g, runner material {n:6} g: a shot of {n:42} g, {n:14} % runner material.', focus: ['shot', 'runner'], points: ['ex.text.2'],
          say: { nl: 'Elk product weegt {n:18} gram en het aanspuitmateriaal {n:6} gram. Een shot met twee producten is dus {n:42} gram, en {n:14} procent daarvan is aanspuitmateriaal.', en: 'Each part weighs {n:18} grams and the runner material {n:6} grams. So a shot with two parts is {n:42} grams, and {n:14} percent of it is runner material.' } },
        { nl: 'Tot {n:15} % maalgoed past er net in; bij een grens van {n:10} % is een deel afval.', en: 'Up to {n:15} % regrind just fits; at a limit of {n:10} % part of it is waste.', focus: ['shot'], points: ['ex.text.2'],
          say: { nl: 'Staat de klant tot {n:15} procent maalgoed toe, dan kan het er net in. Dat is vermalen aanspuitmateriaal en afkeur dat terug de trechter in gaat. Bij een grens van {n:10} procent is een deel afval.', en: 'If the customer allows up to {n:15} percent regrind, it just fits. That is ground runner material and rejects that go back into the hopper. At a limit of {n:10} percent, part of it is waste.' } },
        { nl: 'Kan een heetkanaal die {n:6} g per shot weghalen?', en: 'Can a hot runner take away those {n:6} g per shot?', focus: ['hot'], points: ['ex.text.3'],
          say: { nl: 'Dan de vraag van de matrijzenmaker. Kan een heetkanaal, dat de kunststof vloeibaar houdt tot het aanspuitpunt, die {n:6} gram per shot weghalen?', en: 'Then the mouldmaker’s question. Can a hot runner, which keeps the plastic molten up to the gate, take away those {n:6} grams per shot?' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Een matrijs met twee holtes in doorsnede, zoals hij in een liggende pers hangt: links de spuitmond van de machine en de vaste helft, rechts de bewegende helft met uitwerppennen en klemplaat, een schuif met schuine pen, koelkanalen en ontluchting. Een kaart toont het gewicht van een shot en het aandeel aanspuitmateriaal.',
  en: 'A two-cavity mould in section, as it hangs in a horizontal press: on the left the machine’s nozzle and the fixed half, on the right the moving half with ejector pins and clamp plate, a slide with an angled pin, cooling channels and vents. A card shows the weight of a shot and the runner share.',
};
await buildFilm(spec, { keys: KEYS, label, stage: join(HERE, 'stage.js'), audit: process.argv.includes('--audit') });
