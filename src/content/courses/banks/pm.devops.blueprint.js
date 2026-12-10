// Blueprint pm.devops: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.devops',
  topics: {
    pipeline: {
      1: L(
        ['Herkennen wat DevOps en een pipeline in een concrete situatie betekenen: een handmatige wijziging op een live server, handwerk dat terugkomt, en onbekende versies.'],
        ['Recognise what DevOps and a pipeline mean in a concrete situation: a hand edit on a live server, recurring hand work, and unknown versions.'],
        ['Denken dat ontwikkelaars van live systemen af moeten blijven', 'Een kleine wijziging buiten de route om laten gaan omdat ze klein is', 'Meer mensen of meer documentatie als oplossing voor handwerk', 'Minder vaak releasen om het risico te verkleinen'],
        ['Thinking developers must keep away from live systems', 'Letting a small change go outside the route because it is small', 'More people or more documentation as the answer to hand work', 'Releasing less often to reduce the risk'],
      ),
      2: L(
        ['Testsoorten koppelen aan wat ze controleren, en een omgekeerde testpiramide met wankele tests herkennen en bijsturen.'],
        ['Match test kinds to what they check, and recognise and correct an upside-down test pyramid with flaky tests.'],
        ['Meer end-to-end-tests toevoegen voor meer zekerheid', 'De trage tests minder vaak draaien in plaats van omlaag verplaatsen', 'Snellere servers als antwoord op slecht ontworpen tests', 'Een samenwerking tussen delen als unittest zien'],
        ['Adding more end-to-end tests for more certainty', 'Running the slow tests less often instead of moving them down', 'Faster servers as the answer to badly designed tests', 'Seeing a collaboration between parts as a unit test'],
      ),
      3: L(
        ['Een lange feature branch omzetten naar kleine stukken in de trunk, reviewwachttijd verkorten en zien wanneer continuous integration alleen in naam bestaat.'],
        ['Turn a long feature branch into small pieces on the trunk, shorten review waiting, and see when continuous integration exists in name only.'],
        ['Een code freeze zien als kwaliteitsgarantie', 'De trunk dagelijks in de branch voegen en de branch laten leven', 'Een tweede reviewer of een wekelijkse reviewsessie als verbetering', 'Een groene CI-server gelijkstellen aan continuous integration'],
        ['Seeing a code freeze as a quality guarantee', 'Merging the trunk into the branch daily and keeping the branch alive', 'A second reviewer or a weekly review session as an improvement', 'Equating a green CI server with continuous integration'],
      ),
      4: L(
        ['Een bezwaar tegen een pipeline voor machinebesturing beantwoorden met het verschil tussen continuous delivery en deployment, en een rode pipeline als andon behandelen.'],
        ['Answer an objection to a pipeline for machine control with the difference between continuous delivery and deployment, and treat a red pipeline as an andon.'],
        ['Een pipeline gelijkstellen aan automatisch live gaan', 'Machines ’s nachts automatisch bijwerken omdat de tests groen zijn', 'Doorwerken en de fout later oplossen terwijl de pipeline rood staat', 'Pas naar de oorzaak kijken nadat het werk is hervat zonder te stoppen'],
        ['Equating a pipeline with going live automatically', 'Updating machines automatically at night because the tests are green', 'Carrying on and fixing the fault later while the pipeline is red', 'Looking at the cause only after work has resumed without stopping'],
      ),
    },
    dora: {
      1: L(
        ['Waarnemingen koppelen aan de vier DORA-metingen, en weten wanneer een deploy als mislukt telt.'],
        ['Match observations to the four DORA metrics, and know when a deployment counts as failed.'],
        ['Elke fout bij een klant tellen als mislukte deploy', 'Elke fout die binnen een week wordt gevonden tellen als mislukte deploy', 'De doorlooptijd van een verzoek verwarren met die van een wijziging'],
        ['Counting any customer-facing mistake as a failed deployment', 'Counting any mistake found within a week as a failed deployment', 'Confusing request lead time with change lead time'],
      ),
      2: L(
        ['Meetdefinities vergelijkbaar maken, de start van de doorlooptijd goed leggen en doorvoer en instabiliteit samen lezen.'],
        ['Make measurement definitions comparable, place the start of lead time correctly, and read throughput and instability together.'],
        ['Een hoger getal als beter prestatie zien zonder dezelfde definitie', 'Delen door het aantal ontwikkelaars om te vergelijken', 'Een klantverzoek als begin van de doorlooptijd zien', 'Verbetering van snelheid met meer herwerk als normale prijs zien'],
        ['Seeing a higher number as better without the same definition', 'Dividing by the number of developers to compare', 'Seeing a customer request as the start of lead time', 'Seeing better speed with more rework as a normal price'],
      ),
      3: L(
        ['Een benchmarkclaim kritisch lezen: jaartal, schattingen uit enquêtes, de overstap naar teamprofielen en betrouwbaarheid naast levering.'],
        ['Read a benchmark claim critically: the year, survey estimates, the move to team profiles, and reliability next to delivery.'],
        ['Elite zien als een certificaat of een vaste norm', 'Denken dat de vier groepen nog in elk rapport zitten', 'Snelle levering gelijkstellen aan een betrouwbare dienst', 'Storingen wijten aan te vaak deployen zonder bewijs'],
        ['Seeing elite as a certificate or a fixed norm', 'Thinking the four groups are still in every report', 'Equating fast delivery with a reliable service', 'Blaming outages on deploying too often without evidence'],
      ),
      4: L(
        ['Sturen op capabilities in plaats van op het getal: de oorzaak van trage levering aanpakken, de cijfers als leermiddel van het team gebruiken en één verbeterde meting niet los lezen.'],
        ['Steer on capabilities instead of the number: tackle the cause of slow delivery, use the figures as the team’s learning tool, and not read one improved metric on its own.'],
        ['Een doel op het getal stellen en rapporteren', 'Teams of personen rangschikken, met bonus of ranglijst', 'Een stap in de keten versnellen terwijl de keten traag blijft', 'Een veiligheidsstap schrappen om de doorlooptijd te halveren'],
        ['Setting and reporting a target on the number', 'Ranking teams or people, with a bonus or a league table', 'Speeding up one step while the chain stays slow', 'Dropping a safety step to halve the lead time'],
      ),
    },
    release: {
      1: L(
        ['Het doel van aparte omgevingen toepassen: test en acceptatie niet mengen, testgegevens privacyveilig maken en wegdrijvende omgevingen herkennen.'],
        ['Apply the purpose of separate environments: do not mix test and acceptance, make test data privacy-safe, and recognise environments that drift apart.'],
        ['Een gedeelde omgeving voor alles gebruiken', 'Een ongewijzigde kopie van productie gebruiken omdat alleen collega’s hem zien', 'Een fout in acceptatie met de hand repareren en later kopiëren', 'De fout als zaak van de leverancier zien'],
        ['Using one shared environment for everything', 'Using an unchanged copy of production because only colleagues see it', 'Fixing a fault in acceptance by hand and copying it later', 'Seeing the fault as the supplier’s business'],
      ),
      2: L(
        ['Deploy en release uit elkaar halen met feature flags, en oude release-flags opruimen met een einddatum.'],
        ['Separate deploy from release with feature flags, and clean up old release flags with an end date.'],
        ['Voor elke release een nieuwe deploy nodig denken', 'Oude flags bewaren als mogelijke noodknop', 'Alle flagcombinaties testen als oplossing voor flagschuld', 'Flags in één bestand zetten zonder ze op te ruimen'],
        ['Thinking each release needs a new deploy', 'Keeping old flags as a possible emergency button', 'Testing all flag combinations as the answer to flag debt', 'Putting flags in one file without cleaning them up'],
      ),
      3: L(
        ['De uitrolstrategie kiezen die bij de omstandigheden past, en de voorwaarden en valkuilen kennen: twee versies naast elkaar en de gedeelde database bij terugschakelen.'],
        ['Choose the rollout strategy that fits the conditions, and know its conditions and pitfalls: two versions side by side and the shared database when switching back.'],
        ['Een canary-verdeling kiezen bij te weinig gebruikers', 'Blue-green kiezen zonder budget voor een tweede omgeving', 'Alle servers tegelijk bijwerken in een rustig uur', 'Denken dat terugschakelen altijd gegevens behoudt'],
        ['Choosing a canary split with too few users', 'Choosing blue-green without a budget for a second environment', 'Updating all servers at once in a quiet hour', 'Thinking switching back always keeps the data'],
      ),
      4: L(
        ['Kiezen tussen terugdraaien en vooruit herstellen op basis van wat er met de gegevens is gebeurd, en onderkennen wanneer terugdraaien onverstandig is.'],
        ['Choose between rolling back and rolling forward based on what happened to the data, and recognise when rolling back is unwise.'],
        ['Terugdraaien altijd als veiligste zien', 'De code terugdraaien maar de nieuwe database houden', 'De dienst uitzetten tot een nieuwe hoofdversie er is', 'Elke wijziging als even moeilijk terug te draaien zien'],
        ['Always seeing rollback as the safest', 'Rolling back the code but keeping the new database', 'Switching the service off until a new major version exists', 'Seeing every change as equally hard to roll back'],
      ),
    },
    itsm: {
      1: L(
        ['Meldingen sorteren in incident, probleem en wijziging, en het nut van de servicedesk als registratiepunt zien.'],
        ['Sort reports into incident, problem and change, and see the use of the service desk as the registration point.'],
        ['Een herhaald incident als losse storing blijven behandelen', 'Een directe lijn naar een monteur als snel en dus goed zien', 'Het herstellen van een dienst zien als het zoeken van de oorzaak'],
        ['Keeping on treating a repeated incident as a one-off outage', 'Seeing a direct line to an engineer as fast and so good', 'Seeing restoring a service as the same as finding the cause'],
      ),
      2: L(
        ['Een SLA kritisch lezen: wat gepland onderhoud met beschikbaarheid doet, impact en urgentie samen wegen en een watermeloen-SLA verbeteren.'],
        ['Read an SLA critically: what planned maintenance does to availability, weigh impact and urgency together, and improve a watermelon SLA.'],
        ['Alleen het beschikbaarheidspercentage vergelijken met het oude systeem', 'Hoge impact automatisch prioriteit 1 geven', 'Een kortere automatische reactie als verbetering zien', 'Het aantal gesloten tickets als snelheidsmaat gebruiken'],
        ['Comparing only the availability percentage with the old system', 'Automatically giving high impact priority 1', 'Seeing a shorter automatic reply as an improvement', 'Using the number of closed tickets as a speed measure'],
      ),
      3: L(
        ['Schuldvrij reviewen: een oorzaak in het systeem aanpakken in plaats van de persoon, en een workaround herkennen.'],
        ['Review blamelessly: tackle a cause in the system instead of the person, and recognise a workaround.'],
        ['De operator bijscholen of zijn rechten intrekken', 'Een tweede kijker toevoegen zonder de oorzaak weg te nemen', 'Een workaround met een rollback verwarren'],
        ['Retraining the operator or withdrawing his rights', 'Adding a second watcher without removing the cause', 'Confusing a workaround with a rollback'],
      ),
      4: L(
        ['Wijzigingen naar de juiste route sorteren, de waarde van een CAB beoordelen aan faalpercentage en wachttijd, en meten of meer standaardwijzigingen veilig is.'],
        ['Sort changes onto the right route, judge the value of a CAB by fail rate and waiting time, and measure whether more standard changes is safe.'],
        ['Een hoog goedkeuringspercentage als bewijs voor goede voorbereiding zien', 'Denken dat ITIL 4 een CAB verplicht', 'Wachttijd als maat voor veiligheid gebruiken', 'Alle wijzigingen via dezelfde zware route laten lopen'],
        ['Seeing a high approval rate as proof of good preparation', 'Thinking ITIL 4 requires a CAB', 'Using waiting time as a measure of safety', 'Letting all changes follow the same heavy route'],
      ),
    },
  },
};
