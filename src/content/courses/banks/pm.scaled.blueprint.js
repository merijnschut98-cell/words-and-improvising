// Blueprint pm.scaled: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// One running example: Maasveld Netbeheer and its programme Digitaal Net (one train of 68 people, PI of ten weeks). Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.scaled',
  topics: {
    safe: {
      1: L(
        ['De trein herkennen als een vaste groep teams met namen voor de rollen (RTE, Product Management, System Architect, Business Owners), en het PI-ritme van vier bouw-iteraties plus de IP-iteratie lezen.'],
        ['Recognise the train as a fixed group of teams with names for the roles (RTE, Product Management, System Architect, Business Owners), and read the PI rhythm of four build iterations plus the IP iteration.'],
        ['De RTE verdeelt de taken over de teams', 'Elk team laat aan het eind van een iteratie zijn eigen deel zien in een eigen demo', 'Inspect and Adapt en PI Planning vallen aan het eind van elke iteratie', 'Een afhankelijkheid is een planningsrisico dat bij veel teams vanzelf verdwijnt'],
        ['The RTE divides the tasks over the teams', 'Each team shows its own part at the end of an iteration in a demo of its own', 'Inspect and Adapt and PI Planning fall at the end of every iteration', 'A dependency is a planning risk that disappears by itself with many teams'],
      ),
      2: L(
        ['De capaciteit van een team voor een PI uitrekenen (bouw-iteraties zonder de IP-iteratie, 20% vrij) en weten wat uncommitted betekent.', 'De onderdelen van PI Planning kennen: waarde 1 tot 10, ART Planning Board, ROAM, confidence vote.'],
        ['Work out a team’s capacity for a PI (build iterations without the IP iteration, 20% free) and know what uncommitted means.', 'Know the parts of PI Planning: value 1 to 10, ART Planning Board, ROAM, confidence vote.'],
        ['De IP-iteratie telt mee in de capaciteit', 'De RTE verdeelt de objectives over de teams', 'Een gemiddelde confidence vote van twee is een gangbare ondergrens', 'Uncommitted betekent dat het objective vervalt'],
        ['The IP iteration counts in the capacity', 'The RTE divides the objectives over the teams', 'An average confidence vote of two is a common lower limit', 'Uncommitted means the objective is dropped'],
      ),
      3: L(
        ['Beslissen wie wat beslist tijdens de PI: Product Management over features, de Product Owner over stories, de RTE neemt obstakels weg.', 'De ART predictability measure berekenen en lezen, ook boven 100%.'],
        ['Decide who decides what during the PI: Product Management on features, the Product Owner on stories, the RTE removes obstacles.', 'Calculate and read the ART predictability measure, also above 100%.'],
        ['De RTE kiest bij een meningsverschil tussen Product Management en een Product Owner', 'Een waardescore van de Business Owners beslist een afhankelijkheidsprobleem', 'Een gehaald uncommitted objective telt niet mee bij behaald', 'Bij een score onder 80% beloof je volgende PI minder'],
        ['The RTE chooses when Product Management and a Product Owner disagree', 'A value score from the Business Owners settles a dependency problem', 'An achieved uncommitted objective does not count in achieved', 'With a score below 80% you promise less next PI'],
      ),
      4: L(
        ['Een treinindeling beoordelen: de teams die samen iets werkends opleveren in één trein, niet het organigram, en elke extra SAFe-laag aan een echt probleem koppelen.', 'Herkennen wanneer een Solution Train nodig is en wanneer Digitaal Net één trein blijft.'],
        ['Judge a train layout: the teams that deliver something working together in one train, not the org chart, and tie every extra SAFe layer to a real problem.', 'Recognise when a Solution Train is needed and when Digitaal Net stays one train.'],
        ['Treinen per afdeling indelen en de afhankelijkheden verhuizen naar tussen de treinen', 'Een portfoliolaag voor de zekerheid toevoegen', 'Een Solution Train voor een systeem dat in één trein past', 'Full SAFe invoeren omdat groter beter is', 'Een trein boven de 125 mensen laten groeien'],
        ['Divide the trains by department and move the dependencies to between the trains', 'Add a portfolio layer just to be safe', 'A Solution Train for a system that fits in one train', 'Introduce Full SAFe because bigger is better', 'Let a train grow above 125 people'],
      ),
    },
    portfolio: {
      1: L(
        ['De ladder epic, feature, story kennen met de eigenaar van elke stap, en de ART Backlog als geordende lijst features.', 'De wachttijd van projectfinanciering tegenover een vast budget voor de trein als wachten herkennen.'],
        ['Know the ladder epic, feature, story with the owner of each step, and the ART Backlog as the ordered list of features.', 'Recognise the waiting time of project funding against a fixed budget for the train as waiting.'],
        ['De Product Owner van een team knipt de epic in features', 'De Epic Owner ordent de ART Backlog', 'Een feature is groter dan een epic', 'Bij projectfinanciering start het werk sneller omdat het team speciaal voor het idee is samengesteld'],
        ['A team’s Product Owner cuts the epic into features', 'The Epic Owner orders the ART Backlog', 'A feature is bigger than an epic', 'With project funding the work starts sooner because the team is put together for the idea'],
      ),
      2: L(
        ['Features rangschikken met WSJF: kosten van uitstel (waarde, tijdkritiek, risico of kans) gedeeld door grootte.', 'Verzonken kosten buiten het besluit houden.'],
        ['Rank features with WSJF: cost of delay (value, time criticality, risk or opportunity) divided by size.', 'Keep sunk costs out of the decision.'],
        ['Rangschikken op kosten van uitstel alleen, zonder te delen door grootte', 'De waarde van een feature als enige score delen door grootte', 'Een al uitgegeven bedrag telt mee in de kosten van uitstel', 'Elke kolom met een eigen schaal scoren'],
        ['Ranking on cost of delay alone, without dividing by size', 'Dividing only the value score by size', 'An amount already spent counts in the cost of delay', 'Scoring each column on a scale of its own'],
      ),
      3: L(
        ['Na een MVP beslissen op het getal: persevere, pivot of stoppen, en de oorzaak van een gemiste meting wegen.', 'Het Portfolio Kanban met zijn WIP-limieten kennen en de zwakte van opgetelde WSJF-rangordes herkennen.'],
        ['After an MVP decide on the number: persevere, pivot or stop, and weigh the cause of a missed measurement.', 'Know the Portfolio Kanban with its WIP limits and recognise the weakness of added-up WSJF ranks.'],
        ['Uitrollen omdat 45% al veel is', 'Stoppen zonder naar de oorzaak te kijken', 'Persevere terwijl de meting de hypothese niet steunt', 'Een verschil van 0,5 tussen twee epics als beslissing gebruiken', 'De WIP-limiet op Funnel en Done zetten'],
        ['Rolling out because 45% is already a lot', 'Stopping without looking at the cause', 'Persevere while the measurement does not support the hypothesis', 'Using a difference of 0.5 between two epics as a decision', 'Putting the WIP limit on Funnel and Done'],
      ),
      4: L(
        ['Spelregels van een Lean budget beoordelen: de drempel voor grote initiatieven, de capaciteitsverdeling en wat buiten het budget valt.', 'Zien wanneer een Lean budget projectfinanciering in vermomming is.'],
        ['Judge the rules of a Lean budget: the threshold for large initiatives, the capacity allocation and what falls outside the budget.', 'See when a Lean budget is project funding in disguise.'],
        ['Een lage drempel houdt de controle bij de top', 'Epics opknippen onder de drempel', 'De jaarronde vaker houden in plaats van afschaffen', 'Kabels en stations in het Lean budget van de trein opnemen', 'Een vijfde guardrail toevoegen'],
        ['A low threshold keeps control at the top', 'Cutting epics up below the threshold', 'Holding the annual round more often instead of dropping it', 'Including cables and substations in the train’s Lean budget', 'Adding a fifth guardrail'],
      ),
    },
    hybrid: {
      1: L(
        ['De fases en de begrippen van het stage-gate van de MS-ruimte kennen: typetest, FAT, SAT, golf.', 'Uitleggen waarom hardware bij poorten beslist: de kosten van verandering stijgen bij elke stap.'],
        ['Know the stages and terms of the MV station’s stage-gate: type test, FAT, SAT, wave.', 'Explain why hardware decides at gates: the cost of change rises with every step.'],
        ['Hardware kan niet in iteraties werken', 'Leveranciers eisen een vast plan vooraf', 'Een norm verbiedt wijzigingen na de typetest', 'De FAT vindt op locatie plaats na plaatsing'],
        ['Hardware cannot work in iterations', 'Suppliers demand a fixed plan up front', 'A standard forbids changes after the type test', 'The FAT takes place on site after installation'],
      ),
      2: L(
        ['Terugplannen vanaf de start van de uitrol naar de design freeze en lange levertijden als mijlpaal zien.', 'Onderscheiden wat vroeg vast moet (koppelvlakken, afmetingen) en wat open blijft (software binnenin).'],
        ['Plan backwards from the start of the roll-out to the design freeze and see long lead times as milestones.', 'Distinguish what must be fixed early (interfaces, dimensions) and what stays open (software inside).'],
        ['De levertijd en de bouwtijd van de serie in de terugrekening vergeten', 'De software van de regelaar vroeg vastleggen', 'Alles vroeg vastleggen, ook de binnenkant', 'Twee ontwerpopties openhouden tot de uitrol'],
        ['Forgetting the lead time or the build time of the series in the back calculation', 'Fixing the controller’s software early', 'Fixing everything early, also the inside', 'Keeping two design options open until the roll-out'],
      ),
      3: L(
        ['Het aantal integratiepunten vergroten met virtuele integratie en weten wat alleen een fysieke ronde laat zien.', 'Het PI-ritme op de fysieke rondes afstemmen binnen 8 tot 12 weken.'],
        ['Increase the number of integration points with virtual integration and know what only a physical round shows.', 'Tune the PI rhythm to the physical rounds within 8 to 12 weeks.'],
        ['Een extra station kopen in plaats van een simulator', 'De typetest vervroegen', 'Een PI van vier weken laten lopen', 'Alleen integreren in de fysieke rondes', 'Een simulator toont ook warmte en vocht'],
        ['Buying an extra station instead of a simulator', 'Bringing the type test forward', 'Running a PI of four weeks', 'Integrating only in the physical rounds', 'A simulator also shows heat and moisture'],
      ),
      4: L(
        ['Een poort op bewijs inrichten en een voorwaardelijke go wegen tegen aanhouden, met Cooper als hedged bron.', 'Beoordelen wanneer een hybride past en wanneer werk zonder poorten in de trein kan.'],
        ['Set up a gate on evidence and weigh a conditional go against holding, with Cooper as a hedged source.', 'Judge when a hybrid fits and when work can sit in the train without gates.'],
        ['Een voorwaardelijke go zonder voorwaarde of moment', 'De poort overdoen terwijl één risico open staat', 'Een poort op documentcompleetheid', 'Dezelfde poorten voor puur softwarewerk', 'Poorten passen niet bij teams die in PI’s werken'],
        ['A conditional go without condition or moment', 'Redoing the gate while one risk is open', 'A gate on document completeness', 'The same gates for pure software work', 'Gates do not suit teams that work in PIs'],
      ),
    },
    alternatives: {
      1: L(
        ['Nexus, LeSS, SAFe en het Spotify-model uit elkaar houden: wat elk toevoegt of weglaat, en dat het Spotify-model een beschrijving is.', 'De omvang kennen: Nexus ongeveer drie tot negen teams, LeSS tot ongeveer acht.'],
        ['Tell Nexus, LeSS, SAFe and the Spotify model apart: what each adds or leaves out, and that the Spotify model is a description.', 'Know the sizes: Nexus roughly three to nine teams, LeSS up to about eight.'],
        ['Het Spotify-model is een derde raamwerk naast Nexus en LeSS', 'LeSS voegt een integratieteam toe', 'Nexus heeft één sprint voor alle teams en geen eigen events', 'Negen teams is de grens van LeSS'],
        ['The Spotify model is a third framework next to Nexus and LeSS', 'LeSS adds an integration team', 'Nexus has one sprint for all teams and no events of its own', 'Nine teams is the limit of LeSS'],
      ),
      2: L(
        ['De events van LeSS en Nexus uit elkaar houden en de Overall Retrospective bemensen (Product Owner, Scrum Masters, vertegenwoordigers, eventueel managers).', 'Feature teams en component teams onderscheiden.'],
        ['Keep the events of LeSS and Nexus apart and staff the Overall Retrospective (Product Owner, Scrum Masters, representatives, possibly managers).', 'Tell feature teams and component teams apart.'],
        ['Sprint Planning One is een event van Nexus', 'De Overall Retrospective is voor alle teamleden', 'De Overall Retrospective heeft een vaste tijdsduur die de les noemt', 'Het Nexus Integration Team doet zelf al het integratiewerk'],
        ['Sprint Planning One is a Nexus event', 'The Overall Retrospective is for all team members', 'The Overall Retrospective has a fixed length that the lesson gives', 'The Nexus Integration Team does all the integration work itself'],
      ),
      3: L(
        ['Kiezen tussen minder afhankelijkheden (descaling) en beter coördineren, met wat elke keuze kost, en de wet van Conway toepassen.', 'De volgorde van descaling: vinden, verminderen, dan coördineren.'],
        ['Choose between fewer dependencies (descaling) and better coordination, with what each choice costs, and apply Conway’s law.', 'The order of descaling: find, reduce, then coordinate.'],
        ['Een tweede componentteam oprichten', 'De specialisten onder één afdelingsmanager brengen', 'Eerst een RTE en borden, dan pas afhankelijkheden verminderen', 'Een architect die de naden bewaakt lost de naden op'],
        ['Setting up a second component team', 'Putting the specialists under one department manager', 'First an RTE and boards, only then reducing dependencies', 'An architect who guards the seams solves the seams'],
      ),
      4: L(
        ['Kritiek op SAFe eerlijk wegen: wat de punten van Schwaber, Fowler en de critici zijn, hoe mager het bewijs is, en oordelen op wat je ziet.', 'Een invoering beoordelen op mini-waterval, een vote met gevolgen en wat wel werkt.'],
        ['Weigh criticism of SAFe fairly: what the points of Schwaber, Fowler and the critics are, how thin the evidence is, and judge by what you see.', 'Judge an introduction on mini waterfall, a vote with consequences and what does work.'],
        ['Stoppen omdat het bewijs mager is', 'Kritiek wegwuiven omdat critici een eigen aanpak hebben', 'Een hoge confidence vote als bewijs van vertrouwen zien', 'De System Demo een cargo cult noemen terwijl hij het plan verandert', 'De hele invoering mislukt noemen'],
        ['Stopping because the evidence is thin', 'Waving away criticism because critics have an approach of their own', 'Seeing a high confidence vote as proof of trust', 'Calling the System Demo a cargo cult while it changes the plan', 'Calling the whole introduction failed'],
      ),
    },
  },
};
