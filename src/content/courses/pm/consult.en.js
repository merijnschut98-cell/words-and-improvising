// pm.consult (EN): The consulting craft, as four topics of four levels: proposal and price, the trusted-advisor relationship, ethics and independence, and growing the client and your practice.
export default {
  lessons: [
    {
      id: 'pm.consult.proposal',
      gist: 'A proposal wins on its first page: start with the client\'s problem in his numbers, and offer two or three options.',
      title: 'A proposal that wins',
      pre: [
        {
          q: 'A client reads your eight-page proposal (the document that offers your work and its price). Which part most decides whether you win?',
          options: ['Your method, models and the phases of the approach', 'Your CV, references and similar projects you did', 'Page one: their problem, in their own numbers', 'The layout and the number of pages of the proposal'],
          answer: 'Page one: their problem, in their own numbers',
          why: 'Nobody buys a method. They buy their own problem solved, and they decide on the first page whether you understood it.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Page one: their problem',
          teach: [
            'A proposal is the document in which you offer what you will do and what it costs. It wins or loses on the first page.\n\nSo open with the client’s problem, in their own words and numbers: “14% of the planned jobs are cancelled, every cancellation costs a crew day, the target is 8% in Q4.” If the sponsor, the manager who pays for the project and owns it, thinks “yes, exactly that”, you are already a long way there. Your approach comes later.',
            'Next the outcome and how you know you are there. The measure is the number that shows whether it worked, such as the percentage of cancelled jobs. The baseline (nulmeting) is that number today, measured before you start. Then the target, and who owns the number.\n\nWithout a baseline you cannot show later that your work changed anything.',
          ],
          why: [
            'People do not buy a method, they buy their own problem solved. Only when they see you understood it do they keep reading.',
            'A result can only be proven against a starting point. Without a baseline, “it got better” becomes an opinion, and an opinion can be argued.',
          ],
          simpler: [
            'Think of a family doctor. You only trust him once he sums up your complaint well, before he prescribes anything. A proposal that opens with the client’s problem does the same: it shows you listened, before you say what you will do.',
            'Someone who wants to lose weight steps on the scale first. Without that starting point the number after three months says nothing, because you do not know where you came from. With a measure and a baseline you can show later that it really got better.',
          ],
          ask: ['r4'],
        },
        {
          id: 'phase',
          title: 'A short diagnosis first',
          teach: [
            'Then the approach, in phases. A good first phase is a diagnostic phase: short and cheap, for example three weeks with 12 consulting days at € 1,200. That is € 14,400. It ends with a go/no-go decision: the client chooses between continuing, adjusting or stopping.\n\nYou price the rest of the work only once you have seen the data. That lowers the risk for both sides.',
          ],
          why: [
            'Only with real data do you know what the work costs. A small first step lets the client decide on facts instead of on your guess.',
          ],
          simpler: [
            'A builder who first comes to look at your broken roof for a small fee names a price for the whole job only afterwards. That is fairer than naming an amount blind, for you and for him. A diagnostic phase works the same way.',
          ],
          ask: ['r0', 'r3', 'r6'],
        },
        {
          id: 'needs',
          title: 'What the client must deliver',
          teach: [
            'Write down the client commitments, what the client must deliver: the sponsor one hour every two weeks, a fixed contact person (counterpart, one person on their side) one day a week, access to the planning data in week 1.\n\nThis is not small print. Many projects overrun because the client side did not deliver. Name it up front and it is a shared agreement. Skip it and it becomes an excuse later.',
          ],
          why: [
            'What is written down gets scheduled; what is not written down gets dropped when things get busy. People can only deliver what they were asked for.',
          ],
          simpler: [
            'Before a house move you agree: I bring the boxes, you bring the van. If that is not settled, nobody is ready on the day and everyone points at the other. A proposal settles the same thing: who delivers what, before the work starts.',
          ],
          ask: ['r2'],
        },
        {
          id: 'options',
          title: 'Options and a pre-talk',
          teach: [
            'Offer two or three options, not one: the diagnosis only; the diagnosis plus a pilot (a small-scale trial) in one region; the full programme. One option asks for yes or no. Options ask for a choice between yeses.\n\nWalk the sponsor through the outline by phone before you send it, so the document confirms a conversation. Ask early how the choice will be made, and by whom. Purchasing often compares proposals on day rate alone.',
          ],
          why: [
            'Someone choosing between three things compares them and is already thinking about working together. Someone given one thing looks for a reason to say no.',
          ],
          simpler: [
            'A restaurant with one dish asks: do you want this or not? With three dishes you choose what to order, and you stay at the table. Options in a proposal let the client choose how to work with you, instead of whether.',
          ],
          example: {
            kind: 'worked',
            text: 'An operations director at a packaging plant calls Vantage. Changeover (rebuilding a line for the next product) on her two thermoforming lines is slow. Her OEE is around 58%: the share of planned time that a line makes good pieces at full speed. She has a € 60k budget. A big customer threatens to leave unless on-time delivery (the share of orders that arrive on time) gets above 85%. Purchasing wants three proposals and “a clear plan with a fixed price”.\n\nThis is how you build the proposal. Page one: her problem, an important customer threatening to leave, and the 58% OEE as the likely cause. Then the outcome: on-time delivery above 95% by a concrete date. Phase 1 is a three-week diagnosis, 12 days, € 14,400 fixed. You offer phase 2 as two options with a price range.\n\nPut in what you need: line data from the MES (the system that records what the lines do), one day a week from the production engineer, the sponsor every two weeks. Stay within € 60k. Call her before you send it, and ask how purchasing will compare the three proposals.',
          },
          ask: ['r1', 'r5'],
        },
      ],
      said: 'What you hear in projects: “Nice document. But what exactly are we buying?”',
      recall: [
        {
          q: 'Your phase-1 diagnostic is 12 consultant days at a day rate of €1,200. What is the fee, in euros?',
          number: 14400,
          tolerance: 1,
          unit: '€',
          hint: 'Multiply the number of consultant days by the day rate.',
          why: '12 × €1,200 = €14,400.',
        },
        {
          q: 'Why offer two or three options instead of one?',
          options: ['It makes the proposal look more substantial', 'It turns a yes-or-no into a choice between yeses', 'Purchasing departments often prescribe at least two', 'It hides your real price among several numbers'],
          answer: 'It turns a yes-or-no into a choice between yeses',
          why: 'With options, the client compares ways of working with you instead of deciding whether to work with you at all.',
        },
        {
          q: 'Why list what you need from the client in the proposal?',
          options: ['To cover yourself legally if the project goes wrong', 'To make the price look lower than it really is', 'To show the client you are well organised', 'Many projects slip on the client side'],
          answer: 'Many projects slip on the client side',
          why: 'Named commitments get planned; unnamed ones become the excuse in month two.',
        },
        {
          q: 'What should a first phase usually look like?',
          options: [
            'Short, cheap and ending in a go or no-go',
            'The full scope, at a discount to win the work',
            'Free of charge, to build goodwill with the sponsor',
            'As long as possible, so the first phase covers the whole job',
          ],
          answer: 'Short, cheap and ending in a go or no-go',
          why: 'It lowers the risk for both sides and lets you price the rest on real data.',
        },
        {
          q: 'You write the first paragraph of a proposal for a grid operator with many cancelled jobs. Which opening fits best?',
          options: [
            '“Vantage has been helping organisations improve their performance for years.”',
            '“14% of your planned jobs are cancelled and every cancellation costs a crew day.”',
            '“We work with a proven model in five phases.”',
            '“Our references are three grid operators and two manufacturers.”',
          ],
          answer: '“14% of your planned jobs are cancelled and every cancellation costs a crew day.”',
          why: 'The opening shows you know the problem, in the client’s numbers. The other three are about you and your method, and a sponsor decides on that later.',
        },
        {
          q: 'Put the parts of the proposal in the order you build them.',
          kind: 'order',
          items: ['The client’s problem, in their numbers', 'The outcome and the measure with its baseline', 'The approach, in phases', 'What you need from the client', 'Two or three options'],
          why: 'First the problem, then the outcome with its measure, then the approach in phases, then what you need from the client, and finally the options.',
        },
        {
          q: 'Which term goes with which meaning?',
          kind: 'match',
          pairs: [
            ['Sponsor', 'The manager who pays for the project and owns it'],
            ['Measure', 'The number that shows whether it worked'],
            ['Baseline', 'That number today, measured before you start'],
            ['Go/no-go decision', 'The choice at the end of a phase'],
          ],
          why: 'The sponsor pays and owns the project, the measure is the number that shows success, the baseline is that number today and the go/no-go is the choice at the end of a phase.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, after a good intake with a regional manager. She says: “Send me something by Friday. Keep it short; my director has to sign it.”',
        ask: 'What goes on the first page, and what do you do before Friday?',
        model: 'On page one: her problem with her numbers, the outcome we aim for and how we measure it, and the decision her director needs to take, with the price of phase 1. Before Friday I’d call her: “Can I walk you through the outline in ten minutes, so it says what your director needs to hear?” I’d ask what usually makes him say no, and whether I could join for fifteen minutes when she presents it.',
        rubric: [
          'Opens with the client’s problem and numbers, not with Vantage',
          'Makes the decision and the phase-1 price visible on page one',
          'Checks the outline with her before sending it',
        ],
        pushback: {
          lines: [
            '“Why do you want to meet the director? Just send me the document; I’ll handle him.”',
            '“And keep the price off the first page. He gets nervous when he sees numbers first.”',
          ],
          model: '“Fine if you take it to him yourself. A fifteen-minute call would help me write it in his words, so you don’t have to translate. If that’s not possible, tell me his two biggest worries. The price goes on page one next to what it delivers, so he can weigh the two together.”',
          rubric: [
            'Acknowledges her role with the director',
            'Holds to what the proposal needs: his concerns and an honest price',
            'Proposes a concrete alternative if a meeting is not possible',
          ],
        },
      },
      sayIt: 'Explain to a new client in 60 seconds why you propose a short paid diagnostic before the full project.',
      terms: [
        {
          term: 'Baseline',
          def: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.',
        },
        {
          term: 'Diagnostic phase',
          def: 'A short, fixed first phase that tests the problem and ends in a go or no-go.',
        },
        {
          term: 'Go/no-go decision',
          def: 'The moment at the end of a phase where the client chooses to continue, change course or stop.',
        },
        {
          term: 'Client commitments',
          def: 'What the client must provide, such as people, data and sponsor time, written into the proposal.',
        },
        {
          term: 'Options',
          def: 'Two or three ways to buy the work, so the client chooses how rather than whether.',
        },
      ],
    },
    {
      id: 'pm.consult.pricing',
      gist: 'Price by day rate, value or fixed price, add a risk margin to fixed bids, put extra work in writing, and trade discounts for something.',
      title: 'Pricing and scope',
      pre: [
        {
          q: 'A client asks for 10% off your €1,200 day rate, and you say yes straight away. What does that usually signal?',
          options: [
            'That your price had room, so the next is questioned',
            'That you have a sharp price and are easy to do business with',
            'Nothing much; small discounts are normal in this market',
            'That you value the client more than your own price',
          ],
          answer: 'That your price had room, so the next is questioned',
          why: 'A discount given for nothing teaches the client that your price is an opening bid.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Three ways to price',
          teach: [
            'There are three ways to price. With a day rate you charge per day worked, for example € 1,200. That is simple, but you are paid for time and not for results, and when the work overruns the client pays more.\n\nWith a fixed price you agree one amount for an agreed scope: the list of what you deliver. The client knows what it costs. You carry the risk if it turns out to be more work.',
            'With value-based pricing your fee, the amount you charge, depends on what the result is worth to the client. For example € 80k for a change worth € 900k a year.\n\nThat only works if the value is measurable, you agree the baseline with the client (today’s level), and you have enough influence on the result. It works best with a client who already trusts you.',
          ],
          why: [
            'Whoever carries the risk wants a price for it. With a day rate the client carries the overrun, with a fixed price you do.',
            'A value fee only holds if you can measure and influence the result. Otherwise the client pays for something you did little to cause, or you work for an outcome you do not control.',
          ],
          simpler: [
            'A taxi meter charges per minute: if the taxi sits in traffic, you pay more. A ride price agreed in advance makes the traffic the driver’s problem. Day rate and fixed price differ in the same way: who carries the risk of overrun?',
            'Think of a salesperson who gets a share of what he sells. He earns more when the business earns more, but it is only fair if he can really influence that revenue. A value fee works like that: the reward follows the outcome.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'fixed',
          title: 'A fixed price is a gamble',
          teach: [
            'A fixed price is a bet on your estimate. If you estimate 40 days, charge € 48k and it takes 50, your real rate drops to € 960 a day.\n\nSo add a risk margin: often 15 to 25% on top for what you do not know yet. Write the scope tightly: what you deliver, how many sessions, what falls outside. Every assumption you write down, such as “data available in week 1”, is a ground for extra work if it turns out wrong.',
          ],
          why: [
            'With a fixed price you pay every extra day yourself. A margin works like an insurance premium: you charge up front what overrun costs on average.',
          ],
          simpler: [
            'A builder who takes on a renovation for a fixed sum keeps a buffer for whatever turns up behind the wall. Without one, he pays for the surprise out of his own pocket. A risk margin is that buffer.',
          ],
          ask: ['r0'],
        },
        {
          id: 'extra',
          title: 'Extra work: yes, with a price',
          teach: [
            'Extra work is work outside the scope. Put it in a short written agreement (change request): what is added or what drops out, with days and price. Guard the scope in the moment, in a friendly way.\n\nIf the client asks for “one more analysis”, say: “Happy to. It falls outside what we agreed and is about three days. Shall I add it as extra work, or swap it for the second workshop?”',
          ],
          why: [
            'People count on what worked last time. If the client gets something free once, he expects it again. A clear price in the moment prevents an argument afterwards.',
          ],
          simpler: [
            'In a building meeting the contractor says: an extra window is possible, it costs this, or we drop the dormer. He is friendly and clear at once. Extra work should go the same way: say yes, name the cost and leave the choice with the client.',
          ],
          ask: ['r2'],
        },
        {
          id: 'discount',
          title: 'Discount only for a trade',
          teach: [
            'A 10% discount looks small, but you have to work some 11% more days to earn the same.\n\nIf you give a discount, trade it: a longer assignment, a named reference case, faster payment or less scope. A bare discount teaches the client that your price is the start of a negotiation. A good counter-question when someone asks for a discount: “What do you want to leave out?”',
          ],
          why: [
            'A discount with nothing in return tells the client there was air in your price. What he gets once, he asks for again next time.',
          ],
          simpler: [
            'A market trader does not just hand out discounts. He says: take two and the price drops. That keeps his price credible, because the customer gives something back. A free discount teaches the buyer that the first price was only an opening bid.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Pricing for a plant director',
          example: {
            kind: 'worked',
            text: 'A plant director wants Vantage to reduce scrap on an extrusion line. That line presses hot plastic through a die to make profiles. The scrap costs about € 400k a year. He asks for a fixed price.\n\nYou estimate 30 days if the quality data is clean and 45 if it is not. You only find out in week 2. Your day rate is € 1,200. He lets slip that a competitor quoted € 30k.\n\nThis is how you price it. Do not bet on the clean scenario. Split it: a phase 1 of 8 days at a fixed price, € 9,600, including checking the data. Then a fixed price for phase 2 based on what you found: 22 days if the data is clean, 37 if not, plus a 15% margin.\n\nOr offer a value option: a lower fixed fee plus a bonus if scrap falls by an agreed amount, measured by his controller. That is the person in finance who guards the figures.\n\nAbout that € 30k: “I cannot judge their scope. Let us compare what each proposal delivers, and who carries the risk if the data is bad.” Do not slide blindly to that amount.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “Can you do it for a fixed price? And maybe a bit sharper?”',
      recall: [
        {
          q: 'You quoted €48k fixed for 40 estimated days. The work takes 50 days. What is your effective day rate (fee divided by days actually worked), in euros?',
          number: 960,
          tolerance: 1,
          unit: '€ per day',
          hint: 'Divide the fixed fee by the days you actually worked, not by the estimate.',
          why: '€48,000 divided by 50 days is €960 a day, 20% below your rate.',
        },
        {
          q: 'When is value-based pricing a good fit?',
          options: ['When the scope is still unclear and likely to change', 'When you want to carry no risk yourself', 'When the client is small and has a tight budget', 'When the value is measurable and you control enough'],
          answer: 'When the value is measurable and you control enough',
          why: 'If you can’t measure the value or influence it, a value fee becomes a gamble for both sides.',
        },
        {
          q: 'Mid-project, the client asks for “one more analysis” outside the scope. What is the best response?',
          options: [
            'Do it for free: “Of course, we’ll fit it in somewhere to keep you happy.”',
            '“It’s outside our scope; about three days. A change, or a swap?”',
            'Refuse: “Scope is scope. We agreed the list, and this is not on it.”',
            'Do it quietly and add the days to the final invoice without saying',
          ],
          answer: '“It’s outside our scope; about three days. A change, or a swap?”',
          why: 'It says yes to the client, names the cost, and lets them choose.',
        },
        {
          q: 'If you give a discount, what should you get in return?',
          options: [
            'Something of value, such as a reference or less scope',
            'Nothing; it is a goodwill gesture to the client, freely given',
            'A verbal hint that more work will follow later',
            'A better atmosphere in the project and less pressure on your rate',
          ],
          answer: 'Something of value, such as a reference or less scope',
          why: 'A traded discount keeps your price credible; a free one undermines it.',
        },
        {
          q: 'Who carries the overrun risk, and what follows what?',
          kind: 'match',
          pairs: [
            ['Day rate', 'The client carries the overrun risk'],
            ['Fixed price', 'The consultant carries the overrun risk'],
            ['Value fee', 'The reward follows the measured result'],
          ],
          why: 'With a day rate the client carries the overrun, with a fixed price the consultant, and with a value fee the reward follows the measured result.',
        },
        {
          q: 'A plant director asks for a fixed price to reduce scrap. Which things do you do in a good approach? Select all that apply.',
          kind: 'all',
          options: [
            'A short phase 1 at a fixed price, including checking the data',
            'Drop to the competitor’s € 30k to win the work',
            'Set a fixed price for phase 2 once you have seen the data, with a margin',
            'Offer a value option: lower fixed fee plus a bonus on the result',
            'Price the job fixed on the clean 30-day scenario',
          ],
          answers: [
            'A short phase 1 at a fixed price, including checking the data',
            'Set a fixed price for phase 2 once you have seen the data, with a margin',
            'Offer a value option: lower fixed fee plus a bonus on the result',
          ],
          why: 'You price the uncertainty (a short phase 1, then a price based on what you found) and leave the choice with the client. Dropping to the competitor’s amount without knowing their scope is blind.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer in week 4 of a fixed-price project at €1,200 a day. The sponsor asks you to “quickly” include the second site in the analysis.',
        ask: 'What do you say?',
        model: '“Good idea, and I can see why. It’s outside our fixed scope: the second site is about six extra days, so €7,200. We can add it as a change, or swap it for the third workshop and keep the price. Which works better for you?” I’d confirm his choice by e-mail the same day.',
        rubric: [
          'Welcomes the idea but says clearly that it is outside the scope',
          'Puts a number of days and euros on it',
          'Offers a choice and confirms it in writing',
        ],
        pushback: {
          lines: [
            '“It’s the same process at the other site. Just copy the analysis; it can’t be that much work.”',
            '“We agreed a fixed price. I assumed that meant you’d be flexible on the details.”',
          ],
          model: '“It may well be similar, and I’d like to include it. A second site does mean new data and new interviews, about six extra days. Two options: we add it for a fixed amount, or we swap it for something in the current scope. Which do you prefer?”',
          rubric: ['Acknowledges the request and his assumption', 'Makes clear what the fixed price covers', 'Offers concrete options: an extra fee or a trade'],
        },
      },
      sayIt: 'Explain to a client in 60 seconds the difference between a day rate and a fixed price, and who carries the risk in each.',
      terms: [
        {
          term: 'Day rate',
          def: 'A fee per day worked; the client carries the risk if the work takes longer.',
        },
        {
          term: 'Fixed price',
          def: 'An agreed fee for an agreed scope; the consultant carries the risk of overrun.',
        },
        {
          term: 'Value-based pricing',
          def: 'A fee linked to the measurable value of the result, not to the days worked.',
        },
        {
          term: 'Risk margin',
          def: 'An extra 15–25% on a fixed price to cover what you can’t yet know.',
        },
        {
          term: 'Scope',
          def: 'The written list of what you will deliver, and what you won’t.',
        },
        {
          term: 'Change request',
          def: 'A written agreement to add or swap scope, with its days and price.',
        },
      ],
    },
    {
      id: 'pm.consult.valuefee',
      gist: 'In value pricing the worth of the result sets the fee, after a value conversation; the criticism is that attribution is hard.',
      title: 'Value pricing and its critics',
      pre: [
        {
          q: 'What does a value-based fee start from?',
          options: ['The number of days you expect to work', 'The rates your competitors charge', 'What the result is worth to them', 'Your own costs plus a fixed margin'],
          answer: 'What the result is worth to them',
          why: 'The fee follows the value of the outcome, which you agree with the client before you name a price.',
        },
      ],
      parts: [
        {
          id: 'worth',
          title: 'The fee follows the value',
          teach: [
            'In value pricing the worth of the result sets the fee, not the number of days. Alan Weiss, the best-known advocate, gives a rule of thumb: the client should earn the fee back at least ten times. That is the return on investment (ROI): what the client gets out of it, divided by the fee.\n\nCalculate cautiously: count only part of the expected benefit, agreed with the controller, the person in finance who guards the figures.',
          ],
          why: [
            'For the client a fee is only an investment if much more comes back. A tenfold return leaves room for disappointments, such as a benefit that turns out lower than hoped.',
          ],
          simpler: [
            'A farmer buys a seed drill only if it brings in far more than it costs, even in a bad year. That is how a client looks at a fee. The surer and higher the return, the more easily he pays.',
          ],
          ask: ['r0'],
        },
        {
          id: 'talk',
          title: 'The value conversation',
          teach: [
            'It starts with the value conversation, before any price. What are the goals? How do we measure whether it worked? What is that worth to you? “If cancellations go from 14% to 9%, what does that mean in crew days and euros?”\n\nThen offer two or three options at different value levels. The client then chooses how much value to buy, instead of whether to accept a price.',
          ],
          why: [
            'When the client names what the result is worth, the amount is his own estimate and not your demand. That makes a higher fee feel more reasonable.',
          ],
          simpler: [
            'A hairdresser first asks what you want: a quick trim or a colour treatment for a wedding. Only then does he name a price. Value works the same: first ask what the result means for the client, only then an amount.',
          ],
          ask: ['r3'],
        },
        {
          id: 'share',
          title: 'Sharing the risk',
          teach: [
            'Variants share the risk. With a success fee part of the fee depends on the measured result, for example € 20k fixed plus € 10k if scrap stays below an agreed level for three months. A hybrid fee is that kind of mix of fixed and variable.\n\nAll variants need a baseline, a measuring period and one person who measures, such as the controller.',
          ],
          why: [
            'Someone who is paid partly on the outcome shows he believes in it and shares the risk. Without a measurement agreed in advance, the outcome becomes a source of dispute.',
          ],
          simpler: [
            'A football coach sometimes gets a base salary plus a bonus if the club wins the league. He and the club share the risk. What counts as winning must be settled beforehand, or the quarrel starts after the season.',
          ],
          ask: ['r4'],
        },
        {
          id: 'critique',
          title: 'The critique: who did it?',
          teach: [
            'The critics have a point. Attribution is hard: showing which part of the result came from you. A new machine, a dip in demand or a second supplier changes the same number. The trouble then comes at the end, just when the relationship should be at its best.\n\nThe benefits also often arrive after the contract, and purchasing prefers to compare day rates.',
            'A large success fee also puts your independence under pressure. Your income then depends on a number you help to measure. A higher savings figure earns you more, so your analysis of it is no longer neutral.\n\nMany freelancers therefore choose a hybrid: a fixed fee for the work they control, and a modest bonus for the result they share.',
          ],
          why: [
            'A result figure moves because of many things at once. Anyone who must prove their share ends up in a discussion with the client over something nobody can separate cleanly.',
            'If you earn from a higher figure, you start reading that figure more kindly without noticing. A client who suspects it believes your analysis less.',
          ],
          simpler: [
            'When a club wins the league, the coach credits his tactics, the striker his goals and the keeper his saves. Everyone has a point, and nobody can prove their exact share. The same goes for a saved amount: who did it?',
            'A referee who earns part of his pay when the home team wins whistles differently. Even if he wants to be fair, his interest weighs in. A consultant with a success fee on a figure he measures himself is in the same position.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'A proposal to assess',
          example: {
            kind: 'faded',
            text: 'A dairy plant loses film and product on the cup filling line, the line that fills and seals yoghurt cups: about € 600k a year in waste. The target is to halve it, so about € 300k a year.\n\nThe operations director proposes: “No cure, no pay. You get 20% of what we save over two years.” In the same months purchasing switches to a new film supplier, and in summer volumes are always higher.',
            ask: 'How do you respond, and what do you propose?',
            reveal: 'First the numbers: 20% of € 300k over two years is up to € 120k if it fully works, and nothing if it does not. Weiss’ ten to one, on the value of one year, puts the fee at no more than about € 30k.\n\nThen the problems: the film supplier and the summer volumes change the same waste figure, so attribution becomes a discussion. And with 20% of the saving at stake, your own analysis of that saving is no longer neutral.\n\nPropose a hybrid: € 20k fixed for the diagnosis and the changes you control, plus € 10k if waste per thousand cups stays below an agreed level for three months, corrected for volume and measured by the controller. Together at most € 30k.',
          },
          ask: ['r5'],
        },
      ],
      said: 'What you hear in projects: “If you’re so sure it works, why not take a share of the savings?”',
      recall: [
        {
          q: 'The client estimates a change at €600,000 a year. With the controller you agree to count only 75% of that, as a conservative estimate. Using Weiss’s rule of thumb of at least a tenfold return on one year’s value, what is the highest fee you would ask, in thousands of euros?',
          number: 45,
          tolerance: 0.5,
          unit: 'k€',
          hint: 'First take the conservative share of the estimate, then divide by the return the client should get for each euro of fee.',
          why: '75% × €600,000 = €450,000 a year; €450,000 / 10 = €45,000, so at most €45k.',
        },
        {
          q: 'What is the main criticism of value pricing for operations work?',
          options: [
            'It yields less on average than a fixed fee',
            'Clients refuse to talk about value with consultants',
            'The fee then depends on the client’s budget rather than on the value',
            'Hard to prove which part of the result is yours',
          ],
          answer: 'Hard to prove which part of the result is yours',
          why: 'Other changes move the same number, so the fee becomes a dispute about attribution.',
        },
        {
          q: 'Part of your fee depends on the savings measured at the client. Why can that strain your independence?',
          options: ['Your income then depends on a number you help measure', 'The client then may no longer check the result himself', 'The client then pays far more than the work is really worth', 'It makes the proposal too long and complex for purchasing'],
          answer: 'Your income then depends on a number you help measure',
          why: 'When you gain from a higher savings figure, your analysis of that figure is no longer neutral.',
        },
        {
          q: 'In the value conversation, what do you agree with the client before you name a fee?',
          options: ['Your day rate, the number of days and travel costs', 'The objectives, how they are measured, and their worth', 'What the client paid consultants in the past', 'What worth the client himself attaches to your assignment'],
          answer: 'The objectives, how they are measured, and their worth',
          why: 'The fee is anchored in an agreed value; without that, it is just a high price.',
        },
        {
          q: 'Which term goes with which meaning?',
          kind: 'match',
          pairs: [
            ['Return on investment', 'What the client gets, divided by the fee'],
            ['Value conversation', 'Goals, measurement and worth, discussed before the price'],
            ['Success fee', 'Part of the fee depends on the result'],
            ['Attribution', 'Showing which part of the result was yours'],
          ],
          why: 'Return is what the client gets divided by the fee, the value conversation covers goals and worth before the price, a success fee hangs on the result, and attribution shows which part was yours.',
        },
        {
          q: 'The client offers 20% of the saving over two years, with no fixed fee. Which objections are fair? Select all that apply.',
          kind: 'all',
          options: [
            'The film supplier changes the same figure, so attribution becomes a discussion',
            'The saving is expressed in euros',
            'With 20% at stake your own analysis of the saving is no longer neutral',
            'The client has a controller who measures the figures',
            'A success fee is not allowed in the Netherlands',
          ],
          answers: [
            'The film supplier changes the same figure, so attribution becomes a discussion',
            'With 20% at stake your own analysis of the saving is no longer neutral',
          ],
          why: 'The new film supplier and the summer volumes move the same figure, and a large share makes your analysis non-neutral. That the figure is in euros and that the client has a controller are not objections.',
        },
      ],
      situation: {
        scene: 'You’re at a food plant. After a good intake the sponsor says: “Let’s do it on no cure, no pay. You get 25% of whatever we save in the first year.”',
        ask: 'What do you say?',
        model: '“I appreciate the confidence. Two things worry me: other changes this year will move the same numbers, and if a quarter of the savings is mine, my analysis of those savings is no longer neutral. I’d propose a fixed fee for the work I control, plus a modest bonus if waste stays below a level we agree now, measured by your controller.”',
        rubric: [
          'Welcomes the offer without accepting it',
          'Names attribution and independence as the problems',
          'Proposes a hybrid with an agreed baseline and a neutral measurer',
        ],
        pushback: {
          lines: ['“So you don’t really believe in your own results?”', '“The last firm worked on success fees. It was very simple.”'],
          model: '“I do believe in them, which is why I’ll put part of my fee on the result. But I want us to agree now how we measure it, so we don’t argue about it in a year. How did you settle the savings figure with the last firm?”',
          rubric: ['Stays calm when his confidence is questioned', 'Keeps part of the fee at risk to show commitment', 'Asks how the last arrangement was measured'],
        },
      },
      sayIt: 'Explain to a fellow consultant in 60 seconds when value pricing works and why critics distrust it.',
      terms: [
        {
          term: 'Return on investment',
          def: 'The value the client gets divided by what he pays; Weiss aims for at least ten to one.',
        },
        {
          term: 'Value conversation',
          def: 'The talk before any price about objectives, how success is measured and what it is worth.',
        },
        {
          term: 'Success fee',
          def: 'The part of a fee that depends on a measured result.',
        },
        {
          term: 'Hybrid fee',
          def: 'A mix of a fixed fee for the work and a variable part for the result.',
        },
        {
          term: 'Attribution',
          def: 'Showing which part of a result came from your work and not from other changes.',
        },
      ],
    },
    {
      id: 'pm.consult.bid',
      gist: 'In a fixed bid, price the risks separately as probability times extra days, move what you cannot price, and know your walk-away price.',
      title: 'Pricing the risk in a fixed bid',
      pre: [
        {
          q: 'You price every fixed bid with a flat 20% margin on top. What is the weakness?',
          options: ['It is usually too high for purchasing to accept', 'Clients can see it straight away in the price table', 'It is not allowed in a fixed bid', 'It ignores which risks this project really has'],
          answer: 'It ignores which risks this project really has',
          why: 'A flat margin is too much on a clear job and too little on a risky one.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Pricing the risk separately',
          teach: [
            'A fixed bid, the price you offer for an agreed scope, has three layers. The base estimate is days times rate, for example 30 days at € 1,200. On top comes a risk allowance for what might go wrong. The third layer is terms that put the risk with whoever can best carry it.\n\nThis lesson is about the allowance and the terms.',
            'Price the risks one by one instead of with a flat margin. For each risk estimate the chance and the extra days. The expected days are chance times extra days: a 40% chance of 10 extra days because of messy data is 4 expected days.\n\nAdd them up for the allowance. For a clear job that may be 5% of the base, for a messy project 30%.',
          ],
          why: [
            'A fixed price only covers what you can foresee. Whatever goes wrong, you pay for, so it helps to see the layers separately.',
            'A flat margin is too much for a clear job and too little for a risky project. Chance times extra days adds up, per project, what surprises cost on average.',
          ],
          simpler: [
            'Someone booking a trip counts the flight and the hotel. Then he adds an amount for the unexpected, such as a missed train. A bid is built the same way: first what you know for sure, then a separate amount for what could go wrong.',
            'A weather forecast says: forty percent chance of rain. Someone working outdoors takes a raincoat then, but not a tent. That is how you weigh each risk: how big is the chance, and what does it cost if it happens?',
          ],
          ask: ['r0'],
        },
        {
          id: 'shift',
          title: 'Moving or sharing risk',
          teach: [
            'Some risks are better moved than priced. Write them down as an assumption: “data available in week 1”. If that is not true, extra work follows.\n\nOr choose a contract form that shares the risk. Time and materials with a cap (not-to-exceed) means you charge the days worked at your rate up to a maximum, above which you stop or agree again. Alternatives: a fixed price per phase, or shared overrun, where above an agreed amount the client pays half of your rate.',
          ],
          why: [
            'Risk belongs with whoever can do most about it. The client controls his own data, so it is fairer and cheaper if he carries that risk than if you cover it with a margin.',
          ],
          simpler: [
            'When buying a house the buyer says: I will buy if the bank grants the mortgage. That risk does not sit with the seller but with whoever can influence it. An assumption in a bid does the same: what the client must arrange becomes his business.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'terms',
          title: 'Terms that protect you',
          teach: [
            'Then the terms. A payment schedule, partly up front and partly per milestone, protects a one-person firm from months of unpaid work. Without agreement the statutory payment term between businesses is 30 days (article 6:119a of the Dutch Civil Code). Since 1 July 2022 a large company must pay a small supplier, such as a freelancer, within 30 days; a longer agreed term is void.\n\nAlso add a cancellation clause and a cap on what the client can claim from you after a mistake.',
          ],
          why: [
            'A one-person firm has little buffer, so every month of unpaid work squeezes the cash. Paying per milestone keeps the risk small for both sides.',
          ],
          simpler: [
            'A builder asks for an advance for materials and a second payment when the shell is done. Not because he distrusts you, but because he would otherwise pre-finance for months. A payment schedule in a bid works the same way.',
          ],
          ask: ['r2'],
        },
        {
          id: 'floor',
          title: 'Your floor and the bid',
          teach: [
            'Before the pricing talk, set your floor (walk-away price): the lowest price you accept, below which you say no. It follows from your alternatives: what else you would earn with those days.\n\nYou can show the risk allowance openly, to discuss who carries which risk. Or you keep it inside the price, because a visible line invites cutting. A sharp question: “Which risk in this bid would I rather hand back to the client?”',
          ],
          why: [
            'Under pressure in the conversation you agree to a bad price more easily. A limit you set calmly beforehand holds you up when the other side pushes.',
          ],
          simpler: [
            'Someone going to buy a second-hand car decides beforehand the most he will pay. Once he stands at the dealer, every extra amount looks small. A consultant’s floor is that same limit from the other side: a line drawn at home.',
          ],
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Building a fixed price',
          example: {
            kind: 'faded',
            text: 'A grid operator asks Vantage for a fixed price: a diagnosis and redesign of work planning in three regions. Your base estimate is 36 days at € 1,200, so € 43,200.\n\nTwo risks: a 60% chance that the work-order data sits in two systems that must be merged, worth 8 extra days; and a 25% chance that the works council, which represents the employees, wants extra sessions, worth 4 days. Purchasing wants one number and payment at the end.',
            ask: 'How do you build the bid and the terms?',
            reveal: 'Expected days: 0.6 × 8 = 4.8 and 0.25 × 4 = 1, so about 6 days, € 7,200. The bid comes to around € 50,400.\n\nMove what you can: write “one data source per region, available in week 1” as an assumption, so merging becomes extra work. Or let the client do the merging himself at a lower price.\n\nTerms: payment per region, for example 30/40/30%, not at the end. Offer as an option time and materials with a cap of € 52,000. Decide beforehand that you will not go below about € 46,000.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What you hear in projects: “Your price is higher than the other bid. Can you take out the risk part?”',
      recall: [
        {
          q: 'Base estimate 30 days at €1,200 a day. Risk A: a 50% chance of 6 extra days. Risk B: a 20% chance of 10 extra days. What is your fixed bid, base plus risk allowance, in euros?',
          number: 42000,
          tolerance: 1,
          unit: '€',
          hint: 'Add each risk’s chance times its extra days to the base days, then multiply by the day rate.',
          why: '0.5 × 6 = 3 and 0.2 × 10 = 2, so 5 expected days; (30 + 5) × €1,200 = €42,000.',
        },
        {
          q: 'The client wants to keep the scope open but cap the costs. How does a not-to-exceed contract work for you then?',
          options: ['You fix the fee whatever the scope turns out to be', 'Extra days are billed at a lower rate', 'You bill the days worked, up to an agreed maximum', 'The whole fee hangs on the client’s measured savings'],
          answer: 'You bill the days worked, up to an agreed maximum',
          why: 'The client pays for real effort but knows the ceiling; above it you stop or agree more.',
        },
        {
          q: 'Why does a one-person firm ask for payment per milestone instead of at the end?',
          options: [
            'The tax authority requires a sole proprietor to invoice per milestone',
            'Months of unpaid work strain cash and put the risk on you',
            'Clients prefer more invoices, to spread their budget',
            'It lets you raise the price halfway through the project',
          ],
          answer: 'Months of unpaid work strain cash and put the risk on you',
          why: 'Paying per milestone spreads the risk and keeps your cash flow healthy.',
        },
        {
          q: 'You are preparing a fixed price and you know the client will haggle. What do you decide first?',
          options: ['Your walk-away price, below which you decline', 'How much discount you give when the client pushes', 'What the competitor charges for the same work', 'How the proposal will be presented to the client'],
          answer: 'Your walk-away price, below which you decline',
          why: 'Decided in advance, it keeps you from agreeing to a loss under pressure.',
        },
        {
          q: 'Put the steps in the order in which you build the fixed price.',
          kind: 'order',
          items: ['Make the base estimate: days times rate', 'Estimate chance and extra days per risk', 'Add chance times days up to the risk allowance', 'Move what you can into assumptions', 'Set the payment schedule'],
          why: 'First the base estimate, then the risks with chance and days, then the risk allowance, then what you move into assumptions, and finally the payment terms.',
        },
        {
          q: 'Which ways of sharing or moving risk does this lesson name? Select all that apply.',
          kind: 'all',
          options: ['Write down an assumption such as “data in week 1”', 'Put a flat 20% margin on the bid', 'Time and materials with a cap', 'A fixed price per phase', 'Say nothing about the risk and hope it goes well', 'Shared overrun above an agreed amount'],
          answers: ['Write down an assumption such as “data in week 1”', 'Time and materials with a cap', 'A fixed price per phase', 'Shared overrun above an agreed amount'],
          why: 'Assumptions, time and materials with a cap, a fixed price per phase and shared overrun put the risk with whoever can carry it. A flat 20% on everything and keeping the risk quiet do not.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The purchasing manager says: “Your fixed price is €8,000 above the other bid. I see you added a risk allowance. Take that out and we have a deal.”',
        ask: 'What do you say?',
        model: '“That allowance covers two real risks: the data may need merging, and the second site may need extra interviews. I can take it out if we move those risks: you deliver the data in one file in week 1, and the second site becomes an option. Or we switch to time and materials with a ceiling. Which suits you?”',
        rubric: ['Explains what the allowance covers in concrete terms', 'Offers to remove it only by moving the risk', 'Gives a choice of contract forms'],
        pushback: {
          lines: [
            '“The other firm didn’t need any allowance. Why do you?”',
            '“Risks are your business, not ours. That’s why it’s a fixed price.”',
          ],
          model: '“Maybe they priced it into the days, or they will send change requests later. I’d rather show you. If you want me to carry all the risk, the allowance stays. If you can carry part of it, the price drops. You choose.”',
          rubric: [
            'Doesn’t criticise the other firm, but names how it may differ',
            'Makes the link between risk and price explicit',
            'Leaves the choice with the client',
          ],
        },
      },
      sayIt: 'Explain to a purchasing manager in 60 seconds what a risk allowance is and how he can lower it.',
      terms: [
        {
          term: 'Fixed bid',
          def: 'The price you offer for an agreed scope, built from a base estimate, a risk allowance and terms.',
        },
        {
          term: 'Risk allowance',
          def: 'The days or euros added for the risks of this project, priced one by one.',
        },
        {
          term: 'Expected days',
          def: 'The chance of a risk times the extra days it would cost.',
        },
        {
          term: 'Not-to-exceed',
          def: 'A time-and-materials contract with a ceiling above which you stop or agree more.',
        },
        {
          term: 'Payment schedule',
          def: 'When the client pays: at the start, per milestone or monthly.',
        },
        {
          term: 'Walk-away price',
          def: 'The lowest bid you will accept; below it you decline.',
        },
      ],
    },
    {
      id: 'pm.consult.trust',
      gist: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation; use the formula to see which part is weak.',
      title: 'The trusted advisor',
      pre: [
        {
          q: 'What builds a new client’s trust in you fastest in the first months?',
          options: ['Showing your expertise in every meeting', 'Small promises kept, every time', 'Answering the client’s questions within an hour', 'A strong reference from another client'],
          answer: 'Small promises kept, every time',
          why: 'Clients rarely judge your method early on; they judge whether you are dependable.',
        },
      ],
      teach: [
        'The trust equation comes from Maister, Green and Galford’s book The Trusted Advisor (2000): trust = (credibility + reliability + intimacy) / self-orientation.\n\nCredibility: do you know what you’re talking about? Reliability: do you do what you say? Intimacy: can they tell you what really worries them? Self-orientation: are you focused on them, or on yourself, your fee and looking clever? Because it is the divisor, high self-orientation cancels out the rest.',
        'Reliability is built in small things, early. Send the minutes the same day. Bring the numbers you promised. If you said Thursday, it is Thursday, or you call on Wednesday.\n\nClients judge this first, because they can’t yet judge your method. Ten small promises kept do more than one brilliant analysis. The same equation, used when you lack the content knowledge, is in Leading projects outside your field (Credible without the content).',
        'Intimacy is the hardest part and the most valuable. It shows when the sponsor says: “Between us, I’m not sure my plant manager can carry this.”\n\nYou earn it by keeping confidences, by being honest about your own doubts, and by taking an interest in them as a person: “What would make this a good year for you?” Never use what they tell you against anyone.',
        'Self-orientation shows in small ways: steering every conversation to your next phase, talking about Vantage, needing to be right, finishing their sentences. The fix is easy to say and hard to do: listen longer, ask one more question, and sometimes advise less work than you could sell.\n\n“You don’t need us for this part; your planner can do it.” That sentence pays back many times.',
        'The equation is a way to think, not a measurement: the scores you put in are guesses. Its use is diagnostic: when trust is low, ask which part is weak.\n\nWhat junior consultants most often get wrong: they invest in credibility, more slides and more analysis, while the client is waiting for reliability and a listening ear.\n\nA sharp question to ask yourself after a meeting: “Who talked most, and about whose problem?”',
      ],
      example: {
        kind: 'worked',
        text: 'Six weeks into a project at a grid operator. Your analysis is strong.\n\nBut the sponsor has cancelled two of your fortnightly meetings, and a team lead tells you she called your last report “a lot of slides”. Looking back, you have been sending 25-page decks (slide presentations) two days late, and in meetings you mostly presented.\n\nWhat to do next. Credibility is not the problem; reliability and intimacy are, and the decks show self-orientation.\n\nChange the rhythm: a one-page update, sent the same day, every time. Ask for 30 minutes, not to present but to listen: “I have the feeling our updates aren’t helping you. What would be useful?” Then ask what is on her mind beyond this project.\n\nKeep the next three promises small and on time. In a month, ask her again.',
      },
      said: 'What you hear in projects: “He’s clever, but I’m never quite sure whose side he’s on.”',
      recall: [
        {
          q: 'An adviser scores high on credibility and reliability but lets it show that his own interest comes first. What happens to trust, according to the equation?',
          options: [
            'It rises, because self-confidence adds to his credibility',
            'It falls, because his own interest divides the other three',
            'It stays the same, because this counts mainly in sales meetings',
            'It depends mostly on his expertise in the client’s own field',
          ],
          answer: 'It falls, because his own interest divides the other three',
          why: 'However credible you are, a client who senses you are working for yourself holds back.',
        },
        {
          q: 'The sponsor tells you in confidence that she doubts her plant manager. What builds intimacy?',
          options: ['Passing it on to her manager so he can step in', 'Mentioning it to the plant manager so he can improve', 'Checking with the plant manager whether she is right', 'Keeping it to yourself; it only shapes your approach'],
          answer: 'Keeping it to yourself; it only shapes your approach',
          why: 'A confidence kept is what makes the next confidence possible.',
        },
        {
          q: 'Which of these most clearly signals high self-orientation?',
          options: ['Asking the client about goals for the year', 'Sending the minutes the same day', 'Turning each meeting toward your next phase', 'Admitting you don’t know a number'],
          answer: 'Turning each meeting toward your next phase',
          why: 'It shows the client that your interest is in your next invoice.',
        },
        {
          q: 'Why can advising less paid work grow an account (a client you work with over several projects)?',
          options: [
            'It shows the client’s interest comes before your fee',
            'It gives the client the feeling that he gets a discount on your next project',
            'Clients prefer cheap consultants who keep invoices small',
            'It lets you avoid the difficult parts of the work',
          ],
          answer: 'It shows the client’s interest comes before your fee',
          why: 'Low self-orientation is visible and rare, and clients remember it.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. In the corridor, the operations director says: “Honestly, I’m not sure this whole programme will survive the reorganisation.” Your second phase depends on it.',
        ask: 'What do you say?',
        model: '“Thanks for telling me. What would it take for it to survive, and what would you need from me?” I’d listen first and not defend my phase 2. If the honest answer is that the programme should pause, I’d help him plan that well, because that is what he will remember.',
        rubric: ['Listens and asks before defending his own work', 'Treats what was said in confidence with care', 'Puts the client’s interest before the next phase'],
        pushback: {
          lines: [
            '“Don’t get me wrong, I’m not saying it’s over. But I can’t promise you anything about phase two.”',
            '“Why do you care so much? You’ll get paid for phase one either way.”',
          ],
          model: '“I don’t need a promise. I care because the results only last if someone owns them after the reorganisation. Who will own the lines then? If you like, I’ll write a one-page handover that works whoever it is, and we look at phase two once that’s clear.”',
          rubric: ['Acknowledges his uncertainty without pushing for a promise', 'Makes clear it is about the client’s results, not the fee', 'Proposes a concrete step that helps in any outcome'],
        },
      },
      sayIt: 'Explain to a junior consultant in 60 seconds what the trust equation is and which part most consultants get wrong.',
      terms: [
        {
          term: 'Trust equation',
          def: 'Credibility plus reliability plus intimacy, divided by self-orientation (Maister, Green and Galford, 2000).',
        },
        {
          term: 'Credibility',
          def: 'Whether the client believes you know what you’re talking about.',
        },
        {
          term: 'Reliability',
          def: 'Whether you do what you say, when you said it.',
        },
        {
          term: 'Intimacy',
          def: 'How safe the client feels telling you what really worries them.',
        },
        {
          term: 'Self-orientation',
          def: 'How much you focus on yourself, your fee and being right instead of on the client.',
        },
      ],
    },
    {
      id: 'pm.consult.roles',
      gist: 'As expert, pair of hands or collaborator you help differently, and each role has a price; say aloud which role you are playing.',
      title: 'Which helper are you? Roles per Block and Schein',
      pre: [
        {
          q: 'A client says: “Just tell us what to do; you’re the expert.” Which role is he offering you?',
          options: ['The pair of hands', 'The expert role', 'The collaborative role', 'The process consultant'],
          answer: 'The expert role',
          why: 'He hands you the problem and expects the answer, which leaves the solution yours rather than his.',
        },
      ],
      teach: [
        'Peter Block (Flawless Consulting, first edition 1981) names three roles. In the expert role the client hands you the problem and you solve it. As a pair of hands you do what the client asks; he keeps control and you add capacity.\n\nIn the collaborative role you solve it together: the client brings knowledge of the business, you bring the method, and decisions are shared. Block argues the collaborative role leaves the most behind.',
        'Edgar Schein (Helping, 2009) sees three modes of helping. The expert provides information or a service. In the doctor role you diagnose and prescribe. As a process consultant you help the client see and solve the problem himself.\n\nSchein advises starting in the process mode, asking more than telling, because at the start you don’t yet know what is really wrong. Close (Leaving without dependency) shows why that also leaves less dependency.',
        'Each role has a price. The expert’s solution often isn’t owned by the client. A pair of hands becomes hired capacity with little influence. The doctor risks a diagnosis the client doesn’t accept.\n\nThe collaborative role starts slower, because you involve people, but more stays when you leave.',
        'Listen for which role you’re being offered. “Just tell us what to do” asks for the expert. “We need someone to fill in the report” asks for a pair of hands.\n\nSay it out loud and agree the role, in the contracting conversation from Intake (Agreements with the sponsor): “I can do this for you, or we do it together. Together takes a bit more of your people’s time, and they’ll be able to run it after I’ve left.”',
        'Where people disagree: Block clearly favours collaboration. Others say the expert role is fine when the client lacks the knowledge and the time, as in a crisis or a one-off technical question. Most assignments mix roles over time.\n\nA common junior mistake: accepting the pair-of-hands role to be liked, then being surprised that nobody follows your advice.\n\nA sharp question: “Who will own this solution when I am gone?”',
      ],
      example: {
        kind: 'worked',
        text: 'A plant manager at a metal parts maker asks Vantage: “Just build us an OEE dashboard. We’ll take it from there.” OEE, overall equipment effectiveness, is the share of planned time a machine makes good parts at full speed. In your first walk round you notice that nobody discusses the numbers they already have.\n\nThis is a pair-of-hands request for a problem that a dashboard alone won’t solve. You name it: “I can build the dashboard. My worry is that it ends up like the current reports, unread.”\n\nYou propose the collaborative role: two sessions building the first version with the team leader of line 3, who then leads a 15-minute weekly review with it; you join the first three. The price hardly changes. The plant manager agrees, because the team leader can keep it going.',
      },
      said: 'What you hear in projects: “We don’t need a workshop. Just tell us what to do.”',
      recall: [
        {
          q: 'What is the main risk of the pair-of-hands role?',
          options: ['You take over the client’s decisions', 'The client has to learn too much at once', 'You become extra capacity with little influence', 'The work becomes much too expensive for the client'],
          answer: 'You become extra capacity with little influence',
          why: 'The client keeps control and uses your time; your advice has little weight.',
        },
        {
          q: 'Why does Schein advise starting in the process mode in a first conversation?',
          options: ['Clients pay more for process consultation', 'The doctor role is not allowed for juniors', 'You get faster access to the client’s management that way', 'You don’t yet know what is really wrong'],
          answer: 'You don’t yet know what is really wrong',
          why: 'Asking first prevents a quick diagnosis of the wrong problem.',
        },
        {
          q: 'A client and you are working together on a change project. In the collaborative role, who brings what?',
          options: [
            'The client brings the business, you the method',
            'You bring the content, and the client decides without thinking along',
            'The client brings the content, and you write down what he says',
            'You and the client bring the same expertise, so nobody needs to lead',
          ],
          answer: 'The client brings the business, you the method',
          why: 'Each side brings what it knows best, and decisions are shared.',
        },
        {
          q: 'After a short analysis you make a diagnosis and advise what the client should do. What risk comes with the doctor role?',
          options: ['The client gets too involved in the analysis', 'You get no room to give your own opinion', 'A diagnosis the client won’t accept or own', 'The client expects you to arrange the implementation too'],
          answer: 'A diagnosis the client won’t accept or own',
          why: 'A diagnosis handed over without the client’s part in it is easy to reject.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. A planning team lead says: “We don’t need workshops. Just give us the new planning rules and we’ll implement them.”',
        ask: 'What do you say?',
        model: '“I understand, your team is stretched. I’ll draft the rules myself. Then I’d like two of your planners to test them on next week’s jobs, and we adjust them together in one hour on Friday. That way they’re your rules, and they’ll work on your jobs, not just on paper.”',
        rubric: [
          'Acknowledges the time pressure',
          'Offers to do the heavy lifting but keeps the client involved',
          'Proposes a small, concrete collaborative step',
        ],
        pushback: {
          lines: [
            '“We hired you because we don’t have time. Now you want our people anyway?”',
            '“Testing takes a week. Can’t you just get it right the first time?”',
          ],
          model: '“Fair. I’m asking for two planners for one hour, not a project. Rules nobody tested usually come back as exceptions within a month. One hour now saves your team those weeks later.”',
          rubric: ['Takes the objection seriously', 'Keeps the request small and concrete', 'Explains the benefit in the client’s terms'],
        },
      },
      sayIt: 'Explain to a new client in 60 seconds the difference between doing it for them and doing it with them.',
      terms: [
        {
          term: 'Expert role',
          def: 'The client hands you the problem and you solve it (Block).',
        },
        {
          term: 'Pair of hands',
          def: 'You do what the client asks; he keeps control and you add capacity (Block).',
        },
        {
          term: 'Collaborative role',
          def: 'You solve the problem together, client and consultant each bringing what they know (Block).',
        },
        {
          term: 'Doctor role',
          def: 'You diagnose the problem and prescribe the remedy (Schein).',
        },
        {
          term: 'Process consultant',
          def: 'A helper who helps the client see and solve his own problem (Schein).',
        },
      ],
    },
    {
      id: 'pm.consult.resistance',
      gist: 'Resistance is a predictable reaction to something hard: recognise its form, name it in neutral language, and then stay silent.',
      title: 'When the client resists your advice',
      pre: [
        {
          q: 'The sponsor asks for more data for the third time on a finding the data already supports. What is most likely going on?',
          options: ['Resistance to what the outcome means for him', 'He has not yet read your earlier analysis', 'The data really is too thin to decide on', 'He finds the way you present the data unclear'],
          answer: 'Resistance to what the outcome means for him',
          why: 'When answered questions keep returning, the issue is usually emotional, not factual.',
        },
      ],
      teach: [
        'Block (Flawless Consulting) treats resistance as a predictable, emotional reaction when a client must face something difficult: a fear of losing control or of looking vulnerable. It is not a logical objection, so more logic tends to make it worse.\n\nA genuine objection goes away when you answer it. Resistance comes back in another form. For a blocker on the project, see When you’re stuck (The person who blocks); for resistance on the floor, Land (Working with resistance).',
        'Block lists many forms. A flood of detail, or a request for more detail. Time: “not now”. Impracticality: “it won’t work here”. Silence. Moralising: “people should just do their job”. Pressing for solutions: “just tell us what to do”. Attack.\n\nOne of the hardest to see is compliance: yes to everything, then nothing changes.',
        'Block’s three steps. First, identify in your own mind which form the resistance takes. Second, name it in neutral language: describe what you see, without blame. “We’ve gone back to the data three times. My sense is the conclusion itself is uncomfortable.”\n\nThird, be quiet. Let the client respond, however long the silence feels. Most people then say what is really bothering them.',
        'What comes up is often about control: “If this is true, my meeting is the problem.” Then recontract, as in Intake (Agreements with the sponsor): give the client real choices about how to test or introduce the change.\n\nDon’t take it personally. Resistance is aimed at the situation, not at you, even when it sounds like an attack on your method.',
        'Where people disagree: some find naming too blunt in hierarchical settings and first raise it alone, over coffee. Block would say a quiet one-to-one is still naming, as long as you describe the behaviour plainly.\n\nA common mistake is to answer the tenth request for data with the tenth analysis.\n\nA sharp question to ask yourself: “What is this person afraid of losing?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 6 at a food plant. Your data shows that most planning changes come from the sponsor’s own weekly production meeting: decisions there reshuffle the plan three days out. You presented it two weeks ago.\n\nSince then the sponsor has asked twice for more data, and last Friday he said: “Interesting, but impractical here. Our customers are different.” The team leads have stopped asking you about it.',
        ask: 'What would you do next?',
        reveal: 'Identify the form: more detail, then impracticality. The finding touches his own meeting, so control and face are at stake.\n\nAsk for half an hour alone. Name it neutrally: “This is the third time we’ve gone back to the data. My sense is the conclusion is uncomfortable, because it is about your meeting. Is that right?” Then be quiet.\n\nWhen he answers, give him control: “How would you want to test it? For example, freeze the plan two days out for four weeks, and you decide what counts as an exception.”',
      },
      said: 'What you hear in projects: “Interesting theory. But it won’t work here.”',
      recall: [
        {
          q: 'The sponsor keeps asking the same question however often you answer. Which three steps does Block give for dealing with resistance?',
          options: [
            'Explain again, add extra data, keep asking about the cause',
            'Identify the form, name it neutrally, then point out the cause yourself',
            'Ask for help, recontract, then restart the project',
            'Identify the form, name it neutrally, then be quiet',
          ],
          answer: 'Identify the form, name it neutrally, then be quiet',
          why: 'You don’t fight resistance with logic; you make it visible and let the client respond.',
        },
        {
          q: 'A manager keeps raising objections, even after you answer them one by one. How do you tell a genuine objection from resistance?',
          options: ['A genuine objection usually comes from a senior', 'A genuine objection goes away when you answer it', 'Resistance is usually loud and openly hostile', 'Resistance mostly shows at the start of a project'],
          answer: 'A genuine objection goes away when you answer it',
          why: 'Resistance returns in another form, however good your answer was.',
        },
        {
          q: 'The sponsor asks for the same data for the fourth time. Which sentence names the resistance in neutral language, without blame?',
          options: [
            '“You’re being defensive because it’s about your own meeting.”',
            '“With respect, the data is perfectly clear and you know it.”',
            '“We keep returning to the data. Is something else up?”',
            '“If you don’t accept this finding, the whole project will fail.”',
          ],
          answer: '“We keep returning to the data. Is something else up?”',
          why: 'It describes what is happening without blaming, and invites the real concern.',
        },
        {
          q: 'Which form of resistance sounds most like agreement, and only shows itself when the follow-up never happens?',
          options: ['Attack: open criticism of your method and your data', 'Moralising about how other people ought to behave', 'A flood of detail about how the process really works', 'Compliance: yes to everything, then nothing changes'],
          answer: 'Compliance: yes to everything, then nothing changes',
          why: 'It sounds like support, so you only notice it when nothing happens.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. For the third meeting running, the regional manager answers your proposal with: “Nice theory, but it won’t work here; every region is different.”',
        ask: 'What do you say?',
        model: '“This is the third time we land on ‘every region is different’. I don’t think the differences are the real issue. What worries you about trying it?” Then I stay quiet and let him answer, however long it takes.',
        rubric: ['Recognises the repeated objection as resistance', 'Names it in neutral, non-blaming words', 'Stays quiet and lets the client respond'],
        pushback: {
          lines: ['“Are you saying I’m being difficult?”', '“I’ve been doing this for twenty years. I know my regions.”'],
          model: '“No, I’m saying we keep stopping at the same point, and I’d like to understand why. You know your regions far better than I do. Which part of the proposal would hurt your region most?”',
          rubric: ['Doesn’t blame him or argue', 'Acknowledges his experience', 'Turns the objection into a concrete question'],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds why you don’t answer resistance with more analysis.',
      terms: [
        {
          term: 'Resistance',
          def: 'An emotional reaction to facing something difficult, often a fear of losing control (Block).',
        },
        {
          term: 'Genuine objection',
          def: 'A real concern that goes away once you answer it.',
        },
        {
          term: 'Neutral language',
          def: 'Describing what you see happening, without blame or interpretation.',
        },
        {
          term: 'Compliance',
          def: 'Agreeing to everything without acting on it; a form of resistance that looks like support.',
        },
      ],
    },
    {
      id: 'pm.consult.humble',
      gist: 'Many client problems are a mess, not a puzzle; build a personal level 2 relationship, ask humbly and take small adaptive moves.',
      title: 'Humble consulting: a Level 2 relationship',
      pre: [
        {
          q: 'In Schein’s terms, what is a Level 1 relationship?',
          options: ['A personal bond where you share private worries', 'A relationship where one side exploits the other', 'A role-based, transactional relation at a distance', 'A long-term retainer contract with a client'],
          answer: 'A role-based, transactional relation at a distance',
          why: 'Level 1 is the classic professional relationship: roles, a transaction and professional distance.',
        },
      ],
      teach: [
        'In Humble Consulting (2016) Schein argues that many client problems are messes, not puzzles: they keep changing, have many causes and no single fix. Expert diagnosis followed by prescription often fails there, because the situation shifts while you write your report.\n\nWhat helps instead is a different relationship, and small steps taken together.',
        'Schein describes levels of relationship. A Level 1 relationship is role-based and transactional, with professional distance: the classic consultant. A Level 2 relationship is personal: you see each other as whole people, so it is open and trusting.\n\nHe argues for building Level 2 from the very first contact, because clients then tell you sooner what is really going on. It ties to intimacy in the trust equation from The trusted advisor.',
        'How? Personization: show something of yourself and take an interest in the other person, not just in the role. And humble inquiry: asking questions you don’t know the answer to, out of real curiosity. Schein sums up the attitude as commitment to help, curiosity and caring.\n\nListening skills such as MORE PIES are in Intake (The first conversation); naive questions outside your field in Leading projects outside your field (Curious and humble).',
        'Instead of a full plan, Schein proposes adaptive moves: a small step you take together, after which you watch the effect and decide the next one. In a mess, consequences are hard to predict, so the step itself is the diagnosis.\n\nIt resembles the safe-to-fail probe in When you’re stuck (What kind of problem is this? Cynefin).',
        'The limits: the evidence is mostly case stories from Schein’s own practice. A Level 2 relationship takes time that purchasing may not pay for. And closeness can blur boundaries: it is harder to bring bad news to someone who feels like a friend.\n\nSo stay personal and independent at once. A sharp question after a first meeting: “What did I learn about this person, and not just about the problem?”',
      ],
      example: {
        kind: 'faded',
        text: 'The CEO of a plastics firm with 220 employees calls Vantage: “Our performance culture is broken. Can you design a KPI system for us?” A KPI is a key performance indicator. You have a first meeting of 45 minutes next week.\n\nFrom his tone you suspect the KPIs are not the real issue: two directors left this year, and the monthly figures are “discussed but never acted on”.',
        ask: 'How would you run the first meeting, Schein’s way?',
        reveal: 'Don’t pitch a KPI system. Start personal and curious: “What made you call now?” and “What have you tried so far?” Tell him briefly why you do this work. Listen more than you talk.\n\nYou will probably hear a mess: departing directors, figures nobody owns, a CEO carrying too much alone.\n\nPropose an adaptive move instead of a plan: “Let me join your next two monthly reviews as an observer, and we spend half an hour afterwards on what we both saw.” Decide the next step together after that.',
      },
      said: 'What you hear in projects: “I don’t need a chat. I need a plan.”',
      recall: [
        {
          q: 'Why does Schein argue for a Level 2 relationship from the first contact?',
          options: [
            'Clients then tell you sooner what is really going on',
            'The client then pays for the relationship rather than for the work',
            'The client then becomes dependent on your judgement sooner',
            'It lets you skip the diagnosis phase altogether',
          ],
          answer: 'Clients then tell you sooner what is really going on',
          why: 'In a personal, trusting relationship the real problem surfaces earlier.',
        },
        {
          q: 'A change is too messy to plan fully in advance. What is an adaptive move in that situation?',
          options: ['A full change plan adapted to the client’s budget', 'A sudden change of consultant halfway through the work', 'Adapting your slides to the client’s own house style', 'A small joint step whose effect you watch together'],
          answer: 'A small joint step whose effect you watch together',
          why: 'In a mess you can’t plan everything, so each step also teaches you what the next should be.',
        },
        {
          q: 'Your client calls his problem “complicated”. What makes it a mess rather than a puzzle?',
          options: ['It has one clear root cause that an expert can find and fix', 'It keeps changing, with many causes and no single fix', 'It involves more than three departments at the same time', 'It costs more than the client’s yearly budget'],
          answer: 'It keeps changing, with many causes and no single fix',
          why: 'A puzzle has an answer; a mess has only better and worse next steps.',
        },
        {
          q: 'You have built a personal Level 2 relationship with a client. What risk does that bring for you as an adviser?',
          options: [
            'The client then expects you to keep working for free',
            'You may no longer ask the client critical questions',
            'Closeness can make bad news harder to deliver',
            'According to Schein, that form is meant for therapists, not advisers',
          ],
          answer: 'Closeness can make bad news harder to deliver',
          why: 'Being personal must not cost you your independence.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. In your first meeting, the operations director cuts you off: “I don’t have time for getting to know each other. Send me your diagnosis and a plan.”',
        ask: 'What do you say?',
        model: '“Understood, your time is short. Then one question, so the diagnosis is about the right problem: what keeps you awake about this plant right now?” I listen, and then propose one small first step we take together, with a short look back after it.',
        rubric: ['Respects his time without giving up on the relationship', 'Asks one real, curious question', 'Proposes a small adaptive step instead of a full plan'],
        pushback: {
          lines: ['“That’s exactly the kind of soft question I don’t need.”', '“Other consultants come with a plan on day one.”'],
          model: '“Fair. A plan on day one is usually about the problem the consultant knows best. I’d rather start with yours. Give me two hours on the floor this week, and on Friday you get a page with what I saw and a first step.”',
          rubric: ['Stays calm and doesn’t over-explain', 'Explains briefly why a quick plan is risky', 'Offers a concrete, short next step'],
        },
      },
      sayIt: 'Explain to a junior consultant in 60 seconds what Schein means by a Level 2 relationship and why it helps.',
      terms: [
        {
          term: 'Mess',
          def: 'A changing problem with many causes and no single fix (Schein).',
        },
        {
          term: 'Level 1 relationship',
          def: 'A role-based, transactional relationship with professional distance (Schein).',
        },
        {
          term: 'Level 2 relationship',
          def: 'A personal, open and trusting relationship in which you see each other as whole people (Schein).',
        },
        {
          term: 'Personization',
          def: 'Showing something of yourself and taking an interest in the other person, not just the role.',
        },
        {
          term: 'Humble inquiry',
          def: 'Asking questions you don’t know the answer to, out of real curiosity.',
        },
        {
          term: 'Adaptive move',
          def: 'A small step taken together, after which you watch the effect and decide the next one.',
        },
      ],
    },
    {
      id: 'pm.consult.independence',
      gist: 'Your advice is only worth something if it is independent: disclose ties in writing, tell the sponsor bad news first, and keep client lessons confidential.',
      title: 'Independence and ethics',
      pre: [
        {
          q: 'A software vendor offers Vantage 10% of the licence value for every client you refer. What is the problem?',
          options: ['No problem, as long as the software really is the best fit', 'A problem once the client hears about the fee', 'Your advice is no longer independent, however it feels', 'It is legally forbidden for Dutch consultants'],
          answer: 'Your advice is no longer independent, however it feels',
          why: 'Money from a third party bends advice, and the client can no longer tell whether it has.',
        },
      ],
      teach: [
        'Your advice is only worth paying for if it is independent: no money from anyone but the client for the advice you give. A referral fee, money from a vendor for each client you send them, breaks that, because the client can no longer tell whether it bent you.\n\nIf you have a link with a vendor, a partner or a former employer, say so in writing before you advise. That disclosure costs nothing; being found out later costs you the client and your name.',
        'Telling the client what they don’t want to hear. Prepare it: facts first, then your conclusion, then what you recommend. Say it to the sponsor alone before any group.\n\nScript: “I have to tell you something you won’t like. The data shows the planning tool isn’t why cancellations are high; the materials process is. I’d rather tell you now than in front of the board.” Then stop and let them react.',
        'A conflict of interest, where your own gain could bend your advice, also comes in quieter forms. Working for two competing manufacturers on the same topic. Being hired to “confirm” a decision already taken. Advising on a follow-up project you would deliver yourself.\n\nThe test: would you be comfortable if the client read your reasoning and your invoice side by side? If not, disclose it or step back.',
        'Confidentiality: what you learn at one client stays there. Share lessons anonymously, never names, numbers or documents. Ask permission before using a client as a case, and show them the text.\n\nAt grid operators, expect rules on network data and security too; ask on day one what you may store and where. Personal data, the GDPR and where you may store files come in the next lesson, Client data and confidentiality.',
        'Professional bodies put this in writing: the Dutch association of management consultants (Ooa) has a code of conduct on independence and confidentiality, and large clients add their own rules to the contract.\n\nWhere practitioners differ: some refuse work for a client’s competitor for a year; others accept it with separate teams and clear walls.\n\nA sharp question to ask yourself: “Would I give the same advice if it earned me nothing?”',
      ],
      example: {
        kind: 'worked',
        text: 'A plant director hired Vantage to “roll out” a new shift pattern he has already announced. Your analysis shows it will cost about 6% of output on the bottleneck line, the line that limits the output of the whole plant, because the handovers between shifts fall in the busiest hour. He pays your invoice, and he has asked you to present “support for the plan” to the works council, the elected employee body, next week.\n\nWhat to do next. Don’t present something you don’t believe, and don’t ambush him either. Remember that the works council has a consent right on working-hours schemes (Article 27 of the Dutch Works Councils Act): if he goes ahead without its consent, the council can make the decision void by invoking that in writing (Article 27(5)). So a flawed plan sold as sound is a risk for him too.\n\nAsk for an hour alone with him this week. Show the data: the handover timing and the 6% loss. Then offer a way forward: move the handover by 45 minutes, or overlap the shifts on the bottleneck, and the pattern can still work.\n\nSay plainly: “I can present the plan with this change. I can’t present it as it stands and tell the works council it’s sound.” If he doesn’t accept that, it is better to lose this assignment than your name.\n\nHow to say a clear no and offer a trade is in Negotiating and holding your ground (Saying no and offering a trade).',
      },
      said: 'What you hear in projects: “We just need you to confirm what we’ve already decided.”',
      recall: [
        {
          q: 'When should you disclose a link with a vendor you might recommend?',
          options: ['In writing, before you advise', 'Once the client asks', 'After the client accepts the recommendation', 'Skip it, if the advice is sound anyway'],
          answer: 'In writing, before you advise',
          why: 'Disclosed early, it is a fact the client can weigh; found out later, it is a breach of trust.',
        },
        {
          q: 'You have bad news about progress for the client’s sponsor. Where do you say it first?',
          options: ['In the steering group, so everyone hears it', 'In the final report, where the facts sit together neatly', 'In private, before any group', 'Through the client’s project manager, who can pass it on'],
          answer: 'In private, before any group',
          why: 'It gives the sponsor room to react and to decide how to take it further, without losing face.',
        },
        {
          q: 'Which test helps you spot a conflict of interest?',
          options: [
            'Is it legal under Dutch law and within the contract terms?',
            'Do other consultancies in the market do the same?',
            'Has the sponsor agreed to it, either in writing or verbally?',
            'Could the client read your reasoning next to your invoice?',
          ],
          answer: 'Could the client read your reasoning next to your invoice?',
          why: 'It exposes any place where your income and your advice point in different directions.',
        },
        {
          q: 'You want to use a former client’s project as a case on your website. What do you do?',
          options: [
            'Use it, but leave out the numbers and names',
            'Ask permission and show them the text first',
            'Use it if the project is over a year old',
            'Use it as an anonymous example in a proposal, not on your website',
          ],
          answer: 'Ask permission and show them the text first',
          why: 'The story is partly theirs; permission keeps the relationship and the confidentiality intact.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The sponsor asks you to add a line to the final report saying the new contractor “performed well”. Your data shows the contractor caused about a third of the cancellations, though fewer since week 8.',
        ask: 'What do you say?',
        model: '“I understand why you’d like that line, and I don’t want to make things hard with the contractor. But the data shows they caused about a third of the cancellations, so I can’t write that. I can describe it factually and add what they have improved since week 8. Shall we look at the wording together?”',
        rubric: ['Declines to write something untrue', 'Shows the data and stays respectful', 'Offers an honest alternative wording'],
        pushback: {
          lines: [
            '“It’s one sentence. The contractor matters to us next year; I don’t want a fight.”',
            '“You’re being very rigid. Other firms understand how these things work.”',
          ],
          model: '“I understand the relationship matters, and I don’t want a fight either. I can’t write that they performed well, because our data says otherwise. I can describe it factually and add what has gone well since week 8. Then the report holds up, for you as well.”',
          rubric: ['Acknowledges the relationship and his concern', 'Holds firm on not writing what the data contradicts', 'Offers a factual alternative wording'],
        },
      },
      sayIt: 'Explain to a client in 60 seconds why you will sometimes tell them things they don’t want to hear, and why that is what they pay for.',
      terms: [
        {
          term: 'Independence',
          def: 'Being paid only by the client for your advice, with no interest in a particular answer.',
        },
        {
          term: 'Referral fee',
          def: 'Money from a vendor for each client you send to them; it makes your advice dependent.',
        },
        {
          term: 'Disclosure',
          def: 'Telling the client in writing, in advance, about any link that could affect your advice.',
        },
        {
          term: 'Conflict of interest',
          def: 'A situation where your own gain could bend the advice you give.',
        },
        {
          term: 'Confidentiality',
          def: 'Keeping what you learn at one client away from others: no names, numbers or documents.',
        },
      ],
    },
    {
      id: 'pm.consult.data',
      gist: 'Ask only for the client data your question needs, sign a processor agreement for personal data, and check whether the works council has a say.',
      title: 'Client data and confidentiality',
      pre: [
        {
          q: 'An operator’s stop times, linked to his name, are…',
          options: [
            'Machine data of the operator, so not sensitive under the GDPR',
            'Confidential once he asks for it',
            'Owned by the operator, who may release them himself',
            'Personal data, protected under the GDPR',
          ],
          answer: 'Personal data, protected under the GDPR',
          why: 'Anything about an identifiable person is personal data, also work data.',
        },
      ],
      teach: [
        'You handle a lot of client data: production figures, costs, customer names, and often personal data: anything about a person you can identify, such as an operator’s stop times, a planner’s output or someone’s absence.\n\nPersonal data falls under the GDPR, the European data protection regulation. It applies to work data too, not only to private details.',
        'When you process personal data on the client’s behalf, the client usually remains responsible and you act for him. The GDPR then requires a processor agreement (Article 28): what you may do with the data, how you protect it and when you delete it.\n\nMany clients also ask you to sign a non-disclosure agreement, NDA, on all their information. Read both before week 1, not after.',
        'Data minimisation: ask only for the data the question needs. To see whether changeovers cause the stops, you need stops per shift, not per named operator.\n\nWhere you need detail, pseudonymise: replace names with codes such as “operator A”. Store data where the agreement says, usually the client’s own systems, not your private laptop or a free cloud tool, and delete it at the end.',
        'Watch the works council too. A system that can monitor staff performance, or rules on processing staff data, may need its consent (Dutch Works Councils Act, Article 27(1) under k and l).\n\nSo before you build a performance dashboard per person, ask HR whether the works council needs to be involved. Grid operators add security rules for network data; ask on day one.',
        'When you share lessons later, anonymise properly: in a small sector “a cable maker in Twente” may identify the client. And don’t paste client data into a public AI tool unless the client has agreed.\n\nWhere people disagree: some clients want all data to stay on their premises; others accept a secure shared folder.\n\nA sharp question: “If this file leaked tomorrow, who would be harmed?”',
      ],
      example: {
        kind: 'worked',
        text: 'A food plant asks Vantage to analyse three months of stop logs “per operator, so we can see who is slow”. The file has names, shifts and every stop.\n\nThe names make this personal data, and a ranking per person looks like performance monitoring. You raise it before you start: “I’d like to sign a processor agreement, and I suggest we look at stops per shift and per cause first. If we need individual data later, we pseudonymise it and check with HR whether the works council has to be involved.”\n\nThe plant manager agrees. You work in the client’s own environment. The analysis shows that 70% of stop time falls around changeovers, a process issue, not a people issue. The question “who is slow” disappears, and so does the need for names.',
      },
      said: 'What you hear in projects: “Here’s the HR file with names. Just see what you can find.”',
      recall: [
        {
          q: 'You process staff data on the client’s behalf. What does the GDPR require between you and the client?',
          options: ['A non-compete clause in your contract', 'A processor agreement with the client', 'A permit from the data protection authority', 'Written consent from the employees'],
          answer: 'A processor agreement with the client',
          why: 'Article 28 GDPR requires an agreement on what the processor may do with the data and how it is protected.',
        },
        {
          q: 'What does data minimisation mean in practice?',
          options: ['Ask only for the data your question needs', 'Replace names with codes so nobody recognises the people', 'Delete all data the day the project starts', 'Keep only the data the client finds positive'],
          answer: 'Ask only for the data your question needs',
          why: 'Less personal data means less risk and fewer rules to meet.',
        },
        {
          q: 'A client wants a dashboard showing each operator’s performance by name. What do you check first?',
          options: ['Whether the data refreshes to the minute', 'Whether the operators like dashboards', 'Whether the works council has a consent right', 'Whether IT can host it on its own internal server'],
          answer: 'Whether the works council has a consent right',
          why: 'A system that can monitor staff performance may need the works council’s consent.',
        },
        {
          q: 'Where do you keep a client’s data during the project?',
          options: ['On your own laptop, so you can keep working offline', 'In a free cloud tool that is easy to share with the client', 'In an e-mail folder, sorted per client', 'Where agreed, such as on the client’s own systems'],
          answer: 'Where agreed, such as on the client’s own systems',
          why: 'The processor agreement or NDA sets where data may live; private tools are a common leak.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The plant manager hands you a USB stick: “This is the HR absence file, with names. See whether absence is behind the late orders.”',
        ask: 'What do you say?',
        model: '“Thanks, I’d like to look at it, but not with names. Can HR give me absence per team and per week? That answers the question. And let’s put a processor agreement in place before I take any staff data. I’ll work in your environment, not on a stick.”',
        rubric: ['Declines named data without refusing the question', 'Proposes aggregated or pseudonymised data via HR', 'Arranges a processor agreement and safe storage'],
        pushback: {
          lines: [
            '“It’s our data. I decide who sees it.”',
            '“That will take weeks with HR. I need the answer for Thursday.”',
          ],
          model: '“It is your data, and the rules on it are yours too. Team totals per week are a ten-minute query for HR; I’ll write the exact request for you today. If Thursday turns out tight, I’ll tell you on Wednesday what I can say with what I have.”',
          rubric: ['Acknowledges his ownership while holding to the rules', 'Makes the safe route quick and concrete', 'Commits to an honest update before his deadline'],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds why you want staff data per team rather than per name.',
      terms: [
        {
          term: 'Personal data',
          def: 'Any information about a person you can identify, including work data such as stop times.',
        },
        {
          term: 'GDPR',
          def: 'The European regulation on processing personal data.',
        },
        {
          term: 'Processor agreement',
          def: 'The agreement the GDPR requires when you process personal data on the client’s behalf.',
        },
        {
          term: 'Non-disclosure agreement',
          def: 'A contract in which you promise to keep the client’s information secret.',
        },
        {
          term: 'Data minimisation',
          def: 'Asking for and keeping only the data your question needs.',
        },
        {
          term: 'Pseudonymise',
          def: 'Replacing names with codes so people can’t be identified directly.',
        },
      ],
    },
    {
      id: 'pm.consult.dilemmas',
      gist: 'In an ethical dilemma two legitimate values clash: name it in one sentence, find at least three options and talk to a peer.',
      title: 'Ethical dilemmas mid-assignment',
      pre: [
        {
          q: 'What makes an ethical dilemma different from a plain wrong?',
          options: [
            'A dilemma is usually about money',
            'Two legitimate values clash, so no option is clean',
            'A dilemma mainly affects people outside the client organisation',
            'A plain wrong is what the law forbids',
          ],
          answer: 'Two legitimate values clash, so no option is clean',
          why: 'With a plain wrong you know what to do; with a dilemma every option costs something.',
        },
      ],
      teach: [
        'An ethical dilemma is a choice where two legitimate values clash: loyalty to the sponsor against honesty to the team, helping fast against staying independent. Rules rarely settle it, so you need a way to think it through.\n\nA plain wrong, such as falsifying data, is not a dilemma. You simply don’t do it, as in Independence and ethics.',
        'Four steps. Name the dilemma in one sentence. List who is affected: the sponsor, the staff, another client, you. Find at least three options, not just yes or no.\n\nThen test each option. Could I explain it to the person most affected? The newspaper test: would I be at ease reading it in the paper tomorrow? And the invoice test from Independence and ethics. Decide, and write down why.',
        'Common cases. The sponsor asks which team lead should go: you weren’t hired to assess individuals, so say so and describe what the roles need. A supplier you may recommend offers hospitality, such as match tickets or a dinner: decline while the advice is open.\n\nYou see a safety rule broken: that isn’t a dilemma. You stop it and report it.',
        'Quieter cases: a success fee that rewards a high savings figure you help calculate, covered in Value pricing and its critics; a competitor of your client asking for the same project; being asked to present a decision as more open than it is.\n\nIn each, disclose early and offer the client a real choice.',
        'Talk to a peer before you decide. Peer consultation, a structured talk with fellow consultants about a case, exposes blind spots and the stories we tell ourselves. Professional bodies such as the Ooa, the Dutch association of management consultants, promote it.\n\nWhere people disagree: some want detailed rules for every case; others say judgement can’t be written down.\n\nA sharp question: “Which option would I choose if everyone could watch?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 9 at a plastics plant. The plant director asks you over coffee: “Between us, which of my three team leaders should I keep after the reorganisation? You’ve seen them work.”\n\nThe team leaders have been open with you for two months, including about their doubts. Your contract is about changeover times, not about people. The director pays your invoice and could extend your assignment.',
        ask: 'What would you do?',
        reveal: 'Name the dilemma: loyalty to the director who hired you against the trust of the team leaders who opened up to you.\n\nOptions: refuse outright; give him your ranking in confidence; describe what the new roles need and what you saw in shared work, and tell the team leaders what you share; recommend a proper assessment through HR.\n\nTest: could you explain a secret ranking to the team leaders? No. Choose the third and fourth options together: “I wasn’t hired to judge people, and they spoke to me in trust. I can describe what the roles need and what worked on the floor, and suggest how HR can assess it fairly.”',
      },
      said: 'What you hear in projects: “Between us, who would you keep?”',
      recall: [
        {
          q: 'Midway through an assignment you must choose between two things that both matter. What is the first step?',
          options: ['Ask the sponsor which option he prefers', 'Choose the option that keeps the client', 'Say in one sentence which values clash', 'Look up whether the options are legal'],
          answer: 'Say in one sentence which values clash',
          why: 'Until you can say which values clash, you can’t weigh the options.',
        },
        {
          q: 'A vendor you might recommend offers you tickets for a sold-out match. What is the best reaction?',
          options: ['Decline, and say why given your advice', 'Accept, because refusing would offend the vendor', 'Accept, but pay for the tickets yourself later', 'Accept and tell the vendor it won’t influence your advice'],
          answer: 'Decline, and say why given your advice',
          why: 'While your advice is open, a gift from an interested party bends it, or looks as if it does.',
        },
        {
          q: 'Why talk to a peer before you decide on a dilemma?',
          options: ['A peer can take the decision off your hands', 'Then the client can no longer challenge your decision later', 'Then the peer shares responsibility for your decision', 'Saying it aloud exposes your own blind spots'],
          answer: 'Saying it aloud exposes your own blind spots',
          why: 'Explaining a case to a peer shows where you are rationalising.',
        },
        {
          q: 'During a line study you see operators bypassing a machine guard. Is this a dilemma?',
          options: ['Yes; weigh the sponsor’s interest against the operators’', 'No; safety comes first, so you stop it and report it', 'Yes; put the choice to the operators themselves', 'No; that is the client’s business, so you leave it to him'],
          answer: 'No; safety comes first, so you stop it and report it',
          why: 'Safety is not something you trade off; you act at once.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging manufacturer. The sponsor says: “I hear you’re also working for our biggest competitor. Whose side are you on?” You do have a small project there, on a different topic.',
        ask: 'What do you say?',
        model: '“Good that you ask me directly. Yes, I have a small project there, on maintenance, not on changeovers. Nothing from your plant goes there, and nothing from theirs comes here: no names, no numbers, no documents. I should have told you myself; I’ll put it in writing today. If it still bothers you, let’s talk about what would make it right.”',
        rubric: ['Answers honestly and directly', 'Explains how confidentiality is kept on both sides', 'Owns the late disclosure and offers to put it in writing'],
        pushback: {
          lines: ['“How do I know you won’t use what you learned here?”', '“I want you to drop the other client.”'],
          model: '“You can’t look inside my head, so I understand the doubt. What I can do is keep the topics strictly apart and agree that I won’t work on changeovers for them for a year. Dropping them mid-project would break my word to them; I’d rather keep my word to both.”',
          rubric: ['Acknowledges his doubt as reasonable', 'Offers a concrete safeguard', 'Declines the demand while explaining why'],
        },
      },
      sayIt: 'Explain to a junior colleague in 60 seconds how you think through an ethical dilemma on a project.',
      terms: [
        {
          term: 'Ethical dilemma',
          def: 'A choice where two legitimate values clash, so no option is clean.',
        },
        {
          term: 'Newspaper test',
          def: 'Asking whether you would be at ease reading your choice in the paper tomorrow.',
        },
        {
          term: 'Hospitality',
          def: 'Gifts, dinners or tickets from a party with an interest in your advice.',
        },
        {
          term: 'Peer consultation',
          def: 'A structured talk with fellow consultants about a case, to test your thinking.',
        },
      ],
    },
    {
      id: 'pm.consult.walkaway',
      gist: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.',
      title: 'Walking away, and the professional codes',
      pre: [
        {
          q: 'When is withdrawing from an assignment the right step?',
          options: ['When you are asked to stand behind something untrue', 'When the sponsor disagrees with a finding', 'When a more interesting assignment comes along', 'When the project falls one week behind plan'],
          answer: 'When you are asked to stand behind something untrue',
          why: 'Disagreement is normal; being asked to put your name to something false is the line.',
        },
      ],
      teach: [
        'Sometimes the right ethical choice is to end the assignment: withdrawal. Typical reasons: the client insists you misrepresent data, your report is used to justify a decision your evidence contradicts, or you can no longer add value.\n\nStopping a project for business reasons is in Close (Stopping early). This lesson is about you stepping out.',
        'Walking away is the last step, not the first. Raise it alone with the sponsor. Put your concern in writing, factually. Offer an alternative you can stand behind. Give a reasonable moment to decide.\n\nTalk to a peer before the final step. Most conflicts end earlier, because a clear, calm “I can’t sign this; I can sign that” is often enough.',
        'If you do withdraw, check the termination clause in your contract: the notice period and what is paid for work done. Hand over what you have, so the client loses nothing. Write a short, factual letter, without accusations.\n\nConfidentiality continues after you leave. No public fight, no stories at the next networking event.',
        'Professional codes help you hold the line. In the Netherlands the Ooa, the association of management consultants, has a code of conduct and a disciplinary procedure. It also offers the international Certified Management Consultant title, CMC, certified in the Netherlands by the body CIIO.\n\nMembership is voluntary: unlike lawyer or chartered accountant, management consultant is not a protected title. Check the current code on ooa.nl.',
        'Protect yourself too. Professional liability insurance covers claims for mistakes in your advice. A liability cap in your general terms limits what a client can claim, often to the fee of the assignment.\n\nWhere people disagree: some walk early to protect their name; others stay longer to limit the damage for the client.\n\nA sharp question: “What would I have to sign that I couldn’t defend?”',
      ],
      example: {
        kind: 'faded',
        text: 'Week 10 at a grid operator. Your diagnosis shows the field contractor causes about a third of the cancelled jobs. The sponsor wants to use your report to justify giving that same contractor all field planning. He asks you to drop that chapter: “Or I’ll find a consultant who is more flexible.”\n\nYour contract has a 30-day notice period and payment for days worked. Twelve of 20 days are done.',
        ask: 'What would you do?',
        reveal: 'First the steps: ask for an hour alone, show the data, offer a factual wording that also names the contractor’s recent improvement. Put your position in writing.\n\nIf he still insists: talk to a peer, then withdraw. A short letter: “I can’t deliver the report without this chapter.” Give notice under the contract, hand over the data and the analysis done, invoice the twelve days worked.\n\nAfterwards, keep everything confidential. Losing the last eight days of work costs less than a report with your name on it that you can’t defend.',
      },
      said: 'What you hear in projects: “If you won’t change it, I’ll find someone who will.”',
      recall: [
        {
          q: 'You are considering ending an assignment because the client keeps ignoring your advice. What usually comes first, before you withdraw?',
          options: ['A public statement explaining your reasons for leaving', 'A formal complaint to the Ooa about the client', 'Stopping the work at once, without warning them first', 'Raising it in private first, then in writing'],
          answer: 'Raising it in private first, then in writing',
          why: 'Most conflicts end once the issue is named clearly and an alternative is offered.',
        },
        {
          q: 'A client claims that in the Netherlands you can’t simply call yourself a management consultant. Is it a protected title?',
          options: ['Yes, like lawyer, under a dedicated law', 'Yes, but it applies to consultants holding the CMC title', 'No; codes such as the Ooa’s are voluntary', 'No, but you must show proof of consultant insurance'],
          answer: 'No; codes such as the Ooa’s are voluntary',
          why: 'Anyone may call himself a consultant; codes and the CMC title are opt-in.',
        },
        {
          q: 'You decide to end an assignment halfway. What protects the client most at that moment?',
          options: [
            'Keeping your analysis until the client has found a new adviser',
            'Handing over the work done, so nothing is lost',
            'A letter explaining what the client did wrong',
            'Finishing the report under your own name',
          ],
          answer: 'Handing over the work done, so nothing is lost',
          why: 'You leave the assignment, not the client’s interest.',
        },
        {
          q: 'After the work, a client claims €200,000 in damage because of an error in your analysis. What does a liability cap in your general terms do?',
          options: ['It limits what the client can claim from you', 'It caps the number of days you may bill the client', 'It sets the most the client must ever pay you', 'It also applies to damage caused by your gross negligence'],
          answer: 'It limits what the client can claim from you',
          why: 'It sets a ceiling on damages, often the fee of the assignment.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer. The sponsor says: “Either the chapter on the contractor goes, or I’ll find a consultant who’s more flexible.”',
        ask: 'What do you say?',
        model: '“I understand the pressure you’re under. I can’t deliver a report that leaves out what the data shows. I can word it factually and add what has improved since week 8. If that isn’t enough, I’ll hand over everything I’ve done so far and we end it properly under the contract. Can we look at the wording together first?”',
        rubric: ['Stays calm and acknowledges his pressure', 'States clearly what he won’t do and what he can do', 'Names an orderly exit without threatening'],
        pushback: {
          lines: [
            '“You’d really give up the rest of this assignment over one chapter?”',
            '“Nobody reads that chapter anyway. You’re making a big deal of nothing.”',
          ],
          model: '“I’d rather not, and I don’t think we need to. But if the report is used for a decision about that contractor, the chapter will be read, maybe by the people it’s about. Let me draft a factual version tonight, and you decide tomorrow.”',
          rubric: ['Confirms his position without drama', 'Shows why the chapter matters for the client too', 'Offers a concrete next step with a time'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds when a consultant should walk away from paid work, and how to do it properly.',
      terms: [
        {
          term: 'Withdrawal',
          def: 'Ending your part in an assignment because you can’t stand behind what is asked.',
        },
        {
          term: 'Termination clause',
          def: 'The part of a contract that sets the notice period and payment when it ends early.',
        },
        {
          term: 'Code of conduct',
          def: 'A professional body’s written rules on independence, confidentiality and integrity.',
        },
        {
          term: 'Certified Management Consultant',
          def: 'An international title, CMC, offered in the Netherlands through the Ooa and certified by CIIO.',
        },
        {
          term: 'Professional liability insurance',
          def: 'Insurance that covers claims for mistakes in your advice.',
        },
        {
          term: 'Liability cap',
          def: 'A limit in your general terms on what a client can claim, often the fee.',
        },
      ],
    },
    {
      id: 'pm.consult.account',
      gist: 'Growing a client means doing the work visibly well: follow up after 3 and 6 months, widen your contacts and name adjacent problems.',
      title: 'Growing an account',
      pre: [
        {
          q: 'Where does most of an established independent consultant’s new work come from?',
          options: ['Existing clients and people they refer you to', 'Cold outreach to companies they have not worked for', 'Your own website, where new clients find you themselves', 'LinkedIn posts and other social media content'],
          answer: 'Existing clients and people they refer you to',
          why: 'People hire who they have seen work, or who someone they trust has seen work.',
        },
      ],
      teach: [
        'An account is a client organisation you work with over time, across several projects and people. Growing it is not selling: it is doing the work so well, and so visibly, that the next problem comes to you.\n\nA second project at a client you know costs a few hours of conversation; a new client can take months of meetings and proposals. That is why most established consultants get most of their work from people who already know them.',
        'Do a follow-up after the project ends: a call at 3 months and a visit at 6. “How is the cancellation rate holding? Anything slipping?” No invoice, no pitch.\n\nIt protects the result, and it is often when clients mention the next problem: “Now that planning works, our warehouse is the mess.” You heard it first. The follow-up routine itself is in Close (Follow-up and the next project).',
        'That is an adjacent problem: close to the one you solved, and seen while doing the work, like the maintenance backlog (repairs still waiting) behind the line stops, or the poor data behind the planning issues. Adjacent problems are the honest route to more work.\n\nNote them, and raise them once, usually at close-out, the final meeting where you hand over the results: “Two things I saw outside our scope that you should know about.” Then let the client decide whether they want help, and from whom.',
        'Widen the relationships. If you only know the sponsor, the account ends when she changes jobs.\n\nBuild real contact with two or three others: the controller who checks the numbers, the line manager who owns the benefit, the IT lead. Not over lunches, but by being useful to them in the project.\n\nAnd when someone you worked with moves to another company, congratulate them; that is often where your next client comes from.',
        'The other source is a referral: a client who tells a colleague elsewhere “call her”. Referrals come from results people can repeat in one sentence, so give them that sentence: “cancellations from 14% to 9%”.\n\nWhat goes wrong: disappearing after the last invoice, or pitching at every meeting. Opinions differ on free follow-up; an hour is goodwill, a week is unpaid work.\n\nA sharp question at close-out: “Who else should hear about this result?”',
      ],
      example: {
        kind: 'worked',
        text: 'Vantage closed a successful project at a food producer in June: changeover times (the time to switch a line to the next product) down 40%. Since then, nothing. It is now October.\n\nYour sponsor, the operations manager, has just been promoted to plant director. During the project you noticed that their maintenance is mostly reactive, fixing things after they break: about 60% of maintenance hours go to breakdowns.\n\nWhat to do next. Congratulate her on the promotion, personally, and ask her for a coffee, not a meeting. Start with the old result: “How are the changeovers holding?” If they’ve slipped, offer an hour of help, free.\n\nThen, if the moment is right: “When we worked on the lines, I noticed about 60% of maintenance hours go to breakdowns. Is that on your list now?” Don’t bring a proposal.\n\nIf she is interested, suggest a short diagnostic, as last time. And get to know the new operations manager who took her old job.',
      },
      said: 'What you hear in projects: “Funny you should call. We were just talking about our warehouse.”',
      recall: [
        {
          q: 'When is the best moment to raise problems you saw outside your scope?',
          options: ['In the middle of the project, to grow it', 'Better not; raising them quickly looks like selling', 'At close-out, once; the client decides', 'In a separate sales meeting a few weeks later'],
          answer: 'At close-out, once; the client decides',
          why: 'Raised once at the right time, it is advice; pushed repeatedly, it is selling.',
        },
        {
          q: 'Why do you get in touch 3 and 6 months after a project?',
          options: [
            'To send an invoice for the extra support since then',
            'To secure the result; the next question often follows',
            'Because most consulting contracts prescribe it at that point',
            'To remind the client of other projects you could do',
          ],
          answer: 'To secure the result; the next question often follows',
          why: 'The check-in serves the client first; the next question tends to follow from it.',
        },
        {
          q: 'Your only contact at a client is the sponsor. What is the risk?',
          options: ['No risk; the sponsor is the one who decides anyway', 'The project costs more because she is busy', 'The client gets bored with the same face', 'The account ends when she leaves or changes role'],
          answer: 'The account ends when she leaves or changes role',
          why: 'A relationship that hangs on one person is only as stable as that person’s job.',
        },
        {
          q: 'What is an adjacent problem?',
          options: ['A problem near the one you solved, seen in the work', 'A problem you saw at the client’s competitor', 'Any new sales opportunity you spot at the client', 'A problem the client has already solved on its own'],
          answer: 'A problem near the one you solved, seen in the work',
          why: 'You have evidence for it and context the client trusts, so raising it is advice, not a pitch.',
        },
      ],
      situation: {
        scene: 'It is early December. You’re at a grid operator, closing a project that brought cancelled jobs down. The regional manager says: “Great work. We’ll be in touch if we need anything.”',
        ask: 'What do you say before you leave?',
        model: '“Thank you. I’d like to call you in three months to see how the cancellation figure is holding, no strings attached. And two things I noticed outside our scope: the hand-offs with the contractor and the quality of the outage data. Neither is urgent today, but they will limit what you get from this. Happy to talk them through whenever it suits you.”',
        rubric: ['Sets a concrete follow-up moment without a sales pitch', 'Names the adjacent problems once and briefly', 'Leaves the choice with the client'],
        pushback: {
          lines: [
            '“Honestly, we have no budget for anything new this year. So there’s nothing to talk about.”',
            '“I don’t like being sold to on the last day. Let’s keep it nice.”',
          ],
          model: '“Understood, and I’m not selling anything today. I’d just like to check in three months whether the cancellation figure holds. If it does, good. If it doesn’t, we talk about why. Can I put thirty minutes in your diary for early March?”',
          rubric: ['Acknowledges the budget and the wish not to be sold to', 'Makes clear his interest is in the result lasting', 'Proposes a specific, low-pressure follow-up with a date'],
        },
      },
      sayIt: 'Explain to a fellow freelancer in 60 seconds how you grow an account without selling.',
      terms: [
        {
          term: 'Account',
          def: 'A client organisation you work with over time, across several projects and people.',
        },
        {
          term: 'Follow-up',
          def: 'Unpaid contact after a project to check the result holds, without a pitch.',
        },
        {
          term: 'Adjacent problem',
          def: 'A problem close to the one you solved, which you saw while doing the work.',
        },
        {
          term: 'Close-out',
          def: 'The final meeting of a project, where results are handed over and next steps are named.',
        },
        {
          term: 'Referral',
          def: 'A client recommending you to someone else, often at another company.',
        },
      ],
    },
    {
      id: 'pm.consult.practice',
      gist: 'Build your practice on your real capacity, a narrow position, one-page cases and a network, and say no to the wrong work.',
      title: 'Building your own practice',
      pre: [
        {
          q: 'An independent consultant has about 200 working days a year after holidays and sickness. Roughly how many can he bill?',
          options: ['About 160 to 180', 'About 190 to 200', 'About 120 to 140', 'About 60 to 80'],
          answer: 'About 120 to 140',
          why: 'Selling, admin, writing and learning take 30–40% of the time, and nobody pays for those days.',
        },
      ],
      teach: [
        'Do the capacity maths first. About 200 working days remain after holidays, public holidays and sickness. Selling, admin, writing and learning take 30–40%. That leaves 120–140 billable days, the days a client pays for: a utilisation of 60–70%.\n\nAt €1,200 a day and 130 days, revenue is €156k before costs and tax. Plan on fewer in your first years, because you will sell more. It also means three or four clients at once, not eight.',
        'Positioning is a choice of who you are for: “I help grid operators and manufacturers turn their performance numbers into steering that management acts on.”\n\nNarrow feels risky, but a narrow position is easier to remember and to recommend. A plant director won’t remember “a consultant”; he remembers “the one who fixed our cancellation rate”. How a narrow position becomes a visible point of view is in Thought leadership, level 3 of this topic.',
        'A case history is your strongest material. One page each: the situation in numbers, what you did, the result in numbers, and a sentence from the client, with permission. “Cancellations from 14% to 9% in six months.”\n\nThree solid cases beat a website full of services. Collect the numbers and the permission at close-out; later is too late.',
        'Build the network on purpose: former colleagues, clients who moved on, two or three partners who refer work to you and you to them.\n\nThen watch your pipeline: the conversations and proposals that will become work. If your win rate, the share of proposals that become work, is one in three and you need six projects a year, you need about 18 proposals. Track it monthly; when it dips, the empty months come about a quarter later.',
        'Say no to the wrong work: outside your position, a sponsor who wants confirmation rather than change, or a price that only works if everything goes well. Script: “This isn’t where I’m strongest; I’d recommend someone who is.” A wrong project costs not just the days, but the case you could have built instead.\n\nA sharp question before you say yes: “Will this become a case I want to tell?”',
      ],
      example: {
        kind: 'worked',
        text: 'Your first year as Vantage. You have 60 billable days booked for the next six months, at two clients.\n\nA large engineering firm offers you 100 days of subcontract work, under their contract with the end client, at €850 a day, doing general project administration on an IT migration over the coming year. A grid operator you would love to work for is talking about a diagnostic in three months, perhaps 15 days at €1,200.\n\nHow to weigh it. Do the sums. The subcontract is €85,000 and fills your diary: steady income, but at €850, outside your position, and with almost no room left for the grid operator or for selling. With 60 days already booked, 100 more makes 160 within about a year, above the 120–140 you can really bill, with no time to build cases.\n\nOptions: negotiate it down, for example two days a week for four months, about 35 days or €29,750, which keeps room for the diagnostic and your network. Or decline and put the time into landing the grid operator.\n\nIf cash is tight, the partial deal is the honest middle. Either way, decide by your position, not only by the diary.',
      },
      said: 'What you hear in projects: “So what is it exactly that you do?”',
      recall: [
        {
          q: 'You bill 130 days a year at €1,200 a day. What is your yearly revenue, in thousands of euros?',
          number: 156,
          tolerance: 1,
          unit: 'k€',
          hint: 'Multiply billable days by the day rate, then express it in thousands.',
          why: '130 × €1,200 = €156,000, before costs and tax.',
        },
        {
          q: 'One in three of your proposals wins, and you need six projects a year. How many proposals do you need to write?',
          number: 18,
          tolerance: 1,
          unit: 'proposals',
          hint: 'Work out how many proposals one win takes, then scale up to the projects you need.',
          why: '6 projects × 3 proposals per win = 18.',
        },
        {
          q: 'What makes a case study strong?',
          options: [
            'A list of the services the practice offers',
            'Before and after in numbers, what you did, a client quote',
            'A detailed description of the process you ran for the client',
            'The client’s logo with a short word of praise underneath',
          ],
          answer: 'Before and after in numbers, what you did, a client quote',
          why: 'Numbers and a client’s own words are proof; a list of services is a claim.',
        },
        {
          q: 'Why choose a narrow position for a new practice?',
          options: ['It means fewer clients, so less work', 'It keeps any type of client and problem open to you', 'It lets you charge any price you like', 'It is easier to remember and to recommend'],
          answer: 'It is easier to remember and to recommend',
          why: 'Referrals depend on people knowing exactly when to think of you.',
        },
      ],
      situation: {
        scene: 'You’re at a networking event for manufacturers. A plant manager asks: “And what does Vantage do?”',
        ask: 'What do you say?',
        model: '“I help manufacturers and grid operators turn their performance numbers into steering. At a grid operator, for example, we brought cancelled jobs down from 14% to 9% in six months. What are you working on at your plant this year?” Then I listen, and if there’s a fit, I ask whether I may call him next week.',
        rubric: ['Positions Vantage in one sentence with a clear audience', 'Gives one concrete result with numbers', 'Turns quickly to the other person’s problem'],
        pushback: {
          lines: [
            '“Performance management, everybody says that. We had a big firm in last year and nothing changed.”',
            '“And how old are you? Why would I trust my plant to a small firm?”',
          ],
          model: '“Fair; plenty of projects leave nothing behind. We work on the floor with your own people, and we stay until your team runs its performance review without us. Pick one line where the numbers keep slipping; after half a day there I’ll tell you honestly whether we can help.”',
          rubric: ['Responds calmly to his scepticism', 'Says in plain, concrete words what Vantage does', 'Proposes a small, concrete next step'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds why a consultant with 130 billable days a year should still say no to work.',
      terms: [
        {
          term: 'Billable days',
          def: 'The days a client pays for, usually 120–140 a year for an independent.',
        },
        {
          term: 'Utilisation',
          def: 'Billable days as a share of available working days, often 60–70% for an independent.',
        },
        {
          term: 'Positioning',
          def: 'A clear choice of which clients and problems you are for.',
        },
        {
          term: 'Case history',
          def: 'A one-page story of a project with numbers before and after, used with permission.',
        },
        {
          term: 'Pipeline',
          def: 'The conversations and proposals that will become your work in the coming months.',
        },
        {
          term: 'Win rate',
          def: 'The share of your proposals that turn into work, such as one in three.',
        },
      ],
    },
    {
      id: 'pm.consult.thought',
      gist: 'Thought leadership is a clear point of view, built on your own anonymised cases and budgeted as time; measure it by conversations.',
      title: 'Thought leadership: known for a point of view',
      pre: [
        {
          q: 'What turns a post into thought leadership?',
          options: ['It gets many likes and shares in the first hour', 'It neatly sums up a popular book or a new trend', 'It is published on a well-known business site', 'It takes a position clients could dispute'],
          answer: 'It takes a position clients could dispute',
          why: 'A point of view is a claim; a summary of trends is not.',
        },
      ],
      teach: [
        'Thought leadership means sharing a clear, useful point of view on a problem your clients have, so they think of you before they need you. A point of view says something people could disagree with.\n\n“Performance management matters” is not one. “Most OEE dashboards fail because nobody owns the weekly conversation, not because of the data” is.',
        'Formats, from small to large: a short article once a month; a talk at a sector event; a breakfast session for clients; a small benchmark study, for example five questions to twenty planners on how they handle cancellations.\n\nMany advisers, following writers on professional firms such as David Maister, recommend generosity: give your ideas away. People hire you to apply them, not to hear them.',
        'Build every piece from your own cases, anonymised and with permission, as in Client data and confidentiality. With three cases, write about what you saw in those cases and where it might not hold. Don’t sell a grand theory.\n\nThat is also the difference with a case history, from Building your own practice: the case proves a result; thought leadership explains a pattern.',
        'It costs time. Writing and speaking come out of the 30–40% of non-billable time, alongside selling and admin. Budget it: two days a month is 24 days a year, roughly an eighth of your working days.\n\nMeasure conversations, not likes: clients who mention a piece, invitations to speak, calls that start with “I read your article”. It can take a year before that grows.',
        'Where people disagree: some say every independent needs a weekly online presence; others find one strong piece a quarter, shared personally with twenty clients, works better.\n\nCommon failures: recycled trends, posting about yourself instead of the client’s problem, and stopping after three months.\n\nA sharp question before you publish: “Would a plant manager forward this to a colleague?”',
      ],
      example: {
        kind: 'faded',
        text: 'Vantage, year 2. You have three solid cases: cancelled jobs at two grid operators, and changeovers at a food plant. Few people outside those clients know your name. A trade magazine for grid operators accepts guest articles, and there is a sector event in the spring.\n\nYou can spare about two days a month.',
        ask: 'What would you plan for the next six months?',
        reveal: 'Choose one point of view from your cases: “Cancelled jobs are a readiness problem, not a planning problem: the job is released before materials and permits are confirmed.”\n\nPlan: one article a month built on it, each with one anonymised example. A guest article in the magazine in month 3. Offer a 20-minute talk for the spring event. A small benchmark: five questions to ten planners at different grid operators, results shared with everyone who took part.\n\nMeasure conversations, not clicks: aim for three new talks with planning managers by month 6.',
      },
      said: 'What you hear in projects: “I read your piece on cancelled jobs. That’s exactly us.”',
      recall: [
        {
          q: 'You want to build thought leadership for your practice. Where should the stories and positions you share come from?',
          options: ['Popular management books, summarised in your words', 'Your own cases, anonymised and with permission', 'What large firms write in their own publications', 'A well-known model from a large firm, with your name on it'],
          answer: 'Your own cases, anonymised and with permission',
          why: 'Your own cases make the point of view credible and specific.',
        },
        {
          q: 'You spend 2 days a month on writing and speaking. What share of 200 working days a year is that, in percent?',
          number: 12,
          tolerance: 0.5,
          unit: '%',
          hint: 'First work out the days per year, then divide by the working days.',
          why: '2 × 12 = 24 days; 24 / 200 = 0.12, so 12%.',
        },
        {
          q: 'You write articles about your field for half a year. How do you best measure whether it works for your practice?',
          options: ['Conversations: mentions, invitations, calls', 'The number of new followers you gain per month', 'The number of likes and comments under your articles', 'The average reading time of visitors on your website'],
          answer: 'Conversations: mentions, invitations, calls',
          why: 'Work comes from conversations; likes and followers rarely turn into assignments.',
        },
        {
          q: 'With three cases behind you, what is a sound claim to write about?',
          options: ['A general theory of performance management', 'A claim about cases you have not yet done', 'What you saw in those cases, and its limits', 'A guarantee that your method works for others too'],
          answer: 'What you saw in those cases, and its limits',
          why: 'Claim no more than your evidence supports; it keeps you credible.',
        },
      ],
      situation: {
        scene: 'The editor of a trade magazine for manufacturers calls: “Could you write us a piece on the ten big Industry 4.0 trends?”',
        ask: 'What do you say?',
        model: '“Thanks for asking. Ten trends is a piece anyone could write. I’d rather write about one thing I’ve seen at three plants: why performance dashboards go unread, and what made the difference where they didn’t. It’s more specific, and your readers can use it on Monday. Would that work for you?”',
        rubric: ['Welcomes the invitation', 'Proposes a specific point of view from his own cases', 'Makes the value for the readers clear'],
        pushback: {
          lines: [
            '“Trend pieces get the most clicks. That’s what our readers want.”',
            '“You’re quite young to be telling plant managers what they do wrong.”',
          ],
          model: '“I understand clicks matter. Can I offer a title that has both: ‘The trend nobody talks about: dashboards nobody reads’? And I won’t tell them what they do wrong; I’ll show what I saw at three plants, with numbers, and let them judge.”',
          rubric: ['Takes the editor’s goal seriously', 'Finds a way to keep his point of view', 'Answers the doubt about his age with evidence, not defence'],
        },
      },
      sayIt: 'Explain to a fellow freelancer in 60 seconds the difference between posting and thought leadership.',
      terms: [
        {
          term: 'Thought leadership',
          def: 'Sharing a clear, useful point of view on a client problem, so clients think of you first.',
        },
        {
          term: 'Point of view',
          def: 'A claim about a problem that people could disagree with.',
        },
        {
          term: 'Benchmark study',
          def: 'A small survey that compares how several organisations handle the same issue.',
        },
        {
          term: 'Generosity',
          def: 'Giving your ideas away freely, because clients hire you to apply them.',
        },
      ],
    },
    {
      id: 'pm.consult.scale',
      gist: 'Work that becomes familiar drifts from brains to procedure work; leverage gives margin, but watch client concentration and false self-employment.',
      title: 'Beyond yourself: leverage and the rules for independents',
      pre: [
        {
          q: 'In Maister’s terms, a client buying a well-known, repeatable analysis is buying…',
          options: ['Brains work', 'Grey-hair work', 'Procedure work', 'Pro bono work'],
          answer: 'Procedure work',
          why: 'For known, repeatable work the client buys efficiency, not new thinking.',
        },
      ],
      teach: [
        'David Maister (Managing the Professional Service Firm, 1993) splits work into three kinds. Brains work: new, complex problems, high fees, few people. Grey-hair work: problems the client has seen elsewhere, so he pays for experience. Procedure work: known, repeatable problems where the client buys efficiency.\n\nAs a type of work becomes well known, it moves from brains towards procedure, and prices fall.',
        'Leverage is how much work you deliver through others: in large firms, the number of juniors per partner. Procedure work leverages well, brains work hardly.\n\nFor a one-person firm, leverage means associates, other independents who work under your contract; a packaged offer, such as a fixed three-week diagnostic; or tools that save hours. With an associate you might bill €1,150 a day, pay €900 and keep €250 for selling, quality and the risk you carry.',
        'Client concentration is the share of your revenue that comes from your biggest client. Many advisers use a rule of thumb that one client above about a third, certainly above half, is a risk: losing it hurts, and saying no to it gets hard, which costs independence.\n\nIt is a rule of thumb, not a law. Track it every quarter.',
        'In the Netherlands there is a second risk: false self-employment, working as an independent while the relationship looks like employment. Signals: long work for one client, under its direction, embedded in its team.\n\nThe tax authority resumed enforcing these rules (under the DBA Act) on 1 January 2025, with fines phased in, and many clients now limit how long they hire the same independent. Check the current rules with a tax adviser; they keep changing.',
        'The choice: stay solo with brains and grey-hair work at a high rate, or build a small firm with associates and procedure work at a lower rate and more volume. Both work; mixing them without choosing usually doesn’t.\n\nWhere people disagree: some say an independent should never take associates, because quality is your name; others see it as the only way to grow.\n\nA sharp question: “Which part of my work could someone else do just as well?”',
      ],
      example: {
        kind: 'faded',
        text: 'Vantage, year 3. Revenue is €170k, of which €95k comes from one grid operator, where you have worked four days a week in the planning team for 14 months. You have a desk there and join their stand-ups.\n\nA food producer wants a three-week diagnostic, but you have no room. The grid operator offers another year on the same terms.',
        ask: 'What would you weigh, and what would you do?',
        reveal: 'Concentration: €95k of €170k is about 56%, above half. Saying no to that client is now hard, and the pattern, long, four days, embedded, under their direction, is exactly what the false self-employment rules look at.\n\nOptions: reduce to two or three days with a clear deliverable rather than a seat in the team; hand the routine planning support, by now procedure work, to an associate under your contract; package the diagnostic so you can sell it to the food producer in the freed days.\n\nTalk to a tax adviser before you sign another year.',
      },
      said: 'What you hear in projects: “You’re practically part of the team. Why not just stay another year?”',
      recall: [
        {
          q: 'You bill an associate to a client at €1,150 a day and pay the associate €900 a day. Over 40 days, what margin do you keep, in euros?',
          number: 10000,
          tolerance: 1,
          unit: '€',
          hint: 'First work out the margin per day, then multiply it by the days.',
          why: '€1,150 − €900 = €250 a day; 40 × €250 = €10,000.',
        },
        {
          q: 'One client provides 60% of your revenue. Why is such high client concentration more than a revenue risk?',
          options: [
            'Other clients drop away because you have no time left for them',
            'Your clients notice that you value one client above them',
            'You get less insight into what other clients need',
            'It makes saying no to that client much harder',
          ],
          answer: 'It makes saying no to that client much harder',
          why: 'When one client pays most of your bills, your independence towards it shrinks.',
        },
        {
          q: 'Which pattern raises the risk of false self-employment for an independent in the Netherlands?',
          options: ['Working long for one client, under its direction', 'Three clients at once in different sectors', 'Pricing a project at a fixed fee', 'Using your own laptop and your own methods'],
          answer: 'Working long for one client, under its direction',
          why: 'Long, directed work embedded in one client looks like employment.',
        },
        {
          q: 'A type of work becomes better and better known in the market. What usually happens to that work and its prices?',
          options: ['It moves from procedure towards brains, and prices rise', 'It moves from brains towards procedure, and prices fall', 'It stays brains work for as long as clients pay', 'It then mainly stays with large firms'],
          answer: 'It moves from brains towards procedure, and prices fall',
          why: 'Known work can be repeated by more people, so clients pay for efficiency.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator. The planning manager says: “We’d like to extend you another year, four days a week. You’re basically part of the team now.”',
        ask: 'What do you say?',
        model: '“Thank you, that means a lot. I’d like to keep helping, but not as part of the team: that’s not good for you or for me. What if we agree on a clear result for the next six months, two days a week, and I bring in an associate for the routine planning support? Then your team builds its own capability as well.”',
        rubric: ['Thanks him and shows he wants to keep helping', 'Explains why being part of the team is a problem', 'Proposes a defined result, fewer days and an associate'],
        pushback: {
          lines: ['“We don’t want a stranger. We want you.”', '“Fewer days means we lose momentum. Why change what works?”'],
          model: '“I understand; trust takes time. I’d introduce the associate myself and stay responsible for the result. And what works now depends on me being here four days; I’d rather it worked without me. Let’s plan the next six months so your planners take over step by step.”',
          rubric: ['Acknowledges the value of the relationship', 'Keeps responsibility for quality', 'Links the change to the client’s own capability'],
        },
      },
      sayIt: 'Explain to a friend in 60 seconds why being too important to one client is a risk for an independent consultant.',
      terms: [
        {
          term: 'Brains work',
          def: 'New, complex problems where the client pays for fresh thinking (Maister).',
        },
        {
          term: 'Grey-hair work',
          def: 'Problems seen before elsewhere, where the client pays for experience (Maister).',
        },
        {
          term: 'Procedure work',
          def: 'Known, repeatable problems where the client buys efficiency (Maister).',
        },
        {
          term: 'Leverage',
          def: 'How much work you deliver through others, such as juniors or associates.',
        },
        {
          term: 'Client concentration',
          def: 'The share of your revenue that comes from your biggest client.',
        },
        {
          term: 'False self-employment',
          def: 'Working as an independent while the relationship looks like employment.',
        },
      ],
    },
  ],
};
