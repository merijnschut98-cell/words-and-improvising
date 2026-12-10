
// Blueprint pm.portfolio: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.portfolio',
  topics: {
    programmes: {
      1: L(
        ['Beoordelen welke projecten in een programma horen omdat het doel zonder hen niet standhoudt, de juiste plek voor een besluit kiezen, en een groen statusrapport met een stilstaand uitkomstgetal herkennen.'],
        ['Judge which projects belong in a programme because the goal does not hold without them, pick the right place for a decision, and recognise a green status report with a stalled outcome figure.'],
        ['Projecten in een programma zetten omdat ze om hetzelfde geld strijden', 'De programmaraad over projectdetails laten beslissen', 'Meer detail per project vragen als antwoord op een stilstaand doel'],
        ['Putting projects in a programme because they compete for the same money', 'Letting the programme board decide project details', 'Asking for more detail per project as the answer to a stalled goal'],
      ),
      2: L(
        ['Een visie die voor de vloer geschreven is onderscheiden van een slogan of doelstelling, herkennen wanneer een verandering een programma vraagt, en een tranche-indeling kiezen die gebruik en baten vroeg oplevert.'],
        ['Tell a vision written for the floor from a slogan or a target, recognise when a change needs a programme, and choose a tranche split that brings use and benefits early.'],
        ['Een visie vol doelcijfers of managementtaal schrijven', 'Elke systeemvervanging als programma behandelen', 'Tranches indelen naar technische laag in plaats van naar bruikbare stap'],
        ['Writing a vision full of targets or management language', 'Treating every system replacement as a programme', 'Splitting tranches by technical layer instead of usable step'],
      ),
      3: L(
        ['Beoordelen wat op een integrale planning thuishoort, en bij een afhankelijkheid van een andere partij ontkoppelen met een teststub in plaats van wachten of live testen.'],
        ['Judge what belongs on an integrated plan, and decouple with a test stub instead of waiting or testing live when a dependency sits with another party.'],
        ['Taken en uren van teams op de integrale planning zetten', 'Wachten tot de andere partij klaar is en de datum opschuiven', 'Op het live systeem van de andere partij testen'],
        ['Putting team tasks and hours on the integrated plan', 'Waiting for the other party and shifting the date', 'Testing on the other party’s live system'],
      ),
      4: L(
        ['Veranderlast optellen tegen de grens van de zwaarst getroffen groep en een voorstel kiezen dat verplichte veranderingen houdt, en bij een tranche-review pauzeren als het gebruik achterblijft.'],
        ['Add up change load against the limit of the hardest-hit group and choose a proposal that keeps mandatory changes, and pause at a tranche review when use lags.'],
        ['De last laten staan en alleen extra ondersteuning regelen', 'Doorgaan omdat het opgeleverd is op tijd en binnen budget', 'Het programma stoppen zodra de baten nog niet op gang zijn'],
        ['Leaving the load as it is and only arranging extra support', 'Carrying on because delivery was on time and within budget', 'Stopping the programme as soon as benefits have not started'],
      ),
    },
    priorities: {
      1: L(
        ['Projecten rangschikken op waarde per schaarse dag en alleen de dagen van de bottleneck tellen, en de wet van Little toepassen op doorlooptijd.'],
        ['Rank projects by value per scarce day, counting only the bottleneck’s days, and apply Little’s law to lead time.'],
        ['Rangschikken op totale waarde', 'Alle dagen meetellen, ook die van ruim beschikbare mensen', 'Denken dat minder open projecten de doorlooptijd niet verkort'],
        ['Ranking by total value', 'Counting all days, including those of plentiful people', 'Thinking fewer open projects does not shorten lead time'],
      ),
      2: L(
        ['In een capaciteitsmatrix overboekte mensen aanwijzen, en doorlooptijd uit beschikbare dagen per maand afleiden.'],
        ['Spot overbooked people in a capacity matrix, and derive lead time from available days per month.'],
        ['Geboekte dagen niet optellen over projecten', 'Doorlooptijd gelijkstellen aan de inspanning in werkdagen', 'Een vol geboekte persoon als overboekt zien'],
        ['Not adding booked days across projects', 'Equating lead time with effort in working days', 'Seeing a fully booked person as overbooked'],
      ),
      3: L(
        ['Situaties koppelen aan een urgentieprofiel, een volgorde bepalen met kosten van vertraging gedeeld door duur, en bij een vaste datum een uiterste startdatum vastleggen.'],
        ['Match situations to an urgency profile, set an order with cost of delay divided by duration, and fix a latest start date for a fixed-date item.'],
        ['Rangschikken op alleen het bedrag per maand', 'Het project met de vaste datum altijd eerst doen', 'Het team splitsen zodat niets hoeft te wachten'],
        ['Ranking on the monthly amount alone', 'Always doing the fixed-date project first', 'Splitting the team so that nothing has to wait'],
      ),
      4: L(
        ['Beoordelen welke verzoeken echt verplicht zijn en bovenaf mogen, en een zombieproject herkennen aan stilstand of een vervallen businesscase.'],
        ['Judge which requests are really mandatory and may come off the top, and recognise a zombie project by standstill or a case that has gone.'],
        ['Een leveranciersadvies als verplicht zien', 'Een wens voor een audit als verplicht zien', 'Elk project dat achterloopt een zombie noemen'],
        ['Seeing a supplier’s advice as mandatory', 'Seeing a wish before an audit as mandatory', 'Calling every project that is late a zombie'],
      ),
    },
    governance: {
      1: L(
        ['Met toleranties per dimensie bepalen wie beslist, en uit een agenda de punten kiezen die een besluit zijn en geen update.'],
        ['Use tolerances per dimension to decide who decides, and pick from an agenda the items that are decisions rather than updates.'],
        ['Toleranties optellen of pas bij twee overschrijdingen escaleren', 'Een presentatie van resultaten als besluit zien', 'Een overzicht van bestede budget als besluit zien'],
        ['Adding tolerances or escalating only at two breaches', 'Seeing a presentation of results as a decision', 'Seeing an overview of budget spent as a decision'],
      ),
      2: L(
        ['Situaties koppelen aan go, kill, hold of recycle, salamitactiek herkennen aan patroon en som, en bij een gate die nooit stopt de criteria aanscherpen.'],
        ['Match situations to go, kill, hold or recycle, spot salami slicing by pattern and sum, and sharpen the criteria when a gate never stops anything.'],
        ['Elke aanvraag apart onder de grens laten passeren', 'Meer capaciteit geven aan een volle pijplijn', 'Een tweede gate met dezelfde mensen toevoegen'],
        ['Letting every request pass under the limit on its own', 'Giving more capacity to a full pipeline', 'Adding a second gate with the same people'],
      ),
      3: L(
        ['Een directiestuk concreet maken over de gevolgen van niet beslissen, een tegenstander niet overslaan bij het voorsorteren, en bij minder tijd besluit en advies vooropzetten.'],
        ['Make a board paper concrete about the cost of not deciding, not skip an opponent when pre-wiring, and put decision and recommendation first when time is cut.'],
        ['Een vaag risico zonder datum of bedrag noemen', 'Alleen de voorstanders voorsorteren', 'Het punt laten verschuiven naar volgende maand'],
        ['Naming a vague risk without date or amount', 'Pre-wiring only the supporters', 'Letting the item move to next month'],
      ),
      4: L(
        ['Soorten PMO herkennen aan wat het doet, en assurance naar omvang en risico vooraf plannen en spreiden.'],
        ['Recognise PMO types by what they do, and plan assurance in advance by size and risk and spread it out.'],
        ['Alle programma’s in dezelfde maand laten beoordelen', 'Programmamanagers hun eigen review laten plannen', 'Alleen programma’s die rood melden laten beoordelen'],
        ['Reviewing all programmes in the same month', 'Letting programme managers plan their own review', 'Reviewing only programmes that report red'],
      ),
    },
    benefits: {
      1: L(
        ['Een trigger voor ingrijpen toepassen op een reeks maandcijfers, en bewijs voor toerekening van sterk naar zwak ordenen.'],
        ['Apply a trigger for acting to a series of monthly figures, and order evidence for attribution from weak to strong.'],
        ['Al bij de eerste dip ingrijpen', 'Een indruk van de trainer als bewijs zien', 'Voor en na zien als bewijs van oorzaak'],
        ['Acting at the first dip', 'Seeing a trainer’s impression as evidence', 'Seeing before and after as proof of cause'],
      ),
      2: L(
        ['Negatieve baten onderscheiden van baten, een tussenbaat kiezen die vroeg toont of de keten werkt, en een batenkaart achterstevoren beginnen bij de baat.'],
        ['Tell dis-benefits from benefits, choose an intermediate measure that shows early whether the chain works, and start a benefits map backwards from the benefit.'],
        ['Een positief effect als negatieve baat zien', 'Geplaatste sensoren als tussenbaat zien', 'Beginnen bij de functies van het systeem'],
        ['Seeing a positive effect as a dis-benefit', 'Seeing installed sensors as an intermediate benefit', 'Starting with the features of the system'],
      ),
      3: L(
        ['Baten volgen tegen de aanloopcurve in plaats van het volle bedrag, harde besparingen onderscheiden van vrijgekomen capaciteit, en een besparing zuiveren voor volume.'],
        ['Track benefits against the ramp-up rather than the full amount, tell hard savings from freed capacity, and clean a saving for volume.'],
        ['Tegen het volle bedrag meten', 'Vrijgekomen uren als besparing in de P&L zien', 'De volledige daling aan het project toeschrijven'],
        ['Measuring against the full amount', 'Seeing freed hours as a saving in the P&L', 'Crediting the whole drop to the project'],
      ),
      4: L(
        ['Per probleem van een businesscase de passende remedie kiezen, en een referentieklasse kiezen van vergelijkbare eerdere projecten met bekende resultaten.'],
        ['Choose the fitting remedy for each problem of a business case, and choose a reference class of similar past projects with known results.'],
        ['Een referentieklasse van alle soorten investeringen nemen', 'Brochurecases van leveranciers als referentie nemen', 'Eén recent project als referentie nemen'],
        ['Taking all kinds of investment as the reference class', 'Taking supplier brochure cases as the reference', 'Taking one recent project as the reference'],
      ),
    },
  },
};
