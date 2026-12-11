// Dev tool, not shipped. The old scenes and narration of the film of the family eng.gridbasics.congestion before the split (film split,
// 11 Dec 2026), kept in one place. The lesson films pick the scenes they need (scene(i, ...)), patch the beats and add
// their points. Index: the scene number of the old film minus one.
export const CONG = 'eng.gridbasics.congestion';
export const ROLES = 'eng.gridbasics.roles';
const B = (nl, en, more = {}) => ({ nl, en, ...more });
const OLD_SCENES = [
    {
      id: 's1', lesson: CONG, level: 1, still: 0.9, title: { nl: 'Een vol net', en: 'A full grid' },
      beats: [
        B('Een straat, een netstation en een koelhuis: allemaal aan hetzelfde net.', 'A street, a distribution substation and a cold store: all on the same grid.', { cues: ['houses', 'station', 'cold'] }),
        B('{t:Netcongestie}: op piekmomenten meer vraag naar transport dan het net veilig draagt.', '{t:Grid congestion}: at peak moments, more demand for transport than the grid can safely carry.', { cue: { Netcongestie: 'cong' } }),
        B('Het knelpunt kan een kabel zijn, een transformator of een heel onderstation.', 'The bottleneck can be a cable, a transformer or a whole substation.', { cues: ['cable', 'trafo'] }),
        B('Aan de afnamekant, zoals een bedrijventerrein, of aan de invoedingskant, zoals zonneparken.', 'On the consumption side, like an industrial area, or on the feed-in side, like solar parks.', { cues: ['cong'] }),
      ],
    },
    {
      id: 's2', lesson: CONG, level: 1, still: 0.9, title: { nl: 'De wachtrij', en: 'The waiting list' },
      beats: [
        B('Een {t:Grootverbruiker|grootverbruiker}: een aansluiting boven {n:3} × {n:80} A, zo’n {n:55} kVA.', 'A {t:Large consumer|large consumer}: a connection above {n:3} × {n:80} A, about {n:55} kVA.', { cue: { Grootverbruiker: 'cold' } }),
        B('In een congestiegebied komen nieuwe en zwaardere aanvragen op een wachtrij.', 'In a congested area, new and bigger requests go on a waiting list.', { cues: ['queue'] }),
        B('Sinds juli 2026 gelden dezelfde voorrangsregels ook voor kleine aansluitingen.', 'Since July 2026 the same priority rules also cover small connections.', { cues: ['houses'] }),
        B('De openbare {t:Capaciteitskaart|capaciteitskaart} laat zien waar nog ruimte is.', 'The public {t:Capacity map|capacity map} shows where there is still room.', { cue: { Capaciteitskaart: 'map' } }),
      ],
    },
    {
      id: 's3', lesson: CONG, level: 1, still: 0.9, title: { nl: 'Bouwen duurt jaren', en: 'Building takes years' },
      beats: [
        B('Een nieuw onderstation duurt vaak {n:5} tot {n:10} jaar; MS-verzwaring maanden tot jaren.', 'A new substation often takes {n:5} to {n:10} years; MV reinforcement months to years.', { cues: ['years'] }),
        B('Monteurs, transformatoren en ruimte in de grond zijn allemaal schaars.', 'Technicians, transformers and space underground are all scarce.', { cues: ['trafo', 'cable'] }),
        B('Voorbeeld: een onderstation van {n:30} MVA, piek {n:29} MVA, en {n:6} MVA extra gevraagd.', 'Example: a {n:30} MVA substation, peak {n:29} MVA, and {n:6} MVA more requested.', { cues: ['sub'] }),
        B('Het eerste antwoord: wachten tot het nieuwe onderstation er staat, over zo’n {n:7} jaar.', 'The first answer: wait until the new substation is built, in about {n:7} years.', { cues: ['sub'] }),
      ],
    },
    {
      id: 's4', lesson: CONG, level: 1, still: 0.9, title: { nl: 'Maar 180 uur', en: 'Only 180 hours' },
      beats: [
        B('Kijk beter: alle {n:8760} uur van het jaar, van hoog naar laag.', 'Look closer: all {n:8760} hours of the year, from high to low.', { cues: ['ldc'] }),
        B('Boven {n:24} MVA komt het maar {n:180} uur per jaar: zo’n {n:2}% van de tijd.', 'Above {n:24} MVA for only {n:180} hours a year: about {n:2}% of the time.', { cues: ['ldc'] }),
        B('Vol is vaak maar tientallen tot een paar honderd uur per jaar.', 'Full is often only tens to a few hundred hours a year.', { cues: ['ldc'] }),
      ],
    },
    {
      id: 's5', lesson: CONG, level: 1, still: 0.9, title: { nl: 'Betaald schuiven', en: 'Paid to shift' },
      beats: [
        B('{t:Congestiemanagement}: klanten betaald om in de piek minder af te nemen of in te voeden.', '{t:Congestion management}: customers paid to use or feed in less at the peak.', { cue: { Congestiemanagement: 'shift' } }),
        B('Netbeheerders kopen die flexibiliteit vaak in via {t:GOPACS}.', 'Grid operators often buy that flexibility through {t:GOPACS}.', { cue: { GOPACS: 'gopacs' } }),
        B('Het koelhuis schuift tegen een vergoeding {n:4} MVA koeling weg uit die uren.', 'For a fee, the cold store shifts {n:4} MVA of cooling out of those hours.', { cues: ['cold', 'shift'] }),
        B('Een {t:Flexibel contract|flexibel contract}: capaciteit behalve op de piekuren, voor een lager tarief.', 'A {t:Flexible contract|flexible contract}: capacity except at peak hours, for a lower tariff.', { cue: { 'Flexibel contract': 'flex' } }),
        B('Eén bedrijf tekent zo’n contract: twee van de drie sluiten binnen een jaar aan.', 'One company signs such a contract: two of the three connect within a year.', { cues: ['flex'] }),
      ],
    },
    {
      id: 's6', lesson: CONG, level: 1, still: 0.9, title: { nl: 'Wie gaat voor?', en: 'Who goes first?' },
      beats: [
        B('Wie krijgt de schaarse capaciteit het eerst? Standaard: wie het eerst komt.', 'Who gets scarce capacity first? By default: first come, first served.', { cues: ['prio'] }),
        B('Sinds 2024 mag voorrang: eerst wat congestie verlicht, dan veiligheid, dan basisbehoeften.', 'Since 2024 priority is allowed: congestion relief first, then safety, then basic needs.', { cues: ['prio'] }),
        B('Bedrijven verderop in de rij wachten daardoor langer.', 'Companies further down the queue wait longer as a result.', { cues: ['prio'] }),
        B('Vraag: hoeveel uur zit dit station echt boven zijn grens, en hoeveel erboven?', 'Ask: for how many hours is this station really over its limit, and by how much?', { cues: ['station'] }),
      ],
    },
    {
      id: 's7', lesson: ROLES, level: 1, still: 0.9, title: { nl: 'De netbeheerder', en: 'The grid operator' },
      beats: [
        B('De regionale netbeheerder sluit aan, transporteert, onderhoudt, herstelt en bouwt.', 'The regional grid operator connects, transports, maintains, restores and builds.', { cues: ['tasks'] }),
        B('Elke twee jaar publiceert hij een {t:Investeringsplan|investeringsplan}.', 'Every two years it publishes an {t:Investment plan|investment plan}.', { cue: { Investeringsplan: 'plan' } }),
        B('Energie verkopen doet een {t:Energieleverancier|energieleverancier}, en die kies je zelf.', 'An {t:Energy supplier|energy supplier} sells the energy, and you choose your own.', { cue: { Energieleverancier: 'supplier' } }),
      ],
    },
    {
      id: 's8', lesson: ROLES, level: 1, still: 0.9, title: { nl: 'Storingen', en: 'Outages' },
      beats: [
        B('De meeste storingen zitten in het MS- en LS-net: een kabel, een mof, een zekering.', 'Most outages are in the MV and LV grid: a cable, a joint, a fuse.', { cues: ['cable', 'joint'] }),
        B('{t:Jaarlijkse uitvalduur}: in 2025 zo’n {n:23} minuten door onvoorziene storingen.', '{t:Outage minutes}: in 2025 about {n:23} minutes from unplanned outages.', { cue: { 'Jaarlijkse uitvalduur': 'saidi' } }),
        B('Voorbeeld: {n:70} miljoen klantminuten / {n:2.8} miljoen klanten = {n:25} minuten.', 'Example: {n:70} million customer minutes / {n:2.8} million customers = {n:25} minutes.', { cues: ['saidi'] }),
        B('Eén MS-storing: {n:3000} klanten × {n:90} minuten = {n:270000} klantminuten.', 'One MV fault: {n:3000} customers × {n:90} minutes = {n:270000} customer minutes.', { cues: ['saidi'] }),
        B('Dus eerst snel terugschakelen, nog voordat de kabel gerepareerd is.', 'So switch customers back quickly, even before the cable is repaired.', { cues: ['cable'] }),
      ],
    },
    {
      id: 's9', lesson: ROLES, level: 1, still: 0.9, title: { nl: 'Gereguleerd', en: 'Regulated' },
      beats: [
        B('Een {t:Gereguleerd monopolie|gereguleerd monopolie}: een eigen gebied, en geen keuze.', 'A {t:Regulated monopoly|regulated monopoly}: its own area, and no choice.', { cue: { 'Gereguleerd monopolie': 'area' } }),
        B('De {t:ACM}: inkomsten, regels in de codes, toezicht op kwaliteit.', 'The {t:ACM}: income, rules in the codes, checks on quality.', { cue: { ACM: 'acm' } }),
        B('Sinds {n:1} januari 2026 geldt de Energiewet. Eigenaar: provincies en gemeenten.', 'Since {n:1} January 2026 the Energy Act applies. Owners: provinces and municipalities.', { cues: ['acm'] }),
        B('Meer werk, te weinig monteurs: waar gaat de dag van een monteur naartoe?', 'More work, too few technicians: where does a technician’s day go?', { cues: [] }),
      ],
    },
];
const OLD_SAY = [
  [ // s1 a full grid
    B('Een straat met een netstation, een kabel naar elk huis, en aan het eind een koelhuis: allemaal aan hetzelfde net.',
      'A street with a distribution substation, a cable to every home, and a cold store at the end: all on the same grid.'),
    B('{t:Netcongestie|Netcongestie} betekent dat op piekmomenten de vraag naar transport groter is dan wat een deel van het net veilig kan dragen.',
      '{t:Grid congestion|Grid congestion} means that at peak moments, the demand for transport is higher than what part of the grid can safely carry.'),
    B('Dat deel kan een kabel zijn, een transformator of een heel onderstation.',
      'That part can be a cable, a transformer or a whole substation.'),
    B('Het kan aan de afnamekant zitten, zoals bij een bedrijventerrein. Of aan de invoedingskant, zoals bij zonneparken. Grote delen van Nederland zitten vol voor een van beide of allebei.',
      'It can be on the consumption side, as with an industrial area. Or on the feed-in side, as with solar parks. Large parts of the Netherlands are full for one or both.'),
  ],
  [ // s2 the waiting list
    B('Dit koelhuis is een {t:Grootverbruiker|grootverbruiker}. Dat is een aansluiting boven {n:3} maal {n:80} ampère, zo’n {n:55} kilovoltampère. Een supermarkt, een fabriek of een laadplein is er ook een.',
      'This cold store is a {t:Large consumer|large consumer}. That is a connection above {n:3} times {n:80} amps, about {n:55} kilovolt amperes. A supermarket, a factory or a charging hub is one too.'),
    B('In een congestiegebied komen nieuwe grootverbruikers op een wachtrij. Dat geldt ook voor bestaande die meer willen. Duizenden bedrijven wachten.',
      'In a congested area, new large consumers go on a waiting list. So do existing ones that want more. Thousands of companies are waiting.'),
    B('Woningen en winkels hadden aparte capaciteit. Sinds juli 2026 gelden voor hen dezelfde regels voor voorrang, dus soms wachten ook zij.',
      'Homes and small shops had capacity set aside. Since July 2026 they follow the same priority rules, so sometimes they wait too.'),
    B('Waar nog ruimte is, toont de openbare {t:Capaciteitskaart|capaciteitskaart}, voor afname en voor invoeding.',
      'The public {t:Capacity map|capacity map} shows where there is still room, for consumption and for feed-in.'),
  ],
  [ // s3 building takes years
    B('Waarom niet bijbouwen? Een nieuw onderstation duurt vaak {n:5} tot {n:10} jaar. Dat kost vergunningen, grond en ruimte voor kabels. Middenspanning verzwaren duurt maanden tot jaren.',
      'Why not build more? A new substation often takes {n:5} to {n:10} years. That takes permits, land and space for cables. Reinforcing medium voltage takes months to years.'),
    B('Monteurs, transformatoren en ruimte in de grond zijn schaars. Bouwen alleen lost het voorlopig niet op. Het bestaande net moet beter benut worden.',
      'Technicians, transformers and space underground are scarce. Building alone will not solve it for now. The existing grid has to be used better.'),
    B('Een voorbeeld is een onderstation van {n:30} megavoltampère, met een piek van {n:29}. Drie bedrijven willen samen {n:6} megavoltampère erbij.',
      'An example is a {n:30} megavolt ampere substation, with a peak of {n:29}. Three companies together want {n:6} megavolt amperes more.'),
    B('Dat past niet. Het eerste antwoord is een wachtrij, tot er over zo’n {n:7} jaar een nieuw onderstation staat.',
      'That does not fit. The first answer is a waiting list, until a new substation is ready in about {n:7} years.'),
  ],
  [ // s4 only 180 hours
    B('Maar de netbeheerder kijkt beter. Hij zet alle {n:8760} uur van het jaar op een rij, van hoog naar laag.',
      'But the grid operator looks closer. He puts all {n:8760} hours of the year in a row, from high to low.'),
    B('Boven de {n:24} megavoltampère komt de belasting maar {n:180} uur per jaar. Dat is zo’n {n:2} procent van de tijd.',
      'The load is above {n:24} megavolt amperes for only {n:180} hours a year. That is about {n:2} percent of the time.'),
    B('Zo gaat het vaak. Een vol station is meestal maar tientallen tot honderden uren per jaar echt overbelast.',
      'That is typical. A full station is usually only overloaded for tens to a few hundred hours a year.'),
  ],
  [ // s5 paid to shift
    B('{t:Congestiemanagement|Congestiemanagement} betekent dat klanten betaald of gecontracteerd worden om op piekmomenten minder af te nemen of in te voeden.',
      '{t:Congestion management|Congestion management} means paying or contracting customers to use less, or feed in less, at peak moments.'),
    B('Netbeheerders kopen die flexibiliteit vaak in via {t:GOPACS|GOPACS}, hun gezamenlijke platform, waar bedrijven aanbieden om te schuiven.',
      'Grid operators often buy that flexibility through {t:GOPACS|GOPACS}, their joint platform, where companies offer to shift.'),
    B('Hier schuift het koelhuis tegen een vergoeding {n:4} megavoltampère koeling weg uit die uren, bijvoorbeeld door eerder te koelen.',
      'Here the cold store shifts {n:4} megavolt amperes of cooling out of those hours for a fee, for example by cooling earlier.'),
    B('Een {t:Flexibel contract|flexibel contract} geeft capaciteit, behalve op de piekuren of voor een vast deel van het jaar, meestal tegen een lager tarief.',
      'A {t:Flexible contract|flexible contract} gives capacity except at peak hours, or for a set share of the year, usually at a lower tariff.'),
    B('Eén bedrijf neemt zo’n contract. Zo sluiten twee van de drie binnen een jaar aan. Een beetje flexibiliteit levert veel ruimte op.',
      'One company takes such a contract. So two of the three connect within a year. A little flexibility frees a lot of room.'),
  ],
  [ // s6 who goes first
    B('Wie krijgt de schaarse capaciteit het eerst? Standaard is dat wie het eerst komt.',
      'Who gets scarce capacity first? By default that is whoever comes first.'),
    B('Sinds 2024 mogen netbeheerders van de toezichthouder projecten met maatschappelijke waarde voorrang geven. Eerst komt wat congestie verlicht. Dan volgt veiligheid, zoals ziekenhuizen. Daarna komen basisbehoeften, zoals woningbouw en scholen. De rechter vernietigde dat eerste kader in 2025, maar het nieuwe houdt dezelfde volgorde.',
      'Since 2024 the regulator has let grid operators put projects with social value first. Congestion relief comes first. Then comes safety, such as hospitals. After that come basic needs, such as new housing and schools. A court annulled that first framework in 2025, but the new one keeps the same order.'),
    B('Bedrijven verderop in de rij wachten daardoor langer.',
      'Companies further down the queue wait longer as a result.'),
    B('Een scherpe vraag is hoeveel uur dit station echt boven zijn grens zit, en hoeveel erboven.',
      'A sharp question is for how many hours this station is really over its limit, and by how much.'),
  ],
  [ // s7 the grid operator
    B('Wie regelt dit? De regionale netbeheerder: hij sluit klanten aan, transporteert stroom en vaak gas, houdt het net veilig, verhelpt storingen, dag en nacht, en bouwt het net van de toekomst.',
      'Who runs this? The regional grid operator: it connects customers, transports electricity and often gas, keeps the grid safe, restores outages, day and night, and builds the grid of the future.'),
    B('Elke twee jaar publiceert hij een {t:Investeringsplan|investeringsplan}: zijn knelpunten, en wat hij gaat bouwen.',
      'Every two years it publishes an {t:Investment plan|investment plan}: its bottlenecks, and what it will build.'),
    B('Energie verkoopt hij niet. Dat doet een {t:Energieleverancier|energieleverancier}, zoals Eneco of Vattenfall, en die kies je zelf.',
      'It does not sell energy. An {t:Energy supplier|energy supplier} does, such as Eneco or Vattenfall, and you choose your own.'),
  ],
  [ // s8 outages
    B('De meeste storingen zitten in het middenspanningsnet en het laagspanningsnet: een kabel geraakt bij graafwerk, een oude mof, een zekering die doorslaat.',
      'Most outages are in the medium and low voltage grid: a cable hit by digging, an old joint, a blown fuse.'),
    B('Netbeheerders sturen op de {t:Jaarlijkse uitvalduur|jaarlijkse uitvalduur} per klant. In 2025: zo’n {n:23} minuten door onvoorziene storingen, plus zo’n {n:27} door gepland werk. Een van de betrouwbaarste netten van Europa.',
      'Operators track the {t:Outage minutes|outage minutes} per customer per year. In 2025 that was about {n:23} minutes from unplanned outages, plus about {n:27} minutes of planned work. One of the most reliable grids in Europe.'),
    B('Voorbeeld: {n:2.8} miljoen klanten en {n:70} miljoen klantminuten in een jaar, vooral door kapotte kabels in de middenspanning: gemiddeld {n:25} minuten per klant.',
      'Example: {n:2.8} million customers and {n:70} million customer minutes in a year, mostly from medium-voltage cable faults. That is {n:25} minutes per customer.'),
    B('Eén storing waarbij {n:3000} klanten {n:90} minuten zonder stroom zitten, is al {n:270000} klantminuten.',
      'One fault that cuts {n:3000} customers for {n:90} minutes is already {n:270000} customer minutes.'),
    B('Dus eerst de meeste klanten terugschakelen, bijvoorbeeld via het normaal openpunt in de ring, en dan pas de kabel repareren.',
      'So switch most customers back first, for example through the normally open point in the ring, and repair the cable after.'),
  ],
  [ // s9 regulated
    B('Een netbeheerder is een {t:Gereguleerd monopolie|gereguleerd monopolie}. Elk heeft een eigen gebied. Klanten kunnen niet kiezen.',
      'A grid operator is a {t:Regulated monopoly|regulated monopoly}: each has its own area, and customers cannot choose.'),
    B('Daarom bepaalt de {t:ACM|ACM}, de toezichthouder, zijn inkomsten via de tarieven, de regels in de codes, en controleert ze de kwaliteit.',
      'So the {t:ACM|ACM}, the regulator, sets its income through the tariffs, fixes the rules in the codes, and checks quality.'),
    B('Sinds {n:1} januari 2026 geldt de Energiewet, die de wet uit 1998 verving. Eigenaar zijn provincies en gemeenten; verkopen mag niet. De Staat brengt kapitaal in, zoals bij Stedin, en bezit TenneT. Tarieven en de wachtrij zijn landelijk nieuws.',
      'Since {n:1} January 2026 the Energy Act sets the framework, replacing the act of 1998. Provinces and municipalities own the operators, and selling them is not allowed. The state puts in capital, as in Stedin, and owns TenneT. Tariffs and waiting lists are national news.'),
    B('Intussen groeit het werk, en komt de sector duizenden monteurs tekort. Dus werken netbeheerders standaard, in grotere pakketten. De scherpe vraag: waar gaat de dag van een monteur echt naartoe?',
      'Meanwhile the work grows, and the sector is short of thousands of technicians, so operators standardise and plan bigger packages. The sharp question: where does a technician’s day actually go?'),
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
  return { id: id || `s${i + 1}`, lesson, level, still: 0.5, title: title || s.title, beats: kept };
}
