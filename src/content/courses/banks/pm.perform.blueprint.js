// Blueprint pm.perform: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.perform',
  topics: {
    indicators: {
      1: L(
        [
          'Cijfers van vroege waarschuwing tot laat resultaat op volgorde zetten, een bewaker kiezen voor één outputcijfer, en maatstaven indelen in de vier invalshoeken van de balanced scorecard.',
        ],
        [
          'Order figures from early warning to late result, choose a guard for a single output number, and sort measures into the four views of the balanced scorecard.',
        ],
        [
          'Een cijfer over belasting zien als bewaker van een outputcijfer',
          'Een resultaat dat achteraf wordt gemeten behandelen als vroege waarschuwing',
          'Een trainingsmaatstaf onder financieel plaatsen omdat er geld aan wordt uitgegeven',
          'De leeftijd van open werk zien als controle op de kwaliteit van wat gesloten is',
        ],
        [
          'Taking a figure that describes workload as the guard for an output number',
          'Treating a result that is measured after the fact as an early warning',
          'Putting a training measure under the financial view because money is spent on it',
          'Seeing the age of open work as a check on the quality of what was closed',
        ],
      ),
      2: L(
        [
          'Beoordelen welke tak van een vermenigvuldigde boom het eerst aandacht verdient op grond van het gat met een realistisch niveau.',
          'Een boom die zijn top narekent onderscheiden van een boom die alleen invloeden opsomt.',
        ],
        [
          'Judge which branch of a multiplied tree deserves attention first from its gap to a realistic level.',
          'Tell a tree that recomputes its top from a tree that only lists influences.',
        ],
        [
          'Beginnen bij de tak die het makkelijkst te veranderen is in plaats van de tak met het grootste gat',
          'Aan prijzen of acties werken waar het gat klein is',
          'Een lijst van invloeden zien als een formule',
          'Openingstijden zien als hefboom voor bezettingen per uur',
        ],
        [
          'Starting with the branch that is easiest to change instead of the one with the biggest gap',
          'Working on prices or promotions where the gap is small',
          'Treating a list of influences as a formula',
          'Taking opening hours as a lever on turns per hour',
        ],
      ),
      3: L(
        [
          'Uitleggen waarom een verhouding kan bewegen terwijl het werk hetzelfde blijft, en wat een KPI-kaart moet vastleggen voordat twee analisten het eens zijn.',
          'Eén definitie kiezen voor eenheden die verschillend tellen en de reeks leesbaar houden.',
        ],
        [
          'Explain why a ratio can move while the work stays the same, and what a KPI card must fix before two analysts agree.',
          'Choose one definition for units that count differently and keep the series readable.',
        ],
        [
          'Een lager percentage lezen als betere beheersing terwijl de basis groeide',
          'Een week buiten het cijfer laten in plaats van de basis te regelen',
          'Denken dat een voetnoot ongelijke cijfers vergelijkbaar maakt',
          'De strengste regel zien als de eerlijkste',
          'De eigenaar of de richting van het cijfer zien als keuzes die het cijfer veranderen',
        ],
        [
          'Reading a lower percentage as better control when the base grew',
          'Leaving a week out of the figure instead of fixing the base',
          'Thinking a footnote makes unlike figures comparable',
          'Taking the strictest rule as the most honest one',
          'Taking the owner or the direction of the number as choices that change the number',
        ],
      ),
      4: L(
        [
          'Een pijl op een strategiekaart beoordelen aan de hand van data als er in dezelfde periode een tweede verandering was.',
          'Maatstaven herkennen die geen pijl naar de strategie hebben.',
        ],
        [
          'Judge a strategy-map arrow against data when a second change happened in the same period.',
          'Spot measures that have no arrow to the strategy.',
        ],
        [
          'Een pijl bewezen noemen omdat beide vakken bewogen',
          'Een pijl fout noemen omdat er ook een andere verandering was',
          'Nog een periode wachten in plaats van een eerlijke vergelijking te zoeken',
          'Maatstaven houden omdat ze makkelijk te tellen zijn of altijd zijn gerapporteerd',
        ],
        [
          'Calling an arrow proven because both boxes moved',
          'Calling an arrow wrong because another change happened as well',
          'Waiting another period instead of looking for a fair comparison',
          'Keeping measures because they are easy to count or have always been reported',
        ],
      ),
    },
    targets: {
      1: L(
        [
          'Het doel, de KPI, de streefwaarde en de deadline in een plan uit elkaar houden.',
          'Een doel één met naam genoemde persoon geven die ervoor verantwoordelijk is.',
        ],
        [
          'Tell the goal, the KPI, the target and the deadline apart in a plan.',
          'Give a goal one named person who answers for it.',
        ],
        [
          'De streefwaarde en de KPI als hetzelfde zien',
          'Denken dat eigenaarschap van het hele team genoeg is',
          'De opdrachtgever noemen omdat hij het gezag heeft',
          'Een teamresultaat in persoonlijke plakjes snijden',
        ],
        [
          'Treating the target and the KPI as the same thing',
          'Thinking ownership by the whole team is enough',
          'Naming the sponsor because he has the authority',
          'Cutting a team result into personal slices',
        ],
      ),
      2: L(
        [
          'Een geloofwaardig doel opbouwen uit de eigen beste weken van het team en vragen waarom als een voorstel eronder ligt.',
          'Een resultaat lezen tegen een bandbreedte en een actiegrens, en zien wie het meest in de verleiding komt te overdrijven na een nipte misser.',
        ],
        [
          'Build a believable target from the team’s own best weeks and ask why when a proposal sits below them.',
          'Read a result against a target range and a trigger, and see who is most tempted to overstate after a narrow miss.',
        ],
        [
          'Een laag voorstel accepteren omdat mensen verdedigen wat ze zelf stellen',
          'Een hoge ambitie stellen zonder te vragen wat er zou veranderen',
          'Een lager doel afkopen met een bonus',
          'Stoppen bij elke week buiten de bandbreedte',
          'Het team verdenken dat er het verst vandaan zit in plaats van het team dat nipt miste',
        ],
        [
          'Accepting a low proposal because people defend what they set',
          'Setting a high ambition without asking what would change',
          'Buying a lower target with a bonus',
          'Stopping for every week outside the target range',
          'Suspecting the team that is furthest away rather than the one that narrowly missed',
        ],
      ),
      3: L(
        [
          'Doorbraakdoelen onderscheiden van dagelijkse sturing.',
          'Een middel een doel van het niveau eronder laten worden, en het plan aanpassen als de maandelijkse check een gat laat zien.',
        ],
        [
          'Tell breakthrough objectives from daily management.',
          'Let a means become an objective of the level below, and adapt the plan when the monthly check shows a gap.',
        ],
        [
          'Het op niveau houden van een huidig niveau zien als doorbraak',
          'Het middel houden bij de manager die het doel bezit',
          'Middelen toevoegen als extra topdoelen',
          'Inhalen met extra werk in plaats van het middel aan te passen',
          'Een doel dat achterloopt verbergen of wachten op de jaarevaluatie',
        ],
        [
          'Counting the upkeep of a current level as a breakthrough',
          'Keeping the means with the manager who owns the objective',
          'Adding means as extra top objectives',
          'Catching up with extra work instead of changing the means',
          'Hiding an objective that is behind, or waiting for the year-end review',
        ],
      ),
      4: L(
        [
          'Een doel herkennen dat wordt gehaald door de data te vervormen en niet door het werk te veranderen.',
          'Beoordelen voor wie een moeilijk, specifiek doel helpt omdat die persoon de middelen in de hand heeft.',
        ],
        [
          'Recognise a target that is met by distorting the data and not by changing the work.',
          'Judge for whom a hard, specific target helps because the person controls the means.',
        ],
        [
          'Een veranderde manier van tellen een verbetering van het systeem noemen',
          'Het systeem vervormen en de data vervormen door elkaar halen',
          'Aannemen dat een moeilijk doel helpt, wat het systeem ook bepaalt',
          'De persoon kiezen die het meest van externe partijen afhangt',
        ],
        [
          'Calling a changed way of counting an improvement of the system',
          'Mixing up distorting the system and distorting the data',
          'Assuming a hard target helps whatever the system decides',
          'Picking the person who depends most on outside parties',
        ],
      ),
    },
    behaviour: {
      1: L(
        [
          'Een open vraag herkennen en een patroon onderscheiden van een eenmalige oorzaak.',
          'Een discussie over de data oplossen voordat je over oorzaken praat.',
        ],
        [
          'Recognise an open question and tell a pattern from a one-off.',
          'Settle a data dispute before discussing causes.',
        ],
        [
          'Een vraag die uitnodigt tot ja of nee als open tellen',
          'Een ziektedag, een lekke band of een afgesloten weg als patroon zien',
          'Doorgaan met het cijfer van het officiële rapport',
          'Het lagere cijfer nemen om veilig te zijn',
          'De oorzaken van twee reeksen cijfers tegelijk bespreken',
        ],
        [
          'Counting a question that invites yes or no as open',
          'Treating a sick day, a flat tyre or a closed road as a pattern',
          'Carrying on with the number of the official report',
          'Taking the lower number to be safe',
          'Discussing the causes of two sets of numbers at once',
        ],
      ),
      2: L(
        [
          'Zien welk extra cijfer krenten uit de pap halen blootlegt.',
          'Het teken herkennen dat een prikkel verkeerd uitpakt.',
        ],
        [
          'Spot which extra figure exposes cherry-picking.',
          'Recognise the sign that an incentive is perverse.',
        ],
        [
          'Een cijfer over belasting of kosten kiezen, dat niets zegt over wachten',
          'Meer van het beloonde gedrag zien als bewijs dat de prikkel werkt',
          'Tevredenheid van personeel over een bonus zien als teken van een goede prikkel',
          'Een kortere opnameduur goed vinden zonder te kijken naar wat terugkwam',
        ],
        [
          'Choosing a figure about workload or cost, which says nothing about waiting',
          'Seeing more of the rewarded behaviour as proof that the incentive works',
          'Reading staff satisfaction with a bonus as a sign of a good incentive',
          'Reading a shorter stay as good without looking at what came back',
        ],
      ),
      3: L(
        [
          'Een ranglijst of beloning rond melden beoordelen, en zien dat het cijfer wordt vervalst en het werk eronder lijdt.',
          'Het bewijs vinden dat een cijfer bewoog zonder dat het werk beter werd.',
        ],
        [
          'Judge a ranking or reward on reporting, and see that the number gets corrupted and the work suffers.',
          'Find the evidence that a number moved without the work improving.',
        ],
        [
          'Geloven dat een prijs mensen zorgvuldiger maakt',
          'Een ranglijst eerlijker maken in plaats van de prikkel weg te nemen',
          'Een auditor toevoegen in plaats van melden veilig te maken',
          'Een daling van een aantal lezen als sneller oplossen',
          'Een lager aantal een voorlopende indicator voor minder klachten noemen',
          'Een anekdote als het beste bewijs nemen',
        ],
        [
          'Believing a prize makes people more careful',
          'Making a league table fairer instead of removing the incentive',
          'Adding an auditor instead of making reporting safe',
          'Reading a drop in a count as faster fixing',
          'Calling a lower count a leading indicator of fewer complaints',
          'Taking an anecdote as the best evidence',
        ],
      ),
      4: L(
        [
          'Een leidinggevende onder vier ogen feedback geven op waargenomen gedrag en het effect ervan.',
          'Zien wat een leidinggevende mist die rood veilig heeft gemaakt maar geen normen stelt.',
        ],
        [
          'Give a leader feedback in private on observed behaviour and its effect.',
          'See what a leader is missing who has made red safe but sets no standards.',
        ],
        [
          'Een oordeel of horen zeggen als feedback geven',
          'Advies geven zonder te zeggen wat je zag',
          'De doelen verlagen zodat het rood verdwijnt',
          'Terug naar aanspreken met consequenties omdat veilig melden niets oplevert',
          'Veilig melden zien als het eindresultaat',
        ],
        [
          'Giving a judgement or hearsay as feedback',
          'Giving advice without saying what you saw',
          'Lowering the targets so that the red disappears',
          'Going back to holding people to account with consequences because safe reporting delivers nothing',
          'Seeing safe reporting as the end result',
        ],
      ),
    },
    rhythm: {
      1: L(
        [
          'De cijfers van een bord indelen in veiligheid, kwaliteit, levering en kosten.',
          'De stand tegenover het plan op een uur-per-uurbord uitrekenen, en beoordelen wat een bord laat sturen.',
        ],
        [
          'Sort the numbers of a board into safety, quality, delivery and cost.',
          'Work out the position against plan on an hour-by-hour chart, and judge what makes a board steer.',
        ],
        [
          'Alleen de uren tellen die te kort kwamen',
          'Foto’s, presentaties of een trendgrafiek toevoegen in plaats van dat leidinggevenden opvolgen',
          'Wachttijden onder kosten plaatsen',
          'Om een presentatie van elk rood cijfer vragen',
        ],
        [
          'Counting only the hours that were short',
          'Adding photos, presentations or a trend chart instead of leaders following up',
          'Putting waiting times under cost',
          'Asking for a presentation of every red',
        ],
      ),
      2: L(
        [
          'De frequentie van het overleg afstemmen op hoe snel een cijfer kan veranderen.',
          'Een escalatie afsluiten met een eigenaar en een datum.',
        ],
        [
          'Match the review frequency to how fast a number can change.',
          'Close an escalation with an owner and a date.',
        ],
        [
          'Een traag cijfer dagelijks herhalen om het in het achterhoofd te houden',
          'Een dagelijkse peiling toevoegen om een vers cijfer te maken',
          'Het hele overleg naar wekelijks verplaatsen',
          'Een grafiek of meer meningen toevoegen zonder eigenaar en datum',
          'De teamleider laten beslissen wat hij niet kan',
        ],
        [
          'Repeating a slow number daily to keep it in mind',
          'Adding a daily poll to create a fresh figure',
          'Moving the whole meeting to weekly',
          'Adding a chart or more opinions without an owner and a date',
          'Asking the team leader to decide what he cannot',
        ],
      ),
      3: L(
        [
          'Een year-to-date-cijfer tegen een plan lezen en zien wat één kleur kan verbergen.',
          'De regels kiezen die tijd verdienen als je stuurt op uitzonderingen.',
        ],
        [
          'Read a year-to-date figure against a plan and see what a single colour can hide.',
          'Choose the rows that deserve time under management by exception.',
        ],
        [
          'Het jaar rood noemen zodra de laatste maanden rood zijn, ook als het totaal voor ligt',
          'Tot december wachten met iets zeggen',
          'Denken dat groene en rode maanden elkaar opheffen zonder ze op te tellen',
          'Regels bespreken die groen zijn en op plan liggen',
          'Een groene regel overslaan die veel te mooi is',
        ],
        [
          'Calling the year red as soon as the latest months are red, even when the total is ahead',
          'Waiting for December before saying anything',
          'Thinking that green and red months cancel out without adding them up',
          'Discussing rows that are green and on plan',
          'Skipping a green row that is far too good',
        ],
      ),
      4: L(
        [
          'De natuurlijke procesgrenzen uitrekenen uit een gemiddelde en een gemiddeld bewegend bereik, en een nieuw punt beoordelen.',
          'Een doel naast de grenzen leggen en bepalen wanneer je ze opnieuw berekent.',
        ],
        [
          'Compute the natural process limits from an average and an average moving range, and judge a new point.',
          'Compare a target with the limits and decide when to recompute them.',
        ],
        [
          'Een punt alleen beoordelen op zijn afstand tot het gemiddelde',
          'De bovengrens van het bewegend bereik en de natuurlijke grens door elkaar halen',
          'Denken dat een signaal altijd een lange reeks vraagt',
          'Groen tegen een doel buiten de grenzen lezen als verbetering',
          'Een doel aanscherpen tot een niveau binnen de grenzen',
          'Grenzen herberekenen om één lage week of een mening',
        ],
        [
          'Judging a point on its distance to the average alone',
          'Mixing up the range limit and the natural limit',
          'Thinking a signal always needs a long run',
          'Reading green against a target outside the limits as improvement',
          'Tightening a target to a level inside the limits',
          'Recomputing limits because of one low week or an opinion',
        ],
      ),
    },
  },
};
