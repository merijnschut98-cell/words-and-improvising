// Test bank pm.consult (English): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes into retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: "A proposal wins on its first page: start with the client's problem in their numbers" },
      kind: 'mc',
      q: 'After a first meeting, a brewery’s sales director asks you for a proposal. She says the bottling line stops about 22 times per shift, around 6 minutes each time, and she wants fewer than 10 stops per shift by October. Which opening for page one of your proposal works best?',
      options: [
        'For twenty years we have helped breweries and bottlers in nine countries to run their operations more efficiently and more reliably.',
        'Your bottling line stops about 22 times per shift, around 6 minutes each. You want fewer than 10 stops per shift by October.',
        'Breweries are under pressure on their margins, and operational excellence has become a decisive lever for the sector.',
        'This proposal sets out our approach in three phases, the team that will carry out the work and the fees that belong to each phase.'
      ],
      answer: 'Your bottling line stops about 22 times per shift, around 6 minutes each. You want fewer than 10 stops per shift by October.',
      why: 'On page one the sponsor decides whether you understood her problem, so it should be told back in her own numbers. A sector trend, your track record and your method all matter, but they come later in the document.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Today’s level of the measure, taken before the work starts, so the result can be shown later.' },
      kind: 'mc',
      q: 'You are to help an airport with misrouted baggage. Its operations manager says: “We simply want fewer lost bags.” What do you settle before you put a target in the proposal?',
      options: [
        'That phase 1 will define the measure and the target, once the contract has been signed',
        'A target of halving the number of misrouted bags, so that the sponsor sees you are ambitious',
        'The sector average for misrouted baggage, as the level this airport improves from',
        'What counts as misrouted, how many bags per thousand that is now, and which level is success'
      ],
      answer: 'What counts as misrouted, how many bags per thousand that is now, and which level is success',
      why: 'A measure only works when both sides know how it is counted, where it stands today and which level is success. If you postpone that, the sponsor’s “fewer” becomes a dispute at the end, and a sector average says nothing about this airport.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: {
        lesson: 'pm.consult.pricing',
        quote: 'Price by day rate, value or fixed price, add a risk margin to fixed bids, put extra work in writing'
      },
      kind: 'match',
      q: 'A one-person consultancy receives four requests. Match each request to the way of pricing or working that fits it best.',
      pairs: [
        [
          'An IT manager wants a consultant on site for the coming quarter, and cannot yet say what the work will turn out to be',
          'Day rate'
        ],
        [ 'A client wants a clearly bounded audit of two warehouses with one written report', 'Fixed price with a tight scope' ],
        [
          'A distributor you know well wants to cut stock costs; its controller can measure the saving and you steer the levers',
          'Value-based fee'
        ],
        [ 'Halfway through a fixed-price job the client asks you to add a third warehouse', 'Change request' ]
      ],
      why: 'Where the work cannot be foreseen, a day rate keeps the risk with the client. A bounded job suits a fixed price with a tight scope. A measurable result that you control, for a client who trusts you, is where a value-based fee fits. A third warehouse is new scope: put it on paper as a change, with its days and price.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'The written list of what you will deliver, and what you won’t.' },
      kind: 'all',
      q: 'A fixed-price proposal for a food plant lists this scope: analysis of filling lines 1 and 2, 8 operator interviews, one written report and two workshops of three hours. Which later requests fall outside the agreed scope? Select all that apply.',
      options: [
        'Add filling line 3 to the analysis',
        'Make the chart labels in the report clearer, because the sponsor found them hard to read',
        'Hold four more operator interviews because the night shift started late',
        'Shorten the executive summary to one page',
        'Hold a third workshop, this time for the maintenance team'
      ],
      answers: [
        'Add filling line 3 to the analysis',
        'Hold four more operator interviews because the night shift started late',
        'Hold a third workshop, this time for the maintenance team'
      ],
      why: 'The scope names lines 1 and 2, eight interviews, one report and two workshops. A third line, four more interviews and a third workshop add work, so each needs a change request with its days and price. Clearer labels and a shorter summary only refine the report you already owe.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'An extra 15–25% on a fixed price to cover what you can’t yet know.' },
      kind: 'order',
      q: 'A job is estimated at 20 days at €1,000 a day. It takes 26 days, 3 of them because the client delivered its data late, which the proposal had named as an assumption. Put four ways you could have been paid in order, from the lowest fee to the highest.',
      items: [
        'Fixed price without a risk margin, nothing added later',
        'Fixed price with a 20% risk margin, nothing added later',
        'Day rate for all 26 days worked',
        'Fixed price with a 20% risk margin, plus a change request for the 3 late days'
      ],
      why: 'Without a margin the fixed price pays €20,000 for 26 days of work. A 20% margin makes it €24,000. On a day rate you bill all 26 days, so €26,000. A margin plus a change request for the 3 days that fell on the client’s side gives €24,000 plus €3,000, so €27,000.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'A mix of a fixed fee for the work and a variable part for the result.' },
      kind: 'all',
      q: 'You offer an online shop a hybrid fee to bring down its return rate: a fixed fee for your work plus a bonus for the result. Which draft clauses for the bonus are likely to end in a dispute? Select all that apply.',
      options: [
        'The bonus is paid if the return rate is “clearly lower than before” once the work has been finished',
        'Returns are counted per hundred orders, so that a busy sale does not distort the figure',
        'The bonus follows the shop’s total revenue growth in the contract year, which you helped to raise',
        'The result is taken from the single best week of the final month of the contract',
        'The bonus is a modest part of the fee, paid only if the return rate stays below an agreed level in the final quarter'
      ],
      answers: [
        'The bonus is paid if the return rate is “clearly lower than before” once the work has been finished',
        'The bonus follows the shop’s total revenue growth in the contract year, which you helped to raise',
        'The result is taken from the single best week of the final month of the contract'
      ],
      why: 'A bonus only runs without argument when both sides know what “lower” means. A vague wording leaves the starting level open, one best week hides the trend, and total revenue growth is moved by much more than your work. Counting per hundred orders and an agreed level over a full quarter leave little to dispute.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'The part of a fee that depends on a measured result.' },
      kind: 'best',
      q: 'A consultant proposes a fee of which 40% is a success fee on savings that she helps to calculate. Which safeguard for her independence is best?',
      options: [
        'Agree in writing, before the work starts, that the client’s controller sets the method and does the calculation',
        'Add a sentence to the final report stating that part of her fee depends on the savings, so that every reader can see the interest',
        'Have a colleague from her own firm review the savings calculation before it is invoiced',
        'Round every savings figure down by a tenth, so that the client always sees a cautious claim, however the project turns out'
      ],
      answer: 'Agree in writing, before the work starts, that the client’s controller sets the method and does the calculation',
      close: 'Add a sentence to the final report stating that part of her fee depends on the savings, so that every reader can see the interest',
      why: 'The risk is that your income depends on a number you help to measure. The cleanest safeguard takes the measuring out of your hands: the method is agreed before the work and the client’s controller does the calculation. Disclosure at the end, review by your own firm and a self-imposed discount all leave you in control of the number.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The chance of a risk times the extra days it would cost.' },
      kind: 'mc',
      q: 'You are pricing two fixed bids. Job 1 has one risk: a 30% chance of 12 extra days. Job 2 has three: a 25% chance of 8 extra days, a 50% chance of 3 extra days and a 10% chance of 15 extra days. Which job gets the larger risk allowance, and by how much?',
      options: [
        'Job 1, by 3.6 days',
        'Job 2, by 14 days',
        'Job 2, by 1.4 days',
        'Job 1, by 1.4 days'
      ],
      answer: 'Job 2, by 1.4 days',
      why: 'The expected days of a risk are its chance times its extra days. Job 1: 0.3 × 12 = 3.6 days. Job 2: 0.25 × 8 + 0.5 × 3 + 0.1 × 15 = 2 + 1.5 + 1.5 = 5 days. So Job 2 is higher, by 1.4 days. Adding up the extra days without their chances (26 against 12) would suggest a gap of 14 days.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'The lowest bid you will accept; below it you decline.' },
      kind: 'best',
      q: 'It is the end of the year. A firm 16-day assignment at €1,300 a day is waiting for you in the same weeks, and a new client asks for a fixed bid on a job of about 16 days, with a visible risk of overrun. What is the best way to set your walk-away price for the new bid?',
      options: [
        'At your usual day rate times 16 days, because a bid below your rate sets a precedent for later talks with this client',
        'At the budget that the new client mentions, minus a small discount to win the work',
        'At the price of your last fixed bid, because the market has already shown that it accepts that price',
        'At what the firm assignment pays for those weeks, plus a premium for the risk in the new bid'
      ],
      answer: 'At what the firm assignment pays for those weeks, plus a premium for the risk in the new bid',
      close: 'At your usual day rate times 16 days, because a bid below your rate sets a precedent for later talks with this client',
      why: 'Your walk-away price follows from your alternatives: here €20,800 for the same weeks, without overrun risk. The new bid has to beat that after you have priced its risk, or you decline. Your usual rate, the client’s budget and your last bid say nothing about what you give up by saying yes.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'A time-and-materials contract with a ceiling above which you stop or agree more.' },
      kind: 'best',
      q: 'A hospital laboratory wants a study of its digital pathology workflow. Nobody can say whether it will take 20 or 55 days, but the finance director insists on a budget ceiling. Which contract form is best?',
      options: [
        'A fixed price for a first phase of 10 days, then time and materials with a not-to-exceed amount set from what you found',
        'A fixed price for the full 55 days of the upper estimate, so that the client has a certain bill and you carry the unknown',
        'A fixed price for 20 days, with any overrun absorbed by you if the estimate proves too low',
        'A day rate without a ceiling, so that every day you work is paid'
      ],
      answer: 'A fixed price for a first phase of 10 days, then time and materials with a not-to-exceed amount set from what you found',
      close: 'A fixed price for the full 55 days of the upper estimate, so that the client has a certain bill and you carry the unknown',
      why: 'With a range this wide, a flat price is a bet. A short fixed first phase, then time and materials against a ceiling based on what you learned, gives the finance director her ceiling without you carrying the whole unknown. A 55-day price is safe for you but expensive for the client, and an open day rate has no ceiling at all.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Whether you do what you say, when you said it.' },
      kind: 'match',
      q: 'After your first month on a project, a manager gives you feedback in four remarks. Match each remark to the part of the trust equation it is about.',
      pairs: [
        [ '“The three interviews you promised for this week are done, and I got the notes at the end of each day, as you said.”', 'Reliability' ],
        [ '“You explained why the forecast is off every December, and your answers held up when my controller pushed back.”', 'Credibility' ],
        [ '“Can I ask you something I have not dared to ask my own team: do you think I am the right person to lead this?”', 'Intimacy' ],
        [ '“When I pointed out a gap in your analysis, you spent the meeting proving that you had seen it first.”', 'Self-orientation' ]
      ],
      why: 'Notes delivered when you said you would deliver them are reliability. Explaining a forecast so that it survives the controller’s questions is credibility. A manager who asks you something she has not put to her own team shows intimacy: she feels safe with you. Defending your own record instead of listening is self-orientation, the divisor that lowers the rest.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Trust is credibility plus reliability plus intimacy, divided by self-orientation' },
      kind: 'gap',
      q: 'Fill in the missing number.',
      text: 'In the trust equation an adviser scores 5 on credibility, 4 on reliability and 3 on intimacy. When her self-orientation doubles from 2 to 4, her trust score drops from 6 to ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: '(5 + 4 + 3) / 2 = 6, and (5 + 4 + 3) / 4 = 3. Self-orientation is the divisor, so doubling it halves the trust, however strong the other three scores are. The scores are only guesses, but the arithmetic shows why self-orientation can cancel out the rest.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'You solve the problem together, client and consultant each bringing what they know (Block).'
      },
      kind: 'match',
      q: 'Three clients each describe what they want from you. Match each request to the role it asks for, in Block’s terms.',
      pairs: [
        [
          '“Our planner is on leave. Please build the schedule for the next four weeks; we will give you the rules.”',
          'Pair of hands'
        ],
        [ '“The board wants one recommendation from you on which of two sites to close. We will follow it.”', 'Expert role' ],
        [
          '“I want to find out with my team why returns keep rising. You bring the method, we bring the shop floor.”',
          'Collaborative role'
        ]
      ],
      why: 'A request to build to the client’s rules is a pair of hands: capacity, with the client in control. Asking for a recommendation to follow is the expert role. Working out a problem together, method from you and knowledge of the business from them, is the collaborative role.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: {
        lesson: 'pm.consult.roles',
        quote: 'As expert, pair of hands or collaborator you help differently, and each role has a price'
      },
      kind: 'best',
      q: 'A bakery chain’s ordering system sends wrong quantities to its ovens after an update. The fix must be live before the weekend. Nobody at the chain knows how the integration works and there is no time to find out. You do. Which role fits best?',
      options: [
        'Collaborative: set up a working group with store managers and the IT team and build the solution together over several weeks',
        'Process consultant: ask the IT team to describe what they see and help them find the cause themselves',
        'Expert: take the problem, find the cause and deliver the fix yourself, and explain it afterwards',
        'Pair of hands: run the checks that the IT manager lists and leave the thinking to him'
      ],
      answer: 'Expert: take the problem, find the cause and deliver the fix yourself, and explain it afterwards',
      close: 'Collaborative: set up a working group with store managers and the IT team and build the solution together over several weeks',
      why: 'Block favours the collaborative role, but the expert role is fine when the client lacks both the knowledge and the time, as in a crisis. A working group or a joint search takes weeks, and acting only as a pair of hands leaves your own knowledge unused.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'A helper who helps the client see and solve his own problem (Schein).' },
      kind: 'best',
      q: 'A hospital director asks you to “look at why discharge takes so long”. In the first hour you notice that the ward nurses and the doctors describe the problem very differently. Which next step fits a process consultant best?',
      options: [
        'Study a week of discharge data on your own, and then present the director with your diagnosis of which group causes the delay',
        'Ask the nurses and the doctors to each draw the discharge steps as they see them, and compare the drawings together',
        'Send the director a benchmark of discharge times at comparable hospitals',
        'Offer to take over the discharge planning for a month, so that the wards can carry on with their own work undisturbed'
      ],
      answer: 'Ask the nurses and the doctors to each draw the discharge steps as they see them, and compare the drawings together',
      close: 'Study a week of discharge data on your own, and then present the director with your diagnosis of which group causes the delay',
      why: 'A process consultant helps the client see and solve the problem himself. Letting both groups draw their own picture and compare them does that, and shows where the views split. Presenting a diagnosis is the doctor role, a benchmark is expert information, and taking over the planning is a pair of hands.'
    },
    {
      id: 'b16',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Agreeing to everything without acting on it; a form of resistance that looks like support.' },
      kind: 'best',
      q: 'Three weeks ago you presented your findings to the finance director of a regional hospital group. She said: “Excellent, we agree with all of it, let’s implement.” Since then you have seen no change in the rosters, and she answers your emails briefly. What is the best next step?',
      options: [
        'Send her a written reminder with the action list, the owners and the deadlines that were agreed in the meeting, and copy her assistant',
        'Present the benefits again, with more data on what waiting costs the hospital group',
        'Ask the CEO to remind the finance director of the actions that were agreed',
        'Ask for a short one-to-one and say: “We agreed on everything, but I see no change yet. What makes it hard to start?”'
      ],
      answer: 'Ask for a short one-to-one and say: “We agreed on everything, but I see no change yet. What makes it hard to start?”',
      close: 'Send her a written reminder with the action list, the owners and the deadlines that were agreed in the meeting, and copy her assistant',
      why: 'Agreeing to everything and then changing nothing is compliance, a form of resistance that looks like support. More logic or more pressure tends to make it worse. Name what you see in neutral words, ask what makes starting hard, and then let her answer.'
    },
    {
      id: 'b17',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'A real concern that goes away once you answer it.' },
      kind: 'all',
      q: 'You present an analysis of late deliveries to a logistics director. Which of these reactions are more likely resistance than a genuine objection? Select all that apply.',
      options: [
        'A dispatcher points out that the proposed cut-off time clashes with the last ferry to the island depot, and he is right',
        'The director asks for the same figures by weekday, then by customer, then by driver, while the conclusion does not change',
        'The finance controller says the saving is overstated because you counted overtime at the full rate, and she is right',
        'A planner asks whether the new rule also applies to rush orders of the largest customer',
        'Shown the data, the director says: “That is a matter of attitude. If everyone wanted it, deliveries would be on time.”'
      ],
      answers: [
        'The director asks for the same figures by weekday, then by customer, then by driver, while the conclusion does not change',
        'Shown the data, the director says: “That is a matter of attitude. If everyone wanted it, deliveries would be on time.”'
      ],
      why: 'A genuine objection goes away once you answer it, and these come with a fact you can check: a ferry time, an overtime rate, a rule for rush orders. Asking for ever more cuts of data that cannot change the conclusion, and moralising about people, are forms of resistance. They return in another shape.'
    },
    {
      id: 'b18',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'A changing problem with many causes and no single fix (Schein).' },
      kind: 'all',
      q: 'Which of these client problems are more a mess than a puzzle, in Schein’s sense? Select all that apply.',
      options: [
        'Why one packaging machine on a single line overheats every afternoon, when sensor logs exist and one fault is suspected',
        'Merging the customer desks of two utilities, while systems, targets and managers keep changing and nobody agrees what success is',
        'Cutting a 12-step approval chain down to the steps the law actually requires, with the legal text at hand',
        'A university that wants “a better student experience”, while departments, funding rules and student expectations keep shifting',
        'Whether the forecast model underestimates winter demand, which you can test on the data of the last five winters'
      ],
      answers: [
        'Merging the customer desks of two utilities, while systems, targets and managers keep changing and nobody agrees what success is',
        'A university that wants “a better student experience”, while departments, funding rules and student expectations keep shifting'
      ],
      why: 'A puzzle has a bounded question and an answer you can test: a suspected fault, a legal minimum, a model checked on past data. A mess keeps changing, has many causes and no agreed definition of success, as with a merger of two desks or a vague wish for a better student experience.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: {
        lesson: 'pm.consult.humble',
        quote: 'A small step taken together, after which you watch the effect and decide the next one.'
      },
      kind: 'best',
      q: 'The COO of a retail chain asks you for a plan to “fix morale and performance in the stores”. You suspect a mess: results vary by region, managers keep changing and nobody agrees on the cause. Which proposal fits Schein’s way best?',
      options: [
        'A programme of six months in four phases, with the plan fixed up front so that the COO can see the end state',
        'A survey of all 4,000 employees first, so that the diagnosis rests on complete, reliable data from every store before anything in the stores is changed',
        'Two weeks in three very different stores, then one small trial that the COO and you choose together, and a review of what it did',
        'A leadership workshop to agree the target culture, followed by a rollout of the workshop results to all stores'
      ],
      answer: 'Two weeks in three very different stores, then one small trial that the COO and you choose together, and a review of what it did',
      close: 'A survey of all 4,000 employees first, so that the diagnosis rests on complete, reliable data from every store before anything in the stores is changed',
      why: 'In a mess you cannot predict the effect of a big plan, so you take a small step together, watch what it does and choose the next one; the step itself is part of the diagnosis. A fixed programme or a full survey assumes the problem holds still, and rolling out a workshop result skips the watching.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'build a personal level 2 relationship, ask humbly and take small adaptive moves' },
      kind: 'best',
      q: 'You have built a warm, personal relationship with the CEO of a client. Now your analysis shows that his flagship project will miss its target by a wide margin. Which approach is best?',
      options: [
        'Tell him privately and plainly, with the facts, using the trust you have built, and then discuss what to do',
        'Put it in the next steering group report, with the full table of figures, and let the numbers speak for themselves in the meeting',
        'Hint at it in a casual chat first, so that he can reach the conclusion on his own and keep his face',
        'Ask a colleague to bring the message, because you are too close to him to be objective'
      ],
      answer: 'Tell him privately and plainly, with the facts, using the trust you have built, and then discuss what to do',
      close: 'Put it in the next steering group report, with the full table of figures, and let the numbers speak for themselves in the meeting',
      why: 'Closeness makes bad news harder to bring, but a Level 2 relationship is exactly what lets you say it plainly and in private. The report would surprise him in public, a hint leaves it unsaid, and handing it to a colleague gives up the relationship you built for this moment.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Telling the client in writing, in advance, about any link that could affect your advice.' },
      kind: 'all',
      q: 'You advise a manufacturer on which of four suppliers to choose for a new packaging line. Which of these must you disclose to the client in writing before you give your advice? Select all that apply.',
      options: [
        'Your sister owns 30% of one of the four suppliers',
        'Until two years ago you were employed by one of the four suppliers',
        'You attended a public webinar hosted by one of the four suppliers',
        'Your firm holds shares in the parent company of one of the four suppliers',
        'You and the client’s purchasing manager studied at the same university'
      ],
      answers: [
        'Your sister owns 30% of one of the four suppliers',
        'Until two years ago you were employed by one of the four suppliers',
        'Your firm holds shares in the parent company of one of the four suppliers'
      ],
      why: 'Disclose any link that could bend your advice, or that the client would want to know about when weighing it: family ownership, a former employer and your firm’s shares in a supplier’s parent. A public webinar or a shared university gives you no stake in a supplier’s success.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Keeping what you learn at one client away from others: no names, numbers or documents.' },
      kind: 'mc',
      q: 'You finished a successful project at a cement works. A manager at the only other cement works in the country asks what you did there. What do you do?',
      options: [
        'Describe the project without the client’s name, but with the exact savings figures and the year it was carried out, since the name is what matters',
        'Talk about what typically works and what goes wrong, with no figures or details of that works, and ask the first client before saying more',
        'Tell him openly, since the project is finished and he is not your client',
        'Decline to talk about any earlier project, even in general terms'
      ],
      answer: 'Talk about what typically works and what goes wrong, with no figures or details of that works, and ask the first client before saying more',
      why: 'What you learn at one client stays there. With only two cement works in the country, even an unnamed project with figures is easy to recognise. General lessons are fine; anything more needs the first client’s permission.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Asking for and keeping only the data your question needs.' },
      kind: 'all',
      q: 'A parcel company wants you to find out why home deliveries are late. It offers you two years of GPS history per driver, with names and home addresses. Which data requests fit the question? Select all that apply.',
      options: [
        'Delay per day and depot over the last six months, from the depot’s planning system',
        'The full GPS history of every driver, in case another question comes up',
        'Planned and actual arrival time per route, with the drivers replaced by codes',
        'The drivers’ home addresses, to see how far each drives to the depot',
        'The names of the drivers with the most late stops, to talk to them'
      ],
      answers: [
        'Delay per day and depot over the last six months, from the depot’s planning system',
        'Planned and actual arrival time per route, with the drivers replaced by codes'
      ],
      why: 'Data minimisation means asking only for what the question needs. Late deliveries show up in delays per day and depot, or in planned against actual arrival per route, with drivers as codes. A full history “in case”, home addresses and the names of the slowest drivers are more personal data than the question needs, and a non-disclosure agreement does not make them necessary.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'The agreement the GDPR requires when you process personal data on the client’s behalf.' },
      kind: 'all',
      q: 'For which of these tasks do you need a processor agreement with the client, because you handle personal data on its behalf? Select all that apply.',
      options: [
        'Analysing sickness absence per named employee for a retailer',
        'Reading the temperature logs of a cold store, with no link to any person',
        'Going through customer complaint emails that contain names and phone numbers',
        'Counting pallets per warehouse zone from the stock system, without any names',
        'Reviewing the published annual report of a competitor of the client'
      ],
      answers: [
        'Analysing sickness absence per named employee for a retailer',
        'Going through customer complaint emails that contain names and phone numbers'
      ],
      why: 'A processor agreement is needed when you process information about identifiable people on the client’s behalf: absence per named employee, and customers’ names and phone numbers in complaints. Temperature logs, pallet counts without names and a published report contain no personal data.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Replacing names with codes so people can’t be identified directly.' },
      kind: 'best',
      q: 'Your project has ended. On your laptop are the client’s stop logs, pseudonymised with codes. The agreement says to delete data at the end, but you would like to keep them to test a forecasting model for another client. What is the best action?',
      options: [
        'Delete them as agreed, and ask the client in writing if you want to keep anything',
        'Keep them, since pseudonymised data is no longer personal data',
        'Keep them in an encrypted folder in your own cloud storage, where only you can read them',
        'Pass them on to the other client without the codes, so that it can compare its own stops with them'
      ],
      answer: 'Delete them as agreed, and ask the client in writing if you want to keep anything',
      close: 'Keep them in an encrypted folder in your own cloud storage, where only you can read them',
      why: 'The agreement says where data lives and when it goes, and what you learn at one client stays there. Pseudonymised data can still be traced back to people, and a private cloud is not where the agreement lets the data live. If you want to keep or reuse anything, ask the client in writing first.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'best',
      q: 'A utility’s operations director asks you to interview 30 planners about their workload, to feed a plan that, as he tells you in confidence, will cut ten posts. It is not public yet. He wants you to tell the planners the interviews are “to improve how we work”. Which response is best?',
      options: [
        'Run the interviews as asked and use his wording, so that you do not break his confidence or his trust in you',
        'Refuse the assignment, because the planners are being kept in the dark about what the interviews are really for, and you cannot take part in that',
        'Run them only if he either tells the planners beforehand what the plan may mean for jobs, or holds the interviews until he can',
        'Run the interviews with his wording, but quietly tell a planner you trust what the plan will probably mean for the team'
      ],
      answer: 'Run them only if he either tells the planners beforehand what the plan may mean for jobs, or holds the interviews until he can',
      close: 'Refuse the assignment, because the planners are being kept in the dark about what the interviews are really for, and you cannot take part in that',
      why: 'Two legitimate values clash: your confidence to the director and honesty to the planners. Going ahead with his wording makes you part of the misleading, and a quiet warning breaks his confidence. Refusing at once ends the conversation before he has had a choice. What serves both is a real choice for him: say beforehand what the plan may mean, or wait until he can.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'A choice where two legitimate values clash, so no option is clean.' },
      kind: 'all',
      q: 'Which of these situations are real dilemmas, where two legitimate values clash, rather than plain wrongs? Select all that apply.',
      options: [
        'The sponsor asks you to remove the three worst-scoring departments from a chart before it goes to the board, so that the message stays clear',
        'A team lead tells you in confidence that she plans to leave, and the sponsor asks whether any key people might go',
        'You are asked to invoice five days that were never worked, so that the work stays within the client’s budget line for this quarter',
        'The rota that saves the most clashes with school hours for 15 operators; a gentler one saves a third less. The sponsor asks which you recommend'
      ],
      answers: [
        'A team lead tells you in confidence that she plans to leave, and the sponsor asks whether any key people might go',
        'The rota that saves the most clashes with school hours for 15 operators; a gentler one saves a third less. The sponsor asks which you recommend'
      ],
      why: 'Removing departments from a chart and invoicing days not worked are plain wrongs: you simply do not do them. Keeping a confidence against being honest with the sponsor, and a savings target against the interests of staff, are two legitimate values in conflict, so no option is clean and you have to think it through.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Ending your part in an assignment because you can’t stand behind what is asked.' },
      kind: 'best',
      q: 'You write the final report for a manufacturer’s board. The sponsor’s new shift plan missed its target at three of the four pilot sites. He accepts your report but asks you to change “three of the four sites” to “most sites” in the summary. The table with all four sites stays in the appendix. What is the best response?',
      options: [
        'Withdraw: once the sponsor edits your wording, the report is no longer yours and you cannot stand behind it any more',
        'Accept “most sites”, because it is still true, and keep the full table with the four sites in the appendix',
        'Accept “most sites” and drop the table, so that the summary and the appendix match',
        'Insist on “three of the four sites” word for word in the summary, and say that you will otherwise stop working on the report'
      ],
      answer: 'Accept “most sites”, because it is still true, and keep the full table with the four sites in the appendix',
      close: 'Insist on “three of the four sites” word for word in the summary, and say that you will otherwise stop working on the report',
      why: 'Withdrawing is the last step, and most conflicts end earlier. “Most sites” is a fair description of three out of four, and the table shows the facts, so you can stand behind it. Dropping the table would hide the evidence, and an ultimatum over a wording you can accept escalates a dispute that is not there.'
    },
    {
      id: 'b29',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'No public fight, no stories at the next networking event.' },
      kind: 'best',
      q: 'You withdrew from an assignment after a disagreement over a report. Months later, a journalist writing about the consulting trade asks why you left that assignment. What is the best answer?',
      options: [
        'A short version of what happened with all names left out, since a reader cannot tell which client it was about',
        'That you do not discuss a former client’s affairs, and that the assignment was not the right fit in the end',
        'The full story, because you have left the assignment and are no longer bound by it, and the facts are on your side',
        'The story off the record, after he has promised that it will not be printed'
      ],
      answer: 'That you do not discuss a former client’s affairs, and that the assignment was not the right fit in the end',
      close: 'A short version of what happened with all names left out, since a reader cannot tell which client it was about',
      why: 'Confidentiality continues after you leave. Even without names, readers can often tell who is meant, and “off the record” protects nothing once you have said it. A short, neutral answer keeps your name and the client’s information safe.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Withdrawing is the last step: raise it in private first, put it on paper, and hand over the work done.' },
      kind: 'best',
      q: 'A sponsor asks you to put your name to a growth forecast that he will show to a lender. Your own data says the forecast is about 30% too optimistic. He is not open to changing it today. What is the best next step?',
      options: [
        'Withdraw today with a short letter, because you cannot stand behind the forecast and you do not want your name linked to it',
        'Ask his CFO to overrule him, since a lender is involved',
        'Meet him alone, show your data, offer a version of the forecast you can sign, and put your concern in a short note',
        'Sign with a footnote saying that your own estimate is lower, and leave it to the lender to read the footnote'
      ],
      answer: 'Meet him alone, show your data, offer a version of the forecast you can sign, and put your concern in a short note',
      close: 'Withdraw today with a short letter, because you cannot stand behind the forecast and you do not want your name linked to it',
      why: 'Withdrawal is a last step. First raise it alone with the sponsor, factually, in writing and with an alternative you can stand behind; if that fails, talk to a peer and then withdraw. A footnote lets the lender be misled by your name, and going over his head ends the relationship before it has had its chance.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'A problem close to the one you solved, which you saw while doing the work.' },
      kind: 'all',
      q: 'During a project to cut changeover time at a dairy, you notice that the cold-store stock records are often wrong. That is outside your scope. Which of these are sound ways to bring it up? Select all that apply.',
      options: [
        'At the close-out meeting, in two sentences with what you saw, asking whether they want to talk about it',
        'Midway through the project, press the sponsor to widen the scope so that you can fix it too',
        'In your final report, in a short section of other observations, with the evidence',
        'In every weekly meeting, until the sponsor agrees to a second project',
        'Check the records yourself on a few evenings and hand over the findings as a free extra'
      ],
      answers: [
        'At the close-out meeting, in two sentences with what you saw, asking whether they want to talk about it',
        'In your final report, in a short section of other observations, with the evidence'
      ],
      why: 'An adjacent problem that you saw while doing the work is the honest way to more work, if you raise it once and at the right moment: at close-out or in the final report, with the evidence, and the client decides. Pressing for a wider scope midway, raising it at every meeting and doing the work unpaid are all selling, or giving your time away.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Unpaid contact after a project to check the result holds, without a pitch.' },
      kind: 'best',
      q: 'Four months after you finished a project, the client’s finance controller e-mails you: could you “quickly” rebuild the savings tracker for two new production lines? You estimate it would take four days. What is the best way to handle it?',
      options: [
        'Build it over a few evenings and send it as a thank-you for a good relationship',
        'Give her half an hour of pointers by phone, and offer to build it properly as a short paid job',
        'Send a quote for four days at your usual day rate the same day, without first asking what she needs',
        'Explain that you do not take on work once a project has been closed'
      ],
      answer: 'Give her half an hour of pointers by phone, and offer to build it properly as a short paid job',
      close: 'Send a quote for four days at your usual day rate the same day, without first asking what she needs',
      why: 'A short call of pointers is goodwill and belongs to follow-up; four days are work, and doing them for free teaches the client that your time costs nothing. A short paid job keeps the door open for both sides. Quoting at once without asking what she needs is a sales call, and refusing closes the way to the next project.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The days a client pays for, usually 120–140 a year for an independent.' },
      kind: 'best',
      q: 'You aim for a yearly revenue of €175,000 at €1,400 a day. You have about 210 working days, and selling, admin and learning will take 40% of them. Which conclusion about the numbers is best?',
      options: [
        'It is easy: the 210 days available leave plenty of room for the 125 billable days that you need',
        'It is not possible: only 40% of the 210 days is left to bill, which is 84 days, far too few',
        'It is not possible: at €1,400 a day you would need 175 billable days, and you have fewer than that',
        'It is just possible, with no slack: you need 125 billable days and can bill about 126 of them'
      ],
      answer: 'It is just possible, with no slack: you need 125 billable days and can bill about 126 of them',
      close: 'It is easy: the 210 days available leave plenty of room for the 125 billable days that you need',
      why: 'With 40% non-billable, 60% of 210 days is left: about 126 billable days. €175,000 divided by €1,400 is 125 days, which is just within your capacity, with no room for sickness, a late start or a quiet month. So the plan needs a higher rate, a lower target or more days.'
    },
    {
      id: 'b34',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'A one-page story of a project with numbers before and after, used with permission.' },
      kind: 'best',
      q: 'You are collecting case histories for your practice. Which line, to be used with the client’s permission, is the best?',
      options: [
        'Order picking at a 250-person warehouse: 4.8 to 3.1 minutes per order in five months by regrouping pick zones; “it stuck”, says the operations director',
        'Ran 14 workshops with 120 employees over a year, and handed the management team a 60-page report with 35 recommendations at the end',
        'Cut warehouse costs by a double-digit percentage at a leading retailer, to the great satisfaction of its whole management team',
        'Order picking at a 250-person warehouse now takes 3.1 minutes per order, the best in the group, since we introduced our own five-step method there in the spring'
      ],
      answer: 'Order picking at a 250-person warehouse: 4.8 to 3.1 minutes per order in five months by regrouping pick zones; “it stuck”, says the operations director',
      close: 'Order picking at a 250-person warehouse now takes 3.1 minutes per order, the best in the group, since we introduced our own five-step method there in the spring',
      why: 'A strong case gives the situation and the result in numbers, before and after, what you did, and a sentence from the client. Activity figures say what you did, not what changed; a claim without a starting point cannot be checked; and an end figure alone, without a before or a client’s word, proves little.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'The share of your proposals that turn into work, such as one in three.' },
      kind: 'best',
      q: 'In March you have four proposals out and none in preparation. Your win rate is one in four, and to stay fully booked you need a new project to start every month. Which conclusion is best?',
      options: [
        'Four proposals cover the next four months, so there is no need to write more now',
        'Wait for the four answers before you decide whether to write more proposals, so that no time goes into proposals you may not need',
        'Expect about one win, so a gap is likely around a quarter from now unless you write more proposals now',
        'Raise your day rate on the open proposals, so that the one you win pays for the empty months as well'
      ],
      answer: 'Expect about one win, so a gap is likely around a quarter from now unless you write more proposals now',
      close: 'Wait for the four answers before you decide whether to write more proposals, so that no time goes into proposals you may not need',
      why: 'With one win in four, four proposals give you about one project, not four. A dip in the pipeline shows as empty months about a quarter later, so the time to write proposals is now. Waiting costs weeks, and a higher rate lowers your win rate even further.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'A claim about a problem that people could disagree with.' },
      kind: 'all',
      q: 'You are choosing titles for articles. Which of these state a point of view that clients could dispute? Select all that apply.',
      options: [
        'Waiting times fall faster when the discharge planner reports to the ward, not to the bed office',
        'Why operational excellence matters more than ever in a sector under pressure',
        'Five trends in warehouse automation that every plant manager should know about in 2027',
        'Most safety stock is held to cover forecast politics, not demand variation',
        'What we learned from twenty years of improvement projects in industry and healthcare',
        'Stop reporting average lead time: it hides the orders that hurt your customer'
      ],
      answers: [
        'Waiting times fall faster when the discharge planner reports to the ward, not to the bed office',
        'Most safety stock is held to cover forecast politics, not demand variation',
        'Stop reporting average lead time: it hides the orders that hurt your customer'
      ],
      why: 'A point of view says something that people could disagree with, and could be wrong about. A general topic, a list of trends and a summary of your career give readers no position to accept or reject.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'built on your own anonymised cases and budgeted as time' },
      kind: 'all',
      q: 'You want to write an article about a project at a regional bus operator, the only one in its province with an electric depot. Which details in your draft would still make the client recognisable, even with its name left out? Select all that apply.',
      options: [
        'That it is the only operator in its province with an electric depot',
        'That late departures fell by about a third in five months',
        'The name of the town where the depot stands',
        'That the main cause was the way break rosters were built',
        'The exact fleet size, 143 buses, and the date the depot opened'
      ],
      answers: [
        'That it is the only operator in its province with an electric depot',
        'The name of the town where the depot stands',
        'The exact fleet size, 143 buses, and the date the depot opened'
      ],
      why: 'In a small group, a detail such as the only electric depot, the town or an exact fleet size makes a client recognisable without its name. The pattern you found and the size of the effect point to nobody. Remove what identifies the client, and ask it to read the text before it goes out.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Giving your ideas away freely, because clients hire you to apply them.' },
      kind: 'best',
      q: 'A prospect says: “Why would I pay you for the assessment template? You give it away in your article.” What is the best reply?',
      options: [
        'You are right, I will take the template out of the article and offer it only to clients',
        'The template in the article is a simplified version; the complete template is part of the paid method I use with clients',
        'The article is marketing, and the real value of my work lies in methods that I do not publish',
        'The template is the easy part; the work is filling it with your own data and getting your people to act on it'
      ],
      answer: 'The template is the easy part; the work is filling it with your own data and getting your people to act on it',
      close: 'The template in the article is a simplified version; the complete template is part of the paid method I use with clients',
      why: 'Giving ideas away is the point of thought leadership: clients pay you to apply them to their situation, not to hear them. Making the free version look smaller or hiding methods turns generosity into a teaser, and withdrawing the template admits that the article had no value.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Known, repeatable problems where the client buys efficiency (Maister).' },
      kind: 'match',
      q: 'Match each request to the kind of work it is, in Maister’s terms.',
      pairs: [
        [
          'A utility must comply with a new regulation that nobody in the sector has handled yet, and wants fresh thinking',
          'Brains work'
        ],
        [ 'A manufacturer wants an adviser who has led three similar plant moves to guide its own', 'Grey-hair work' ],
        [ 'A retailer wants a standard stock-count audit done at the lowest possible cost per store', 'Procedure work' ]
      ],
      why: 'A new problem where the client pays for fresh thinking is brains work. A problem seen before, where experience is what is bought, is grey-hair work. Known, repeatable work where the client buys efficiency is procedure work, and prices tend to fall as work drifts that way.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'The share of your revenue that comes from your biggest client.' },
      kind: 'best',
      q: 'Your yearly revenue is €210,000. Your biggest client pays €84,000 and your second €60,000. Which conclusion is best?',
      options: [
        'It is fine: the usual warning level is half of your revenue, and at 40% you are comfortably below that level of concern',
        'Concentration only matters when two clients together pass half of your revenue, and here they do, at 69%, so you must cut back at once',
        'It is a legal problem: above 25% the tax authority treats you as an employee',
        'At 40% you are above the one-third rule of thumb, so start bringing it down, because it makes saying no harder'
      ],
      answer: 'At 40% you are above the one-third rule of thumb, so start bringing it down, because it makes saying no harder',
      close: 'It is fine: the usual warning level is half of your revenue, and at 40% you are comfortably below that level of concern',
      why: '€84,000 is 40% of €210,000. The common rule of thumb says one client above about a third is a risk, and certainly above half, because losing it hurts and saying no to it gets hard, which costs independence. It is a rule of thumb, not a law, and false self-employment depends on how you work, not on a percentage.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Ask early how the choice will be made, and by whom.' },
      kind: 'mc',
      q: 'A hospital’s procurement team has invited three firms to quote for a lean project, with a price table and a three-page limit. Before you write, which step is most useful?',
      options: [
        'Ask what the other two firms charge per day, so that you can stay just below them and win on price',
        'Ask who will score the quotes and on what, and whether you may take the sponsor through your outline',
        'Use the three pages for your method and models, since procurement will check the approach first of all',
        'Offer a discount up front, so that procurement can see that your price is already sharp'
      ],
      answer: 'Ask who will score the quotes and on what, and whether you may take the sponsor through your outline',
      why: 'Purchasing departments often compare quotes on price alone, so find out before you write how the choice is made and by whom. Then the three pages can answer what the deciders look at, and the sponsor can carry your outline into the room. Rivals’ rates, a method-heavy document and an upfront discount do nothing for that.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'A situation where your own gain could bend the advice you give.' },
      kind: 'best',
      q: 'A client asks you whether it should extend its contract with an IT supplier. Your own firm earns a fee from that same supplier for an unrelated project. What is the best way to handle this?',
      options: [
        'Give the advice that the data supports and mention nothing, since the other project has no bearing on this question',
        'Advise against the extension, so that nobody can say you favour the supplier',
        'Tell the client in writing about your firm’s project for the supplier before you advise, then give your advice with the reasoning',
        'Decline to advise on the extension at all, since your firm earns from the supplier and the client could never be sure of your motives'
      ],
      answer: 'Tell the client in writing about your firm’s project for the supplier before you advise, then give your advice with the reasoning',
      close: 'Give the advice that the data supports and mention nothing, since the other project has no bearing on this question',
      why: 'Your firm’s income from the supplier is a link that could bend your advice, or look as if it does. Disclose it in writing before you advise, and let the client weigh your advice knowing the link. Sound advice is still not independent while the link stays hidden; a deliberately negative answer bends the advice the other way, and declining takes away advice that the client needs.'
    }
  ],
};
