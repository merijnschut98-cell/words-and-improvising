// Blueprint eng.cyber: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with IT and engineers, not how to calculate; no calculation items in this bank.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });
export default {
  module: "eng.cyber",
  topics: {
    basics: {
      1: L(
        ["Een gebeurtenis of maatregel koppelen aan vertrouwelijkheid, integriteit of beschikbaarheid, risico lezen als kans maal schade (een maatregel kan de kans of de schade verkleinen) en zien dat het risico stijgt zodra een dreiging bij een kwetsbaarheid kan."],
        ["Link an event or measure to confidentiality, integrity or availability, read risk as chance times damage (a measure can lower the chance or the damage) and see that risk goes up as soon as a threat can reach a vulnerability."],
        ["Elke maatregel zien als iets dat de kans verkleint, terwijl back-ups en een handmatige procedure de schade beperken.", "Een stilletjes gewijzigde instelling of recept als vertrouwelijkheidsprobleem zien.", "Een stroomstoring of ransomware als integriteitsprobleem zien.", "Beveiliging zien als alleen geheimhouding.", "Een lek zelf een dreiging noemen, of het risico alleen van het lek laten afhangen en niet van wie erbij kan."],
        ["Seeing every measure as lowering the chance, while backups and a manual procedure limit the damage.", "Seeing a quietly changed setting or recipe as a confidentiality problem.", "Seeing a power cut or ransomware as an integrity problem.", "Seeing security as secrecy only.", "Calling a flaw itself a threat, or letting the risk depend on the flaw alone and not on who can reach it."],
      ),
      2: L(
        ["Phishing en CEO-fraude tegengaan met procedures in plaats van argwaan alleen: controleren via een kanaal dat je al had (een beller die details kent is nog niet echt), en melden zien als het belangrijkste, ook na een klik."],
        ["Counter phishing and CEO fraud with procedures rather than suspicion alone: verify through a channel you already had (a caller who knows details is not yet genuine), and see reporting as what counts most, even after a click."],
        ["Een beller geloven omdat hij details als een serienummer kent, of controleren via een naam, afdeling of mailadres dat de beller zelf aanlevert.", "Het klikpercentage zien als de maat voor veiligheid en een daling van het aantal meldingen negeren.", "Een telefonische bevestiging boven een vaste werkwijze met twee handtekeningen stellen.", "Alle aanvallen zien als massale mailings en spear-phishing niet herkennen."],
        ["Believing a caller because he knows details such as a serial number, or verifying through a name, department or mail address that the caller supplies himself.", "Treating the click rate as the measure of safety and ignoring a fall in reports.", "Putting a phone confirmation above a fixed procedure with two signatures.", "Seeing every attack as a mass mailing and not recognising spear phishing."],
      ),
      3: L(
        ["Wachtwoord- en MFA-keuzes beoordelen op wat ze echt tegenhouden: lengte en uniekheid boven tekenregels, een nieuw wachtwoord bij een lek in plaats van een vaste termijn, MFA tegen hergebruikte wachtwoorden, en de beperkte middelen eerst naar de accounts die het verst reiken."],
        ["Judge password and MFA choices on what they really stop: length and uniqueness over character rules, a new password after a leak rather than a fixed interval, MFA against reused passwords, and limited budget first for the accounts that reach furthest."],
        ["Een kortere wijzigingstermijn of meer tekentypen zien als sterker.", "Een gelekt wachtwoord laten staan tot de volgende geplande wijziging.", "Een virusscanner of accountblokkade tegen credential stuffing zien als oplossing.", "Hardwaresleutels eerst aan alle kantoormedewerkers geven in plaats van aan de accounts die het verst reiken."],
        ["Seeing a shorter change interval or more character types as stronger.", "Leaving a leaked password in place until the next scheduled change.", "Seeing a virus scanner or account lock-out as the answer to credential stuffing.", "Giving hardware keys first to the whole office instead of to the accounts that reach furthest."],
      ),
      4: L(
        ["Minimale rechten toepassen op accounts: de schade van een overname volgt de reikwijdte, en persoonlijke accounts met rollen vervangen een gedeelde login, ook op een engineeringwerkstation."],
        ["Apply least privilege to accounts: the damage of a takeover follows its reach, and personal accounts with roles replace a shared login, on an engineering workstation too."],
        ["Een papieren logboek of een slot op de deur zien als vervanging van herleidbaarheid van gebruikers.", "Denken dat een engineeraccount niet meer schade kan doen dan een operatoraccount.", "Een tweede persoon bij het werkstation zien als vervanging van personal accounts.", "Persoonlijke accounts geven zonder de PLC-rol te beperken tot wie die nodig heeft."],
        ["Seeing a paper log or a door lock as a replacement for traceability of users.", "Thinking an engineer account cannot do more damage than an operator account.", "Seeing a second person at the workstation as a replacement for personal accounts.", "Giving personal accounts without limiting the PLC role to those who need it."],
      ),
    },
    ot: {
      1: L(
        ["De drie IEC 62443-rollen aan taken koppelen en gelaagde verdediging toepassen: een extra laag moet iets anders doen dan de laag ervoor."],
        ["Link the three IEC 62443 roles to tasks and apply defence in depth: an extra layer must do something different from the layer before it."],
        ["Een tweede firewall van hetzelfde type zien als extra diepte.", "Een auditrapport of snellere lijn zien als extra beveiligingslaag.", "Beveiliging van de installatie alleen bij de IT-afdeling of alleen bij de integrator leggen.", "De leverancier van het product en de dienstverlener door elkaar halen."],
        ["Seeing a second firewall of the same type as extra depth.", "Seeing an audit report or a faster line as an extra security layer.", "Placing the security of the installation with the IT department only or with the integrator only.", "Mixing up the product supplier and the service provider."],
      ),
      2: L(
        ["Zones en conduits tekenen zoals ze echt zijn: een conduit is elke verbinding met data tussen zones, en de indeling volgt functie, risico en eigenaar, niet merk of gebouw; wat een externe partij beheert, krijgt een eigen zone."],
        ["Draw zones and conduits as they really are: a conduit is any connection that carries data between zones, and the layout follows function, risk and owner, not brand or building; what an outside party runs gets a zone of its own."],
        ["Een lijn die een externe partij beheert in dezelfde zone zetten omdat merk en hal gelijk zijn.", "Een voeding of sirenelus zonder data zien als conduit.", "Draadloze verbindingen en replicatietaken vergeten als conduit.", "De DMZ zien als plek voor een productielijn van een externe partij."],
        ["Putting a line run by an outside party in the same zone because brand and hall are the same.", "Seeing a power supply or siren loop without data as a conduit.", "Forgetting wireless links and replication jobs as conduits.", "Seeing the DMZ as the place for a production line of an outside party."],
      ),
      3: L(
        ["Securitylevels lezen als rij van zeven met een doel-, capaciteits- en bereikt niveau, het doelniveau van een zone afleiden uit de risicobeoordeling (ergere gevolgen, strenger doel), en een incident beoordelen tegen het aanvallersprofiel van de SL."],
        ["Read security levels as a row of seven with a target, capability and achieved level, derive the target level of a zone from its risk assessment (worse consequences, stricter target), and judge an incident against the attacker profile of the SL."],
        ["Het doelniveau laten volgen uit de prijs of leeftijd van apparaten, of uit het bedrijf in plaats van uit de zone.", "Een vals certificaat of nutteloze SL’s concluderen als een sterkere aanvaller toeslaat.", "Capaciteit en bereikt niveau door elkaar halen.", "Een zone beoordelen op het aantal firewalls in plaats van op risico."],
        ["Letting the target level follow from the price or age of devices, or from the company instead of the zone.", "Concluding a false certificate or that SLs are useless when a stronger attacker strikes.", "Mixing up capability and achieved level.", "Rating a zone by its number of firewalls instead of by risk."],
      ),
      4: L(
        ["Patchen in OT risicogestuurd plannen: eerst wat bereikbaar is en misbruikt wordt, weten wat je hebt (assetinventaris) om een melding snel te beantwoorden, en een compenserende maatregel kiezen die de route dichtzet, met eigenaar en einddatum."],
        ["Plan patching in OT by risk: first what is reachable and exploited, know what you have (asset inventory) to answer an advisory quickly, and choose a compensating measure that closes the route, with an owner and an end date."],
        ["De CVSS-score alleen als volgorde gebruiken, zonder bereikbaarheid en misbruik.", "Een actieve scan op draaiende lijnen zien als manier om te weten wat je hebt.", "Een virusscanner of wekelijks wisselende wachtwoorden zien als compenserende maatregel voor een netwerklek.", "Een lijn maandenlang loskoppelen in plaats van de route naar het lek dicht te zetten."],
        ["Using the CVSS score alone as the order, without reachability and exploitation.", "Seeing an active scan on running lines as the way to know what you have.", "Seeing a virus scanner or weekly changing passwords as a compensating measure for a network flaw.", "Cutting a line off for months instead of closing the route to the flaw."],
      ),
    },
    rules: {
      1: L(
        ["De vier plichten van de Cyberbeveiligingswet aan concrete handelingen koppelen en weten wie toezicht houdt en waar je meldt."],
        ["Link the four obligations of the Dutch Cybersecurity Act to concrete actions and know who supervises and where you report."],
        ["De NCSC zien als toezichthouder die boetes oplegt.", "Een melding aan politie of verzekeraar zien als de wettelijke melding.", "Zorgplicht, meldplicht en registratieplicht door elkaar halen.", "Toezicht zien als iets wat het bedrijf zelf doet."],
        ["Seeing the NCSC as the supervisor that imposes fines.", "Seeing a report to the police or insurer as the statutory report.", "Mixing up the duty of care, reporting and registration obligations.", "Seeing supervision as something the company does itself."],
      ),
      2: L(
        ["Bepalen of een bedrijf eronder valt met sector én omvang: genoemde maakindustrie en levensmiddelen (ook groothandel) boven de drempel vallen eronder, niet-genoemde sectoren niet, en grote bedrijven in bijlage II zijn belangrijk."],
        ["Decide whether a company is covered by sector and size: listed manufacturing and food (wholesale too) above the threshold are covered, unlisted sectors are not, and large companies in Annex II are important."],
        ["Alleen naar omvang kijken en de sector vergeten.", "Papier, kunststof, drukwerk of bouw zien als genoemde sector.", "Een groot bedrijf in bijlage II een essentiële entiteit noemen.", "Een groothandel in levensmiddelen buiten de wet plaatsen omdat hij niet zelf produceert."],
        ["Looking at size only and forgetting the sector.", "Seeing paper, plastics, printing or construction as a listed sector.", "Calling a large company in Annex II an essential entity.", "Placing a food wholesaler outside the act because it does not produce itself."],
      ),
      3: L(
        ["De zorgplicht begrijpen en onderbouwen: ze is breed (ook uitval zonder kwade opzet), een oefening met afgeronde acties toont meer dan beleid, en het toezicht verschilt tussen essentiële (controle zonder aanleiding, in het uiterste geval schorsing van een bestuurder) en belangrijke entiteiten."],
        ["Understand and support the duty of care: it is broad (outages without malicious intent too), an exercise with closed actions shows more than policy, and supervision differs between essential entities (checks without cause, in the last resort suspension of a director) and important ones."],
        ["De zorgplicht beperken tot aanvallen met kwade opzet.", "Een beleidsstuk of leveranciersverklaring zien als bewijs dat een onderwerp op orde is.", "Denken dat toezicht, of de plichten zelf, tussen essentiële en belangrijke entiteiten niet verschillen of omgekeerd.", "Een automatische veroordeling of bewindvoerder verwachten bij een bestuur dat niet toeziet."],
        ["Limiting the duty of care to attacks with malicious intent.", "Seeing a policy or supplier statement as proof that a topic is in order.", "Thinking supervision, or the duties themselves, do not differ between essential and important entities, or the reverse.", "Expecting an automatic conviction or administrator for a board that does not oversee."],
      ),
      4: L(
        ["De meldplicht werkbaar organiseren: de klok loopt in het weekend door, dus meld vroeg met wat je weet (vroegtijdige waarschuwing binnen 24 uur) en laat beslissing en inloggegevens niet van één persoon afhangen; een incident dat ernstige verstoring kan veroorzaken is significant."],
        ["Organise the reporting obligation so it works: the clock runs at weekends, so report early with what you know (early warning within 24 hours) and do not let the decision and the login depend on one person; an incident that can cause severe disruption is significant."],
        ["De melding laten rusten tot ze compleet is, of denken dat het weekend niet meetelt voor de termijn.", "Alleen een incident dat al productie stillegt als significant zien.", "Elk geblokkeerd phishing- of virusincident als significant zien.", "Politie en verzekeraar informeren in plaats van de wettelijke melding te doen."],
        ["Letting the report wait until it is complete, or thinking the weekend does not count towards the deadline.", "Seeing only an incident that has already stopped production as significant.", "Seeing every blocked phishing or virus incident as significant.", "Informing the police and the insurer instead of making the statutory report."],
      ),
    },
    response: {
      1: L(
        ["Signalen van een aanval herkennen als afwijking van het gewone, en een oplossing uit een evaluatie bij de juiste fase van de cyclus plaatsen (een lek dichten is uitroeien; wat je leert gaat terug naar de voorbereiding)."],
        ["Recognise signs of an attack as deviations from the normal, and place a fix from a review in the right phase of the cycle (closing the flaw is eradication; what you learn goes back into preparation)."],
        ["Routinewerk zoals een aangekondigd updatevenster als aanvalsteken zien.", "Alleen een virusscannermelding als detectie zien.", "Het dichten van het lek als indamming of herstel zien in plaats van uitroeien.", "Verbeteringen uit de evaluatie in de evaluatiefase zelf laten, in plaats van terug naar de voorbereiding."],
        ["Seeing routine work such as an announced update window as a sign of attack.", "Seeing only an antivirus alert as detection.", "Seeing closing the flaw as containment or recovery instead of eradication.", "Leaving improvements from the review in the review phase instead of back into preparation."],
      ),
      2: L(
        ["Voorbereiding toetsen op wat echt werkt: een scenario doorpraten test het plan, een stappenplan per scenario helpt onder druk, en kopieën van PLC-programma’s en back-ups horen buiten bereik van het account dat een aanvaller kan overnemen."],
        ["Test preparation on what really works: talking a scenario through tests the plan, a step-by-step plan per scenario helps under pressure, and copies of PLC programs and backups belong out of reach of the account an attacker can take over."],
        ["Een plan hardop voorlezen zien als oefening.", "Een algemeen of dikker plan zien als beter dan een stappenplan per scenario.", "Een kopie op dezelfde machine, of vaker back-uppen binnen hetzelfde domein, zien als bescherming tegen ransomware.", "Een restoretest of penetratietest zien als vervanging van het toetsen van het plan."],
        ["Seeing reading the plan aloud as an exercise.", "Seeing a general or thicker plan as better than a step-by-step plan per scenario.", "Seeing a copy on the same machine, or more frequent backups inside the same domain, as protection against ransomware.", "Seeing a restore test or penetration test as a replacement for testing the plan."],
      ),
      3: L(
        ["In OT indammen zonder te breken en detecteren zonder te storen: een cel isoleren, de lijn gecontroleerd laten afronden en bewijs veiligstellen, en passief meeluisteren waar een agent niet kan."],
        ["Contain in OT without breaking things and detect without disturbing: isolate a cell, let the line finish in a controlled way and secure evidence, and listen passively where an agent cannot run."],
        ["Een besmette server meteen uitzetten.", "Opnieuw installeren voordat bewijs is veiliggesteld.", "EDR-agents of actieve scans op oude PLC’s zien als standaard.", "Wachten met indammen tot het einde van de batch."],
        ["Switching an infected server off at once.", "Reinstalling before evidence has been secured.", "Seeing EDR agents or active scans on old PLCs as standard.", "Waiting with containment until the end of the batch."],
      ),
      4: L(
        ["Herstellen en leren met nuchter oordeel: ook na betalen blijft uitroeien en schoon herstel nodig, hoofdoorzaak tot een procesgat herleiden, en bij een incident meteen de meldtermijn en voorwaarden van de cyberpolis nalezen en bewijs veiligstellen."],
        ["Recover and learn with a cool head: even after paying, eradication and a clean restore are still needed, trace the root cause to a process gap, and in an incident read the notification deadline and conditions of the cyber policy at once and secure evidence."],
        ["Betalen zien als einde van het incident.", "Een symptoom of de weg naar binnen als hoofdoorzaak zien.", "Eerst herinstalleren en de verzekeraar pas daarna informeren.", "De polis pas lezen als de claim wordt afgewezen."],
        ["Seeing paying as the end of the incident.", "Seeing a symptom or the way in as the root cause.", "Reinstalling first and informing the insurer only afterwards.", "Reading the policy only when the claim is rejected."],
      ),
    },
  },
};
