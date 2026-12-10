// Blueprint pm.measure: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: Measure is the second phase; its phase product is the current-state map and a baseline both agreed at the Measure tollgate.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.measure',
  topics: {
    current: {
      1: L(
        ['De acht verspillingen herkennen aan kantoorvoorbeelden en uitleggen waarom je het proces eerst loopt.'],
        ['Recognise the eight wastes in office examples and explain why you walk the process first.'],
        ['De geschreven procedure laat zien hoe het proces echt loopt', 'Het gemiddelde uit het systeem vervangt de wandeling', 'Beweging is het verplaatsen van een pallet', 'Wie verspilling opschrijft, wijst mensen aan'],
        ['The written procedure shows how the process really runs', 'The system average replaces the walk', 'Motion is moving a pallet from place to place', 'Whoever writes down waste points at people'],
      ),
      2: L(
        ['Een proceskaart met tijden opbouwen en de doorlooptijd, bewerkingstijd en het gerolde %C&A uitrekenen.', 'De getallen onder een vakje en de volgorde van het maken benoemen.'],
        ['Build a process map with times and work out lead time, process time and rolled %C&A.', 'Name the numbers under a box and the order of building the map.'],
        ['Tijden uit het hoofd van de manager zijn goed genoeg', 'Het %C&A middel je in plaats van te vermenigvuldigen', 'Bewerkingstijd is het grootste deel van de doorlooptijd', 'Een streeftijd uit de procedure hoort onder het vakje'],
        ['Times from the manager’s memory are good enough', 'You average the %C&A instead of multiplying', 'Process time is the biggest part of the lead time', 'A target time from the procedure goes under the box'],
      ),
      3: L(
        ['Kiezen tussen SIPOC, swimlane-kaart en waardestroomkaart, en tussen deur tot deur en end to end.', 'Aanvraagfamilies vergelijken op volume maal doorlooptijd.'],
        ['Choose between SIPOC, swimlane map and value stream map, and between door to door and end to end.', 'Compare request families by volume times lead time.'],
        ['Eén kaart van alles laat het meeste zien', 'De zwaarste kaart is altijd de beste', 'Een stap van een externe partij laat je weg omdat je hem niet bezit', 'Systeemdata vervangt getimede items'],
        ['One map of everything shows the most', 'The heaviest map is the best one', 'A step of an outside party is left off because you do not own it', 'System data replaces timed items'],
      ),
      4: L(
        ['Bepalen wie de kaart in welke volgorde ziet en wat je met een betwiste kaart doet.', 'Een handtekening bij de tollgate duiden als akkoord op het startpunt.'],
        ['Decide who sees the map in which order and what to do with a disputed map.', 'Read a tollgate signature as agreement on the starting point.'],
        ['De sponsor moet de kaart als eerste zien, want de sponsor beslist', 'Een betwiste wachttijd haal je uit de kaart', 'Een gedetailleerdere kaart is altijd veiliger', 'De handtekening betekent dat de verbeteringen zijn goedgekeurd'],
        ['The sponsor must see the map first, because the sponsor decides', 'A disputed wait is taken off the map', 'A more detailed map is always safer', 'The signature means the improvements are approved'],
      ),
    },
    baseline: {
      1: L(
        ['Projectmaat, nulmeting, operationele definitie en meetperiode uit elkaar halen.', 'Uitleggen dat de nulmeting op dezelfde manier wordt gemeten als het eindresultaat.'],
        ['Tell project metric, baseline, operational definition and measuring period apart.', 'Explain that the baseline is measured the same way as the end result.'],
        ['De maat kies je pas na de eerste veranderingen', 'Een schatting van de proceseigenaar is een nulmeting', 'Een nulmeting is één goede of slechte week', 'Een gevoel van klanten is een operationele definitie'],
        ['You choose the metric after the first changes', 'An estimate from the process owner is a baseline', 'A baseline is one good or bad week', 'A feeling of customers is an operational definition'],
      ),
      2: L(
        ['Een dataverzamelplan met definitie, bron, verzamelaar, duur en aantal opstellen.', 'Kiezen tussen systeemdata en de hand, hoe lang en hoeveel (20 tot 30 punten, zeldzame fouten veel meer) en het plan eerst testen.'],
        ['Write a data collection plan with definition, source, collector, duration and number.', 'Choose between system data and the hand, how long and how many (20 to 30 points, rare defects far more) and test the plan first.'],
        ['Uitsplitsingen kun je in Analyse uit het systeem halen', 'Bij te weinig records verlaag je de eis', 'Het plan hoeft niet getest te worden als de sponsor tekent', 'Meer maanden systeemdata zijn altijd beter dan tien gecontroleerde items'],
        ['Splits can be taken from the system in Analyse', 'With too few records you lower the demand', 'The plan need not be tested if the sponsor signs', 'More months of system data are always better than ten checked items'],
      ),
      3: L(
        ['De huidige situatie die je niet mag verliezen meten voordat het oude systeem uitgaat.', 'Er acceptatiecriteria van maken met getal, bron en meter, en zeggen wanneer de lijst door de fasepoort komt.'],
        ['Measure the current state you must not lose before the old system goes off.', 'Turn it into acceptance criteria with number, source and measurer, and say when the list passes the tollgate.'],
        ['Een opleverproject heeft geen Measure nodig', 'Het nieuwe systeem levert straks alle vergelijkingscijfers zelf', 'Een criterium is een lager getal dan nu, zodat het project winst toont', 'Wat niet te meten is, hoort niet bij de fasepoort'],
        ['A delivery project needs no Measure', 'The new system will supply all the comparison figures itself', 'A criterion is a lower number than now, so that the project shows a gain', 'What cannot be measured does not belong at the tollgate'],
      ),
      4: L(
        ['De ondernemingsraad, dataminimalisatie en het waarnemingseffect wegen bij het meten van mensenwerk.', 'Beoordelen of de nulmeting stabiel en goed genoeg is en haar op één pagina vastleggen met handtekeningen.'],
        ['Weigh the works council, data minimisation and the observer effect when measuring people’s work.', 'Judge whether the baseline is stable and good enough and put it on one page with signatures.'],
        ['Toestemming van een planner vervangt instemming van de ondernemingsraad', 'Gegevens per persoon zijn altijd het nauwkeurigst', 'Een bekeken week toont wat mogelijk is en is dus de nulmeting', 'De ondernemingsraad hoor je pas bij de resultaten'],
        ['Permission from a planner replaces consent of the works council', 'Data per person are always the most accurate', 'A watched week shows what is possible and so is the baseline', 'The works council is heard only at the results'],
      ),
    },
    flow: {
      1: L(
        ['Doorlooptijd, bewerkingstijd, onderhanden werk, throughput en first pass yield onderscheiden.', 'Een first pass yield uitrekenen.'],
        ['Tell lead time, process time, work in progress, throughput and first pass yield apart.', 'Work out a first pass yield.'],
        ['Onderhanden werk is wat per periode klaar komt', 'Een snellere medewerker verkort de doorlooptijd sterk', 'Doorlooptijd telt het wachten niet mee', 'Takttijd is de tijd die de medewerker aan een item werkt'],
        ['Work in progress is what is finished per period', 'A faster worker shortens the lead time a lot', 'Lead time does not count the waiting', 'Takt time is the time the worker spends on an item'],
      ),
      2: L(
        ['De wet van Little, procesefficiëntie en ketenrendement uitrekenen.', 'Uitleggen wat elk getal de sponsor zegt.'],
        ['Calculate Little’s law, process cycle efficiency and rolled throughput yield.', 'Explain what each number tells the sponsor.'],
        ['Het rendement van stappen middel je', 'Een grotere stapel verkort de doorlooptijd', 'Procesefficiëntie is het aandeel items dat goed doorkomt', 'De wet van Little geldt voor één aanvraag'],
        ['You average the yields of steps', 'A bigger pile shortens the lead time', 'Process cycle efficiency is the share of items that pass right', 'Little’s law holds for one request'],
      ),
      3: L(
        ['De hoofdmaat aan de klanteis koppelen en tegenmaten kiezen.', 'Een percentiel naast het gemiddelde rapporteren en de positie uitrekenen.'],
        ['Tie the primary metric to the customer requirement and choose balancing measures.', 'Report a percentile next to the average and work out the position.'],
        ['Een tweede hoofdmaat maakt het doel scherper', 'Het gemiddelde laat zien of je binnen de belofte blijft', 'Een tegenmaat is een extra procesmaat voor elke stap', 'De maat van de klant vervang je stilzwijgend door je eigen maat'],
        ['A second primary metric sharpens the goal', 'The average shows whether you stay within the promise', 'A balancing measure is an extra process measure for each step', 'You quietly replace the client’s measure by your own'],
      ),
      4: L(
        ['Een flowwinst omzetten in eenmalige vrijval en jaarlijkse kapitaalkosten.', 'Vooraf met de controller afspreken wat als besparing telt en welke KPI’s botsen.'],
        ['Turn a flow gain into a one-off release and a yearly capital cost.', 'Agree up front with the controller what counts as a saving and which KPIs clash.'],
        ['Vrijgekomen voorraad is een jaarlijkse besparing', 'De sponsor beslist alleen wat als besparing telt', 'Een KPI die botst lost de sponsor op door in te grijpen', 'Het gemiddelde van de doorlooptijd is de klantbelofte'],
        ['Released stock is a yearly saving', 'The sponsor alone decides what counts as a saving', 'A clashing KPI is solved by the sponsor overruling it', 'The average lead time is the customer promise'],
      ),
    },
    trust: {
      1: L(
        ['Manieren herkennen waarop data liegen en de terugvolgcontrole van tien records uitvoeren.'],
        ['Recognise the ways data lie and run the ten-record trace-back.'],
        ['Een systeem liegt niet', 'De hoogste en laagste waarden weghalen is de eerste controle', 'Fouten die één kant op wijzen noteer je als toeval', 'Een redencode bovenaan de lijst is vooral betrouwbaar'],
        ['A system does not lie', 'Removing the highest and lowest values is the first check', 'Errors that lean one way are noted as chance', 'A reason code at the top of the list is mostly reliable'],
      ),
      2: L(
        ['De overeenstemming tussen twee mensen uitrekenen en de stappen van de controle op volgorde zetten.', 'Uitleggen waarom lage overeenstemming de analyse bedreigt.'],
        ['Work out the agreement between two people and order the steps of the check.', 'Explain why low agreement threatens the analysis.'],
        ['Bij lage overeenstemming neem je de code van de ervaren persoon', 'Een grotere steekproef verhoogt de overeenstemming', 'Overeenstemming meet je met een gauge R&R', 'Mensen die afwijken moeten worden vervangen'],
        ['With low agreement you take the code of the experienced person', 'A bigger sample raises the agreement', 'You measure agreement with a gauge R&R', 'People who deviate must be replaced'],
      ),
      3: L(
        ['De nulmeting uitdrukken als percentage binnen de eis, DPMO en sigmaniveau.', 'De onzekerheid van een kleine steekproef benoemen.'],
        ['Express the baseline as a percentage within the requirement, DPMO and sigma level.', 'State the uncertainty of a small sample.'],
        ['Een sigmaniveau kun je voor elke dataset uitrekenen', 'Cpk past bij een doorlooptijd met een lange staart', 'Een sigmaniveau met twee decimalen is nauwkeurig', 'Een percentage is te simpel voor de directie'],
        ['A sigma level can be computed for any data set', 'Cpk fits a lead time with a long tail', 'A sigma level with two decimals is precise', 'A percentage is too simple for the board'],
      ),
      4: L(
        ['Een claim van een ander testen met definitie, bron en een steekproef.', 'Afwegen of een meetsysteemanalyse haar kosten waard is en een audit trail bijhouden.'],
        ['Test a claim of another party with definition, source and a sample.', 'Weigh whether a measurement system study is worth its cost and keep an audit trail.'],
        ['Een officieel getal van een partner gebruik je ongetoetst', 'Een afwijkend getal betekent dat de partner liegt', 'Een kalibratie bewijst dat de meter dit onderdeel goed meet', 'Een audit trail bewijst dat de nulmeting klopt'],
        ['An official number from a partner is used untested', 'A deviating number means the partner lies', 'A calibration proves the gauge measures this part well', 'An audit trail proves the baseline is right'],
      ),
    },
  },
};
