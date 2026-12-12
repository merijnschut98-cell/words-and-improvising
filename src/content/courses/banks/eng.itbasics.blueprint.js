// Blueprint eng.itbasics: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with IT and engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.itbasics',
  topics: {
    network: {
      1: L(
        ["Een netwerkprobleem terugbrengen tot adres, subnet, router of standaardgateway: wat een vast adres nodig heeft, welke adressen bruikbaar zijn en of twee adressen elkaar via de switch alleen bereiken."],
        ["Reduce a network problem to address, subnet, router or default gateway: what needs a fixed address, which addresses are usable and whether two addresses reach each other through the switch alone."],
        ["Een kortere DHCP-leasetijd zien als manier om een adres stabiel te maken.", "Het eerste of het laatste adres van een subnet als bruikbaar zien.", "Twee adressen in verschillende subnetten via alleen de switch met elkaar laten praten.", "Een pc die niets buiten zijn subnet bereikt de schuld geven van de firewall of DNS in plaats van zijn standaardgateway."],
        ["Seeing a shorter DHCP lease as a way to make an address stable.", "Seeing the first or last address of a subnet as usable.", "Letting two addresses in different subnets talk through the switch alone.", "Blaming the firewall or DNS for a PC that reaches nothing outside its subnet, instead of its default gateway."],
      ),
      2: L(
        ["Firewallregels en VLAN’s lezen zoals ze werken: een regel geldt in één richting, een poort bepaalt het VLAN, en tussen VLAN’s staat een router of firewall."],
        ["Read firewall rules and VLANs as they work: a rule holds in one direction, a port decides the VLAN, and a router or firewall sits between VLANs."],
        ["Denken dat een regel in beide richtingen werkt.", "Een bestaande regel verbreden of de poort aanpassen in plaats van een nieuwe, specifieke regel aan te vragen.", "Een VLAN zien als afscherming tussen apparaten binnen hetzelfde VLAN.", "Denken dat de instellingen van de laptop het VLAN bepalen in plaats van de switchpoort."],
        ["Thinking a rule works in both directions.", "Widening an existing rule or changing its port instead of asking for a new, specific rule.", "Seeing a VLAN as shielding between devices inside the same VLAN.", "Thinking the laptop’s own settings decide the VLAN instead of the switch port."],
      ),
      3: L(
        ["IT-gewoontes op de vloer toetsen aan OT-prioriteiten: patchen en scannen met beschikbaarheid en veiligheid voorop, en weten dat een netwerk zonder internet nog niet veilig is."],
        ["Test IT habits on the floor against OT priorities: patching and scanning with availability and safety first, and know that a network without internet is not yet safe."],
        ["Direct patchen omdat een kwetsbaarheid bekend is, ook zonder goedkeuring van de leverancier.", "Een systeem laten staan omdat het niet op internet zit.", "Scannen of patchen buiten een geplande stop zien als hetzelfde risico als op kantoor.", "Een besturing van het netwerk halen als standaardantwoord op elke kwetsbaarheid.", "Denken dat een netwerk zonder internetverbinding geen toegang van buiten heeft."],
        ["Patching at once because a vulnerability is known, without the supplier’s approval.", "Leaving a system alone because it is not on the internet.", "Seeing scanning or patching outside a planned stop as the same risk as in the office.", "Taking a controller off the network as the standard answer to every vulnerability.", "Thinking a network without an internet link has no access from outside."],
      ),
      4: L(
        ["Een fabrieksnetwerk beoordelen op wat er echt is: de belasting van zwaar verkeer zoals camerabeelden tegen de capaciteit, en uitval van één onderdeel echt wegnemen met een tweede pad of apparaat."],
        ["Judge a plant network on what is really there: the load of heavy traffic such as camera images against capacity, and really remove the failure of one part with a second path or device."],
        ["Uit kleine machinedata afleiden dat er ook ruimte is voor camerabeelden.", "Beelden en PLC-verkeer in één netwerk laten delen als eenvoudigste oplossing.", "Een reserve op de plank zien als redundantie.", "Een UPS of snellere poorten zien als oplossing voor een single point of failure."],
        ["Concluding from small machine data that there is room for camera images too.", "Letting images and PLC traffic share one network as the simplest solution.", "Seeing a spare on the shelf as redundancy.", "Seeing a UPS or faster ports as the answer to a single point of failure."],
      ),
    },
    cloud: {
      1: L(
        ["Zien wat een virtuele machine losmaakt van hardware, en welke systemen bij een wegvallende internetverbinding de lijn stilleggen en dus lokaal horen."],
        ["See what a virtual machine detaches from hardware, and which systems stop the line when the internet drops and so belong locally."],
        ["De nieuwste softwareversie op nieuwe hardware forceren, ook als de leverancier die niet ondersteunt.", "Wachten tot oude hardware uitvalt.", "Denken dat een cloudaanbieder de ondersteunde versie van software bepaalt.", "Een planningstool of catalogus even kritiek vinden voor de lijn als een inlogcontrole of de vrijgave van een werkorder."],
        ["Forcing the newest software version on new hardware, even when the supplier does not support it.", "Waiting for old hardware to fail.", "Thinking a cloud provider decides which version of software is supported.", "Finding a planning tool or catalogue as critical to the line as a login check or the release of a work order."],
      ),
      2: L(
        ["Het juiste dienstmodel kiezen uit wat je zelf wilt bepalen, zien wat bij PaaS bij de aanbieder en wat bij jezelf blijft, en dat vertraging bij afstand hoort."],
        ["Choose the right service model from what you want to decide yourself, see what stays with the provider and what with you under PaaS, and that delay belongs to distance."],
        ["Een snellere lijn of een grotere virtuele machine zien als oplossing voor vertraging door afstand.", "Een andere regio zien als garantie voor een vaste reactietijd.", "Bij PaaS het patchen van het besturingssysteem bij zichzelf zoeken.", "Denken dat de aanbieder bij PaaS ook de eigen applicatie van de klant beheert."],
        ["Seeing a faster line or a bigger virtual machine as the answer to delay caused by distance.", "Seeing another region as a guarantee of a fixed response time.", "Looking for the patching of the operating system with yourself under PaaS.", "Thinking the provider under PaaS also looks after the customer’s own application."],
      ),
      3: L(
        ["Een back-upopzet beoordelen op wat hij kan verliezen en kan overleven: de volgorde van RPO’s en het verschil tussen een extra kopie en een kopie die buiten bereik van ransomware staat."],
        ["Judge a backup set-up on what it can lose and survive: the order of RPOs and the difference between an extra copy and a copy that is out of reach of ransomware."],
        ["Een netwerkschijf zien als onafhankelijke kopie omdat het een ander apparaat is.", "Denken dat ransomware een dag nodig heeft voordat hij aan back-ups begint.", "Denken dat beheerdersrechten ook een tape in een kluis bereiken.", "Een kortere RPO zien als gratis."],
        ["Seeing a network disk as an independent copy because it is another device.", "Thinking ransomware needs a day before it starts on backups.", "Thinking administrator rights also reach a tape in a safe.", "Seeing a shorter RPO as free."],
      ),
      4: L(
        ["Beschikbaarheid lezen vanuit de operator: de zwakste schakel van een keten, hoe de periode waarover een SLA meet bepaalt hoe lang één storing mag duren, en wat gegevens laat overleven bij uitval van de verbinding."],
        ["Read availability from the operator’s side: the weakest link of a chain, how the period an SLA measures over decides how long one outage may last, and what lets data survive a loss of the link."],
        ["Een hogere beschikbaarheid van de sterkste schakel zien als verbetering van de keten.", "Denken dat 99,9% per maand en per jaar even streng is.", "Een grotere SLA-vergoeding zien als minder uitval.", "Een gestreamde waarde zonder lokale opslag zien als veilig bij uitval.", "Meer bandbreedte zien als oplossing voor een uitval."],
        ["Seeing higher availability of the strongest link as an improvement of the chain.", "Thinking 99.9% per month and per year are equally strict.", "Seeing a bigger SLA credit as less outage.", "Seeing a streamed value without local storage as safe during an outage.", "Seeing more bandwidth as the answer to an outage."],
      ),
    },
    data: {
      1: L(
        ["Een gegeven volgen via sleutels, zien waarom een kolom een vast type heeft en wat er gebeurt als een rij verdwijnt waar een vreemde sleutel naar wijst."],
        ["Follow a piece of data through keys, see why a column has a fixed type and what happens when a row disappears that a foreign key points to."],
        ["Het gewicht zoeken in de tabel die alleen het artikelnummer heeft.", "Een vage datum in een tekstkolom oplossen met afspraken of sorteren in een spreadsheet in plaats van met een kolomtype.", "Denken dat een database vreemde sleutels zelf corrigeert.", "Denken dat een rij een eigen kopie van de naam bewaart ‘voor deze situatie’."],
        ["Looking for the weight in the table that holds only the item number.", "Fixing a vague date in a text column with agreements or sorting in a spreadsheet instead of with a column type.", "Thinking a database corrects foreign keys by itself.", "Thinking a row keeps its own copy of the name ‘for this situation’."],
      ),
      2: L(
        ["Een query lezen en zien wat ze telt: wat de WHERE weglaat, en welke functie bij welke vraag hoort."],
        ["Read a query and see what it counts: what the WHERE leaves out, and which function goes with which question."],
        ["De GROUP BY de schuld geven van een te laag aantal.", "Denken dat COUNT(*) rijen met een lege reden overslaat.", "Een JOIN zoeken in een query die er geen heeft.", "SUM of COUNT kiezen voor een vraag over de gemiddelde duur."],
        ["Blaming the GROUP BY for a count that is too low.", "Thinking COUNT(*) skips rows with an empty reason.", "Looking for a JOIN in a query that has none.", "Choosing SUM or COUNT for a question about the average length."],
      ),
      3: L(
        ["Een verschil tussen rapporten herleiden tot tijd, verversing of lading: een dienst van negen uur, een gedeeltelijke ETL-lading, en hoe oud een cijfer is op elke plek waar het te lezen is."],
        ["Trace a difference between reports to time, refresh or load: a nine-hour shift, a partial ETL load, and how old a figure is at each place it can be read."],
        ["Een percentage boven 100 zien als sneller draaien van de machine.", "Het datawarehouse de schuld geven van een dubbele lading.", "Een gedeeltelijke lading zien als bewijs dat er niets is geproduceerd.", "Het dashboard de schuld geven in plaats van het verversmoment te tonen.", "Denken dat het MES-scherm en de grafiek op hetzelfde moment dezelfde cijfers hebben."],
        ["Seeing a percentage above 100 as the machine running faster.", "Blaming the data warehouse for a double load.", "Seeing a partial load as proof that nothing was produced.", "Blaming the dashboard instead of showing the refresh time.", "Thinking the MES screen and the chart show the same figures at the same moment."],
      ),
      4: L(
        ["Een dashboard doorgronden op dubbeltelling en lege velden: fan-out en verdwijnende rijen bij een join, en wat NULL met sommen en gemiddelden doet."],
        ["See through a dashboard on double counting and empty fields: fan-out and vanishing rows in a join, and what NULL does to sums and averages."],
        ["Een fan-out wegdelen met een gemiddelde.", "Een onderdeel boeken op elke order om de join te laten kloppen.", "Vaker verversen als oplossing voor ontbrekende orders.", "NULL lezen als nul (kg of minuten).", "Denken dat AVG lege rijen als 0 meetelt."],
        ["Dividing a fan-out away with an average.", "Booking a part on a work order to make the join work.", "Refreshing more often as the answer to missing orders.", "Reading NULL as zero (kg or minutes).", "Thinking AVG counts empty rows as 0."],
      ),
    },
    software: {
      1: L(
        ["Een storing in een applicatie lokaliseren met het client-servermodel, en toegang regelen met persoonlijke accounts en rollen: een andere functie is een andere rol op hetzelfde account."],
        ["Locate a fault in an application with the client-server model, and arrange access with personal accounts and roles: a different job is a different role on the same account."],
        ["Bij uitval van twee lijnen eerst de server of de database verdenken terwijl een derde lijn werkt.", "Een beheerdersaccount geven omdat een ploegleider meer mag.", "Een tweede account maken in plaats van de rol te wijzigen.", "Correcties door een ander laten doen onder zijn naam."],
        ["Suspecting the server or database first when two lines fail but a third works.", "Giving an administrator account because a shift leader may do more.", "Making a second account instead of changing the role.", "Having someone else make the corrections under his name."],
      ),
      2: L(
        ["Een koppeling lezen: wiens probleem een statuscode aanwijst, wanneer realtime of batch past, en wat een GET, een POST of een 4xx-code zegt."],
        ["Read an interface: whose problem a status code points to, when real-time or batch fits, and what a GET, a POST or a 4xx code says."],
        ["Een 5xx-code zien als fout van de afzender.", "Een 503 lezen als een ontbrekende order of een ongeldige login.", "Realtime zien als altijd beter.", "Realtime eenvoudiger vinden dan een batch."],
        ["Seeing a 5xx code as the sender’s fault.", "Reading a 503 as a missing order or an invalid login.", "Seeing real-time as always better.", "Finding real-time simpler than a batch."],
      ),
      3: L(
        ["Een koppeling bij fouten laten kloppen: een foutwachtrij met één steeds terugkerende fout lezen als mappinggat, en synchroon kiezen waar een antwoord nodig is voor de volgende stap."],
        ["Keep an interface right when it fails: read an error queue with one recurring error as a mapping gap, and choose synchronous where an answer is needed before the next step."],
        ["Een koppeling herstarten of vaker opnieuw laten proberen bij een vaste fout.", "Afmeldingen met de hand boeken en de wachtrij leegmaken als oplossing.", "Een wachtrij zien als garantie dat een beslissing op tijd valt.", "Een batchbestand per uur kiezen voor een check die een pallet moet stoppen."],
        ["Restarting an interface or raising retries for a fixed error.", "Booking completions by hand and emptying the queue as the fix.", "Seeing a queue as a guarantee that a decision arrives in time.", "Choosing an hourly batch file for a check that has to stop a pallet."],
      ),
      4: L(
        ["Een update beoordelen op wat hij raakt en hoe je terug kunt: bekende problemen in de release notes boven het versienummer, het einde van ondersteuning als reden om te plannen, en een rollback die iemand kan beslissen."],
        ["Judge an update on what it touches and how you can get back: known issues in the release notes above the version number, end of support as a reason to plan, and a rollback that someone can decide."],
        ["Een patch zien als zonder risico, ook met een bekend probleem in de notes.", "Een bekend probleem op één productielijn uitproberen in plaats van in acceptatie.", "Patches voortaan overslaan omdat ze nieuwe problemen kunnen geven.", "Einde van ondersteuning lezen als 'de software stopt' of als reden om direct te upgraden.", "Een reservedatum zien als rollbackplan."],
        ["Seeing a patch as free of risk, even with a known issue in the notes.", "Trying a known issue on one production line instead of in acceptance.", "Skipping patches from now on because they can bring new problems.", "Reading end of support as 'the software stops' or as a reason to upgrade at once.", "Seeing a reserve date as a rollback plan."],
      ),
    },
  },
};
