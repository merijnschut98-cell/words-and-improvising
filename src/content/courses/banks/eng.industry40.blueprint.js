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
        ["Denken dat een ouder protocol zoals Modbus niet automatisch uit te lezen is of een tweede gateway vraagt.","Een model op ruwe tags bouwen zonder order, product en partij erbij.","Een onjuiste klok of ontbrekende redencodes de schuld geven van stops die tussen twee uitlezingen vallen.","Eerst alles opschonen zien als antwoord op een vraag die om context vraagt."],
        ["Thinking an older protocol such as Modbus cannot be read automatically or needs a second gateway.","Building a model on raw tags without order, product and lot.","Blaming a wrong clock or missing reason codes for stops that fall between two readings.","Seeing cleaning everything first as the answer to a question that needs context."],
      ),
      3: L(
        ["Een KPI die te mooi of te slecht lijkt in het MES terugleiden tot stamdata en omrekeningen, stamdata vóór de eerste order laten vastleggen met een eigenaar, en de weg terug en vooruit door de traceerbaarheid volgen."],
        ["Trace a KPI that looks too good or too bad in the MES back to master data and conversions, have master data fixed before the first order with an owner, and follow the path back and forth through traceability."],
        ["Een sprong in de output als echte verbetering aannemen omdat het MES het leidende systeem is.","Een snellere teller of handmatig tellen zien als herstel van een verkeerde omrekening.","Stamdata pas na de eerste run laten corrigeren, met een extra analist, vrije aanpassing door operators of het weglaten van cijfers.","Bij traceerbaarheid eerst vooruit naar klanten gaan zonder de grondstofpartij te vinden."],
        ["Accepting a jump in output as a real improvement because the MES is the leading system.","Seeing a faster counter or counting by hand as the repair of a wrong conversion.","Correcting master data only after the first run, with another analyst, free changes by operators or hiding figures.","In traceability going forward to customers first without finding the raw-material lot."],
      ),
      4: L(
        ["Een slagingspercentage dat zakt managen met de oorzaak bij de bron (wat veranderde, waar concentreert het zich) en een waarschuwing aan gebruikers, en een stille fout als een halve lading herkennen."],
        ["Manage a falling pass rate with the cause at the source (what changed, where it clusters) and a warning to users, and recognise a silent failure such as a half-loaded night."],
        ["Het rapport schoonmaken of de drempel verlagen zien als datakwaliteit managen.","De ontbrekende nummers met de hand aanvullen en zo de oorzaak laten staan.","Een versheidscontrole zien als de controle voor een halve lading met geldige, recente waarden.","Denken dat geldige waarden betekenen dat de lading in orde is."],
        ["Seeing cleaning the report or lowering the threshold as managing data quality.","Adding the missing numbers by hand and so leaving the cause in place.","Seeing a freshness check as the check for a half load of valid, recent values.","Thinking valid values mean the load is fine."],
      ),
    },
    dashboards: {
      1: L(
        ["Bij een nieuwe vraag een weergave of indicator kiezen die past bij het doel van een dashboard: volgen, niet graven, en voorlopend waar je wilt sturen."],
        ["For a new question choose a display or indicator that fits the purpose of a dashboard: monitoring, not digging, and leading where you want to steer."],
        ["Een meter of 3D-grafiek als beste weergave van een trend tegen een doel zien.","Uitkomstcijfers van de afgelopen maand of het afgelopen kwartaal voor voorlopende indicatoren aanzien.","Stopredenen over een jaar, een filterpaneel of onderhoudsdetails op het dashboard voor een kort overleg zetten in plaats van in een rapport.","Een tabel met rode cellen als even snel leesbaar als een lijn met doel."],
        ["Seeing a gauge or 3D chart as the best display of a trend against a target.","Taking result figures of last month or last quarter for leading indicators.","Putting stop reasons over a year, a filter panel or maintenance detail on the dashboard of a short meeting instead of in a report.","Seeing a table with red cells as just as readable as a line with a target."],
      ),
      2: L(
        ["Zien welke laag van Power BI een probleem hoort op te lossen, zoals de verbinding met de fabriek, en een te hoog totaal herleiden tot een koppeling in het model."],
        ["See which layer of Power BI should solve a problem, such as the connection to the plant, and trace a total that is too high to a join in the model."],
        ["Een licentie als oorzaak zien van een mislukte vernieuwing vanuit een server in de fabriek.","Een berekende kolom gebruiken om data van een server op te halen.","Een te hoog totaal toeschrijven aan het soort grafiek, het vernieuwmoment of de licentie in plaats van aan een koppeling die rijen vermenigvuldigt.","Een stermodel zien als voorwaarde om een vernieuwing te laten werken."],
        ["Seeing a licence as the cause of a failed refresh from a server inside the plant.","Using a calculated column to fetch data from a server.","Blaming a total that is too high on the chart type, the refresh time or the licence instead of a join that multiplies rows.","Seeing a star schema as a condition for a refresh to work."],
      ),
      3: L(
        ["Bij een situatie bepalen welke laag van overleg erbij hoort en wat een team zelf niet kan oplossen doorgeven, en weten dat een scherm de andon-oproep zelf niet vervangt."],
        ["For a situation decide which tier of meeting belongs to it and pass up what a team cannot solve itself, and know that a screen does not replace the andon call itself."],
        ["Een probleem dat het team niet kan beïnvloeden op het eigen bord houden.","Wachten op het fabrieksoverleg met trends in plaats van het afdelingsoverleg te gebruiken.","Het lijnscherm vervangen door een rapport als antwoord op een leveringsprobleem.","Een groter scherm, dubbel drukken of terug naar het whiteboard zien als antwoord op trage hulp bij een andon-oproep."],
        ["Keeping a problem that the team cannot influence on its own board.","Waiting for the plant meeting with trends instead of using the department meeting.","Replacing the line screen by a report as the answer to a supply problem.","Seeing a larger screen, pressing twice or going back to the whiteboard as the answer to slow help after an andon call."],
      ),
      4: L(
        ["Een alertpraktijk ontwerpen die op persistentie en een route rust: een wachttijd langer dan onschuldige uitschieters en korter dan de tijd tot schade, een eigenaar en actie per alert met maandelijkse controle, en een signaal zonder actie op het dashboard laten."],
        ["Design an alert practice that rests on persistence and a route: a wait longer than harmless excursions and shorter than the time to damage, an owner and action per alert with a monthly review, and leave a signal without action on the dashboard."],
        ["De alert bij de eerste aflezing laten afgaan, na twee aflezingen, of pas als de schade dreigt.","Een piek oplossen door de grens te verhogen of de alert te dempen in plaats van persistentie te eisen.","Het aanmaken van alerts bij een centraal team leggen of ze dempen op aantal, in plaats van eigenaar en maandelijkse controle.","Een alert sturen voor elk getal onder het doel."],
        ["Alerting at the first reading, after two readings, or only when the damage is near.","Solving a spike by raising the limit or muting the alert instead of requiring persistence.","Moving the creation of alerts to a central team or muting them by volume, instead of an owner and a monthly review.","Sending an alert for every figure below target."],
      ),
    },
    integration: {
      1: L(
        ["Een verschil tussen twee cijfers eerst terugbrengen tot wat elk systeem telt en hoe het tijd en goede stuks definieert, en procesdata uit een bestaand systeem halen in plaats van rechtstreeks uit de PLC."],
        ["Resolve a difference between two figures by first asking what each system counts and how it defines time and good parts, and take process data from an existing system rather than straight from the PLC."],
        ["Het getal dat het dichtst bij de machine zit, het gemiddelde of het nieuwste als juiste waarde zien.","De PLC rechtstreeks uitlezen omdat die het dichtst bij de werkelijkheid zit, of zodra IT een poort opent.","Het MES procesdata op detailniveau laten leveren.","Denken dat één systeem de waarheid heeft zonder dat de definities zijn vergeleken."],
        ["Seeing the number closest to the machine, the average or the newest as the right value.","Reading the PLC directly because it is closest to reality, or as soon as IT opens a port.","Expecting the MES to deliver process data at detail level.","Thinking one system holds the truth without comparing the definitions."],
      ),
      2: L(
        ["Verklaren waarom een nieuw of gecorrigeerd record niet in het rapport komt, en kiezen uit welke laag en met welk volume het platform data levert."],
        ["Explain why a new or corrected record does not reach the report, and choose from which layer and at which volume the platform delivers data."],
        ["Een correctie op een oud record verwachten bij een incrementele load op aanmaakdatum.","Ruwe lagen als beste bron voor een rapport zien omdat ze het meeste detail hebben.","Alle secondewaarden naar de cloud kopiëren voor een mogelijke latere toepassing.","Een vernieuwfrequentie of een nachtelijke planning als oorzaak van een oude waarde zien."],
        ["Expecting a correction to an old record from an incremental load on creation date.","Seeing raw layers as the best source for a report because they hold the most detail.","Copying all second-by-second values to the cloud for a possible later use.","Seeing a refresh frequency or a nightly schedule as the cause of an old value."],
      ),
      3: L(
        ["Bepalen wie over een betekenis beslist en hoe toegang per rol wordt geregeld, en een dataproduct herkennen als data met een eigenaar en beloften."],
        ["Decide who decides on a meaning and how access is arranged by role, and recognise a data product as data with an owner and promises."],
        ["IT of een privékopie per rapport laten bepalen wat een categorie betekent.","Een lijst bevriezen als antwoord op een eigenaar die nooit beslist.","Toegang per persoon bijhouden terwijl mensen van lijn wisselen.","Een kopie, een rapport of een map met exports als dataproduct zien."],
        ["Letting IT or a private copy per report decide what a category means.","Freezing a list as the answer to an owner who never decides.","Keeping access per person while people change lines.","Seeing a copy, a report or a folder of exports as a data product."],
      ),
      4: L(
        ["Baten alleen in geld tellen waar ze geld worden, en zien waarom een pilot zonder opschaalbare opzet vastloopt."],
        ["Count benefits as money only where they become money, and see why a pilot without a scalable set-up gets stuck."],
        ["Uren die vrijkomen voor mensen met gelijke werkdruk, of extra output zonder koper, als geldbaat tellen.","Een mislukte uitrol aan een te korte pilot, te nieuwe machines of te weinig datapunten wijten.","Een pilot op een tijdelijke opstelling als bewijs voor opschalen zien."],
        ["Counting hours freed for people whose workload stays the same, or extra output without a buyer, as a money benefit.","Blaming a failed roll-out on a pilot that was too short, machines that were too new or too few data points.","Seeing a pilot on a temporary set-up as proof for scaling."],
      ),
    },
    ai: {
      1: L(
        ["Herkennen welke taak een vaste regel, gesuperviseerd of ongesuperviseerd leren vraagt, en wat een model nodig heeft om te vertrouwen: variatie in de data, labels die kloppen en een test op een latere periode."],
        ["Recognise which task calls for a fixed rule, supervised or unsupervised learning, and what a model needs to be trusted: variation in the data, labels that are right and a test on a later period."],
        ["Een vaste grens als machine-learningprobleem zien, of leren zonder labels met leren met labels verwarren.","Blijven trainen tot de trainingsscore zo hoog mogelijk is.","De score van een korte, smalle periode voor alle diensten laten gelden, of moeilijke batches uit de testset halen.","Op de testset vertrouwen om slechte labels zichtbaar te maken, of batches zonder afkeur weglaten."],
        ["Seeing a fixed limit as a machine-learning problem, or confusing learning without labels with learning with labels.","Training until the training score is as high as possible.","Letting the score of a short, narrow period count for all shifts, or removing hard batches from the test set.","Relying on the test set to expose poor labels, or leaving out batches without scrap."],
      ),
      2: L(
        ["De afweging tussen detectiegraad en precisie bij een drempel snappen en een afwijking beoordelen als ‘anders’, niet als ‘kapot’."],
        ["Understand the trade-off between detection rate and precision at a threshold, and judge a deviation as ‘different’, not ‘broken’."],
        ["Een strengere drempel zien als beter op beide getallen.","Een anomalie meteen als storing behandelen en onderdelen vervangen.","Oude data weggooien na een toerentalwijziging.","Een melding weken laten liggen zonder iemand in te lichten."],
        ["Seeing a stricter threshold as better on both numbers.","Treating an anomaly straight away as a fault and replacing parts.","Discarding old data after a speed change.","Leaving an alert for weeks without telling anyone."],
      ),
      3: L(
        ["Per inspectietaak de aanpak kiezen en zien wanneer een camera niet volstaat, en inzien dat het model de onenigheid van keurders meeleert."],
        ["Choose the approach per inspection job and see when a camera is not enough, and see that the model learns the disagreement of inspectors."],
        ["AI-vision inzetten voor een breedte of een ander meetbaar patroon dat regels precies lezen.","Een camera inzetten voor iets in een afgesloten huis.","Bij onenigheid een derde keurder laten beslissen of de betwiste beelden weglaten in plaats van eerst een criterium af te spreken.","Meer beelden op dezelfde manier labelen en verwachten dat de onenigheid uitmiddelt."],
        ["Using AI vision for a width or another measurable pattern that rules read precisely.","Using a camera for something inside a sealed housing.","Letting a third inspector decide, or leaving out the disputed images, instead of first agreeing on a criterion.","Labelling more images in the same way and expecting the disagreement to average out."],
      ),
      4: L(
        ["Beoordelen of een simulatie vertrouwd mag worden: eerst gevalideerd tegen de output van vandaag, met wat het model weglaat toegevoegd, en gebruikt voor een beslissing."],
        ["Judge whether a simulation can be trusted: first validated against today’s output, with what the model leaves out added, and used for a decision."],
        ["De uitkomsten van een model dat niet klopt terugschalen of alleen onderling vergelijken zien als herstel.","Het model boven het gemeten getal vertrouwen.","Een live twin van alles zonder benoemde beslissing als beslissingsinstrument zien.","Een model van één machine zonder variatie als beslissingsinstrument zien."],
        ["Seeing scaling down or only comparing the results of a model that does not match as a repair.","Trusting the model over the measured figure.","Seeing a live twin of everything without a named decision as a decision tool.","Seeing a model of one machine without variation as a decision tool."],
      ),
    },
  },
};
