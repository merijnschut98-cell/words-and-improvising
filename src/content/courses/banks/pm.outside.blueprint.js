// Blueprint pm.outside: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.outside',
  topics: {
    mindset: {
      1: L(
        ['Scope en proces als eigen werk van de projectleider onderscheiden van de oplossing, die bij de expert ligt, en weten dat elke oplevering een technische eigenaar en een zichtbare controle nodig heeft.'],
        ['Tell scope and process, which are the project leader’s, from the solution, which is the expert’s, and know that each deliverable needs a technical owner and a visible check.'],
        ['Een melding van de expert als afgerond noteren op zijn woord', 'De berekening van de expert willen volgen en zo een halve expert worden', 'Een tweede leverancier de keuze laten herhalen in plaats van de bestaande controle te vragen'],
        ['Recording the expert’s report as done on his word', 'Following the expert’s calculation and so becoming a half-expert', 'Having a second supplier repeat the work instead of asking for the existing check'],
      ),
      2: L(
        ['Onwetendheid benoemen door te zeggen waarom je vraagt en naar gevolgen te vragen, en een zelfverzekerd gevoel na een paar weken lezen als signaal om je beeld te laten toetsen.'],
        ['Admit what you do not know by saying why you ask and asking about consequences, and read a confident feeling after a few weeks as a cue to have your picture tested.'],
        ['Vragen naar het mechanisme of het ontwerp ter discussie stellen', 'Minder vragen stellen omdat je de termen kent', 'Meegaan met de laatste spreker om niet onwetend te lijken'],
        ['Asking about the mechanism or challenging the design', 'Asking fewer questions because you know the terms', 'Agreeing with the last speaker so as not to look uninformed'],
      ),
      3: L(
        ['Zien welk deel van de vertrouwensformule een gedrag raakt, en eerlijk blijven over wat je niet weet door er een eigenaar en datum bij te zetten.'],
        ['See which part of the trust equation a behaviour affects, and stay honest about what you do not know by naming an owner and a date.'],
        ['Een groen rapport houden met een voetnoot over de problemen', 'Een stellige gok geven en later corrigeren', 'Een conclusie van een senior engineer als de eigen presenteren'],
        ['Keeping a green report with a footnote about the problems', 'Giving a confident guess and correcting it later', 'Presenting a senior engineer’s conclusion as your own'],
      ),
      4: L(
        ['Beoordelen welke taken je aan experts geeft en welke bij jou blijven (doel, risico’s, besluiten), en een mondeling besluit vastleggen en laten bevestigen.'],
        ['Judge which tasks go to experts and which stay with you (goal, risks, decisions), and record a spoken decision and have it confirmed.'],
        ['Een besluit op de gang als genomen en gecommuniceerd beschouwen', 'De keuze opnieuw laten nemen in een formele vergadering', 'Een keuze tussen twee opties die in kosten verschillen aan de experts overlaten'],
        ['Treating a corridor decision as made and communicated', 'Having the choice made again in a formal meeting', 'Leaving a choice between two options that differ in cost to the experts'],
      ),
    },
    questions: {
      1: L(
        ['Een vraag aan het juiste gebied van de vragenset koppelen en de set bij elke wijziging opnieuw gebruiken.'],
        ['Link a question to the right area of the question set and use the set again at each change.'],
        ['De antwoorden van de kick-off blijven gebruiken na een wijziging', 'Alleen de ontwikkelaars vragen of een wijziging past', 'De risicolijst van een leverancier als eigen overzicht gebruiken'],
        ['Keeping the kick-off answers after a change', 'Asking only the developers whether a change fits', 'Using a supplier’s risk list as your own overview'],
      ),
      2: L(
        ['Voorbij het eerste, comfortabele antwoord komen met een vraag naar een concreet eerder geval, en een single point of failure en een risico zonder maatregel herkennen.'],
        ['Get past the first, comfortable answer by asking for a concrete earlier case, and recognise a single point of failure and a risk without mitigation.'],
        ['Het risico als laag noteren na “standaardwerk”', 'Naar de checklist vragen in plaats van naar wat misging', 'Het voorzichtigste van twee antwoorden kiezen'],
        ['Noting the risk as low after “standard job”', 'Asking for the checklist instead of what went wrong', 'Picking the more cautious of two answers'],
      ),
      3: L(
        ['Een schatting toetsen aan hoe hij is gemaakt: een passende referentieklasse kiezen en vragen om bandbreedte, basis en een onafhankelijke tweede schatting.'],
        ['Test an estimate by how it was made: choose a fitting reference class and ask for a range, a basis and an independent second estimate.'],
        ['Een schatting accepteren omdat de schatter veel ervaring heeft', 'Een te brede of te smalle groep projecten als maatstaf nemen', 'Een boete in het contract zien als toets van de schatting'],
        ['Accepting an estimate because the estimator is experienced', 'Using a too wide or too narrow group of projects as the yardstick', 'Seeing a penalty in the contract as a test of the estimate'],
      ),
      4: L(
        ['Jargon in gewone taal terugvertellen aan de expert voordat het naar de sponsor gaat, en doorvragen naar duur, gevolg en kosten.'],
        ['Tell jargon back in plain words to the expert before it reaches the sponsor, and ask on about duration, consequence and cost.'],
        ['Het jargon citeren of een losse samenvatting geven', 'Het mechanisme in detail laten uitleggen', 'Een eigen lezing laten controleren door iemand anders dan de expert'],
        ['Quoting the jargon or giving a loose summary', 'Having the mechanism explained in detail', 'Having your reading checked by someone other than the expert'],
      ),
    },
    experts: {
      1: L(
        ['Resultaten controleren in plaats van methodes en het bewijs afwegen: een onafhankelijke bevoegde tweede persoon is sterker dan het woord van de bouwer.'],
        ['Check results rather than methods and weigh the evidence: an independent qualified second person is stronger than the builder’s word.'],
        ['Een verzekering van de directeur als controle zien', 'Zelf leren hoe de meting gaat om hem te herhalen', 'Het rapport van de bouwer even sterk vinden als een geziene test'],
        ['Seeing a director’s assurance as a check', 'Learning how the measurement works so as to repeat it yourself', 'Treating the builder’s own report as strong as a witnessed test'],
      ),
      2: L(
        ['Bij een meningsverschil feit van oordeel scheiden, vragen wat een mening zou veranderen, en een gewogen score toetsen op gevoeligheid voor de gewichten.'],
        ['In a disagreement separate fact from judgement, ask what would change a mind, and test a weighted score for sensitivity to the weights.'],
        ['De hoogste score als objectieve uitkomst nemen', 'Beslissen op ervaring of senioriteit', 'Een tussenoptie of gemiddelde scores als oplossing nemen'],
        ['Taking the highest score as the objective result', 'Deciding on experience or seniority', 'Taking an in-between option or averaged scores as the answer'],
      ),
      3: L(
        ['Tijd van een expert verkrijgen in vaste blokken met voorbereiding, en motivatie voeden met autonomie in het hoe en zingeving.'],
        ['Secure an expert’s time in fixed blocks with preparation, and feed motivation with autonomy over the how and purpose.'],
        ['Het percentage via zijn manager verhogen', 'Hem voor elk overleg uitnodigen voor het geval dat', 'Voorschrijven hoe hij zijn werk opzet'],
        ['Raising the percentage through his manager', 'Inviting him to every meeting just in case', 'Prescribing how he sets up his work'],
      ),
      4: L(
        ['Patronen van rode vlaggen herkennen en van een enkel teken onderscheiden, en reageren met vragen en veiligheid in plaats van beschuldiging of strengere controle.'],
        ['Recognise patterns of red flags and tell them from a single sign, and respond with questions and safety rather than accusation or tighter control.'],
        ['Over het hoofd van de ontwikkelaar naar zijn directeur gaan', 'Dagelijks schriftelijk bewijs eisen', 'Een openlijk bijgestelde schatting als rode vlag zien'],
        ['Going over the developer’s head to his director', 'Demanding daily written proof', 'Seeing an openly revised estimate as a red flag'],
      ),
    },
    steer: {
      1: L(
        ['Voortgang vastmaken aan acceptatiecriteria die ja of nee zijn en aan het bewijs dat bij elk resultaat hoort.'],
        ['Tie progress to acceptance criteria that are yes or no and to the evidence that belongs with each result.'],
        ['Een goedgekeurde dia of een gegeven cursus als resultaat tellen', 'Het gevoel van de trainer als criterium nemen', 'Elke melding even zwaar laten tellen zonder bewijs'],
        ['Counting an approved slide or a given course as a result', 'Taking the trainer’s feeling as the criterion', 'Letting every report count equally without evidence'],
      ),
      2: L(
        ['Omkeerbare en onomkeerbare besluiten onderscheiden, bepalen wanneer je escaleert en een genomen besluit vasthouden met het besluitenlog.'],
        ['Tell reversible from irreversible decisions, decide when to escalate and hold on to a taken decision with the decision log.'],
        ['Elk besluit met een lange levertijd of kosten als omkeerbaar zien', 'Escaleren bij kleine, omkeerbare kwesties', 'Elke week opnieuw naar een genomen besluit kijken'],
        ['Seeing every decision with a long lead time or high cost as reversible', 'Escalating small, reversible matters', 'Looking again every week at a decision already taken'],
      ),
      3: L(
        ['Dezelfde feiten in de taal van elke groep brengen en hedgen op de voorspelling in plaats van op de feiten, en een goed genomen besluit rustig vasthouden.'],
        ['Bring the same facts in each group’s language, hedge the forecast rather than the facts, and calmly stand by a decision made properly.'],
        ['Elke zin van een voorbehoud voorzien', 'Een voorspelling als zeker presenteren', 'Je verontschuldigen voor een goed genomen besluit'],
        ['Hedging every sentence', 'Stating a forecast as certain', 'Apologising for a decision made properly'],
      ),
      4: L(
        ['Een nieuw vakgebied sneller leren door een eigen uitleg te toetsen, de plekken waar je struikelt aan een expert voor te leggen en een mentaal model te tekenen.'],
        ['Learn a new field faster by testing your own explanation, taking the places where you stumble to an expert and drawing a mental model.'],
        ['Een gekopieerd detailschema als model gebruiken', 'Een organigram in de plaats van het systeem tekenen', 'Alleen een lijst componenten maken'],
        ['Using a copied detailed diagram as the model', 'Drawing an organisation chart instead of the system', 'Making only a list of components'],
      ),
    },
  },
};
