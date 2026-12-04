// Blueprint pm.run: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module sits in Improve (the solution is brought in on a plan); the steering group is also the tollgate at each phase end.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.run',
  topics: {
    steer: {
      1: L(
        ['Een RAG-status met afgesproken definities lezen en een prognose van voortgang onderscheiden.'],
        ['Read a RAG status with agreed definitions and tell a forecast from progress.'],
        ['Rood betekent dat het project mislukt is of dat iemand schuld heeft', 'Groen houden tot je zeker weet dat het misgaat is voorzichtig', 'Een melding begint met excuses en de achtergrond', 'Een percentage taken dat af is zegt hoe het eindresultaat eruit ziet'],
        ['Red means the project has failed or someone is to blame', 'Keeping it green until you are sure it goes wrong is prudent', 'A report starts with apologies and the background', 'A percentage of tasks done says what the end result will look like'],
      ),
      2: L(
        ['De stuurgroep voorbereiden met een stuurgroepstuk, voorgesprekken en besluiten bovenaan de agenda.', 'Slecht nieuws vooraf en persoonlijk brengen.'],
        ['Prepare a steering group with a steering pack, advance talks and decisions at the top of the agenda.', 'Bring bad news in advance and in person.'],
        ['Meer slides en bijlagen maken het voorstel overtuigender', 'De status moet eerst, dan pas de besluiten', 'Nemawashi betekent het besluit uitstellen tot iedereen het eens is', 'De sponsor hoort slecht nieuws het best in de vergadering, dan hoort iedereen het tegelijk'],
        ['More slides and appendices make the proposal more convincing', 'The status has to come first, only then the decisions', 'Nemawashi means postponing the decision until everyone agrees', 'The sponsor is best told bad news in the meeting, so everyone hears it at once'],
      ),
      3: L(
        ['SPI en CPI uitrekenen en lezen uit geplande waarde, verdiende waarde en werkelijke kosten.', 'Verdiende waarde bepalen met een harde regel in plaats van procenten.'],
        ['Calculate and read SPI and CPI from planned value, earned value and actual cost.', 'Determine earned value with a firm rule instead of percentages.'],
        ['De helft van het geld voor de helft van de tijd betekent dat het project op schema ligt', 'Een CPI boven 1 betekent dat het project over budget is', 'Het team weet het best hoeveel procent van een pakket af is', 'De SPI kijkt naar de kosten en de CPI naar het schema'],
        ['Half the money for half the time means the project is on schedule', 'A CPI above 1 means the project is over budget', 'The team knows best what percentage of a package is done', 'The SPI looks at cost and the CPI at schedule'],
      ),
      4: L(
        ['Escaleren op de prognose binnen toleranties en een eindprognose (EAC) berekenen onder een gekozen aanname.', 'Een uitzonderingsrapport met opties en advies opstellen.'],
        ['Escalate on the forecast within tolerances and calculate a forecast at completion (EAC) under a chosen assumption.', 'Write an exception report with options and a recommendation.'],
        ['Zolang de uitgaven onder het budget blijven, is er niets te melden', 'BAC gedeeld door de CPI geldt ook als de overschrijding eenmalig was', 'Een uitzonderingsrapport noemt alleen het extra bedrag dat nodig is', 'De tolerantie geldt alleen voor de kosten, niet voor tijd of scope'],
        ['As long as spending stays below the budget, there is nothing to report', 'BAC divided by the CPI also holds if the overrun was a one-off', 'An exception report names only the extra amount needed', 'The tolerance applies to cost only, not to time or scope'],
      ),
    },
    scope: {
      1: L(
        ['Scope creep herkennen aan de doelzin en een verzoek zichtbaar maken met “ja, en dit kost het”.'],
        ['Recognise scope creep with the goal sentence and make a request visible with “yes, and this is what it costs”.'],
        ['Scope creep komt van grote formele wijzigingsverzoeken', 'De consultant beslist over de scope omdat hij de planning kent', 'Een verzoek weigeren is de enige manier om de scope te beschermen', 'Extra werk dat het team zelf toevoegt is service en geen scope creep'],
        ['Scope creep comes from large formal change requests', 'The consultant decides on the scope because he knows the schedule', 'Refusing a request is the only way to protect the scope', 'Extra work the team adds itself is service, not scope creep'],
      ),
      2: L(
        ['Wijzigingen beheersen in vijf stappen met een log, een impactanalyse, een mandaat en triage.', 'Goedgekeurde wijzigingen optellen tegen de grens van de beslisser.'],
        ['Control changes in five steps with a log, an impact analysis, delegated authority and triage.', 'Add up approved changes against the decider’s limit.'],
        ['Elke wijziging binnen het mandaat kan buiten het totaal blijven', 'Een impactanalyse gaat alleen over de extra kosten', 'Een mandaat is bedoeld om wijzigingen te voorkomen', 'Triage betekent alle verzoeken bewaren voor de stuurgroep'],
        ['Every change within the authority can stay out of the total', 'An impact analysis is only about the extra cost', 'Authority is meant to prevent changes', 'Triage means keeping all requests for the steering group'],
      ),
      3: L(
        ['Een gekozen hefboom afwegen op kosten en risico (crashen of fast-tracken) en reserves toewijzen aan de juiste beslisser.', 'Een nieuw basisplan alleen na een goedgekeurde koerswijziging maken.'],
        ['Weigh a lever on cost and risk (crashing or fast-tracking) and assign reserves to the right decider.', 'Make a new baseline plan only after an approved change of course.'],
        ['Fast-tracken kost veel geld en crashen veel risico', 'De managementreserve beheert de projectleider', 'Een taak buiten het kritieke pad versnellen verschuift de einddatum', 'Het basisplan elke maand bijstellen houdt de kleuren eerlijk'],
        ['Fast-tracking costs a lot of money and crashing a lot of risk', 'The project manager manages the management reserve', 'Speeding up a task outside the critical path moves the end date', 'Adjusting the baseline plan every month keeps the colours honest'],
      ),
      4: L(
        ['Bijsturen of stoppen beslissen op toekomstige kosten en baten, zonder de verzonken kosten.', 'Stopcriteria vooraf afspreken en de sponsor zorgvuldig de vraag voorleggen.'],
        ['Decide to adjust or stop on future costs and benefits, without the sunk costs.', 'Agree kill criteria in advance and put the question to the sponsor with care.'],
        ['Wat al is uitgegeven telt mee als investering die terugverdiend moet worden', 'Stoppen is falen, dus doorgaan is verstandiger', 'Stopcriteria vervangen de businesscase', 'Een project dat al zo ver is, kun je niet meer kritisch toetsen'],
        ['What has been spent counts as an investment that must be earned back', 'Stopping is failing, so carrying on is wiser', 'Kill criteria replace the business case', 'A project that far along can no longer be tested critically'],
      ),
    },
    team: {
      1: L(
        ['De drie overleggen van een project herkennen en een agenda en verslag opzetten dat naar besluiten leidt.'],
        ['Recognise the three meetings of a project and set up an agenda and minutes that lead to decisions.'],
        ['Een agendapunt met een onderwerp als titel levert een besluit op', 'Het verslag moet vastleggen wie wat zei', 'Informatiepunten horen als warming-up aan het begin van de stuurgroep', 'Een stand-up is bedoeld om de planning te bespreken'],
        ['An agenda item with a topic as its title produces a decision', 'The minutes must record who said what', 'Information items belong at the start of the steering group as a warm-up', 'A stand-up is meant to discuss the plan'],
      ),
      2: L(
        ['Leiden zonder macht met capaciteit, een concrete toezegging en erkenning.', 'Een gesprek over een gemiste toezegging beginnen met het obstakel.'],
        ['Lead without authority with capacity, a specific commitment and recognition.', 'Open a conversation about a missed commitment with the obstacle.'],
        ['Een gemiste deadline wijst op te weinig motivatie', 'Een toezegging staat het sterkst als jij haar per mail bevestigt', 'Erkenning geef je het best onder vier ogen', 'Je gaat eerst naar de leidinggevende en vertelt het de persoon daarna'],
        ['A missed deadline points to too little motivation', 'A commitment is strongest when you confirm it by email', 'Recognition is best given in private', 'You go to the line manager first and tell the person afterwards'],
      ),
      3: L(
        ['Een belang onderscheiden van een standpunt en een lastig gesprek in vier stappen voeren.', 'Een conflict aanpakken met objectieve criteria en het alternatief zonder afspraak (BATNA).'],
        ['Tell an interest from a position and hold a difficult conversation in four steps.', 'Handle a conflict with objective criteria and the alternative to a negotiated agreement (BATNA).'],
        ['Het verschil delen lost het conflict op', 'De kant met de beste data wint de discussie', 'Een kritische manager beantwoord je in de zaal met cijfers', 'Een lastig gesprek begin je met je oordeel over de persoon'],
        ['Splitting the difference resolves the conflict', 'The side with the best data wins the discussion', 'You answer a critical manager in the room with figures', 'You start a difficult conversation with your judgement of the person'],
      ),
      4: L(
        ['De communicatielast van een groep berekenen en een overlegsysteem voor werkstromen ontwerpen.', 'Sturen op de afhankelijkheden en een groene werkstroom niet voor een groen geheel houden.'],
        ['Calculate the communication load of a group and design a meeting system for workstreams.', 'Steer on dependencies and not mistake green workstreams for a green whole.'],
        ['Het aantal communicatielijnen groeit evenredig met het team', 'Extra mensen op een laat project maken het sneller af', 'Het leidersoverleg bespreekt de details van elke werkstroom', 'Als alle werkstromen groen zijn, is het programma groen'],
        ['The number of communication channels grows in proportion to the team', 'Extra people on a late project finish it sooner', 'The leads’ meeting covers the details of each workstream', 'If all workstreams are green, the programme is green'],
      ),
    },
    issues: {
      1: L(
        ['Een issue van een risico onderscheiden en een issue een eigenaar en een volgende actie geven.'],
        ['Tell an issue from a risk and give an issue an owner and a next action.'],
        ['Een risico is groot en een issue klein', 'Een issue is van het hele team of van een afdeling', 'Een issue dat drie weken openstaat vraagt een nieuwe actie van het team', 'Een issue kan in een mail blijven staan tot de volgende vergadering'],
        ['A risk is big and an issue is small', 'An issue belongs to the whole team or to a department', 'An issue open for three weeks needs a new action from the team', 'An issue can stay in an email until the next meeting'],
      ),
      2: L(
        ['Een besluit voor elkaar krijgen met opties, een advies, een standaardoptie en een escalatieroute.', 'Het besluit escaleren en niet de persoon.'],
        ['Get a decision made with options, a recommendation, a default and an escalation path.', 'Escalate the decision, not the person.'],
        ['Een besluitnotitie bevat alle data en de analyse', 'De besluitenlijst dient om een schuldige aan te wijzen', 'Escaleren betekent bij de baas van iemand klagen', 'Een manager die uitstelt heeft meer data nodig'],
        ['A decision note contains all the data and the analysis', 'The decision log serves to point to someone to blame', 'Escalating means complaining to someone’s boss', 'A manager who postpones needs more data'],
      ),
      3: L(
        ['Escaleren in lagen met een escalatieregel, terugkoppeling en visueel management.', 'Een obeya inzetten waar borden verspreid zijn.'],
        ['Escalate in tiers with an escalation rule, feedback and visual management.', 'Use an obeya where boards are scattered.'],
        ['Tier 2 bespreekt wat tier 1 ook al besprak', 'Een hogere laag antwoordt alleen als het antwoord ja is', 'Het aantal overleggen zegt hoe goed het systeem werkt', 'Een escalatie is een falen van de laag eronder'],
        ['Tier 2 discusses what tier 1 also discussed', 'A higher tier answers only when the answer is yes', 'The number of meetings says how well the system works', 'An escalation is a failure of the tier below'],
      ),
      4: L(
        ['Issues tussen bedrijven oplossen met een gezamenlijke log, een escalatiematrix en kennis van de boeteclausule.', 'Samen oplossen eerst en het contract als vangnet; de ingebrekestelling als juridisch werk.'],
        ['Resolve issues between companies with a joint log, an escalation matrix and knowledge of the penalty clause.', 'Solve it together first and the contract as a safety net; the notice of default as legal work.'],
        ['Bij een vertraging bel je meteen de directeur van de leverancier', 'Een boete is altijd volledig verschuldigd, wiens schuld de vertraging ook is', 'Een ingebrekestelling stuur je zelf per mail', 'Elke partij houdt het beste een eigen issuelog bij'],
        ['At a delay you call the supplier’s director straight away', 'A penalty is always due in full, whoever caused the delay', 'You send a notice of default yourself by email', 'Each party is best off keeping its own issue log'],
      ),
    },
  },
};
