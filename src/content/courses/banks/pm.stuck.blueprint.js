// Blueprint pm.stuck: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.stuck',
  topics: {
    diagnose: {
      1: L(
        ['De vier soorten vastzitten (onduidelijk doel, onduidelijke weg, mensen, capaciteit) herkennen aan hun signalen en weten waar je begint.'],
        ['Recognise the four kinds of stuck (unclear goal, unclear way, people, capacity) from their signals and know where to start.'],
        ['Een doelprobleem aanpakken door harder te duwen', 'Beginnen bij het laatste “nee” in plaats van het eerste', 'Een enkel experiment of een expert inzetten als het doel nog onduidelijk is'],
        ['Treat a goal problem by pushing harder', 'Start at the last “no” instead of the first', 'Bring in one experiment or an expert while the goal is still unclear'],
      ),
      2: L(
        ['Een diagnose onderbouwen met feiten uit papier, wat je ziet en wat mensen zeggen, en PPC berekenen.'],
        ['Back a diagnosis with facts from paper, what you see and what people say, and work out PPC.'],
        ['Half afgeronde acties tellen in de PPC', 'Alleen praten met mensen die het met je eens zijn', 'De cijfers uit een systeem geloven zonder te kijken hoe ze ontstaan'],
        ['Counting half-done actions in the PPC', 'Talking only to people who agree with you', 'Trusting system figures without checking how they are made'],
      ),
      3: L(
        ['Doorvragen van symptoom naar oorzaak met het ijsbergmodel, en een systeemoorzaak onderscheiden van een persoonsoorzaak.'],
        ['Dig from symptom to cause with the iceberg model, and tell a system cause from a person cause.'],
        ['Stoppen bij “mensen hebben geen tijd” of “ze zijn niet gemotiveerd”', 'Demings 94% gebruiken om niemand meer aan te spreken', 'Doorvragen tot “de cultuur”, te groot om iets mee te doen'],
        ['Stopping at “people have no time” or “they are not motivated”', 'Using Deming’s 94% to never hold anyone to account', 'Digging down to “the culture”, too big to act on'],
      ),
      4: L(
        ['Een projectreview opzetten: onafhankelijk, met afspraken vooraf, interviews op alle lagen en een eerlijk rapport.'],
        ['Set up a project review: independent, with agreements up front, interviews at all levels and an honest report.'],
        ['De projectleider pas bij het eindrapport spreken', 'Praten met twee sleutelfiguren en dat een review noemen', 'Een rapport dat de sponsor spaart terwijl die deel van het probleem is'],
        ['Speaking to the project manager only at the final report', 'Talking to two key people and calling that a review', 'A report that spares the sponsor while he is part of the problem'],
      ),
    },
    unknown: {
      1: L(
        ['Tijd kopen als je het niet weet: een concreet moment noemen en nakomen, en weten, denken en niet weten scheiden.'],
        ['Buy time when you do not know: name a specific moment and keep it, and separate knowing, thinking and not knowing.'],
        ['Een vaag “ik kom er snel op terug”', 'Een gok als feit brengen om zeker te klinken', 'In een tussenbericht een oorzaak noemen die je nog niet bevestigd hebt'],
        ['A vague “I’ll get back to you soon”', 'Presenting a guess as fact to sound sure', 'Naming an unconfirmed cause in a holding statement'],
      ),
      2: L(
        ['Op tijd en goed om hulp vragen: de juiste persoon kiezen en hulp vragen scheiden van escaleren.'],
        ['Ask for help early and well: pick the right person and tell asking for help from escalating.'],
        ['Hulp vragen is hetzelfde als escaleren', 'Je huiswerk bij de klant neerleggen', 'Bij één persoon stoppen als die niet kan helpen'],
        ['Asking for help is the same as escalating', 'Handing your homework to the client', 'Stopping at one person when he cannot help'],
      ),
      3: L(
        ['Een omkeerbaar besluit snel testen met een klein experiment met stopcriterium, en een onomkeerbaar besluit zorgvuldig analyseren.'],
        ['Test a reversible decision quickly with a small experiment and a stop criterion, and analyse an irreversible decision carefully.'],
        ['Twee veranderingen tegelijk testen', 'Een test zonder vergelijkingsgroep of vooraf afgesproken meting', 'Experimenteren met veiligheid'],
        ['Testing two changes at once', 'A test without a comparison group or pre-agreed measure', 'Experimenting with safety'],
      ),
      4: L(
        ['Het soort probleem herkennen met Cynefin en de aanpak kiezen: een expert bij gecompliceerd, kleine proeven bij complex, en een gemengd probleem opknippen.'],
        ['Recognise the kind of problem with Cynefin and choose the approach: an expert for complicated, small trials for complex, and cutting a mixed problem up.'],
        ['Een complex probleem blijven analyseren in de hoop op één juiste oorzaak', 'Experimenteren waar een expert het antwoord gewoon weet', 'Cynefin als stempel gebruiken in plaats van als gesprek'],
        ['Keep analysing a complex problem hoping for one right cause', 'Experimenting where an expert simply knows the answer', 'Using Cynefin as a stamp instead of a conversation'],
      ),
    },
    politics: {
      1: L(
        ['Een blokkeerder aanpakken: eerst capaciteit uitsluiten, het niveau van weerstand bepalen en onder vier ogen beginnen met een feit en een vraag.'],
        ['Handle a blocker: rule out capacity first, find the level of resistance and open one-on-one with a fact and a question.'],
        ['Meer uitleg geven aan iemand die zich bedreigd voelt', 'Eromheen werken of duwen als eerste reflex', 'Beginnen met een oordeel over zijn houding'],
        ['More explanation for someone who feels threatened', 'Pushing or working around him as a first reflex', 'Opening with a verdict on his attitude'],
      ),
      2: L(
        ['Bij klantdruk eerst het tempo eruit halen: erkennen, een terugbelmoment noemen, feiten en echte behoefte zoeken, dan opties.'],
        ['Under client pressure, slow down first: acknowledge, name a call-back moment, find the facts and the real need, then options.'],
        ['Een ja aan de telefoon waar je maandag spijt van hebt', 'Je verdedigen met het contract tot je de discussie wint en de klant verliest', 'Je eigen manager pas inlichten nadat de klant is geëscaleerd'],
        ['A yes on the phone that you regret by Monday', 'Defending with the contract until you win the argument and lose the client', 'Telling your own manager only after the client has escalated'],
      ),
      3: L(
        ['Een stil veto herkennen aan signalen, toezeggingen specifiek maken en de echte beslisser vinden zonder zelf politiek te spelen.'],
        ['Recognise a pocket veto from its signals, make commitments specific and find the real decision-maker without playing politics yourself.'],
        ['Elke vage toezegging als echte afspraak accepteren', 'Via een ploegleider of gangpraat druk zetten', 'Direct over het hoofd van de blokkeerder naar zijn baas stappen'],
        ['Accepting every vague commitment as a real agreement', 'Applying pressure through a shift lead or corridor talk', 'Going over the blocker’s head straight to his boss'],
      ),
      4: L(
        ['Een patstelling tussen twee afdelingen oplossen: stoppen met pendelen, eerst belangen bespreken, dan samen escaleren met een gedeelde maatstaf.'],
        ['Resolve a deadlock between two departments: stop shuttling, discuss interests first, then escalate together with a shared measure.'],
        ['Pendeldiplomatie en eindeloos bemiddelen', 'Alleen naar de baas stappen, zodat een van beiden zich verraden voelt', 'De keuze zo verpakken dat jouw voorkeur wint'],
        ['Shuttle diplomacy and endless mediating', 'Going to the boss alone, so that one of them feels betrayed', 'Packaging the choice so that your preference wins'],
      ),
    },
    restart: {
      1: L(
        ['Concreet iets van de sponsor vragen: de drie taken (beslissen, ruimte maken, rugdekking) en een vast sponsorgesprek met het besluit vooraan.'],
        ['Ask the sponsor for something concrete: the three jobs (deciding, making room, air cover) and a fixed check-in with the decision first.'],
        ['Vragen om “meer steun” zonder te zeggen welke', 'Alleen goed nieuws brengen tot het te laat is', 'Om de sponsor heen werken omdat hij druk is'],
        ['Asking for “more support” without saying which', 'Bringing only good news until it is too late', 'Working around the sponsor because he is busy'],
      ),
      2: L(
        ['Een vastgelopen team weer op gang brengen met een klein, zichtbaar succes dat het team zelf belangrijk vindt, en dagelijkse obstakels wegnemen.'],
        ['Restart a stuck team with a small, visible win that the team itself finds important, and remove daily obstacles.'],
        ['Een klein succes kiezen om de stuurgroep te imponeren', 'Een groot herontwerp als eerste stap', 'Vieren zonder de volgende stap'],
        ['Choosing a small win to impress the steering group', 'A big redesign as the first step', 'Celebrating without the next step'],
      ),
      3: L(
        ['Een falend project herstarten: verzonken kosten loslaten, eerlijk beoordelen, eerst je eigen manager en dan de sponsor, en opnieuw contracteren.'],
        ['Reset a failing project: let go of sunk cost, assess honestly, talk to your own manager before the sponsor, and re-contract.'],
        ['Doorgaan omdat er al zoveel is uitgegeven', 'Een herstart die alleen de einddatum verschuift', 'Je eigen aandeel weglaten uit de analyse'],
        ['Carrying on because so much is already spent', 'A reset that only moves the end date', 'Leaving your own part out of the assessment'],
      ),
      4: L(
        ['Een herstelplan van vier tot zes weken maken: scope snijden met MoSCoW (must haves rond 60%), wekelijkse mijlpalen en een ijkmoment.'],
        ['Make a four-to-six-week recovery plan: cut scope with MoSCoW (must haves around 60%), weekly milestones and a check-in point.'],
        ['Alles must noemen en strakker plannen', 'Elke week een nieuwe prioriteit', 'Na twee goede weken het project weer los laten lopen'],
        ['Calling everything a must and planning tighter', 'A new priority every week', 'Letting the project run loose again after two good weeks'],
      ),
    },
  },
};
