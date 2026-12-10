// Blueprint eng.gridplanning: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Dutch practice (Merijn, 6 Dec): regional operators, the ACM and the Energy Act (since 1 January 2026), the Systeemcode, IP2026, the capacity steering contract (CSC), GOPACS and the transport rights. Facts per lesson text.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.gridplanning',
  topics: {
    load: {
      1: L(
        ['Gelijktijdigheid per categorie en netniveau toepassen: waarom de groepspiek onder de som van de losse maxima blijft en wanneer dat niet geldt.'],
        ['Apply simultaneity per category and grid level: why the group peak stays below the sum of the individual maxima and when it does not.'],
        ['De groepspiek als de som van de losse maxima zien, of als het gemiddelde.', 'Een getal per woning uit een oude wijk overnemen voor een wijk met warmtepompen.', 'Denken dat de factor alleen van het aantal woningen afhangt en niet van het soort apparaat.'],
        ['Taking the group peak as the sum of the individual maxima, or as the average.', 'Reusing a per-home figure from an old district for a district with heat pumps.', 'Thinking the factor depends only on the number of homes and not on the kind of appliance.'],
      ),
      2: L(
        ['Een loadflow lezen: belasting en spanning per asset, streng tegen station, afname tegen invoeding.'],
        ['Read a load flow: loading and voltage per asset, feeder against station, offtake against feed-in.'],
        ['Een belasting onder de 100% als bewijs nemen dat het ontwerp voldoet, terwijl de spanning uit de band loopt.', 'Het resultaat van de winteravond voor een zonnepark gebruiken, dat op een zonnige middag knelt.', 'Denken dat een groen station betekent dat er op elke streng ruimte is.'],
        ['Taking a loading under 100% as proof the design passes while the voltage leaves the band.', 'Using the winter evening result for a solar park, whose worst moment is a sunny afternoon.', 'Thinking a green station means there is room on every feeder.'],
      ),
      3: L(
        ['De lagen van een stationsprognose toepassen: gemeten piek, toezeggingen met realisatiefactor, autonome groei en scenario\'s, en de valkuilen ervan herkennen.'],
        ['Apply the layers of a station forecast: measured peak, promises with a realisation factor, autonomous growth and scenarios, and spot their pitfalls.'],
        ['Toezeggingen voor 100% meetellen alsof elke belofte gebouwd wordt.', 'Dezelfde groei twee keer tellen, in de wachtrij en in de scenariogroei.', 'Een zachte winter zonder temperatuurcorrectie als basis nemen, of alleen naar afname kijken.'],
        ['Counting promises at 100% as if every promise gets built.', 'Counting the same growth twice, in the queue and in the scenario growth.', 'Starting from a mild winter without temperature correction, or looking only at offtake.'],
      ),
      4: L(
        ['Een tijdreeks- en probabilistische berekening beoordelen: percentiel, referentiejaar, netdata en wie het restrisico draagt.'],
        ['Judge a time-series and probabilistic calculation: percentile, reference year, network data and who carries the remaining risk.'],
        ['Het percentiel als plafond zien in plaats van als een bewust genomen risico.', 'Denken dat willekeurige trekkingen fouten in de netopbouw uitmiddelen.', 'Een hoger percentiel of een eenvoudiger methode gebruiken om slechte data te dekken.'],
        ['Seeing the percentile as a ceiling instead of a risk taken knowingly.', 'Thinking random draws average out errors in the network topology.', 'Using a higher percentile or a simpler method to cover for poor data.'],
      ),
    },
    design: {
      1: L(
        ['De vier toetsen (thermisch, spanning, kortsluiting, reserve) herkennen en zien welke in een geval faalt, en wat de netstructuur voor reserve betekent.'],
        ['Recognise the four checks (thermal, voltage, short circuit, reserve) and see which one fails in a case, and what network structure means for reserve.'],
        ['Alleen thermisch toetsen en de rest vergeten.', 'Een zwaardere trafo zien als alleen een voordeel, zonder de kortsluitvastheid van de installatie.', 'Denken dat de ring in het MS-net ook de LS-kabels naar woningen een tweede weg geeft.'],
        ['Checking only thermal and forgetting the rest.', 'Seeing a heavier transformer as pure gain, without the short-circuit withstand of the installation.', 'Thinking the MV ring also gives the LV cables to homes a second path.'],
      ),
      2: L(
        ['De omschakelreserve van een MS-ring beoordelen: de som van beide strengen tegen de belastbaarheid van één streng, en wat helpt als de som te hoog is.'],
        ['Judge the switching reserve of an MV ring: the sum of both feeders against the rating of one feeder, and what helps when the sum is too high.'],
        ['Denken dat de streng met ruimte alles kan overnemen zonder naar de som te kijken.', 'Het normaal openpunt verleggen als oplossing zien voor een te hoge som.', 'Afstandsbediening zien als vervanging van ruimte, terwijl het alleen de onderbreking verkort.'],
        ['Thinking the feeder with room can take everything over without looking at the sum.', 'Seeing moving the normally open point as a fix for a sum that is too high.', 'Seeing remote control as a replacement for room, while it only shortens the interruption.'],
      ),
      3: L(
        ['N-1 toepassen: de vaste capaciteit van een station, non-firm aanbieden en onderhoud plannen zonder reserve.'],
        ['Apply N-1: the firm capacity of a station, offering non-firm, and scheduling maintenance without reserve.'],
        ['De som van beide trafo\'s als beschikbare firm capaciteit tellen.', 'Op het overbelastingsvermogen van een trafo rekenen voor een reparatie van weken.', 'N-1 als winter-eis zien, of onderhoud plannen op het koudste moment.'],
        ['Counting the sum of both transformers as available firm capacity.', 'Relying on a transformer\'s overload ability for a repair of weeks.', 'Seeing N-1 as a winter requirement, or scheduling maintenance at the coldest time.'],
      ),
      4: L(
        ['Een risicogestuurd ontwerp beoordelen: kans, niet-geleverde energie, waarde per MWh, equivalente jaarkosten en de wettelijke grens van N-1.'],
        ['Judge a risk-based design: probability, energy not served, value per MWh, equivalent annual cost and the legal limit of N-1.'],
        ['N-1 op 110 kV en hoger op eigen rekensom loslaten in plaats van een ontheffing te vragen.', 'De waarde per MWh of de faalkans aanpassen tot de uitkomst past.', 'Een kans die niemand gemeten heeft behandelen als een feit.'],
        ['Dropping N-1 at 110 kV and above on one\'s own calculation instead of asking for an exemption.', 'Adjusting the value per MWh or the failure chance until the result fits.', 'Treating a probability nobody measured as a fact.'],
      ),
    },
    invest: {
      1: L(
        ['De rollen rond het investeringsplan kennen: netbeheerder, ACM, minister en gemeente, en wat de ACM kan doen als een plan tekortschiet.'],
        ['Know the roles around the investment plan: grid operator, ACM, minister and municipality, and what the ACM can do when a plan falls short.'],
        ['Een bindende gedragslijn en een melding van onderinvestering door elkaar halen.', 'De capaciteitskaart of de regionale energiestrategie voor het investeringsplan aanzien.', 'Denken dat de ACM plannen ongeldig verklaart of de planning overneemt.'],
        ['Mixing up a binding course of conduct and a report of under-investment.', 'Mistaking the capacity map or the regional energy strategy for the investment plan.', 'Thinking the ACM voids plans or takes over the planning.'],
      ),
      2: L(
        ['De planningscyclus en de omgang met scenario\'s toepassen: volgorde van stappen, no-regretstappen en het vragen naar het scenario achter een datum.'],
        ['Apply the planning cycle and the handling of scenarios: order of steps, no-regret steps and asking which scenario sits behind a date.'],
        ['Bouwen voor het hoge scenario alsof dat zeker is, of wachten tot de vraag er is terwijl de doorlooptijd lang is.', 'Plannen op het gemiddelde van twee scenario\'s.', 'Een datum in een plan als feit nemen zonder te vragen op welk scenario hij rust.'],
        ['Building for the high scenario as if it were certain, or waiting for demand to show up while the lead time is long.', 'Planning on the average of two scenarios.', 'Taking a date in a plan as fact without asking which scenario it rests on.'],
      ),
      3: L(
        ['Prioriteren op de schaarse bron en bundelen toepassen: MW per teamjaar tegen kosten per MW, en redenen die een project terecht eerder of later zetten.'],
        ['Prioritise on the scarce resource and apply bundling: MW per team-year against cost per MW, and reasons that rightly move a project earlier or later.'],
        ['Rangschikken op totale MW of totale kosten terwijl mensen de beperking zijn.', 'Een project naar voren halen omdat iemand het wil, of omdat gewichten achteraf zijn aangepast.', 'Bundelen zien als iets dat de ranglijst bederft in plaats van een goede reden om af te wijken.'],
        ['Ranking on total MW or total cost when people are the constraint.', 'Moving a project forward because someone wants it, or because weights were changed afterwards.', 'Seeing bundling as spoiling the ranking instead of a good reason to deviate.'],
      ),
      4: L(
        ['De keten van plan tot gebouwd net lezen: waar de doorlooptijd zit, wat verbeterwerk oplevert en welke maatregelen op ruimte en voorbereiding werken.'],
        ['Read the chain from plan to built grid: where the lead time sits, what improvement work yields and which measures work on space and preparation.'],
        ['Meer ploegen inzetten terwijl de doorlooptijd vooral in wachten en herstelwerk zit.', 'Denken dat het budget verdubbelen meer klussen oplevert als voorbereiding de beperking is.', 'De stap met de plek voor een station overslaan en alleen op materiaal en aannemers letten.'],
        ['Adding crews when the lead time sits mostly in waiting and rework.', 'Thinking that doubling the budget gives more jobs when preparation is the constraint.', 'Skipping the step of finding a spot for a station and looking only at material and contractors.'],
      ),
    },
    flex: {
      1: L(
        ['De opties om slimmer te benutten herkennen (aftoppen, cable pooling, groepscontract, tijdsduurrecht) en hun grens: ze kopen vaak tijd.'],
        ['Recognise the options for using the grid smarter (clipping, cable pooling, group contract, time-duration right) and their limit: they often buy time.'],
        ['Denken dat aftoppen op 70% ook 30% van de opbrengst kost.', 'Ruimte uit zulke opties in het plan tellen alsof ze vast en gegarandeerd is.', 'Aftoppen, cable pooling en een groepstransportovereenkomst door elkaar halen.'],
        ['Thinking clipping at 70% also costs 30% of the yield.', 'Counting room from such options in the plan as if it were fixed and guaranteed.', 'Mixing up clipping, cable pooling and a group transport agreement.'],
      ),
      2: L(
        ['Congestiemanagement toepassen: redispatch via GOPACS, de plicht om eerst te onderzoeken, en waarom flex lastiger wordt als de piek langer wordt.'],
        ['Apply congestion management: redispatch through GOPACS, the duty to study first, and why flex gets harder as the peak lengthens.'],
        ['Redispatch zien als twee partijen binnen het gebied die allebei omlaag gaan.', 'Denken dat een netbeheerder mag weigeren zodra een streng op één moment vol is.', 'Aannemen dat flex gelijk blijft terwijl warmtepompen de piek langer maken.'],
        ['Seeing redispatch as two parties inside the area both going down.', 'Thinking an operator may refuse as soon as a feeder is full at one moment.', 'Assuming flex stays the same while heat pumps make the peak longer.'],
      ),
      3: L(
        ['Een batterij beoordelen: vermogen tegen energie, en wie in het piekuur stuurt, het net of de markt.'],
        ['Assess a battery: power against energy, and who steers in the peak hour, the grid or the market.'],
        ['Alleen naar MW kijken en de MWh vergeten bij een lange piek.', 'Denken dat een batterij op de day-aheadmarkt de lokale streng helpt.', 'Aannemen dat een batterij in een congestiegebied altijd helpt of altijd schaadt.'],
        ['Looking only at MW and forgetting the MWh for a long peak.', 'Thinking a battery on the day-ahead market helps the local feeder.', 'Assuming a battery in a congestion area always helps or always harms.'],
      ),
      4: L(
        ['De waarde van uitstel en het omslagjaar toepassen: flex nu gebruiken, op tijd voorbereiden, een vangnet afspreken, en de rol van de regulering.'],
        ['Apply the value of deferral and the break-even year: use flex now, prepare in time, agree a safety net, and the role of regulation.'],
        ['Flex als vaste oplossing zien en de bouw starten in het omslagjaar zelf, terwijl de doorlooptijd jaren is.', 'Flex overslaan omdat het niet te vertrouwen is, en een echte besparing laten liggen.', 'Denken dat flexbetalingen onder de regulering niet vergoed worden, anders dan investeringen.'],
        ['Seeing flex as a permanent fix and starting to build in the break-even year itself, while the lead time is years.', 'Skipping flex because it cannot be trusted, and leaving a real saving on the table.', 'Thinking flex payments are not reimbursed under the regulation, unlike investments.'],
      ),
    },
  },
};
