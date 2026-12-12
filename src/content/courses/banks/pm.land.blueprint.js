// Blueprint pm.land: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module is the Control phase (C): it makes the improvement the standard, hands it to the line,
// holds the result and realises the benefits against the baseline from Measure.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.land',
  topics: {
    standard: {
      1: L(
        ['Een werkinstructie, een kernpunt, TWI en training op de werkplek herkennen en weten wie het beste traint.'],
        ['Recognise a work instruction, a key point, TWI and on-the-job training, and know who trains best.'],
        ['Een vaardigheid leer je het best in een klaslokaal met dia’s', 'Tevredenheid van de deelnemers laat zien dat de training werkt', 'De consultant die de nieuwe manier bedacht is de beste trainer', 'Een externe trainer met dezelfde sessie voor alle vestigingen leert de vloer de vaardigheid'],
        ['A skill is best learned in a classroom with slides', 'Participants’ satisfaction shows that the training works', 'The consultant who designed the new way is the best trainer', 'An outside trainer with the same session for every site teaches the floor the skill'],
      ),
      2: L(
        ['De takttijd uitrekenen en de cyclustijd voor de standaard kiezen uit tien gemeten rondjes.', 'De drie elementen van standaardwerk toepassen op een inpaklijn.'],
        ['Work out the takt time and choose the cycle time for the standard from ten timed rounds.', 'Apply the three elements of standardised work to a packing line.'],
        ['De standaard is het gemiddelde van de gemeten rondjes', 'De takttijd is hoe lang een operator echt over een rondje doet', 'Een rondje met een probleem hoort in de standaard', 'Standaardwerk is hetzelfde als de werkinstructie voor nieuwe medewerkers'],
        ['The standard is the average of the timed rounds', 'Takt time is how long an operator really takes for one round', 'A round with a problem belongs in the standard', 'Standardised work is the same as the work instruction for new employees'],
      ),
      3: L(
        ['Met een vaardigheidsmatrix en de regel van drie kiezen welk station als eerste getraind wordt.', 'Zien wat een matrix tot een stuurinstrument maakt.'],
        ['Use a skills matrix and the rule of three to choose which station to train first.', 'See what makes a matrix a steering tool.'],
        ['De beste operator op het lastigste station zetten dekt het gat', 'Beoordelen op gevolgde uren training is eerlijker dan op wat je ziet', 'Een matrix in het HR-systeem stuurt het werk even goed', 'Het station met de meeste mensen heeft de meeste training nodig'],
        ['Putting the best operator on the hardest station covers the gap', 'Rating on hours of training attended is fairer than rating on what you see', 'A matrix in the HR system steers the work just as well', 'The station with the most people needs the most training'],
      ),
      4: L(
        ['Een eigen werkwijze van één ploeg afwegen tegen het blad: de route van voorstel tot nieuwe versie.', 'Zien wat er na een PDCA-verbetering ontbreekt: SDCA.'],
        ['Weigh one shift’s own way against the sheet: the route from proposal to new version.', 'See what is missing after a PDCA improvement: SDCA.'],
        ['Iedereen terug naar het blad is altijd de veilige keuze', 'Na een geslaagde PDCA-proef is het werk klaar', 'Ploegen mogen hun eigen manier houden tot de volgende audit', 'De oude versie van het blad kan blijven hangen naast de nieuwe'],
        ['Putting everyone back on the sheet is the safe choice every time', 'After a successful PDCA trial the work is done', 'Shifts may keep their own way until the next audit', 'The old version of the sheet may hang next to the new one'],
      ),
    },
    handover: {
      1: L(
        ['Adoptie, ADKAR en livegang herkennen en een ontbrekende stap aanwijzen.'],
        ['Recognise adoption, ADKAR and go-live, and point to a missing step.'],
        ['Adoptie betekent dat de training is gevolgd', 'De livegang is het moment dat de verandering af is', 'ADKAR is een model voor de hele organisatie, zoals Kotter', 'Een goed bewuste groep is een groep die het ook wil'],
        ['Adoption means the training has been attended', 'Go-live is the moment the change is finished', 'ADKAR is a model for the whole organisation, like Kotter', 'A well-informed group is a group that also wants it'],
      ),
      2: L(
        ['Open, passieve en verborgen weerstand onderscheiden.', 'Kiezen wat je eerst doet bij een invloedrijke criticus: vragen wat erachter zit.'],
        ['Tell open, passive and hidden resistance apart.', 'Choose what to do first with an influential critic: ask what is behind it.'],
        ['De criticus melden bij zijn leidinggevende regelt het snel', 'Een presentatie over de voordelen overtuigt de criticus', 'Weerstand is onwil die je met gezag moet breken', 'Een criticus negeren tot de rest meegaat werkt het best'],
        ['Reporting the critic to his manager settles it quickly', 'A presentation of the benefits convinces the critic', 'Resistance is unwillingness that you must break with authority', 'Ignoring a critic until the rest follow works best'],
      ),
      3: L(
        ['Een communicatie-aanpak kiezen per groep: eerst de leidinggevenden, dan hun teams, en bij een gerucht dezelfde dag.', 'Afwegen wat een mail, een town hall en een belronde wel en niet kunnen.'],
        ['Choose a communication approach per group: managers first, then their teams, and the same day when there is a rumour.', 'Weigh what an e-mail, a town hall and a round of calls can and cannot do.'],
        ['Eén mail aan iedereen is genoeg om te informeren', 'Wachten tot alles besloten is voorkomt onrust', 'Een town hall vervangt het gesprek met de eigen leidinggevende', 'Een gerucht verdwijnt vanzelf als je er niet op ingaat'],
        ['One e-mail to everyone is enough to inform', 'Waiting until everything is decided prevents unrest', 'A town hall replaces the talk with one’s own manager', 'A rumour goes away by itself if you do not respond'],
      ),
      4: L(
        ['Een overdracht beoordelen: wat de eigenaar alleen moet kunnen en wat je doet als hij daarvoor tijd of een analist mist.', 'Zien wanneer een overdracht nog niet realistisch is.'],
        ['Judge a handover: what the owner must be able to do alone and what you do when the owner lacks time or an analyst.', 'See when a handover is not yet realistic.'],
        ['Een map met documenten en een eindpresentatie is een overdracht', 'Zelf blijven draaien houdt de KPI vast', 'De eigenaar kent het werk dus kan hij het meteen alleen', 'Het eindrapport voor de stuurgroep hoort bij de taken van de eigenaar'],
        ['A folder of documents and a final presentation is a handover', 'Running it yourself keeps the KPI up', 'The owner knows the work, so he can do it alone straight away', 'The closing report for the steering group is one of the owner’s tasks'],
      ),
    },
    sustain: {
      1: L(
        ['De dip na drie maanden, de trigger en de gelaagde procesaudit herkennen.'],
        ['Recognise the three-month dip, the trigger and the layered process audit.'],
        ['Na een goed project blijven de resultaten vanzelf op niveau', 'Met een trigger neem je het proces terug zodra de KPI zakt', 'Eén grote audit per jaar werkt beter dan korte checks', 'De plantmanager controleert dagelijks, de teamleider maandelijks'],
        ['After a good project the results stay at their level by themselves', 'With a trigger you take the process back as soon as the KPI drops', 'One big audit a year works better than short checks', 'The plant manager checks daily, the team leader monthly'],
      ),
      2: L(
        ['Leiderstandaardwerk en de gembawalk toepassen: wat er mis is aan een afvinklijst op vrijdag en hoeveel tijd een rol eraan besteedt.'],
        ['Apply leader standard work and the gemba walk: what is wrong with a tick list on Friday and how much time a role spends on it.'],
        ['Een wekelijkse invulling van de kaart is genoeg', 'Standaardwerk van leiders is alleen voor de vloer', 'De leidinggevende lost op de gembawalk alles zelf op', 'In een crisis schrap je de gembawalk om tijd te winnen'],
        ['A weekly entry on the card is enough', 'Standard work for leaders is only for the floor', 'On the gemba walk the leader fixes everything himself', 'In a crisis you drop the gemba walk to save time'],
      ),
      3: L(
        ['Getrapt overleg toepassen: de escalatieregel, de weg terug en een dagstart die kort blijft.', 'Zien wat misgaat als een melding blijft hangen.'],
        ['Apply tiered meetings: the escalation rule, the way back and a start-of-shift meeting that stays short.', 'See what goes wrong when a report gets stuck.'],
        ['Een melding elke ochtend herhalen is escaleren', 'Het maandrapport is de plek voor een probleem van deze week', 'Een later tijdstip of extra tier maakt een dagstart korter', 'Het team lost alles binnen een week zelf op, ook met een leverancier'],
        ['Repeating a report each morning is escalating', 'The monthly report is the place for this week’s problem', 'A later time or an extra tier makes a start-of-shift meeting shorter', 'The team solves everything itself within a week, also with a supplier'],
      ),
      4: L(
        ['Een audit beoordelen op signalen van auditmoeheid en de juiste verbetering kiezen.', 'Onderscheiden wat op moeheid wijst en wat op het proces.'],
        ['Judge an audit on the signs of audit fatigue and choose the right improvement.', 'Tell what points to fatigue and what points to the process.'],
        ['Een hoge uitvoeringsgraad met groene antwoorden bewijst dat het goed gaat', 'Een ranglijst van lijnen maakt auditoren scherper', 'Vaker dezelfde vragen stellen vindt meer afwijkingen', 'Een afwijking die steeds terugkomt is de schuld van de operator'],
        ['A high completion rate with green answers proves that things are fine', 'A league table of lines makes auditors sharper', 'Asking the same questions more often finds more deviations', 'A deviation that keeps coming back is the operator’s fault'],
      ),
    },
    benefits: {
      1: L(
        ['De keten output, uitkomst, baat herkennen en weten dat een baat een nulmeting en een eigenaar in de lijn nodig heeft.'],
        ['Recognise the chain output, outcome, benefit and know that a benefit needs a baseline and an owner in the line.'],
        ['Een training of bord opleveren is al een baat', 'De consultant blijft eigenaar van de baat', 'Een baat hoeft niet gemeten te worden als de uitkomst goed oogt', 'De nulmeting is het doel dat je wilt halen'],
        ['Delivering a training or a board is already a benefit', 'The consultant stays the owner of the benefit', 'A benefit need not be measured if the outcome looks good', 'The baseline is the target you want to reach'],
      ),
      2: L(
        ['Een besparing narekenen met het aantal maanden en de run rate.', 'Harde besparing, vermeden kosten en vrijgespeelde capaciteit onderscheiden.'],
        ['Work out a saving with the number of months and the run rate.', 'Tell hard savings, cost avoidance and freed capacity apart.'],
        ['Vrijgespeelde uren maal een uurtarief is een harde besparing', 'Een besparing die in april ingaat telt dit jaar twaalf maanden', 'Vermeden kosten staan als daling in de winst-en-verliesrekening', 'Vrijgespeelde capaciteit is geld zodra de uren vrijkomen'],
        ['Freed hours times an hourly rate is a hard saving', 'A saving that starts in April counts twelve months this year', 'Cost avoidance shows as a fall in the profit and loss account', 'Freed capacity is money as soon as the hours become free'],
      ),
      3: L(
        ['Kiezen hoe je een project reflecterend afsluit: de after-action review met de lijn, ook na een succes.', 'De tijdsverdeling van de vier vragen toepassen.'],
        ['Choose how to close a project reflectively: the after-action review with the line, also after a success.', 'Apply the time split of the four questions.'],
        ['Na een succes is reflectie niet nodig', 'Een lijst van twintig leerpunten is een goede evaluatie', 'Alleen het projectteam hoeft te reflecteren', 'De meeste tijd hoort bij het navertellen van wat er gebeurde'],
        ['After a success reflection is not needed', 'A list of twenty learning points is a good review', 'Only the project team needs to reflect', 'Most of the time belongs to retelling what happened'],
      ),
      4: L(
        ['Een uitrol naar andere lijnen afwegen: modellijn, gereedheid per lijn en golven in plaats van overal tegelijk.', 'De volgorde van een uitrol bepalen.'],
        ['Weigh a roll-out to other lines: model line, readiness per line and waves instead of everywhere at once.', 'Set the order of a roll-out.'],
        ['Overal tegelijk uitrollen geeft de meeste snelheid en momentum', 'Een uitrol per mail met een presentatie en sjabloon werkt', 'Eerst een jaar wachten is nodig voor een modellijn', 'Het projectteam dat het overal voordoet zorgt dat het blijft'],
        ['Rolling out everywhere at once gives the most speed and momentum', 'A roll-out by e-mail with a slide deck and a template works', 'You first have to wait a year for a model line', 'A project team that demonstrates it everywhere makes it stay'],
      ),
    },
  },
};
