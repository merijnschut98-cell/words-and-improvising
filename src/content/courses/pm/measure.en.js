// pm.measure (EN): Measure, the M of DMAIC: seeing the current process, the baseline and its data plan, flow and waste in numbers, and data you can trust.
export default {
  lessons: [
    {
      id: 'pm.measure.walk',
      gist: 'Measure turns the agreed problem into a picture and a number; you start by walking one item through the process and spotting the wastes.',
      title: 'Walking the process',
      pre: [
        {
          q: 'Define gave you a signed charter with the goal, the scope and the SIPOC of a connection process. A manager says the team can go straight to solutions. What does the Measure phase add that you do not have yet?',
          options: ['A picture of how the process runs today and a number to compare against later', 'A list of root causes, checked against data from the process', 'A shortlist of solutions the team can start to pilot', 'A stakeholder list with the names of the people who will resist the change, per department'],
          answer: 'A picture of how the process runs today and a number to compare against later',
          why: 'Measure shows the current state: a picture and a number. Root causes belong to Analyse and solutions to Improve. The charter and stakeholders came from Define, so those are not what is missing.',
        },
      ],
      parts: [
        {
          id: 'walk',
          title: 'See first, then measure',
          teach: ['In the procedure, a connection request runs in five straight steps. Follow one real request and you see the form printed, left in a tray for two days and retyped. Procedures show the process as it should run; the walk shows how it runs.\n\nSo start Measure on foot: follow one item, such as a request, from the first to the last step of the SIPOC from Define, the page that puts the process on one sheet. Talk to the people who do it.', 'Measure is the second phase of DMAIC: Define, Measure, Analyse, Improve, Control. Define fixed the problem, the goal and the scope, so what is in the project and what is not. Measure delivers the current state: how the process really runs today, in a picture (the process map) and in numbers (the baseline, with a plan for the data). Without that starting line you cannot show later that anything got better.'],
          why: ['A procedure describes how the work is supposed to run. Detours, waiting and retyping only appear in practice and are written down nowhere, so you only see them by following a real item.', 'An improvement is the difference between before and after. If you did not record the before ahead of any change, you cannot rebuild it later.'],
          simpler: ['Think of a route on a map. On the map the road runs straight, but only when you walk it yourself do you meet the detour, the closed bridge and the muddy stretch.', 'Think of losing weight. If you do not weigh yourself before you start, you cannot say after three months how much is gone. The first weighing is the starting line every later weighing is compared with.'],
          ask: ['r2'],
        },
        {
          id: 'eight',
          title: 'The eight wastes',
          teach: ['Look through the lens of waste, in Lean the word muda: work that takes time or money and adds nothing the customer pays for. At a bottling plant a pallet of finished product drives to the warehouse, back to the packing hall and then to the dock. The customer gets nothing from those trips. That is transport: moving things without gaining anything.', 'There are eight wastes: transport, inventory (too much lying around), motion (people walking or reaching), waiting, overproduction (making more or earlier than needed), overprocessing (doing something twice or too elaborately), defects and unused talent. The first seven are the list from Ohno, the man behind the Toyota production system. The eighth, the ideas and skills of people that nobody asks for, was added later in the West.'],
          why: ['The customer is the yardstick. A step adds value if the customer would miss it when it was gone. What nobody wants to pay for costs time and money and yields nothing.', 'Ohno looked at material and machines in a factory, so his list is about those. That people have ideas that go unused was added later as a waste of its own.'],
          simpler: ['Think of a restaurant bill. You pay for the meal you got, not for the plate that fell in the kitchen or the dish that was cooked twice. Whatever you would not have wanted to pay for is waste.', 'Think of a kitchen crew. You can count how much food went in the bin, but also how many good ideas from the dishwasher were never heard. The second is harder to see, but costs just as much.'],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'office',
          title: 'Waste in the office',
          teach: ['In an office, waste rarely looks like a pile on the floor. It looks like this: a file passed between five people (transport), a pile of open requests (inventory), searching for a document (motion), a request lying in an inbox (waiting), a report nobody reads (overproduction), the same data typed into two systems (overprocessing), a form sent back for a missing field (defects) and a planner’s idea nobody asks for (unused talent).'],
          why: ['In a factory, waste lies in plain sight as piles. Office work is information in systems and inboxes, so waiting and retyping leave no trace you can see.'],
          simpler: ['Think of a traffic jam and a full inbox. You see the jam straight away, from the road. Only the owner sees the inbox, while people are waiting for an answer there too.'],
          pictures: [
            {
              id: 'pm.measure.walk.wastes',
              alt: 'Table of the eight wastes with an office example of each: transport, inventory, motion, waiting, overproduction, overprocessing, defects and unused talent.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'At a grid operator you walk one small-business connection request, from the customer’s online form to the confirmation of the connection date. The form is printed and carried to the planning desk (transport). It lies two days in a tray (waiting). A planner types the data again into the design system (overprocessing). The customer gets three e-mails about a missing cable-route drawing (defects). A senior designer who knows a shortcut for these requests is never asked (unused talent).\n\nFive wastes in one request, and none of them is in the procedure.',
          },
          ask: ['r1'],
        },
        {
          id: 'system',
          title: 'The system, not the person',
          teach: ['In a factory it looks like this: crates moved twice, a full buffer (a stock of parts next to the machine), walking to the tool crib, a machine waiting for material, parts made ahead of demand, extra polishing, scrap, an operator never asked how the set-up could be better. Some work that adds nothing has to stay, such as a legal safety check.', 'Waste lives in the system, not in the person. Whoever waits or retypes is doing what the way the work is set up makes them do. So tell the team what gets in the way, not who is wasting, and show them your notes first.'],
          why: ['A legal requirement does not depend on what the customer wants to pay for. The law forces the step, so it stays even though it adds nothing for the customer.', 'People follow the sequence, systems and hand-overs they were given. The cause of the waiting therefore lies in that set-up, and blame does not change it.'],
          simpler: ['Think of the seat belt in a car. It does not get you home faster, but you keep it on because the rule demands it. In the same way a check that adds nothing for the customer stays.', 'Think of a traffic jam. The driver in the jam is not the cause: the road is too narrow for the traffic. You fix it by changing the road, not by punishing the drivers.'],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear on projects: “We know this process by heart. Why would we walk it?”',
      recall: [
        {
          q: 'At a bottling plant a finished pallet is driven to the warehouse, then back to the packing hall and then to the dock. The customer gets nothing from these trips. Which waste is this?',
          options: ['Motion: people walk more than the work needs', 'Transport: the pallet is moved without gaining anything', 'Inventory: finished goods pile up before they are wanted', 'Waiting: the pallet stands idle before the next step'],
          answer: 'Transport: the pallet is moved without gaining anything',
          why: 'Moving things from place to place is transport. Motion is about people walking or reaching, so it fits a technician fetching a key, not a pallet on a truck.',
        },
        {
          q: 'A planner types the data of a request into the design system, although the same data is already in the form system. According to the eight wastes, what is this?',
          options: ['Overproduction: more data than the customer asked for', 'Defects: the first system holds wrong data', 'Unused talent: the planner could have built an interface', 'Overprocessing: the same data typed into two systems'],
          answer: 'Overprocessing: the same data typed into two systems',
          why: 'Doing a step twice that the customer does not value is overprocessing. Nothing is wrong with the data, so it is not a defect, and no extra product is made.',
        },
        {
          q: 'You are new on a project and want to start Measure well. What is the first thing you do on the walk?',
          options: ['Interview the process owner and draw the procedure as written', 'Pull the average lead time from the system and plot it on the SIPOC, then ask the team to explain it', 'Follow one real item from the first to the last SIPOC step and write down what you see', 'Show the team the new design and collect their reactions'],
          answer: 'Follow one real item from the first to the last SIPOC step and write down what you see',
          why: 'The walk shows how the process runs, not how it should run. The procedure and the system average hide the waits and rework, and a new design belongs to Improve.',
        },
        {
          q: 'Ohno listed seven wastes at Toyota. Which one was added later as the eighth?',
          options: ['Unevenness: workload that swings between rush and idle time', 'Unused talent: ideas and skills of people that nobody asks for', 'Overburden: asking people or machines for more than they can sustain', 'Overproduction: making more or earlier than the next step needs'],
          answer: 'Unused talent: ideas and skills of people that nobody asks for',
          why: 'Unevenness (mura) and overburden (muri) are two other Lean ideas, not wastes in the list of eight. Overproduction is one of Ohno’s original seven.',
        },
        {
          q: 'At a factory you see a legal safety check that adds nothing to the product. A colleague wants to drop it, “because the customer does not pay for it”. What do you say?',
          options: ['Right: what the customer does not pay for goes', 'It adds nothing for the customer, but it has to stay because the law requires it', 'It stays until the operator says it is unnecessary', 'It stays if the team itself thinks it is good'],
          answer: 'It adds nothing for the customer, but it has to stay because the law requires it',
          why: 'A legal requirement stays even when the customer does not pay for it. Not every step without customer value can go; first you look for what gets in the way.',
        },
      ],
      practice: [
        {
          q: 'You follow a request and explain the wastes to a colleague. Match each situation to the kind of waste.',
          kind: 'match',
          pairs: [
            ['A form is printed and carried to another department', 'Transport'],
            ['A request lies in an inbox for two days', 'Waiting'],
            ['A report nobody reads', 'Overproduction'],
            ['A planner’s idea nobody asks for', 'Unused talent'],
          ],
          why: 'Moving without gain is transport and lying still is waiting. Making what nobody uses is overproduction, and ideas nobody asks for are unused talent.',
        },
        {
          q: 'You follow a connection request from the form to the confirmation. Which of what you see is waste? Select all that apply.',
          kind: 'all',
          options: ['A designer calculates the connection', 'The same data is typed into two systems', 'A planner confirms the date to the customer', 'The form goes back to the customer for a missing field', 'The customer gets the confirmation of the connection date'],
          answers: ['The same data is typed into two systems', 'The form goes back to the customer for a missing field'],
          why: 'Retyping is overprocessing and sending a form back is a defect. Calculating and confirming the date is work the customer pays for.',
        },
      ],
      situation: {
        scene: 'You are the new project lead at a grid operator, and the charter is signed. The team lead of connection requests says: “We know this process by heart, a walk is a lost day. Just pull the numbers from the system.”',
        ask: 'What do you say?',
        model: '“The system tells us how long a request takes, not why. Let me follow three requests from the form to the confirmation with the people who work on them, and write down what I see. That is half a day, and then we all look at the same picture. After that we choose which numbers to measure.”',
        rubric: ['Says what system data cannot show', 'Asks to follow real items with the people who work on them', 'Offers a small, time-boxed plan'],
        pushback: {
          lines: ['“If you write down all the waste you see, people will feel accused.”', '“Three requests prove nothing. The problem is the average.”'],
          model: '“Fair. I will write down what gets in the way, not who does it, and show you the notes first. Three requests do not give an average, they give the reasons behind it: we then pick the numbers that show how often each one happens.”',
          rubric: ['Takes the worry about blame seriously', 'Separates waste in the system from people', 'Explains what a few items add to an average'],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds why you walk the process before you measure anything.',
      terms: [
        {
          term: 'Current state',
          def: 'How the process really runs today, in a picture and in numbers, before any change.',
        },
        {
          term: 'Waste',
          def: 'Work that takes time or money and adds nothing the customer pays for (in Lean: muda).',
        },
        {
          term: 'Eight wastes',
          def: 'Transport, inventory, motion, waiting, overproduction, overprocessing, defects and unused talent.',
        },
      ],
    },
    {
      id: 'pm.measure.map',
      gist: 'A process map with times per step shows lead time, process time and the share of work that arrives complete and accurate.',
      title: 'A process map with times',
      pre: [
        {
          q: 'In a seven-step process every step takes under an hour of work, yet a request needs nine working days from start to end. What does a map with times per step show you first?',
          options: ['Which employee is the slowest at their step, so that the team can talk to them', 'That the steps should be done in parallel', 'That most of the nine days is waiting between steps', 'Which step needs the most people'],
          answer: 'That most of the nine days is waiting between steps',
          why: 'If each step takes under an hour, seven steps cannot make nine days of work. The rest is waiting between steps. Who is slow or which step has most people says nothing about that.',
        },
      ],
      parts: [
        {
          id: 'lanes',
          title: 'The map with lanes',
          teach: ['At a grid operator a connection request passes customer service, the planning office, design and the crews. Draw that as a swimlane map: one lane per person or department, a box per step and arrows for the hand-offs. A hand-off is the moment work passes from one lane to the next. Draw on paper, with the people who do the work. A map made at a desk shows the procedure, not the process.', 'Under each box you put data. Process time: the hours of real work in the step. Waiting time: how long the item lies before the next step. The number of hand-offs, because each hand-off is a chance to wait or to lose something. And % complete and accurate (%C&A): the share of items that arrive usable at the next step, without repair or return. If 7 of 10 requests arrive complete, that is 70%.'],
          why: ['Each lane is a person or department with its own priorities. What happens between two lanes belongs to nobody, so the waiting often sits on the arrows between the lanes.', 'A step can be fast and still cost a lot if part of the items come back. Process time counts only the hours in the step; %C&A counts how much work has to be redone later.'],
          simpler: ['Think of a relay race. Each runner covers their stretch fast, but the time goes into passing the baton: who waits for whom? You only see those moments at the changeover.', 'Think of a baker making cakes. Each takes an hour, but the filling was missing from some and they go back in the oven. The baker’s clock does not show that extra work.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'totals',
          title: 'Lead time and process time',
          teach: ['Then add up. Lead time is the elapsed time from start to end, waiting included. Process time is the sum of the work. Take seven steps with a lead time of 9 working days (72 hours) and 3.5 hours of work: 3.5 ÷ 72 is 4.9%. The work is less than 5% of the time; the other 95% is waiting.', 'Over several steps you multiply the %C&A. If step 1 gives 90% and step 2 gives 80%, then 0.9 × 0.8 = 72% of the items get through both without repair. Adding or averaging would hide that more than a quarter of the items need rework somewhere.'],
          why: ['A step only starts when someone is free, so an item stands still for most of its time between the steps. The work itself stays short while the waiting adds up.', 'What step 2 sees is only what step 1 let through correctly. So you take the share of step 2 from what was left: the shares multiply, they do not add.'],
          simpler: ['Think of a parcel in the post. It spends only a moment in the sorting machine, yet the journey takes days. The rest of the time it sits in a bin or drives around. The time sits between the handlings.', 'Think of two sieves one after the other. The first lets most of the sand through, and so does the second. But the second only sees what the first let through, so the part that gets all the way through is smaller than either part alone.'],
          pictures: [
            {
              id: 'pm.measure.map.times',
              alt: 'Flow of the seven steps of a connection request, each with its process time, from receive and log to confirm the date.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'You map one connection request at a grid operator. Seven steps, with process time in hours: receive and log (0.25 hours), check completeness (0.5 hours), design the connection (1.5 hours), write the quote (0.5 hours), customer accepts (0.25 hours), schedule the crew (0.25 hours), confirm the date (0.25 hours). Together 3.5 hours.\n\nThe request needs 9 working days from form to confirmation. The longest wait, 3.6 days, sits in the hand-off to design; another 2 days pass before the check. At the check, only 7 in 10 requests arrive complete: the other 3 go back to the customer. That rework is in none of the 3.5 hours.',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'source',
          title: 'Where do the times come from?',
          teach: ['Take a few real items, timed with timestamps from the system or by the people at the desk, rather than a manager’s estimate. A time from memory is usually too good. Write the source next to each number and mark an estimate as an estimate. Then anyone can check your map.'],
          why: ['People remember the work they did and forget the waiting and the repairs. A time from memory mostly counts the good moments; a timed item counts everything.'],
          simpler: ['Think of your commute. From memory you say half an hour, but with a stopwatch the traffic light, the jam and the parking come on top. Only what you measure gives the real number.'],
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear on projects: “Every step is quick. It is just that the whole thing takes forever.”',
      recall: [
        {
          q: 'A request has a lead time of 80 working hours and a process time of 4 hours. What share of the lead time is process time, in percent?',
          number: 5,
          tolerance: 0.1,
          unit: '%',
          why: '4 ÷ 80 = 0.05, so 5%. The other 95% is waiting, which is where improvement usually starts.',
          hint: 'Divide the process time by the lead time.',
        },
        {
          q: 'Three consecutive steps pass 90%, 80% and 95% of their items complete and accurate. What share of the items gets through all three without repair or return?',
          options: ['About 88%: the average of the three shares', 'About 80%: the weakest step sets the whole', 'About 68%: you multiply the three shares', 'About 95%: the best step sets what is left at the end'],
          answer: 'About 68%: you multiply the three shares',
          why: 'You multiply: 0.90 × 0.80 × 0.95 = 0.684, so 68.4%. The average or the weakest step does not show that almost a third of the items need rework somewhere.',
        },
        {
          q: 'You want the times for your map. A manager offers to give you the process times from memory this afternoon. What do you do?',
          options: ['Time a few real items, and note the source next to each number', 'Accept them, and ask the manager to sign the numbers off', 'Use the procedure’s target times, because they are agreed', 'Wait for the system average, and add a margin for waiting'],
          answer: 'Time a few real items, and note the source next to each number',
          why: 'Times from memory are usually too good, and target times describe how it should run. A few real items with their source can be checked by anyone; a signed guess is still a guess.',
        },
        {
          q: 'On your map step 2 shows a process time of 0.5 hours and a %C&A of 70%. What does the 70% tell you that the 0.5 hours does not?',
          options: ['That step 2 runs at 70% of its capacity, so it still has room for more requests', 'That 70% of the process time in step 2 is real work', 'That the step needs a second person for 30% of the items', 'That 3 in 10 items leave step 2 incomplete and cost extra work or a return'],
          answer: 'That 3 in 10 items leave step 2 incomplete and cost extra work or a return',
          why: '%C&A is the share that arrives usable at the next step. The missing 30% is rework or a return that the process time of 0.5 hours does not show.',
        },
      ],
      practice: [
        {
          q: 'You explain to a new colleague what goes under each box of the map. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Process time', 'The hours of real work in a step'],
            ['Waiting time', 'How long an item lies before the next step'],
            ['Hand-off', 'The moment work moves to the next lane'],
            ['% complete and accurate', 'The share of items that arrive usable at the next step'],
          ],
          why: 'Process time counts the work and waiting time the lying still, a hand-off is the change between two lanes and %C&A says how many items get through without repair.',
        },
        {
          q: 'Your map shows 9 working days of lead time, 3.5 hours of process time and a %C&A of 70% at the check. What can you conclude? Select all that apply.',
          kind: 'all',
          options: ['The people in the steps work too slowly', 'The work itself is less than 5% of the lead time', 'Most of the time goes to waiting between the steps', 'The check takes the longest, because it has the lowest %C&A', 'Part of the requests come back from the check for repair'],
          answers: ['The work itself is less than 5% of the lead time', 'Most of the time goes to waiting between the steps', 'Part of the requests come back from the check for repair'],
          why: 'With 3.5 hours of work in 72 hours the work is under 5% and the rest is waiting. A %C&A of 70% means 3 of 10 come back. The map says nothing here about slow people or the longest step.',
        },
      ],
      situation: {
        scene: 'You show your first map to the team lead of connection requests. She says: “Seven steps, 3.5 hours of work: that is fast. The map must be wrong, because our customers complain about weeks.”',
        ask: 'What do you say?',
        model: '“The steps are fast, I agree, and that is exactly what the map shows. The 3.5 hours are the work; the 9 days are the waiting between the steps and the requests that go back to the customer. Let us check it on five requests from last month, with the stamps in the system, and see where they lay still.”',
        rubric: ['Separates process time from lead time', 'Points to waiting and rework as the gap', 'Proposes to check on real items together'],
        pushback: {
          lines: ['“Waiting is not our fault. It is the other department that is slow.”', '“Do we really need the %C&A? Nobody counts that.”'],
          model: '“The map shows where it waits, not who is to blame; the other department is part of the same request. And that is why %C&A matters: nobody counts it, yet 3 in 10 requests going back explains a lot of the days. We can count it on a sample this week.”',
          rubric: ['Keeps the map neutral on blame', 'Explains why %C&A is worth counting', 'Offers a small sample to count it'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what a process map with times shows that the system average does not.',
      terms: [
        {
          term: 'Swimlane map',
          def: 'A process map with one lane per person or department, showing who does which step and where work changes hands.',
        },
        {
          term: 'Hand-off',
          def: 'The moment work passes from one person or department to the next, a chance to wait or to lose something.',
        },
        {
          term: '% complete and accurate',
          def: 'The share of items that reaches the next step usable, without a fix or a return (%C&A).',
        },
      ],
    },
    {
      id: 'pm.measure.vsm',
      gist: 'Choose the map type, the request family and the width by where volume and pain are, and say what the map leaves out.',
      title: 'Which map, how wide',
      pre: [
        {
          q: 'Your charter covers all connection requests, but one request family has most of the customer complaints and the rest do not. Before you draw anything, what do you decide first?',
          options: ['Which request family you map, so that the map stays one process', 'Which department has the most steps, so you map the biggest part first', 'Which step to improve first, so the walk can start with it', 'Which complaints to answer first, so that customers see a quick response'],
          answer: 'Which request family you map, so that the map stays one process',
          why: 'One map shows one flow, so you choose a family that follows the same steps. Improving a step comes after Analyse, department size does not decide what you map, and answering complaints is not mapping.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Which map, which family',
          teach: ['A sponsor says: “map the process.” That can be done in three ways. A SIPOC, from Define, puts the process on one page. A swimlane map shows who does what and where work crosses a border. A value stream map (VSM) adds the flow of information and, in factories, of material, with a timeline underneath. Pick the lightest map that answers the question of the charter: a VSM costs days, a swimlane map hours.', 'Also pick one request family, not the process in general. A family is a group of items that follow the same steps, such as business connections or heat-pump connections. Take the family where customers wait the most: volume times lead time. A map of everything becomes a drawing of exceptions.'],
          why: ['A map costs time in proportion to its detail. With the lightest map that answers the question, you keep time for the measuring itself.', 'A map shows one flow. If items differ in their steps, so many variants end up mixed together that you see nothing, so you pick one family.'],
          simpler: ['Think of a route planner. For the way to the neighbours you do not need a map of all Europe. You take the map with just enough detail to answer your question, no more.', 'Think of a bookcase with all the books mixed up. You only see order when you look at one shelf, for example just the cookbooks. One family of requests is one shelf.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'width',
          title: 'How wide you look',
          teach: ['Inside your own unit a connection request takes 10 working days, but the customer waits 20, because the municipality needs 10 days for a permit. That difference is the width of the map. Door to door follows the work inside your own unit. End to end follows it from the customer’s request until the customer has the result, across departments and sometimes companies.', 'End to end shows where the time goes, but you own less of it. Too wide and nobody owns the map; too narrow and the biggest wait may lie outside it. The %C&A also looks different when wide. The rolled %C&A is the product of all steps: 90%, 95% and 95% gives about 81%, but with steps of 80% and 85% added it is only 55%.'],
          why: ['The customer waits for the whole chain, not for your unit. What waits outside your unit counts just as heavily for the customer.', 'Every step that is added removes a part of what gets through. That is why the rolled figure drops faster than you can see from any one step.'],
          simpler: ['Think of a parcel you order. The shop sends it within a day, but the courier takes a week. If you measure only up to the shop door, you miss the week you feel as the customer.', 'Think of a team of runners who nearly always pass the baton well. With each extra runner there is one more changeover where it can go wrong. The chance the baton arrives well drops with every runner.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'data',
          title: 'Which data',
          teach: ['Timing real items is slow but accurate. System data from an ERP (the company system for orders and stock) or a ticket system is fast and covers thousands of items, but it records when someone booked, not when the work was done. Use system data for the lead time and a few timed items to check it. If they disagree, the stamp cannot be trusted.'],
          why: ['A system notes the moment of booking. People often book later, in a batch or at the end, so the stamp lags behind the work.'],
          simpler: ['Think of a timesheet you fill in on Friday afternoon for the whole week. The sheet says Friday, but the work happened on Monday. A system stamp says when someone wrote, not when they worked.'],
          ask: ['r1'],
        },
        {
          id: 'exceptions',
          title: 'When it is not a flow',
          teach: ['Low volume with a lot of variation, such as 90 housing-estate projects a year that all differ, gives no flow. Map the common core instead and list the variants.', 'Work that crosses companies, such as a permit from a municipality, needs their cooperation to be mapped from inside. Map your own side, draw their step as one box with the waiting time you see and say it is not yours.'],
          why: ['A flow exists when many items follow the same steps. With 90 different projects each is its own route, so there is no common path to draw.', 'Without permission you do not know what happens behind the municipality’s desk. Drawing what you can only guess gives false detail; one box with the measured waiting time is honest.'],
          simpler: ['Think of a garden shed that is built differently every time. You cannot make a standard drawing of it. You can write down what every shed needs, such as a foundation and a roof.', 'Think of a parcel that goes via the neighbour. You do not know what the neighbour does. You do not draw guesses about their work; you write down how long it stays with them.'],
          example: {
            kind: 'faded',
            text: 'A grid operator has three request families. A: small business, 1,200 requests a year, lead time 9 working days. B: new housing estates, 90 a year, lead time 120 days, every project different. C: heat pumps and solar feed-in, 1,500 a year, lead time 20 days and 40% of all complaints. Your sponsor wants the whole process mapped in two weeks.',
            ask: 'Which family do you map, how wide, and with which data?',
            reveal: 'Customer waiting is volume times lead time: A is 1,200 × 9 = 10,800 request-days, B is 90 × 120 = 10,800, C is 1,500 × 20 = 30,000. C has the most waiting and the most complaints, so you map C. B is as large in request-days, but 90 different projects are no single flow, so you list B as a later question.\n\nGo end to end for C, from the customer’s form to the connection date, because the permit of the municipality is part of the wait. Take the lead time of the last 1,500 requests from the system and time ten items by hand to check it.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear on projects: “Just map everything, then we can see what matters.”',
      recall: [
        {
          q: 'You are the project lead and have two analysts for three weeks. The sponsor wants all four request families mapped as swimlane maps with times. What is the best answer?',
          kind: 'best',
          options: ['Map the four families on one SIPOC, because it is quick and shows the whole process', 'Map the family with the most waiting and complaints, and list the others as later questions', 'Map the largest family door to door, because your unit owns the whole of it', 'Map two families side by side, because a comparison between families is the strongest evidence'],
          answer: 'Map the family with the most waiting and complaints, and list the others as later questions',
          close: 'Map the four families on one SIPOC, because it is quick and shows the whole process',
          why: 'Two analysts and three weeks give one map with times that you can stand behind. The SIPOC for all four is close, because it is quick; it wins when the sponsor first needs to see how the families differ, but it has no times, so it is no baseline.',
        },
        {
          q: 'System stamps show a lead time of 9 days for family A, but the desk says “it takes weeks”. Systems record when people book. What settles it best?',
          options: ['Use the system data, because thousands of items beat a few', 'Use the desk’s estimate, because people know the work', 'Let both sides agree on one lead time in the next meeting', 'Time ten recent items by hand and compare them with their stamps'],
          answer: 'Time ten recent items by hand and compare them with their stamps',
          why: 'Ten timed items show whether the bookings follow the real work. A big sample of a doubtful stamp is still doubtful, and an agreed number settles opinions, not facts.',
        },
        {
          q: 'Door to door, the three steps of your unit pass 90%, 95% and 95% complete and accurate. End to end adds two steps outside your unit, at 80% and 85%. The sponsor wants the map that shows why customers get incomplete work. Which width do you choose, and why?',
          options: ['Door to door: the 81% is what your unit owns, so it is the number you can change', 'End to end: the rolled %C&A drops from about 81% to 55%, and the drop is outside your unit', 'Door to door: the outside steps average 82.5%, close to your own, so they add little', 'Either width: a rolled %C&A is a product, so the order and width of the steps do not matter'],
          answer: 'End to end: the rolled %C&A drops from about 81% to 55%, and the drop is outside your unit',
          why: 'Door to door is 0.90 × 0.95 × 0.95 = 0.81; end to end multiplies in 0.80 × 0.85 and gives 0.55. The question is what customers get, so the map must include where the loss happens. What your unit owns comes after you have seen it, an average hides the multiplication, and the order of steps does not matter but their number does.',
        },
        {
          q: 'The permit step of the municipality takes 10 of the 20 days of family C. The municipality has not agreed to be mapped. How do you show the step on an end-to-end map?',
          options: ['Leave the permit off the map, because you cannot change what you do not own', 'Map their steps from what the staff tell you, to make the map complete', 'Draw it as one box with its wait, marked as outside the company', 'Draw your own steps and put the permit wait in a footnote'],
          answer: 'Draw it as one box with its wait, marked as outside the company',
          why: 'The sponsor must see that 10 of 20 days sit there, so it belongs on the map as a box. Mapping their steps without consent invents detail, and a footnote hides the largest wait.',
        },
      ],
      practice: [
        {
          q: 'A colleague asks what the three maps and the family mean. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['SIPOC', 'The whole process on one page'],
            ['Swimlane map', 'Who does what and where work crosses a border'],
            ['Value stream map (VSM)', 'Also the flow of information and material, with a timeline'],
            ['Request family', 'A group of items that follow the same steps'],
          ],
          why: 'A SIPOC is the page, the swimlane map shows who does what and the VSM adds information, material and a timeline. The family is the group of items you draw one map for.',
        },
        {
          q: 'You choose how wide to make the map of family C. What is true? Select all that apply.',
          kind: 'all',
          options: ['End to end shows where the customer waits, also outside your own unit', 'With door to door you own more of what you map', 'A map that is too wide often has no owner', 'Door to door shows the waiting at the municipality', 'A map that is too narrow can miss the biggest wait'],
          answers: ['End to end shows where the customer waits, also outside your own unit', 'With door to door you own more of what you map', 'A map that is too wide often has no owner', 'A map that is too narrow can miss the biggest wait'],
          why: 'End to end shows the whole wait but you own less of it; door to door is yours but may miss the biggest wait. The municipality is outside your own unit, so door to door does not see it.',
        },
      ],
      situation: {
        scene: 'At the start of Measure the sponsor, a department head, says: “Map everything from the customer’s form to the connection, all request types, by next Friday.” You have two analysts for one week.',
        ask: 'What do you say?',
        model: '“A map of everything becomes a drawing of exceptions, and we need numbers we can defend. Give me one week for the family with the most waiting and complaints, end to end, with times from real items. Then we decide together which family follows. Which family do your customers complain about most?”',
        rubric: ['Explains why one family beats everything', 'Offers a map with times in the time available', 'Asks the sponsor for the pain and agrees the next family'],
        pushback: {
          lines: ['“If I map only one family, the other managers will say I favour that team.”', '“A full map is what the board expects to see.”'],
          model: '“Then we choose the family on a rule we state: volume times lead time, plus the complaints. I will show that sum for every family on page one of the map, so the others see why. For the board, a SIPOC of all families frames the problem and the full map follows for the first family.”',
          rubric: ['Names a neutral rule for the choice', 'Shows the sum for every family', 'Offers the board a frame and the first full map'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you map one request family end to end and not everything.',
      terms: [
        {
          term: 'Value stream map',
          def: 'A map of the flow of work and of information with a timeline underneath, showing lead time and process time per step (VSM).',
        },
        {
          term: 'Request family',
          def: 'A group of items that follow the same steps, such as small-business connections, mapped together.',
        },
        {
          term: 'End to end',
          def: 'Mapping from the customer’s request until the customer has the result, across departments and sometimes companies.',
        },
        {
          term: 'Rolled %C&A',
          def: 'The product of the %C&A of all steps: the share of items that goes through without a fix or a return.',
        },
      ],
    },
    {
      id: 'pm.measure.exposes',
      gist: 'A current-state map makes waste and ownership visible across departments, so it is political; agree who has seen it before the sponsor does.',
      title: 'What the map exposes',
      pre: [
        {
          q: 'Your end-to-end map shows 40% of the waiting time in the hand-off to the design department, whose manager sits in the steering group. When should that manager first see the map?',
          options: ['At the steering group, so that everyone sees the same map at the same moment', 'After the steering group, once the sponsor has decided what to do', 'Not before the Analyse phase has found the cause of the waiting', 'Before the steering group, in a one-to-one, with the numbers and the source'],
          answer: 'Before the steering group, in a one-to-one, with the numbers and the source',
          why: 'A manager who is surprised in front of peers defends instead of listens. A one-to-one first lets them check the numbers. Showing it after the sponsor decides, or never, takes away their say.',
        },
      ],
      parts: [
        {
          id: 'political',
          title: 'Why a map is sensitive',
          teach: ['Your map shows 3.6 of the 9 days of waiting in the hand-off to the design department. The design manager reads: design is slow. That is how a map across departments works: it shows who waits for whom, so it is not neutral. The data is about the system, but people read it as a verdict on their team.', 'The waiting in one lane is often the work of another lane. If 30% of the requests arrive incomplete from intake, part of the waiting at design is rework that began elsewhere. Draw that as a loop between intake and design: both lanes get their share of the waiting and nobody is blamed unfairly.'],
          why: ['A number on a lane reads as a verdict on the people in that lane. People defend what they take as blame, even when nobody meant it that way.', 'Work lies where it piles up, but the cause is often earlier in the chain. Only when you draw the return do you see where the waiting began.'],
          simpler: ['Think of a delayed train shown on the board at a station. The station looks guilty, even though the train left late. A number at a place reads as blame on that place.', 'Think of a traffic jam at an exit. The exit looks like the cause, but the flow comes from an accident further back. Only when you draw the whole road do you see where it really began.'],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'Owner and order',
          teach: ['Decide who the map owner is. A map by the project leader is the adviser’s picture; a map the lane owners (the managers of the lanes) have checked is theirs too. Ask each owner: “Who works this step and has seen this map?” and “Whose number is this waiting time?” Corrections you accept make the map stronger.', 'Also decide the order of showing. The people in the map see it before the sponsor, one on one, with the numbers and where they come from. In the steering group, the meeting where the sponsor and managers discuss progress, nothing should be a surprise. A map shown to the sponsor first teaches the line that you report on them.'],
          why: ['A map only you have checked stays your picture. Only when the people who do the work have gone through it do they recognise it as theirs.', 'Someone surprised with a number in front of colleagues starts defending. One on one he can check the numbers calmly and comes with substance.'],
          simpler: ['Think of a route description you write for your neighbours. Only when they have walked it and corrected it is it their route too. Without them it stays your story.', 'Think of a bad grade you first see in the classroom, in front of everyone. You start defending yourself. If you see it at home first, you can look at it calmly and respond.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'detail',
          title: 'Maps as delay',
          teach: ['Watch for making maps as a way of not deciding. A third map of the same process, or the wish for more detail, can postpone a choice that is already clear. The quote step takes 0.5 hours of 72: a finer map of it changes nothing about what you will do. Ask: “which decision would a finer map change?” If the answer is none, stop.'],
          why: ['A map is a means to support a choice. If extra detail does not change the choice, it only costs days and holds up the decision.'],
          simpler: ['Think of a shop where you already know you will take the red coat. Trying on ten more coats changes nothing, it only costs time. You postpone your choice by carrying on looking.'],
          ask: ['r1'],
        },
        {
          id: 'signoff',
          title: 'The signature at the tollgate',
          teach: ['A tollgate (a phase gate) is the moment when the sponsor decides whether the phase is done and the project may go on. Use the map as the tollgate agreement of Measure: sponsor and lane owners sign that this is how the process runs now. Write on the same page what the map leaves out.', 'The signature means: this is the starting point. It does not mean the map is perfect and not that a solution is approved. A signed map can no longer be disputed at the end of the project as “not how it was”.'],
          why: ['A phase may only close when someone with authority accepts that the result is right. Without that, every later phase rests on a picture that can still be disputed.', 'A signature fixes what is true now. What you compare against later then does not have to be proven again.'],
          simpler: ['Think of a hand-over form for a rented home. Tenant and landlord sign that the state on arrival is like this. What the form does not describe, you add separately.', 'Think of a photo of the home before the renovation starts, signed by both sides. Later there is no argument about how the kitchen looked. The photo does not say it was nice, only how it was.'],
          example: {
            kind: 'faded',
            text: 'Your map of connection requests shows 9 days of lead time, of which 3.6 days (40%) is waiting in the hand-off to the design department. The design manager sits in the steering group, which meets on Thursday. Last quarter he told the sponsor that his team is “the only department that is always on time”. You have a draft on Monday.',
            ask: 'Who sees the map in which order, and what do you take with you?',
            reveal: 'First the design manager, on Tuesday, one-to-one, with the 3.6 of 9 days and the ten timed items behind it. Ask “whose number is this waiting time?” and let him correct what he can show. Next the other lane owners, so no lane is surprised. Then the sponsor, before Thursday, with the corrected map and the same question.\n\nIn the steering group the map has no surprise, and you ask for the signature for the Measure tollgate. If the design manager shows that part of the waiting is requests that arrive incomplete, you draw that: the wait is shared, and that is more accurate and more fair.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear on projects: “Why do I see this map for the first time in the steering group?”',
      recall: [
        {
          q: 'Your map shows 3.6 of 9 days of waiting in the hand-off to design. The design manager says: “That is incomplete requests from intake, not our waiting.” You can show that 30% arrives incomplete. How do you draw it?',
          options: ['Keep the waiting in the design lane, and add a note about the incomplete requests from intake', 'Split the wait: draw the incomplete-request return as a loop between intake and design', 'Remove the waiting from the map until the dispute is settled', 'Draw the waiting in the intake lane, because it is the source'],
          answer: 'Split the wait: draw the incomplete-request return as a loop between intake and design',
          why: 'The loop shows what really happens and gives both lanes their share. A note leaves the number under design, removing it hides a wait of 3.6 days, and moving it to intake only shifts the blame.',
        },
        {
          q: 'The sponsor asks for a more detailed map of the quote step, “to be sure”, but the step takes 0.5 hours of 72. What do you ask first?',
          options: ['How many days the more detailed map may take to draw', 'Whether the quote lane owner has time to join the mapping', 'Which decision a more detailed map of this step would change', 'Whether the detail can be taken from the system instead'],
          answer: 'Which decision a more detailed map of this step would change',
          why: 'A finer map is only worth its days if it can change a choice. The step is under 1% of the lead time, so the honest answer is probably none. Effort, availability and data source come after that.',
        },
        {
          q: 'It is Tuesday. Your map goes to the steering group on Thursday. Which order of showing is the best choice?',
          kind: 'best',
          options: ['The lane owners one-to-one, then the sponsor, then the steering group', 'The sponsor first, then the steering group, because the sponsor decides', 'The lane owners and the sponsor together in one session on Wednesday', 'The steering group alone, with a note that lane owners can react afterwards'],
          answer: 'The lane owners one-to-one, then the sponsor, then the steering group',
          close: 'The lane owners and the sponsor together in one session on Wednesday',
          why: 'One-to-one lets each owner check the numbers without losing face, so nobody is surprised on Thursday. A joint session on Wednesday is close and wins when the owners already work well together and there is no history of blame.',
        },
        {
          q: 'You are at the Measure tollgate. The sponsor asks what the signature on the current-state map means for the project. Which answer is correct?',
          options: ['That the map is perfect and the process can no longer be questioned by anyone in the project', 'That the improvements on the map are approved for the project', 'That the map is the property of the sponsor and goes to the board', 'That the lane owners accept it as how the process runs now, with what it leaves out noted'],
          answer: 'That the lane owners accept it as how the process runs now, with what it leaves out noted',
          why: 'The signature is agreement on the starting point, not on a solution and not on perfection. That is why you note what the map leaves out. Approving improvements belongs to Analyse and Improve.',
        },
      ],
      practice: [
        {
          q: 'Your map goes to the steering group on Thursday. Which steps do you take before then? Select all that apply.',
          kind: 'all',
          options: ['Send the map to the steering group first and ask for comments', 'Show the manager of the lane with the most waiting the numbers and the source one on one', 'Accept that manager’s corrections if he can show them', 'Show the other lane owners the map, so that no lane is surprised', 'Change the map so the lane with the most waiting looks better'],
          answers: ['Show the manager of the lane with the most waiting the numbers and the source one on one', 'Accept that manager’s corrections if he can show them', 'Show the other lane owners the map, so that no lane is surprised'],
          why: 'The people in the map see it first, one on one, and correct what they can show. The steering group gets it after that, and bending the map to spare someone makes it unreliable.',
        },
        {
          q: 'You are working on the map of the current state. Match each situation to what you do.',
          kind: 'match',
          pairs: [
            ['The manager says the waiting is incomplete requests from intake', 'Draw the return as a loop between intake and design'],
            ['The sponsor wants a finer map of a step that takes little time', 'Ask which decision the map would change'],
            ['The map goes to the steering group on Thursday', 'Show the managers involved first, one on one'],
            ['You close the Measure phase', 'Have sponsor and lane owners sign that this is how it runs now'],
          ],
          why: 'Each situation has its own move: the loop shares the waiting, the question about the decision stops needless detail, showing it one on one first avoids a surprise and the signature fixes the starting point.',
        },
      ],
      situation: {
        scene: 'Thursday’s steering group is two days away. The sponsor says: “Send me the map today, and I will present it myself. It is cleaner that way.” The design manager has not seen it yet.',
        ask: 'What do you say?',
        model: '“I would rather the design manager sees it first, one-to-one tomorrow, with the numbers behind it. Then he can correct what he can show, and nobody is surprised in the room. After that I will send you the final version tomorrow evening, with a one-page sheet saying what the map leaves out. Is that fine?”',
        rubric: ['Takes the sponsor’s wish seriously', 'Proposes the owner sees it first, with the numbers', 'Keeps the sponsor on time and with a clear page'],
        pushback: {
          lines: ['“If I wait for his comments, the map gets watered down.”', '“He will only fight about the numbers. Let him do that in the meeting.”'],
          model: '“Corrections are only accepted if he can show the data, and I decide which ones are valid. A fight in the room costs more than one in the corridor, and a number he has checked is harder to dispute later. I will tell you tomorrow evening what has changed and why.”',
          rubric: ['Sets a rule for accepting corrections', 'Compares a fight in the room with a conversation before', 'Promises the sponsor the changes with reasons'],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds why a current-state map across departments is political, and how you handle it.',
      terms: [
        {
          term: 'Map owner',
          def: 'The person who has checked a lane of the map and can say who works the step and whose number a wait is.',
        },
        {
          term: 'Tollgate agreement',
          def: 'The signature of sponsor and lane owners that the map shows how the process runs now, with what it leaves out noted.',
        },
      ],
    },
    {
      id: 'pm.measure.baseline',
      gist: 'A baseline is the current value of the project metric, measured the way you will measure it afterwards, with a definition anyone can repeat.',
      title: 'What a baseline is',
      pre: [
        {
          q: 'Your charter says the time to a connection quote must fall to a target value. A colleague wants to start the changes in week 1 and “measure how much better it got” at the end. What is the problem?',
          options: ['Without a baseline measured first, there is nothing to compare the end result with', 'The metric should be chosen after the changes, once you know what has improved most', 'A baseline is needed when the sponsor asks for one', 'The changes must wait until Analyse has found the causes'],
          answer: 'Without a baseline measured first, there is nothing to compare the end result with',
          why: 'The result is the difference between before and after, so the before must be measured first, in the same way. Choosing the metric afterwards invites picking whatever looks best, and the causes belong to Analyse, not to the start of the baseline.',
        },
      ],
      teach: ['In DMAIC, Define gave you a goal: from today’s value to a target value for one measure, the project metric. In Six Sigma that measure is often called Y. Measure finds out what today’s value really is: the baseline, the current value of the project metric, measured before you change anything. Without it the improvement has no starting line.', 'A baseline is measured the way you will measure afterwards, over a period long enough to show the normal swing, not one good or bad week. It is a few numbers with their conditions, such as “median 8 working days, range 3 to 21, over four weeks and 40 quotes”; the median is the middle value when you sort them. That period is the measuring period.', 'Make it exact with an operational definition: what counts, how it is measured, when and from which source. “Lead time of a quote” can start at the customer’s first mail or at the moment the request is complete, and end when the quote is sent or when the customer has it. Write one sentence that two people can follow and get the same number.', 'Measure before you change anything and keep measuring the same way. A baseline taken after the first changes describes a different process. If a definition changes during the project, for example with a new system, measure old and new side by side for a few weeks, so that you can link the two lines. In Control you prove the result against this number.'],
      example: {
        kind: 'worked',
        text: 'Define set the goal: the lead time of a connection quote must fall to 5 working days. In Measure you write the definition: lead time is the number of working days from the moment the request is complete, with all documents received, to the moment the quote is sent to the customer, taken from the time stamps in the planning system.\n\nYou measure the 40 quotes sent in four weeks. The baseline is a median of 8 working days, range 3 to 21. Now the goal has a starting line: from 8 to 5 working days, measured the same way at the end.',
      },
      said: 'What you hear on projects: “We all know it is slow. Let us start the changes and look at the result later.”',
      recall: [
        {
          q: 'Which of these is an operational definition of the project metric “time to quote”?',
          options: ['How quickly customers feel they receive their quote after they ask', 'The hours a planner needs to write a quote in the quote tool, from the first keystroke to the last click', 'The working days from a complete request to the quote sent, from the planning system’s time stamps', 'The monthly estimate of the team leads for the time to quote'],
          answer: 'The working days from a complete request to the quote sent, from the planning system’s time stamps',
          why: 'An operational definition says what counts, how, when and from which source. A feeling and an estimate cannot be repeated, and the hours to write a quote are process time, not the time to quote.',
        },
        {
          q: 'A colleague wants to take the baseline after the first quick fixes, “because the numbers are cleaner then”. What is wrong with that?',
          options: ['Nothing, as long as the quick fixes are listed with the baseline', 'You would measure a process that has already changed, so the starting line is better than the real one', 'The baseline would be measured by someone else than the people who do the work, so nobody in the team would trust it', 'Quick fixes are not allowed during Measure, so the numbers would be rejected'],
          answer: 'You would measure a process that has already changed, so the starting line is better than the real one',
          why: 'A baseline describes the process before any change. Listing the fixes does not undo them, and they are not forbidden, they only come after the baseline.',
        },
        {
          q: 'You measured the lead time of seven quotes: 4, 8, 6, 12, 5, 9 and 7 working days. What is the median?',
          number: 7,
          tolerance: 0.1,
          unit: 'working days',
          why: 'Sorted: 4, 5, 6, 7, 8, 9, 12. With seven values the fourth is the middle one.',
          hint: 'Sort the values and take the middle one.',
        },
        {
          q: 'Two analysts measure “lead time of a quote” from the same data and get 6 days and 11 days. What is the most likely reason?',
          options: ['They counted from different starting moments, because there is no operational definition', 'The sample of quotes was too small for either of them to be right, so the two numbers differ by chance', 'One of them used the wrong system for the data', 'Lead time varies too much to be measured'],
          answer: 'They counted from different starting moments, because there is no operational definition',
          why: 'From the same data, a gap like this comes from a different start or end point. Sample size and the wrong system would give other symptoms, and lead time can be measured when it is defined.',
        },
      ],
      situation: {
        scene: 'The sponsor says: “We already know it is slow. Start the changes this week, and at the end we will measure how much better it got.” You know there is no baseline yet.',
        ask: 'What do you say?',
        model: '“I agree it is slow, and I would like to be able to prove it got better. Let me first measure four weeks the way we will measure at the end, from the complete request to the quote sent. I will prepare the changes in the meantime, so we lose no time, and we start them when the baseline is done.”',
        rubric: ['Agrees with the urgency and keeps the sponsor on board', 'Explains that the end result needs a starting line measured the same way', 'Offers to prepare the changes in the meantime'],
        pushback: {
          lines: ['“Four weeks of waiting costs me four weeks of results.”', '“The system already gives a lead time. Why do we need a definition of our own?”'],
          model: '“The preparation is not lost: the changes are ready on day one. And the system lead time may count from the first mail, which is not what customers wait for. Give me ten items to check against the system this week, and if it matches, we can use its data and shorten the four weeks.”',
          rubric: ['Shows the time is not lost', 'Questions the system definition with a concrete check', 'Offers a faster route if the check passes'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why you measure a baseline before you change anything.',
      terms: [
        {
          term: 'Project metric',
          def: 'The one measure in the charter’s goal, from today’s value to a target value; in Six Sigma often called Y.',
        },
        {
          term: 'Baseline',
          def: 'The current value of the project metric, measured before any change and in the way it will be measured afterwards.',
        },
        {
          term: 'Operational definition',
          def: 'What counts, how it is measured, when and from which source, in a sentence two people can follow with the same result.',
        },
        {
          term: 'Measuring period',
          def: 'The stretch of time the baseline covers, long enough to show the normal swing.',
        },
      ],
    },
    {
      id: 'pm.measure.plan',
      gist: 'A data collection plan states per measure the source, the collector, how long and how many, and which splits you record now.',
      title: 'A data collection plan',
      pre: [
        {
          q: 'You are about to collect baseline data on quote lead time. Analyse will probably want to split it by request type and region. When do you record request type and region?',
          options: ['In Improve, once you know which split matters', 'For the slowest quotes only, to save collection time and to find out why they are late', 'Now, next to each lead time, because you cannot add them afterwards', 'Later, when Analyse asks for them, from the system'],
          answer: 'Now, next to each lead time, because you cannot add them afterwards',
          why: 'A split that was not recorded cannot be recovered, and the baseline would have to be redone. The system may not hold it, and recording it for the slowest quotes only would bias the comparison.',
        },
      ],
      teach: ['A data collection plan is a one-page table, one row per measure. The columns: what exactly, with its definition; source; who collects it; how long and how many; and how it is recorded, on a check sheet by hand or as an extract. Besides the project metric, record the splits now, such as request type, region, shift or product: afterwards you cannot get them back and the baseline must be redone. Choose them from your walk and from the theories of the people who do the work.', 'Existing data or collection by hand? System data is cheap and covers many items, but it records what people booked, with the definitions of that system. Collecting by hand costs days but follows your definition. Use system data when its definition matches yours and ten items you checked agree with it. A mix is common: the system for the metric, collection by hand for the reasons behind it.', 'How many and how long? Count what you can handle: 20 working days with about 10 requests a day give 200 records, enough to split by two or three factors, not by ten. For a run chart, about 20 to 30 points in time order is a workable minimum. Rare events need far more: many practitioners want at least 20 events in the baseline; it is a rule of thumb, not a law. If the numbers stay small, extend the period rather than lower the demand.', 'Seasons and one-off weeks. Summer weeks say little about the winter peak: plan the period so that it covers a normal time, or say which season it misses. An outage, a holiday or a storm is often known when you plan. Write in the plan how you mark such a week, with its reason, so that you do not have to guess afterwards. Whether the week counts, you judge when you sign off the baseline.', 'Test the plan. Run it for a day or two with the person who will collect. Does the definition work on real items? Does the check sheet fit on one page? Does the source hold the time stamps you counted on? Pilot first and then start the four weeks. An unreadable plan gives unusable data, and four weeks cannot be redone.'],
      pictures: [
        {
          id: 'pm.measure.plan.table',
          after: 'example',
          alt: 'Table of a data collection plan with three rows: lead time, request type and region, each with its source and who records it.',
        },
      ],
      example: {
        kind: 'worked',
        text: 'The plan for the quote lead time at the grid operator. Lead time in working days is taken from the planning system stamps, checked on ten items by hand, and recorded by the planner on duty. Request type is taken from the request form and recorded by the planner on duty. Region is taken from the postcode in the system and needs nobody.\n\nHow long: 20 working days. How many: about 10 requests a day, so some 200 records, counted per team and not per person. How recorded: one line per request on a check sheet and a weekly extract on Fridays.',
      },
      said: 'What you hear on projects: “We have the system. Just pull everything and sort it out afterwards.”',
      recall: [
        {
          q: 'A plan collects 12 requests a day for 15 working days. The sponsor asks how many records the baseline will hold, so you can decide whether to split it by region and type. How many records?',
          number: 180,
          tolerance: 0.1,
          unit: 'records',
          why: '12 × 15 = 180 records. That is enough to split by two or three factors, not by ten.',
          hint: 'Multiply the requests a day by the number of working days.',
        },
        {
          q: 'The plan says: “Source: the system”. A collector asks which time stamp to take. What is missing from the plan?',
          options: ['The name of the person who checks the collector', 'A definition that says which stamp starts and which stamp ends the lead time', 'A longer measuring period, so that the differences between the stamps average out', 'A second source, so the numbers are measured twice'],
          answer: 'A definition that says which stamp starts and which stamp ends the lead time',
          why: 'Without a definition each collector picks a stamp. A checker, a longer period or a second source do not remove that choice.',
        },
        {
          q: 'You plan four weeks of collection with one check sheet per planner. Before you start, what do you do?',
          options: ['Start with the whole team, and adjust the sheet after the first week', 'Send the plan to the sponsor for signature before anyone tries it', 'Ask the planners for their own suggestions and replace the plan with them', 'Run the plan for a day or two with one planner and fix what does not work'],
          answer: 'Run the plan for a day or two with one planner and fix what does not work',
          why: 'A short pilot finds unclear definitions and sheets that do not fit before four weeks of data depend on them. Adjusting after a week mixes two ways of recording, and a signature does not test anything.',
        },
        {
          q: 'After two weeks you have only 60 records instead of 100, because the team has been busy with another deadline. What do you do?',
          options: ['Lower the target to 60 records and start the analysis', 'Collect longer until you reach the planned number of records', 'Fill the missing records with the averages of the other weeks', 'Ask the planners to make the missing records from memory'],
          answer: 'Collect longer until you reach the planned number of records',
          why: 'The number of records follows from what you need to see, so you extend the period. Averages and memory invent data, and 60 records may be too few to split by factor.',
        },
      ],
      situation: {
        scene: 'The team lead of the planners says: “We have no time for check sheets. IT can give you an extract of everything, and you sort it out.” The extract does not hold request type.',
        ask: 'What do you say?',
        model: '“An extract is fine for the lead time, and I will check ten items by hand. But request type is not in it, and we will want to split by it later, so I need it now. It is one extra column on a sheet of one page. If the sheet takes more than a minute per request, we change the sheet, not the plan.”',
        rubric: ['Accepts the extract for what it holds', 'Explains why the missing factor must be recorded now', 'Limits the effort and offers to change the sheet'],
        pushback: {
          lines: ['“A minute per request is 10 minutes a day for each planner. We do not have that.”', '“Can you not guess the request type from the postcode afterwards?”'],
          model: '“Then let me test it with one planner tomorrow, and we count the real seconds. If it is too long, a tick box instead of text brings it down. A guess from the postcode would put the wrong type on part of the records, and we would split the baseline on a guess.”',
          rubric: ['Takes the time pressure seriously and tests it', 'Offers a lighter way of recording', 'Explains why a guess would damage the split'],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds what goes in a data collection plan and why you record the splits now.',
      terms: [
        {
          term: 'Data collection plan',
          def: 'A one-page table with, per measure, its definition, source, who collects, how long, how many and how it is recorded.',
        },
        {
          term: 'Check sheet',
          def: 'A simple form on which a collector ticks or writes one line per item while the work happens.',
        },
        {
          term: 'Split',
          def: 'A factor recorded next to the measure, such as request type or region, so that Analyse can cut the data by it.',
        },
      ],
    },
    {
      id: 'pm.measure.delivery',
      gist: 'In a delivery project you measure the current state you must not lose and turn it into acceptance criteria for the tollgate.',
      title: 'Measuring in a delivery project',
      pre: [
        {
          q: 'You lead the move of family C, the heat pump requests, to a new request system. The sponsor says this is not an improvement project, so Measure can go. What do you measure anyway, before the old system is switched off?',
          options: ['The current lead time, the share of returned requests and the reports the planners rely on', 'The expected gain of the new system, so that the business case survives the tollgate', 'The wishes of the users, so that the requirements on the new system are fixed before the design', 'The causes of today’s delays, so that the new system does not take them over'],
          answer: 'The current lead time, the share of returned requests and the reports the planners rely on',
          why: 'Once the old system is off, today’s level can no longer be measured, and “at least as good as before” has no number. The business case belongs to Define, requirements to the design and causes to Analyse.',
        },
      ],
      teach: ['Not every project improves a running process. A delivery project, such as a line move, an ERP roll-out or a new substation, delivers something new and still walks the five phases of DMAIC. In Measure the question then changes: not “what is the problem in numbers”, but “what does the current process do that the new one must not lose”.', 'Measure the current state you must not lose. For a line move that is throughput and quality before the move, for an ERP cut-over lead time, service level and the reports and interfaces people rely on, for a switch-over the capacity. Measure with the definitions and the system of today, before the project changes anything. Afterwards there is no old number left to test against.', 'Turn them into acceptance criteria. “At least as good as before” can only be tested with a number: if family C now takes 20 working days, the criterion is at most 20 working days, measured with the same definition. Put the number, the source and who measures it next to each measure. Sponsor and process owner sign. What may deliberately get worse, you write down as well.', 'Keep Measure light, but separate. You need no map of everything and no months of data: pick the few measures the customer or the shop floor feels, take them from the old system and check ten items by hand. Ask the planners what they do next to the system, such as a spreadsheet of their own. That is often what the new system forgets.', 'When do you pass the tollgate? When every measure has a number with definition and source, every number has become an acceptance criterion, and sponsor and process owner have signed the list. If something cannot be measured, say so at the tollgate: the project is then judged later on an agreed estimate, not on a number that never existed.'],
      example: {
        kind: 'faded',
        text: 'The grid operator moves family C to a new request system, in six weeks. Now: 1,500 requests a year, about 30 a week, lead time 20 working days, 1 request in 5 comes back for missing data and the planners use two weekly reports. The sponsor says: “The old system goes off, so measuring is pointless. The new one is better.”',
        ask: 'What do you measure in Measure, and which acceptance criteria do you put on it?',
        reveal: 'From the old system take the lead time (20 working days), the share of returns (20%) and the throughput (30 a week), with today’s definitions, and check ten items by hand. At 30 a week and 4 weeks of lead time, about 120 requests are open. If after the move 150 are open at the same throughput, the lead time is 5 weeks, and so worse.\n\nTurn each measure into a criterion: lead time at most 20 working days, returns at most 20%, throughput at least 30 a week, both weekly reports usable. Sponsor and process owner sign. Four days of work is enough, because you only have to record today’s level.',
      },
      said: 'What you hear on projects: “This is not an improvement project, so we measure nothing and see later whether it is better.”',
      recall: [
        {
          q: 'Family C now has a lead time of 20 working days and 1 request in 5 comes back. The sponsor asks for an acceptance criterion for the cut-over. Which wording is testable and fits a delivery project?',
          options: ['Lead time of C at most 20 working days and returns at most 20%, measured with today’s definitions', 'Lead time and returns of C are lower than now, so that the new system is demonstrably better and the sponsor is content', 'Lead time of C at most 15 working days, so that the new system gives the customer something', 'After a month the planners report that the new system works at least as pleasantly as the old one'],
          answer: 'Lead time of C at most 20 working days and returns at most 20%, measured with today’s definitions',
          why: 'The criterion is today’s level as a number with the same definition. “Lower than now” has no limit, 15 days is an improvement goal that does not belong to this order, and a feeling is not a number.',
        },
        {
          q: 'The old system shows 120 open requests for family C at 30 finished a week. After the cut-over 150 are open at the same throughput. What is the lead time then, in working days, at 5 working days a week?',
          number: 25,
          tolerance: 0.5,
          unit: 'working days',
          why: '150 ÷ 30 = 5 weeks, so 25 working days. The old 120 ÷ 30 = 4 weeks is 20 working days, so the cut-over is 5 working days worse and misses the criterion.',
          hint: 'Divide the open requests by the weekly throughput.',
        },
        {
          q: 'You have four days for Measure on the move of family C, and the old system goes off in six weeks. What is the best approach?',
          kind: 'best',
          options: ['Take the measures from the old system, check ten items by hand and have them signed as criteria', 'Run old and new side by side for the first weeks and compare the measures of both afterwards', 'Draw a value stream map of family C, so that the waste in the current process is in the picture', 'Take the lead times from the supplier’s plan as the yardstick for the delivery'],
          answer: 'Take the measures from the old system, check ten items by hand and have them signed as criteria',
          close: 'Run old and new side by side for the first weeks and compare the measures of both afterwards',
          why: 'Four days and a fixed end date call for a light baseline from the old system, signed before the cut-over. Side by side is close and wins when both systems can be live at once and count with the same definition.',
        },
        {
          q: 'Next to the old system, the planners of family C keep a spreadsheet of their own with queues per request type. It is nowhere in the baseline. What do you do?',
          options: ['Find out with the planners what the spreadsheet does that the system does not, and make that a requirement for the delivery', 'Let the spreadsheet lapse at the cut-over, so that the team works in the new system and there is one source of truth', 'Use the system numbers and leave the spreadsheet, because it was not approved by the process owner', 'Send the spreadsheet to the supplier, so that they rebuild it in the new system'],
          answer: 'Find out with the planners what the spreadsheet does that the system does not, and make that a requirement for the delivery',
          why: 'What people do next to the system is part of the current state you must not lose. First understand what it does, then decide. Letting it lapse or rebuilding it without that understanding loses or doubles the work.',
        },
      ],
      situation: {
        scene: 'The project manager of the ERP cut-over says: “This is not an improvement project. Measure costs two weeks we do not have, and the new system is faster, we will see that for ourselves.” The cut-over of family C is in six weeks and the old system goes off after that.',
        ask: 'What do you say?',
        model: '“Precisely because the old system goes off, this is the last chance to get today’s number. I do not need two weeks but four days: lead time, returns and throughput of family C from the old system, with ten items checked by hand. Then after the cut-over we can show it is at least as good, and otherwise it is my opinion against the planners’.”',
        rubric: ['Admits this is not an improvement project', 'Says that today’s level can no longer be measured after the cut-over', 'Offers a short, bounded Measure with concrete measures'],
        pushback: {
          lines: ['“The new system measures everything itself, doesn’t it? We will have enough numbers later.”', '“If the old numbers are bad, the steering group will look at us.”'],
          model: '“The new system counts with its own definition, so we would compare two different rulers. If the old numbers are bad, we put them in the criterion as a lower limit: that protects the project, because we then deliver what was agreed, and the steering group hears it from us now.”',
          rubric: ['Explains that the new system counts with a different definition', 'Sets the old level as the agreed lower limit', 'Protects the project instead of hiding the number'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why, in a delivery project, you measure the current state before the old system is switched off.',
      terms: [
        {
          term: 'Delivery project',
          def: 'A project that delivers something new, such as a line move or an ERP roll-out, instead of improving a running process.',
        },
        {
          term: 'Current state you must not lose',
          def: 'On a delivery project, the performance of what exists today that the new situation must at least match.',
        },
        {
          term: 'Acceptance criterion',
          def: 'An agreed number with definition, source and method of measuring that the delivery must meet, derived from the current state.',
        },
      ],
    },
    {
      id: 'pm.measure.people',
      gist: 'Measuring people’s work needs the works council, data minimisation and a baseline both sides accept, because people change what they do when watched.',
      title: 'Measuring people’s work',
      pre: [
        {
          q: 'Your plan logs, per planner, how long each request sits on their desk, for the baseline. The company has a works council. What do you do first?',
          options: ['Ask the sponsor and HR whether the works council has to consent before you collect anything', 'Start collecting without names, and tell the works council when you present the baseline', 'Collect per planner, because individual data are the most accurate', 'Ask the planners for permission, which settles the matter'],
          answer: 'Ask the sponsor and HR whether the works council has to consent before you collect anything',
          why: 'A system that can check the performance of staff may need the works council’s consent, and that comes before collection. Permission from single planners does not replace it, and telling the council afterwards is too late.',
        },
      ],
      teach: ['When a measurement touches people’s work, the question changes from “what do we measure” to “what may we measure, and what will it do to the people”. In the Netherlands, article 27(1)(l) of the Works Councils Act (WOR) requires works council consent for systems that can observe or check attendance, behaviour or performance of staff. Ask the sponsor and HR early; councils take time. This is not legal advice: check with the company’s lawyer.', 'The GDPR asks for data minimisation: collect only the personal data you need for the purpose. For a process baseline you rarely need a name. Team, shift or request type is enough. Count per team instead of per person, keep the raw data in a protected project folder, and delete or anonymise it at closure. That also makes consent from the works council easier to get.', 'People change what they do when they know they are observed: the observer effect, known from the Hawthorne studies. An observed baseline is often better than normal, so the later gain looks smaller or is disputed. Measure long enough for the attention to fade and compare with earlier system data. People can also adjust the numbers, for example by booking a task as done early. Tell them what the data are for: improving the process, not judging individuals.', 'Is the baseline stable? Plot the points in time order first. A drift, a jump or a one-off week, such as an outage, a holiday or a storm, makes it two baselines instead of one. Mark one-off weeks with their reason and decide with the process owner: leave them out with a note, show with and without, or measure longer. Good enough for the tollgate means: definition written, source checked, normal swing visible, one-off weeks explained and a starting line that sponsor and process owner agree on.', 'Agree the baseline in writing at the tollgate. A baseline that is not signed off is disputed at the end: “that was an unusual period”, “that is not how we counted”. A one-page note with the definition, period, source, known issues and the signatures of sponsor and process owner protects the project and the people. Ask: “Who may see data per person?” and “What do we delete at closure?”'],
      example: {
        kind: 'faded',
        text: 'A planning team of 8 closes about 40 requests a week, the system average of the last 12 weeks. You plan two weeks of observation with a stopwatch beside each planner. In those two weeks the team closes 46 and 48 requests. The sponsor wants to use these two weeks as the baseline, “because the data are so good”. The works council has not been told about the stopwatch.',
        ask: 'What is wrong with this plan, and what do you do?',
        reveal: 'The observed weeks are 17.5% above the system average: (47 − 40) ÷ 40 = 0.175. People worked differently because they were watched, so this baseline is too high, and the real gain at the end would look 7 requests a week smaller, or be disputed. Use the 12 weeks of system data as the baseline and the observation only to understand the work.\n\nBefore anything with a stopwatch or data per person, ask the sponsor and HR whether the works council must consent. Observe per team, tell the team what the data are for and delete the notes at closure. Put the baseline on one page and have sponsor and process owner sign it.',
      },
      said: 'What you hear on projects: “Just put the names next to the numbers, then we can see who is slow.”',
      recall: [
        {
          q: 'The works council asks why the baseline needs data per planner. What is the strongest reply?',
          options: ['Because individual data are the most accurate, and we promise to use them fairly in the project', 'Because the sponsor already approved it in the charter', 'It does not: team counts answer the project question, and we delete the raw notes at closure', 'Because anonymous data cannot be trusted by the sponsor'],
          answer: 'It does not: team counts answer the project question, and we delete the raw notes at closure',
          why: 'Data minimisation says to collect only what the purpose needs, and a team count is enough for a process baseline. Promising fair use of personal data or pointing to the sponsor does not answer the council’s question.',
        },
        {
          q: 'The system shows an average of 40 requests closed per week over 12 weeks. During two observed weeks the team closed 46 and 48. By how many percent is the observed average above the system average?',
          number: 17.5,
          tolerance: 0.2,
          unit: '%',
          why: 'The observed average is (46 + 48) ÷ 2 = 47. The difference is 7, and 7 ÷ 40 = 0.175, so 17.5%.',
          hint: 'Take the average of 46 and 48 first, then compare it with 40.',
        },
        {
          q: 'The sponsor wants the baseline signed at the tollgate. The process owner refuses because the period contained an unusual month. What is the best step?',
          kind: 'best',
          options: ['Measure four more weeks, until the process owner accepts the period', 'Agree what makes the month unusual, mark it, and sign the baseline with and without it', 'Sign it without the process owner and note his objection in the report to the steering group', 'Drop the signature, because the data are what they are'],
          answer: 'Agree what makes the month unusual, mark it, and sign the baseline with and without it',
          close: 'Measure four more weeks, until the process owner accepts the period',
          why: 'Marking the month saves time and keeps both numbers visible, so the objection is settled with a fact. Measuring longer is close and wins when the unusual month cannot be shown in the data and four weeks cost little.',
        },
        {
          q: 'How do you best limit the observer effect in your baseline?',
          options: ['Observe the people who volunteer, so they feel at ease', 'Use the best observed week as the baseline, because it shows what the team can do when it tries', 'Tell people the observation is just for the baseline, so that they act normally', 'Measure long enough for the attention to fade, and compare against system data from before'],
          answer: 'Measure long enough for the attention to fade, and compare against system data from before',
          why: 'Attention fades with time and system data from before give an unwatched reference. Volunteers are not typical, the best week overstates normal and telling people to act normally does not make them.',
        },
      ],
      situation: {
        scene: 'The team lead of the planners wants you to log each planner’s time per request, “so we finally know who is slow”. The works council is not involved, and the baseline starts on Monday.',
        ask: 'What do you say?',
        model: '“I understand you want to see where it goes wrong. For the baseline, team counts give us the answer without names, and per-person logging may need the works council’s consent. Let me ask HR today. If we start per team on Monday, we lose nothing, and we avoid a conflict that would stop the whole project.”',
        rubric: ['Acknowledges the wish to find the cause', 'Names the works council and the team-level alternative', 'Keeps the Monday start'],
        pushback: {
          lines: ['“If we wait for the works council, nothing will ever happen.”', '“Slow people are the problem. The team counts will hide them.”'],
          model: '“The team counts start on Monday, so nothing waits. And if the data say the delay sits with a few people, we can discuss that with the council with facts. I would not want it to be the first thing they hear about this project.”',
          rubric: ['Shows that the work starts anyway', 'Offers a route for individual data with facts later', 'Protects the relationship with the council'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what you check before you measure the work of people, and why.',
      terms: [
        {
          term: 'Works council consent',
          def: 'The right of the works council to agree to systems that can observe or check attendance, behaviour or performance of staff (WOR art. 27).',
        },
        {
          term: 'Data minimisation',
          def: 'Collecting only the personal data you need for the purpose, as the GDPR asks.',
        },
        {
          term: 'Observer effect',
          def: 'People change what they do when they know they are watched, so a watched baseline is often better than normal.',
        },
      ],
    },
    {
      id: 'pm.measure.flowbasics',
      gist: 'Lead time, process time, work in progress, throughput and first pass yield are the few flow measures a project uses.',
      title: 'Lead time, process time and work in progress',
      pre: [
        {
          q: 'A request type has a lead time of 20 working days, and a planner’s actual work on one request adds up to 8 hours. What does that tell you?',
          options: ['The planners work too slowly, so the team needs more people to bring the lead time down', 'Almost all of the lead time is waiting, so the work is not the place to look first', 'The 8 hours must be cut by a quarter to reach the target', 'The lead time is wrong, because work cannot take 20 days'],
          answer: 'Almost all of the lead time is waiting, so the work is not the place to look first',
          why: '20 working days are 160 hours, so 8 hours of work is only 5% of the time. The rest is waiting. Adding people or trimming the 8 hours would hardly move the lead time.',
        },
      ],
      teach: ['In DMAIC, Measure also counts how work flows, because most project goals are flow measures: how long, how many, how often right. Lead time is the elapsed time from the moment an item enters until it leaves. Process time, or touch time, is the time somebody really works on it. For a heat-pump connection: 20 working days of lead time and 8 hours of process time.', 'In an office the lead time is often ten times the process time or more: 8 hours in 160 hours is a factor of 20. Work does not take long, it lies still. That is why a faster worker rarely shortens the lead time, while removing a wait does.', 'Work in progress (WIP) is the number of items started and not yet finished, such as 120 open requests. Throughput is the number of items finished per period, such as 30 requests a week. They are linked: more WIP at the same throughput means longer waiting. The next lesson calculates it.', 'First pass yield (FPY) is the share of items that goes through a step right the first time, without rework or return. If 90 of 100 requests pass the check at once, the FPY of that step is 90%. It shows the hidden work of doing things twice.', 'Takt time is the pace the customer asks for: the available working time divided by the number of items demanded. With 480 minutes and 60 orders to ship, takt is 8 minutes. You will meet it in the Engineering module on flow; here it is a reference: does the process deliver at the pace of demand?'],
      example: {
        kind: 'worked',
        text: 'Heat-pump connection requests at the grid operator. A request enters on a Monday and the customer gets the connection date four weeks later: a lead time of 20 working days. A planner’s real work on the request adds up to 8 hours, so the process time is 8 hours, 5% of the 160 hours.\n\nThe team has 120 open requests (work in progress) and finishes 30 a week (throughput). At the completeness check, 18 of 20 requests pass at once: a first pass yield of 90%. Five numbers, one picture of the flow.',
      },
      said: 'What you hear on projects: “Why count all that? Just tell me how many days it takes.”',
      recall: [
        {
          q: 'A team has 45 requests started and not finished, and finishes 9 requests a week. Which number is the throughput?',
          options: ['45 requests', '5 weeks', '9 requests a week', '9 of 45 requests'],
          answer: '9 requests a week',
          why: 'Throughput is what is finished per period. 45 is the work in progress, 5 weeks is what 45 ÷ 9 suggests for the lead time, and 9 of 45 is no measure at all.',
        },
        {
          q: 'A planner has 480 working minutes a day and customers ask for 60 quotes a day. What is the takt time, in minutes per quote?',
          number: 8,
          tolerance: 0.1,
          unit: 'minutes',
          why: 'Takt is available time divided by demand: 480 ÷ 60 = 8 minutes per quote.',
          hint: 'Divide the working time by the number of quotes demanded.',
        },
        {
          q: 'Out of 50 requests, 40 pass the completeness check at once and 10 go back to the customer. What is the first pass yield of the check, in percent?',
          number: 80,
          tolerance: 0.1,
          unit: '%',
          why: '40 ÷ 50 = 0.80, so 80%. The 10 requests that return are the hidden rework.',
          hint: 'Divide the items that pass at once by all items.',
        },
        {
          q: 'A request is worked on for 8 hours but needs 20 working days from start to end. A manager says: “Hire two faster planners.” Why will that barely shorten the lead time?',
          options: ['Most of the 20 days is waiting, and faster work only shrinks the 8 hours', 'Faster planners make more mistakes, so the first pass yield falls and rework grows', 'The lead time is set by the customer’s wishes, not by the team', 'Work in progress will rise when the planners work faster'],
          answer: 'Most of the 20 days is waiting, and faster work only shrinks the 8 hours',
          why: 'Of 160 hours only 8 are work, so a planner who needs 25% less time saves 2 hours. The wait between the steps is where the days sit.',
        },
      ],
      situation: {
        scene: 'The sponsor says: “Why do we need five different numbers? Just tell me how many days a request takes.”',
        ask: 'What do you say?',
        model: '“The days are the lead time, and I will give you that. But on its own it does not say why. If I add the hours of real work, the number of open requests and how many pass the check first time, you can see that most days are waiting, not working. Then we know where to look and what to promise.”',
        rubric: ['Gives the sponsor the number they asked for', 'Explains what the other numbers add', 'Links the numbers to where to look and what to promise'],
        pushback: {
          lines: ['“Five numbers is a lot to explain to the board.”', '“Planners say they are busy, so your waiting is wrong.”'],
          model: '“Then we show two on the front page: lead time and share of the time that is work. The rest stays in the appendix. Planners can be busy and requests can still wait: busy people work on other requests, and the waiting item lies in a pile. Let us look at one request together.”',
          rubric: ['Offers a short version for the board', 'Separates busy people from waiting items', 'Offers to check together on one request'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds the difference between lead time and process time, and why it matters.',
      terms: [
        {
          term: 'Lead time',
          def: 'The elapsed time from the moment an item enters until it leaves, waiting included.',
        },
        {
          term: 'Process time',
          def: 'The time somebody really works on an item, also called touch time.',
        },
        {
          term: 'Work in progress (WIP)',
          def: 'The number of items started and not yet finished.',
        },
        {
          term: 'Throughput',
          def: 'The number of items finished per period, such as per week.',
        },
        {
          term: 'First pass yield',
          def: 'The share of items that goes through a step right the first time, without rework or return (FPY).',
        },
        {
          term: 'Takt time',
          def: 'The pace the customer asks for: available working time divided by the number of items demanded.',
        },
      ],
    },
    {
      id: 'pm.measure.little',
      gist: 'Little’s law links lead time, work in progress and throughput; with process cycle efficiency and rolled yield it turns a map into three sentences.',
      title: 'Calculating flow',
      pre: [
        {
          q: 'A team doubles the number of open requests it accepts and finishes the same 30 requests a week. What happens to the lead time?',
          options: ['It stays the same, because the team works at the same speed and finishes the same number', 'It falls, because the team is busier and wastes less time', 'It rises a little, because more requests come in', 'It doubles, because lead time is the work in progress divided by the throughput'],
          answer: 'It doubles, because lead time is the work in progress divided by the throughput',
          why: 'With the same throughput, twice the pile means twice the waiting. The speed of the team has not changed, so a bigger pile cannot make it shorter.',
        },
      ],
      teach: ['Little’s law, after John Little (1961): on average, lead time = work in progress ÷ throughput. With 120 open requests and 30 finished per week, the lead time is 120 ÷ 30 = 4 weeks. It holds for any stable process: a shop, a queue, an office, a Kanban board. It says that to shorten the lead time at the same throughput you must reduce the work in progress.', 'The conditions: the process is stable, you use averages over the same period, and WIP and throughput count the same items. It is a relation between averages, not a promise for one request: one may take 2 weeks and another 8. If you know two of the three numbers, you can compute the third and use it as a check on your data.', 'Process cycle efficiency (PCE) is process time ÷ lead time. A request with 8 hours of work in 160 hours of lead time has a PCE of 5%. Texts on Lean often call 25% or more good for a process, and offices are usually far below that; treat it as a feeling, not a target. For a sponsor: “work happens in only 5% of the time”.', 'Rolled throughput yield (RTY) is the share of items that goes through all steps right the first time: multiply the first pass yields. Steps of 95%, 90% and 98% give 0.95 × 0.90 × 0.98 = 0.838, so 83.8%: about 16 in 100 items need rework somewhere. It is the same idea as multiplying the %C&A of the steps on the map.', 'What each tells the sponsor. Little’s law: lead time follows from the pile, so cut the pile, counted from where the customer starts waiting, or you only move the wait to the door. PCE: how much of the time is work. RTY: how much work is done twice. Choose one or two for the baseline, not all three, and measure them with the same definition afterwards.'],
      example: {
        kind: 'worked',
        text: 'One request type at the grid operator: 60 open requests and 20 finished a week. By Little’s law the lead time is 60 ÷ 20 = 3 weeks, or 15 working days of 8 hours, 120 hours. The work on one request adds up to 6 hours, so the PCE is 6 ÷ 120 = 5%.\n\nThree steps pass 95%, 90% and 98% of their items first time. The RTY is 0.95 × 0.90 × 0.98 = 83.8%. Of every 100 requests, about 84 go through right the first time and 16 need rework somewhere. Three sentences for the sponsor: 3 weeks, 5% work, 16% rework.',
      },
      said: 'What you hear on projects: “We are busy all day, so how can the pile be the problem?”',
      recall: [
        {
          q: 'A line has 600 crates of work in progress and finishes 150 crates a day. What is the lead time, in days?',
          number: 4,
          tolerance: 0.05,
          unit: 'days',
          why: 'Lead time = WIP ÷ throughput = 600 ÷ 150 = 4 days.',
          hint: 'Divide the work in progress by the throughput.',
        },
        {
          q: 'A sponsor wants a shorter lead time without more people. What does Little’s law suggest?',
          options: ['Lower the work in progress: start fewer items until the pile shrinks', 'Raise the work in progress, so that nobody waits for work', 'Speed up the steps by 10%, since the lead time follows the speed', 'Add buffers between the steps, so that waiting is absorbed'],
          answer: 'Lower the work in progress: start fewer items until the pile shrinks',
          why: 'At the same throughput, lead time falls only when the pile falls. A bigger pile or more buffers lengthen the wait, and a 10% faster step shortens the process time but not the pile.',
        },
        {
          q: 'A request has 6 hours of process time and a lead time of 15 working days of 8 hours. What is the process cycle efficiency, in percent?',
          number: 5,
          tolerance: 0.1,
          unit: '%',
          why: '15 days × 8 hours = 120 hours; 6 ÷ 120 = 0.05, so 5%.',
          hint: 'Turn the lead time into hours first, then divide.',
        },
        {
          q: 'Four steps have a first pass yield of 98%, 95%, 90% and 99%. Which statement about the rolled throughput yield is right?',
          options: ['About 95% of the items go through, the average of the four steps', 'About 90% of the items go through, the yield of the weakest step', 'About 83% of the items go through all four steps right the first time', 'About 99% of the items go through, because the last step checks everything'],
          answer: 'About 83% of the items go through all four steps right the first time',
          why: 'You multiply: 0.98 × 0.95 × 0.90 × 0.99 = 0.83. An average or the weakest step hides that each step loses its share, and a last check does not undo earlier rework.',
        },
      ],
      situation: {
        scene: 'The sponsor wants the lead time of the heat-pump family cut from 4 to 2 weeks this quarter and asks for two extra planners. The team has 120 open requests and finishes 30 a week.',
        ask: 'What do you say?',
        model: '“By Little’s law 120 ÷ 30 is 4 weeks. For 2 weeks at 30 a week the pile must fall to 60 requests. The pile only shrinks while we finish more than comes in, so the extra planners could be temporary: burn the pile down to 60 once, then cap what we start so it stays there. Let me first check last quarter’s inflow and outflow, and we decide on staff with those numbers.”',
        rubric: ['Uses Little’s law with the numbers given', 'Explains that only finishing more than comes in shrinks the pile', 'Checks the inflow before a decision on staff'],
        pushback: {
          lines: ['“If we cap what we start, the customers who wait outside will complain.”', '“A law from 1961? We are an office, not a factory.”'],
          model: '“A cap alone would only move their wait to the door, which is why we first burn the pile down; after that the cap keeps it from growing back. Little’s law is arithmetic about any queue, offices included: lead time is the pile divided by what we finish. We can check it on last quarter’s numbers right now.”',
          rubric: ['Admits that a cap alone moves the wait', 'Explains that the law holds for any stable queue', 'Offers to check on real numbers'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what Little’s law says and what it means for shortening lead time.',
      terms: [
        {
          term: 'Little’s law',
          def: 'On average, lead time equals work in progress divided by throughput, for a stable process.',
        },
        {
          term: 'Process cycle efficiency',
          def: 'Process time divided by lead time: the share of the time in which work really happens (PCE).',
        },
        {
          term: 'Rolled throughput yield',
          def: 'The product of the first pass yields of all steps: the share of items that goes through right the first time (RTY).',
        },
      ],
    },
    {
      id: 'pm.measure.metrics',
      gist: 'Pick one primary metric tied to the customer requirement, add balancing measures, and report a percentile next to the average.',
      title: 'The main measure and its balancing measures',
      pre: [
        {
          q: 'The project goal is a shorter quote lead time. The team replaces the full completeness check with a quick one, and the lead time improves. What do you want next to the primary metric?',
          options: ['A second primary metric, such as the number of requests received', 'A balancing measure, such as the share of quotes revised after sending', 'A bigger sample, because the lead time improved too easily', 'A target per step, so that the steps improve'],
          answer: 'A balancing measure, such as the share of quotes revised after sending',
          why: 'A balancing measure watches what could get worse because of the change. A second primary metric dilutes the goal, a bigger sample does not show quality, and targets on every step push each step to optimise on its own.',
        },
      ],
      teach: ['One primary metric. It comes from what the customer asks, the critical to quality (CTQ) requirement from Define, and it is the one number the project is judged on: for example the share of quotes sent within 10 working days. Resist five main metrics; a project that improves everything proves nothing.', 'Add balancing measures. Langley and colleagues and Provost and Murray separate three kinds: the outcome measure is what the customer feels, such as the share of quotes sent within 10 working days. A process measure shows whether the steps run as planned, for example % complete and accurate at the check. A balancing measure is what could get worse because of the change, such as the share of quotes revised after sending. Choose one or two and give them a baseline in the same plan.', 'Average or percentile? A customer feels the slow tail: a customer who waits 23 days is not helped by an average of 9. Report the 85th percentile next to the average, the value that 85% of the items do not exceed. With 20 quotes sorted from low to high, the 85th percentile is the 17th value (0.85 × 20 = 17, the nearest-rank method).', 'Exceptions. If the client already reports a metric in another way, such as an average per month, do not replace it silently. Show both for the baseline period and agree before the tollgate which one the project is judged on. Changing the metric at the end is the fastest way to lose a result.'],
      pictures: [
        {
          id: 'pm.measure.metrics.set',
          after: 1,
          alt: 'Table of three kinds of measure with an example each: outcome, process and balancing, for the quote project.',
        },
      ],
      example: {
        kind: 'faded',
        text: 'The lead times of 20 quotes in the baseline, in working days and sorted: 3, 4, 4, 5, 5, 6, 6, 6, 7, 7, 8, 8, 9, 9, 10, 11, 14, 17, 19, 23. The average is 9.05 and the median 7.5. The promise in the quote letter is 10 working days. The sponsor wants to report: “Average 9 days, so we are within the promise.”',
        ask: 'What do you report as the baseline, and which balancing measure do you add?',
        reveal: 'The average hides the tail. Within the promise: 15 of 20 quotes are at 10 days or less, so 75%. The 85th percentile is the 17th value, 14 days. Report the share within 10 days as the primary metric (75%), with the average of 9 and the 85th percentile of 14 beside it.\n\nAdd a balancing measure: the share of quotes revised after sending, and the planners’ overtime hours. Agree both with the sponsor before the tollgate, so a faster quote cannot be bought with more revisions.',
      },
      said: 'What you hear on projects: “The average is nine days. That is within the promise, so what is the problem?”',
      recall: [
        {
          q: 'You choose the primary metric for the quote project. The customer requirement is “a quote within 10 working days”. Which metric fits best?',
          options: ['The average lead time of the quotes', 'The number of quotes sent per week', 'The planners’ average process time per quote', 'The share of quotes sent within 10 working days'],
          answer: 'The share of quotes sent within 10 working days',
          why: 'The primary metric follows the customer requirement, which is a limit. An average hides the late ones, volume says nothing about the wait, and process time is only the work, not the wait the customer feels.',
        },
        {
          q: 'A baseline has 40 lead times, sorted from low to high. By the nearest-rank method, the 85th percentile is the value at which position?',
          number: 34,
          tolerance: 0.1,
          unit: 'position',
          why: '0.85 × 40 = 34, so the 34th value when sorted from low to high.',
          hint: 'Multiply 0.85 by the number of values.',
        },
        {
          q: 'Which of these is a balancing measure for a project that shortens the quote lead time?',
          options: ['The share of quotes sent within 10 working days', 'The share of quotes revised after they were sent', 'The % complete and accurate at the completeness check', 'The number of quotes sent per week'],
          answer: 'The share of quotes revised after they were sent',
          why: 'A balancing measure watches what could get worse because of the change: quality bought with speed. The share within 10 days is the primary outcome measure, the %C&A is a process measure and quotes sent per week is volume.',
        },
        {
          q: 'The client already reports “average quote time per month” to its regulator. Your primary metric is the share within 10 days. What is the best way to handle that?',
          kind: 'best',
          options: ['Use the regulator’s average as the primary metric, so the result matches what the client reports to the regulator', 'Report just your own metric, because the average hides the late quotes', 'Show both for the baseline period, and agree before the tollgate which one the project is judged on', 'Drop the share within 10 days, because two metrics confuse the board'],
          answer: 'Show both for the baseline period, and agree before the tollgate which one the project is judged on',
          close: 'Use the regulator’s average as the primary metric, so the result matches what the client reports to the regulator',
          why: 'Showing both with an agreed choice avoids a dispute at the end. The regulator’s average is close and wins when the sponsor confirms that it is the contractual figure and cannot be changed.',
        },
      ],
      situation: {
        scene: 'At the tollgate the sponsor wants to report “average 9 days, within the promise of 10”. You know that 5 of the 20 quotes in the baseline took longer than 10 days.',
        ask: 'What do you say?',
        model: '“The average is 9, that is right. But a quarter of the quotes, 5 of 20, took longer than the 10 we promise, and 4 of the 20 took 14 days or more. If we report the share within 10 days, 75%, together with the average, nobody can be surprised later. I would also watch revisions, so that faster does not mean sloppier.”',
        rubric: ['Confirms that the average is correct', 'Shows the tail with numbers', 'Proposes the primary metric with a balancing measure'],
        pushback: {
          lines: ['“A 75% will look worse than a nine-day average. The board likes the average.”', '“Every extra measure is more work for the planners.”'],
          model: '“It looks worse today and it will look better at the end, because 75% can rise to 95%, and the board sees real progress. For the board the average stays on the page. For the planners: the share within 10 days comes from the lead times we already collect, and revisions are already logged in the quote tool, so there is no extra work for them.”',
          rubric: ['Presents the lower number as the better starting line', 'Keeps the average for the board', 'Shows the extra measures need no extra work'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds why a project needs one main measure, a balancing measure and a percentile.',
      terms: [
        {
          term: 'Primary metric',
          def: 'The one measure the project is judged on, tied to the customer requirement.',
        },
        {
          term: 'Critical to quality (CTQ)',
          def: 'A requirement of the customer that can be measured, from which the primary metric follows.',
        },
        {
          term: 'Balancing measure',
          def: 'A measure of what could get worse because of the change, watched next to the primary metric.',
        },
        {
          term: 'Percentile',
          def: 'The value that a given share of the items does not exceed, such as the 85th percentile of lead time.',
        },
      ],
    },
    {
      id: 'pm.measure.money',
      gist: 'Agree with the controller at the start how a flow gain becomes money and what the customer promise is, before the baseline is frozen.',
      title: 'From flow to money and the customer promise',
      pre: [
        {
          q: 'A project will cut the lead time of a packing line from 4 to 2.5 days. Before the baseline is frozen, who agrees with the sponsor how that gain becomes money?',
          options: ['The client’s controller, together with the sponsor', 'The project team, since they know the process best', 'The line manager, who owns the stock', 'The sponsor alone, since they own the budget'],
          answer: 'The client’s controller, together with the sponsor',
          why: 'The controller owns the numbers and signs what counts as a saving. The team and the line manager know the process but are not neutral about the value, and a sponsor alone invites a dispute at the end.',
        },
      ],
      teach: ['A flow gain is not money by itself. A senior agrees at the start, with the controller, how it will become money and which numbers count. Otherwise the final claim is a discussion about definitions. The usual routes: working capital freed from stock, capacity for extra output, less overtime or temporary staff, and a customer promise you can keep.', 'Work in progress ties up cash. At constant throughput Little’s law says that cutting the lead time cuts the work in progress by the same share, and the stock you no longer hold is cash freed once. It is a one-off release plus the yearly cost of capital on it; it is not a yearly saving. Count the two separately, as the Close module does for claims.', 'Capacity and overtime: a shorter lead time at the same demand often means less chasing, fewer status questions and less rework. Those hours are money only if overtime or hiring changes, or if extra output can be sold. Agree up front which of these effects the client will accept as a saving, and who signs the value of an hour.', 'The customer promise: a lead time you can keep, shown by the 85th percentile, is worth more than a faster average. Agree what the promise is, for example 95% within 10 days, and what a miss costs. Check also that your measure does not clash with a department’s own KPI: a planning team judged on utilisation will resist a plan that lowers the pile by leaving people idle. The Stuck module has a lesson on turf.', 'Questions for finance and sponsor: “Which of these effects will you accept as a saving?”, “At what rate do you value tied-up capital?”, “Who signs the value of the stock?” and “Which department’s KPI could this number hurt?” Write the answers on the tollgate page next to the baseline, signed by the controller.'],
      example: {
        kind: 'faded',
        text: 'A packing line makes 150 crates a day. Work in progress holds 600 crates worth 85 euro each in material and work done so far, so the lead time is 600 ÷ 150 = 4 days. The project aims for 2.5 days at the same output. The controller values tied-up capital at 8% a year. The sponsor wants to report: “51,000 euro is tied up, the project saves 19,125 euro a year.”',
        ask: 'What do you agree with the controller, and how do you restate the claim?',
        reveal: 'At 150 crates a day, a lead time of 2.5 days means 150 × 2.5 = 375 crates of work in progress, so 600 − 375 = 225 fewer crates, and 225 × 85 = 19,125 euro of cash freed once. The yearly effect is the cost of that capital: 19,125 × 0.08 = 1,530 euro a year.\n\nThe claim is two lines: a one-off 19,125 euro less stock, and about 1,530 euro a year in capital cost, not 19,125 a year. Agree these two lines, the 85 euro valuation and the 8% rate with the controller before the baseline is frozen. Ask the production manager whether his utilisation KPI would punish the lower stock, and agree an adjusted one if so.',
      },
      said: 'What you hear on projects: “Stock is cash. Cut it and the money is ours.”',
      recall: [
        {
          q: 'A line has 800 pieces of work in progress, each worth 50 euro, and finishes 200 pieces a day. A project cuts the lead time by 25% at the same output. How many euro of cash is freed once?',
          number: 10000,
          tolerance: 100,
          unit: 'euro',
          why: 'Lead time is 800 ÷ 200 = 4 days; 25% less is 3 days, so the work in progress is 200 × 3 = 600 pieces. 200 fewer pieces × 50 = 10,000 euro.',
          hint: 'Work out the new work in progress at the same output, then value the pieces you no longer hold.',
        },
        {
          q: 'The sponsor reports “saves 19,125 euro a year” because stock falls by 19,125 euro. What is the best correction?',
          kind: 'best',
          options: ['Report just the yearly capital cost, because it is the one recurring number', 'Report a one-off release and a yearly capital cost, as two lines the controller signs', 'Report the full 19,125 euro as one-off, and leave out the capital cost', 'Report nothing for stock until the controller has audited the warehouse and the stock count'],
          answer: 'Report a one-off release and a yearly capital cost, as two lines the controller signs',
          close: 'Report just the yearly capital cost, because it is the one recurring number',
          why: 'Two lines show both effects honestly and the controller can sign them. The yearly cost alone is close and wins when the board only counts recurring savings in its business cases.',
        },
        {
          q: 'A planning team is judged on utilisation, the percentage of hours busy. Your plan lowers the pile, so planners will sometimes be idle. What do you do before the baseline is frozen?',
          options: ['Ask the sponsor to overrule the team’s KPI for the project', 'Leave the KPI out of the baseline, since the project is about flow', 'Add a utilisation target to the plan, so that the team keeps its score and has no reason to resist', 'Talk with the team’s manager and the controller about adjusting the KPI for the project period'],
          answer: 'Talk with the team’s manager and the controller about adjusting the KPI for the project period',
          why: 'A KPI that punishes the change will be defended by the team, so you settle it with its owner and finance in advance. Overruling creates resistance, ignoring it only postpones the clash, and a utilisation target works against the lower pile.',
        },
        {
          q: 'The customer promise is “95% within 10 days”. Your baseline shows an average of 9 days and an 85th percentile of 14 days. What does that tell you?',
          options: ['The promise is missed: 85% need up to 14 days, so no more than 85% is within 10', 'The promise is met, because the average of 9 days is below the limit of 10', 'A small gap remains, because 85% is close to the promised 95%', 'Nothing can be said without the 95th percentile of the lead times'],
          answer: 'The promise is missed: 85% need up to 14 days, so no more than 85% is within 10',
          why: 'If 85% of the items are done within 14 days, at most 85% are done within 10. The average hides this, and the 85% is a percentage of items within 14 days, not within the promise.',
        },
      ],
      situation: {
        scene: 'The controller says: “I will not sign a saving for stock. Stock is cash, not profit, and last time a project claimed it, nothing changed in the books.” Your sponsor wants the stock effect in the business case.',
        ask: 'What do you say?',
        model: '“You are right that a one-off release is not a yearly saving. I propose two lines: a one-off cash release of 19,125 euro that you value and sign, and the capital cost on it, about 1,530 euro a year at your 8%. If you would rather count only the second line, we do, and the case stands on capacity and the promise.”',
        rubric: ['Agrees with the controller’s point', 'Separates the one-off release from the yearly effect', 'Lets the controller decide what counts'],
        pushback: {
          lines: ['“Why would I sign anything before you have shown me that the stock really falls?”', '“Capital cost at 8% is nothing. The sponsor will think the project is not worth it.”'],
          model: '“You sign the rule, not the result: how stock is valued and at what rate. Whatever happens, we measure it afterwards. And 1,530 euro a year is small, you are right: the case rests on the one-off cash and on a lead time we can keep promising. I would rather say that now than lose your trust in the claim later.”',
          rubric: ['Separates agreeing the rule from proving the result', 'Is honest that the yearly number is small', 'Puts trust above a big number'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds how a lead time gain becomes money, and what you agree with the controller first.',
      terms: [
        {
          term: 'One-off release',
          def: 'Cash freed once because less stock is held, as opposed to a saving that returns every year.',
        },
        {
          term: 'Cost of capital',
          def: 'The yearly cost of the money tied up in stock, at a rate the controller agrees.',
        },
        {
          term: 'Customer promise',
          def: 'The lead time you commit to, such as 95% within 10 days, and the price of missing it.',
        },
      ],
    },
    {
      id: 'pm.measure.trust',
      gist: 'Data can lie because of how and when people book; before you build on data, follow ten records back to what really happened.',
      title: 'Why data can lie',
      pre: [
        {
          q: 'The system says a quote was closed on Friday at 17:00. The planner says it left on Wednesday. Which explanation is the most likely?',
          options: ['The planner remembers the wrong day', 'The system has a rounding error in the way it stores dates, so the Friday is two days too late', 'The status is set in a batch at the end of the week, not when the work finished', 'The customer received the quote on Friday'],
          answer: 'The status is set in a batch at the end of the week, not when the work finished',
          why: 'A status booked later than the work is the classic way a system date differs from the real one. A rounding error would not move a date by two days, and the customer’s receipt is another event.',
        },
      ],
      teach: ['In DMAIC, Measure builds on data, so you first check that the data tell the truth. Data are made by people and systems, and they can lie without anybody lying. The system records what was booked, when it was booked, with the definitions of that day.', 'Typical ways data go wrong: manual bookings made later or in bulk; a status set at the end of the day or week instead of when the work was done; a definition that changed with a new system or a new manager; missing records, such as work done outside the system; a reason code chosen because it is first in the list.', 'The basic check is the trace-back check: follow ten records back to what really happened. Take ten items from the data, go to the people or the documents and see when the work was done and why. Count how many records are wrong, in which direction and by how much. Ten items take an afternoon and tell you more than a week of cleaning data.', 'What you do with the result. If the errors are small and random, note them and carry on. If they all lean one way, such as a close date set too late, correct for it or take another field. If the data are not usable, collect fresh data by hand, as in the data collection plan. Never build the baseline on data you have not checked.'],
      example: {
        kind: 'worked',
        text: 'The planning system gives an average lead time of 9 working days for the last ten quotes, a total of 90 days. You trace the ten back through the mailbox. For three of them the quote was marked “sent” when it was finished, and it left the building 3, 4 and 2 days later, because it waited for a signature.\n\nThe real total is 90 + 9 = 99 days, an average of 9.9 days. The system is 0.9 days, about 9%, too short, and always in the same direction. You correct with a rule, or you use the mailbox date.',
      },
      said: 'What you hear on projects: “The system says so, and the system does not lie.”',
      recall: [
        {
          q: 'You are about to build the baseline on 18 months of system data. What is the first check?',
          options: ['Follow ten records back to what really happened', 'Remove the highest and lowest 5% of the records', 'Ask IT how many records the system holds', 'Compare the average with last year’s report'],
          answer: 'Follow ten records back to what really happened',
          why: 'Only a trace to the real work shows whether the data tell the truth. Cutting the extremes removes real cases, a record count says nothing about accuracy and last year’s report may carry the same error.',
        },
        {
          q: 'Ten records total 90 days in the system. For three of them the real values are 3, 4 and 2 days longer. What is the real average lead time, in days?',
          number: 9.9,
          tolerance: 0.05,
          unit: 'days',
          why: 'The real total is 90 + 3 + 4 + 2 = 99 days, and 99 ÷ 10 = 9.9 days.',
          hint: 'Add the three differences to the total, then divide by ten.',
        },
        {
          q: 'A delay-reason dropdown lists “Waiting for customer” first. Of 100 delayed requests, 70 carry that code, but of ten you checked by hand the customer caused the delay in three. What does this suggest?',
          options: ['The customers are slow, and your ten items are unlucky', 'The 70% is right, because ten items are too few to doubt a figure from a whole system', 'The code is picked because it is first in the list, so the 70% cannot be trusted', 'The share is about right, but the code needs splitting into sub-reasons'],
          answer: 'The code is picked because it is first in the list, so the 70% cannot be trusted',
          why: 'Three of ten is far from 70%, and a first-in-list code is a known habit. Ten items cannot prove a percentage exactly, but they are enough to doubt it. Splitting the code does not touch the habit of picking the top entry.',
        },
        {
          q: 'Which pattern in the data is the strongest hint that a status is booked in a batch?',
          options: ['The average lead time rose slightly this month, which can have many causes in the process', 'Dozens of requests get the status “sent” at 17:00 on the same Friday', 'Most requests are sent on a weekday', 'The lead times vary from two to twenty days'],
          answer: 'Dozens of requests get the status “sent” at 17:00 on the same Friday',
          why: 'Many records with the same date and time point to a bulk booking, not to work that finished all at once. The other patterns are normal for any process.',
        },
      ],
      situation: {
        scene: 'Your sponsor hands you a dashboard: “On-time quotes: 96%.” You suspect that the status is set in bulk on Fridays. The analyst who made it says that it has been audited.',
        ask: 'What do you say?',
        model: '“I am sure it was audited, and I would like to understand what it covers. Can I follow ten quotes from the dashboard back to the mailbox this afternoon? If the dates match, we use the dashboard with more confidence. If not, we know the size of the gap before we build the baseline.”',
        rubric: ['Respects the audit', 'Asks for a small trace of ten items', 'Explains what each outcome gives'],
        pushback: {
          lines: ['“Ten quotes is nothing. The dashboard covers 4,000.”', '“If you doubt the dashboard, the board will doubt everything else.”'],
          model: '“Ten is not meant to give a percentage, it shows whether the dates follow the real work. If they do, we can rely on 4,000. And I would rather find a gap now, with you, than have the board find it at the end of the project.”',
          rubric: ['Explains what ten items can and cannot show', 'Links the check to trust in the 4,000', 'Prefers finding a gap early with the sponsor'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds how you check that data can be trusted before you build a baseline on them.',
      terms: [
        {
          term: 'Trace-back check',
          def: 'Following a sample of records back to what really happened, to see whether the data tell the truth.',
        },
        {
          term: 'Reason code',
          def: 'A category chosen from a list to say why something happened, such as a delay.',
        },
      ],
    },
    {
      id: 'pm.measure.agree',
      gist: 'For categories such as delay reasons, let two or three people classify the same 20 items and count how often they agree.',
      title: 'Do two people say the same?',
      pre: [
        {
          q: 'Three planners assign a delay reason to the same 20 requests. They agree on 12. What do you do?',
          options: ['Use the majority code for the requests and continue with the analysis on those codes', 'Replace the planners who disagree with the others', 'Add five more codes, so that everybody finds a fit', 'Sharpen the definitions of the reason codes where they differ, and test again'],
          answer: 'Sharpen the definitions of the reason codes where they differ, and test again',
          why: 'Agreement of 12 in 20 is 60%, so the codes mean different things to different people. Majority votes hide that, replacing planners blames the people, and more codes add more overlap.',
        },
      ],
      teach: ['A category such as a delay reason, a defect type or a downtime code is a measurement made by a person. If two people give different codes to the same item, the data say more about the people than about the process. Check this before you analyse by reason.', 'The agreement check: take 20 items. Let two or three people classify them without talking, and again a few days later. Count the agreement: 17 of 20 the same is 85%. Between people it is reproducibility, with themselves it is repeatability. Many teams want 90% or more before they trust categories, and below about 80% they fix the definitions first; those are rules of thumb. With few categories some agreement happens by chance, and kappa corrects for that: it is taught in Engineering.', 'Where they differ, look at the items, not the people. Usually two codes overlap, such as “waiting for customer” and “waiting for information”, or one word means two things. Sharpen the definition with an example per code and a rule for border cases, drop codes nobody uses and add “other” with a note. Then test again with new items.', 'For measured values, such as a length, a time or a weight, the check is a gauge R&R study: it separates the variation of the measuring from the variation of the process. You ask for it and judge the result; the calculation is in the Engineering module on SPC. The usual AIAG rule: a %GRR under 10% is good, 10 to 30% may do depending on the use, over 30% is not acceptable.'],
      example: {
        kind: 'worked',
        text: 'Three planners code the delay reason of the same 20 requests, from five codes. Planners A and B agree on 17 requests: 85%. A and C agree on 12 of 20: 60%. Looking at the 8 requests where A and C differ, you see that C uses “waiting for information” where A uses “waiting for customer”.\n\nYou write both definitions with an example each. The next test, on 20 new requests, gives 18 of 20 between A and C: 90%.',
      },
      said: 'What you hear on projects: “Our delay codes are fine. Everybody knows what they mean.”',
      recall: [
        {
          q: 'Two people code 20 items and agree on 17. What is the agreement, in percent?',
          number: 85,
          tolerance: 0.1,
          unit: '%',
          why: '17 ÷ 20 = 0.85, so 85%.',
          hint: 'Divide the items they agree on by all items.',
        },
        {
          q: 'Planners A and C agreed on 12 of 20 items. After sharpening the definitions they agree on 18 of 20 new items. By how many percentage points did the agreement rise?',
          number: 30,
          tolerance: 0.1,
          unit: 'percentage points',
          why: '12 ÷ 20 = 60% and 18 ÷ 20 = 90%. The rise is 90 − 60 = 30 percentage points.',
          hint: 'Work out both agreements as percentages first.',
        },
        {
          q: 'The agreement between two people is 60%. What is the best next step?',
          options: ['Look at the items where they differed and sharpen the definitions of the codes', 'Take the code that the more experienced person chose', 'Run the analysis anyway, since the codes will show the main reasons for the delays', 'Raise the sample to 100 items, so that the percentage is more precise'],
          answer: 'Look at the items where they differed and sharpen the definitions of the codes',
          why: 'The differences show which codes overlap, and sharper definitions remove the cause. Taking the expert’s code or a bigger sample does not change what the codes mean, and a pareto on unreliable codes misleads.',
        },
        {
          q: 'A team wants to check the measurement of cable length in millimetres with an agreement check on 20 cables. What do you advise?',
          options: ['The same agreement check: the percentage of cables with the same measured value', 'No check, because measured values are objective', 'A gauge R&R, because measured values need a different study than categories', 'Take the average of the three measurers and use that'],
          answer: 'A gauge R&R, because measured values need a different study than categories',
          why: 'Two measurements of the same cable are rarely equal to the millimetre, so a percentage of equal values says little. A gauge R&R separates the measuring error from the real variation. Measured values are not automatically objective.',
        },
      ],
      situation: {
        scene: 'A team lead says: “Our delay codes are fine, everyone knows what they mean.” You see that “other” is 35% of all delays in the data.',
        ask: 'What do you say?',
        model: '“You may well be right. A third of the delays in ‘other’ makes me want to test it: give me 20 delayed requests and let three planners code them separately. It takes an hour, and either we see that they agree, or we find out which codes overlap before we build a pareto on them.”',
        rubric: ['Does not dismiss the team lead', 'Names what the data hint at', 'Proposes a small, concrete test'],
        pushback: {
          lines: ['“My planners will feel tested.”', '“We have used these codes for years. Why now?”'],
          model: '“It tests the codes, not the planners: if they disagree, the definitions are unclear, which is usually the case. And we use them now to decide where to improve. If the codes are wrong, we would improve the wrong thing. Let me do the first round myself, and they pick the sample.”',
          rubric: ['Separates testing codes from testing people', 'Links the test to the decision it protects', 'Takes part in the first round'],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds how you check that people use the same codes.',
      terms: [
        {
          term: 'Agreement check',
          def: 'Letting two or three people classify the same items and counting how often they give the same code.',
        },
        {
          term: 'Gauge R&R',
          def: 'A study that separates the variation of the measuring itself from the variation of the process (repeatability and reproducibility).',
        },
      ],
    },
    {
      id: 'pm.measure.capability',
      gist: 'Express the baseline as how often the process meets the customer requirement, in the form the sponsor understands, once the process is stable.',
      title: 'Capability as a project measure',
      pre: [
        {
          q: 'A run chart of quote lead times shows a clear upward drift over 12 weeks. A colleague wants to report the sigma level of the process. What do you say?',
          options: ['Report it, since a sigma level can be computed for any data set', 'First find out why it drifts: a process that is not stable has no single sigma level', 'Report it for the last four weeks only, since they are the most recent and the most relevant', 'Report it after removing the first weeks, so that the line looks flat'],
          answer: 'First find out why it drifts: a process that is not stable has no single sigma level',
          why: 'A capability figure describes a stable process, and a drift means the level changes week by week. Choosing weeks to flatten the line is cherry-picking.',
        },
      ],
      teach: ['A baseline can say how often the process meets the customer requirement. Take a requirement, such as a quote within 10 working days, and count: the percentage within it and the opposite, defects per million opportunities (DPMO). If 30 of 40 quotes are within, that is 75%, so 25% are defects: 250,000 per million.', 'The sigma level reads the same figure on a scale. With the usual convention of a 1.5 sigma shift, 66,807 DPMO is 3 sigma and 6,210 is 4 sigma; 250,000 is about 2.2 sigma. As a sentence for the sponsor: “three of four quotes are on time, which is about 2.2 sigma”.', 'Cpk reads a stable measured process against its limits: a Cpk of 1.0 means the nearer limit sits three standard deviations from the mean, 1.33 means four. Use it for measured values with a roughly bell-shaped spread, such as lengths and weights, and use the percentage within and DPMO for counted ones. The formulas are in the Engineering modules on quality and SPC.', 'Stable before capable. Every capability number assumes the process is stable. If the run chart drifts or jumps, the figure describes nothing. The project lead decides two things: which form the sponsor understands, usually the percentage within, and whether the measurement is good enough to compare against at all.', 'Small samples make the figure shaky. With 40 quotes and 75% within, the true share could be anywhere from about 62% to 88%. Say so in the report. A target such as 95% within is clear; a sigma level with two decimals suggests a precision that the data do not have.'],
      example: {
        kind: 'faded',
        text: 'The baseline: 40 quotes in four weeks, 30 of them sent within 10 working days, and the run chart is stable. The sponsor asks: “What is our sigma level, so I can compare with the plant?” A colleague from the plant says their standard is a Cpk of 1.33.',
        ask: 'How do you express the baseline, and what do you say about comparing?',
        reveal: 'The percentage within is 30 ÷ 40 = 75%. The defects are 25%, or 250,000 per million, which is about 2.2 sigma with the 1.5 shift convention.\n\nCpk 1.33 is a scale for roughly bell-shaped measured values, and a lead time with a long tail is a poor fit, so do not compare the two. Tell the sponsor: “Three of four quotes are on time, about 2.2 sigma. With 40 quotes the true share is between about 62% and 88%. Our target is 95%.” Show the percentage first and the sigma as its translation.',
      },
      said: 'What you hear on projects: “In the plant we talk Cpk. What is yours?”',
      recall: [
        {
          q: 'In a baseline 8 of 40 quotes took longer than 10 days. How many defects per million opportunities is that?',
          number: 200000,
          tolerance: 1000,
          unit: 'DPMO',
          why: '8 ÷ 40 = 0.20, so 20% defects, which is 200,000 per million.',
          hint: 'Work out the share of late quotes, then scale it to one million.',
        },
        {
          q: 'Which form of the baseline will the sponsor most easily understand and act on?',
          options: ['A Cpk of 0.4', 'A DPMO of 250,000', 'A sigma level of 2.2 on the 1.5 shift scale', 'Three of four quotes are within 10 days, 75%'],
          answer: 'Three of four quotes are within 10 days, 75%',
          why: 'A share within the requirement is a sentence anyone can act on. DPMO, sigma and Cpk are translations of the same figure that need explaining first.',
        },
        {
          q: 'The run chart of the baseline has 12 weekly points, and the last six all lie below the median. What do you do before you state a capability?',
          options: ['Find out what changed after week 6: the process probably shifted, so there are two baselines', 'Average the 12 weeks into one capability figure', 'Use the first six weeks, because they came first', 'State the capability of the last six weeks, because they are the best and the most recent ones'],
          answer: 'Find out what changed after week 6: the process probably shifted, so there are two baselines',
          why: 'Six points in a row on one side of the median is a shift, which means two levels. Averaging them describes neither, and picking the best or first half hides the break.',
        },
        {
          q: 'The sponsor asks for a sigma level because the plant reports in sigma. Your baseline is 30 of 40 quotes within 10 days, and stable. What is the best answer?',
          kind: 'best',
          options: ['Give just the sigma level, because the sponsor asked for it and the plant uses it in its own reports', 'Give just the percentage, because sigma levels confuse the people on the board and the sponsor', 'Give a Cpk as well, so that the plant can compare the baseline', 'Give the percentage first, add the sigma level of about 2.2 and say how uncertain 40 quotes are'],
          answer: 'Give the percentage first, add the sigma level of about 2.2 and say how uncertain 40 quotes are',
          close: 'Give just the sigma level, because the sponsor asked for it and the plant uses it in its own reports',
          why: 'The percentage can be acted on and the sigma level answers the plant’s question, with the uncertainty stated. The sigma level alone is close and wins when the sponsor has a fixed report format that takes only that figure.',
        },
      ],
      situation: {
        scene: 'A manager from the plant says your 75% within the promise “is not a capability, give me a Cpk”. The lead time data are skewed, with a long tail and only an upper limit of 10 days.',
        ask: 'What do you say?',
        model: '“A Cpk assumes a roughly bell-shaped spread, and quote times have a long tail, so it would mislead. What I can give you is 75% within 10 days, about 2.2 sigma on your scale. If you need a Cpk for the plant’s report, we can discuss which data it should describe.”',
        rubric: ['Explains why Cpk fits poorly here', 'Offers the comparable figures that do fit', 'Leaves room to discuss the plant’s report'],
        pushback: {
          lines: ['“Every process in this plant gets a Cpk. Why would yours be special?”', '“75% sounds amateur next to a sigma level.”'],
          model: '“It is not special, it just has a different shape: waiting time cannot go below zero and has a tail. The sigma level of 2.2 is in the same report, so you get both. And 75% tells the board in one sentence that one quote in four is late.”',
          rubric: ['Explains the shape of lead time data', 'Offers both figures', 'Defends the sentence-form for the board'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds how you express a baseline as how often the process meets the requirement.',
      terms: [
        {
          term: 'Capability',
          def: 'How well a stable process meets the customer requirement, shown as a percentage within, DPMO, a sigma level or a Cpk.',
        },
        {
          term: 'DPMO',
          def: 'Defects per million opportunities: the share of items that miss the requirement, scaled to a million.',
        },
        {
          term: 'Sigma level',
          def: 'A scale for DPMO; with the usual 1.5 shift, 66,807 DPMO is 3 sigma and 6,210 is 4 sigma.',
        },
        {
          term: 'Cpk',
          def: 'A capability index for measured values: 1.0 means the nearer limit is three standard deviations from the mean, 1.33 means four.',
        },
      ],
    },
    {
      id: 'pm.measure.challenge',
      gist: 'Test other people’s numbers before you build on them, weigh the cost of a measurement study, and treat bad measurement as a finding.',
      title: 'Testing other people’s numbers',
      pre: [
        {
          q: 'A supplier’s dashboard shows 98% on-time delivery. Your trace of 20 deliveries shows 15 on time against your requested date. What do you do first?',
          options: ['Tell the sponsor that the supplier’s figure is false', 'Use your 75%, because it is your own data', 'Ask how the supplier defines on time, and compare the definitions on the same 20 deliveries', 'Ask the supplier for a larger sample of deliveries, to settle the difference between the two figures'],
          answer: 'Ask how the supplier defines on time, and compare the definitions on the same 20 deliveries',
          why: 'A gap of this size usually comes from a different definition, such as the requested date against a re-confirmed date. Calling the figure false or only trusting your own data ends the conversation, and a larger sample does not fix a definition.',
        },
      ],
      teach: ['Most numbers in a project come from somebody else: a supplier, a system, a dashboard. They look official, and they are often made for another purpose. A senior neither accepts nor rejects them, but tests them. Typical differences are another definition (on time to the confirmed date or to the requested date), another population (completed orders only) or another period.', 'Test in three steps. Ask for the definition and the source in writing. Trace a sample back, as in the basic lesson on data: 20 items are often enough to see a gap. Compare the definitions on the same items. Do it in the spirit of “help me understand”, not “you are wrong”: the owner of the number is often the ally you need.', 'When is a full measurement system analysis (MSA) worth it? Weigh what a wrong decision costs against the cost of the study. A gauge study can take days of line time. If the decision rests on a small difference or triggers a large investment, the study pays; if the effect is large and easy to reverse, it does not. Write the reasoning down.', 'Sometimes the measurement system is the finding. If two systems disagree by 20 points, or nobody can define on time, the project becomes a data quality project. That is a tollgate decision for the sponsor: continue Measure with poorer data and wider error bars, or fix the measurement first and move the dates. Present the options with their cost; do not decide alone.', 'Keep an audit trail so that the final claim survives: where each number came from, who checked it, which version and what was corrected. In Control a sceptical controller will ask for it. A number without a trail is an opinion.'],
      example: {
        kind: 'faded',
        text: 'A supplier’s dashboard reports 98% on-time delivery of cable drums. You trace 20 deliveries of the last two months with the goods-received notes: 15 arrived on or before the date you requested. Your sponsor is about to write “98% on time, no problem” in the business case. A wrong decision here, such as not changing supplier, costs about 60,000 euro a year in expediting. A joint check of 50 deliveries takes two days of a buyer, about 800 euro.',
        ask: 'What do you do, and is the joint check worth it?',
        reveal: '15 of 20 is 75%. The dashboard probably counts against the date the supplier confirmed after the order, not against your requested date: ask for the definition and compare on the same 20. A joint sample of 50 deliveries costs 800 euro against a decision of about 60,000 euro a year, so it pays.\n\nTell the sponsor both numbers, 98% and 75%, with the two definitions, and what that means for the business case. Keep the trail: the 20 goods-received notes, the dashboard export and the definitions in the tollgate folder. If the definitions differ for good, agree one measure with the supplier, because this is a data finding, not a quarrel.',
      },
      said: 'What you hear on projects: “The supplier’s own dashboard says 98%. Why would we not use it?”',
      recall: [
        {
          q: 'Checking a gauge costs two days of line time, about 4,000 euro. The decision it supports would cost 200,000 euro if wrong, and the doubtful gauge could be off by 10%. What do you advise?',
          options: ['Skip it, because gauges are calibrated yearly and can be trusted for a decision of this size', 'Do the study: the cost is small against the cost of a wrong decision with a 10% doubt', 'Do a full study on the gauges of the whole plant', 'Skip it unless the sponsor insists'],
          answer: 'Do the study: the cost is small against the cost of a wrong decision with a 10% doubt',
          why: 'A cost of 4,000 euro against a possible loss of 200,000 euro favours the study. Calibration says the gauge is set right, not that it measures this part well, and a plant-wide study is far beyond the decision at hand.',
        },
        {
          q: 'A dashboard reports 98% on time. Your trace shows 15 of 20 deliveries on time against the requested date. How many percentage points apart are the two figures?',
          number: 23,
          tolerance: 0.1,
          unit: 'percentage points',
          why: '15 ÷ 20 = 75%. The gap is 98 − 75 = 23 percentage points.',
          hint: 'Turn your own trace into a percentage first.',
        },
        {
          q: 'Two systems disagree by 20 points on the same measure, and nobody can define it. The Measure tollgate is in two weeks. What is the best proposal to the sponsor?',
          kind: 'best',
          options: ['Fix the measurement first and move the tollgate, because a baseline on doubtful data will be disputed later and the claim will fall', 'Continue with the system that gives the better result, so the project keeps its dates', 'Ask the system owners to agree a number, and use that for the baseline', 'Present two options with their cost and dates: continue with wide error bars, or fix the measurement and move the tollgate'],
          answer: 'Present two options with their cost and dates: continue with wide error bars, or fix the measurement and move the tollgate',
          close: 'Fix the measurement first and move the tollgate, because a baseline on doubtful data will be disputed later and the claim will fall',
          why: 'Moving a tollgate is the sponsor’s decision, so you bring the options and their price. Fixing the measurement first is close and wins when the result will be claimed in money, because a disputed baseline then costs the whole claim.',
        },
        {
          q: 'You wrote down where every baseline number came from, who checked it and what you corrected. Months later the controller questions the result. What does the trail give you?',
          options: ['Proof that the baseline is correct, which closes the discussion', 'A way to show how the numbers were made and corrected, so the claim can be checked', 'A reason to refuse changes to the baseline, even honest corrections', 'The controller’s agreement in advance, so that nothing in the baseline can be disputed later'],
          answer: 'A way to show how the numbers were made and corrected, so the claim can be checked',
          why: 'A trail makes the work repeatable, so a sceptic can follow it. It does not prove the baseline is right, it does not close the baseline to honest corrections and it is not an agreement.',
        },
      ],
      situation: {
        scene: 'The sponsor says: “The supplier’s dashboard says 98%. Our own sample says 75%. Do not make a fuss, just use the supplier’s number, it is official.”',
        ask: 'What do you say?',
        model: '“I do not want a fuss either. A gap of 23 points usually comes from a different definition, not from anyone being wrong. Let me ask the supplier how they count on time and compare it on our 20 deliveries. If we use 98% and it is measured against their confirmed date, we promise customers something the supplier does not deliver.”',
        rubric: ['Avoids a confrontation', 'Points to the definition as the likely cause', 'Names the risk of using the number as it is'],
        pushback: {
          lines: ['“The supplier is a strategic partner. I do not want to challenge their numbers.”', '“Our sample of 20 is too small to argue with.”'],
          model: '“I would ask, not challenge: help me understand how you count. And you are right that 20 is small, which is why I would not claim 75% either. I would show the gap and propose a joint sample of 50, so the number we use is one that both sides have seen.”',
          rubric: ['Frames it as a question to the supplier', 'Admits the limits of the small sample', 'Proposes a joint sample'],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds how you test a supplier’s numbers before the project builds on them.',
      terms: [
        {
          term: 'Measurement system analysis (MSA)',
          def: 'A study of how much of the variation in the data comes from the measuring itself, worth doing when a wrong decision is costly.',
        },
        {
          term: 'Audit trail',
          def: 'A record of where each number came from, who checked it, which version it is and what was corrected.',
        },
      ],
    },
  ],
};
