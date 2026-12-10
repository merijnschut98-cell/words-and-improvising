// Blueprint eng.cyber: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with IT and engineers, not how to calculate; no calculation items in this bank.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.cyber',
  topics: {
    basics: {
      1: L(
        ["Een gebeurtenis of maatregel koppelen aan vertrouwelijkheid, integriteit of beschikbaarheid, en risico lezen als kans maal schade: een maatregel kan de kans of de schade verkleinen."],
        ["Link an event or measure to confidentiality, integrity or availability, and read risk as chance times damage: a measure can lower the chance or the damage."],
        ["Elke maatregel zien als iets dat de kans verkleint, terwijl back-ups en een handmatige procedure de schade beperken.", "Een stilletjes gewijzigde instelling of recept als vertrouwelijkheidsprobleem zien.", "Een stroomstoring of ransomware als integriteitsprobleem zien.", "Beveiliging zien als alleen geheimhouding."],
        ["Seeing every measure as lowering the chance, while backups and a manual procedure limit the damage.", "Seeing a quietly changed setting or recipe as a confidentiality problem.", "Seeing a power cut or ransomware as an integrity problem.", "Seeing security as secrecy only."],
      ),
      2: L(
        ["Phishing en CEO-fraude tegengaan met procedures in plaats van argwaan alleen: terugbellen op een nummer dat je al had, en melden zien als het belangrijkste, ook na een klik."],
        ["Counter phishing and CEO fraud with procedures rather than suspicion alone: call back on a number you already had, and see reporting as what counts most, even after a click."],
        ["Terugbellen op het nummer uit de verdachte mail zelf.", "Het klikpercentage zien als de maat voor veiligheid en een daling van het aantal meldingen negeren.", "Een telefonische bevestiging boven een vaste werkwijze met twee handtekeningen stellen.", "Alle aanvallen zien als massale mailings en spear-phishing niet herkennen."],
        ["Calling back on the number in the suspicious mail itself.", "Treating the click rate as the measure of safety and ignoring a fall in reports.", "Putting a phone confirmation above a fixed procedure with two signatures.", "Seeing every attack as a mass mailing and not recognising spear phishing."],
      ),
      3: L(
        ["Wachtwoord- en MFA-keuzes beoordelen op wat ze echt tegenhouden: lengte en uniekheid boven tekenregels, MFA tegen hergebruikte wachtwoorden, en de beperkte middelen eerst naar de accounts die het verst reiken."],
        ["Judge password and MFA choices on what they really stop: length and uniqueness over character rules, MFA against reused passwords, and limited budget first for the accounts that reach furthest."],
        ["Een kortere wijzigingstermijn of meer tekentypen zien als sterker.", "Een virusscanner of accountblokkade tegen credential stuffing zien als oplossing.", "Hardwaresleutels eerst aan alle kantoormedewerkers geven in plaats van aan de accounts die het verst reiken.", "Denken dat een wachtwoordwijziging elke 90 dagen een gelekt wachtwoord op tijd onschadelijk maakt."],
        ["Seeing a shorter change interval or more character types as stronger.", "Seeing a virus scanner or account lock-out as the answer to credential stuffing.", "Giving hardware keys first to the whole office instead of to the accounts that reach furthest.", "Thinking a password change every 90 days makes a leaked password harmless in time."],
      ),
      4: L(
        ["Minimale rechten toepassen op accounts: de schade van een overname volgt de reikwijdte, en persoonlijke accounts met rollen vervangen een gedeelde login."],
        ["Apply least privilege to accounts: the damage of a takeover follows its reach, and personal accounts with roles replace a shared login."],
        ["Een langer gedeeld wachtwoord zien als oplossing voor een gedeeld account.", "Een slot op de deur zien als vervanging van herleidbaarheid van gebruikers.", "Denken dat een engineeraccount niet meer schade kan doen dan een operatoraccount.", "Een tweede persoon bij het werkstation zien als vervanging van personal accounts."],
        ["Seeing a longer shared password as the answer to a shared account.", "Seeing a door lock as a replacement for traceability of users.", "Thinking an engineer account cannot do more damage than an operator account.", "Seeing a second person at the workstation as a replacement for personal accounts."],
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
        ["Zones en conduits tekenen zoals ze echt zijn: een conduit is elke verbinding met data tussen zones, en de fijnheid van zones volgt het risico, niet merk of gebouw."],
        ["Draw zones and conduits as they really are: a conduit is any connection that carries data between zones, and the fineness of zones follows risk, not brand or building."],
        ["Zones indelen naar merk van de PLC’s of naar hal.", "Een voeding of sirenelus zonder data zien als conduit.", "Draadloze verbindingen en replicatietaken vergeten als conduit.", "Het aantal switches de zone-indeling laten bepalen."],
        ["Dividing zones by the brand of the PLCs or by hall.", "Seeing a power supply or siren loop without data as a conduit.", "Forgetting wireless links and replication jobs as conduits.", "Letting the number of switches decide the zone layout."],
      ),
      3: L(
        ["Securitylevels lezen als rij van zeven met een doel-, capaciteits- en bereikt niveau, en een incident beoordelen tegen het aanvallersprofiel van de SL."],
        ["Read security levels as a row of seven with a target, capability and achieved level, and judge an incident against the attacker profile of the SL."],
        ["Een SL-getal zonder doel of bereikt niveau en zonder fundamentele eis als informatief zien.", "Een vals certificaat of nutteloze SL’s concluderen als een sterkere aanvaller toeslaat.", "Capaciteit en bereikt niveau door elkaar halen.", "Een zone beoordelen op het aantal firewalls in plaats van op risico."],
        ["Seeing an SL number without target or achieved level and without foundational requirement as informative.", "Concluding a false certificate or that SLs are useless when a stronger attacker strikes.", "Mixing up capability and achieved level.", "Rating a zone by its number of firewalls instead of by risk."],
      ),
      4: L(
        ["Patchen in OT risicogestuurd plannen: eerst wat bereikbaar is en misbruikt wordt, en tijdelijke maatregelen vastleggen met eigenaar en einddatum."],
        ["Plan patching in OT by risk: first what is reachable and exploited, and record temporary measures with an owner and an end date."],
        ["Alles binnen een vaste termijn patchen, of niets aanraken zolang een lijn draait.", "De CVSS-score alleen als volgorde gebruiken, zonder bereikbaarheid en misbruik.", "Een tijdelijke firewallregel zonder einddatum laten staan.", "Patchen verdelen per afdeling in plaats van per risico."],
        ["Patching everything within a fixed term, or touching nothing while a line runs.", "Using the CVSS score alone as the order, without reachability and exploitation.", "Leaving a temporary firewall rule without an end date.", "Splitting patching per department instead of per risk."],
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
        ["Bepalen of een bedrijf eronder valt met sector én omvang: genoemde maakindustrie boven de drempel valt eronder, niet-genoemde sectoren niet, en grote bedrijven in bijlage II zijn belangrijk."],
        ["Decide whether a company is covered by sector and size: listed manufacturing above the threshold is covered, unlisted sectors are not, and large companies in Annex II are important."],
        ["Alleen naar omvang kijken en de sector vergeten.", "Papier, meubels of keramiek zien als genoemde maakindustrie.", "Een groot bedrijf in bijlage II een essentiële entiteit noemen.", "De sector bepalen uit de website of de sector van de klant."],
        ["Looking at size only and forgetting the sector.", "Seeing paper, furniture or ceramics as listed manufacturing.", "Calling a large company in Annex II an essential entity.", "Determining the sector from the website or the customer’s sector."],
      ),
      3: L(
        ["De zorgplicht onderbouwen met bewijs en kader: een oefening met afgeronde acties toont meer dan beleid, certificering is niet verplicht, en bestuurders kunnen persoonlijk worden aangesproken."],
        ["Support the duty of care with evidence and a framework: an exercise with closed actions shows more than policy, certification is not mandatory, and directors can be held personally to account."],
        ["Denken dat de wet een ISO 27001-certificaat eist.", "Een beleidsstuk of leveranciersverklaring zien als bewijs dat een onderwerp op orde is.", "Een automatische veroordeling of bewindvoerder verwachten bij een bestuur dat niet toeziet.", "Wachten op één goedgekeurde norm voordat je begint."],
        ["Thinking the act demands an ISO 27001 certificate.", "Seeing a policy or supplier statement as proof that a topic is in order.", "Expecting an automatic conviction or administrator for a board that does not oversee.", "Waiting for one approved standard before starting."],
      ),
      4: L(
        ["De meldplicht werkbaar organiseren: de klok loopt in het weekend door, dus beslissing en inloggegevens mogen niet van één persoon afhangen, en een incident dat ernstige verstoring kan veroorzaken is significant."],
        ["Organise the reporting obligation so it works: the clock runs at weekends, so the decision and the login must not depend on one person, and an incident that can cause severe disruption is significant."],
        ["Een dag wachten tot de juiste persoon terug is.", "Alleen een incident dat al productie stillegt als significant zien.", "Elk geblokkeerd phishing- of virusincident als significant zien.", "Een tweede functionaris op werkdagen zien als oplossing voor het weekend."],
        ["Waiting a day until the right person is back.", "Seeing only an incident that has already stopped production as significant.", "Seeing every blocked phishing or virus incident as significant.", "Seeing a second officer on weekdays as the answer for the weekend."],
      ),
    },
    response: {
      1: L(
        ["Signalen van een aanval herkennen als afwijking van het gewone, en een oplossing uit een evaluatie bij de juiste fase van de cyclus plaatsen."],
        ["Recognise signs of an attack as deviations from the normal, and place a fix from a review in the right phase of the cycle."],
        ["Routinewerk zoals een aangekondigd updatevenster als aanvalsteken zien.", "Alleen een virusscannermelding als detectie zien.", "Een contactlijst die niet overleefde als probleem van herstel zien.", "Detectie en indamming door elkaar halen."],
        ["Seeing routine work such as an announced update window as a sign of attack.", "Seeing only an antivirus alert as detection.", "Seeing a contact list that did not survive as a recovery problem.", "Mixing up detection and containment."],
      ),
      2: L(
        ["Voorbereiding toetsen op wat echt werkt: een scenario doorpraten test het plan, een kanaal buiten je eigen netwerk bestaat echt buiten het netwerk, en een back-up buiten het domein overleeft ransomware."],
        ["Test preparation on what really works: talking a scenario through tests the plan, a channel outside your own network is really outside it, and a backup outside the domain survives ransomware."],
        ["Een plan hardop voorlezen zien als oefening.", "Teams of een mailbox van het bedrijf zien als out-of-band kanaal.", "Vaker back-uppen binnen hetzelfde domein zien als bescherming tegen ransomware.", "Een restoretest of penetratietest zien als vervanging van het toetsen van het plan."],
        ["Seeing reading the plan aloud as an exercise.", "Seeing Teams or a mailbox of the company as an out-of-band channel.", "Seeing more frequent backups inside the same domain as protection against ransomware.", "Seeing a restore test or penetration test as a replacement for testing the plan."],
      ),
      3: L(
        ["In OT indammen zonder te breken en detecteren zonder te storen: een cel isoleren, de lijn gecontroleerd laten afronden en bewijs veiligstellen, en passief meeluisteren waar een agent niet kan."],
        ["Contain in OT without breaking things and detect without disturbing: isolate a cell, let the line finish in a controlled way and secure evidence, and listen passively where an agent cannot run."],
        ["Een besmette server meteen uitzetten.", "Opnieuw installeren voordat bewijs is veiliggesteld.", "EDR-agents of actieve scans op oude PLC’s zien als standaard.", "Wachten met indammen tot het einde van de batch."],
        ["Switching an infected server off at once.", "Reinstalling before evidence has been secured.", "Seeing EDR agents or active scans on old PLCs as standard.", "Waiting with containment until the end of the batch."],
      ),
      4: L(
        ["Herstellen en leren met nuchter oordeel: niet betalen als vanzelfsprekend, hoofdoorzaak tot een procesgat herleiden, en de voorwaarden van de cyberpolis kennen."],
        ["Recover and learn with a cool head: paying is not a given, trace the root cause to a process gap, and know the conditions of the cyber policy."],
        ["Betalen zien als enige weg zonder back-up.", "Betalen als wettelijk verboden of als zaak van de verzekeraar zien.", "Een symptoom of de weg naar binnen als hoofdoorzaak zien.", "Denken dat een verzekeraar uitkeert ongeacht de voorwaarden."],
        ["Seeing paying as the only way without a backup.", "Seeing paying as legally banned or as a matter for the insurer.", "Seeing a symptom or the way in as the root cause.", "Thinking an insurer pays out whatever the conditions."],
      ),
    },
  },
};
