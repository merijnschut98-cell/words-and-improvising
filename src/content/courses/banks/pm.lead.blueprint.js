// Blueprint pm.lead: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module is cross-cutting (leading people, in every phase), not tied to one phase.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.lead',
  topics: {
    influence: {
      1: L(
        ['Positiemacht van persoonlijke macht onderscheiden en voorbeelden van elke machtsbron herkennen.'],
        ['Tell position power from personal power and recognise examples of each source of power.'],
        ['Een mail van de sponsor bouwt persoonlijke macht op', 'Informatiemacht is hetzelfde als positiemacht', 'Bij twijfel het gezag van de directeur noemen versterkt je invloed'],
        ['A sponsor email builds personal power', 'Information power is the same as position power', 'Citing the director’s authority when in doubt strengthens your influence'],
      ),
      2: L(
        ['Cialdini’s principes in een voorbeeldzin herkennen en eerlijk overtuigen van manipulatie scheiden.'],
        ['Recognise Cialdini’s principles in an example sentence and tell honest persuasion from manipulation.'],
        ['Meer principes in één bericht maakt het sterker', 'Een verzonnen “iedereen doet het al” is sociaal bewijs', 'Schaarste werkt ook als die niet echt is'],
        ['More principles in one message makes it stronger', 'An invented “everyone already does it” is social proof', 'Scarcity works even if it is not real'],
      ),
      3: L(
        ['Een verzoek aan het belang van een stakeholder koppelen en de volgorde van het winnen van een stakeholder bepalen.'],
        ['Tie a request to a stakeholder’s interest and put the steps of winning a stakeholder in order.'],
        ['Het gezag van een hogere manager lenen werkt even goed als valuta', 'Een vermelding in het rapport is valuta voor iedereen', 'Eerst in het groepsoverleg vragen, dan één-op-één'],
        ['Borrowing a senior manager’s authority works as well as currency', 'A mention in the report is currency for everyone', 'First ask in the group meeting, then one-to-one'],
      ),
      4: L(
        ['Een blokkeerder aanpakken via zijn belang en tekenen van informele machtsspelletjes herkennen.'],
        ['Handle a blocker through his interest and recognise signs of informal power games.'],
        ['Achter zijn rug naar zijn baas stappen lost een blokkade op', 'Elke kritische vraag wijst op politiek', 'Om een afdeling heen werken is de beste eerste zet'],
        ['Going to his boss behind his back solves a blockage', 'Every critical question points to politics', 'Working around a department is the best first move'],
      ),
    },
    feedback: {
      1: L(
        ['SBI-feedback opbouwen: situatie, waarneembaar gedrag, impact, daarna een vraag.'],
        ['Build SBI feedback: situation, observable behaviour, impact, then a question.'],
        ['Een etiket als “slordig” is gedrag', 'Meerdere punten in één gesprek is efficiënter', 'Een vaag compliment bouwt krediet op'],
        ['A label like “sloppy” is behaviour', 'Several points in one conversation is more efficient', 'A vague compliment builds credit'],
      ),
      2: L(
        ['De vier vakken van Radical Candor herkennen en de culturele kanttekening begrijpen.'],
        ['Recognise the four quadrants of Radical Candor and understand the cultural caveat.'],
        ['Ruïneuze empathie is gewoon aardig zijn en dus goed', 'Hard zijn is Radical Candor zolang je gelijk hebt', 'Directheid komt overal even goed aan'],
        ['Ruinous empathy is just being nice and therefore fine', 'Being harsh is Radical Candor as long as you are right', 'Directness lands equally well everywhere'],
      ),
      3: L(
        ['Een moeilijk gesprek voorbereiden en openen met impact en een vraag naar de bedoeling.'],
        ['Prepare a difficult conversation and open with impact and a question about intention.'],
        ['Een lange aanloop maakt het gesprek zachter', 'Beginnen met de beschuldiging dat de ander het expres deed', 'De voorbereiding begint bij zijn fouten'],
        ['A long run-up makes the conversation softer', 'Opening with the accusation that the other did it on purpose', 'The preparation starts with his mistakes'],
      ),
      4: L(
        ['De waarheids-, relatie- en identiteitstrigger herkennen en eerst begrijpen voordat je beslist.'],
        ['Recognise the truth, relationship and identity triggers and understand first before deciding.'],
        ['Feedback waarvan het etiket niet klopt mag je afwijzen', 'Terugkaatsen met een eigen klacht lost het op', 'Alle feedback overnemen beschermt de relatie'],
        ['You may reject feedback whose label is wrong', 'Firing back with your own complaint solves it', 'Taking on all feedback protects the relationship'],
      ),
    },
    coaching: {
      1: L(
        ['De onderdelen van MORE PIES herkennen in zinnen en open vragen van nepvragen scheiden.'],
        ['Recognise the parts of MORE PIES in sentences and tell open questions from fake questions.'],
        ['Een vraag met “vind je ook niet” is een open vraag', 'Een ja-neevraag laat de ander het verhaal vertellen', 'Reflecteren en parafraseren zijn hetzelfde'],
        ['A question with “don’t you agree” is an open question', 'A yes-no question lets the other tell the story', 'Reflecting and paraphrasing are the same thing'],
      ),
      2: L(
        ['De stappen van de verbeterkata ordenen, een goede doeltoestand kiezen en weten hoe de coach reageert als de leerling vastzit.'],
        ['Order the steps of the improvement kata, pick a good target condition and know how the coach reacts when the learner is stuck.'],
        ['Een doeltoestand mag een richting zijn zonder datum', 'De coach kiest het obstakel als de leerling vastzit', 'Een gemiddelde over het jaar is een doeltoestand'],
        ['A target condition may be a direction without a date', 'The coach chooses the obstacle when the learner is stuck', 'An average over the year is a target condition'],
      ),
      3: L(
        ['De stapgrootte van experimenten bijsturen en tekenen herkennen dat de kata een ritueel is geworden.'],
        ['Adjust the step size of experiments and recognise signs that the kata has become a ritual.'],
        ['Een groot experiment leert het meest', 'Een ingevuld bord bewijst dat er geleerd wordt', 'Achteraf bespreken is genoeg'],
        ['A big experiment teaches the most', 'A filled-in board proves that learning is happening', 'Discussing afterwards is enough'],
      ),
      4: L(
        ['De stijl kiezen op basis van kunde en zelfvertrouwen voor één taak en GROW van Toyota Kata onderscheiden.'],
        ['Choose the style based on skill and confidence for one task and tell GROW from Toyota Kata.'],
        ['Iedereen coachen is de beste stijl', 'Wankel zelfvertrouwen vraagt om instructie', 'Dagelijks oefenen past bij een GROW-gesprek'],
        ['Coaching everyone is the best style', 'Wobbling confidence calls for direction', 'Daily practice fits a GROW conversation'],
      ),
    },
    teams: {
      1: L(
        ['Een eerlijke reactie op impostersyndroom kiezen, een assertieve uitspraak bouwen en je voorbereiden op senioren.'],
        ['Choose an honest response to impostor feelings, build an assertive statement and prepare for seniors.'],
        ['Wachten tot je je zeker voelt is de remedie', 'Een voorbehoud maakt je aardiger en dus sterker', 'Aan de zijkant zitten helpt je niet op te vallen in de goede zin'],
        ['Waiting until you feel sure is the cure', 'A hedge makes you nicer and therefore stronger', 'Sitting at the side helps you not stand out in a good way'],
      ),
      2: L(
        ['De juiste reactie per fase van Tuckman kiezen en de omslag halverwege van Gersick herkennen.'],
        ['Choose the right reaction per Tuckman stage and recognise Gersick’s midpoint transition.'],
        ['Storming gladstrijken houdt het team gezond', 'Een verandering halverwege is een terugval', 'Alle teams doorlopen de fasen op volgorde'],
        ['Smoothing over storming keeps the team healthy', 'A change at the midpoint is a relapse', 'All teams pass through the stages in order'],
      ),
      3: L(
        ['Stilte niet als ja lezen en Lencioni’s piramide als kaart in plaats van als wetenschap gebruiken.'],
        ['Do not read silence as a yes and use Lencioni’s pyramid as a map rather than as science.'],
        ['Stilte betekent instemming', 'Een managementfabel is hard bewijs', 'Het conflict hoort bij de sponsor in plaats van in het teamoverleg'],
        ['Silence means agreement', 'A management fable is hard evidence', 'The conflict belongs with the sponsor instead of in the team meeting'],
      ),
      4: L(
        ['Schalen van psychologische veiligheid omdraaien en eerlijke fouten van verwijtbaar gedrag scheiden.'],
        ['Reverse scales of psychological safety and tell honest mistakes from blameworthy behaviour.'],
        ['Negatieve stellingen tellen zonder omdraaien mee', 'Psychologische veiligheid betekent dat niemand wordt aangesproken', 'Een fout melden verdient een waarschuwing'],
        ['Negative statements count without reversing', 'Psychological safety means nobody is held to account', 'Reporting a mistake deserves a warning'],
      ),
    },
  },
};
