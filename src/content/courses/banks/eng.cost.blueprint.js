// Blueprint eng.cost: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.cost',
  topics: {
    costprice: {
      1: L(
        ["Zien dat een kostprijsregel een hoeveelheid maal een tarief is, en dat uitval, opbrengst van het materiaal en de seriegrootte de kostprijs per goed stuk sturen."],
        ["See that a cost price line is a quantity times a rate, and that scrap, material yield and batch size drive the cost per good part."],
        ["Hetzelfde uitvalpercentage als dezelfde kosten zien, ongeacht waar in het proces het stuk wordt afgekeurd.","Materiaalrendement verwarren met de prijs per kilo.","Denken dat grotere series alle regels van de kostprijs goedkoper maken.","Een lagere materiaalprijs als beter gebruik van de plaat zien."],
        ["Seeing the same scrap percentage as the same cost, wherever in the process the part is rejected.","Confusing material yield with the price per kilogram.","Thinking bigger batches make every line of the cost price cheaper.","Taking a lower material price for better use of the sheet."],
      ),
      2: L(
        ["Een uurtarief lezen als jaarkosten gedeeld door productieve uren, en zien welk deel van het tarief met de uren meebeweegt."],
        ["Read an hour rate as yearly costs divided by productive hours, and see which part of the rate moves with the hours."],
        ["Denken dat alle kosten van een machine per uur halveren als de uren verdubbelen.","Alleen bemande uren als productief tellen.","Een tarief zien als een vaste prijs per uur, los van de benutting.","Minder getelde uren zien als een lager tarief."],
        ["Thinking all costs of a machine per hour halve when the hours double.","Counting only staffed hours as productive.","Seeing a rate as a fixed price per hour, apart from utilisation.","Seeing fewer counted hours as a lower rate."],
      ),
      3: L(
        ["Een kostendrijver kiezen die het werk van een overheadpool veroorzaakt, en zien dat ABC overhead verschuift zonder het totaal te veranderen.","Een sleutel die sluit niet verwarren met een sleutel die klopt."],
        ["Choose a cost driver that causes the work of an overhead pool, and see that ABC shifts overhead without changing the total.","Not confuse a key that reconciles with a key that is right."],
        ["Een opslag verdedigen omdat hij sluit met de boeken.","Een tweede sleutel op een ander volume zien als een andere logica.","Denken dat ABC de totale overhead of de totale winst verandert.","Een driver kiezen die uren meet in plaats van de gebeurtenis die het werk veroorzaakt.","ABC alleen zien als een manier om producten duurder te maken."],
        ["Defending a surcharge because it reconciles with the books.","Seeing a second key on another volume as a different logic.","Thinking ABC changes total overhead or total profit.","Choosing a driver that measures hours instead of the event that causes the work.","Seeing ABC only as a way to make products dearer."],
      ),
      4: L(
        ["Een offerte van een leverancier lezen met een eigen should-cost: indexclausule, gewicht, leercurve en value engineering op de juiste plek zetten."],
        ["Read a supplier quote with your own should-cost: put the index clause, weight, learning curve and value engineering in the right place."],
        ["Denken dat een index op het eindgewicht ook het snijverlies van de leverancier dekt.","Een leercurve verwachten bij een product dat al jaren loopt of door een machine wordt gestuurd.","Value engineering zien als een jaarlijkse korting of het afknijpen van de marge.","Een prijs voor een standaardonderdeel met jarenlange productie verwarren met een nieuw product."],
        ["Thinking an index on the finished weight also covers the supplier’s offcut.","Expecting a learning curve on a product that has run for years or is paced by a machine.","Seeing value engineering as a yearly discount or squeezing the margin.","Mixing up the price of a standard part with long production and a new product."],
      ),
    },
    decisions: {
      1: L(
        ["Bij een volle bottleneck kiezen op dekkingsbijdrage per bottleneckminuut, en weten welke kosten bij een eenmalige order echt variabel zijn."],
        ["With a full bottleneck choose on contribution per bottleneck minute, and know which costs are really variable for a one-off order."],
        ["Het product met de hoogste dekkingsbijdrage per stuk altijd het beste vinden.","De integrale kostprijs als maat nemen voor een eenmalig besluit.","Lonen die toch worden betaald als variabel zien.","Terugkijken naar de verkoopcijfers in plaats van naar de capaciteit."],
        ["Finding the product with the highest contribution per unit the best.","Taking the full cost price as the measure for a one-off decision.","Seeing wages that are paid anyway as variable.","Looking back at sales figures instead of at capacity."],
      ),
      2: L(
        ["Zelf maken of kopen beoordelen op de kosten die echt verschillen, met oog voor volle capaciteit en voor de doodsspiraal."],
        ["Judge make or buy on the costs that really differ, with an eye on full capacity and on the death spiral."],
        ["Toegerekende overhead als relevante kost zien.","Denken dat vaste operators bij uitbesteden vanzelf wegvallen.","Stijgende kostprijzen van de overgebleven onderdelen lezen als een teken van inefficiëntie.","De prijs van de leverancier zien als het hele koopplaatje."],
        ["Seeing allocated overhead as a relevant cost.","Thinking permanent operators drop away by themselves when you outsource.","Reading rising cost prices of the remaining parts as a sign of inefficiency.","Seeing the supplier’s price as the whole cost of buying."],
      ),
      3: L(
        ["Een prijs opbouwen vanuit kosten, markt en waarde, en de ondergrens per situatie kiezen.","Zien dat kostprijs-plus op opgeblazen kosten de verspilling bij de klant legt."],
        ["Build a price from cost, market and value, and choose the floor per situation.","See that cost-plus on inflated costs hands the waste to the customer."],
        ["Kostprijs-plus als de enige juiste methode zien.","Een prijs bij de waarde voor de klant gelijkstellen aan zijn volledige verlies.","Variabele kosten als ondergrens zien voor elk soort order.","De opslag verlagen om verspilling te compenseren in plaats van haar weg te werken.","Verspilling een kwaliteitsprobleem noemen en geen prijsprobleem."],
        ["Seeing cost-plus as the only right method.","Equating a price at the value to the customer with his full loss.","Seeing variable cost as the floor for every kind of order.","Cutting the mark-up to make up for waste instead of removing it.","Calling waste a quality problem and not a price problem."],
      ),
      4: L(
        ["Klanten en producten beoordelen op winst na de kosten die ze veroorzaken, en zien wat er bij stoppen echt verdwijnt."],
        ["Judge customers and products on profit after the costs they cause, and see what really disappears when you stop."],
        ["De piek van een walviscurve lezen als de beste klant.","Denken dat wegdoen van alle verliesmakers de winst naar het piekpunt tilt.","Een lager ABC-tarief per omstelling zien als geld in de winst-en-verliesrekening.","Direct stoppen zonder te kijken naar vermijdbare kosten en naar andere manieren van bedienen."],
        ["Reading the peak of a whale curve as the best customer.","Thinking that dropping all the loss-makers lifts profit to the peak.","Seeing a lower ABC rate per setup as money in the profit and loss account.","Stopping at once without looking at avoidable costs and other ways of serving."],
      ),
    },
    invest: {
      1: L(
        ["Kasgeld en winst uit elkaar houden: afschrijving is een boekkost, en budgetten zeggen iets over de route, niet over het geld."],
        ["Keep cash and profit apart: depreciation is a book cost, and budgets say something about the route, not about the money."],
        ["Denken dat een langere afschrijvingstijd het betaalde bedrag verlaagt.","Leasen zien als iets waarvoor geen geld nodig is.","Een leasecontract afwijzen omdat het schuld is.","Wachten op het volgende budgetjaar zien als kostenloos."],
        ["Thinking a longer depreciation period lowers the amount paid.","Seeing a lease as something that needs no money.","Rejecting a lease because it is debt.","Seeing waiting for the next budget year as free."],
      ),
      2: L(
        ["Zien wat de terugverdientijd weglaat, en echte kasbesparingen scheiden van vrijgekomen tijd en boekkosten."],
        ["See what payback leaves out, and separate real cash savings from freed time and book costs."],
        ["Denken dat de terugverdientijd de investering negeert.","Denken dat de terugverdientijd op boekwinst rekent.","Vrijgespeelde operatortijd als kasbesparing tellen.","Een niet meer geboekte afschrijving als besparing tellen."],
        ["Thinking payback ignores the investment.","Thinking payback works on book profit.","Counting freed operator time as a cash saving.","Counting a depreciation charge no longer booked as a saving."],
      ),
      3: L(
        ["De juiste regels in een kasstroomtabel zetten (afschrijving telt alleen via de belasting) en weten wanneer de IRR faalt."],
        ["Put the right rows in a cash-flow table (depreciation counts only through tax) and know when the IRR fails."],
        ["Afschrijving als kasstroomregel naast de investering zetten.","Bij twee IRR’s het hoogste percentage kiezen.","De revisie als onderhoud weglaten.","Het belastingschild gelijkstellen aan de afschrijving zelf."],
        ["Putting depreciation as a cash-flow row next to the investment.","Choosing the higher percentage when there are two IRRs.","Leaving out the overhaul as maintenance.","Equating the tax shield with the depreciation itself."],
      ),
      4: L(
        ["Een case verdedigen met een referentieklasse, scenario’s en een gefaseerde start, in plaats van met detail alleen."],
        ["Defend a case with a reference class, scenarios and a staged start, instead of with detail alone."],
        ["Een gedetailleerd plan zien als bewijs voor realisme.","Een vast percentage of een hoger drempelrendement als antwoord op onzekerheid zien.","De besparingen verhogen zodat het lage scenario slaagt.","Uitstel zien als kostenloos zolang de case positief is.","Een vergelijking met andere projecten afwijzen omdat ze anders zijn."],
        ["Seeing a detailed plan as proof of realism.","Seeing a flat percentage or a higher hurdle as the answer to uncertainty.","Raising the savings so that the low scenario passes.","Seeing delay as free as long as the case is positive.","Rejecting a comparison with other projects because they differ."],
      ),
    },
    lean: {
      1: L(
        ["Zien welke kant een voorraad- of betaaltermijnactie op werkkapitaal en doorlooptijd uitwerkt, als eenmalig kaseffect."],
        ["See which way a stock or payment-terms action works on working capital and lead time, as a one-off cash effect."],
        ["Werkkapitaal alleen als voorraad zien.","Later betalen zien als meer schuld in plaats van minder vastgezet geld.","Een eenmalige vrijval van geld als jaarlijkse winst zien.","Meer voorraad zien als oplossing voor een lange doorlooptijd."],
        ["Seeing working capital as stock only.","Seeing paying later as more debt instead of less money tied up.","Seeing a one-off release of money as yearly profit.","Seeing more stock as the answer to a long lead time."],
      ),
      2: L(
        ["Kwaliteitskosten in de vier klassen indelen, en uitval prijzen op wat er echt verloren gaat, ook bij de bottleneck."],
        ["Sort quality costs into the four classes, and price scrap at what is really lost, also at the bottleneck."],
        ["Keuring en preventie door elkaar halen.","Interne en externe faalkosten verwisselen.","Uitval op de bottleneck even duur vinden als elders.","Vrije capaciteit als verspild geld zien."],
        ["Mixing up appraisal and prevention.","Swapping internal and external failure costs.","Finding scrap on the bottleneck as costly as elsewhere.","Seeing spare capacity as wasted money."],
      ),
      3: L(
        ["Zien hoe integrale kostprijsberekening de winst kan sturen via voorraad, en hoe een waardestroomkijk en een box score dat openlijk maken."],
        ["See how absorption costing can steer profit through stock, and how a value stream view and a box score make that open."],
        ["Denken dat extra productie zonder orders de variabele kosten per stuk verlaagt.","Vrijgekomen capaciteit als een besparing boeken.","Een gedeelde machine buiten de waardestromen laten.","Een gelijke verdeling van een gedeeld middel als een eerlijke sleutel zien."],
        ["Thinking extra production without orders lowers the variable cost per part.","Booking freed capacity as a saving.","Leaving a shared machine out of the value streams.","Seeing an even split of a shared resource as a fair key."],
      ),
      4: L(
        ["Een besparing tegen het tarief van de controller tekenen en haar scheiden van prijs, volume, mengsel en dubbeltelling.","Weten welke status een besparing heeft zolang het budget niet is verlaagd."],
        ["Sign a saving at the controller’s rate and separate it from price, volume, mix and double counting.","Know the status of a saving as long as the budget has not been lowered."],
        ["Het gemiddelde loon nemen voor overwerk dat vervalt.","Gevalideerd gelijkstellen aan gerealiseerd.","Een besparing schrappen omdat de manager het budget niet wil verlagen.","Een daling van de rekening volledig aan het project toerekenen.","Vrijgekomen tijd tegen een uurtarief omzetten in geld."],
        ["Taking the average wage for overtime that stops.","Equating validated with realised.","Dropping a saving because the manager will not lower the budget.","Crediting the whole drop in the bill to the project.","Turning freed time into money at an hour rate."],
      ),
    },
  },
};
