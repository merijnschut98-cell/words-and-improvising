// Blueprint eng.ot: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.ot',
  topics: {
    levels: {
      1: L(
        ["Een systeem of beslissing op een ISA-95-niveau plaatsen aan de hand van de tijdschaal, en zien wat een uitval op niveau 3 of 4 met de lijn doet."],
        ["Place a system or decision on an ISA-95 level by its timescale, and see what an outage at level 3 or 4 does to the line."],
        ["Denken dat de lijn stilvalt zodra een systeem boven de PLC uitvalt.","Het MES zien als een rapportagetool die niemand tijdens de dienst nodig heeft.","Een beslissing van seconden en een van maanden op hetzelfde niveau zetten."],
        ["Thinking the line stops as soon as a system above the PLC fails.","Seeing the MES as a reporting tool that nobody needs during the shift.","Putting a decision of seconds and one of months at the same level."],
      ),
      2: L(
        ["Het functiemodel van ISA-95 en de netwerkkijk van Purdue uit elkaar houden, en nieuw verkeer in de lagen plaatsen."],
        ["Keep the functional model of ISA-95 and the network view of Purdue apart, and place new traffic in the layers."],
        ["Denken dat een systeem in elk model één niveaunummer heeft.","Niveau 5 zien als nieuwe naam voor bedrijfsplanning.","Een kantoorsysteem rechtstreeks bij de PLC’s laten komen, met een leesaccount of een tijdelijke firewallregel.","Een tijdelijke firewallregel zien als geen nieuw datapad."],
        ["Thinking a system has one level number in every model.","Seeing level 5 as a new name for business planning.","Letting an office system reach the PLCs directly, with a read account or a temporary firewall rule.","Seeing a temporary firewall rule as no new data path."],
      ),
      3: L(
        ["De apparatuurhiërarchie en MOM gebruiken om te beoordelen welk MOM-werkgebied een pakket dekt en welk een ander systeem blijft doen, en om meetwaarden op de juiste diepte en met vaste namen te benoemen."],
        ["Use the equipment hierarchy and MOM to judge which MOM area a package covers and which another system keeps doing, and to name measurements at the right depth with fixed names."],
        ["Denken dat het MES zelf alle vier de MOM-werkgebieden moet dekken.","Te grof of te fijn meten zien als een kwestie van smaak.","Een pad met verwisselde, samengevoegde of ontbrekende lagen een kleine afwijking noemen.","De woorden van de leverancier als naamgeving overnemen."],
        ["Thinking the MES itself must cover all four MOM areas.","Seeing measuring too coarse or too fine as a matter of taste.","Calling a path with swapped, merged or missing layers a small deviation.","Taking the supplier’s words as the naming."],
      ),
      4: L(
        ["Per taak kiezen waar die hoort, met reactietijd, uitval en eigenaar als maat, en site-autonomie toetsbaar maken, ook voor de data na herstel."],
        ["Choose per task where it belongs, with response time, outage and owner as the measures, and make site autonomy testable, including the data after recovery."],
        ["Een snelle reactie in de cloud laten lopen omdat daar het beste model draait.","Een tweede lijn of datacenter zien als bewijs van autonomie.","Een test geslaagd noemen omdat de lijn doorloopt, zonder te kijken of de data na herstel compleet is."],
        ["Running a fast reaction in the cloud because the best model runs there.","Seeing a second line or data centre as proof of autonomy.","Calling a test passed because the line keeps running, without checking that the data is complete after recovery."],
      ),
    },
    stack: {
      1: L(
        ["Weten welk systeem welk gegeven bewaart, en herkennen wat stamdata is en wat bij één order hoort."],
        ["Know which system keeps which piece of data, and recognise what is master data and what belongs to one order."],
        ["Traceerbaarheid zoeken in het ERP of in de PLC.","Een orderhoeveelheid of een afkeuraantal als stamdata zien.","Alle gegevens van een order in één systeem verwachten.","Het recept in het MES zien als wat de pers nu werkelijk doet."],
        ["Looking for traceability in the ERP or in the PLC.","Seeing an order quantity or a scrap count as master data.","Expecting all data of an order in one system.","Seeing the recipe in the MES as what the press is actually doing now."],
      ),
      2: L(
        ["De richting en frequentie van de uitwisselingen volgen, en zien hoe een recept, een gemiste of dubbele terugmelding de voorraad of het proces raakt."],
        ["Follow the direction and the frequency of the exchanges, and see how a recipe, a missed or duplicate confirmation hits stock or the process."],
        ["Denken dat een recept met de hand overtypen alleen tijd kost.","De oorzaak van een voorraadverschil in de norm of bij het magazijn zoeken.","Elke uitwisseling even vaak laten lopen.","Elk voorraadverschil aan niet teruggemelde afkeur wijten, ook als het ERP juist minder toont dan er ligt."],
        ["Thinking that retyping a recipe by hand only costs time.","Looking for the cause of a stock difference in the standard or at the warehouse.","Letting every exchange run equally often.","Blaming every stock difference on unconfirmed scrap, even when the ERP shows less than is there."],
      ),
      3: L(
        ["Een telleroverloop van een reset onderscheiden en een koppeling zo ontwerpen dat geen stuk verloren gaat en regels niet in een getal verstopt zitten."],
        ["Tell a counter rollover from a reset and design an interface so that no part is lost and rules are not hidden in a number."],
        ["Elke lagere stand als overloop zien.","Een verwisseld of gemist stuk aan een overloop of een klok wijten in plaats van aan een ontbrekende bevestiging.","Een vast getal in de koppeling als betrouwbare correctie zien.","Een grotere teller zien als oplossing voor gemiste stukken."],
        ["Seeing every lower reading as a rollover.","Blaming a swapped or missed part on a rollover or a clock instead of a missing confirmation.","Seeing a fixed number in the interface as a reliable correction.","Seeing a bigger counter as the fix for missed parts."],
      ),
      4: L(
        ["Een onverklaard verschil tussen twee systemen als stille storing herkennen, het uitsplitsen om de oorzaak te vinden, en één leidend systeem per gegeven kiezen."],
        ["Recognise an unexplained difference between two systems as a silent failure, split it to find the cause, and pick one system of record per piece of data."],
        ["Een verschil binnen de marge noemen zonder het te verklaren.","Het ERP elke nacht overschrijven met het MES.","De PLC-waarde als stamdata zien omdat hij het nauwkeurigst is.","Meer terugmelden zien als oplossing voor een lekkende koppeling."],
        ["Calling a difference within tolerance without explaining it.","Overwriting the ERP with the MES every night.","Seeing the PLC value as master data because it is the most accurate.","Seeing more frequent confirmation as the fix for a leaking interface."],
      ),
    },
    protocols: {
      1: L(
        ["Het sample-interval op de snelheid van het proces afstemmen en weten waarvoor je historie bewaart."],
        ["Match the sample interval to the speed of the process and know what history is kept for."],
        ["Denken dat een historian pieken tussen twee uitlezingen bewaart.","De PLC de historie laten nodig hebben voor zijn regelkring.","Denken dat de PLC bij een uitgevallen sensor terugvalt via de historian.","Een vlakke lijn voor een echte meting houden zonder naar de kwaliteit te kijken."],
        ["Thinking a historian keeps peaks between two readings.","Thinking the PLC needs the history for its control loop.","Thinking the PLC falls back on the historian when a sensor fails.","Taking a flat line for a real measurement without looking at the quality."],
      ),
      2: L(
        ["Een OPC UA-verbinding beoordelen op vertrouwen tussen client en server, abonnementen en wat certificaten kunnen breken."],
        ["Judge an OPC UA connection on trust between client and server, subscriptions, and what certificates can break."],
        ["Een weigering van een client aan de poort of aan het ontbreken van een companion specification wijten.","Sneller pollen zien als de oplossing voor te veel verkeer.","De beveiliging uitzetten om bandbreedte te winnen.","Een verbinding die ineens faalt aan het informatiemodel wijten.","Een melding “nog niet geldig” voor een verlopen certificaat houden, terwijl de klok fout staat."],
        ["Blaming a client’s refusal on the port or on a missing companion specification.","Seeing slower polling as the fix for too much traffic.","Switching off security to win bandwidth.","Blaming a sudden failure on the information model.","Taking a “not yet valid” message for an expired certificate when the clock is wrong."],
      ),
      3: L(
        ["Wildcards, retained message, last will en QoS toepassen op een situatie, en berichten zo ontwerpen dat dubbelen geen kwaad doen."],
        ["Apply wildcards, retained message, last will and QoS to a situation, and design messages so that duplicates do no harm."],
        ["Denken dat een plus meerdere lagen dekt, of een abonnement met een plus op de laatste laag ook de lagen eronder.","Het retained-kenmerk zien als iets dat de actuele toestand garandeert.","QoS 2 zien als bescherming tegen een weggevallen apparaat.","Een bericht met “+1” veilig vinden zolang de bezorging exact is."],
        ["Thinking a plus covers several layers, or that a subscription with a plus on the last layer also covers the layers below.","Seeing the retained flag as something that guarantees the current state.","Seeing QoS 2 as protection against a device that dropped out.","Finding a “+1” message safe as long as delivery is exact."],
      ),
      4: L(
        ["Een UNS-voorstel kritisch lezen: wat “standaard” wel en niet zegt, en hoe de structuur van topics lezers helpt."],
        ["Read a UNS proposal critically: what “standard” does and does not say, and how the structure of topics helps readers."],
        ["Een UNS als norm zien waar je nergens aan vastzit.","Een tak per bronsysteem zien als vanzelfsprekende structuur.","Denken dat MQTT een structuur van topics voorschrijft.","Een UNS zien als vervanger van de historian.","Denken dat Sparkplug of een andere standaard de afspraken over namen, gegevens en eigenaren overbodig maakt."],
        ["Seeing a UNS as a standard that cannot lock you in.","Seeing a branch per source system as the obvious structure.","Thinking MQTT prescribes a structure of topics.","Seeing a UNS as a replacement for the historian.","Thinking Sparkplug or another standard makes agreements on names, data and owners unnecessary."],
      ),
    },
    convergence: {
      1: L(
        ["Een grijs gebied of schaduw-IT aanpakken door eerst vast te leggen wie wat doet en wie eigenaar is."],
        ["Handle a grey area or shadow IT by first fixing who does what and who owns it."],
        ["Het apparaat meteen bijwerken zonder de verantwoordelijkheid te regelen.","Een niet goedgekeurd systeem direct uitzetten.","Een systeem dat werkt met rust laten.","Het overdragen aan IT zonder de maker te betrekken."],
        ["Updating the device at once without settling responsibility.","Switching off an unapproved system straight away.","Leaving a system that works alone.","Handing it to IT without involving its maker."],
      ),
      2: L(
        ["Bij een patch, een lek of een fase-uit de juiste reactie kiezen met vrijgegeven patches, venster en compenserende maatregelen."],
        ["Choose the right response to a patch, a hole or a phase-out, with qualified patches, window and compensating controls."],
        ["Een niet vrijgegeven patch meteen overal installeren.","Bij een kritiek lek niets doen tot het venster.","Een PLC pas vervangen als hij stuk is.","Denken dat een PLC en een Windows-pc even lang meegaan.","Alle meldingen van een beveiligingsprogramma installeren, ook patches die de bouwer niet heeft vrijgegeven."],
        ["Installing an unqualified patch everywhere at once.","Doing nothing about a critical hole until the window.","Replacing a PLC only when it breaks.","Thinking a PLC and a Windows PC last equally long.","Installing everything a security tool reports, including patches the builder has not qualified."],
      ),
      3: L(
        ["Wijzigingsbeheer toepassen op PLC’s: verschil met de referentieversie, veiligheidsfuncties en de waarde van een actuele back-up."],
        ["Apply change control to PLCs: difference from the baseline, safety functions and the value of a current backup."],
        ["Een afwijking blind terugzetten of blind goedkeuren.","Elke kleine online wijziging zonder validatie van de veiligheid vinden.","Denken dat een back-up altijd het draaiende programma bevat."],
        ["Restoring or approving a deviation blindly.","Finding every small online change fine without safety validation.","Thinking a backup always holds the running program."],
      ),
      4: L(
        ["Rollen volgens IEC 62443 gebruiken bij uitbesteding en een norm toetsbaar maken met een meetpunt dat gedrag meet."],
        ["Use the IEC 62443 roles when outsourcing and make a standard testable with a measure of behaviour."],
        ["Denken dat uitbesteden de eindverantwoordelijkheid overdraagt.","Verantwoordelijkheid gelijk verdelen over eigenaar en dienstverlener.","Contracten of trainingen tellen als bewijs van naleving.","Het aantal firewall-uitzonderingen als directe maat voor een remote-standaard zien."],
        ["Thinking outsourcing hands over ultimate responsibility.","Splitting responsibility equally between owner and service provider.","Counting contracts or training as proof of compliance.","Seeing the number of firewall exceptions as a direct measure of a remote-access standard."],
      ),
    },
  },
};
