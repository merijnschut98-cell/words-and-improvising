// Blueprint eng.itbasics: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with IT and engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.itbasics',
  topics: {
    network: {
      1: L(
        ["Een netwerkprobleem terugbrengen tot adres, subnet, router of naam: wat een vast adres nodig heeft, welke adressen bruikbaar zijn en welk verschijnsel bij DNS, DHCP of een ontbrekende regel hoort."],
        ["Reduce a network problem to address, subnet, router or name: what needs a fixed address, which addresses are usable and which symptom belongs to DNS, DHCP or a missing rule."],
        ["Een kortere DHCP-leasetijd zien als manier om een adres stabiel te maken.", "Het eerste of het laatste adres van een subnet als bruikbaar zien.", "Een geldig adres en een bereikte router zien als bewijs dat de server ook bereikbaar is.", "Elk probleem met een naam toeschrijven aan de firewall."],
        ["Seeing a shorter DHCP lease as a way to make an address stable.", "Seeing the first or last address of a subnet as usable.", "Taking a valid address and a reachable router as proof that the server is reachable too.", "Blaming the firewall for every problem with a name."],
      ),
      2: L(
        ["Firewallregels en VLAN’s lezen zoals ze werken: een regel geldt in één richting, een poort bepaalt het VLAN, en tussen VLAN’s staat een router of firewall."],
        ["Read firewall rules and VLANs as they work: a rule holds in one direction, a port decides the VLAN, and a router or firewall sits between VLANs."],
        ["Denken dat een regel in beide richtingen werkt.", "Een bestaande regel verbreden of de poort aanpassen in plaats van een nieuwe, specifieke regel aan te vragen.", "Een VLAN zien als versleuteling.", "Denken dat elk VLAN een eigen fysieke switch nodig heeft."],
        ["Thinking a rule works in both directions.", "Widening an existing rule or changing its port instead of asking for a new, specific rule.", "Seeing a VLAN as encryption.", "Thinking each VLAN needs its own physical switch."],
      ),
      3: L(
        ["IT-gewoontes op de vloer toetsen aan OT-prioriteiten: patchen en scannen met beschikbaarheid en veiligheid voorop, en weten dat een netwerk zonder internet nog niet veilig is."],
        ["Test IT habits on the floor against OT priorities: patching and scanning with availability and safety first, and know that a network without internet is not yet safe."],
        ["Direct patchen omdat een kwetsbaarheid bekend is, ook zonder goedkeuring van de leverancier.", "Een systeem laten staan omdat het niet op internet zit.", "Scannen of patchen buiten een geplande stop zien als hetzelfde risico als op kantoor.", "Een besturing van het netwerk halen als standaardantwoord op elke kwetsbaarheid.", "Denken dat een netwerk zonder internetverbinding geen toegang van buiten heeft."],
        ["Patching at once because a vulnerability is known, without the supplier’s approval.", "Leaving a system alone because it is not on the internet.", "Seeing scanning or patching outside a planned stop as the same risk as in the office.", "Taking a controller off the network as the standard answer to every vulnerability.", "Thinking a network without an internet link has no access from outside."],
      ),
      4: L(
        ["Een fabrieksnetwerk beoordelen op wat er echt is: een apparatenlijst uit gemeten verkeer, en uitval van één onderdeel echt wegnemen met een tweede pad of apparaat."],
        ["Judge a plant network on what is really there: a device list built from measured traffic, and really remove the failure of one part with a second path or device."],
        ["Een oude tekening of het geheugen van een technicus als inventaris accepteren.", "Beginnen met segmenteren voordat bekend is welk verkeer er is.", "Een reserve op de plank zien als redundantie.", "Een UPS of snellere poorten zien als oplossing voor een single point of failure."],
        ["Accepting an old diagram or a technician’s memory as the inventory.", "Starting to segment before it is known what traffic there is.", "Seeing a spare on the shelf as redundancy.", "Seeing a UPS or faster ports as the answer to a single point of failure."],
      ),
    },
    cloud: {
      1: L(
        ["Zien wat een virtuele machine losmaakt van hardware, en welke systemen bij een wegvallende internetverbinding de lijn stilleggen en dus lokaal horen."],
        ["See what a virtual machine detaches from hardware, and which systems stop the line when the internet drops and so belong locally."],
        ["De nieuwste softwareversie op nieuwe hardware forceren, ook als de leverancier die niet ondersteunt.", "Wachten tot oude hardware uitvalt.", "Denken dat een cloudaanbieder de ondersteunde versie van software bepaalt.", "Rapporten en archieven even kritiek vinden voor de lijn als een recept."],
        ["Forcing the newest software version on new hardware, even when the supplier does not support it.", "Waiting for old hardware to fail.", "Thinking a cloud provider decides which version of software is supported.", "Finding reports and archives as critical to the line as a recipe."],
      ),
      2: L(
        ["Het juiste dienstmodel kiezen uit wat je zelf wilt bepalen, en zien dat vertraging en updateritme van een aanbieder bij wat je regelt horen."],
        ["Choose the right service model from what you want to decide yourself, and see that delay and a provider’s update rhythm belong to what you arrange."],
        ["Een snellere lijn of een grotere virtuele machine zien als oplossing voor vertraging door afstand.", "Een andere regio zien als garantie voor een vaste reactietijd.", "Denken dat een leverancier schermen voor je bevriest.", "SaaS zien als iets waarbij de klant niets meer regelt."],
        ["Seeing a faster line or a bigger virtual machine as the answer to delay caused by distance.", "Seeing another region as a guarantee of a fixed response time.", "Thinking a supplier freezes the screens for you.", "Seeing SaaS as something where the customer arranges nothing any more."],
      ),
      3: L(
        ["Een back-upopzet beoordelen op wat hij kan verliezen en kan overleven: de volgorde van RPO’s en het verschil tussen een extra kopie en een kopie die niet te wijzigen is."],
        ["Judge a backup set-up on what it can lose and survive: the order of RPOs and the difference between an extra copy and a copy that cannot be changed."],
        ["Vaker een back-up naar dezelfde schijf zien als bescherming tegen ransomware.", "Een tweede schijf op hetzelfde netwerk zien als een onafhankelijke kopie.", "Een virusscanner zien als vervanging van een back-up.", "Een kortere RPO zien als gratis."],
        ["Seeing more frequent backups to the same disk as protection against ransomware.", "Seeing a second disk on the same network as an independent copy.", "Seeing a virus scanner as a replacement for a backup.", "Seeing a shorter RPO as free."],
      ),
      4: L(
        ["Beschikbaarheid lezen vanuit de operator: de zwakste schakel van een keten, wat een SLA wel en niet dekt, en wat gegevens laat overleven bij uitval van de verbinding."],
        ["Read availability from the operator’s side: the weakest link of a chain, what an SLA does and does not cover, and what lets data survive a loss of the link."],
        ["Een hogere beschikbaarheid van de sterkste schakel zien als verbetering van de keten.", "Gepland onderhoud zien als meegeteld in de SLA.", "Een korting op de rekening zien als vergoeding van de productieschade.", "Een gestreamde waarde zonder lokale opslag zien als veilig bij uitval.", "Meer bandbreedte zien als oplossing voor een uitval."],
        ["Seeing higher availability of the strongest link as an improvement of the chain.", "Seeing planned maintenance as counted in the SLA.", "Seeing a fee discount as compensation for production damage.", "Seeing a streamed value without local storage as safe during an outage.", "Seeing more bandwidth as the answer to an outage."],
      ),
    },
    data: {
      1: L(
        ["Een gegeven volgen via sleutels, en zien waarom elk gegeven op één plek hoort en wat er gebeurt als een rij verdwijnt waar een vreemde sleutel naar wijst."],
        ["Follow a piece of data through keys, and see why each piece belongs in one place and what happens when a row disappears that a foreign key points to."],
        ["Het gewicht zoeken in de tabel die alleen het artikelnummer heeft.", "Gegevens met een macro of datumkolom bijhouden in plaats van op één plek.", "Denken dat een database vreemde sleutels zelf corrigeert.", "Denken dat een rij een eigen kopie van de naam bewaart ‘voor deze situatie’."],
        ["Looking for the weight in the table that holds only the item number.", "Keeping data right with a macro or a date column instead of in one place.", "Thinking a database corrects foreign keys by itself.", "Thinking a row keeps its own copy of the name ‘for this situation’."],
      ),
      2: L(
        ["Een query lezen en zien wat ze telt: wat de WHERE weglaat, en welke functie bij welke vraag hoort."],
        ["Read a query and see what it counts: what the WHERE leaves out, and which function goes with which question."],
        ["De GROUP BY de schuld geven van een te laag aantal.", "Denken dat COUNT(*) rijen met een lege reden overslaat.", "Een JOIN zoeken in een query die er geen heeft.", "SUM, AVG of MAX kiezen voor een vraag over aantallen."],
        ["Blaming the GROUP BY for a count that is too low.", "Thinking COUNT(*) skips rows with an empty reason.", "Looking for a JOIN in a query that has none.", "Choosing SUM, AVG or MAX for a question about numbers."],
      ),
      3: L(
        ["Een verschil tussen rapporten herleiden tot tijd, verversing of lading: een dienst van negen uur, een gedeeltelijke ETL-lading, en de weg van een cijfer naar de grafiek."],
        ["Trace a difference between reports to time, refresh or load: a nine-hour shift, a partial ETL load, and the path of a figure to the chart."],
        ["Een percentage boven 100 zien als sneller draaien van de machine.", "Het datawarehouse de schuld geven van een dubbele lading.", "Een gedeeltelijke lading zien als bewijs dat er niets is geproduceerd.", "Het dashboard de schuld geven in plaats van het verversmoment te tonen.", "Denken dat het MES-scherm en de grafiek op hetzelfde moment dezelfde cijfers hebben."],
        ["Seeing a percentage above 100 as the machine running faster.", "Blaming the data warehouse for a double load.", "Seeing a partial load as proof that nothing was produced.", "Blaming the dashboard instead of showing the refresh time.", "Thinking the MES screen and the chart show the same figures at the same moment."],
      ),
      4: L(
        ["Een dashboard doorgronden op dubbeltelling en lege velden: fan-out en verdwijnende rijen bij een join, en wat NULL met sommen en gemiddelden doet."],
        ["See through a dashboard on double counting and empty fields: fan-out and vanishing rows in a join, and what NULL does to sums and averages."],
        ["Een fan-out wegdelen met een gemiddelde.", "Een onderdeel boeken op elke order om de join te laten kloppen.", "Vaker verversen als oplossing voor ontbrekende orders.", "NULL lezen als nul minuten.", "Nullen invullen zien als betrouwbaarder maken."],
        ["Dividing a fan-out away with an average.", "Booking a part on a work order to make the join work.", "Refreshing more often as the answer to missing orders.", "Reading NULL as zero minutes.", "Seeing the filling in of zeros as making it more reliable."],
      ),
    },
    software: {
      1: L(
        ["Een storing in een applicatie lokaliseren met het client-servermodel, en toegang regelen met persoonlijke accounts en rollen."],
        ["Locate a fault in an application with the client-server model, and arrange access with personal accounts and roles."],
        ["Bij uitval van twee lijnen eerst de server of de database verdenken terwijl een derde lijn werkt.", "Een gedeeld account of het account van een collega gebruiken voor tijdelijk personeel.", "Tijdelijk personeel de rechten van een ploegleider geven.", "Een wachtwoord wijzigen zien als vervanging van een persoonlijk account."],
        ["Suspecting the server or database first when two lines fail but a third works.", "Using a shared account or a colleague’s account for temporary staff.", "Giving temporary staff the rights of a shift leader.", "Seeing a password change as a replacement for a personal account."],
      ),
      2: L(
        ["Een koppeling lezen: wiens probleem een statuscode aanwijst, wanneer realtime of batch past, en wat een verzoek of middleware doet."],
        ["Read an interface: whose problem a status code points to, when real-time or batch fits, and what a request or middleware does."],
        ["Een 5xx-code zien als fout van de afzender.", "Een 503 lezen als een ontbrekende order of een ongeldige login.", "Realtime zien als altijd beter.", "Denken dat realtime en een dagrapport niet te combineren zijn."],
        ["Seeing a 5xx code as the sender’s fault.", "Reading a 503 as a missing order or an invalid login.", "Seeing real-time as always better.", "Thinking real-time and a daily report cannot be combined."],
      ),
      3: L(
        ["Een koppeling bij fouten laten kloppen: een foutwachtrij met één steeds terugkerende fout lezen als mappinggat, en synchroon kiezen waar een antwoord nodig is voor de volgende stap."],
        ["Keep an interface right when it fails: read an error queue with one recurring error as a mapping gap, and choose synchronous where an answer is needed before the next step."],
        ["Een koppeling herstarten of vaker opnieuw laten proberen bij een vaste fout.", "Afmeldingen met de hand boeken en de wachtrij leegmaken als oplossing.", "Een wachtrij zien als garantie dat een beslissing op tijd valt.", "Een batchbestand per uur kiezen voor een check die een pallet moet stoppen."],
        ["Restarting an interface or raising retries for a fixed error.", "Booking completions by hand and emptying the queue as the fix.", "Seeing a queue as a guarantee that a decision arrives in time.", "Choosing an hourly batch file for a check that has to stop a pallet."],
      ),
      4: L(
        ["Een update beoordelen op wat hij raakt en hoe je terug kunt: acceptatie met eigen koppelingen, release notes boven het versienummer, en een rollback die iemand kan beslissen."],
        ["Judge an update on what it touches and how you can get back: acceptance with your own interfaces, release notes above the version number, and a rollback that someone can decide."],
        ["Een demo-omgeving met voorbeelddata zien als acceptatietest.", "Een minor update zien als iets dat rapporten nooit verandert.", "Een update overslaan omdat een wijziging tot verkeerde cijfers kan leiden.", "Een reservedatum zien als rollbackplan.", "Een test in dezelfde demo-omgeving herhalen zien als acceptatie."],
        ["Seeing a demo environment with sample data as an acceptance test.", "Seeing a minor update as something that never changes reports.", "Skipping an update because a change can lead to wrong numbers.", "Seeing a reserve date as a rollback plan.", "Seeing a repeat of the test in the same demo environment as acceptance."],
      ),
    },
  },
};
