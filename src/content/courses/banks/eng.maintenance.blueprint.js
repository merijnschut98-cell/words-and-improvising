// Blueprint eng.maintenance: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.maintenance',
  topics: {
    strategy: {
      1: L(
        ['Per object een strategie kiezen op wat een storing kost, en niet één regel over alles leggen.'],
        ['Choose a strategy per asset by what its failure costs, and not lay one rule over everything.'],
        ['Denken dat vaker onderhouden altijd minder storingen geeft.', 'Alle objecten dezelfde strategie geven om het eenvoudig te houden.', 'Sensoren of monitoring zien als automatische verbetering voor elk object.'],
        ['Thinking that servicing more often always gives fewer failures.', 'Giving every asset the same strategy to keep things simple.', 'Seeing sensors or monitoring as an automatic upgrade for every asset.'],
      ),
      2: L(
        ['Uit leeftijden bij uitval het faalpatroon lezen en afleiden of een vast vervangingsinterval zin heeft.'],
        ['Read the failure pattern from the ages at failure and judge whether a fixed replacement interval makes sense.'],
        ['Denken dat de meeste onderdelen slijten met de leeftijd en dat vervangen op tijd dus altijd helpt.', 'Een cluster uitvallen vlak na onderhoud aan het monteerwerk of de technici wijten in plaats van aan het patroon.', 'Te snel concluderen dat te weinig gegevens betekent dat er niets te zeggen valt.'],
        ['Thinking most parts wear out with age so that replacing on time always helps.', 'Blaming the fitting work or the technicians for a cluster of failures after service instead of reading the pattern.', 'Concluding too fast that too little data means nothing can be said.'],
      ),
      3: L(
        ['Het P-F-interval gebruiken om een inspectie-interval en een methode te kiezen, en weten onder welke omstandigheden een meting iets bewijst.'],
        ['Use the P-F interval to choose an inspection interval and a method, and know under which conditions a measurement proves anything.'],
        ['Een rondje waarbij nog nooit een storing is gemist zien als bewijs dat het interval goed is.', 'Een scan onder lage belasting als bewijs van een gezonde verbinding lezen.', 'Een meting met meer meetpunten of een strenger actieniveau het venster breder laten maken.'],
        ['Seeing a route that has never missed a failure as proof that the interval is right.', 'Reading a scan under low load as proof of a healthy connection.', 'Thinking more measuring points or a stricter action level widen the warning window.'],
      ),
      4: L(
        ['Een PM-plan taak voor taak beoordelen: behouden, aanpassen of schrappen, en wat daarbij nooit zomaar kan.'],
        ['Review a PM plan task by task: keep, change or delete, and what can never simply go.'],
        ['Een taak die niets vindt direct schrappen, ook als het een beveiligingstest is.', 'Alles houden omdat te veel PM nooit tot verwijten leidt.', 'Alle taken tegelijk aanpassen zodat het effect snel zichtbaar is.'],
        ['Deleting a task at once because it finds nothing, even when it is a protective-device test.', 'Keeping everything because doing too much PM never leads to blame.', 'Changing all tasks at once so that the effect shows quickly.'],
      ),
    },
    tpm: {
      1: L(
        ['Begrijpen hoe autonoom onderhoud werkt als een lus van melden en oplossen, en OEE kritisch lezen.'],
        ['Understand autonomous maintenance as a loop of reporting and fixing, and read OEE critically.'],
        ['Labels zien als iets wat alleen operators zelf oplossen of wat kan wachten tot een stop.', 'Een hoog OEE-getal zonder vragen naar de telwijze accepteren.', 'Denken dat TPM vooral extra werk voor operators is.'],
        ['Seeing tags as something only operators fix or something that can wait for a stop.', 'Accepting a high OEE figure without asking how it was counted.', 'Thinking TPM is mainly extra work for operators.'],
      ),
      2: L(
        ['Een CILT-standaard beoordelen op haalbaarheid, smeerpraktijk en wat ze oplevert.'],
        ['Judge a CILT standard on feasibility, lubrication practice and what it delivers.'],
        ['Meer smeren zien als veiliger voor een lager.', 'Een lange ronde oplossen met toezicht, of door punten naar technici te schuiven.', 'Afgevinkte of getekende formulieren zien als bewijs dat de standaard werkt.'],
        ['Seeing more grease as safer for a bearing.', 'Fixing a long round with supervision or by moving points to technicians.', 'Seeing ticked or signed forms as proof that the standard works.'],
      ),
      3: L(
        ['Voortgang in de zeven AM-stappen beoordelen met labels, schoonmaaktijd en een stapaudit.'],
        ['Judge progress through the seven AM steps with tags, cleaning time and a step audit.'],
        ['Veel lekkagelabels zien als goed nieuws in plaats van een signaal dat de bron niet is aangepakt.', 'Een brandschone machine op auditdag als bewijs van stap 2 zien.', 'Meer schoonmaken zien als vooruitgang in plaats van minder schoonmaaktijd.'],
        ['Seeing many leak tags as good news and not as a sign that the source was not fixed.', 'Taking a spotless machine on audit day as proof of step 2.', 'Seeing more cleaning as progress instead of less cleaning time.'],
      ),
      4: L(
        ['Een TPM-programma richten op verliezen in uren en euro’s en vroeg inbrengen wat nieuwe machines moeten kunnen.'],
        ['Direct a TPM programme at losses in hours and euros and bring in early what new machines must allow.'],
        ['Verliezen kiezen op het aantal uren zonder te kijken wat ze echt kosten.', 'Aannemen dat TPM altijd met storingen moet beginnen.', 'Aanpassingen aan een nieuwe machine uitstellen tot na installatie.'],
        ['Choosing losses by hours without looking at what they really cost.', 'Assuming TPM must always start with breakdowns.', 'Postponing changes to a new machine until after installation.'],
      ),
    },
    planning: {
      1: L(
        ['De onderdelen van een CMMS en de backlog goed lezen.'],
        ['Read the parts of a CMMS and the backlog correctly.'],
        ['Een lage backlog altijd zien als bewijs van een goede organisatie.', 'Het assetregister, de historie en de plannen door elkaar halen.', 'Denken dat een backlog los van PM-compliance gelezen kan worden.'],
        ['Always seeing a low backlog as proof of a good organisation.', 'Mixing up the asset register, the history and the plans.', 'Thinking a backlog can be read without PM compliance.'],
      ),
      2: L(
        ['Planning en schedule compliance gebruiken om uren te vullen en spoedwerk te verwerken.'],
        ['Use planning and schedule compliance to fill the hours and absorb urgent work.'],
        ['Minder inplannen om een hoge compliance te halen.', 'Een extra monteur of rustige ploeg zien als vervanging voor voorbereiding.', 'Spoedwerk bovenop een volle planning laten komen zonder iets te verdringen.'],
        ['Loading less to reach a high compliance.', 'Seeing an extra technician or a quiet shift as a substitute for preparation.', 'Letting urgent work land on top of a full schedule without displacing anything.'],
      ),
      3: L(
        ['Voorraadnauwkeurigheid, servicegraad en de keuze tussen een open en gesloten magazijn beoordelen.'],
        ['Judge inventory accuracy, service level and the choice between an open and a closed store.'],
        ['Een leeg schap met voorraad in het systeem toeschrijven aan te vaak tellen of een verkeerd doel.', 'Een open of gesloten magazijn zien als de enige oplossing voor nauwkeurigheid.', 'Verborgen voorraden zien als een kwestie van discipline in plaats van wantrouwen.'],
        ['Blaming a stock shortage on counting too often or on the wrong target.', 'Seeing an open or closed store as the only solution for accuracy.', 'Seeing hidden stashes as a matter of discipline instead of mistrust.'],
      ),
      4: L(
        ['Een stilstand beheersen met het kritieke pad, scope en een risicogebaseerd interval.'],
        ['Control a shutdown with the critical path, scope and a risk-based interval.'],
        ['Denken dat elke vertraging de herstart verschuift, of dat vertragingen optellen.', 'Speling van de ene klus gebruiken om een andere keten op te vangen.', 'Intervallen blind oprekken of uit gewoonte vasthouden.'],
        ['Thinking every delay moves the restart, or that delays add up.', 'Using the float of one job to absorb a delay on another chain.', 'Stretching intervals blindly or keeping them out of habit.'],
      ),
    },
    measure: {
      1: L(
        ['MTBF, MTTR en beschikbaarheid gebruiken om te zien waar een verbetering werkt, en weten wat een hoge beschikbaarheid verbergt.'],
        ['Use MTBF, MTTR and availability to see where an improvement works, and know what a high availability can hide.'],
        ['Denken dat een hoge beschikbaarheid betekent dat een machine zelden stopt.', 'MTTR en MTBF door elkaar halen.', 'Beschikbaarheid zien als een maat voor alleen gepland onderhoud.'],
        ['Thinking that high availability means a machine rarely stops.', 'Mixing up MTTR and MTBF.', 'Seeing availability as a measure of planned maintenance only.'],
      ),
      2: L(
        ['Uren indelen naar soort werk en gepland tegenover ongepland, en een multimomentopname gebruiken.'],
        ['Split hours by type of work and planned against unplanned, and use a work sampling study.'],
        ['Een geplande klus zien als gepland zonder te kijken naar voorbereiding.', 'Het gepland-aandeel negeren omdat alleen spoedwerk telt.', 'Wrench time per persoon sturen of een studie in het geheim herhalen.'],
        ['Taking a job as planned without looking at its preparation.', 'Ignoring the planned share because only urgent work counts.', 'Steering wrench time per person or repeating a study in secret.'],
      ),
      3: L(
        ['Een KPI-set lezen met een vertraging, een vaste definitie en terechte bezwaren tegen een enkelvoudige telling.'],
        ['Read a KPI set with a time lag, a fixed definition and valid objections to a single count.'],
        ['Concluderen dat een programma niet werkt omdat het resultaat achterloopt op de voorlopende indicator.', 'Een sprong in een KPI na een nieuwe definitie als prestatie lezen.', 'Een telling van gesloten werkorders zien als een goede hoofd-KPI.'],
        ['Concluding a programme does not work because the result lags the leading indicator.', 'Reading a jump in a KPI after a new definition as performance.', 'Seeing a count of closed work orders as a good main KPI.'],
      ),
      4: L(
        ['Kosten vergelijken en een businesscase opbouwen waarin alleen echt verloren marge meetelt.'],
        ['Compare costs and build a business case in which only truly lost margin counts.'],
        ['Een kostenpercentage van een andere fabriek als oordeel nemen.', 'Gemiste marge ook tellen waar de output niet echt verloren gaat.', 'Kosten bezuinigen zonder te kijken welke taken stoppen.'],
        ['Taking another plant’s cost percentage as a verdict.', 'Counting lost margin where the output is not really lost.', 'Cutting cost without looking at which tasks stop.'],
      ),
    },
  },
};
