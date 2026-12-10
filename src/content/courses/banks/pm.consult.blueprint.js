// Blueprint pm.consult: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'pm.consult',
  topics: {
    offer: {
      1: L(
        ['De eerste pagina van een offerte openen met het probleem van de klant in zijn eigen getallen, en een maatstaf pas toezeggen als hij geteld wordt, het niveau vandaag bekend is en succes is omschreven.'],
        ['Open the first page of a proposal with the client’s problem in his own numbers, and commit to a measure only when it is counted, today’s level is known and success is defined.'],
        ['Beginnen met het kantoor, de sector of de methode', 'Het doel en de maatstaf uitstellen tot na de ondertekening', 'Een sectorgemiddelde als beginniveau gebruiken'],
        ['Opening with the firm, the sector or the method', 'Postponing the target and the measure until after signing', 'Using a sector average as the starting level'],
      ),
      2: L(
        ['De prijsvorm kiezen die bij de situatie past, de scope lezen om te zien wat meerwerk is, en uitrekenen wat risico-opslag en meerwerk een vaste prijs opleveren.'],
        ['Choose the pricing form that fits the situation, read a scope to see what is extra work, and work out what a risk margin and a change request do to a fixed price.'],
        ['Verfijning van het rapport zien als nieuw werk', 'Denken dat een dagtarief altijd het veiligst is voor de klant', 'Een vaste prijs zien als zekere winst zonder opslag of meerwerk'],
        ['Seeing a refinement of the report as new work', 'Thinking a day rate is always the safest for the client', 'Seeing a fixed price as sure profit without margin or change request'],
      ),
      3: L(
        ['Een hybride fee verdedigbaar maken met vooraf vastgelegde nulmeting, meetperiode en een meter buiten jezelf, en de waarborg kiezen die de meting uit je handen haalt.'],
        ['Make a hybrid fee defensible with a baseline, a measurement window and a measurer outside yourself, and choose the safeguard that takes the measuring out of your hands.'],
        ['Een getal dat de adviseur zelf rapporteert als maatstaf nemen', 'Een breed getal als omzetgroei als maatstaf nemen', 'Melden achteraf of controle door het eigen kantoor als genoeg zien'],
        ['Taking a number the adviser reports himself as the measure', 'Taking a broad number such as revenue growth as the measure', 'Seeing disclosure afterwards or review by one’s own firm as enough'],
      ),
      4: L(
        ['Risico’s prijzen als kans maal extra dagen en risicoreserveringen van twee opdrachten vergelijken, de ondergrens uit je alternatief afleiden, en een contractvorm kiezen bij een brede bandbreedte.'],
        ['Price risks as chance times extra days and compare the allowances of two jobs, derive the walk-away price from your alternative, and choose a contract form when the range is wide.'],
        ['De extra dagen optellen zonder de kansen', 'De ondergrens baseren op je gewone tarief of het budget van de klant', 'Een vaste prijs op de bovengrens zetten en het onbekende alleen dragen'],
        ['Adding the extra days without the chances', 'Basing the walk-away price on your usual rate or the client’s budget', 'Fixing the price at the upper end and carrying the unknown alone'],
      ),
    },
    advisor: {
      1: L(
        ['Opmerkingen van een klant herkennen als geloofwaardigheid, betrouwbaarheid, intimiteit of zelfgerichtheid, en zien dat zelfgerichtheid als deler de rest wegdrukt.'],
        ['Recognise a client’s remarks as credibility, reliability, intimacy or self-orientation, and see that self-orientation as the divisor pushes the rest down.'],
        ['Zelfgerichtheid zien als een extra deel dat erbij komt', 'Denken dat sterke analyse de rest compenseert', 'Een onthulde twijfel zien als bewijs van geloofwaardigheid'],
        ['Seeing self-orientation as one more part that is added', 'Thinking that strong analysis makes up for the rest', 'Seeing a shared doubt as proof of credibility'],
      ),
      2: L(
        ['Uit een verzoek afleiden welke rol de klant aanbiedt, de rol kiezen die bij de situatie past, ook de expertrol in een crisis, en weten wat een procesadviseur doet.'],
        ['Tell from a request which role the client offers, choose the role that fits the situation, the expert role in a crisis included, and know what a process consultant does.'],
        ['Altijd de samenwerkingsrol kiezen, ook in een crisis', 'Een diagnose presenteren als procesadvies', 'Een benchmark sturen zien als de klant zelf laten zien'],
        ['Always choosing the collaborative role, even in a crisis', 'Presenting a diagnosis as process consulting', 'Seeing sending a benchmark as letting the client see for himself'],
      ),
      3: L(
        ['Meegaandheid en andere vormen van weerstand herkennen, ze onderscheiden van een echt bezwaar dat verdwijnt als je het beantwoordt, en neutraal benoemen wat je ziet.'],
        ['Recognise compliance and other forms of resistance, tell them from a genuine objection that goes away when you answer it, and name neutrally what you see.'],
        ['Een herinnering of meer data als aanpak van weerstand', 'Een hoger niveau erbij halen om druk te zetten', 'Elk bezwaar zien als weerstand, ook als het een controleerbaar feit is'],
        ['A reminder or more data as the way to handle resistance', 'Bringing in a higher level to apply pressure', 'Seeing every objection as resistance, even a checkable fact'],
      ),
      4: L(
        ['Een warboel van een puzzel onderscheiden, in een warboel een kleine adaptieve stap kiezen, en bij nabijheid slecht nieuws toch duidelijk en onder vier ogen brengen.'],
        ['Tell a mess from a puzzle, take a small adaptive move in a mess, and still bring bad news plainly and in private when you are close to the client.'],
        ['Een vast programma of een volledige enquête als eerste stap', 'Een uitrol van een workshopresultaat als adaptieve stap zien', 'Slecht nieuws laten overbrengen door een collega vanwege de nabijheid'],
        ['A fixed programme or a full survey as the first step', 'Seeing a rollout of a workshop result as an adaptive move', 'Having a colleague bring bad news because of the closeness'],
      ),
    },
    ethics: {
      1: L(
        ['Beoordelen welke banden vooraf schriftelijk gemeld moeten worden, en bij een vraag van een concurrent van je klant alleen algemene lessen delen.'],
        ['Judge which ties must be disclosed in writing beforehand, and share only general lessons when a competitor of your client asks.'],
        ['Een anoniem project met precieze cijfers delen', 'Alleen financiële banden melden en familie of een vorige werkgever niet', 'Weigeren om over eerder werk te praten, ook in algemene termen'],
        ['Sharing an unnamed project with exact figures', 'Disclosing only financial ties and not family or a former employer', 'Refusing to talk about earlier work, even in general terms'],
      ),
      2: L(
        ['Beoordelen welke data een vraag echt nodig heeft, weten wanneer een verwerkersovereenkomst nodig is, en klantdata aan het eind verwijderen zoals afgesproken.'],
        ['Judge which data a question really needs, know when a processor agreement is needed, and delete client data at the end as agreed.'],
        ['Het hele bestand vragen onder een geheimhoudingsovereenkomst', 'Namen pas verwijderen nadat het bestand bij jou staat', 'Denken dat gepseudonimiseerde data geen persoonsgegevens meer zijn'],
        ['Asking for the whole file under a non-disclosure agreement', 'Removing names only after the file has reached you', 'Thinking that pseudonymised data is no longer personal data'],
      ),
      3: L(
        ['Een dilemma met twee legitieme waarden onderscheiden van iets dat gewoon fout is, en een uitweg zoeken die de sponsor een echte keuze geeft.'],
        ['Tell a dilemma of two legitimate values from a plain wrong, and find a way out that gives the sponsor a real choice.'],
        ['Een geënsceneerde consultatie uitvoeren zonder het besluit te noemen', 'Meteen weigeren in plaats van een keuze aan te bieden', 'Een vertrouwen schenden door anderen onder vier ogen te waarschuwen'],
        ['Running a staged consultation without mentioning the decision', 'Declining at once instead of offering a choice', 'Breaking a confidence by warning others in private'],
      ),
      4: L(
        ['Beoordelen of terugtreden nu nodig is of dat een eerdere stap volstaat, de stappen vóór terugtreden volgen, en na vertrek vertrouwelijk blijven.'],
        ['Judge whether withdrawal is needed now or an earlier step is enough, follow the steps before withdrawing, and stay confidential after leaving.'],
        ['Meteen terugtreden bij elke aanpassing van je tekst', 'Een voetnoot als genoeg zien om niet te misleiden', 'Een verhaal zonder namen vertellen omdat niemand het kan herleiden'],
        ['Withdrawing at once at every edit of your text', 'Seeing a footnote as enough not to mislead', 'Telling a story without names because nobody can trace it'],
      ),
    },
    grow: {
      1: L(
        ['Een aangrenzend probleem één keer bij de afsluiting noemen, en opvolging geven met een uur goodwill en een betaald vervolgaanbod voor meer.'],
        ['Mention an adjacent problem once at close-out, and give follow-up with an hour of goodwill and a paid offer for more.'],
        ['Een week gratis werk doen om de relatie te beschermen', 'Het probleem in elk overleg blijven aankaarten', 'Zwijgen omdat het buiten de scope valt'],
        ['Doing a week of free work to protect the relationship', 'Raising the problem at every meeting', 'Staying silent because it is outside the scope'],
      ),
      2: L(
        ['Het jaar doorrekenen met declarabele dagen en tarief, een sterke case herkennen aan getallen en een klantcitaat, en uit de hitrate een gat in de pijplijn afleiden.'],
        ['Work through the year with billable days and rate, recognise a strong case by its numbers and a client quote, and derive a gap in the pipeline from the win rate.'],
        ['Alle werkdagen als declarabel rekenen', 'Algemene succesclaims als sterke case zien', 'Wachten op antwoorden voordat je nieuwe offertes schrijft'],
        ['Counting all working days as billable', 'Seeing general claims of success as a strong case', 'Waiting for answers before writing new proposals'],
      ),
      3: L(
        ['Een standpunt onderscheiden van een onderwerp of trend, een klantcase echt anonimiseren, en uitleggen waarom klanten je inhuren om ideeën toe te passen.'],
        ['Tell a point of view from a topic or a trend, really anonymise a client case, and explain why clients hire you to apply ideas.'],
        ['Alleen de naam van de klant veranderen', 'Het gratis materiaal kleiner laten lijken dan het is', 'Een algemeen onderwerp of trendlijst zien als standpunt'],
        ['Changing only the client’s name', 'Making the free material look smaller than it is', 'Seeing a general topic or trend list as a point of view'],
      ),
      4: L(
        ['Werk indelen in denkwerk, ervaringswerk en procedurewerk, en klantconcentratie berekenen en lezen als vuistregel, niet als wet.'],
        ['Sort work into brains, grey-hair and procedure work, and calculate client concentration and read it as a rule of thumb, not a law.'],
        ['Het waarschuwingsniveau bij de helft leggen', 'Concentratie alleen zien als een probleem bij twee klanten samen', 'Een omzetpercentage zien als wettelijke grens voor schijnzelfstandigheid'],
        ['Putting the warning level at half', 'Seeing concentration only as a problem for two clients together', 'Seeing a revenue percentage as the legal limit for false self-employment'],
      ),
    },
  },
};
