// Blueprint pm.formats: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module is a toolbox that serves every phase. The kick-off opens Define; brown paper, gemba walk and
// interviews belong in Measure; idea sessions and decision formats in Improve (and the end of Analyse); a kaizen event
// squeezes Analyse and Improve into one week for one area. The phase names stay English in both languages.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.formats',
  topics: {
    meetings: {
      1: L(
        ['Een overleg van een werksessie onderscheiden aan wat er na afloop ligt, en de overleggen van een project met hun duur herkennen.'],
        ['Tell a meeting from a workshop by what exists afterwards, and recognise the meetings of a project with their duration.'],
        ['Een werksessie is gewoon een langer overleg', 'Een overleg zonder opbrengst is toch nuttig voor de sfeer', 'Een stuurgroep is hetzelfde als het weekoverleg met een grotere zaal', 'Een stand-up duurt een half uur zodat iedereen alles kwijt kan'],
        ['A workshop is simply a longer meeting', 'A meeting without an output is useful anyway for the mood', 'A steering group is the same as the weekly in a bigger room', 'A stand-up takes half an hour so that people can say everything'],
      ),
      2: L(
        ['De kick-off van 60 minuten in vijf blokken in volgorde zetten en rekenen wat de korte agenda bespaart.', 'Benoemen wat er aan het eind van een kick-off vastligt.'],
        ['Put the 60-minute kick-off in its five blocks in order and calculate what the short agenda saves.', 'Name what is fixed at the end of a kick-off.'],
        ['Een kick-off is een presentatie van de sponsor over het hele project', 'Het voorleesstuk hoeft niet; de uitleg gebeurt in de zaal', 'Het gedetailleerde plan voor de komende maanden hoort in de kick-off', 'De uitnodiging gaat naar iedereen die het leuk vindt'],
        ['A kick-off is a presentation by the sponsor about the whole project', 'The pre-read is not needed; the explanation happens in the room', 'The detailed plan for the coming months belongs in the kick-off', 'The invitation goes to everyone who would like to come'],
      ),
      3: L(
        ['De cadans van een overlegsysteem koppelen aan de taak: afstemmen, besluiten en leren.', 'Een hybride overleg goed inrichten.'],
        ['Match the cadence of a meeting system to the job: coordinate, decide and learn.', 'Set up a hybrid meeting well.'],
        ['Besluiten moeten dagelijks genomen worden, anders blijft het werk liggen', 'Bij een hybride overleg zit de zaal samen achter één scherm', 'Een schriftelijke update werkt ook voor een conflict', 'Elke taak wordt het best door drie overleggen tegelijk gedekt'],
        ['Decisions have to be taken daily, or the work stays on the shelf', 'In a hybrid meeting the room sits together behind one screen', 'A written update works for a conflict too', 'Each job is best covered by three meetings at the same time'],
      ),
      4: L(
        ['Besluiten voorbereiden met voorsorteren, open en zonder achterkamertjespolitiek.', 'De overleglast van een team berekenen en met auditvragen toetsen.'],
        ['Prepare decisions with pre-wiring, openly and without backroom politics.', 'Calculate the meeting load of a team and test it with audit questions.'],
        ['Een besluit hoort pas in de zaal besproken te worden, anders is het niet eerlijk', 'Voorsorteren moet geheim blijven tot het overleg begint', 'Het voorzitterschap blijft bij jou, dan overleeft het ritme je vertrek', 'Meer overleg geeft meer grip, ook als niemand weet wat het oplevert', 'De uitnodigingslijst is een kwestie van beleefdheid, geen machtsbesluit'],
        ['A decision should only be discussed in the room, or it is not fair', 'Pre-wiring should stay secret until the meeting starts', 'The chair stays with you, so the rhythm survives your exit', 'More meetings give more grip, even when nobody knows what they produce', 'The invitation list is a matter of politeness, not a power decision'],
      ),
    },
    workshop: {
      1: L(
        ['Een werksessie herkennen aan één doel, een zichtbare uitkomst en de juiste mensen, en de boog en de rollen noemen.'],
        ['Recognise a workshop by one purpose, a visible output and the right people, and name the arc and the roles.'],
        ['Een werksessie begint met de agenda, daarna volgt het doel', 'De facilitator en de eigenaar van de uitkomst kunnen dezelfde persoon zijn', 'In een sessie wordt eerst gekozen en daarna verzameld', 'De sponsor leidt de sessie, want die kent de uitkomst'],
        ['A workshop starts with the agenda, then comes the purpose', 'The facilitator and the outcome owner can be the same person', 'In a session you choose first and collect afterwards', 'The sponsor leads the session, because they know the outcome'],
      ),
      2: L(
        ['De stappen van een brown-papersessie in volgorde zetten en weten dat eerst de huidige situatie komt.'],
        ['Put the steps of a brown paper session in order and know that the current situation comes first.'],
        ['De gewenste situatie tekenen geeft de groep richting, dus begin daarmee', 'De kaart is klaar zodra de groep klaar is met plakken', 'Eén kleur voor alles houdt de kaart overzichtelijk', 'Een brown paper is een norm met vaste regels'],
        ['Drawing the desired situation gives the group direction, so start there', 'The map is done as soon as the group has finished sticking', 'One colour for everything keeps the map clear', 'A brown paper is a standard with fixed rules'],
      ),
      3: L(
        ['Groepsgrootte, duur en online blokken afwegen bij het ontwerp van een sessie.', 'Het tweerollenprobleem herkennen en oplossen.'],
        ['Weigh group size, duration and online blocks when designing a session.', 'Recognise and solve the two-role problem.'],
        ['Achttien mensen passen rond één muur als je maar goed plant', 'Een online blok van drie uur is gewoon een korte sessie', 'Als deskundige houd je het best de touwtjes in handen als facilitator', 'Zes uur aaneen is beter dan twee korte sessies'],
        ['Eighteen people fit around one wall if you plan well', 'An online block of three hours is simply a short session', 'As an expert you do best to hold the reins as facilitator', 'Six hours in a row is better than two short sessions'],
      ),
      4: L(
        ['De uitkomst contracteren met de sponsor en een opdracht die alleen bevestiging wil, bij de naam noemen.', 'Neutraliteit en psychologische veiligheid onderscheiden.'],
        ['Contract the outcome with the sponsor and give an assignment that only wants confirmation its right name.', 'Tell neutrality and psychological safety apart.'],
        ['Een werksessie die iets bevestigt, mag je gewoon werksessie noemen', 'Neutraliteit betekent dat je zelf niets inbrengt', 'Een uitkomst zonder eigenaar vindt zijn weg vanzelf', 'Een externe facilitator is alleen nodig als je de inhoud niet kent', 'Namen in de uitkomst maken de sessie eerlijker'],
        ['A workshop that confirms something may simply be called a workshop', 'Neutrality means you bring in nothing yourself', 'An output without an owner finds its way by itself', 'An outside facilitator is only needed when you do not know the content', 'Names in the output make the session fairer'],
      ),
    },
    ideas: {
      1: L(
        ['Divergeren en convergeren uit elkaar houden, en productieblokkade en stil schrijven herkennen.'],
        ['Keep diverging and converging apart, and recognise production blocking and silent writing.'],
        ['Oordelen tijdens het verzamelen houdt de kwaliteit hoog', 'Een open ronde levert het meeste op omdat iedereen op elkaar bouwt', 'Meeliften verklaart het meeste van het verlies in groepen', 'Een groepsmethode is altijd beter dan één persoon laten beslissen'],
        ['Judging while collecting keeps the quality high', 'An open round yields the most because people build on each other', 'Free riding explains most of the loss in groups', 'A group method is better than letting one person decide, in any case'],
      ),
      2: L(
        ['De stappen van een ideeënsessie van 30 minuten in volgorde zetten en rekenen met stippen.'],
        ['Put the steps of a 30-minute idea session in order and calculate with dots.'],
        ['Stil schrijven kan met de geeltjes zichtbaar voor iedereen', 'Na de stemronde is de sessie klaar', 'Een idee krijgt pas een eigenaar als het wordt uitgewerkt, een week later', 'Zonder tool is een ideeënsessie niet mogelijk'],
        ['Silent writing can be done with the notes visible to the others', 'After the voting round the session is finished', 'An idea gets an owner only when it is worked out, a week later', 'Without a tool an idea session is not possible'],
      ),
      3: L(
        ['De vier besluitvormen koppelen aan hoe het besluit valt en de vorm kiezen naar gewicht en tempo.'],
        ['Match the four decision rules to how the decision falls and choose the form by weight and pace.'],
        ['Consensus is de beste vorm voor elk groot besluit', 'Een meerderheid is een goede keuze als het besluit moeilijk terug te draaien is', 'De besluitvorm bepaal je na het gesprek, als je ziet hoe het loopt', 'Bij een adviesbesluit moet de eigenaar het advies volgen'],
        ['Consensus is the best form for any large decision', 'A majority is a good choice when the decision is hard to reverse', 'You pick the decision rule after the conversation, once you see how it goes', 'In an advice process the owner has to follow the advice'],
      ),
      4: L(
        ['Schijninspraak voorkomen met een mandaat in de uitnodiging en terugkoppeling aan de eigenaar.', 'De geloofwaardige vraag stellen.'],
        ['Prevent consultation theatre with a mandate in the invitation and feedback to the owner.', 'Ask the credible question.'],
        ['Een sessie waar de uitkomst vaststaat is toch een vorm van inspraak', 'Terugkoppeling betekent dat alle ideeën worden overgenomen', 'De facilitator beslist welke ideeën verder gaan', 'Een ondernemingsraad is overbodig als je sessies houdt'],
        ['A session whose outcome is fixed is still a form of consultation', 'Feedback means that every idea is adopted', 'The facilitator decides which ideas go ahead', 'A works council is superfluous when you hold sessions'],
      ),
    },
    floor: {
      1: L(
        ['De vier werkvormen buiten de vergaderzaal koppelen aan hun opbrengst en aan het moment in de route.'],
        ['Match the four formats outside the meeting room to their output and to the moment in the route.'],
        ['Rapporten laten beter zien wat er gebeurt dan de werkvloer', 'Een gembawalk is een inspectieronde van de directeur', 'Een kaizen-event past aan het begin, voordat je het gebied begrijpt', 'Een demo is bedoeld om goedkeuring te krijgen'],
        ['Reports show better what happens than the shop floor does', 'A gemba walk is an inspection round by the director', 'A kaizen event fits at the start, before you understand the area', 'A demo is meant to get approval'],
      ),
      2: L(
        ['Een interviewronde plannen, open vragen kiezen en de interviews thematiseren.', 'De tijd van een ronde uitrekenen.'],
        ['Plan an interview round, choose open questions and theme the interviews.', 'Calculate the time of a round.'],
        ['Je kiest de mensen het best uit dezelfde afdeling, dan begrijpen ze elkaar', 'Een goede vraag stelt direct een oplossing voor', 'Notities schrijf je op in je eigen interpretatie, dat is korter', 'In de terugkoppelsessie bespreek je meteen de oplossingen'],
        ['You choose people best from the same department, so they understand each other', 'A good question proposes a solution straight away', 'You write notes in your own interpretation, it is shorter', 'In the playback session you discuss the solutions at once'],
      ),
      3: L(
        ['Een demo opzetten die om feedback vraagt, niet om goedkeuring, met de uitzonderingen van de vloer.', 'De werkvorm kiezen naar de vraag en de fase.'],
        ['Set up a demo that asks for feedback, not approval, with the exceptions of the floor.', 'Choose the format by the question and the phase.'],
        ['Een demo bij de dagploeg is genoeg, de nachtploeg leest de samenvatting', 'Vragen of het goed is geeft de beste feedback', 'De veiligheidsregels regel je na de demo met wat je hebt gezien', 'Een gembawalk is de beste werkvorm om de reacties op een nieuw bord te horen'],
        ['A demo for the day shift is enough, the night shift reads the summary', 'Asking whether it is good gives the best feedback', 'You settle the safety rules after the demo with what you have seen', 'A gemba walk is the best format to hear reactions to a new board'],
      ),
      4: L(
        ['De kosten van een kaizen-event in persoonsuren uitrekenen en weten wie het event en de opvolging dragen.', 'Zien wanneer je geen event laat doen.'],
        ['Calculate the cost of a kaizen event in person-hours and know who carries the event and the follow-up.', 'See when you do not commission an event.'],
        ['De kosten van een event zijn de uren van de deelnemers en verder niets', 'De opvolging regelt het team zelf wel', 'Een event is altijd beter dan dagelijkse kaizen', 'De sponsor hoeft bij de afsluitpresentatie niet aanwezig te zijn'],
        ['The cost of an event is the participants’ hours and nothing more', 'The team will arrange the follow-up itself', 'An event is always better than daily kaizen', 'The sponsor does not need to attend the close-out report-out'],
      ),
    },
  },
};
