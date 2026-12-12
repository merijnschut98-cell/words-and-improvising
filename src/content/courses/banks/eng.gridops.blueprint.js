// Blueprint eng.gridops: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch practice (Merijn, 6 Dec): regional operators (Liander, Stedin, Enexis), the ACM and its codes (Systeemcode elektriciteit, in the lessons also Netcode), 10 and 20 kV medium voltage, NEN 3140 (low voltage), NEN 3840 (MV and HV), NEN-EN 50110 (the five safety rules), the BEI, IV and WV, NTA 8120 and ISO 55000, GOPACS and the capacity contracts CBC and CSC. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.gridops',
  topics: {
    connect: {
      1: L(
        ['Een aanvraag indelen naar grootte (kleinverbruik tot en met 3 × 80 A of grootverbruik) en zien of een klant op werk, op capaciteit of op een complete aanvraag wacht.'],
        ['Sort a request by size (small consumption up to and including 3 × 80 A, or large consumer) and see whether a customer waits for work, for capacity or for a complete request.'],
        ['Een klant net boven 3 × 80 A toch als kleinverbruik behandelen, of een snellaadplek met een eigen kabel uit het netstation als klein zien.', 'Aansluiting (kabel en meter) en transportcapaciteit (het recht om stroom af te nemen) door elkaar halen, zodat een dikkere kabel de wachttijd zou oplossen.', 'Denken dat een onvolledige aanvraag de klok al laat lopen.'],
        ['Treating a customer just above 3 × 80 A as small consumption, or a fast-charging site with its own cable from the secondary substation as small.', 'Mixing up the connection (cable and meter) with transport capacity (the right to take power), so that a thicker cable would end the wait.', 'Thinking an incomplete request already starts the clock.'],
      ),
      2: L(
        ['Een doorlooptijd uit parallelle en opeenvolgende stappen en een schakelmoment bepalen.', 'Kiezen wat je vroeg mag bestellen en wanneer een klus de week in mag.'],
        ['Work out a lead time from parallel and sequential steps and a switching slot.', 'Choose what may be ordered early and when a job may enter the week.'],
        ['Aannemen dat sneller bestellen de doorlooptijd verkort terwijl het schakelmoment de beperking is.', 'Op maat gemaakt materiaal vroeg bestellen voordat de vergunning het tracé vastlegt.', 'Een klus die voor 90% klaar is toch inplannen en later ruilen, wat een tweede brief kost.'],
        ['Assuming faster ordering shortens the lead time while the switching slot is the constraint.', 'Ordering made-to-measure material early, before the permit fixes the route.', 'Scheduling a job that is 90% ready and swapping later, which costs a second letter.'],
      ),
      3: L(
        ['Zien wat een foute topologie met een digital twin doet, en een datafout aanpakken waar het besluit valt.'],
        ['See what wrong topology does to a digital twin, and fix a data error where the decision is made.'],
        ['Een veiligheidsmarge zien als herstel voor een huis aan de verkeerde kabel.', 'Wachten op een opschoonactie voor de hele regio, die jaren duurt en weer vervalt.', 'Denken dat 85% juiste aansluitingen ook 85% juiste straten geeft.'],
        ['Seeing a safety margin as a repair for a house on the wrong cable.', 'Waiting for a region-wide cleanup that takes years and decays again.', 'Thinking that 85% correct connections means 85% correct streets.'],
      ),
      4: L(
        ['Faalvraag herkennen en de wachtrij voor capaciteit scheiden van de werkvoorraad bij een belofte.', 'Een datum plannen vanuit de capaciteitsdatum.'],
        ['Recognise failure demand and keep the capacity queue apart from the work stock when making a promise.', 'Plan a date backwards from the capacity date.'],
        ['De doorlooptijd van het werk achter de capaciteitsdatum aan optellen.', 'Elke nieuwe aanvraag of vraag om een zwaardere aansluiting als faalvraag tellen.', 'Beloven op basis van het gemiddelde of op wat de klant wil horen.'],
        ['Adding the work lead time after the capacity date.', 'Counting every new request or request for a larger connection as failure demand.', 'Promising on the average or on what the customer wants to hear.'],
      ),
    },
    field: {
      1: L(
        ['De prioriteitsvolgorde, bundelen en de beperking in mensen toepassen op een eenvoudig geval.'],
        ['Apply the priority order, bundling and the people constraint to a plain case.'],
        ['De eerste in de rij voorrang geven terwijl maatschappelijk prioriteren geldt.', 'Bundelen zien als alleen voordeel, zonder de extra afstemming.', 'Denken dat een groter budget direct meer verzwaarde straten geeft.'],
        ['Giving the first in the queue priority while social prioritisation applies.', 'Seeing bundling as pure gain, without the extra coordination.', 'Thinking a bigger budget directly gives more reinforced streets.'],
      ),
      2: L(
        ['Schakelcapaciteit tegen vraag zetten en bepalen hoeveel bundelen nodig is.', 'De vijf veiligheidsregels en de rollen IV en WV toepassen op een geval.'],
        ['Set switching capacity against demand and work out how much bundling is needed.', 'Apply the five safety rules and the IV and WV roles to a case.'],
        ['Denken dat de aarding van het ene deel ook een ander deel beschermt.', 'De WV laten beslissen over uitbreiding van het werk, terwijl de IV toestemming geeft.', 'Een open symbool op het schema als bewijs van spanningsloosheid nemen.'],
        ['Thinking the earthing of one part also protects another part.', 'Letting the WV decide on extending the work, while the IV gives permission.', 'Taking an open symbol on the diagram as proof of dead.'],
      ),
      3: L(
        ['Aankondigingstermijnen voor klein- en grootverbruikers toepassen op een gemengde onderbreking.', 'Lezen wat een hoge schedule compliance wel en niet zegt.'],
        ['Apply notice terms for small and large consumers to a mixed interruption.', 'Read what a high schedule compliance does and does not say.'],
        ['De termijn van de grootste groep (kleinverbruikers) voor iedereen nemen.', 'Een aggregaat of een belletje als vervanging van de aankondiging zien.', 'Een hoog percentage als bewijs van hard werken lezen.'],
        ['Using the term of the largest group (small consumers) for everyone.', 'Seeing a generator or a courtesy call as a replacement for the notice.', 'Reading a high percentage as proof of hard work.'],
      ),
      4: L(
        ['De volgende beperking zien als de handwerktijd stijgt en winst per ingreep rangschikken.'],
        ['See the next constraint when wrench time rises and rank interventions by gain.'],
        ['Aannemen dat meer handwerktijd altijd meer afgemaakte klussen geeft, terwijl schakelmomenten de grens zijn.', 'De grootste verspilling als de grootste winst zien.', 'Een ingreep beoordelen op het aandeel waarop hij mikt in plaats van op het deel dat hij wegneemt.'],
        ['Assuming more wrench time always means more finished jobs, while switching slots are the limit.', 'Seeing the biggest waste as the biggest gain.', 'Judging an intervention by the share it targets instead of the part it removes.'],
      ),
    },
    outage: {
      1: L(
        ['Zien wanneer schakelen een klant terugbrengt (ring) en wanneer niet (uitloper), en een verklikkerpatroon lezen.', 'SAIDI als gewogen gemiddelde over klanten berekenen.'],
        ['See when switching brings a customer back (ring) and when not (spur), and read a fault indicator pattern.', 'Calculate SAIDI as a customer-weighted average.'],
        ['Denken dat de vermogensschakelaar die weer inschakelt ook de klant achter de fout herstelt.', 'Een stille verklikker als foutlocatie lezen in plaats van als defecte verklikker.', 'Het gewone gemiddelde van twee SAIDI-waarden nemen.'],
        ['Thinking that the breaker reclosing also restores the customer behind the fault.', 'Reading a silent indicator as the fault location instead of a failed indicator.', 'Taking the plain average of two SAIDI values.'],
      ),
      2: L(
        ['Een monteur inzetten op wat alleen een monteur kan, en een verwachte hersteltijd verwoorden.', 'Compensatie per groep berekenen.'],
        ['Use a technician on what only a technician can do, and word an expected restoration time.', 'Calculate compensation per group.'],
        ['De grootste storing altijd eerst, ook als het bedrijfsvoeringscentrum die op afstand herstelt.', 'Een te optimistische tijd geven die telkens verschuift.', 'Compensatie geven vanaf het begin van de onderbreking in plaats van vanaf 4 uur.'],
        ['Always the largest fault first, even when the control room restores it remotely.', 'Giving an over-optimistic time that keeps moving.', 'Paying compensation from the start of the interruption instead of from 4 hours.'],
      ),
      3: L(
        ['Een typeprobleem aanpakken met een tussenmaatregel en volgorde naar effect.', 'Verwachte klantminuten uit storingsstatistiek afleiden.'],
        ['Handle a type issue with an interim measure and an order by consequence.', 'Derive expected customer minutes from failure statistics.'],
        ['Leeftijd als sterkste signaal nemen voor vervanging.', 'Wachten op de eerste uitval, omdat de kans per exemplaar laag is.', 'De faalkans per exemplaar niet naar de hele populatie opschalen.'],
        ['Taking age as the strongest signal for replacement.', 'Waiting for the first failure because the chance per unit is low.', 'Not scaling the failure chance per unit up to the whole population.'],
      ),
      4: L(
        ['Zien hoeveel één lange streng de SAIDI bepaalt, en typeproblemen scheiden van andere oorzaken.'],
        ['See how much one long feeder drives the SAIDI, and separate type issues from other causes.'],
        ['Graafschade of blikseminslag als typeprobleem zien omdat ze vaak voorkomen.', 'Een herhaalstoring in één mof als typeprobleem lezen.', 'Een goed gemiddelde als bewijs dat geen klant slecht bediend wordt.'],
        ['Seeing digging damage or a lightning strike as a type issue because they are frequent.', 'Reading a repeat failure in one joint as a type issue.', 'Taking a good average as proof that no customer is badly served.'],
      ),
    },
    congestion: {
      1: L(
        ['Het juiste middel kiezen bij een situatie: redispatch via GOPACS, een capaciteitscontract, een CSP of een gereguleerde vergoeding.'],
        ['Choose the right tool for a situation: redispatch through GOPACS, a capacity contract, a CSP or a regulated fee.'],
        ['Bij invoedcongestie de producent binnen het gebied méér laten invoeden.', 'Meer biedingen en een hogere prijsgrens zien als zekerheid bij een terugkerende piek.', 'Denken dat flexibiliteit een terugkerende piek van een paar uur niet aankan.'],
        ['Letting the producer inside the area feed in more in feed-in congestion.', 'Seeing more bids and a higher price limit as certainty for a recurring peak.', 'Thinking flexibility cannot cope with a recurring peak of a few hours.'],
      ),
      2: L(
        ['Uit aangeboden flexibel vermogen bepalen wat zeker is op de piek en wat naar de wachtrij kan.', 'Bepalen wie verplicht moet meedoen en wat de netbeheerder bij te hoge prijzen mag.'],
        ['Work out from offered flexible capacity what is certain at the peak and what can go to the queue.', 'Decide who must take part and what the operator may do when prices are too high.'],
        ['Het totaal aangeboden vermogen tellen zonder te kijken naar de duur van het piekmoment.', 'Denken dat vitale infrastructuur, of een bedrijf onder 1 MW, verplicht meedoet, of dat 60 MW buiten een congestiegebied niet meedoet.', 'Denken dat de netbeheerder de prijs zelf mag zetten bij verplichte deelname.'],
        ['Counting the total offered without looking at the length of the peak.', 'Thinking vital infrastructure, or a business under 1 MW, must take part, or that 60 MW outside a congested area does not.', 'Thinking the operator may set the price itself under mandatory participation.'],
      ),
      3: L(
        ['De prognose corrigeren voor afwijking en leveringsgraad, en het overblijvende tekort berekenen.', 'Gepland werk en congestiemanagement samen afwegen.'],
        ['Correct the forecast for bias and delivery rate, and compute the remaining shortfall.', 'Weigh planned work and congestion management together.'],
        ['Rekenen met de kale prognose en de volle bestelling.', 'Een overbelasting van 118% accepteren om flexibiliteit te besparen.', 'Het werk laten vervallen in plaats van het te verplaatsen of te dekken.'],
        ['Calculating with the raw forecast and the full order.', 'Accepting a load of 118% to save on flexibility.', 'Dropping the work instead of moving it or covering the gap.'],
      ),
      4: L(
        ['Programma\'s vergelijken op kosten per zekere MW en een redenering over flexibiliteit tegenover verzwaren doorzien.'],
        ['Compare programmes on cost per certain MW and see through reasoning that sets flexibility against reinforcement.'],
        ['Kosten per vrijgespeelde MW vergelijken zonder de zekerheid op de piek.', 'Flexibiliteit en verzwaring als alternatieven zien in plaats van een brug.', 'Flexibiliteit gebruiken als excuus om een verzwaring uit te stellen.'],
        ['Comparing cost per released MW without the certainty at the peak.', 'Seeing flexibility and reinforcement as alternatives instead of a bridge.', 'Using flexibility as an excuse to delay a reinforcement.'],
      ),
    },
  },
};
