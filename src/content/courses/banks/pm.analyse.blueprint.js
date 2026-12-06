// Blueprint pm.analyse: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: Analyse is the third phase; its phase product is a verified cause list and a pareto, with a business case updated for the Analyse tollgate.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.analyse',
  topics: {
    cause: {
      1: L(
        ['Mogelijke, waarschijnlijke en aangetoonde oorzaak uit elkaar halen en de grondoorzaak benoemen.', 'Het visgraatdiagram en 5 keer waarom kunnen plaatsen.'],
        ['Tell possible, likely and verified cause apart and name the root cause.', 'Place the fishbone diagram and the 5 why.'],
        ['Een idee uit de brainstorm is al een oorzaak', 'De tegenmaatregel hoort bij Analyse', 'Een visgraat bewijst welke oorzaak telt', 'De eerste why geeft de grondoorzaak'],
        ['An idea from the brainstorm is already a cause', 'The countermeasure belongs to Analyse', 'A fishbone proves which cause counts', 'The first why gives the root cause'],
      ),
      2: L(
        ['Oorzaken scoren in een oorzaak-gevolgmatrix en rekenen met score maal gewicht.', 'Kiezen tussen indammen, snelle fix en grondoorzaak.'],
        ['Score causes in a cause-and-effect matrix and compute score times weight.', 'Choose between containment, quick fix and root cause.'],
        ['De matrix bewijst de oorzaak', 'Elke fout verdient een volledig onderzoek', 'De hoogste stem in de groep bepaalt de score', 'Een snelle fix is slordig'],
        ['The matrix proves the cause', 'Every error deserves a full study', 'The loudest voice in the group sets the score', 'A quick fix is sloppy'],
      ),
      3: L(
        ['Bij een opleverproject risico’s, afhankelijkheden en fit-gap analyseren in plaats van een grondoorzaak.', 'Weten wat de fasepoort dan vraagt.'],
        ['In a delivery project analyse risks, dependencies and fit-gap instead of a root cause.', 'Know what the tollgate then asks.'],
        ['Bij opleveren sla je Analyse over', 'Een volledige oorzaakanalyse van het oude systeem is altijd nodig', 'Het draaiboek hoort bij Analyse', 'Een risico zonder eigenaar is genoeg'],
        ['In delivery you skip Analyse', 'A full cause analysis of the old system is always needed', 'The schedule belongs to Analyse', 'A risk without an owner is enough'],
      ),
      4: L(
        ['Een oorzaak buiten je scope bij de sponsor brengen en menselijke fout niet als oorzaak accepteren.', 'Omgaan met meer dan één oorzaak en de grenzen van 5 keer waarom.'],
        ['Bring a cause outside your scope to the sponsor and refuse human error as a cause.', 'Handle more than one cause and the limits of 5 why.'],
        ['Menselijke fout is een grondoorzaak', 'Je laat een oorzaak buiten het rapport als ze buiten je scope valt', 'Eerst de sponsor, dan de eigenaar', 'Er is altijd precies één grondoorzaak'],
        ['Human error is a root cause', 'You leave a cause out of the report if it is outside your scope', 'First the sponsor, then the owner', 'There is always exactly one root cause'],
      ),
    },
    pareto: {
      1: L(
        ['Een paretodiagram lezen: staven, opgetelde lijn en de vitale weinigen.', 'De 80/20-regel als vuistregel plaatsen.'],
        ['Read a pareto chart: bars, cumulative line and the vital few.', 'Place the 80/20 rule as a rule of thumb.'],
        ['De lijn toont het gemiddelde', 'De 80/20-regel is een wet', 'De staven staan op volgorde van het proces', 'De kleinste staaf is het minst belangrijk'],
        ['The line shows the average', 'The 80/20 rule is a law', 'The bars follow the order of the process', 'The smallest bar is the least important'],
      ),
      2: L(
        ['Zelf een pareto bouwen: categorieën, tellen, sorteren, optellen.', 'De grootste staaf uitsplitsen naar een factor.'],
        ['Build a pareto yourself: categories, counting, sorting, adding up.', 'Split the largest bar by a factor.'],
        ['De categorieën bedenk je achteraf', 'Overig staat op volgorde van grootte', 'Uitsplitsen doe je op alle staven tegelijk', 'Vrije tekst tel je woord voor woord'],
        ['You invent the categories afterwards', 'Other is placed by size', 'You split all bars at once', 'Free text is counted word by word'],
      ),
      3: L(
        ['Kiezen waarop je telt: aantal, kosten of tijd, en binnen de bovenste staaf kijken.', 'Een grote overig-staaf en een vlak diagram duiden.'],
        ['Choose what to count: number, cost or time, and look inside the top bar.', 'Read a large other bar and a flat chart.'],
        ['Aantal is altijd de objectiefste maat', 'Een grote overig-staaf is geen probleem', 'Bij een vlak diagram pak je alle staven aan', 'De staaf met de meeste uren is ook de meeste fouten'],
        ['Count is always the most objective measure', 'A large other bar is no problem', 'With a flat chart you tackle all bars', 'The bar with the most hours is also the most errors'],
      ),
      4: L(
        ['De scope bij de fasepoort versmallen op grond van de pareto en het doel toetsen.', 'Een staaf noemen zonder een afdeling aan te wijzen.'],
        ['Narrow the scope at the tollgate based on the pareto and check the goal.', 'Name a bar without singling out a department.'],
        ['Het doel blijft altijd staan', 'Een vlakke pareto vraagt zes aparte plannen', 'De afdeling met de grootste staaf is de schuldige', 'Herscopen is een teken van falen'],
        ['The goal always stays', 'A flat pareto calls for six separate plans', 'The department with the largest bar is the culprit', 'Rescoping is a sign of failure'],
      ),
    },
    verify: {
      1: L(
        ['Een oorzaak als hypothese behandelen en feit, theorie en open vraag scheiden.', 'Een drietal hypothesen vergelijken.'],
        ['Treat a cause as a hypothesis and separate fact, theory and open question.', 'Compare three hypotheses.'],
        ['Een vaak herhaalde theorie is een feit', 'Een hypothese is een gok zonder waarde', 'Een open vraag verberg je', 'Eén hypothese is genoeg'],
        ['A theory repeated often is a fact', 'A hypothesis is a worthless guess', 'You hide an open question', 'One hypothesis is enough'],
      ),
      2: L(
        ['Groepen naast elkaar zetten, een spreidingsdiagram lezen en voor en na op een run chart vergelijken.', 'Weten wat zo’n patroon wel en niet bewijst.'],
        ['Put groups side by side, read a scatter plot and compare before and after on a run chart.', 'Know what such a pattern does and does not prove.'],
        ['Een verband bewijst een oorzaak', 'Aantallen vergelijk je zonder te delen', 'De mediaan kies je na de verandering', 'Een dalende wolk is een positief verband'],
        ['A relation proves a cause', 'You compare counts without dividing', 'You choose the median after the change', 'A falling cloud is a positive relation'],
      ),
      3: L(
        ['Een derde factor, te weinig punten en gekozen weken herkennen.', 'De sterkste toets kiezen en weten wanneer je een statisticus haalt.'],
        ['Spot a third factor, too few points and picked weeks.', 'Choose the strongest test and know when to call a statistician.'],
        ['Een p-waarde bewijst de oorzaak', 'Een vraag aan de planners is een toets', 'Samen stijgen betekent dat de een de ander veroorzaakt', 'Een jaar wachten is de beste proef'],
        ['A p-value proves the cause', 'A question to the planners is a test', 'Rising together means one causes the other', 'Waiting a year is the best test'],
      ),
      4: L(
        ['De bewijslast laten passen bij de kosten van het besluit en onzekerheid eerlijk tonen.', 'Een analyse bij de fasepoort verdedigen tegenover een mening.'],
        ['Match the burden of proof to the cost of the decision and show uncertainty honestly.', 'Defend an analysis at the tollgate against an opinion.'],
        ['Altijd zoveel mogelijk bewijs', 'Onzekerheid verberg je voor de sponsor', 'Schijnprecisie klinkt overtuigend en is dus goed', 'De best betaalde in de zaal heeft gelijk'],
        ['Always as much proof as possible', 'You hide uncertainty from the sponsor', 'False precision sounds convincing and is therefore good', 'The highest paid in the room is right'],
      ),
    },
    flow: {
      1: L(
        ['Stappen indelen in waarde toevoegend, noodzakelijk en verspilling en het aandeel waarde toevoegende tijd uitrekenen.', 'Weten dat een controle om fouten verspilling is.'],
        ['Sort steps into value-adding, necessary and waste and compute the value-adding share of time.', 'Know that a check because of errors is waste.'],
        ['Een controle voegt waarde toe voor de klant', 'Noodzakelijk betekent waarde toevoegend', 'Waarde toevoegende tijd is het grootste deel van de doorlooptijd', 'Wat wettelijk vereist is, is verspilling'],
        ['A check adds value for the customer', 'Necessary means value-adding', 'Value-adding time is the largest part of lead time', 'What is required by law is waste'],
      ),
      2: L(
        ['De wachttijden rangschikken en het effect van batchen uitrekenen.', 'Weten dat een limiet op werk in uitvoering alleen de wachttijd verplaatst.'],
        ['Rank the waits and compute the effect of batching.', 'Know that a cap on work in progress only moves the wait.'],
        ['Een limiet op het werk in uitvoering verkort de doorlooptijd', 'Wachten komt altijd door te weinig mensen', 'Een batch is efficiënter en dus beter', 'De bewerkingstijd bepaalt de wachttijd'],
        ['A cap on work in progress shortens the lead time', 'Waiting always comes from too few people', 'A batch is more efficient and therefore better', 'The process time determines the wait'],
      ),
      3: L(
        ['De bezetting uitrekenen en zien waarom wachten boven 80 tot 85% snel groeit.', 'Kiezen tussen verhogen, verspilling wegnemen en variatie verlagen.'],
        ['Compute the utilisation and see why waiting grows fast above 80 to 85%.', 'Choose between lifting, removing waste and reducing variation.'],
        ['Een bezetting van 100% is efficiënt', 'Een stap voor de bottleneck versnellen helpt', 'Een bottleneck die één expert is los je op met een training', 'Wachten groeit lineair met de bezetting'],
        ['A utilisation of 100% is efficient', 'Speeding up a step before the constraint helps', 'A constraint that is one expert is solved with training', 'Waiting grows linearly with utilisation'],
      ),
      4: L(
        ['Kiezen wat Improve aanpakt: lokaal of de hele stroom, weinig grote of veel kleine stappen.', 'De businesscase bijwerken en wat ruimte in capaciteit kost.'],
        ['Choose what Improve tackles: local or the whole stream, a few big or many small moves.', 'Update the business case and what slack in capacity costs.'],
        ['Elke verbetering is goed voor het geheel', 'Ruimte in capaciteit is verspilling', 'De proef start vóór de fasepoort', 'De businesscase blijft staan zoals bij Define'],
        ['Every improvement is good for the whole', 'Slack in capacity is waste', 'The pilot starts before the tollgate', 'The business case stays as it was at Define'],
      ),
    },
  },
};
