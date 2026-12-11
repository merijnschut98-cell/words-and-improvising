// Dev tool, not shipped. Builds the lesson film "Overbijsturen en reactieplannen / Tampering and reaction plans" for the
// lesson eng.spc.tampering (level 2 of the topic SPC op de werkvloer of SPC en regelkaarten). Film split (11 Dec 2026): the
// old film (id eng.quality.spc) served three lessons; this film carries every point of the tampering lesson: chasing noise and
// what it looks like on a chart, the funnel experiment with the other rules, adjusting only on a signal with wear
// compensation and the agreement for the grinder, the reaction plan with the suspect parts, automatic feedback with its
// sharp question and the check after two weeks. It opens with the operator at the lathe, reuses the old scenes 5 to 7 and adds
// the scenes the old film lacked. The room and the stage library are in films/eng.quality.spc (room.mjs, stage-lib.js).
//
//   node films/eng.spc.tampering/build.mjs            build the page
//   node films/eng.spc.tampering/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.spc.tampering.html: one offline page.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildFilm, FILM_CAMS } from '../eng.quality.spc/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TAMP = 'eng.spc.tampering';
const { cam } = FILM_CAMS;
const LATHE = { from: cam([-250, 0, 74], 260, 110), to: cam([-245, 0, 74], 240, 110) };
const CAMS = [
  LATHE,
  LATHE,
  { from: cam([190, 0, 52], 300), to: cam([192, 0, 50], 240), a: 0.1, b: 0.9 },
  { from: cam([-255, 0, 72], 240, 110), to: cam([-255, 0, 72], 230, 110) },
  { from: cam([-95, 0, 62], 570), to: cam([-175, 10, 50], 330), a: 0.5, b: 0.72 },
  { from: cam([-255, 0, 72], 240, 110), to: cam([-255, 0, 72], 230, 110) },
];
const spec = {
  id: TAMP,
  title: { nl: 'Overbijsturen en reactieplannen', en: 'Tampering and reaction plans' },
  lessons: [TAMP],
  checkScope: { scenes: ['s1', 's2', 's3', 's4', 's5', 's6'], stageFns: ['cDrift', 'cPlan', 'cStream', 'cRules3', 'cAsk'] },
  scenes: [
    {
      id: 's1', lesson: TAMP, level: 2, still: 0.5, title: { nl: 'Een goed bedoelde correctie', en: 'A well-meant correction' },
      beats: [
        { nl: 'Een operator meet elke as en verzet de correctie. Wat doet dat met de spreiding?', en: 'An operator measures every shaft and moves the offset. What does that do to the spread?', focus: ['panel'], points: [],
          say: { nl: 'Een operator meet elke as die van de machine komt, en verzet de correctie als er een afwijking is. Met de beste bedoelingen. Wat doet dat met de spreiding, en wat kun je beter doen?', en: 'An operator measures every shaft that comes off the machine, and moves the offset when there is a deviation. With the best of intentions. What does that do to the spread, and what can you do better?' } },
      ],
    },
    {
      id: 's2', lesson: TAMP, level: 2, still: 0.7, title: { nl: 'Bijsturen op ruis', en: 'Chasing noise' },
      beats: [
        { nl: 'Een stabiel proces. De operator meet elk stuk en verzet de correctie met de afwijking.', en: 'A stable process. The operator measures every part and moves the offset by its deviation.', focus: ['panel'], points: ['t1.1'],
          say: { nl: 'Overbijsturen is een stabiel proces bijstellen op toevallige variatie. Na elk onderdeel verzet de operator de instelling met de afwijking van dat onderdeel.', en: 'Tampering is adjusting a stable process on random variation. After every part the operator moves the setting by the deviation of that part.' } },
        { nl: '{t:Overbijsturen|Overbijsturen}: bijstellen op toevallige variatie. Er komt een tweede ruis bovenop.', en: '{t:Tampering|Tampering}: adjusting on random variation. It adds a second noise on top.', cue: { Overbijsturen: 'zig' }, focus: ['zig'], points: ['t1.1'],
          say: { nl: 'Maar elke afwijking is vooral toevallige ruis. Wie daarop corrigeert, zet er een tweede ruis bovenop. Dat is {t:Overbijsturen|overbijsturen}, in het Engels tampering.', en: 'But each deviation is mostly random noise. Correcting for it puts a second noise on top. That is {t:Tampering|tampering}.' } },
        { nl: 'Op de kaart: een zigzag van stuk tot stuk, en meer spreiding dan de meetstudie verklaart.', en: 'On the chart: a zig-zag from part to part, and more spread than the gauge study explains.', focus: ['zig'], points: ['t1.2'],
          say: { nl: 'Op de kaart zie je een zigzag van stuk tot stuk. En er is meer spreiding dan de meetstudie verklaart.', en: 'On the chart you see a zig-zag from part to part. And there is more spread than the gauge study explains.' } },
        { nl: 'Met de beste bedoelingen: “Ik hou hem op nominaal.”', en: 'With the best intentions: “I keep it on nominal.”', focus: ['panel'], points: ['t1.2', 'ex.text.1'],
          say: { nl: 'Operators doen het met de beste bedoelingen, zeker bij een krappe tolerantie en een digitale uitlezing met drie decimalen. Zoals de slijper die zegt dat hij hem op nominaal houdt. Zijn kaart van losse stuks laat een grotere spreiding zien dan de meetstudie verklaart, en een zigzag van stuk tot stuk.', en: 'Operators do it with the best intentions, especially with a tight tolerance and a digital readout with three decimals. Like the grinder who says he keeps it on nominal. His chart of single parts shows a larger spread than the gauge study explains, and a zig-zag from part to part.' } },
      ],
    },
    {
      id: 's3', lesson: TAMP, level: 2, still: 0.9, title: { nl: 'De trechter', en: 'The funnel' },
      beats: [
        { nl: 'Het {t:Trechterexperiment|trechterexperiment}: knikkers vallen door een trechter op een doel.', en: 'The {t:Funnel experiment|funnel experiment}: marbles drop through a funnel onto a target.', cue: { Trechterexperiment: 'funnel' }, focus: ['funnel'], points: ['t2.1'],
          say: { nl: 'Het {t:Trechterexperiment|trechterexperiment} laat het zien. Statisticus Lloyd Nelson bedacht het, en W. Edwards Deming maakte het bekend in zijn boek Out of the Crisis uit 1986. Knikkers vallen door een trechter op een doel.', en: 'The {t:Funnel experiment|funnel experiment} shows it. The statistician Lloyd Nelson devised it, and W. Edwards Deming made it known in his book Out of the Crisis of 1986. Marbles drop through a funnel onto a target.' } },
        { nl: 'Trechter stil: een nette wolk rond het doel.', en: 'Funnel left alone: a tidy cloud around the target.', focus: ['funnel'], points: ['t2.1'],
          say: { nl: 'Blijft de trechter stil, dan landen ze in een wolk rond het doel. Dat is de gewone spreiding.', en: 'If the funnel stays still, they land in a cloud around the target. That is the ordinary spread.' } },
        { nl: 'Verzet hem na elke worp om de misser te corrigeren: de wolk wordt {n:41}% breder.', en: 'Move it after every drop to correct the miss: the cloud gets {n:41}% wider.', focus: ['funnel'], points: ['t2.1'],
          say: { nl: 'Verzet je de trechter na elke worp om de laatste misser te corrigeren, dan stijgt de standaardafwijking met zo’n {n:41} procent.', en: 'If you move the funnel after every drop to correct the last miss, the standard deviation rises by about {n:41} percent.' } },
        { nl: 'De variantie verdubbelt. Zo werkt ook een operator die na elk stuk bijstelt.', en: 'The variance doubles. So does an operator who adjusts after every part.', focus: ['funnel'], points: ['t2.1'],
          say: { nl: 'De variantie, sigma in het kwadraat, verdubbelt. Dat doet ook de operator die na elk stuk bijstelt.', en: 'The variance, sigma squared, doubles. So does the operator who adjusts after every part.' } },
        { nl: 'Andere regels zijn nog erger: de trechter boven de laatste landingsplek, en het patroon dwaalt weg.', en: 'Other rules are worse: the funnel over the last landing spot, and the pattern wanders off.', focus: ['drift'], points: ['t2.2'],
          say: { nl: 'Andere regels in het experiment zijn nog erger. Hang je de trechter boven de laatste landingsplek, dan dwaalt het patroon weg.', en: 'Other rules in the experiment are worse. If you hang the funnel over the last landing spot, the pattern wanders off.' } },
      ],
    },
    {
      id: 's4', lesson: TAMP, level: 2, still: 0.55, title: { nl: 'Alleen op een signaal', en: 'Only on a signal' },
      beats: [
        { nl: 'De regel: alleen bijstellen op een signaal. Tussen signalen laat je de machine met rust.', en: 'The rule: adjust only on a signal. Between signals, leave the machine alone.', focus: ['zig'], points: ['t3.1'],
          say: { nl: 'De regel is alleen bijstellen op een signaal. Een regelkaart vertelt je wanneer een verschuiving echt is. Tussen signalen laat je de machine met rust.', en: 'The rule is to adjust only on a signal. A control chart tells you when a shift is real. Between signals you leave the machine alone.' } },
        { nl: '{t:Slijtagecompensatie|Slijtagecompensatie}: voor bekende slijtage een vaste correctie na een vast aantal stuks.', en: '{t:Wear compensation|Wear compensation}: for known wear, a fixed offset after a set number of parts.', cue: { Slijtagecompensatie: 'saw' }, focus: ['saw'], points: ['t3.2'],
          say: { nl: 'Voor bekend verloop, zoals slijtage van gereedschap of slijpschijf, plan je {t:Slijtagecompensatie|slijtagecompensatie}. Een vaste correctie na een vast aantal stuks, of bijstellen als het gemiddelde een afgesproken lijn passeert. Zo vang je het voorspelbare deel op zonder achter ruis aan te jagen.', en: 'For known drift, such as wear of a tool or grinding wheel, you plan {t:Wear compensation|wear compensation}. A fixed offset after a set number of parts, or an adjustment when the average passes an agreed line. That catches the predictable part without chasing noise.' } },
        { nl: 'De afspraak: bijstellen alleen op een signaal of als het gemiddelde van vijf een vaste lijn passeert.', en: 'The agreement: adjust only on a signal or when the average of five passes a fixed line.', focus: ['rules3'], points: ['ex.text.2'],
          say: { nl: 'Zo wordt de afspraak voor de slijper. Niet bijstellen, tenzij de kaart een signaal geeft of het gemiddelde van vijf stuks een vaste lijn passeert. Plus een geplande correctie voor slijtage van de schijf. Leg het uit met de trechter, niet als verwijt.', en: 'So that becomes the agreement for the grinder. Do not adjust, unless the chart gives a signal or the average of five parts passes a fixed line. Plus a planned correction for wear of the wheel. Explain it with the funnel, not as blame.' } },
      ],
    },
    {
      id: 's5', lesson: TAMP, level: 2, still: 0.8, title: { nl: 'Het reactieplan', en: 'The reaction plan' },
      beats: [
        { nl: 'Het {t:Reactieplan|reactieplan} maakt van een signaal een actie: wie doet wat, en hoe snel.', en: 'The {t:Reaction plan|reaction plan} turns a signal into action: who does what, and how fast.', cue: { Reactieplan: 'plist' }, focus: ['plist'], points: ['t4.1'],
          say: { nl: 'Een {t:Reactieplan|reactieplan} maakt van een signaal een actie. Wie doet wat, en hoe snel. Stoppen of niet, wat je checkt, wie je belt en hoe je het vastlegt. Je checkt het gereedschap, de materiaalpartij, de temperatuur en de instelling.', en: 'A {t:Reaction plan|reaction plan} turns a signal into action. Who does what, and how fast. Stop or not, what you check, who you call and how you record it. You check the tool, the material lot, the temperature and the setting.' } },
        { nl: 'Ook de {t:Verdachte delen|verdachte delen}: alles sinds de laatste goede controle, apart en gecontroleerd.', en: 'And the {t:Suspect parts|suspect parts}: everything since the last good check, held and checked.', cue: { 'Verdachte delen': 'stream' }, focus: ['stream'], points: ['t4.2'],
          say: { nl: 'Het plan zegt ook wat er gebeurt met de {t:Verdachte delen|verdachte delen}. Dat is alles wat sinds de laatste goede controle is gemaakt, want de oorzaak kan op elk moment daarna zijn begonnen. Houd ze apart en controleer ze. Zonder reactieplan verzamelen kaarten punten en komt niemand in beweging.', en: 'The plan also says what happens to the {t:Suspect parts|suspect parts}. That is everything made since the last good check, because the cause may have started at any moment after it. Keep them apart and check them. Without a reaction plan charts collect points and nobody moves.' } },
      ],
    },
    {
      id: 's6', lesson: TAMP, level: 2, still: 0.8, title: { nl: 'Automatisch bijsturen', en: 'Automatic adjusting' },
      beats: [
        { nl: 'Een meting in de machine die de correctie stuurt: filteren, nooit bijstellen op één meting.', en: 'A gauge in the machine that sets the offset: filter, never adjust on one reading.', focus: ['panel'], points: ['t5.1'],
          say: { nl: 'Automatische terugkoppeling volgt dezelfde logica. Een meting in de machine past de correctie van de CNC aan. Dat heeft filtering nodig. Stel bij op een trend of op het gemiddelde van meerdere stuks, niet op één meting.', en: 'Automatic feedback follows the same logic. A gauge in the machine adjusts the CNC offset. That needs filtering. Adjust on a trend or on the average of several parts, not on one reading.' } },
        { nl: 'Scherpe vraag aan de automatiseringsengineer: de correctieregel, hoe vaak, en vergeleken zonder correctie?', en: 'Sharp question for the automation engineer: the rule, how often, and compared without the correction?', focus: ['ask'], points: ['t5.2'],
          say: { nl: 'Scherpe vraag aan de automatiseringsengineer. Wat is de correctieregel, hoe vaak grijpt hij in, en heeft iemand de spreiding vergeleken met de correctie uitgeschakeld?', en: 'Sharp question for the automation engineer. What is the correction rule, how often does it step in, and has anyone compared the spread with the correction switched off?' } },
        { nl: 'Na twee weken zakt de standaardafwijking met ruwweg {n:30}%, als overbijsturen de grootste bron was.', en: 'After two weeks the standard deviation drops by roughly {n:30}%, if tampering was the main source.', focus: ['zig'], points: ['ex.text.3'],
          say: { nl: 'Check na twee weken. Was overbijsturen de grootste extra bron, dan zakt de standaardafwijking met ruwweg {n:30} procent. Precies is dat {n:29} procent.', en: 'Check after two weeks. If tampering was the biggest extra source, the standard deviation drops by roughly {n:30} percent. Exactly that is {n:29} percent.' } },
      ],
    },
  ],
  skip: [],
};

const label = {
  nl: 'Drie plekken naast elkaar. Een CNC-draaibank die assen draait, met een venster, een bedieningspaneel met een uitlezing die na elk stuk verspringt en een signaalzuil. Een meettafel met een micrometer, een bakje assen en een rode quarantainekrat. Een SPC-bord op een standaard met een reactieplan. Rechts een trechter boven een papieren doel, met knikkers. Erover de grafieken, elk gemarkeerd als voorbeeld: een kaart van losse stuks met een zigzag, de spreiding van de trechter, een wandelend patroon, de slijtage met een vaste correctie, de afspraak voor de slijper, het reactieplan, de tijdlijn met de verdachte delen en de vraag voor de engineer.',
  en: 'Three places side by side. A CNC lathe turning shafts, with a window, a control panel with a readout that jumps after every part and a signal tower. A measuring bench with a micrometer, a tray of shafts and a red quarantine crate. An SPC board on a stand with a reaction plan. To the right a funnel over a paper target, with marbles. Over it the charts, each marked as an example: a chart of single parts with a zig-zag, the spread of the funnel, a wandering pattern, wear with a fixed correction, the agreement for the grinder, the reaction plan, the timeline with the suspect parts and the question for the engineer.',
};

await buildFilm(spec, { cams: CAMS, stage: join(HERE, 'stage.js'), label, audit: process.argv.includes('--audit') });
