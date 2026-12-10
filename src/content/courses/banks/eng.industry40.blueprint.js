// Blueprint eng.industry40: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.industry40',
  topics: {
    quality: {
      1: L(
        ["Bij een nieuwe situatie zien welke datakwaliteitsdimensie geschaad wordt, en dat kwaliteit geschikt zijn voor het gebruik betekent."],
        ["See in a new situation which data quality dimension is broken, and that quality means fit for the use."],
        ["Een ingevulde tekst waar een getal hoort als onvolledig zien in plaats van ongeldig.","Dubbel opgeslagen records als inconsistent zien in plaats van als een probleem van uniciteit.","Denken dat data of goed of slecht zijn, los van het gebruik.","Tijdigheid verwarren met juistheid: een laat resultaat is niet fout, maar te laat."],
        ["Seeing text where a number belongs as incomplete rather than invalid.","Seeing records stored twice as inconsistent rather than a uniqueness problem.","Thinking data are good or bad regardless of the use.","Confusing timeliness with accuracy: a late result is not wrong, only too late."],
      ),
      2: L(
        ["Zien wat er nodig is om machinedata bruikbaar te maken: betekenis van signalen, context bij tagwaarden en een uitleesfrequentie die bij de stops past."],
        ["See what it takes to make machine data usable: the meaning of signals, context for tag values and a reading rate that suits the stops."],
        ["Denken dat een ouder protocol zoals Modbus niet automatisch uit te lezen is of een tweede gateway vraagt.","Een model op ruwe tags bouwen zonder order, product en partij erbij.","Een onjuiste klok of teller de schuld geven van stops die tussen twee uitlezingen vallen.","Eerst alles opschonen zien als antwoord op een vraag die om context vraagt."],
        ["Thinking an older protocol such as Modbus cannot be read automatically or needs a second gateway.","Building a model on raw tags without order, product and lot.","Blaming a wrong clock or counter for stops that fall between two readings.","Seeing cleaning everything first as the answer to a question that needs context."],
      ),
      3: L(
        ["Een te mooi of te slecht KPI-cijfer in het MES terugleiden tot stamdata en instellingen, en zien welke gegevens traceerbaarheid mogelijk maken."],
        ["Trace a KPI that looks too good or too bad in the MES back to master data and settings, and see which data make traceability possible."],
        ["Een OEE-sprong als echte verbetering aannemen omdat het MES het leidende systeem is.","Meer verplichte invoer van operators als oplossing zien voor onvolledige data.","Een eigen systeem bouwen of pauzeren als antwoord op een probleem van stamdata en terugkoppeling.","OEE-historie of redencodes als bron voor traceerbaarheid zien."],
        ["Accepting an OEE jump as a real improvement because the MES is the leading system.","Seeing more mandatory typing by operators as the fix for incomplete data.","Building own software or pausing as the answer to a problem of master data and feedback.","Seeing OEE history or reason codes as the source for traceability."],
      ),
      4: L(
        ["Een slagingspercentage dat zakt beheren als regel met eigenaar en oorzaak bij de bron, en stille fouten zoals een te klein volume herkennen."],
        ["Manage a falling pass rate as a rule with an owner and a cause at the source, and recognise silent failures such as a too-small volume."],
        ["Het rapport schoonmaken of de drempel verlagen zien als datakwaliteit managen.","Een versheids- of formaatcontrole zien als de controle voor een te klein aantal rijen.","Denken dat geldige waarden betekenen dat de lading in orde is.","Een regel zonder eigenaar zien als genoeg voor een scorekaart."],
        ["Seeing cleaning the report or lowering the threshold as managing data quality.","Seeing a freshness or format check as the check for a too-small number of rows.","Thinking valid values mean the load is fine.","Seeing a rule without an owner as enough for a scorecard."],
      ),
    },
    dashboards: {
      1: L(
        ["Bij een nieuwe vraag een weergave of indicator kiezen die past bij het doel van een dashboard: volgen, niet graven, en voorlopend waar je wilt sturen."],
        ["For a new question choose a display or indicator that fits the purpose of a dashboard: monitoring, not digging, and leading where you want to steer."],
        ["Een meter of 3D-grafiek als beste weergave van een trend tegen een doel zien.","Een uitkomstcijfer van de afgelopen maand voor een voorlopende indicator aanzien.","Detailinformatie op het eerste scherm of op een tweede scherm zetten in plaats van in een rapport.","Een tabel met rode cellen als even snel leesbaar als een lijn met doel."],
        ["Seeing a gauge or 3D chart as the best display of a trend against a target.","Taking a result figure of last month for a leading indicator.","Putting detail on the first screen or a second screen instead of in a report.","Seeing a table with red cells as just as readable as a line with a target."],
      ),
      2: L(
        ["Zien welke laag van Power BI een probleem hoort op te lossen, zoals de verbinding met de fabriek, en een verhouding als meting bouwen."],
        ["See which layer of Power BI should solve a problem, such as the connection to the plant, and build a ratio as a measure."],
        ["Een licentie als oorzaak zien van een mislukte vernieuwing vanuit een server in de fabriek.","Een percentage per rij laten rekenen en dan middelen.","Het groeperen in Power Query vastleggen voordat de gebruiker filtert.","Een berekende kolom gebruiken om data van een server op te halen."],
        ["Seeing a licence as the cause of a failed refresh from a server inside the plant.","Calculating a percentage per row and then averaging it.","Fixing the grouping in Power Query before the user filters.","Using a calculated column to fetch data from a server."],
      ),
      3: L(
        ["Bij een situatie bepalen welke laag van overleg en welk beeld erbij hoort, en wat een team zelf niet kan oplossen doorgeven."],
        ["For a situation decide which tier of meeting and which view belongs to it, and pass up what a team cannot solve itself."],
        ["Een probleem dat het team niet kan beïnvloeden op het eigen bord houden.","Wachten op het fabrieksoverleg met trends in plaats van het afdelingsoverleg te gebruiken.","Uur- of dienstbeelden voor een maandelijks fabrieksoverleg gebruiken.","Het lijnscherm vervangen door een rapport als antwoord op een leveringsprobleem."],
        ["Keeping a problem that the team cannot influence on its own board.","Waiting for the plant meeting with trends instead of using the department meeting.","Using hour or shift views for a monthly plant meeting.","Replacing the line screen by a report as the answer to a supply problem."],
      ),
      4: L(
        ["Een alertregel ontwerpen die op de eigen variatie rust, persistentie gebruikt en bij de juiste route hoort, en een signaal zonder actie op het dashboard laten."],
        ["Design an alert rule that rests on the process’s own variation, uses persistence and fits the right route, and leave a signal without action on the dashboard."],
        ["De alertdrempel op het doel leggen, of op een klantgrens die te laat waarschuwt.","Een vaste stapgrootte tussen twee metingen voor een goede regel houden.","Een piek oplossen door de grens te verhogen of de alert te dempen in plaats van persistentie te eisen.","Een alert sturen voor elk getal onder het doel."],
        ["Setting the alert threshold on the target, or on a customer limit that warns too late.","Taking a fixed step between two readings for a good rule.","Solving a spike by raising the limit or muting the alert instead of requiring persistence.","Sending an alert for every figure below target."],
      ),
    },
    integration: {
      1: L(
        ["Een verschil tussen twee cijfers oplossen met een bron van waarheid per KPI met een eigenaar, en zien waarom OT anders patcht dan kantoor-IT."],
        ["Resolve a difference between two figures with a source of truth per KPI with an owner, and see why OT patches differently from office IT."],
        ["Elke week met de hand afstemmen als structurele oplossing zien.","De PLC-telling als juiste waarde zien omdat die het dichtst bij de machine zit.","Een patch zonder testen bij een ploegwissel installeren om een termijn te halen.","Een jaar wachten of de server loskoppelen als verstandig OT-beheer zien."],
        ["Seeing a weekly manual reconciliation as the structural fix.","Seeing the PLC count as the right value because it is closest to the machine.","Installing a patch without testing at a shift change to meet a deadline.","Seeing waiting a year or disconnecting the server as sensible OT practice."],
      ),
      2: L(
        ["Verklaren waarom een nieuw of gecorrigeerd record niet in het rapport komt, en kiezen uit welke laag en met welk volume het platform data levert."],
        ["Explain why a new or corrected record does not reach the report, and choose from which layer and at which volume the platform delivers data."],
        ["Een correctie op een oud record verwachten bij een incrementele load op aanmaakdatum.","Ruwe lagen als beste bron voor een rapport zien omdat ze het meeste detail hebben.","Alle secondewaarden naar de cloud kopiëren voor een mogelijke latere toepassing.","Een vernieuwfrequentie of lineage als oorzaak zien van een oude waarde."],
        ["Expecting a correction to an old record from an incremental load on creation date.","Seeing raw layers as the best source for a report because they hold the most detail.","Copying all second-by-second values to the cloud for a possible later use.","Seeing a refresh frequency or lineage as the cause of an old value."],
      ),
      3: L(
        ["Bepalen wie over een betekenis beslist en hoe toegang per rol wordt geregeld, en een zwaar idee als data mesh terugbrengen tot het bruikbare principe."],
        ["Decide who decides on a meaning and how access is arranged by role, and reduce a heavy idea such as data mesh to its useful principle."],
        ["IT, de leverancier of de rapportmaker laten bepalen wat een categorie betekent.","Toegang per persoon bijhouden terwijl mensen van lijn wisselen.","Een volledige data mesh invoeren in één kleine fabriek.","Eigenaarschap bij IT leggen omdat IT de systemen kent."],
        ["Letting IT, the supplier or the report author decide what a category means.","Keeping access per person while people change lines.","Introducing a full data mesh at one small plant.","Putting ownership with IT because IT knows the systems."],
      ),
      4: L(
        ["Baten alleen in geld tellen waar ze geld worden en zien waarom een pilot zonder opschaalbare opzet vastloopt."],
        ["Count benefits as money only where they become money, and see why a pilot without a scalable set-up gets stuck."],
        ["Vrijgespeelde uren op een machine met overcapaciteit als geldbaat tellen.","Uren op de bottleneck en bespaarde overuren op één lijn zetten.","Een mislukte uitrol aan een te korte pilot of te weinig datapunten wijten.","Een pilot op een tijdelijke opstelling als bewijs voor opschalen zien."],
        ["Counting hours freed on a machine with spare capacity as a money benefit.","Putting hours on the bottleneck and saved overtime on one line.","Blaming a failed roll-out on a pilot that was too short or too few data points.","Seeing a pilot on a temporary set-up as proof for scaling."],
      ),
    },
    ai: {
      1: L(
        ["Herkennen welk probleem om machine learning vraagt en wat een model nodig heeft om te vertrouwen: variatie in de data, een basislijn en betrouwbare labels."],
        ["Recognise which problem calls for machine learning and what a model needs to be trusted: variation in the data, a baseline and reliable labels."],
        ["Een vaste grens of omrekening als machine-learningprobleem zien.","Blijven trainen tot de trainingsscore 100% is.","Moeilijke batches uit de testset halen voor een eerlijke score.","Op de testset vertrouwen om slechte labels zichtbaar te maken."],
        ["Seeing a fixed limit or a conversion as a machine-learning problem.","Training until the training score reaches 100%.","Removing hard batches from the test set for a fair score.","Relying on the test set to expose poor labels."],
      ),
      2: L(
        ["De afweging tussen detectiegraad en precisie bij een drempel snappen en een afwijking beoordelen als ‘anders’, niet als ‘kapot’."],
        ["Understand the trade-off between detection rate and precision at a threshold, and judge a deviation as ‘different’, not ‘broken’."],
        ["Een strengere drempel zien als beter op beide getallen.","Een anomalie meteen als storing behandelen en onderdelen vervangen.","Oude data weggooien na een receptwijziging.","Een melding weken laten liggen zonder iemand in te lichten."],
        ["Seeing a stricter threshold as better on both numbers.","Treating an anomaly straight away as a fault and replacing parts.","Discarding old data after a recipe change.","Leaving an alert for weeks without telling anyone."],
      ),
      3: L(
        ["Per inspectietaak de aanpak kiezen en zien wanneer een camera niet volstaat, en een AI-systeem laten bewijzen over alle diensten en partijen."],
        ["Choose the approach per inspection job and see when a camera is not enough, and have an AI system prove itself across all shifts and batches."],
        ["AI-vision inzetten voor een code of een vast patroon dat regels precies lezen.","Een camera inzetten voor inwendige fouten.","Vier goede weken op één dienst als bewijs voor alle diensten zien.","Het cijfer van de leverancier op eigen demobeelden als bewijs zien."],
        ["Using AI vision for a code or a fixed pattern that rules read precisely.","Using a camera for internal defects.","Seeing four good weeks on one shift as proof for all shifts.","Seeing the supplier’s figure on its own demo images as proof."],
      ),
      4: L(
        ["Beoordelen of een simulatie vertrouwd mag worden: gevalideerd op een bestaande lijn, met echte verdelingen, en gebruikt voor een beslissing."],
        ["Judge whether a simulation can be trusted: validated on an existing line, with real distributions, and used for a decision."],
        ["Honderd runs met gemiddelden als bewijs zien.","Een 3D-animatie of een gegarandeerde output als model zien.","Een spreadsheet en een gemiddelde cyclustijd voldoende vinden waar variatie de output bepaalt.","Een model van één machine zonder variatie als beslissingsinstrument zien."],
        ["Seeing a hundred runs on averages as proof.","Seeing a 3D animation or a guaranteed output as a model.","Finding a spreadsheet and an average cycle time enough where variation drives the output.","Seeing a model of one machine without variation as a decision tool."],
      ),
    },
  },
};
