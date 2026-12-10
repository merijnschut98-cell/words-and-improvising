// Blueprint eng.reliability: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.reliability',
  topics: {
    failure: {
      1: L(
        ["Uit het faalmechanisme afleiden of een storing een waarschuwing geeft en van de leeftijd afhangt, en de taak daarop kiezen.","Faalwijze, faalmechanisme en grondoorzaak uit elkaar houden."],
        ["Derive from the failure mechanism whether a failure warns and depends on age, and choose the task on that.","Keep failure mode, failure mechanism and root cause apart."],
        ["Denken dat een leeftijdsgebonden vervangtaak voor elke storing past.","Een plotselinge overbelasting willen opsporen met een meting op een vast interval.","Een grondoorzaak als mechanisme opvatten, of het eindverschijnsel als oorzaak.","Alle storingen over één kam scheren zodat één regel voor alle onderdelen geldt."],
        ["Thinking an age-based replacement task suits every failure.","Trying to find a sudden overload with a measurement at a fixed interval.","Taking a root cause for a mechanism, or the end symptom for a cause.","Treating all failures alike so that one rule covers every part."],
      ),
      2: L(
        ["Uit beta en de breedte van de spreiding afleiden of een vast vervangschema zin heeft, en een Weibull-dataset zorgvuldig opbouwen."],
        ["Judge from beta and the width of the spread whether a fixed replacement schedule makes sense, and build a Weibull data set with care."],
        ["Denken dat elke bèta boven 1 een vast schema rechtvaardigt, ongeacht de spreiding.","Uit dezelfde èta dezelfde winst van een schema afleiden.","Niet-uitgevallen units weglaten of faalwijzen mengen.","Een vorm vertrouwen die op een handvol storingen rust."],
        ["Thinking any beta above 1 justifies a fixed schedule, whatever the spread.","Reading the same gain from a schedule out of the same eta.","Leaving out units that did not fail, or mixing failure modes.","Trusting a shape that rests on a handful of failures."],
      ),
      3: L(
        ["Bewijs bewaren, de drie niveaus van oorzaak onderscheiden en nagaan of een analyse echt de storing stopte."],
        ["Preserve evidence, tell the three levels of root apart and check whether an analysis really stopped the failure."],
        ["Een defect onderdeel repareren of schoonmaken voordat het is onderzocht, om snel te herstarten.","Een latente oorzaak aanzien voor een menselijke fout of voor schade in het onderdeel.","Gesloten acties als bewijs zien dat de storing weg is.","Het succes meten aan één asset in plaats van aan vergelijkbare assets."],
        ["Repairing or cleaning a failed part before it is examined, to restart quickly.","Mistaking a latent root for a human error or for damage in the part.","Taking closed actions as proof that the failure is gone.","Measuring success on one asset instead of on similar assets."],
      ),
      4: L(
        ["Weibull-uitkomsten kunnen vertalen naar een B-levensduur voor garantie of vervanging en de juiste methode kiezen voor onderdeel of systeem."],
        ["Translate Weibull results into a B-life for warranty or replacement and choose the right method for a part or a system."],
        ["Èta zien als de typische of mediane levensduur.","Een Weibull-plot gebruiken om een trend in een repareerbaar systeem te beoordelen.","Een knik of buiging in de plot negeren en toch één rechte lijn fitten.","Een schijnbaar precieze vorm tonen zonder interval, uit weinig storingen."],
        ["Seeing eta as the typical or median life.","Using a Weibull plot to judge a trend in a repairable system.","Ignoring a kink or bend in the plot and fitting one straight line anyway.","Showing a seemingly precise shape without an interval, from few failures."],
      ),
    },
    risk: {
      1: L(
        ["Kritikaliteit zien als gevolg gecombineerd met kans, vanuit het proces, en de ranking actueel houden."],
        ["See criticality as consequence combined with likelihood, from the process, and keep the ranking current."],
        ["Alleen naar storingsfrequentie kijken.","Een ranking als eenmalig beschouwen terwijl de lijn verandert.","Alle assets hetzelfde behandelen omdat storing storing is.","Reservedelen en bewaking alleen voor machines die vaak uitvallen."],
        ["Looking at failure frequency alone.","Treating a ranking as a one-off while the line changes.","Treating all assets alike because a failure is a failure.","Keeping spares and monitoring for machines that fail often."],
      ),
      2: L(
        ["Een FMECA zo opbouwen dat effecten, ernst en context kloppen, en weten hoe je een extreme ernst niet laat wegvallen."],
        ["Build an FMECA with effects, severity and context that are right, and know how to keep an extreme severity from vanishing."],
        ["Faalwijze, mechanisme, effect en taak door elkaar halen.","Blind op de RPN-volgorde varen.","Scores opkloppen om hoger in de lijst te komen.","Een document van een andere site overnemen zonder de bedrijfsomstandigheden te toetsen."],
        ["Mixing up failure mode, mechanism, effect and task.","Following the RPN order blindly.","Inflating scores to climb the list.","Adopting a document from another site without testing the operating context."],
      ),
      3: L(
        ["Redundantie beoordelen op gemeenschappelijke oorzaken in plaats van op het aantal units."],
        ["Judge redundancy on common causes rather than on the number of units."],
        ["Denken dat elke extra parallelle unit de onbeschikbaarheid met dezelfde factor verkleint.","Onafhankelijke slijtage aanzien voor een common cause.","Een extra unit zien als verlies of als nul winst zonder naar de gedeelde delen te kijken.","Een gedeelde voeding of gezamenlijk onderhoud niet als zwak punt herkennen."],
        ["Thinking each extra parallel unit cuts unavailability by the same factor.","Mistaking independent wear for a common cause.","Seeing an extra unit as a loss or as zero gain without looking at what is shared.","Not recognising a shared feed or joint servicing as a weak point."],
      ),
      4: L(
        ["Risico in euro’s inzetten als hulpmiddel bij besluiten, met oog voor veiligheidsgrenzen, de kwaliteit van de kansschatting en de volgorde van de stappen."],
        ["Use risk in euros as a decision aid, with an eye on safety limits, the quality of the probability estimate and the order of the steps."],
        ["Een veiligheidsrisico boven de grens laten afhangen van de business case.","Het waardekader bijstellen tot het antwoord past.","Een health index op leeftijd alleen laten rusten.","De kans en het gevolg verwarren of de jaarkosten vergeten."],
        ["Letting a safety risk above the limit depend on the business case.","Adjusting the value framework until the answer fits.","Letting a health index rest on age alone.","Confusing probability and consequence or forgetting the yearly cost."],
      ),
    },
    strategy: {
      1: L(
        ["Een functie met een getal beschrijven en weten wanneer iets een functionele storing is, een capaciteitsprobleem of binnen de eis valt."],
        ["Describe a function with a number and know when something is a functional failure, a capability problem or within the standard."],
        ["Alleen naar het draaien van de machine kijken om gefaald te bepalen.","De faalgrens door onderhoud alleen laten kiezen.","Een ontwerp- of capaciteitsprobleem proberen op te lossen met meer onderhoud.","Het lekken van een vloeistof niet als functionele storing zien."],
        ["Judging failure only by whether the machine runs.","Letting maintenance alone choose the failure level.","Trying to fix a design or capacity problem with more maintenance.","Not seeing a leak as a functional failure."],
      ),
      2: L(
        ["Verborgen storingen herkennen en een taak kiezen die past bij het signaal dat de storing vooraf geeft."],
        ["Recognise hidden failures and choose a task that fits the signal the failure gives beforehand."],
        ["Een zichtbare storing als verborgen zien of andersom.","Een vast vervangschema kiezen terwijl uitval willekeurig is.","Een controle op een veel te lang interval kiezen voor een korte waarschuwing.","Zeggen dat uitval op willekeurige leeftijd niet te voorspellen is, ook als er een signaal is."],
        ["Seeing a visible failure as hidden or the other way round.","Choosing a fixed replacement schedule when failure is random.","Choosing a check at a far too long interval for a short warning.","Saying failure at random ages cannot be predicted, even when there is a signal."],
      ),
      3: L(
        ["Een betrouwbaarheidsprogramma opbouwen met slimme eerste stappen, de juiste indicatoren en de keuze voor waar bewaking zin heeft."],
        ["Build a reliability programme with smart first steps, the right indicators and a sound choice of where monitoring makes sense."],
        ["Een achterlopende indicator te vroeg als bewijs van mislukking gebruiken.","Sensoren kopen voordat de basis klopt.","Bewaking inzetten waar geen waarschuwing te gebruiken is.","Denken dat dure smeermiddelen of scholing de smeerroutine vervangen."],
        ["Using a lagging indicator too early as proof of failure.","Buying sensors before the basics are right.","Using monitoring where no warning can be used.","Thinking expensive lubricants or training replace a lubrication routine."],
      ),
      4: L(
        ["Assetmanagement zien als besluiten met criteria en een spoor naar doelstellingen, ook bij aankoop."],
        ["See asset management as decisions with criteria and a trace back to objectives, including at purchase."],
        ["Een certificaat, goedkeuring of leeftijdsregel zien als bewijs dat het systeem werkt.","Op prijs kopen en onderhoudbaarheid en ondersteuning achteraf oplossen.","Garantie zien als vervanging van een goede keuze vooraf.","Elke afdeling haar eigen budget laten optimaliseren."],
        ["Seeing a certificate, an approval or an age rule as proof that the system works.","Buying on price and fixing maintainability and support afterwards.","Seeing a warranty as a replacement for a good choice up front.","Letting each department optimise its own budget."],
      ),
    },
    decide: {
      1: L(
        ["MTBF en faalkans juist lezen: vergelijkbare uren, uit het hele park, geen levensduur."],
        ["Read MTBF and failure rate correctly: comparable hours, from the whole fleet, not a lifetime."],
        ["Kalenderuren en draaiuren door elkaar halen.","De MTBF van één unit nemen in plaats van de draaitijd van het hele park.","Het hogere getal automatisch als betrouwbaarder zien.","Denken dat MTBF alleen geldt voor gerepareerde onderdelen."],
        ["Mixing calendar hours and running hours.","Taking the time of one unit instead of the running time of the whole fleet.","Automatically seeing the higher figure as more reliable.","Thinking MTBF applies only to repaired parts."],
      ),
      2: L(
        ["Zien waar de stilstand vandaan komt en welke maatregel de beschikbaarheid het meest verhoogt, en weten dat een percentage patroon verbergt."],
        ["See where downtime comes from and which measure raises availability most, and know that a percentage hides the pattern."],
        ["Alleen storingen willen voorkomen en het wachten vergeten.","Twee gelijke percentages als gelijke prestaties zien.","Inherente en operationele beschikbaarheid verwarren.","Denken dat korte stops minder pijn doen dan één lange."],
        ["Wanting only to prevent failures and forgetting the waiting.","Seeing two equal percentages as equal performance.","Confusing inherent and operational availability.","Thinking short stops hurt less than one long stop."],
      ),
      3: L(
        ["Een reservedeelbesluit nemen op verwachte tekortkosten, levertijd en praktische bruikbaarheid van het deel."],
        ["Decide on a spare on expected shortage cost, lead time and the practical usability of the part."],
        ["Een gedeelde reserve als automatische reden zien om de eigen te verkopen of juist te houden.","Aannemen dat een reserve in het magazijn bruikbaar is zonder te controleren of hij past.","Meer voorraad zien als oplossing voor een reserve die niet past.","Levertijd als bijzaak behandelen."],
        ["Seeing a shared spare as an automatic reason to sell your own or to keep it.","Assuming a spare in the store is usable without checking that it fits.","Seeing more stock as the answer to a spare that does not fit.","Treating lead time as a side issue."],
      ),
      4: L(
        ["Een levensduurkostenvergelijking correct opzetten: toekomstige kosten, rente, verzonken kosten en de echte prijs van stilstand."],
        ["Set up a life-cycle comparison correctly: future costs, discount rate, sunk cost and the real price of downtime."],
        ["Eerdere uitgaven laten meewegen in een vervangbesluit.","Denken dat een hogere rente beide opties gelijk raakt of de dure optie versterkt.","Gemiste marge tellen waar de productie wordt ingehaald.","Stilstand uit de case halen omdat het geen reparatiekost is."],
        ["Letting earlier spending weigh in a replacement decision.","Thinking a higher rate hits both options alike or strengthens the dear option.","Counting lost margin where the output is made up.","Removing downtime from the case because it is not a repair cost."],
      ),
    },
  },
};
