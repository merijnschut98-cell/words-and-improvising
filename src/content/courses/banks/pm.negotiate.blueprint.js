// Blueprint pm.negotiate: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// DMAIC: the module is cross-cutting (negotiating and holding your ground, in every phase), not tied to one phase.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.negotiate',
  topics: {
    prepare: {
      1: L(
        ['Een standpunt van een belang onderscheiden, naar het belang vragen en een eerlijke maatstaf gebruiken in plaats van het verschil te delen.'],
        ['Tell a position from an interest, ask for the interest, and use a fair standard instead of splitting the difference.'],
        ['In het midden afspreken is altijd eerlijk', 'Een eis voor een vaste prijs is een belang', 'Een eerlijke maatstaf is wat de sterkste partij voorstelt', 'Verschillen in belangen maken een deal moeilijker'],
        ['Meeting in the middle is always fair', 'A demand for a fixed price is an interest', 'A fair standard is whatever the stronger side proposes', 'Differences in interests make a deal harder'],
      ),
      2: L(
        ['Een BATNA bepalen op wat je echt zou doen en wat het kost, en de ZOPA en overstapkosten lezen.'],
        ['Set a BATNA from what you would really do and what it costs, and read the ZOPA and switching costs.'],
        ['Een dreigement met overstappen is een sterk alternatief, ook als overstappen weken duurt', 'Je ondergrens zakt mee als de klant minder wil betalen', 'Een ZOPA ontstaat zodra beide partijen de deal willen', 'Een goed betoog over waarde dicht een gat tussen de ondergrenzen'],
        ['A threat to switch is a strong alternative, even if switching takes weeks', 'Your walk-away point drops when the client will pay less', 'A ZOPA exists as soon as both sides want the deal', 'A good argument about value closes a gap between the walk-away points'],
      ),
      3: L(
        ['Een voorbereidingsblad met punten, prioriteiten, streefpunt en ondergrens opbouwen en beide kanten rangschikken.'],
        ['Build a preparation sheet with issues, priorities, target and walk-away point, and rank both sides.'],
        ['Op de ondergrens richten levert de beste deal op', 'Een gelijke rangorde betekent ruimte om te ruilen', 'Voorbereiden is vooral je eigen argumenten ordenen', 'Aan de prijs als enig punt heb je genoeg'],
        ['Focusing on the walk-away point gives the best deal', 'An equal ranking means room to trade', 'Preparing is mostly sorting your own arguments', 'The price as the only issue is enough'],
      ),
      4: L(
        ['Vanuit een zwakkere positie onderhandelen met een coalitie, een interne bondgenoot en zonder je zwakte te verraden.'],
        ['Negotiate from a weaker position with a coalition and an internal ally, without giving your weakness away.'],
        ['Laten zien hoe hard je de klus nodig hebt toont inzet', 'Een bluf met een niet bestaand aanbod geeft macht', 'Over het hoofd van de blokkeerder heen gaan is de beste eerste zet', 'Meteen korting geven houdt de relatie goed'],
        ['Showing how much you need the job shows commitment', 'A bluff with an offer you do not have gives power', 'Going over the blocker’s head is the best first move', 'Giving a discount at once keeps the relationship good'],
      ),
    },
    trade: {
      1: L(
        ['Het eerste getal met een basis neerleggen, een anker van de ander beantwoorden met een eigen basis, en eerlijk framen.'],
        ['Put the first number down with a basis, answer the other side’s anchor with your own basis, and frame honestly.'],
        ['Over het getal van de ander discussiëren haalt het anker weg', 'Een extreem eerste bod is het sterkst', 'Een tegenbod vlak bij hun getal is een nette reactie', 'Als de ander de markt beter kent, moet je zelf eerst openen'],
        ['Arguing about the other side’s number removes the anchor', 'An extreme first offer is the strongest', 'A counteroffer close to their number is a fair reply', 'If the other side knows the market better, you should open first'],
      ),
      2: L(
        ['Concessies voorwaardelijk, steeds kleiner en benoemd doen, en een snel ja of knabbelen herkennen.'],
        ['Make concessions conditional, smaller each time and named, and recognise a quick yes or nibbling.'],
        ['Een snel ja is voor beide kanten het beste', 'Gelijke stappen laten zien dat je flexibel bent', 'Een concessie hoef je niet te benoemen', 'Een extraatje na de deal accepteer je om de sfeer goed te houden'],
        ['A quick yes is best for both sides', 'Equal steps show that you are flexible', 'You do not need to name a concession', 'You accept an extra after the deal to keep the mood good'],
      ),
      3: L(
        ['Meerdere punten samen onderhandelen, uitruilen en pakketten van gelijke waarde (MESO’s) bouwen.'],
        ['Negotiate several issues together, logroll and build packages of equal value (MESOs).'],
        ['Punten één voor één afhandelen is overzichtelijk en eerlijk', 'Hoe meer pakketten, hoe beter de keuze', 'Eén pakket beter voor jou maken stuurt de keuze', 'Je prioriteiten volledig delen bouwt vertrouwen'],
        ['Settling issues one by one is clear and fair', 'The more packages, the better the choice', 'Making one package better for you steers the choice', 'Sharing your priorities fully builds trust'],
      ),
      4: L(
        ['Een harde tactiek herkennen en benoemen, en spiegelen, labelen en gekalibreerde vragen toepassen.'],
        ['Recognise and name a hard tactic, and apply mirroring, labelling and calibrated questions.'],
        ['Meegaan met een deadline houdt de relatie goed', 'Dezelfde tactiek terugspelen is verstandig', 'De technieken van Voss zijn bewezen voor zakelijke deals', 'Een concessie aan de vriendelijke partij verlaagt de druk'],
        ['Going along with a deadline keeps the relationship good', 'Playing the same tactic back is wise', 'Voss’s techniques are proven for business deals', 'A concession to the friendly party lowers the pressure'],
      ),
    },
    clients: {
      1: L(
        ['Een verzoek om extra werk omzetten in opties, de ruil zichtbaar maken en schriftelijk vastleggen.'],
        ['Turn a request for extra work into options, make the trade visible and confirm it in writing.'],
        ['Een snel extraatje kost niets', 'Bij een vaste prijs draagt de klant het risico van extra werk', 'Direct weigeren beschermt de relatie', 'Een handdruk volstaat voor extra werk'],
        ['A quick extra costs nothing', 'On a fixed price the client carries the risk of extra work', 'Refusing at once protects the relationship', 'A handshake is enough for extra work'],
      ),
      2: L(
        ['Bij prijsdruk eerst vragen welk probleem je oplost, dan het tarief vasthouden en de scope bewegen.'],
        ['Under fee pressure, first ask which problem you are solving, then keep the rate and move the scope.'],
        ['Elke dag in je offerte verdedigen overtuigt de inkoper', 'Je dagtarief verlagen is de nette oplossing', 'In het midden afspreken is eerlijk', 'Excuses voor je prijs tonen goede wil'],
        ['Defending each day in your offer convinces the buyer', 'Lowering your day rate is the fair solution', 'Meeting in the middle is fair', 'Apologising for your price shows goodwill'],
      ),
      3: L(
        ['Aannames, klantafhankelijkheden en acceptatiecriteria concreet en met een datum opschrijven.'],
        ['Write assumptions, client dependencies and acceptance criteria down concretely and with a date.'],
        ['Vage aannames als goede samenwerking beschermen je', 'Voorwaarden regel je pas bij het eerste probleem', 'Een vertrouwensrelatie maakt papier overbodig', 'Juridische voorwaarden onderteken je als junior zelf'],
        ['Vague assumptions such as good cooperation protect you', 'You arrange terms only at the first problem', 'A relationship of trust makes paper unnecessary', 'As a junior you sign legal terms yourself'],
      ),
      4: L(
        ['Een deal tijdig heropenen met feiten, oorzaak en oplossing scheiden en je eigen aandeel noemen.'],
        ['Reopen a deal in time with facts, separate cause from solution and name your own share.'],
        ['Overschrijdingen opvangen en later claimen', 'Wachten met aankaarten tot het zeker is', 'Een claim per mail zonder gesprek stuurt de zaak', 'De schuldvraag eerst oplossen'],
        ['Absorb overruns and claim later', 'Wait to raise it until it is certain', 'A claim by email without a conversation steers the matter', 'Settle the question of blame first'],
      ),
    },
    ground: {
      1: L(
        ['Een duidelijk nee met één reden en een ruil aanbieden, en rode lijnen niet ruilen.'],
        ['Say a clear no with one reason and offer a trade, and do not trade red lines.'],
        ['“Ik ga het proberen” is een vriendelijk nee', 'Meerdere redenen maken een nee sterker', 'Per mail nee zeggen is netter dan het gesprek', 'Integriteit is te ruilen tegen goede wil'],
        ['“I’ll try” is a friendly no', 'More reasons make a no stronger', 'Saying no by email is neater than the conversation', 'Integrity can be traded for goodwill'],
      ),
      2: L(
        ['Assertief formuleren zonder verontschuldigend afzwakken, en de conflictstijl bij de situatie kiezen.'],
        ['Write assertively without apologetic hedging, and choose the conflict mode to fit the situation.'],
        ['Bij twijfel eerst excuses aanbieden', 'Overal concurreren laat zien dat je sterk staat', 'Zeker klinken betekent kortaf zijn', 'Vermijden is een veilige standaard'],
        ['When in doubt, apologise first', 'Competing everywhere shows that you stand strong', 'Sounding sure means being curt', 'Avoiding is a safe default'],
      ),
      3: L(
        ['Het oneens zijn met iemand hoger in rang: feit-visie-verzoek, eerst één-op-één, en weten wanneer je stopt.'],
        ['Disagree with someone more senior: fact-view-request, one-on-one first, and know when to stop.'],
        ['In het overleg een oordeel geven is het duidelijkst', 'Dezelfde argumenten een tweede keer herhalen werkt', 'Disagree and commit betekent minimaal meedoen', 'Achter iemands rug naar zijn baas stappen is snel en eerlijk'],
        ['Giving a verdict in the meeting is the clearest', 'Repeating the same arguments a second time works', 'Disagree and commit means joining in at a minimum', 'Going behind someone’s back to his boss is quick and fair'],
      ),
      4: L(
        ['Zonder bruggen te verbranden escaleren: eerst de ander inlichten, samen één pagina, een gouden brug bouwen en de cirkel sluiten.'],
        ['Escalate without burning bridges: tell the other person first, write one page together, build a golden bridge and close the loop.'],
        ['Een mail aan je baas doorsturen is open escaleren', 'Elk verschil escaleren houdt de aandacht erbij', 'Eerst de sponsor spreken en de ander later inlichten', 'Na het besluit de discussie opnieuw voeren'],
        ['Forwarding an email to your boss is escalating openly', 'Escalating every difference keeps attention on it', 'Talk to the sponsor first and tell the other person later', 'Replaying the argument after the decision'],
      ),
    },
  },
};
