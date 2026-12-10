// Blueprint pm.agile: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.agile',
  topics: {
    mindset: {
      1: L(
        ['Uitleggen dat agile werkt in korte rondes met een werkend stuk en een feedbacklus, en de slotzin van het Manifesto kennen.'],
        ['Explain that agile works in short rounds with a working piece and a feedback loop, and know the closing line of the Manifesto.'],
        ['Agile betekent niet plannen en niets opschrijven', 'Een langere lus gooit minder werk weg', 'Gebruikers zien pas aan het eind iets, en dan is het product compleet', 'Het Manifesto schaft processen, documentatie en het plan af'],
        ['Agile means no planning and writing nothing down', 'A longer loop throws away less work', 'Users see something only at the end, and then the product is complete', 'The Manifesto abolishes processes, documentation and the plan'],
      ),
      2: L(
        ['Een principe herkennen in een situatie: werkende software als maat, technische kwaliteit, gesprek, terugkijken, zelforganisatie.', 'Technische schuld herkennen als gevolg van overgeslagen kwaliteit.'],
        ['Recognise a principle in a situation: working software as the measure, technical quality, conversation, reflection, self-organisation.', 'Recognise technical debt as the result of skipped quality.'],
        ['Code die af is maar niet getest telt als voortgang', 'Bestede uren of gestarte taken zeggen hoe ver het is', 'Technische schuld komt door te veel functies', 'Overwerk is de manier om een sprint te redden'],
        ['Code that is written but untested counts as progress', 'Hours spent or tasks started say how far it is', 'Technical debt comes from too many features', 'Overtime is the way to rescue a sprint'],
      ),
      3: L(
        ['De softwarevertalingen van de zeven verspillingen herkennen in een voorbeeld.', 'Eerlijk benoemen wat van Lean overgaat naar een softwareteam en wat anders werkt.'],
        ['Recognise the software translations of the seven wastes in an example.', 'Say honestly what carries over from Lean to a software team and what works differently.'],
        ['Een softwareteam moet eerst standaardwerk vastleggen en dat verbeteren', 'Agile heeft geen wortels in Lean', 'Variatie omlaag brengen is ook in productontwikkeling het doel', 'Half werk is geen verspilling zolang de code er staat'],
        ['A software team must first fix standard work and then improve it', 'Agile has no roots in Lean', 'Reducing variation is the goal in product development too', 'Partially done work is no waste as long as the code exists'],
      ),
      4: L(
        ['Bepalen welke contractvormen passen bij een beweeglijke scope.', 'Signalen van agile theater onderscheiden van gewone praktijk.'],
        ['Decide which contract forms fit a moving scope.', 'Tell the signs of agile theatre from normal practice.'],
        ['Een vaste prijs voor een vaste scope past bij agile als er sprints omheen zitten', 'Een open budget is de oplossing voor een onzekere scope', 'Sprints van twee weken of story points zijn een teken van theater', 'Een team zonder slides is vanzelf agile'],
        ['A fixed price for a fixed scope fits agile when sprints surround it', 'An open budget is the solution for an uncertain scope', 'Two-week sprints or story points are a sign of theatre', 'A team without slides is agile by itself'],
      ),
    },
    scrum: {
      1: L(
        ['Een Scrum Team herkennen: klein, één Product Owner, één Scrum Master, Developers, geen subteams.', 'Weten dat een nieuwe sprint direct na de vorige begint.'],
        ['Recognise a Scrum Team: small, one Product Owner, one Scrum Master, Developers, no sub-teams.', 'Know that a new sprint starts right after the previous one.'],
        ['Een commissie van managers kan de Product Owner zijn', 'De Scrum Master deelt de taken uit', 'Tussen sprints hoort een rustweek', 'Een Developer is een programmeur'],
        ['A committee of managers can be the Product Owner', 'The Scrum Master hands out the tasks', 'A rest week belongs between sprints', 'A Developer is a programmer'],
      ),
      2: L(
        ['De volgorde en het doel van de events kennen, en de Daily Scrum beschermen tegen statusrapportage.', 'De timeboxes van een maandsprint optellen.'],
        ['Know the order and purpose of the events, and protect the Daily Scrum from status reporting.', 'Add up the timeboxes of a one-month sprint.'],
        ['De Daily Scrum is een statusoverleg voor de manager', 'Een langer overleg lost het statusprobleem op', 'De Sprint Review is een presentatie met slides', 'De sprint telt mee als een van de vier events in de uren'],
        ['The Daily Scrum is a status meeting for the manager', 'A longer meeting solves the status problem', 'The Sprint Review is a slide presentation', 'The sprint counts as one of the four events in the hours'],
      ),
      3: L(
        ['Per artefact zeggen van wie het is en wat de toezegging is.', 'De scope bijstellen met de Product Owner terwijl het sprintdoel overeind blijft.'],
        ['Say for each artefact whose it is and what its commitment is.', 'Adjust the scope with the Product Owner while the sprint goal stands.'],
        ['De Scrum Master is eigenaar van de Sprint Backlog', 'De sprint verlengen als een item te groot blijkt', 'Het sprintdoel ligt vast en de scope is onbespreekbaar', 'Werk dat bijna aan de Definition of Done voldoet, mag toch mee'],
        ['The Scrum Master owns the Sprint Backlog', 'Extend the sprint when an item turns out too big', 'The sprint goal is fixed and the scope cannot be discussed', 'Work that nearly meets the Definition of Done may go along'],
      ),
      4: L(
        ['Scrumfouten herkennen: proxy Product Owner, secretaris-Scrum Master, ScrumBut, te lange sprints.', 'Onderscheiden wat in de Guide staat en wat een populaire praktijk is.'],
        ['Recognise Scrum mistakes: proxy Product Owner, secretary Scrum Master, ScrumBut, too-long sprints.', 'Tell what is in the Guide from what is a popular practice.'],
        ['Story points en burndowns zijn verplicht volgens de Guide', 'Een team met stories en punten doet geen Scrum meer', 'Sprints van zes weken passen binnen de Guide', 'Een Product Owner die alles navraagt is voorzichtig en dus goed', 'Een Sprint Review overslaan en mailen komt op hetzelfde neer'],
        ['Story points and burndowns are required by the Guide', 'A team with stories and points no longer does Scrum', 'Six-week sprints fit within the Guide', 'A Product Owner who checks everything is careful and therefore good', 'Skipping the Sprint Review and mailing a summary comes to the same thing'],
      ),
    },
    backlog: {
      1: L(
        ['De waarde van het “zodat” kennen en de drie C’s herkennen.', 'Een toetsbaar acceptatiecriterium onderscheiden van een vaag criterium.'],
        ['Know the value of the “so that” and recognise the three Cs.', 'Tell a testable acceptance criterion from a vague one.'],
        ['Een schatting of ontwerp maakt een story bruikbaar', 'Het kaartje is een contract', '“Voelt snel” is een criterium', 'Een story zonder reden is voldoende als de rol klopt'],
        ['An estimate or design makes a story useful', 'The card is a contract', '“Feels fast” is a criterion', 'A story without a reason is enough if the role is right'],
      ),
      2: L(
        ['Een story toetsen met INVEST en weten wat je bij een afhankelijkheid doet.', 'Verticaal knippen in plaats van per laag.'],
        ['Check a story with INVEST and know what to do with a dependency.', 'Cut vertically instead of by layer.'],
        ['Per laag knippen geeft kleinere stukken met waarde', 'Een afhankelijkheid los je op met acceptatiecriteria', 'Het grootste plakje met alles voor één product is het beste eerste plakje', 'Een databaseontwerp is een goed eerste stuk'],
        ['Cutting by layer gives smaller pieces with value', 'A dependency is solved with acceptance criteria', 'The biggest slice with everything for one product is the best first slice', 'A database design is a good first piece'],
      ),
      3: L(
        ['Een bandbreedte uit de spreiding van velocity halen in plaats van één gemiddelde.', 'Weten wat punten wel en niet zijn, en nieuw werk relatief schatten tegen een bekende story.'],
        ['Derive a range from the spread of velocity instead of one average.', 'Know what points are and are not, and estimate new work relative to a known story.'],
        ['Het gemiddelde van de velocity is de verwachting', 'Eén punt is één uur', 'Een team met meer punten is productiever dan een ander team', 'Drie keer zoveel werk als een story van 3 krijgt een 9 of een 10'],
        ['The average velocity is the expectation', 'One point is one hour', 'A team with more points is more productive than another team', 'Three times the work of a 3-point story gets a 9 or a 10'],
      ),
      4: L(
        ['Een voorspelling met kans opbouwen uit de historie, met de stappen van Monte Carlo.', 'De wet van Goodhart herkennen bij een doel op velocity.'],
        ['Build a forecast with a probability from history, with the steps of Monte Carlo.', 'Recognise Goodhart’s law in a target on velocity.'],
        ['Een velocity-doel maakt teams echt sneller', 'De uitkomst van de simulatie staat vast vóór de historie is verzameld', 'Eén datum is eerlijker dan een kans', 'Meer punten per sprint betekent snellere oplevering'],
        ['A velocity target really makes teams faster', 'The outcome of the simulation is fixed before the history is collected', 'One date is more honest than a probability', 'More points per sprint means faster delivery'],
      ),
    },
    kanban: {
      1: L(
        ['Een geblokkeerde kaart herkennen en de ideeën achter het bord koppelen aan situaties.', 'De Definition of Workflow kennen.'],
        ['Recognise a blocked card and link the ideas behind the board to situations.', 'Know the Definition of Workflow.'],
        ['Elke kaart in een kolom is geblokkeerd', 'Een kaart die nu wordt gecontroleerd is geblokkeerd', 'Kolommen volgen de procedure op papier', 'Een bord zonder grens is al een pullsysteem'],
        ['Every card in a column is blocked', 'A card that is being checked now is blocked', 'Columns follow the procedure on paper', 'A board without a limit is already a pull system'],
      ),
      2: L(
        ['Een startlimiet kiezen en afspreken wat je doet als een kolom vol zit.', 'Zien wat een opgerekte limiet doet met de bottleneck.'],
        ['Choose a starting limit and agree what to do when a column is full.', 'See what a stretched limit does to the bottleneck.'],
        ['Een persoonlijke limiet per persoon is de goede start', 'De limiet op het huidige aantal zetten verandert iets', 'Een limiet die bij drukte wordt opgerekt maakt het team flexibel zonder gevolgen', 'Meer items tegelijk in test versnelt het testen'],
        ['A personal limit per person is the right start', 'Setting the limit at the current number changes something', 'A limit that is stretched when busy makes the team flexible without consequences', 'More items in test at once speeds up testing'],
      ),
      3: L(
        ['De wet van Little in beide richtingen gebruiken en de voorwaarden kennen.', 'Cycle time van lead time onderscheiden.'],
        ['Use Little’s law in both directions and know its conditions.', 'Tell cycle time from lead time.'],
        ['De wet van Little voorspelt de duur van één item of een einddatum', 'De wet klopt ook als de stapel groeit', 'Cycle time en lead time zijn hetzelfde', 'Een cycle time die korter is dan de klantervaring is verkeerd gemeten'],
        ['Little’s law predicts the duration of one item or an end date', 'The law also holds when the pile grows', 'Cycle time and lead time are the same', 'A cycle time shorter than the customer’s experience was measured wrongly'],
      ),
      4: L(
        ['Een percentiel uit gesorteerde cycle times halen als SLE.', 'Bezetting, wachttijd en een cumulatief stroomdiagram lezen.'],
        ['Take a percentile from sorted cycle times as an SLE.', 'Read utilisation, waiting time and a cumulative flow diagram.'],
        ['Het gemiddelde is de beste SLE', '100% bezetting verspilt geen tijd', 'Een WIP-limiet haalt de wachtrij van hoge bezetting weg', 'Uit elkaar lopende lijnen betekenen een stijgende throughput'],
        ['The average is the best SLE', '100% utilisation wastes no time', 'A WIP limit removes the queue of high utilisation', 'Diverging lines mean rising throughput'],
      ),
    },
  },
};
