// Dev tool, not shipped. Builds the lesson film "Het draaifreescentrum / The turn-mill centre" for the lesson
// eng.machining.turncell (level 4 of the turning topic of Verspanen). Film split (11 Dec 2026): a short opening, the old
// scene 8 (live tools, the C and Y axes, complete machining, the bar feeder) and gap beats for the points the old scene
// missed (the sub-spindle, the three conditions for unmanned running, when one complete machine beats two simple ones,
// the questions, the cost example). The decision scene shows the final picture of the machine under cards. The lathe
// and the stage library are shared with the other turning films (films/eng.machining.turning/room.mjs, stage-lib.js).
//
//   node films/eng.machining.turncell/build.mjs            build the page
//   node films/eng.machining.turncell/build.mjs --audit    build, then report pace, terms and geometry
//
// Writes src/content/courses/films/eng.machining.turncell.html: one offline page.
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineFilm, auditReport } from '../_kit/build-film.mjs';
import { wordsOf, minSceneDur } from '../_kit/timeline.mjs';
import { svg, C, css, label, stageScriptOf, k } from '../eng.machining.turning/room.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ID = 'eng.machining.turncell';
const L4 = ID;

// ---------------------------------------------------------------- the film
const spec = {
  id: ID,
  title: { nl: 'Het draaifreescentrum', en: 'The turn-mill centre' },
  lessons: [L4],
  checkScope: { scenes: ['s1', 's2', 's3'], stageFns: ['cardsOf'] },
  scenes: [
    {
      id: 's1', lesson: L4, level: 4, still: 0.8, title: { nl: 'Twee machines', en: 'Two machines' },
      beats: [
        { nl: 'Een draaibank draait alleen. Voor een vlak of een dwarsgat gaat het werkstuk naar een freesmachine.', en: 'A lathe only turns. For a flat or a cross hole the part goes to a milling machine.', focus: ['insert'],
          say: { nl: 'Een gewone draaibank draait alleen. Voor een vlak of een dwarsgat gaat het werkstuk daarna naar een freesmachine. Dat kost een tweede opspanning.',
            en: 'An ordinary lathe only turns. For a flat or a cross hole the part then goes to a milling machine. That costs a second set-up.' } },
      ],
    },
    {
      id: 's2', lesson: L4, level: 4, still: 0.5, title: { nl: 'Het draaifreescentrum', en: 'The turn-mill centre' },
      beats: [
        { nl: 'Een {t:Draaifreescentrum|draaifreescentrum} draait, freest en boort met {t:Aangedreven gereedschap|aangedreven gereedschap}.', en: 'A {t:Turn-mill centre|turn-mill centre} turns, mills and drills, with {t:Driven tools|driven tools}.', cue: { Draaifreescentrum: 'millturn', 'Aangedreven gereedschap': 'live' }, focus: ['millturn', 'live'], points: ['t1.1'],
          say: { nl: 'Een {t:Draaifreescentrum|draaifreescentrum} is een CNC-draaibank die ook kan frezen en boren. Het werkstuk draait in de hoofdspil zoals altijd. Maar de revolver, de draaiende schijf met gereedschappen, heeft ook {t:Aangedreven gereedschap|aangedreven gereedschap}. Dat zijn frezen en boren met een eigen motortje.',
            en: 'A {t:Turn-mill centre|turn-mill centre} is a CNC lathe that can also mill and drill. The workpiece turns in the main spindle as always. But the turret, the rotating disc of tools, also holds {t:Driven tools|driven tools}. Those are cutters and drills with a small motor of their own.' } },
        { nl: '{t:C-as|C-as}: spil op een hoek, zes gaten op {n:60}°. {t:Y-as|Y-as}: frees uit het hart.', en: '{t:C-axis|C-axis}: spindle at an angle, six holes at {n:60}°. {t:Y-axis|Y-axis}: cutter off centre.', cue: { 'C-as': 'caxis', 'Y-as': 'yaxis' }, focus: ['caxis', 'yaxis'], points: ['t2.1'],
          say: { nl: 'Twee extra assen maken dat mogelijk. De {t:C-as|C-as} zet de hoofdspil op een gestuurde hoek stil, of laat hem langzaam meedraaien. Zo boor je zes gaten op precies {n:60} graden van elkaar. De {t:Y-as|Y-as} beweegt het gereedschap boven of onder het hart. Zo kun je een vlak of spiebaan recht frezen.',
            en: 'Two extra axes make that possible. The {t:C-axis|C-axis} stops the main spindle at a controlled angle, or lets it turn along slowly. That is how you drill six holes exactly {n:60} degrees apart. The {t:Y-axis|Y-axis} moves the tool above or below the centre. That way you can mill a flat or keyway straight.' } },
        { nl: '{t:Compleetbewerking|Compleetbewerking}: van staaf tot klaar onderdeel in één machine.', en: 'The part drops off finished: {t:Complete machining|complete machining}, from bar to finished part in one machine.', cue: { Compleetbewerking: 'complete' }, focus: ['complete'], points: ['t1.2'],
          say: { nl: 'Zo maakt één machine een as met een vlak, een spiebaan en dwarsgaten. Of een flens met een boutgatenpatroon. Dat heet {t:Compleetbewerking|compleetbewerking}. Het gaat van staaf tot klaar onderdeel in één machine.',
            en: 'That way one machine makes a shaft with a flat, a keyway and cross holes. Or a flange with a bolt hole pattern. That is {t:Complete machining|complete machining}. It goes from bar to finished part in one machine.' } },
        { nl: 'Een tegenspil neemt het werkstuk over: de achterkant komt ook af.', en: 'A sub-spindle takes the part over: the back gets finished too.', focus: null, points: ['t2.2'],
          say: { nl: 'Veel machines hebben ook een tweede spil, de tegenspil. Die neemt het werkstuk over. Zo komt de achterkant ook af zonder dat iemand het omdraait.',
            en: 'Many machines also have a second spindle, the sub-spindle. It takes the workpiece over. That way the back gets finished too without anyone turning it over.' } },
        { nl: 'Een {t:Staafaanvoer|staafaanvoer} voert de staaf van {n:3} m aan: onbemand de nacht in.', en: 'A {t:Bar feeder|bar feeder} feeds the {n:3} m bar: unmanned into the night.', cue: { Staafaanvoer: 'barfeed' }, focus: ['barfeed'], points: ['t3.1'],
          say: { nl: 'Dan het onbemand draaien. Een {t:Staafaanvoer|staafaanvoer} duwt een staaf van zo’n {n:3} meter steeds een stukje verder de spil in. De machine maakt een stuk, steekt het af en begint aan het volgende. Afsteken is het stuk losmaken van de staaf. Zo draait hij na de laatste ploeg door, de nacht in.',
            en: 'Then unmanned running. A {t:Bar feeder|bar feeder} keeps pushing a bar of about {n:3} metres a little further into the spindle. The machine makes a part, parts it off and starts the next one. Parting off means cutting the part loose from the bar. That is how it keeps running after the last shift, into the night.' } },
      ],
    },
    {
      id: 's3', lesson: L4, level: 4, still: 0.9, title: { nl: 'Wanneer wint hij?', en: 'When does it win?' },
      beats: [
        { nl: 'Onbemand: spanen breken kort, standtijd bewaakt, maat stabiel.', en: 'Unmanned: chips break short, tool life monitored, size stable.', focus: ['barfeed'], points: ['t3.2'],
          say: { nl: 'Dat lukt alleen als drie dingen kloppen. De spanen breken kort, zodat er niets vastloopt. De standtijd wordt bewaakt, met zustergereedschap klaar. Dat zijn identieke reservegereedschappen. En de maat blijft stabiel, of de machine meet hem zelf.',
            en: 'That only works if three things are right. The chips break short, so nothing jams. The tool life is monitored, with sister tools ready. Those are identical spare tools. And the size stays stable, or the machine measures it itself.' } },
        { nl: 'Duurder per uur. Wint bij positie-afkeur, doorlooptijd of onbemande uren.', en: 'Higher rate. Wins on position scrap, lead time or unmanned hours.', focus: ['millturn'], points: ['t4.1'],
          say: { nl: 'Wanneer wint één complete machine van twee eenvoudige? Het uurtarief van een draaifreescentrum ligt flink hoger, en programmeren en omstellen zijn ingewikkelder. Hij wint als de tweede opspanning afkeur geeft op de positie tussen draai- en freeswerk. Of als de doorlooptijd telt. Of als onbemande uren de kosten per uur omlaag halen.',
            en: 'When does one complete machine beat two simple ones? The hourly rate of a turn-mill centre is much higher, and programming and set-up are more complicated. It wins if the second set-up causes scrap on the position between turning and milling work. Or if lead time counts. Or if unmanned hours bring the cost per hour down.' } },
        { nl: 'Hoeveel uur onbemand? Wat kost de tweede opspanning? Capaciteit naar omstellen?', en: 'How many unmanned hours? What does the second set-up cost? Capacity lost to changeovers?', focus: null, points: ['t4.2'],
          say: { nl: 'Goede vragen zijn dan deze. Hoeveel uur per week draait hij onbemand? Wat kost de tweede opspanning nu aan wachten en afkeur? En hoeveel capaciteit gaat op aan omstellen?',
            en: 'Good questions are these. How many hours a week does it run unmanned? What does the second set-up cost now in waiting and scrap? And how much capacity goes into changeovers?' } },
        { nl: 'Flens Ø{n:80}, twee machines: {n:4.0} min à €{n:70} + {n:3.0} min à €{n:80} = €{n:8.67}.', en: 'Flange Ø{n:80}, two machines: {n:4.0} min at €{n:70} + {n:3.0} min at €{n:80} = €{n:8.67}.', focus: null, read: { nl: '{n:4.0} / {n:60} × {n:70} + {n:3.0} / {n:60} × {n:80} = €{n:4.67} + €{n:4.00}', en: '{n:4.0} / {n:60} × {n:70} + {n:3.0} / {n:60} × {n:80} = €{n:4.67} + €{n:4.00}' }, points: ['ex.text.1'],
          say: { nl: 'In het voorbeeld gaat een flens van {n:80} millimeter nu over twee machines. Vier minuten op een CNC-draaibank van {n:70} euro per uur. En drie minuten op een CNC-freesmachine van {n:80} euro per uur. Die uurtarieven zijn aangenomen. Samen kost dat {n:8.67} euro machinekosten per stuk.',
            en: 'In the example a flange of {n:80} millimetres now goes over two machines. Four minutes on a CNC lathe at {n:70} euros an hour. And three minutes on a CNC milling machine at {n:80} euros an hour. Those hourly rates are assumed. Together that costs {n:8.67} euros of machine cost per part.' } },
        { nl: 'Het draaifreescentrum: {n:6.0} min à €{n:120} = €{n:12.00} per stuk. Duurder.', en: 'The turn-mill centre: {n:6.0} min at €{n:120} = €{n:12.00} per part. More expensive.', focus: ['millturn'], read: { nl: '{n:6.0} / {n:60} × {n:120} = €{n:12.00}', en: '{n:6.0} / {n:60} × {n:120} = €{n:12.00}' }, points: ['ex.text.2'],
          say: { nl: 'Een draaifreescentrum maakt de flens compleet in {n:6.0} minuten. Neem aan dat het bemande uurtarief {n:120} euro is. Dan kost hij {n:12.00} euro per stuk. Dat is duurder.',
            en: 'A turn-mill centre makes the flange complete in {n:6.0} minutes. Assume the manned hourly rate is {n:120} euros. Then it costs {n:12.00} euros per part. That is more expensive.' } },
        { nl: 'Gelijk bij €{n:86.70} per uur. Bemand à €{n:120} verliest hij.', en: 'Break-even at €{n:86.70} an hour. Manned at €{n:120} it loses.', focus: null, read: { nl: '€{n:8.67} / {n:6.0} × {n:60} = €{n:86.70} per uur', en: '€{n:8.67} / {n:6.0} × {n:60} = €{n:86.70} per hour' }, points: ['ex.ask', 'ex.reveal.1'],
          say: { nl: 'Bij welk uurtarief kost het draaifreescentrum per stuk evenveel als de twee machines samen? Dat is {n:86.70} euro per uur. Bemand, tegen {n:120} euro, verliest hij op machinekosten. En wat zegt dat over onbemande uren? Dat vertelt het laatste deel.',
            en: 'At which hourly rate does the turn-mill centre cost the same per part as the two machines together? That is {n:86.70} euros an hour. Manned, at {n:120} euros, it loses on machine cost. And what does that say about unmanned hours? The last part tells that.' } },
        { nl: 'Hij wint met veel onbemande uren, of als de tweede opspanning echt geld kost. Reken dat mee.', en: 'It wins with many unmanned hours, or when the second set-up really costs money. Count that in.', focus: null, points: ['ex.reveal.2'],
          say: { nl: 'Hij wint als een flink deel van de uren onbemand is, zonder operator in het tarief. Of als de tweede opspanning nu echt geld kost. Denk aan afkeur op de positie van de gaten, een extra omstelling per order en dagen wachten tussen de machines. Reken die mee voordat je de investering goedkeurt of afwijst.',
            en: 'It wins when a good share of the hours is unmanned, with no operator in the rate. Or when the second set-up really costs money now. Think of scrap on the position of the holes, an extra changeover per order and days of waiting between the machines. Count those in before you approve or reject the investment.' } },
      ],
    },
  ],
  skip: [],
};

const plainWords = (src) => wordsOf(src.replace(/\{[tn]:([^{}|]*)(\|([^{}]*))?\}/g, (m, a, b, c) => c || a));
for (const s of spec.scenes) {
  const cap = Math.max(...['nl', 'en'].map((l) => s.beats.reduce((a, b) => a + plainWords(b[l]), 0)));
  const nar = s.beats.reduce((a, b) => a + plainWords(b.say.nl), 0);
  s.dur = Math.ceil(Math.max(minSceneDur(cap + 6), nar / 2.7));
}

// the room scenes this film draws: the opening shows a pass (1); the turn-mill scene (8) twice: its motion, then its final picture under the cards
const OLD = [0, 7, 7];
const script = stageScriptOf(join(HERE, 'stage.js'), { oldIndex: OLD, dur: spec.scenes.map((s) => s.dur) });

const { data } = await defineFilm(spec, { svg, script, css, kitCss: k.ISO_CSS, label });

if (process.argv.includes('--audit')) {
  console.log(auditReport(data));
  const bad = [...svg.matchAll(/ d="([^"]*)"/g)].filter(([, d]) => /NaN|undefined|Infinity/.test(d));
  if (bad.length) throw new Error(`${bad.length} static paths with NaN or undefined`);
  console.log(`static drawing: ${(svg.length / 1024).toFixed(1)} KB, no NaN in any path`);
}
