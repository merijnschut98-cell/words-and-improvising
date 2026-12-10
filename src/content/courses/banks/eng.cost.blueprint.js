// Blueprint eng.cost: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Engineering rule (Merijn, 7 Dec): how it works and how to spar with engineers, not how to calculate; at most 2 basic one-step calculation items.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'eng.cost',
  topics: {
    costprice: {
      1: L(
        ["Zien dat een kostprijsregel een hoeveelheid maal een tarief is, en dat het moment van afkeuren, de opbrengst van het materiaal en de seriegrootte (via omsteltijd per stuk) de kostprijs per goed stuk sturen."],
        ["See that a cost price line is a quantity times a rate, and that the moment of rejection, material yield and batch size (through changeover per part) drive the cost per good part."],
        ["Een eerdere meting zien als iets dat het defect voorkomt, zodat het uitvalpercentage daalt.","Een extra controlestap zien als reden dat de kostprijs per goed stuk stijgt, ook als hij afkeur voor lassen en schilderen vangt.","Dezelfde afgekeurde stukken even duur vinden, ongeacht waar in het proces ze afvallen.","Een lagere prijs per kilo of grotere series zien als hoger materiaalrendement.","Denken dat een kortere omsteltijd bij elke orderomvang evenveel per stuk scheelt."],
        ["Seeing an earlier check as something that prevents the defect, so that the scrap percentage falls.","Seeing an extra inspection step as a reason for the cost per good part to rise, even when it catches rejects before welding and painting.","Finding the same rejected parts equally costly, wherever in the process they drop out.","Seeing a lower price per kilogram or bigger batches as a higher material yield.","Thinking a shorter changeover saves the same per part at every order size."],
      ),
      2: L(
        ["Een uurtarief lezen als jaarkosten gedeeld door productieve uren, en zien welk deel van het tarief met de uren meebeweegt en welke uren echt tellen (ook onbemand)."],
        ["Read an hour rate as yearly costs divided by productive hours, and see which part of the rate moves with the hours and which hours really count (unmanned too)."],
        ["Denken dat het hele tarief halveert als de uren verdubbelen.","Een tarief zien als een vaste prijs per uur die niet van de gedraaide uren afhangt.","Denken dat extra slijtage in een tweede ploeg het delen van de vaste kosten altijd wegweegt.","Minder getelde uren zien als een lager tarief, of het tarief laten volgen uit de aanschafprijs alleen.","Alleen uren met iemand erbij als productief tellen."],
        ["Thinking the whole rate halves when the hours double.","Seeing a rate as a fixed price per hour that does not depend on the hours run.","Thinking extra wear in a second shift always outweighs spreading the fixed costs.","Seeing fewer counted hours as a lower rate, or letting the rate follow the purchase price alone.","Counting only hours with someone attending as productive."],
      ),
      3: L(
        ["Een kostendrijver kiezen die het werk van een overheadpool veroorzaakt, en zien dat ABC overhead verschuift zonder het totaal te veranderen.","Een sleutel die sluit niet verwarren met een sleutel die klopt."],
        ["Choose a cost driver that causes the work of an overhead pool, and see that ABC shifts overhead without changing the total.","Not confuse a key that reconciles with a key that is right."],
        ["Een opslag verdedigen omdat hij sluit met de boeken.","Een tweede sleutel op materiaal zien als een andere logica, terwijl het er nog steeds een volumesleutel is.","Zeggen dat de opslag niet sluit omdat een geautomatiseerde fabriek weinig arbeidsuren heeft.","Denken dat ABC de totale overhead of de totale winst verandert.","Denken dat een preciezer model alle kostprijzen laat dalen, in plaats van de overhead anders te verdelen.","Een driver kiezen die uren of omzet meet in plaats van de gebeurtenis die het werk veroorzaakt."],
        ["Defending a surcharge because it reconciles with the books.","Seeing a second key on material as a different logic, when it is still a volume key.","Saying the surcharge does not reconcile because an automated plant has few labour hours.","Thinking ABC changes total overhead or total profit.","Thinking a more precise model makes every cost price fall, instead of dividing the overhead differently.","Choosing a driver that measures hours or revenue instead of the event that causes the work."],
      ),
      4: L(
        ["Een offerte van een leverancier lezen met een eigen should-cost: zien op welk gewicht een indexclausule rust en wie het voordeel krijgt als het proces verandert, een leercurve alleen verwachten bij nieuw handwerk, en value engineering scheiden van commerciële hefbomen."],
        ["Read a supplier quote with your own should-cost: see which weight an index clause rests on and who gets the gain when the process changes, expect a learning curve only on new manual work, and separate value engineering from commercial levers."],
        ["Denken dat niemand iets merkt zolang de index zelf niet beweegt, of dat de koper het voordeel van minder staal vanzelf krijgt.","Denken dat een clausule vervalt zodra het gewicht in het contract niet meer klopt.","Een leercurve verwachten bij een machinegestuurde cyclus, een jarenlang gemaakt standaarddeel of een grondstof op indexprijs.","Een andere leverancier met een lager uurtarief of volume tegen korting zien als value engineering.","Functie schrappen, zoals de warmtebehandeling van een draagas, zien als value engineering."],
        ["Thinking nobody notices as long as the index itself does not move, or that the buyer gets the gain from less steel by itself.","Thinking a clause lapses as soon as the weight in the contract no longer fits.","Expecting a learning curve on a machine-paced cycle, a standard part made for years or a commodity at an index price.","Seeing another supplier with a lower hour rate, or volume for a discount, as value engineering.","Seeing the removal of function, such as the heat treatment of a load-bearing shaft, as value engineering."],
      ),
    },
    decisions: {
      1: L(
        ["Bij een volle bottleneck eerst vragen naar bottleneckminuten per product en kiezen op dekkingsbijdrage per bottleneckminuut, en weten welke kosten bij een eenmalige order echt variabel zijn: alles wat alleen vanwege de order wordt betaald."],
        ["With a full bottleneck first ask for the bottleneck minutes per product and choose on contribution per bottleneck minute, and know which costs are really variable for a one-off order: everything paid only because of the order."],
        ["Het product met de hoogste dekkingsbijdrage per stuk het beste vinden, en dan eerst de integrale kostprijs, de verkoophistorie of de klanten opvragen.","Loon van vaste medewerkers als vast zien, ook als het alleen voor deze order buiten contracturen wordt betaald.","Alleen de toeslag als variabel tellen en het basisloon niet.","Het loon als overhead over alle producten spreiden in plaats van in de order zelf."],
        ["Finding the product with the highest contribution per unit the best, and then asking first for the full cost price, the sales history or the customers.","Seeing the pay of permanent staff as fixed, even when it is paid only for this order outside contract hours.","Counting only the premium as variable and not the base wage.","Spreading the pay as overhead over all products instead of putting it in the order itself."],
      ),
      2: L(
        ["Zelf maken of kopen beoordelen op de kosten die echt verschillen, met oog voor de kosten van verdrongen werk bij volle capaciteit en voor de doodsspiraal waarin vaste kosten naar de rest verschuiven."],
        ["Judge make or buy on the costs that really differ, with an eye on the cost of displaced work at full capacity and on the death spiral in which fixed costs move to the rest."],
        ["Toegerekende overhead als relevante kost zien.","Denken dat de operators bij een kleine korting of bij uitbesteden vanzelf weg- of goedkoper worden.","Stijgende kostprijzen van de overgebleven onderdelen lezen als slechter werk of tragere processen.","Vragen naar de leveranciersprijs of het prijsverloop in plaats van wat er echt verdwijnt en wat alleen verschuift."],
        ["Seeing allocated overhead as a relevant cost.","Thinking operators go away, or get cheaper, by themselves on a small discount or on outsourcing.","Reading rising cost prices of the remaining parts as worse work or slower processes.","Asking for the supplier’s price or the price trend instead of what really disappears and what only moves."],
      ),
      3: L(
        ["Een prijs opbouwen vanuit kosten, markt en waarde, en de ondergrens per situatie kiezen: variabele kosten voor een eenmalige order op leegloop, niet voor een jaarcontract.","Zien dat kostprijs-plus op opgeblazen kosten de verspilling van de leverancier bij de klant legt."],
        ["Build a price from cost, market and value, and choose the floor per situation: variable cost for a one-off order on spare capacity, not for a yearly contract.","See that cost-plus on inflated costs hands the supplier’s waste to the customer."],
        ["Een prijs bij de waarde voor de klant gelijkstellen aan zijn volledige verlies.","Kostprijs-plus verbeteren met een andere opslagmethode of afwijzen omdat toegerekende overhead geen echte kost is.","Variabele kosten plus een kleine marge genoeg vinden voor een jaarcontract, of leegloop als gratis zien.","Een contract altijd tegen de prijslijst prijzen, ook in een rustige maand.","De opslag verlagen of de prijs met het uitvalpercentage korten in plaats van de verspilling samen aan te pakken.","De verspilling van de leverancier zijn eigen zaak noemen."],
        ["Equating a price at the value to the customer with his full loss.","Fixing cost-plus with another mark-up method, or rejecting it because allocated overhead is not a real cost.","Finding variable cost plus a small margin enough for a yearly contract, or seeing idle time as free.","Always pricing a contract at the list price, also in a quiet month.","Cutting the mark-up, or cutting the price by the scrap percentage, instead of tackling the waste jointly.","Calling the supplier’s waste its own business."],
      ),
      4: L(
        ["Klanten en producten beoordelen op winst na de kosten die ze veroorzaken, en zien wat er bij stoppen echt verdwijnt (materiaal, opzegbare huur) en wat blijft (toegerekende overhead, vaste uren)."],
        ["Judge customers and products on profit after the costs they cause, and see what really disappears when you stop (material, a rental that can be ended) and what stays (allocated overhead, paid hours)."],
        ["De piek van een walviscurve lezen als de beste klant, of het verschil met 100% als afrondingsverschil.","Denken dat wegdoen van alle verliesmakers de winst naar het piekpunt tilt.","Toegerekende overhead of vaste operatoruren bij stoppen als verdwenen zien.","Een gehuurde opspanning als direct verdwenen zien, zonder te kijken of de huur kan worden opgezegd.","Een lager ABC-tarief per omstelling in het systeem, of vrijgekomen tijd tegen een uurloon, als echt geld zien."],
        ["Reading the peak of a whale curve as the best customer, or the gap to 100% as a rounding difference.","Thinking that dropping all the loss-makers lifts profit to the peak.","Seeing allocated overhead or permanent operator hours as gone when you stop.","Seeing a rented fixture as gone at once, without checking whether the rental can be ended.","Seeing a lower ABC rate per setup in the system, or freed time at a wage, as real money."],
      ),
    },
    invest: {
      1: L(
        ["Kasgeld en winst uit elkaar houden: afschrijving is een boekkost, een lease verplaatst kosten naar opex maar het geld verlaat de bank, en een kasstroomtabel telt geld in het jaar waarin het wordt betaald."],
        ["Keep cash and profit apart: depreciation is a book cost, a lease moves cost to opex but the money still leaves the bank, and a cash-flow table counts cash in the year it is paid."],
        ["Een lease nemen omdat opex het capexbudget niet raakt, of hem afwijzen omdat het schuld is.","Wachten op het volgende budgetjaar zien als kostenloos.","De volledige prijs in jaar 0 zetten terwijl het in termijnen wordt betaald.","De jaarlijkse afschrijving als betaling zien, of latere termijnen als afschrijving in plaats van als geld."],
        ["Taking a lease because opex does not touch the capex budget, or rejecting it because it is debt.","Seeing waiting for the next budget year as free.","Putting the full price in year 0 when it is paid in instalments.","Seeing yearly depreciation as a payment, or later instalments as depreciation instead of cash."],
      ),
      2: L(
        ["Zien wat de terugverdientijd weglaat (wanneer binnen de periode het geld binnenkomt) en echte kasbesparingen scheiden van papieren verschuivingen, zachte voordelen en boekwaarde."],
        ["See what payback leaves out (when within the period the money comes in) and separate real cash savings from paper shifts, soft benefits and book value."],
        ["Twee projecten met dezelfde terugverdientijd even veel waard vinden.","Het project met één grote besparing later hoger waarderen, of denken dat latere besparingen zekerder zijn en dus meer waard.","Een lagere overheadtoerekening op papier als kasbesparing tellen.","Minder klachten of een hogere boekwaarde als kasbesparing tellen."],
        ["Finding two projects with the same payback equally valuable.","Valuing the project with one big later saving higher, or thinking later savings are safer and so worth more.","Counting a lower overhead charge on paper as a cash saving.","Counting fewer complaints or a higher book value as a cash saving."],
      ),
      3: L(
        ["De juiste regels in een kasstroomtabel zetten (afschrijving telt alleen via de belasting, over een langere looptijd later maar niet meer) en weten wanneer de IRR faalt."],
        ["Put the right rows in a cash-flow table (depreciation counts only through tax, and over a longer period the same shield comes later, not larger) and know when the IRR fails."],
        ["Denken dat een langere afschrijving de NPV niet raakt omdat afschrijving geen geld is, of hem laat stijgen door een hogere boekwinst of een langere looptijd.","Het belastingschild gelijkstellen aan de afschrijving zelf, of de belasting op de verkeerde grondslag nemen.","Bij meerdere IRR’s het hoogste of het gemiddelde percentage kiezen.","De ontmantelingskosten aan het eind weglaten omdat ze ver weg liggen."],
        ["Thinking a longer depreciation leaves the NPV untouched because depreciation is not cash, or makes it rise through a higher book profit or a longer life.","Equating the tax shield with the depreciation itself, or taking the tax on the wrong base.","Choosing the higher or the average percentage when there are several IRRs.","Leaving out the dismantling cost at the end because it lies far away."],
      ),
      4: L(
        ["Een case verdedigen met een referentieklasse, scenario’s en een gefaseerde start, en weten dat een hogere drempel lange projecten raakt maar het optimisme niet."],
        ["Defend a case with a reference class, scenarios and a staged start, and know that a higher hurdle hits long projects but not the optimism."],
        ["Een gedetailleerd plan zien als bewijs voor realisme.","Een vergelijking met andere projecten afwijzen omdat ze anders zijn, of het gemiddelde van eigen claim en referentie tonen.","Een basisscenario laten volstaan en het lage scenario weglaten.","De besparingen verhogen of de prijs laten zakken zodat het lage scenario slaagt.","Denken dat een hogere drempel elke case gelijk raakt, of juist de snelle projecten met hoge IRR."],
        ["Seeing a detailed plan as proof of realism.","Rejecting a comparison with other projects because they differ, or showing the average of the own claim and the reference.","Letting the base case suffice and leaving out the low case.","Raising the savings or lowering the price so that the low case passes.","Thinking a higher hurdle hits every case equally, or hits the quick projects with a high IRR."],
      ),
    },
    lean: {
      1: L(
        ["Zien welke kant een voorraad- of betaaltermijnactie op werkkapitaal en doorlooptijd uitwerkt, als eenmalig kaseffect, en welke voorraad door verandering waardeloos kan worden."],
        ["See which way a stock or payment-terms action works on working capital and lead time, as a one-off cash effect, and which stock can become worthless through change."],
        ["Werkkapitaal alleen als voorraad zien.","Later betalen zien als meer schuld in plaats van minder vastgezet geld, of als jaarlijkse winst.","Een lange doorlooptijd willen oplossen met versnellen, eindproductvoorraad of meer veiligheidsvoorraad.","Standaardmateriaal, gedeelde grondstof of veel gebruikte reserveonderdelen als incourant zien."],
        ["Seeing working capital as stock only.","Seeing paying later as more debt instead of less money tied up, or as yearly profit.","Trying to fix a long lead time with expediting, finished-goods stock or more safety stock.","Seeing standard material, shared raw material or often used spares as obsolescent."],
      ),
      2: L(
        ["Kwaliteitskosten in de vier klassen indelen, en uitval prijzen op wat er echt verloren gaat: bij de bottleneck ook de verloren verkoopbare minuten."],
        ["Sort quality costs into the four classes, and price scrap at what is really lost: at the bottleneck also the lost sellable minutes."],
        ["Een leverancierskeuring bij een nieuwe bron als beoordeling zien, of ijking en eindkeuring als preventie.","Herkeuren na een lek einde lijn als externe faalkosten zien, of een garantiebezoek als interne.","Uitval op de bottleneck even duur vinden als elders.","Uitval op een machine met leegloop duurder vinden omdat betaalde capaciteit verspild wordt.","Denken dat de bottleneck goedkopere uitval heeft omdat hij het best loopt."],
        ["Seeing a supplier audit of a new source as appraisal, or calibration and final audit as prevention.","Seeing re-testing after a leak at the end of the line as external failure, or a warranty visit as internal.","Finding scrap on the bottleneck as costly as elsewhere.","Finding scrap on a machine with idle hours dearer because paid capacity is wasted.","Thinking the bottleneck has cheaper scrap because it is the best-run step."],
      ),
      3: L(
        ["Zien hoe integrale kostprijsberekening de winst kan sturen via voorraad, en hoe een waardestroomkijk en een box score dat openlijk maken, zonder vrijgekomen capaciteit al als besparing te boeken."],
        ["See how absorption costing can steer profit through stock, and how a value stream view and a box score make that open, without booking freed capacity as a saving yet."],
        ["Het prikkelprobleem oplossen met een kortere bonusperiode, een lagere standaard of een voorraadtelling in plaats van de meting zelf te veranderen.","Vrijgekomen capaciteit als besparing boeken, ook als niemand weggaat en de omzet gelijk blijft.","Zeggen dat capaciteit geen financiële waarde heeft en dus nergens in thuishoort.","Voor een gedeeld middel eerst een gedetailleerd ABC-model willen.","De kosten van een gedeeld middel op één stroom leggen of gelijk verdelen."],
        ["Fixing the incentive with a shorter bonus period, a lower standard or a stock count instead of changing the measure itself.","Booking freed capacity as a saving, even when nobody leaves and revenue stays flat.","Saying capacity has no financial value and so belongs nowhere.","Wanting a detailed ABC model first for a shared resource.","Putting the cost of a shared resource on one stream or splitting it evenly."],
      ),
      4: L(
        ["Een besparing tegen het tarief van de controller tekenen en haar scheiden van prijs, volume en eenmalige uitschieters in de vergelijkingsmaand.","Weten welke status een besparing heeft zolang het budget niet is verlaagd."],
        ["Sign a saving at the controller’s rate and separate it from price, volume and one-offs in the comparison month.","Know the status of a saving as long as the budget has not been lowered."],
        ["Vrijgekomen tijd tegen een uurtarief omzetten in geld, terwijl niemand vertrekt en geen overwerk stopt.","Gevalideerd gelijkstellen aan gerealiseerd.","Een besparing schrappen omdat de manager het budget niet wil verlagen, of het budget zelf verlagen.","Een daling van de rekening volledig aan het project toerekenen.","Controleren of het project binnen budget bleef of de training op tijd was, in plaats van of volume, prijs of een eenmalige reparatie de rekening veranderde."],
        ["Turning freed time into money at an hour rate, when nobody leaves and no overtime stops.","Equating validated with realised.","Dropping a saving because the manager will not lower the budget, or lowering the budget yourself.","Crediting the whole drop in the bill to the project.","Checking whether the project stayed within budget or the training was on time, instead of whether volume, price or a one-off repair changed the bill."],
      ),
    },
  },
};
