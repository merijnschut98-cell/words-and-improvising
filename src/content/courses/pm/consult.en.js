// pm.consult (EN): The consulting craft, as four topics of four levels: proposal and price, the trusted-advisor relationship, ethics and independence, and growing the client and your practice.
export default {
  lessons: [
    {
      id: 'pm.consult.proposal',
      gist: 'A proposal wins on its first page: start with the client\'s problem in their numbers, and offer two or three options.',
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
            'Think of a family doctor. You only trust them once they sum up your complaint well, before they prescribe anything. A proposal that opens with the client’s problem does the same: it shows you listened, before you say what you will do.',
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
            'A builder who first comes to look at your broken roof for a small fee names a price for the whole job only afterwards. That is fairer than naming an amount blind, for both sides. A diagnostic phase works the same way.',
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
            'Think of a salesperson who gets a share of what they sell. They earn more when the business earns more, but it is only fair if they can really influence that revenue. A value fee works like that: the reward follows the outcome.',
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
            'A builder who takes on a renovation for a fixed sum keeps a buffer for whatever turns up behind the wall. Without one, they pay for the surprise out of their own pocket. A risk margin is that buffer.',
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
            'People count on what worked last time. If the client gets something free once, they expect it again. A clear price in the moment prevents an argument afterwards.',
          ],
          simpler: [
            'In a building meeting the contractor says: an extra window is possible, it costs this, or we drop the dormer. They are friendly and clear at once. Extra work should go the same way: say yes, name the cost and leave the choice with the client.',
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
            'A discount with nothing in return tells the client there was air in your price. What they get once, they ask for again next time.',
          ],
          simpler: [
            'A market trader does not just hand out discounts. They say: take two and the price drops. That keeps their price credible, because the customer gives something back. A free discount teaches the buyer that the first price was only an opening bid.',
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
            'When the client names what the result is worth, the amount is their own estimate and not your demand. That makes a higher fee feel more reasonable.',
          ],
          simpler: [
            'A hairdresser first asks what you want: a quick trim or a colour treatment for a wedding. Only then do they name a price. Value works the same: first ask what the result means for the client, only then an amount.',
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
            'Someone who is paid partly on the outcome shows they believe in it and shares the risk. Without a measurement agreed in advance, the outcome becomes a source of dispute.',
          ],
          simpler: [
            'A football coach sometimes gets a base salary plus a bonus if the club wins the league. Coach and club share the risk. What counts as winning must be settled beforehand, or the quarrel starts after the season.',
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
            'When a club wins the league, the coach credits their tactics, the striker their goals and the keeper their saves. Everyone has a point, and nobody can prove their exact share. The same goes for a saved amount: who did it?',
            'A referee who earns part of their pay when the home team wins whistles differently. Even if they want to be fair, their interest weighs in. A consultant with a success fee on a figure they measure themselves is in the same position.',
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
          options: ['Your income then depends on a number you help measure', 'The client then may no longer check the result themselves', 'The client then pays far more than the work is really worth', 'It makes the proposal too long and complex for purchasing'],
          answer: 'Your income then depends on a number you help measure',
          why: 'When you gain from a higher savings figure, your analysis of that figure is no longer neutral.',
        },
        {
          q: 'In the value conversation, what do you agree with the client before you name a fee?',
          options: ['Your day rate, the number of days and travel costs', 'The objectives, how they are measured, and their worth', 'What the client paid consultants in the past', 'How the fee is invoiced and when it is paid'],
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
            'The client wants to pay for results instead of days',
            'With 20% at stake your own analysis of the saving is no longer neutral',
            'The client has a controller who measures the figures',
            'A success fee is not allowed in the Netherlands',
          ],
          answers: [
            'The film supplier changes the same figure, so attribution becomes a discussion',
            'With 20% at stake your own analysis of the saving is no longer neutral',
          ],
          why: 'The new film supplier and the summer volumes move the same figure, and a large share makes your analysis non-neutral. That the client wants to pay for results and has a controller are not objections.',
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
          def: 'The value the client gets divided by what they pay; Weiss aims for at least ten to one.',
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
            'Someone booking a trip counts the flight and the hotel. Then they add an amount for the unexpected, such as a missed train. A bid is built the same way: first what you know for sure, then a separate amount for what could go wrong.',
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
            'Risk belongs with whoever can do most about it. The client controls their own data, so it is fairer and cheaper if they carry that risk than if you cover it with a margin.',
          ],
          simpler: [
            'A courier says: I deliver tomorrow if someone is home. If nobody opens the door, you pay for the second trip. The risk sits with the person who knows whether they will be home. An assumption in a bid works the same way: what the client must arrange stays with the client.',
          ],
          ask: ['r1', 'r5'],
        },
        {
          id: 'terms',
          title: 'Terms that protect you',
          teach: [
            'Then the terms. A payment schedule, partly up front and partly per milestone (an agreed stage of the work), protects a one-person firm from months of unpaid work. Without agreement the statutory payment term between businesses is 30 days (article 6:119a of the Dutch Civil Code). Since 1 July 2022 (for contracts made before that, since 1 July 2023) a large company must pay a small supplier, such as a freelancer, within 30 days; a longer agreed term is void.\n\nAlso add a cancellation clause and a cap on what the client can claim from you after a mistake.',
          ],
          why: [
            'A one-person firm has little buffer, so every month of unpaid work squeezes the cash. Paying per milestone keeps the risk small for both sides.',
          ],
          simpler: [
            'A builder asks for an advance for materials and a second payment when the shell is done. Not because they distrust you, but because they would otherwise pre-finance for months. A payment schedule in a bid works the same way.',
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
            'Someone going to buy a second-hand car decides beforehand the most they will pay. Once they stand at the dealer, every extra amount looks small. A consultant’s floor is that same limit from the other side: a line drawn at home.',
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
            reveal: 'Expected days: 0.6 × 8 = 4.8 and 0.25 × 4 = 1, so about 6 days, € 7,200. The bid comes to around € 50,400.\n\nMove what you can: write “one data source per region, available in week 1” as an assumption, so merging becomes extra work. Or let the client do the merging themselves at a lower price.\n\nTerms: payment per region, for example 30/40/30%, not at the end. Offer as an option time and materials with a cap of € 52,000. Decide beforehand that you will not go below about € 46,000.',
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
      parts: [
        {
          id: 'equation',
          title: 'What trust is made of',
          teach: [
            'What is trust made of? The book The Trusted Advisor (2000) by Maister, Green and Galford offers a way of thinking, the trust equation: trust = (credibility + reliability + intimacy) divided by self-orientation.\n\nThe scores you put in are estimates. You use the formula to see which part is weak.',
            'Four words, four questions. Credibility: do you know what you are talking about? Reliability: do you do what you say? Intimacy: do they dare tell you what really worries them? Self-orientation: are you busy with them, or with yourself, your fee and looking clever?\n\nSelf-orientation is under the line. If it is large, it makes everything else small.',
          ],
          why: [
            'Trust is the feeling that someone means well by you and is able to deliver. That is why skill and deeds count, and self-interest acts as a brake.',
            'A divisor acts as a brake: even if the rest is high, the total gets small once self-orientation is large. A client who suspects your own interest comes first starts to doubt everything else you say.',
          ],
          simpler: [
            'Think of your car mechanic. You trust them when they know their trade, do what they promise and are honest about what is needed. But if you suspect they mainly want to sell extra parts, their skill suddenly stops counting.',
            'Think of a neighbour who keeps the key to your house. They know the house, gives the key back and listens to your worries. But if they keep talking about themselves and what they get out of it, those three things weigh far less.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'reliable',
          title: 'Reliable in small things',
          teach: [
            'You build reliability in small things, and early. Send the minutes the same day. Come with the numbers you promised. If you said Thursday, it is Thursday, or you call on Wednesday.\n\nClients judge this first, because they cannot yet judge your method. Ten small kept promises do more than one brilliant analysis.',
          ],
          why: [
            'A client cannot yet judge your analysis, but can see whether you promise and deliver. Every kept promise is a small proof, and proofs add up.',
          ],
          simpler: [
            'A new neighbour who brings your parcel at the agreed time every time wins your trust faster than a neighbour who gives one lovely gift. Small, repeated proofs weigh more than one big gesture.',
          ],
          ask: ['r5'],
        },
        {
          id: 'intimacy',
          title: 'Intimacy: what they confide',
          teach: [
            'Intimacy is the hardest and the most valuable. You notice it when the sponsor says: “Between us, I do not know whether my plant manager can handle this.”\n\nYou earn it by keeping things to yourself, by being honest about your own doubts, and by genuine interest in the person: “When would this be a good year for you?” Never use what they tell you against anyone.',
          ],
          why: [
            'People tell something vulnerable only to someone who will not use it against them. One repeated secret closes the door on everything else.',
          ],
          simpler: [
            'A hairdresser or a neighbour you can tell things because you know they stay there: that is intimacy. Whoever repeats a secret once hears nothing afterwards. Being able to talk safely is the core.',
          ],
          ask: ['r1'],
        },
        {
          id: 'self',
          title: 'Self-orientation and the remedy',
          teach: [
            'You see self-orientation in small things: steering every conversation to your next phase, talking about Vantage, wanting to be right, finishing their sentences. The remedy is easy to say and hard to do: listen longer, ask one more question, and sometimes advise less work than you could sell.\n\n“You do not need us for this part; your planner can do it.” That sentence pays itself back many times.',
            'The formula is a way of thinking, not a measurement. Use it to diagnose: if trust is low, ask which part is weak.\n\nWhat junior consultants get wrong most often: they invest in credibility, more slides and more analysis, while the client is waiting for reliability and a listening ear. A sharp question after a meeting: “Who talked the most, and about whose problem?”',
          ],
          why: [
            'The other person feels self-orientation when they notice the conversation is really about you. Someone thinking mainly of their next phase listens less, and the client hears it.',
            'You prefer to invest in what you already do well, such as analysis, because it feels safe. But extra analysis helps little when reliability or self-orientation is what holds trust back.',
          ],
          simpler: [
            'A salesperson who keeps pushing the most expensive model, even when you ask for something simple, you notice at once. A salesperson who says: you do not need to buy this, gets your trust. That second one is what builds trust.',
            'If a car will not start, you do not replace the nicest part but look for the broken link. The trust equation works the same: see which part is weak and invest there, not in what you already do well.',
          ],
          ask: ['r2'],
        },
        {
          id: 'case',
          title: 'A relationship that wobbles',
          example: {
            kind: 'worked',
            text: 'Six weeks into a project at a grid operator. Your analysis is strong. But the sponsor has cancelled two of your fortnightly meetings, and a team leader tells you she called your last report “a lot of slides”. Looking back, you sent 25-page presentations two days late, and in meetings you mostly presented.\n\nWhat you do now. Credibility is not the problem; reliability and intimacy are, and in those presentations sits self-orientation.\n\nChange the rhythm: a one-page update, the same day, every time. Ask for 30 minutes, not to present but to listen: “I have the feeling our updates are not helping you. What would be useful?” Then ask what is on her mind outside this project. Keep the next three promises small and on time. Ask her again in a month.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “He’s clever, but I’m never quite sure whose side he’s on.”',
      recall: [
        {
          q: 'An adviser scores high on credibility and reliability but lets it show that their own interest comes first. What happens to trust, according to the equation?',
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
          options: ['Passing it on to her manager so they can step in', 'Mentioning it to the plant manager so they can improve', 'Checking with the plant manager whether she is right', 'Keeping it to yourself; it only shapes your approach'],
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
        {
          q: 'Which part of the trust equation goes with which question?',
          kind: 'match',
          pairs: [
            ['Credibility', 'Do you know what you are talking about?'],
            ['Reliability', 'Do you do what you say?'],
            ['Intimacy', 'Do they dare tell you what worries them?'],
            ['Self-orientation', 'Are you busy with yourself instead of with them?'],
          ],
          why: 'Credibility is about knowing what you talk about, reliability about doing what you say, intimacy about daring to tell, and self-orientation about who is at the centre.',
        },
        {
          q: 'Which habits build reliability? Select all that apply.',
          kind: 'all',
          options: ['Send the minutes the same day', 'Deliver a brilliant 25-page analysis', 'Call on Wednesday if you will miss the number on Thursday', 'Show your knowledge in the presentation', 'Come with the numbers you promised'],
          answers: ['Send the minutes the same day', 'Call on Wednesday if you will miss the number on Thursday', 'Come with the numbers you promised'],
          why: 'Minutes the same day, the promised numbers and a call when you will miss a deadline are small promises kept. A brilliant analysis or showing your knowledge in every meeting builds credibility, not reliability.',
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
      parts: [
        {
          id: 'block',
          title: 'Block’s three roles',
          teach: [
            'Peter Block, author of Flawless Consulting, distinguishes three roles. In the expert role the client hands you the problem and you solve it. As a pair of hands you do what the client asks: they keep the direction, you supply capacity. In the collaborative role you solve it together: the client brings knowledge of their business, you bring the method, and you decide together.',
            'Every role has a price. The expert’s solution is often not owned by the client. A pair of hands becomes hired capacity with little influence. The collaborative role starts slower, because you involve people, but more stays when you leave. According to Block that role leaves the most behind.',
          ],
          why: [
            'People who work out the solution themselves feel they own it. The role decides who does the thinking, and so who makes sure it keeps working afterwards.',
            'What the client helped build, they can run and adjust it themselves after you leave. What was handed to them remains yours and disappears with you.',
          ],
          simpler: [
            'Think of a garden. A gardener can lay it out for you (expert), carry out your instructions (pair of hands) or design and plant it together with you (collaborating). The more you take part yourself, the better you know the garden.',
            'Someone who helped build a cabinet knows how it is made and can repair it later. A cabinet delivered ready-made you can only phone about. A solution the client builds with you stays with him.',
          ],
          ask: ['r0', 'r2', 'r4'],
        },
        {
          id: 'schein',
          title: 'How you help, according to Schein',
          teach: [
            'Edgar Schein (Helping, 2009) sees three ways of helping. The expert supplies information or a service. In the doctor role you make a diagnosis and prescribe something. As a process consultant you help the client see and solve the problem themselves.\n\nSchein advises starting as a process consultant: ask more than you tell, because at the start you do not yet know what is really wrong. The doctor risks a diagnosis the client does not accept.',
          ],
          why: [
            'Someone who gives a verdict early builds it on too little knowledge. And a diagnosis the client did not take part in feels imposed on him, so he resists it.',
          ],
          simpler: [
            'A good family doctor starts with questions: since when, where, what helps? Only once they have the picture do they prescribe. Someone who hands out a prescription at once often misses the real cause. A process consultant does in a company what that doctor does in their consulting room.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'offered',
          title: 'Which role are you offered?',
          teach: [
            'Listen for the role you are being offered. “Just tell us what to do” asks for the expert. “We are looking for someone to fill in the report” asks for a pair of hands. Say it aloud and agree the role: “I can do this for you, or we do it together. Together takes a bit more time from your people, and then they can run it when I am gone.”',
            'Where people differ: Block clearly chooses collaboration. Others find the expert role fine when the client lacks the knowledge and the time, as in a crisis. Most assignments mix roles over time.\n\nA common junior mistake: taking the pair-of-hands role to be liked, and then being surprised that nobody follows your advice. A sharp question: “Who owns this solution when I am gone?”',
          ],
          why: [
            'A client seldom says which role they want, but their sentences give it away. If you do not agree the role, you slide into the role they expect, and that is usually the one with the least influence.',
            'Someone taking the pair-of-hands role is in effect saying the client is right. A client follows the advice of someone they see as an equal or a specialist, not of a hired hand.',
          ],
          simpler: [
            'Someone who walks into a garage and says: replace the brakes gets exactly that. If they say: the car pulls to one side, what do you think?, they get an opinion. The sentence you open with decides which role the other expects of you.',
            'A stand-in who says yes to everything is treated as a stand-in. Someone who presents themselves as a partner is taken seriously. In consulting it is the same: the role you accept decides how much weight your words get.',
          ],
          ask: ['r5'],
        },
        {
          id: 'case',
          title: 'A dashboard request',
          example: {
            kind: 'worked',
            text: 'A plant manager at a metalworking company asks Vantage: “Just build us an OEE dashboard. Then we take over.” OEE (overall equipment effectiveness) is the share of planned time that a machine makes good pieces at full speed. On your first walk-round you see that nobody discusses the figures they already have.\n\nThis is a request for a pair of hands, for a problem a dashboard alone does not solve. You say so: “I can build the dashboard. My concern is that it ends up like the current reports: unread.”\n\nYou propose the collaborative role: two sessions in which you build the first version with the line 3 team leader, who then runs a weekly 15-minute meeting with it. You attend the first three. The price barely changes. The plant manager agrees, because the team leader can sustain it.',
          },
          ask: ['r6'],
        },
      ],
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
          options: ['Clients pay more for process consultation', 'Giving advice quickly comes across as arrogant', 'You get faster access to the client’s management that way', 'You don’t yet know what is really wrong'],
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
        {
          q: 'Which role goes with which description?',
          kind: 'match',
          pairs: [
            ['Expert role', 'The client hands you the problem and you solve it'],
            ['Pair of hands', 'You do what the client asks; he keeps the direction'],
            [
              'Collaborative role',
              'You solve it together: the client brings the business, you the method',
            ],
            ['Doctor role', 'You diagnose and prescribe'],
          ],
          why: 'The expert gets the problem and solves it, a pair of hands does what is asked, the collaborative role solves it together, and the doctor diagnoses and prescribes.',
        },
        {
          q: 'A director says: “We are looking for someone to fill in this report for us.” What is the best response?',
          kind: 'best',
          options: [
            'First ask who will continue with the report afterwards',
            'Fill in the report and deliver it as fast as possible',
            'Say you can also make the report together, so they can run it when you are gone',
            'Refuse, because filling in a report is not real consulting work',
          ],
          answer: 'Say you can also make the report together, so they can run it when you are gone',
          close: 'First ask who will continue with the report afterwards',
          why: 'You recognise the request for a pair of hands, say so aloud and offer to collaborate so they can run it themselves. Asking first who continues with the report helps, but does not yet name the role.',
        },
        {
          q: 'Which statements about the dashboard request are right? Select all that apply.',
          kind: 'all',
          options: [
            'The request is a request for a pair of hands',
            'The dashboard solves by itself the problem that nobody discusses the figures',
            'With the collaborative role the team leader can keep leading the weekly meeting',
            'The collaborative role makes the assignment much more expensive',
          ],
          answers: [
            'The request is a request for a pair of hands',
            'With the collaborative role the team leader can keep leading the weekly meeting',
          ],
          why: 'The request asks for a pair of hands, a dashboard alone does not fix the unread problem, and the collaborative role has the team leader lead the meeting. The price barely changes.',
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
          options: ['Resistance to what the outcome means for them', 'They have not yet read your earlier analysis', 'The data really is too thin to decide on', 'They find the way you present the data unclear'],
          answer: 'Resistance to what the outcome means for them',
          why: 'When answered questions keep returning, the issue is usually emotional, not factual.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'What resistance is',
          teach: [
            'Block sees resistance as a predictable, emotional reaction when a client has to face something difficult: fear of losing control or of looking vulnerable. It is not a logical objection, so more logic often makes it worse.\n\nA genuine objection disappears when you answer it. Resistance comes back in another form.',
          ],
          why: [
            'Resistance comes from a feeling of threat, not from a lack of information. You cannot argue a fear away: new facts only give the fear a new subject.',
          ],
          simpler: [
            'Someone afraid of the dentist does not ask for more information about drilling. They say: not right now, my diary is full. Answer the diary, and the next reason arrives. It is not about the reason but about the fear behind it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'forms',
          title: 'The forms of resistance',
          teach: [
            'Block names many forms. A flood of detail, or a request for yet more detail. Time: “not right now”. Impracticality: “that will not work here”. Silence. Moralising: “people should just do their jobs”. Pressing for solutions: “just tell us what to do”. Attack.\n\nOne of the hardest is compliance: saying yes to everything, and then nothing changes.',
          ],
          why: [
            'A fear looks for a way out that is socially acceptable. Detail, lack of time or “that will not work here” sound reasonable, but keep the change at a distance.',
          ],
          simpler: [
            'A child who does not want to go to bed asks for another glass of water, one more story, or says it is still light outside. Each request sounds reasonable, but they all do the same thing: postpone. Resistance also has many faces with one aim.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'steps',
          title: 'Three steps and silence',
          teach: [
            'Block’s three steps. One: recognise in your own head which form the resistance takes. Two: name it in neutral language: describe what you see, without blame. “We have gone back to the data three times. My feeling is that the conclusion itself is uncomfortable.”\n\nThree: be silent. Let the client respond, however long the silence feels. Often they then say what is really bothering them.',
            'What surfaces is often about control: “If this is right, my meeting is the problem.” Then give the client real choices in how they test or introduces the change, so they keep the direction.\n\nDo not take it personally. Resistance is aimed at the situation, not at you, even when it sounds like an attack on your method.',
          ],
          why: [
            'If you describe what you see without judgement, the other does not have to defend themselves. A silence leaves room to voice the discomfort themselves, and that brings relief.',
            'Fear of losing control eases when the client has something to choose again. Someone who may decide how the change goes feels less that something is being done to him.',
          ],
          simpler: [
            'When someone gets angry, “do not be like that” does not help. If you say calmly: you sound angry, do you want to tell me why?, and then wait, the story often comes out by itself. Naming without blame and then staying silent works that way.',
            'A patient afraid of a treatment dares to say yes more readily when they may choose between two ways. Someone who still has something to choose feels they keep control. That largely removes the fear of losing it.',
          ],
          ask: ['r0', 'r2'],
        },
        {
          id: 'case',
          title: 'A sponsor wanting more data',
          teach: [
            'Where people differ: some find naming too blunt in a hierarchical setting and raise it one-to-one first, over coffee. Block’s steps still work one-to-one: a quiet talk over coffee is also naming, as long as you simply describe the behaviour.\n\nA common mistake: delivering the tenth analysis in answer to the tenth request for data. A sharp question to yourself: “What is this person afraid of losing?”',
          ],
          why: [
            'It is not about the form but about the room the other gets to say what is going on. One-to-one that room is often larger, because nobody has to fear losing face.',
          ],
          simpler: [
            'A coach who keeps giving a new drill to a player afraid of the match solves nothing. The coach had better talk to the player on their own. The same with a client who keeps asking for data: look for what lies behind it, not for the next answer.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 6 at a food factory. Your data shows that most planning changes come from the sponsor’s own weekly production meeting: decisions there throw the schedule three days ahead. You presented it two weeks ago.\n\nSince then the sponsor has twice asked for more data, and last Friday he said: “Interesting, but not workable here. Our customers are different.” The team leaders no longer ask you about it.',
            ask: 'What would you do now?',
            reveal: 'Recognise the form: more detail, then impracticality. The finding touches his own meeting, so control and face are at stake.\n\nAsk for half an hour with him alone. Name it neutrally: “This is the third time we have gone back to the data. My feeling is that the conclusion is uncomfortable, because it is about your meeting. Is that right?” Then be silent.\n\nIf he answers, give him the direction: “How would you like to test it? For example freeze the schedule two days ahead for four weeks, and you decide what counts as an exception.”',
          },
          ask: ['r5'],
        },
      ],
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
        {
          q: 'Which form of resistance goes with which remark?',
          kind: 'match',
          pairs: [
            ['“Not right now”', 'Time'],
            ['“That will not work here”', 'Impracticality'],
            ['“Just tell us what to do”', 'Pressing for a solution'],
            ['Saying yes to everything, then doing nothing', 'Compliance'],
          ],
          why: '“Not right now” is time, “that will not work here” is impracticality, “just tell us what to do” is pressing for a solution, and saying yes without acting is compliance.',
        },
        {
          q: 'According to Block, which responses to resistance help? Select all that apply.',
          kind: 'all',
          options: [
            'Recognise which form it is',
            'Deliver another analysis to convince him',
            'Name it in neutral language and then stay silent',
            'Take it personally and defend your method',
            'Give the client real choices in how he introduces the change',
          ],
          answers: [
            'Recognise which form it is',
            'Name it in neutral language and then stay silent',
            'Give the client real choices in how he introduces the change',
          ],
          why: 'You recognise the form, name it neutrally and stay silent, and you give the client real choices. Delivering another analysis or taking it personally does not solve the resistance.',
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
      parts: [
        {
          id: 'mess',
          title: 'A mess is not a puzzle',
          teach: [
            'In Humble Consulting (2016) Schein writes that many client problems are a mess, not a puzzle. A puzzle has one solution that you can find. A mess keeps changing, has many causes and no ready-made solution. A diagnosis by the expert followed by a prescription then often fails: the situation shifts while you write your report.',
          ],
          why: [
            'In a puzzle the pieces stay where they are while you search. In a mess the situation reacts to every intervention and to time itself, so a snapshot ages quickly.',
          ],
          simpler: [
            'A jigsaw lies still while you search. A family arguing about money, school and work at once moves along with everything you say. A mess is like that family: you do not solve it in one go, you move along and see what happens.',
          ],
          ask: ['r2'],
        },
        {
          id: 'levels',
          title: 'Two levels of relationship',
          teach: [
            'Schein describes levels of relationships. A Level 1 relationship is role-bound and businesslike, with professional distance: the classic consultant. A Level 2 relationship is personal: you see each other as whole people and are open and trusting.\n\nHe argues for building Level 2 from the very first contact, because clients then tell you sooner what is really going on.',
          ],
          why: [
            'People speak openly to someone who sees them as a person, not as a role. What they then tell you is often exactly the piece that stays out of a businesslike conversation.',
          ],
          simpler: [
            'To the cashier you say nothing personal, to a good colleague you do. That is the difference between a businesslike and a personal relationship. What someone tells you depends on whether they see you as a person or as a function.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Humble asking and small steps',
          teach: [
            'How do you build a Level 2 relationship? Personization: show something of yourself and show interest in the other as a person, not only in their role. And humble inquiry: ask questions you do not know the answer to, out of real curiosity. Schein sums up the attitude as the wish to help, curiosity and care for the other.',
            'Instead of a complete plan Schein proposes the adaptive move: a small step you take together, after which you look at the effect and choose the next. In a mess consequences are hard to predict, so the step itself is the diagnosis.',
          ],
          why: [
            'A truly open question lets the other tell their own story instead of confirming yours. Interest in the person makes them feel safe enough to do so.',
            'In a mess you cannot calculate the effect of an intervention in advance. A small step costs little if it fails and yields a lot of information, so you learn faster than with a big plan.',
          ],
          simpler: [
            'Someone discovering a new village does not pick a route on the map but walks into a street and sees what is there. Then they pick the next street. That is an adaptive move: walking a bit together and looking, instead of planning everything in advance.',
            'A taster at the baker shows whether you like it before you order the whole cake. A small step is such a taster: little risk, much information. Afterwards you decide together whether and how to go on.',
          ],
          ask: ['r1', 'r4'],
        },
        {
          id: 'limits',
          title: 'The limits of Level 2',
          teach: [
            'The limits: the evidence consists mostly of case stories from Schein’s own practice. A Level 2 relationship takes time that purchasing may not pay for. And closeness can blur boundaries: bringing bad news is harder to someone who feels like a friend.\n\nSo stay personal and independent at the same time. A sharp question after a first conversation: “What did I learn about this person, and not only about the problem?”',
          ],
          why: [
            'The more you care about someone, the more it costs to disappoint them. So you unconsciously delay or soften bad news, which is exactly what an independent consultant must not do.',
          ],
          simpler: [
            'A doctor who is also a good friend finds it hard to give you a bad result. Closeness makes honesty harder. A consultant with a personal bond must therefore take extra care to stay independent.',
          ],
          example: {
            kind: 'faded',
            text: 'The director of a plastics company with 220 employees calls Vantage: “Our performance culture is broken. Can you design a KPI system for us?” A KPI is a key performance indicator: a number you use to track performance. Next week you have a first 45-minute conversation.\n\nFrom his tone you suspect that the KPIs are not the real problem: two directors left this year, and the monthly figures are “discussed but nothing ever happens with them”.',
            ask: 'How do you run the first conversation in Schein’s way?',
            reveal: 'Do not sell a KPI system. Start personal and curious: “Why are you calling just now?” and “What have you already tried?” Say briefly why you do this work. Listen more than you talk.\n\nYou will probably hear a mess: departed directors, figures nobody owns, a director who carries too much alone.\n\nPropose an adaptive move instead of a plan: “Let me attend your next two monthly meetings as an observer, and afterwards we talk for half an hour about what we both saw.” Then choose the next step together.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
            'The client will start to hold back what is really going on',
          ],
          answer: 'Closeness can make bad news harder to deliver',
          why: 'Being personal must not cost you your independence.',
        },
        {
          q: 'Which of Schein’s terms goes with which description?',
          kind: 'match',
          pairs: [
            [
              'Personization',
              'Showing something of yourself and seeing the other as a person',
            ],
            ['Humble inquiry', 'Asking questions you do not know the answer to'],
            ['Adaptive move', 'A small step together, then looking at the effect'],
            [
              'Mess',
              'A changing problem with many causes and no ready-made solution',
            ],
          ],
          why: 'Personization is seeing the other as a person, humble inquiry is asking out of real curiosity, the adaptive move is a small joint step and a mess is a changing problem without a ready-made solution.',
        },
        {
          q: 'In the first conversation with the director, which things follow Schein’s approach? Select all that apply.',
          kind: 'all',
          options: [
            'Ask why he is calling just now and what he has already tried',
            'Offer a KPI system straight away, because that is what he asked for',
            'Show something of yourself and show interest in him as a person',
            'Propose an adaptive move, such as attending two meetings',
          ],
          answers: [
            'Ask why he is calling just now and what he has already tried',
            'Show something of yourself and show interest in him as a person',
            'Propose an adaptive move, such as attending two meetings',
          ],
          why: 'You ask out of curiosity, show something of yourself and propose a small step. Selling a KPI system straight away follows the question literally and leaves the mess untouched.',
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
      parts: [
        {
          id: 'independent',
          title: 'Staying independent',
          teach: [
            'Your advice is only worth something if it is independent: for your advice you get money from nobody but the client. A referral fee is money from a supplier for every client you send them. It breaks your independence, because the client can no longer see whether it bent your advice.\n\nIf you have a tie to a supplier, a partner or a former employer, disclose it in writing before you advise. Disclosure up front costs nothing. Being caught later costs you the client and your name.',
          ],
          why: [
            'A client cannot look inside your head. Whether your advice is sound or bent by money they can only infer from what you tell him in advance, so trust depends on openness.',
          ],
          simpler: [
            'An estate agent who looks for a house for you but also gets a bonus from the seller can no longer advise purely. You do not know whether they recommend the house because it suits you or because it pays them. That is why such a tie must be on the table beforehand.',
          ],
          ask: ['r0'],
        },
        {
          id: 'badnews',
          title: 'Bad news first to the sponsor',
          teach: [
            'Telling the client what he does not want to hear: prepare it. First the facts, then your conclusion, then your advice. Say it first to the sponsor alone, before any group.\n\nThis is how: “I have to tell you something you will not like. The data shows the planning tool is not the reason for the many cancellations; the materials process is. I would rather tell you now than later with the board present.” Then stop and let him react.',
          ],
          why: [
            'Someone hearing bad news in front of a group has to save face and react at the same time. One-to-one they can first take it in, so they listen better and stays an ally.',
          ],
          simpler: [
            'A doctor gives a bad result in the consulting room, not in the waiting room. That way the patient can be shocked, ask questions and recover without others watching. Bad news for a sponsor needs the same protected space.',
          ],
          ask: ['r1'],
        },
        {
          id: 'conflict',
          title: 'Recognising conflicts of interest',
          teach: [
            'A conflict of interest is a situation in which your own gain can bend your advice. It also comes in quieter forms. Working for two competing manufacturers on the same subject. Being hired to “confirm” a decision already made. Advising on a follow-up project you would carry out yourself.\n\nThe test: would you be fine with the client putting your reasoning and your invoice side by side? If not, disclose it or step back.',
            'Professional bodies put this on paper. The Ooa, the Dutch professional association of organisation consultants, has a code of conduct on independence and confidentiality, and large clients put their own rules in the contract.\n\nWhere consultants differ: one will not work for a client’s competitor for a year; another does, with separate teams and clear walls. A sharp question: “Would I advise the same if it earned me nothing?”',
          ],
          why: [
            'Self-interest often works unconsciously: you believe you are being honest while your choices bend towards your own gain. That is why an outside test helps, such as laying your reasoning next to your invoice.',
            'A rule on paper works like an agreement you made beforehand with your profession. That makes it easier to say no under pressure, because it is not only your own choice.',
          ],
          simpler: [
            'A referee who happens to support one of the clubs can whistle ever so fairly, it still looks suspect. So they report it beforehand or leaves the match to someone else. A conflict of interest works like that: the appearance matters as much as the intention.',
            'A football association has rules about players betting, so that not every player has to decide for themselves where the line is. A code of conduct does that for consultants: it names beforehand what is not acceptable, so a no under pressure is easier.',
          ],
          ask: ['r2', 'r4'],
        },
        {
          id: 'secret',
          title: 'Confidentiality',
          teach: [
            'Confidentiality: what you learn at one client stays there. Share lessons anonymously, never names, figures or documents. Ask permission before you use a client as a case, and let them see the text.\n\nGrid operators also have rules for grid data and security; ask on day one what you may store where.',
          ],
          why: [
            'Clients only share sensitive information with someone they expect not to pass it on. One leak at one client makes the next client hold back, even if it concerns a different company.',
          ],
          simpler: [
            'A hairdresser hears a lot, and does not tell the next customer what the last one said. If they did, nobody would tell them anything any more. A consultant is in the same position: what they hear at one client does not go to another.',
          ],
          example: {
            kind: 'worked',
            text: 'A plant director has hired Vantage to “roll out” a new shift schedule he has already announced. Your analysis shows it costs about 6% output on the bottleneck line, the line that limits the output of the whole factory, because the handovers between shifts fall in the busiest hour. He pays your invoice, and he has asked you to present “support for the plan” to the works council (the body elected by employees) next week.\n\nWhat you do now. Present nothing you do not believe in yourself, and do not ambush him either. The works council must agree to a new working-hours arrangement. If he introduces it without that agreement, the decision can be annulled. A flawed plan sold as sound is therefore a risk for him too.\n\nAsk for an hour alone with him this week. Show the data: the timing of the handover and the 6% loss. Then offer a way out: move the handover 45 minutes, or let the shifts overlap on the bottleneck, and the schedule can still work.\n\nSimply say: “I can present the plan with this change. I cannot present it as it is and tell the works council it is sound.” If he does not accept that, you had better lose this assignment than your name.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
        {
          q: 'Which situations are a conflict of interest? Select all that apply.',
          kind: 'all',
          options: [
            'Working for two competing manufacturers on the same subject',
            'Charging a fixed fee for your advice',
            'Being hired to confirm a decision already made',
            'Advising a client in a sector you know a lot about',
            'Advising on a follow-up project you would carry out yourself',
          ],
          answers: [
            'Working for two competing manufacturers on the same subject',
            'Being hired to confirm a decision already made',
            'Advising on a follow-up project you would carry out yourself',
          ],
          why: 'Working for two competitors on the same subject, being hired to confirm a decision and advising on a project you carry out yourself all bend your advice. A fixed fee or a client in their own sector do not.',
        },
        {
          q: 'Put the steps with the plant director in the order in which you take them.',
          kind: 'order',
          items: ['Ask for an hour alone with him', 'Show the data: timing of the handover and the loss', 'Offer a way out, such as moving the handover', 'Say what you can and cannot present'],
          why: 'First a one-to-one conversation, then show the data, then offer a way out, and finally say what you can and cannot present.',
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
      parts: [
        {
          id: 'personal',
          title: 'Personal data and the GDPR',
          teach: [
            'You work with a lot of client data: production figures, costs, customer names and often personal data. That is anything about a person you can identify, such as an operator’s stop times, a planner’s output or someone’s sickness absence.\n\nPersonal data falls under the GDPR, the General Data Protection Regulation (AVG in Dutch). It applies to work data too, not just to private matters.',
            'If you process personal data on behalf of the client, the client usually stays responsible and you work for them. The GDPR then requires a processor agreement: what you may do with the data, how you protect it and when you delete it.\n\nMany clients also ask you to sign a non-disclosure agreement (NDA) covering all their information. Read both before week 1, not after.',
          ],
          why: [
            'A person deserves protection because data about them can harm them: a low score can affect their job. That is why everything traceable to them counts, even if it consists only of work figures.',
            'The client decides why and how the data is used, so they stay responsible. When you work on their behalf, they must be able to show you handle it with care, and you record that in an agreement.',
          ],
          simpler: [
            'A photo of a queue is not sensitive, but a photo in which you recognise someone you know is. It is about recognisability. Stop times without a name say nothing about a person, stop times with a name do, and the stricter rules then apply.',
            'A plumber in your house works under your rules: they may not rummage in your drawers and must return the key. A processor agreement fixes that for data: what you may do with it, how you keep it and when you hand it back.',
          ],
          ask: ['r0', 'r4'],
        },
        {
          id: 'minimum',
          title: 'Ask for less data',
          teach: [
            'Data minimisation: ask only for the data your question needs. To see whether changeovers cause the stops, you need stops per shift, not per named operator.\n\nIf you do need detail, pseudonymise: replace names with codes such as “operator A”. Keep data where the agreement says, usually in the client’s systems, not on your own laptop or in a free cloud tool, and delete it at the end.',
          ],
          why: [
            'Data you do not have cannot leak or be misused. A code instead of a name still lets you see patterns, while the person is not directly recognisable.',
          ],
          simpler: [
            'Someone delivering a parcel does not need to know what is inside, only the address. In the same way you ask only for the data your question needs. What you do not have you cannot lose, and that protects the client and the people in the data.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'works',
          title: 'The works council and security',
          teach: [
            'Also watch the works council, the elected representation of employees. A system that can track employee performance, or an arrangement for processing personnel data, may need the council’s consent.\n\nSo ask HR, before you build a performance dashboard per person, whether the council has to be involved. Grid operators also have security rules for grid data; ask on day one.',
          ],
          why: [
            'A system that tracks employees changes the balance of power on the shop floor. That is why the law wants their representatives to co-decide before it is introduced.',
          ],
          simpler: [
            'If a shop wants to hang cameras above the tills, it first discusses it with the staff, because it affects their work. A dashboard with scores per employee works the same: talk to their representatives before you build.',
          ],
          ask: ['r2'],
        },
        {
          id: 'share',
          title: 'What you share later',
          teach: [
            'If you share lessons later, anonymise well: in a small sector “a cable maker in Twente” can already give the client away. And do not paste client data into a public AI tool unless the client has agreed.\n\nWhere people differ: some clients want all data to stay in house; others accept a secure shared folder. A sharp question: “If this file leaks tomorrow, who gets harmed?”',
          ],
          why: [
            'A description is already recognisable if only a few companies match it. A public AI tool keeps what you enter in a place the client does not control, so control is gone.',
          ],
          simpler: [
            'In a small village everybody knows who “the baker with the red car” is, even without a name. A description that is too precise gives away a client in a small sector. And pasting something into a public tool is like leaving a letter lying in the street.',
          ],
          example: {
            kind: 'worked',
            text: 'A food factory asks Vantage to analyse three months of stop logs “per operator, so we see who is slow”. The file contains names, shifts and every stop.\n\nThe names make this personal data, and a ranking per person looks like tracking performance. You raise it before you start: “I would like to sign a processor agreement, and I suggest we first look at stops per shift and per cause. If we later do need individual data, we pseudonymise it and check with HR whether the works council has to be involved.”\n\nThe plant manager agrees. You work in the client’s own environment. The analysis shows that 70% of the stop time is around changeovers, a process problem, not a people problem. The question “who is slow” disappears, and with it the need for names.',
          },
          ask: ['r5'],
        },
      ],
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
          options: ['Ask only for the data your question needs', 'Replace names with codes so nobody recognises the people', 'Ask for all available data, so nothing is missing later', 'Keep the data as long as possible, for later projects'],
          answer: 'Ask only for the data your question needs',
          why: 'Less personal data means less risk and fewer rules to meet.',
        },
        {
          q: 'A client wants a dashboard showing each operator’s performance by name. What do you check first?',
          options: ['Whether the data refreshes to the minute', 'Whether the dashboard shows enough detail per shift', 'Whether the works council has a consent right', 'Whether IT can host it on its own internal server'],
          answer: 'Whether the works council has a consent right',
          why: 'A system that can monitor staff performance may need the works council’s consent.',
        },
        {
          q: 'Where do you keep a client’s data during the project?',
          options: ['On your own laptop, so you can keep working offline', 'In a free cloud tool that is easy to share with the client', 'In an e-mail folder, sorted per client', 'Where agreed, such as on the client’s own systems'],
          answer: 'Where agreed, such as on the client’s own systems',
          why: 'The processor agreement or NDA sets where data may live; private tools are a common leak.',
        },
        {
          q: 'Which term goes with which description?',
          kind: 'match',
          pairs: [
            ['Personal data', 'Anything about a person you can identify'],
            ['GDPR', 'The European privacy law, also for work data'],
            ['Processor agreement', 'Sets out what you may do with the client’s data'],
            ['Non-disclosure agreement', 'You sign that you keep all the client’s information secret'],
          ],
          why: 'Personal data is identifiable data about a person, the GDPR is the privacy law, the processor agreement sets what you may do with the data, and an NDA keeps information secret.',
        },
        {
          q: 'Which things does the consultant do well in the stop-log example? Select all that apply.',
          kind: 'all',
          options: ['Sign a processor agreement beforehand', 'Build a ranking per named operator', 'Work in the client’s own environment', 'Take the file on your own laptop'],
          answers: ['Sign a processor agreement beforehand', 'Work in the client’s own environment'],
          why: 'A processor agreement beforehand, looking first per shift and working in the client’s environment limit the data and the risk. Building a ranking per person does not answer the question any better.',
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
      parts: [
        {
          id: 'what',
          title: 'What a dilemma is',
          teach: [
            'An ethical dilemma is a choice in which two legitimate values collide: loyalty to the sponsor against honesty towards the team, helping fast against staying independent. No option is clean. Rules seldom settle it, so you need a way to think it through.\n\nSomething that is simply wrong, such as falsifying data, is not a dilemma. You just do not do it.',
          ],
          why: [
            'In a dilemma every choice gains something and costs something, because both values are justified. That is why a rule does not settle it: you must choose which loss you can best defend.',
          ],
          simpler: [
            'You promised a friend to help with a move and your child falls ill that day. Both duties are justified, and choosing one costs you something with the other. Such a choice is a dilemma. Taking money from the till is not: you simply do not do it.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Four steps to think it through',
          teach: [
            'Four steps. Name the dilemma in one sentence. List who is affected: the sponsor, the employees, another client, you. Look for at least three options, not just yes or no.\n\nThen test each option. Can I explain it to the person hit hardest? The newspaper test: could I calmly read it in tomorrow’s paper? And the invoice test: can the client lay my reasoning next to my invoice? Decide, and write down why.',
          ],
          why: [
            'Under pressure you see only two ways out, yes or no. One sentence forces you to be precise, and a list of those affected shows whom you forget. Three options break the either-or open.',
          ],
          simpler: [
            'Someone facing a difficult choice writes on a sheet: what is the problem, who does it affect, what can I do? On paper you see more options than in your head. Then you ask: can I explain this to whoever is hit hardest? That question is the test.',
          ],
          ask: ['r0', 'r5'],
        },
        {
          id: 'cases',
          title: 'Common cases',
          teach: [
            'The sponsor asks which team leader should go: you were not hired to assess people, so say so and describe what the roles demand. A supplier you might recommend offers hospitality, such as tickets for a match or a dinner: decline them while the advice is running.\n\nYou see a safety rule being broken: that is not a dilemma. You step in and report it.',
            'Quieter cases: a success fee that rewards a high savings figure you help calculate yourself; a competitor of your client who wants the same project; being asked to present a decision as more open than it is.\n\nIn any case, raise it early and give the client a real choice.',
          ],
          why: [
            'A gift creates a feeling of obligation, even when you do not want it. That works unconsciously, so the only safe time to accept anything is after your advice has ended.',
            'Quiet cases only become a problem when they surface later. Raising them early gives the client the chance to decide with you, instead of discovering afterwards that you kept something quiet.',
          ],
          simpler: [
            'A teacher who accepts a present from a pupil just before the grade is no longer unbiased, even if they say they are. So they decline or waits until after the assessment. A consultant does the same with tickets or a dinner.',
            'A quiet mistake in your accounts gets bigger if you hide it and smaller if you report it at once. Interests work the same: name them early and the client decides along. Whoever waits lets the client find out afterwards that there was something.',
          ],
          ask: ['r1', 'r3'],
        },
        {
          id: 'peer',
          title: 'Talk to a peer',
          teach: [
            'Talk to a peer before you decide. Peer consultation is a structured conversation with fellow consultants about a case. It exposes blind spots and the stories we tell ourselves. Professional bodies such as the Ooa, the Dutch professional association of organisation consultants, encourage it.\n\nWhere people differ: one wants detailed rules for every case; another says judgement does not fit on paper. A sharp question: “Which option would I choose if everyone could watch?”',
          ],
          why: [
            'Explaining aloud forces you to put your reasoning in order, and another person sees what your own interest hides from you. Your own story always sounds more reasonable from the inside than from the outside.',
          ],
          simpler: [
            'Someone writing a text no longer sees their own mistakes and has someone else read it. That person sees at once what you skim over. A colleague on an ethical choice does the same: they see the gap in your reasoning that you no longer see yourself.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 9 at a plastics factory. The plant director asks you over coffee: “Between us, which of my three team leaders should I keep after the reorganisation? You have seen them work.”\n\nThe team leaders have been open with you for two months, also about their doubts. Your assignment is about changeover times, not about people. The director pays your invoice and could extend your assignment.',
            ask: 'What would you do?',
            reveal: 'Name the dilemma: loyalty to the director who hired you against the trust of the team leaders who opened up to you.\n\nOptions: refuse flatly; give him your ranking in confidence; describe what the new roles demand and what you saw in the joint work, and tell the team leaders what you share; recommend a proper assessment through HR.\n\nTest: could you explain a secret ranking to the team leaders? No. Choose the third and fourth options together: “I was not hired to assess people, and they spoke to me in confidence. I can describe what the roles demand and what worked on the floor, and suggest how HR can assess fairly.”',
          },
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “Between us, who would you keep?”',
      recall: [
        {
          q: 'Midway through an assignment you must choose between two things that both matter. What is the first step?',
          options: ['Ask the sponsor which option they prefer', 'Choose the option that keeps the client', 'Say in one sentence which values clash', 'Look up whether the options are legal'],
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
        {
          q: 'Which situations are a real dilemma, with two good values colliding? Select all that apply.',
          kind: 'all',
          options: ['Loyalty to the sponsor against honesty towards the team', 'Falsifying data to keep the sponsor happy', 'Helping fast against staying independent', 'Hiding a mistake in your own calculations'],
          answers: ['Loyalty to the sponsor against honesty towards the team', 'Helping fast against staying independent'],
          why: 'Loyalty against honesty and helping fast against staying independent are dilemmas. Falsifying data or hiding a mistake is simply wrong, so not a dilemma.',
        },
        {
          q: 'Put the four steps for an ethical dilemma in the right order.',
          kind: 'order',
          items: ['Name the dilemma in one sentence', 'List who is affected', 'Look for at least three options', 'Test each option and decide, with the reason written down'],
          why: 'First name the dilemma in one sentence, then list who is affected, then look for at least three options, and then test each option and decide.',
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
      parts: [
        {
          id: 'when',
          title: 'When you withdraw',
          teach: [
            'Sometimes the right ethical choice is to end the assignment: withdrawal. Typical reasons: the client keeps demanding that you misrepresent data, your report is used to justify a decision your evidence contradicts, or you can no longer add value.\n\nStopping a project for business reasons is something else. Here it is about you stepping out.',
          ],
          why: [
            'Your name and your judgement are what a client buys. If you have to vouch for something that is not true, you damage that for all clients, and leaving costs less than staying.',
          ],
          simpler: [
            'An accountant who must sign annual accounts that are not right refuses. Their signature is their worth. A consultant puts their name under a report. If they have to defend something the data contradicts, they would rather step out of the assignment.',
          ],
          ask: ['r4'],
        },
        {
          id: 'steps',
          title: 'Withdrawing is the last step',
          teach: [
            'Withdrawing is the last step, not the first. First raise it one-to-one with the sponsor. Put your concern in writing, factually. Offer an alternative you can stand behind. Give a reasonable moment to decide.\n\nTalk to a peer before the last step. Most conflicts end earlier, because a clear, calm “I cannot sign this; I can sign that” is often enough.',
          ],
          why: [
            'A sponsor given a way out one-to-one does not have to lose face and can come round. Putting it in writing makes it serious and later shows what you said when.',
          ],
          simpler: [
            'A manager who wants to let a poorly performing colleague go first talks to them, then records in writing what is wrong and allows a chance to improve. Only then comes dismissal. Withdrawing from an assignment follows the same staircase: first talk, then write, only then leave.',
          ],
          ask: ['r0'],
        },
        {
          id: 'leave',
          title: 'How you leave',
          teach: [
            'If you do withdraw, look at the termination clause in your contract: the notice period and what you get for work done. Hand over what you have, so the client loses nothing. Write a short, factual letter, without accusations.\n\nConfidentiality continues after you have gone. No public fight, no stories at the next networking event.',
          ],
          why: [
            'The client has done nothing to deserve the loss of the work with your departure. A handover limits the damage, and staying factual protects your name when they tell the story later.',
          ],
          simpler: [
            'Someone leaving a rented house keeps to the notice period, leaves the house tidy and does not speak badly of the landlord afterwards. That keeps a door open. A consultant who withdraws hands over his work and stays confidential.',
          ],
          ask: ['r2'],
        },
        {
          id: 'codes',
          title: 'Professional codes and titles',
          teach: [
            'Professional codes help you hold the line. In the Netherlands the Ooa, the professional association of organisation consultants, has a code of conduct and a disciplinary scheme. It also offers the international title Certified Management Consultant (CMC), certified in the Netherlands by the institute CIIO.\n\nMembership is voluntary: unlike lawyer or registered accountant, organisation consultant is not a protected title. See ooa.nl for the current code.',
          ],
          why: [
            'A protected title rests on a law, a voluntary code on the will of the profession itself. Without legal force the code works mainly through reputation and mutual agreement.',
          ],
          simpler: [
            'A family doctor may only use that title with a degree and registration. Someone calling themselves a coach need not prove anything. Organisation consultant is like that second case: anyone may say it. A code of conduct is then proof that you bind yourself to rules voluntarily.',
          ],
          ask: ['r1'],
        },
        {
          id: 'protect',
          title: 'Protect yourself',
          teach: [
            'Protect yourself too. Professional liability insurance covers claims for mistakes in your advice. A liability cap in your general terms limits what a client can claim, often to the fee of the assignment.\n\nWhere people differ: one leaves early to protect their name; another stays longer to limit the damage for the client. A sharp question: “What would I have to sign that I cannot defend?”',
          ],
          why: [
            'One big claim can destroy a one-person firm, even for a small mistake. Insurance and a cap make the outcome of a mistake limited and predictable.',
          ],
          simpler: [
            'A cyclist with liability insurance knows that a fall will not cost them all their savings. Insurance and a cap in the terms do that for a consultant: the damage of one mistake stays limited, and they can keep working calmly.',
          ],
          example: {
            kind: 'faded',
            text: 'Week 10 at a grid operator. Your diagnosis shows that the contractor in the field causes about a third of the cancelled jobs. The sponsor wants to use your report to give exactly that contractor all the field planning. He asks you to drop that chapter: “Otherwise I will find a more flexible consultant.”\n\nYour contract has a 30-day notice period and payment for days worked. Twelve of the 20 days are done.',
            ask: 'What would you do?',
            reveal: 'First the steps: ask for an hour alone with him, show the data, offer a factual wording that also mentions the contractor’s recent improvement. Put your position in writing.\n\nIf he sticks to it: talk to a peer, and then withdraw. A short letter: “I cannot deliver the report without this chapter.” Give notice according to the contract, hand over the data and the analysis done, invoice the twelve days worked.\n\nAfterwards keep everything confidential. Losing the last eight days of work costs less than a report with your name on it that you cannot defend.',
          },
          ask: ['r3', 'r5'],
        },
      ],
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
        {
          q: 'Which reasons are good grounds for withdrawing? Select all that apply.',
          kind: 'all',
          options: [
            'The client keeps demanding that you misrepresent data',
            'The sponsor disagrees with one of your findings',
            'Your report is used for a decision your evidence contradicts',
            'The project is a week behind schedule',
            'You can no longer add value',
          ],
          answers: [
            'The client keeps demanding that you misrepresent data',
            'Your report is used for a decision your evidence contradicts',
            'You can no longer add value',
          ],
          why: 'Misrepresenting data, a report used against your own evidence and no longer being able to add value are grounds. A finding the sponsor disagrees with or a week’s delay are not.',
        },
        {
          q: 'Put the steps of withdrawing in the right order.',
          kind: 'order',
          items: ['Raise it one-to-one with the sponsor', 'Put your concern in writing, factually', 'Talk to a peer', 'Give notice according to the termination clause', 'Hand over the work done'],
          why: 'First one-to-one with the sponsor, then your concern in writing, then a peer, then give notice according to the contract, and finally hand over the work done.',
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
      parts: [
        {
          id: 'source',
          title: 'Where new work comes from',
          teach: [
            'An account is a client organisation you work with over a longer time, across several projects and people. Growing an account is not selling: it is doing the work so well and so visibly that the next problem comes to you by itself.\n\nA second project at a client you know takes a few hours of talking. A new client can take months of conversations and proposals. That is why most established consultants get the bulk of their work from people who already know them.',
            'The other source is a referral: a client telling a colleague elsewhere “call her”. Those come from results people can repeat in one sentence, so give them that sentence: “cancellations from 14% to 9%”.\n\nWhat goes wrong: vanishing after the last invoice, or selling something in every meeting.',
          ],
          why: [
            'A client who already knows your work no longer has to guess whether you are good. That saves them searching and you selling, so the next project is cheaper for both sides.',
            'People only recommend what they can easily retell. A result in one sentence is so easy to pass on that it spreads by itself.',
          ],
          simpler: [
            'A baker you know you choose again without asking around. A new baker takes effort to find out about. A second project at a known client works like that: it takes a few hours of talking, a new client takes months of conversations.',
            'You recommend a restaurant with a sentence that sticks: the best pasta in town. A consultant is passed on in the same way: with a result in one sentence that a client can easily retell to a colleague.',
          ],
          ask: ['r4'],
        },
        {
          id: 'followup',
          title: 'Following up after the project',
          teach: [
            'Arrange follow-up when the project is done: a call after 3 months and a visit after 6. “How is the cancellation rate holding? Is anything slipping back?” No invoice, no pitch.\n\nIt protects the result, and it is often the moment when clients name the next problem: “Now the planning works, our warehouse is a mess.” You heard it first.',
          ],
          why: [
            'A result nobody maintains often slides back to the old habit. Looking in after a while protects the work, and the client notices it is about him and not about the invoice.',
          ],
          simpler: [
            'A gardener who comes back after planting to see whether everything has taken shows that they care about the garden. That is follow-up: checking that the result lasts, without an invoice. And often the owner then tells them what else they want.',
          ],
          ask: ['r1'],
        },
        {
          id: 'adjacent',
          title: 'Raising an adjacent problem',
          teach: [
            'An adjacent problem lies close to what you solved and was something you saw during the work, such as the maintenance backlog (waiting repairs) behind the line stops, or the poor data behind the planning problems. It is the honest route to more work.\n\nNote them, and raise them once, usually at the close-out, the last meeting in which you hand over the results: “Two things I saw outside our scope that you should know.” Then let the client decide whether he wants help, and from whom.',
          ],
          why: [
            'During the work you see things the client does not see from within their busyness. Naming them once at the close-out feels like a service, while pressing again and again feels like a sales pitch.',
          ],
          simpler: [
            'A plumber who fixes a broken tap and sees a pipe further on rusting says so once and lets you decide. That is not selling but helping. An adjacent problem works like that: seen during the work, mentioned once.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'broaden',
          title: 'Knowing more people',
          teach: [
            'Broaden the relationships. If you know only the sponsor, the client relationship ends when she changes jobs. Build real contact with two or three others: the controller who guards the figures, the line manager who must deliver the yield, the IT lead. Not with lunches, but by being useful to them in the project.\n\nAnd when someone you worked with moves to another company, congratulate them: your next client often comes from there.',
          ],
          why: [
            'A relationship with only the sponsor is as strong as her job. Each extra contact is a second thread that holds when the first snaps, and being useful in the project builds that thread.',
          ],
          simpler: [
            'A bridge on one pillar collapses when that pillar goes. With more pillars it stays up. A client relationship with several people is stronger than one with only the sponsor: if one person leaves, the other contacts still exist.',
          ],
          example: {
            kind: 'worked',
            text: 'In June Vantage closed a successful project at a food producer: changeover times (the time to convert a line to the next product) 40% shorter. Since then, nothing. It is now October.\n\nYour sponsor, the operations manager, has just been promoted to plant director. During the project you saw that their maintenance is mostly reactive: repairing only when something breaks. About 60% of the maintenance hours go to breakdowns.\n\nWhat you do now. Congratulate her personally on the promotion and ask her for a coffee, not for a meeting. Start with the old result: “How are the changeovers holding?” If they have slipped, offer an hour of help, free.\n\nThen, if the moment is right: “When we worked on the lines, I saw that about 60% of the maintenance hours go to breakdowns. Is that on your list now?” Bring no proposal. If she is interested, propose a short diagnosis, like last time. And get to know the new operations manager who has taken over her old job.',
          },
          ask: ['r2', 'r5'],
        },
      ],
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
        {
          q: 'Why is a second project at a known client more attractive than finding a new client? Select all that apply.',
          kind: 'all',
          options: ['A second project takes a few hours of talking', 'An existing client will not compare you with anyone else', 'The client already knows your work', 'A second project is usually bigger than the first', 'A new client takes months of conversations and proposals'],
          answers: ['A second project takes a few hours of talking', 'The client already knows your work', 'A new client takes months of conversations and proposals'],
          why: 'A second project takes a few hours of talking, the client already knows your work, and a new client takes months of conversations and proposals. Showing results is needed with every client.',
        },
        {
          q: 'Put the steps from the example in order.',
          kind: 'order',
          items: ['Congratulate her and ask her for a coffee', 'Ask how the changeovers are holding', 'Mention the maintenance problem you saw', 'If she is interested, propose a short diagnosis'],
          why: 'First congratulate and coffee, then discuss the old result, then mention the adjacent problem, and only if she is interested propose a short diagnosis.',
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
      parts: [
        {
          id: 'capacity',
          title: 'Work out your capacity',
          teach: [
            'First work out your capacity. After holidays, public holidays and sickness about 200 working days remain. Acquisition (finding new work), administration, writing and learning take 30 to 40%. That leaves 120 to 140 billable days, the days a client pays for: a utilisation (occupancy rate) of 60 to 70%.\n\nAt € 1,200 a day and 130 days your revenue is € 156k, before costs and tax. Count on less in the first years. It also means three or four clients at a time, not eight.',
          ],
          why: [
            'A day of acquisition, writing a proposal or learning earns nothing that day but is needed to keep work coming. So only part of your working days ends up on an invoice.',
          ],
          simpler: [
            'A taxi driver does not drive with a customer all day: they wait, fuels up and books rides. They earn only on the rides driven. A consultant also earns only on billable days, not on all working days.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'position',
          title: 'Choose who you are for',
          teach: [
            'Positioning is choosing who you are for: “I help grid operators and manufacturers turn their performance figures into steering that management acts on.”\n\nNarrow feels risky, but a narrow position is easier to remember and to pass on. A plant director does not remember “a consultant”; they remember “the one who got our cancellation rate down”.',
          ],
          why: [
            'People remember a sharp picture and forget a broad one. Whoever gives the client one sentence is passed on; whoever does everything remains a name without a face.',
          ],
          simpler: [
            'A restaurant known for one dish gets recommended, a restaurant that serves everything does not. A narrow position works like that: people know at once what to call you for, and pass it on.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'cases',
          title: 'A one-page case',
          teach: [
            'A case history is your strongest material. One page per case: the situation in numbers, what you did, the result in numbers, and a sentence from the client, with permission. “Cancellations from 14% to 9% in six months.”\n\nThree solid cases beat a website full of services. Collect the numbers and the permission at close-out; later is too late.',
          ],
          why: [
            'A before-and-after number persuades because it is not an opinion. A sentence from the client adds someone with no stake in your sales, and that makes it credible.',
          ],
          simpler: [
            'A renovator shows before-and-after photos, plus a message from the resident. You believe it at once, because you see it and because someone else says it. A one-page case is such a before-and-after photo in words.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'network',
          title: 'Network and pipeline',
          teach: [
            'Build your network deliberately: former colleagues, clients who moved on, two or three partners who send work to you and you to them.\n\nThen watch your pipeline: the conversations and proposals that will become work. If your win rate, the share of your proposals that become work, is one in three and you need six projects a year, you need about 18 proposals. Track it monthly; if it drops, the empty months arrive about a quarter later.',
          ],
          why: [
            'What you put into the pipeline now only pays months later. A dip in proposals therefore shows in your diary only when it is already too late, which is why you count ahead.',
          ],
          simpler: [
            'A farmer who sows today harvests only months later. If they sow too little they notice only at harvest. Proposals are like that: what you write now gives work only later, so you must calculate well in advance.',
          ],
          ask: ['r1', 'c3'],
        },
        {
          id: 'no',
          title: 'Saying no to the wrong work',
          teach: [
            'Say no to the wrong work: outside your position, a sponsor who wants confirmation instead of change, or a price that only works if everything goes right. This is how: “I am not the strongest at this; I will recommend someone who is.”\n\nA wrong project costs not only the days but also the case you could have built in that time. A sharp question before you say yes: “Will this be a case I want to tell?”',
          ],
          why: [
            'A wrong project occupies days you could have spent on good work and yields no case that takes you further. Saying no therefore protects your position in the long run.',
          ],
          simpler: [
            'A shop that takes every product becomes a junk shop. Whoever says no to what does not fit keeps a clear name. A consultant thus protects their position and the room for work that helps them on.',
          ],
          example: {
            kind: 'worked',
            text: 'Your first year as Vantage. You have booked 60 billable days for the next six months, at two clients.\n\nA large engineering firm offers you 100 days of subcontracting, work under their contract with the end client, at € 850 a day, for general project administration on an IT migration over the coming year. A grid operator you would love to work for is talking about a diagnosis in three months, maybe 15 days at € 1,200.\n\nThis is how you weigh it up. Work it out. The subcontracting is € 85,000 and fills your diary: steady income, but at € 850, outside your position, and with almost no room left for the grid operator or for acquisition. With 60 days already booked, 100 more make 160 within about a year, more than the 120 to 140 you can really bill, and with no time to build cases.\n\nOptions: negotiate it down, for example two days a week for four months, about 35 days or € 29,750, which leaves room for the diagnosis and your network. Or say no and put the time into winning the grid operator. If money is tight, the half deal is the honest middle. Either way: decide on your position, not just on your diary.',
          },
          ask: ['r4', 'r5'],
        },
      ],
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
        {
          q: 'When do you say no to an assignment? Select all that apply.',
          kind: 'all',
          options: ['The work falls outside your position', 'The client is big and has a well-known name', 'The sponsor wants confirmation instead of change', 'The price works if the project goes perfectly'],
          answers: ['The work falls outside your position', 'The sponsor wants confirmation instead of change', 'The price works if the project goes perfectly'],
          why: 'Outside your position, a sponsor who wants confirmation and a price that only works if everything goes right are reasons. A tight diary is not automatically one: decide on your position.',
        },
        {
          q: 'In the example you have 60 days booked and an engineering firm offers 100 days. Why is that a problem?',
          options: [
            'Subcontracting is not allowed by law',
            'You would work for a large firm instead of a small one',
            'Together that is 160 days, more than the 120 to 140 you can bill',
            'Subcontracting days are not billable days',
          ],
          answer: 'Together that is 160 days, more than the 120 to 140 you can bill',
          why: 'Together that is 160 days within about a year, more than the 120 to 140 you can bill, and then there is no time left for acquisition or cases.',
        },
      ],
      practice: [
        {
          q: 'A colleague says he bills 200 days a year, because that is how much he works. What does he miss in his sum?',
          options: [
            'Public holidays and holidays do not count as working days',
            'Acquisition and administration cost days that are not billable',
            'A freelancer puts in more days than an employee',
            'His day rate is too low for 200 days',
          ],
          answer: 'Acquisition and administration cost days that are not billable',
          why: 'Acquisition, administration, writing and learning take 30 to 40% of their working days, so part of those 200 days is not billable.',
        },
        {
          q: 'Which sentence is the best positioning for a new practice?',
          kind: 'best',
          options: [
            'I help grid operators bring down the cancellation rate of their jobs',
            'I help industrial companies become more efficient',
            'I am building a broad practice in performance management',
            'I am a consultant and can help many clients',
          ],
          answer: 'I help grid operators bring down the cancellation rate of their jobs',
          close: 'I help industrial companies become more efficient',
          why: 'The first sentence is narrow and shows who you work for and which problem you solve, so it is easy to remember and pass on. A broad sentence stays vague.',
        },
        {
          q: 'Put the parts of a one-page case in the right order.',
          kind: 'order',
          items: ['The situation in numbers', 'What you did', 'The result in numbers', 'A sentence from the client, with permission'],
          why: 'First the situation in numbers, then what you did, then the result in numbers, and finally a sentence from the client.',
        },
        {
          q: 'Fewer of your proposals are being won and your pipeline dropped last month. When will you notice that in your diary?',
          options: ['You do not notice; a dip in the pipeline has no effect', 'About a quarter later, when the empty months arrive', 'At once, the next day, because a proposal is immediate work', 'Not until your pipeline is full again'],
          answer: 'About a quarter later, when the empty months arrive',
          why: 'What you put in the pipeline now pays only months later, so the empty months arrive about a quarter after the dip.',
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
      parts: [
        {
          id: 'pov',
          title: 'A view people can argue with',
          teach: [
            'Thought leadership means sharing a clear, usable point of view on a problem your clients have, so that they think of you before they need you. A point of view says something people can disagree with.\n\n“Performance management is important” is not one. “Most OEE dashboards fail because nobody owns the weekly conversation, not because of the data” is. (OEE is the share of planned time that a machine makes good pieces at full speed.)',
          ],
          why: [
            'A point of view forces the reader to choose: yes or no. Only then does it stick and a conversation start. A general truth provokes no reaction, so it is forgotten at once.',
          ],
          simpler: [
            'A reviewer who says a film was nice enough does not stick. One who says the second half ruins the film gets reactions. A point of view is a claim someone can argue against.',
          ],
          ask: ['r4'],
        },
        {
          id: 'build',
          title: 'Give away, build on cases',
          teach: [
            'Forms, from small to large: a short article a month; a talk at an industry meeting; a breakfast session for clients; a small benchmark study (a comparison between companies), for example five questions to twenty planners about how they handle cancellations.\n\nMany consultants, following authors on consulting firms such as David Maister, recommend generosity: give your ideas away. People hire you to apply them, not to hear them.',
            'Build every piece on your own cases, anonymised and with permission. With three cases you write about what you saw in those cases and where it may not hold. Do not sell a grand theory.\n\nThat is also the difference with a case: it proves a result. Thought leadership explains a pattern.',
          ],
          why: [
            'Someone who shares their ideas shows how they think, which is exactly what a client wants to know before hiring anyone. The execution in their own company they cannot do themselves anyway.',
            'Your own cases are the only thing you have real evidence for. About what you saw yourself you speak honestly, while a grand theory promises more than three cases can carry.',
          ],
          simpler: [
            'A chef who shares their recipes gets guests who want to eat at their place. The recipe itself does not make a dinner. Free ideas attract clients who want you there to make them work in their own kitchen.',
            'A traveller who writes about the three countries where they lived is credible. A traveller who describes the whole world is not. Build on what you saw yourself, and say where it may not hold.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'cost',
          title: 'It costs time: budget and measure',
          teach: [
            'It costs time. Writing and speaking come out of the 30 to 40% non-billable time, next to acquisition and administration. Budget it: two days a month is 24 days a year, about an eighth of your working days.\n\nMeasure conversations, not likes: clients who mention a piece, invitations to speak, calls that start with “I read your article”. It can take a year before that grows.',
          ],
          why: [
            'Building attention works like saving: it pays off only when people see you more often. Likes say little about who might hire you, a call from a client says it works.',
          ],
          simpler: [
            'A baker who hands out samples every Saturday sees more customers only after months. Counting how many people took a sample says little. How many new customers come says a lot. So measure conversations, not clicks.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'case',
          title: 'Common mistakes and a plan',
          teach: [
            'Where people differ: one says every independent should be visible online weekly; another finds one strong piece a quarter, shared personally with twenty clients, works better.\n\nCommon mistakes: reheated trends, posting about yourself instead of about the client’s problem, and stopping after three months. A sharp question before you publish: “Would a plant manager forward this to a colleague?”',
          ],
          why: [
            'A story gets forwarded when it says something useful about the reader’s problem. Whoever writes about themselves or reheats a trend gives nobody a reason to forward it.',
          ],
          simpler: [
            'A neighbour who keeps talking about themselves is not invited. Someone who gives handy tips is. An article is for the reader: a tip they can pass on to a colleague, without it being about the writer.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, year 2. You have three solid cases: cancelled jobs at two grid operators, and changeovers at a food factory. Outside those clients few people know your name. A trade magazine for grid operators takes guest articles, and in spring there is an industry meeting.\n\nYou can spend about two days a month on it.',
            ask: 'What would you plan for the next six months?',
            reveal: 'Choose one point of view from your cases: “Cancelled jobs are a readiness problem, not a planning problem: the job is released before materials and permits are confirmed.”\n\nPlan: every month an article that builds on it, each with one anonymised example. In month 3 a guest article in the trade magazine. Offer a 20-minute talk for the spring meeting. A small benchmark: five questions to ten planners at different grid operators, with the results shared with everyone who took part.\n\nMeasure conversations, not clicks: aim for three new conversations with planning managers in month 6.',
          },
          ask: ['r5'],
        },
      ],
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
        {
          q: 'Which statements are a point of view clients can argue against? Select all that apply.',
          kind: 'all',
          options: [
            '“Performance management is important.”',
            '“Most OEE dashboards fail because nobody owns the weekly conversation.”',
            '“Cancelled jobs are a readiness problem, not a planning problem.”',
            '“Good listening is important in consulting work.”',
          ],
          answers: [
            '“Most OEE dashboards fail because nobody owns the weekly conversation.”',
            '“Cancelled jobs are a readiness problem, not a planning problem.”',
          ],
          why: 'A point of view takes a side: a claim about why dashboards fail or why jobs are cancelled. “Performance management is important” and “listening matters” are truths nobody disagrees with.',
        },
        {
          q: 'Which parts belong in the plan for the next six months? Select all that apply.',
          kind: 'all',
          options: [
            'A monthly article around one point of view, with an anonymised example',
            'Track the number of likes per article as success',
            'A guest article in the trade magazine in month 3',
            'Write a general theory of performance management',
            'Measure by new conversations with planning managers',
          ],
          answers: [
            'A monthly article around one point of view, with an anonymised example',
            'A guest article in the trade magazine in month 3',
            'Measure by new conversations with planning managers',
          ],
          why: 'An article a month around one point of view, a guest article, a talk and a small benchmark, and measuring by conversations. Counting likes or writing a general theory does not fit the plan.',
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
      parts: [
        {
          id: 'maister',
          title: 'Maister’s three kinds of work',
          teach: [
            'David Maister (Managing the Professional Service Firm, 1993) divides work into three kinds. Brains work: new, complex problems, high rates, few people. Grey-hair work: problems the client has seen elsewhere, so they pay for experience. Procedure work: known, repeatable problems where the client buys efficiency.\n\nAs a kind of work becomes better known, it shifts from brains to procedure work, and prices fall.',
          ],
          why: [
            'What is new almost nobody can do, so it costs a lot. As more firms know it, the client can compare and the cheapest wins, so the price falls.',
          ],
          simpler: [
            'A new gadget is expensive because almost nobody can make it. As soon as many shops sell it, the price falls. Consulting work goes the same way: first new and expensive, later known and cheaper, and then routine takes its place.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'leverage',
          title: 'Leverage and what you keep',
          teach: [
            'Leverage is how much work you deliver through others: at large firms the number of juniors per partner. Procedure work lends itself well to leverage, brains work hardly.\n\nFor a one-person firm leverage means: associates, other freelancers working under your contract; a fixed product, such as a three-week diagnosis; or tools that save hours. With an associate you might charge € 1,150 a day, pay € 900 and keep € 250 for acquisition, quality and the risk you carry.',
          ],
          why: [
            'An associate delivers work you do not have to do yourself, at a lower rate than yours. The difference is your margin for the client contact, the quality and the risk.',
          ],
          simpler: [
            'A hairdresser who hires an employee keeps part of what that employee earns for the chair, the customers and the quality. That difference is not profit for nothing but the price of being responsible for someone else’s work.',
          ],
          ask: ['r0'],
        },
        {
          id: 'concentration',
          title: 'Too dependent on one client',
          teach: [
            'Client concentration is the share of your revenue that comes from your largest client. Many consultants use the rule of thumb that one client above about a third, and certainly above half, is a risk: if you lose them it hurts, and saying no to them becomes hard, which costs your independence.\n\nIt is a rule of thumb, not a law. Track it every quarter.',
          ],
          why: [
            'Someone whose income depends on one client can say no only at a price they cannot afford. So they go along sooner, even when the advice does not improve.',
          ],
          simpler: [
            'A shop that gets half its revenue from one big buyer does everything to keep them happy, even when they become unreasonable. So your freedom to say no depends on how big your largest client is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'fake',
          title: 'False self-employment',
          teach: [
            'In the Netherlands there is a second risk: false self-employment, working as a freelancer while the relationship resembles employment. Signals: working long for one client, under their direction, embedded in their team.\n\nThe tax authority enforces these rules (under the DBA Act) again since 1 January 2025, with fines coming back step by step, and many clients now limit how long they hire the same freelancer. Check the current rules with a tax adviser; they keep changing.',
          ],
          why: [
            'The rules look at how the relationship is in practice, not at what the contract says. Someone who works long, under direction and embedded looks like an employee, even if he sends an invoice.',
          ],
          simpler: [
            'A duck is a duck, even if you call it a chicken. Someone working for years in a fixed place under the direction of the client behaves like an employee, even with their own company. Practice counts, not the name on the contract.',
          ],
          ask: ['r2'],
        },
        {
          id: 'choice',
          title: 'Solo or a small firm',
          teach: [
            'The choice: stay solo with brains and grey-hair work at a high rate, or build a small firm with associates and procedure work at a lower rate and more volume. Both work; mixing without choosing usually does not.\n\nWhere people differ: one says a freelancer should never take on associates, because quality is your name; another sees it as the only way to grow. A sharp question: “Which part of my work could someone else do just as well?”',
          ],
          why: [
            'A high rate suits few, experienced people; low rates require volume and a fixed way of working. Those are two different organisations, so being both at once gets in your way.',
          ],
          simpler: [
            'A three-star restaurant has few tables and high prices, a snack bar turns over volume at low prices. A mix rarely works, because the kitchen, the staff and the way of working differ. So you choose a side.',
          ],
          example: {
            kind: 'faded',
            text: 'Vantage, year 3. Revenue is € 170k, of which € 95k from one grid operator, where you have worked four days a week in the planning team for 14 months. You have a desk there and join their stand-ups.\n\nA food producer wants a three-week diagnosis, but you have no room. The grid operator offers another year on the same terms.',
            ask: 'What do you weigh up, and what do you do?',
            reveal: 'Concentration: € 95k of € 170k is about 56%, above half. Saying no to that client is now hard, and the pattern, long, four days, embedded, under their direction, is exactly what the rules on false self-employment look at.\n\nOptions: go back to two or three days with a clear deliverable instead of a place in the team; hand the routine planning support, by now procedure work, to an associate under your contract; set the diagnosis up as a fixed product, so you can sell it to the food producer in the freed-up days.\n\nTalk to a tax adviser before you sign another year.',
          },
          ask: ['r5'],
        },
      ],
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
        {
          q: 'Which kind of work goes with which description?',
          kind: 'match',
          pairs: [
            ['Brains work', 'New, complex problems, high rates'],
            ['Grey-hair work', 'Problems the client saw elsewhere; he pays for experience'],
            ['Procedure work', 'Known, repeatable problems; the client buys efficiency'],
            ['Leverage', 'Delivering work through others, such as associates'],
          ],
          why: 'Brains work is new and complex, grey-hair work is what the client saw elsewhere and procedure work is known and repeatable, with leverage as the way to deliver work through others.',
        },
        {
          q: 'Which points do you weigh up in the year 3 example? Select all that apply.',
          kind: 'all',
          options: [
            'The concentration is about 56%, above half',
            'The pattern resembles false self-employment',
            'One large client is safe, so signing another year is a given',
            'You can hand routine planning work to an associate',
            'You can offer the diagnosis as a fixed product in the freed-up days',
          ],
          answers: [
            'The concentration is about 56%, above half',
            'The pattern resembles false self-employment',
            'You can hand routine planning work to an associate',
            'You can offer the diagnosis as a fixed product in the freed-up days',
          ],
          why: 'The concentration of about 56% makes saying no hard, the pattern looks like false self-employment and routine work can go to an associate. That one client pays € 95k is in itself a risk, not safety.',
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
