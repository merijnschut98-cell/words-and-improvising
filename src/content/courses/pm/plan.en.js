// pm.plan (EN): Plan in four topics of four levels each: breakdown and scope, schedule and critical path, estimating and buffers, risk and resources.
export default {
  lessons: [
    {
      id: 'pm.plan.wbs',
      gist: 'Start from checkable results, not activities; keep work packages between 8 and 80 hours and build the breakdown with the team.',
      title: 'Breaking the work down',
      pre: [
        {
          q: 'You start the breakdown of a project with your team. Which question gives the best starting list for the WBS?',
          options: [
            '“Which tasks must we carry out next week?”',
            '“How many hours a week can everyone give to the work?”',
            '“When this is done, what exists that doesn’t exist now?”',
            '“Who on the team has experience with this kind of work?”',
          ],
          answer: '“When this is done, what exists that doesn’t exist now?”',
          why: 'A WBS starts from results: what exists at the end and can be checked. The other questions are about tasks and people; those come underneath.',
        },
      ],
      parts: [
        {
          id: 'result',
          title: 'Results first, tasks later',
          teach: [
            'Say you get the project of cutting the number of cancelled jobs at a grid operator (the company that runs the electricity grid). Where do you start? Not with what you will do, but with what exists afterwards. That is called a deliverable (resultaat): something that exists at the end and that someone can check. For example a baseline of cancellations per cause, or a pilot, a small trial of six weeks in one region.',
            'So ask yourself one question: “When this project is done, what exists that does not exist now?” Write down four to seven. Activities come later, under each one. “Investigate cancellations” is an activity; “an overview of cancellations per cause” is a deliverable.',
          ],
          why: [
            'A deliverable has an end point everyone can see. With an activity such as investigating it is unclear when it is enough, so one person thinks it is done and another does not.',
            'Starting from the end result lets you work backwards to the work that is needed. Start from activities and you keep adding work without knowing when it is enough.',
          ],
          simpler: [
            'Think of moving house. “Packing boxes” never feels finished; “the kitchen is empty and clean” is something you can point at and tick off. A project works the same way: you must be able to see the end point.',
            'Think of planning a trip. You do not start with everything you have to do, but with where you want to arrive. From that point you can see which steps are needed.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'tree',
          title: 'A tree of the work',
          teach: [
            'You hang the deliverables in a tree: the project at the top, the deliverables below it, and at the bottom the work packages, the small pieces of work that make them. Such a tree is called a WBS (work breakdown structure). It is not a schedule: it has no order or dates yet.',
            'One rule helps you check that the tree is complete: the 100% rule of the PMI (the Project Management Institute, the large professional body for project managers). Together, the branches must cover all the work, and nothing outside the project. If something has to happen and it is not in the tree, nobody does it.',
          ],
          why: [
            'A tree forces you to split big things into smaller ones until you have work someone can pick up. That shows you at once where something is not worked out yet.',
            'What is not in the tree has no owner and no hours. It is only noticed when the work is already stuck. A check up front, whether the branches together cover everything, catches that.',
          ],
          simpler: [
            'Think of a family tree, but for work. At the top is the whole project, below it the big parts, and at the very bottom the little pieces one person can do.',
            'Think of the run sheet for a school sports day: what is on it gets arranged. If the first-aid post is not on it, nobody sets it up, even though everyone assumed it would be there.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'package',
          title: 'Work packages and done-when',
          teach: [
            'A work package is a piece of work that one person or a small team can do and finish. How big? The 8–80 rule, a common rule of thumb: a package smaller than about 8 hours is micromanagement, bigger than about 80 hours hides surprises and can’t be tracked.',
            'Each package gets a verb, an owner and a definition of done, the check that says it’s finished: “Sort 3 months of cancellations by cause, done when the planning manager agrees with the categories.”',
          ],
          why: [
            'In a package of weeks of work, something can go wrong for a long time without anyone noticing. Tracking a package of one hour takes more time than doing it.',
            'An owner knows it is their work, and a “done when” shows them when they may stop. Without those two, everyone points at someone else or keeps going.',
          ],
          simpler: [
            'Think of a shopping list. A two-minute errand need not be on it, and “the whole move” is too big to tick off. In between sits the piece you finish in one go.',
            'Think of a job for a neighbour: “paint the fence, done when the paint is even all over”. They know it is theirs and when they may stop. “Have a look at that fence” leaves both open.',
          ],
          example: {
            kind: 'worked',
            text: 'At a grid operator, clients or planners often cancel jobs on the medium-voltage grid (the lines between the main grid and the neighbourhood), in the last week before the date. The goal: cut cancellations from 18% to under 8% in six months. With two planners and a team leader you put four deliverables on the wall: (1) a baseline of cancellations per cause, (2) a readiness check that tests whether permit, materials and crew are ready, agreed with planning and with the operations control centre (the control room that runs the grid remotely), (3) a pilot of six weeks in one region, (4) handover to all regional planners.\n\nUnder (1) hang work packages: “pull 3 months of cancellations from the planning system” (16 hours, the data analyst), “sort by cause with two planners” (12 hours), “discuss with the planning manager” (4 hours: under the 8, but the 8–80 rule is a rule of thumb, not a law; you could also add it to the sorting). Under (3) someone adds “brief the switching engineers”, the engineers who switch the grid off and on safely. You had forgotten that one.',
          },
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'team',
          title: 'Break it down together',
          teach: [
            'Make the breakdown together with the people who will do the work, not alone behind your laptop. Put sticky notes on the wall, one deliverable per column, and allow 60 minutes. People commit to what they helped break down themselves.',
            'They also see the packages you forgot: access to data, the works council (the elected group of employees that has a say in decisions) or training the night shift. Often forgotten: arranging permissions, training, and the handover to the line organisation that runs it afterwards.',
          ],
          why: [
            'Someone who helps think it through sees the plan as theirs. A plan handed down feels like someone else’s, and you put less into it.',
            'You know the project from above, the team knows the work up close. Only people who do it every day see the steps that do not stand out on paper, such as waiting for access.',
          ],
          simpler: [
            'Think of a reception you organise together with colleagues. People who choose what they take care of actually turn up. A list somebody hands you is easier to pass on.',
            'Think of a youth camp: the leaders know what has to happen on paper, but last year’s cook knows the kitchen has no oven. Looking together finds such things before you are standing there.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'push',
          title: 'When they would rather start now',
          teach: [
            'Resistance sounds like: “We don’t need all this planning, let’s just start.” Answer: “Agreed, we start this week. Give me one hour to see what we are saying yes to, so we are not surprised in month two.”',
            'Experts differ on how much detail you need on day one: some break everything down, others only the coming six weeks and the rest roughly. If you do not follow the technical work, ask the expert: “What has to be finished before you can start this?”',
          ],
          why: [
            'Someone who wants to start hears “planning” as “waiting”. If you acknowledge that drive and ask for only one hour, they do not have to choose between you and getting on with it.',
            'You know little about what is far away, so a detailed plan there is mostly guesswork. What is close you can already see well. That is why some plan precisely nearby and roughly far away.',
          ],
          simpler: [
            'Think of a child who wants to start a building set at once. Say “no, read first” and they lose interest. Say “yes, let’s just look first at which pieces are in the box” and they join in.',
            'Think of driving in fog: you see the first stretch sharply and the rest not at all. So you choose your next turn precisely and the rest of the route roughly.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “Do we really need a whole breakdown? We know what has to happen.”',
      recall: [
        {
          q: 'A food factory wants to reduce unplanned downtime on its filling lines. Which line in the WBS is a deliverable rather than an activity?',
          options: [
            'An overview of downtime per line',
            'Observing the filling lines for a week',
            'Discussing breakdowns with the shift leaders',
            'Getting the maintenance team to join in',
          ],
          answer: 'An overview of downtime per line',
          why: 'An overview can be pointed at and checked. Observing, discussing and joining in are work to get there; they only become a deliverable once you write down what they produce.',
        },
        {
          q: 'Your WBS contains the work package “Analyse breakdown data”: one analyst, estimated at 200 hours. What do you do according to the 8–80 rule?',
          options: [
            'Leave it: one analyst can finish the package',
            'Add a second analyst and split the hours',
            'Split it into at least three smaller packages',
            'Merge it with the package “Discuss causes”',
          ],
          answer: 'Split it into at least three smaller packages',
          why: 'Above roughly 80 hours a package hides surprises and you can’t track progress; 200 hours therefore becomes at least three packages (200 / 80 = 2.5), each with its own “done when”. A second analyst doesn’t change that: it stays one package of 200 hours of work. Merging makes it even bigger.',
        },
        {
          kind: 'best',
          q: 'You build the breakdown with your team instead of alone. What is the best reason?',
          options: [
            'The breakdown is finished sooner, because the team writes out the packages',
            'The team estimates the hours itself, so the estimates become more realistic',
            'The sponsor no longer has to approve the deliverables afterwards',
            'People feel bound to it and see work that you forgot',
          ],
          answer: 'People feel bound to it and see work that you forgot',
          close: 'The team estimates the hours itself, so the estimates become more realistic',
          why: 'Commitment and completeness: people carry out what they helped break down, and they spot packages such as data access or training the night shift. More realistic estimates is also true, but it belongs to estimating itself; it would be the best reason if the breakdown already existed and you asked the team for hours.',
        },
        {
          kind: 'best',
          q: 'An engineer in your team says: “All this planning is a waste of time, let’s just start.” What is the best response?',
          options: [
            '“The method requires a full breakdown before we are allowed to start the work.”',
            '“Agreed, we start this week. First one hour to see what we’re signing up for.”',
            '“Fine, start with what you’re surest about; we’ll do the breakdown later.”',
            '“Without a breakdown I can’t approve the hours you’re going to make.”',
          ],
          answer: '“Agreed, we start this week. First one hour to see what we’re signing up for.”',
          close: '“Fine, start with what you’re surest about; we’ll do the breakdown later.”',
          why: 'You go with their drive to do and still get the overview, for one hour. Starting with what they are surest about is also defensible and wins when the work is small and reversible, but then you postpone seeing what the team is signing up for.',
        },
        {
          kind: 'all',
          q: 'A project must cut the cancellations of jobs. Which lines in the WBS are a deliverable? Select all that apply.',
          options: [
            'Discuss cancellations with the planners',
            'A baseline of cancellations per cause',
            'Pull data from the planning system',
            'A pilot of six weeks in one region',
            'A readiness check the planners agree with',
          ],
          answers: [
            'A baseline of cancellations per cause',
            'A pilot of six weeks in one region',
            'A readiness check the planners agree with',
          ],
          why: 'A deliverable is something that exists at the end and can be checked: a baseline, a pilot, a check. Discussing and pulling data is work to get there, not a deliverable.',
        },
        {
          q: 'Your WBS is done. A team member says: “We also have to arrange the works council’s consent, but it is nowhere.” What does the 100% rule say?',
          options: [
            'That consent belongs in the schedule rather than in the tree, because the tree shows deliverables',
            'That consent belongs in the tree as a work package under a deliverable, otherwise nobody does it',
            'The tree is fine: 100% means the packages are about the same size',
            'That consent stays out of the tree, because the works council is not part of the project',
          ],
          answer: 'That consent belongs in the tree as a work package under a deliverable, otherwise nobody does it',
          why: 'The branches must together cover all the work. What has to happen and is not in the tree has no owner and no hours. The schedule only comes after the tree.',
        },
        {
          q: 'Put the steps of a breakdown in the right order.',
          kind: 'order',
          items: [
            'Write down what exists at the end: the deliverables',
            'Hang the deliverables in a tree under the project',
            'Split each deliverable into work packages',
            'Give each package an owner and a “done when”',
          ],
          why: 'You start from what exists in the end, hang it in a tree, split each deliverable into packages and only then give each package an owner and a check.',
        },
      ],
      situation: {
        scene: 'You’re at a food manufacturer. The plant manager hands you a project: “Reduce unplanned downtime (hours the line stands still without it being planned) on the filling lines by 30%.” Your team is a maintenance engineer, a shift lead and a planner. They are keen to start fixing things, beginning with the capper (the machine that screws the caps on).',
        ask: 'How do you get to a breakdown without killing their energy?',
        model: '“Great that you want to start. Let’s spend one hour tomorrow on what this project must deliver, so we all aim at the same thing.” Then with sticky notes: what will exist at the end, like a downtime baseline per line, the top causes, fixes in place, a way to keep it up. Under each one, packages with an owner and a “done when”.',
        rubric: [
          'Keeps the energy by limiting planning to a short session',
          'Starts from deliverables, not activities',
          'Gives each package an owner and a “done when”',
        ],
        pushback: {
          lines: [
            '“We know what’s broken. Why spend a week on boxes and lists when we could be fixing the capper today?”',
            '“Last project we made a beautiful plan and nothing happened. The guys lose interest if they don’t see action.”',
          ],
          model: '“I get it, and we will fix the capper this week. Alongside it, give me one hour on Thursday to list what else eats downtime, so we don’t fix the wrong things first. Your capper goes on that list as item one, already started.”',
          rubric: [
            'Acknowledges their energy and the bad experience',
            'Holds to a short breakdown before the full push',
            'Proposes doing both: a quick fix now and a short planning session',
          ],
        },
      },
      sayIt: 'Explain to a new colleague in 60 seconds how you break a project down, from deliverables to work packages.',
      terms: [
        {
          term: 'Deliverable',
          def: 'Something that exists at the end of the project and can be checked.',
        },
        {
          term: 'WBS',
          def: 'Work breakdown structure: a tree from project to deliverables to work packages, covering all the work.',
        },
        {
          term: 'Work package',
          def: 'A piece of work one person or small team can do and finish, with an owner and a “done when”.',
        },
        {
          term: '8–80 rule',
          def: 'Rule of thumb: work packages between about 8 and 80 hours of effort.',
        },
        {
          term: 'Definition of done',
          def: 'The agreed check that says a package or deliverable is finished.',
        },
      ],
    },
    {
      id: 'pm.plan.scope',
      gist: 'Fix on one page what is in and what is out, with a checkable acceptance criterion and written-out exclusions and assumptions.',
      title: 'Fixing the scope: what’s in and what’s out',
      pre: [
        {
          q: 'Your project must shorten the lead time of the CNC department. Which line on the scope page is well written?',
          options: [
            '“Goal: improve the department’s lead time considerably”',
            '“Out of scope: the paint line, the warehouse and new machines”',
            '“Assumption: the shift leaders have time for the project”',
            '“Acceptance: the operations manager is satisfied with the result”',
          ],
          answer: '“Out of scope: the paint line, the warehouse and new machines”',
          why: 'An exclusion with names is unambiguous. The other lines are too vague to check: “considerably”, “time” and “satisfied” don’t say when something holds.',
        },
      ],
      parts: [
        {
          id: 'a4',
          title: 'The scope on one page',
          teach: [
            'A director hears you will shorten the lead time and thinks of the whole factory. You meant only the CNC department, where computer-controlled machines work metal. As long as that is not on paper, you are talking about two different projects.',
            'The scope is what the project delivers and what it does to get there. Anything not in it is not part of the project. A scope statement puts that on one page: the goal, the deliverables, what is out of scope, the assumptions and how you will know it’s done. The breakdown into work packages, small pieces of work, follows afterwards.',
          ],
          why: [
            'The same word calls up a different picture in each person. Only when you put it in black and white does someone notice that their picture is bigger or smaller than another’s.',
            'One page forces choices: what does not fit stays out. What is on it can be read and signed in a minute, without searching a long document.',
          ],
          simpler: [
            'Think of two people who say they will “just do the garden”. One means mowing, the other redesigning the whole garden. Only when you write down what you mean do you see that difference.',
            'Think of an order form with fixed boxes: what you buy, what you do not buy, what you assume and how you know it is right. One sheet, quick to read and to sign.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'out',
          title: 'What is out of scope',
          teach: [
            'Out of scope is the most powerful line on that page. Write down what you do not do: “the paint line is out of scope”, “we do not buy new machines”, “we do not change the ERP system (the central business system for orders and stock)”.',
            'What is not excluded, someone will sooner or later expect. If requests keep getting added later, the project grows unnoticed: that is called scope creep. An exclusion on paper then gives you something to point at.',
          ],
          why: [
            'People fill in what nobody says, and usually generously. An exclusion removes the most obvious “maybe also” before anyone asks.',
            'Each small request seems reasonable. Without a limit they pile up, until the project is much bigger than agreed although nobody ever took one big decision.',
          ],
          simpler: [
            'Think of a neighbour who asks: “can you keep an eye on the house?” Without an agreement they assume that also means watering the plants, forwarding the post and walking the dog. A rule “only the post” prevents that.',
            'Think of a guest list for a party where every guest brings “just one more friend”. Each extra face seems like nothing, but in the end the hall is too full. An agreed maximum is the brake.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'accept',
          title: 'When is it done?',
          teach: [
            'An acceptance criterion is a checkable requirement a deliverable must meet to be accepted. Not “better planning”, but “the weekly schedule is fixed every Friday at 12:00 and is used by the shift leaders three weeks in a row”.',
            'Also agree who accepts. Without criteria and a name, “done” becomes a feeling, and that feeling shifts when the project is almost finished.',
          ],
          why: [
            '“Better” is an opinion, and opinions differ. A time and a number of weeks anyone can check, so there is nothing to argue about.',
            'A feeling of “done” changes with who looks and how tired everyone is. One name and a short list turn it into one decision, taken by one person.',
          ],
          simpler: [
            'Think of a baker who says: “the loaf is done when the bottom sounds hollow”. You can hear and check that. “It looks good” is an opinion.',
            'Think of a football match with a referee who says it is over. Without them each team names its own end time, and the arguing never stops.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'assume',
          title: 'Assumptions and constraints',
          teach: [
            'An assumption is something you take as true without it being proven: “the data from the MES (the system that records what the machines make) is correct from January”, “the shift leaders have 4 hours a week”. A constraint is a fixed limit: budget, end date, the summer shutdown.',
            'Write assumptions down and put the most important on the risk list, the list of things that can go wrong. An assumption that turns out wrong is a risk that has already happened.',
          ],
          why: [
            'Assumptions feel obvious, so nobody says them out loud. A constraint is already set by someone outside the team; an assumption you still have to test yourself.',
            'Your plan rests on your assumptions. If one is wrong, the plan above it wobbles, and you only notice when it is too late, unless you write it down and follow it.',
          ],
          simpler: [
            'Think of a picnic. “The weather will be nice” is an assumption: you hope so. “It starts at noon” is fixed. That difference decides what you can still check and what you cannot.',
            'Think of a football club that assumes the pitch is free on Saturday. If the secretary writes that down, they phone the council on Thursday. If not, they only find out when the pitch turns out to be taken.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'sign',
          title: 'The page complete and signed',
          teach: [
            'Experts differ on how fixed scope should be. Classic methods fix it and steer on deviations; others fix time and budget and let the content move. In improvement projects a middle way often works: the goal and what is out of scope are fixed, the solutions are not.',
            'Have the sponsor, the manager who pays for the project and decides on it, sign the page. A sharp question in that conversation: “What would disappoint you, even if we deliver everything on this list?”',
          ],
          why: [
            'A fixed goal gives direction. Fixed solutions shut out chances you only see during the work. A middle way keeps the goal firm and leaves the road to it free.',
            'With a signature the sponsor makes the decision that they agree. The question about disappointment brings up expectations that are on no list at all.',
          ],
          simpler: [
            'Think of a road trip. The destination is fixed, the route is not: a closed bridge or a nice detour changes the path, not the goal.',
            'Think of a contract you sign: afterwards you cannot say you did not know. And if you ask beforehand what would disappoint someone, you hear what is not in it.',
          ],
          example: {
            kind: 'worked',
            text: 'A metalworking company with 120 people wants shorter delivery times. Together with the operations manager you write the page.\n\nGoal: the lead time from order release to finished product in the CNC department from an average of 15 to 8 working days, within four months. Deliverables: baseline, value stream map (a drawing of the flow of material and information), new planning rules, trained planners. Out of scope: paint line, warehouse, new machines. Assumptions: MES data usable from January; the planner has one day a week. Acceptance: an average of at most 8 working days, four weeks in a row, measured in the MES, accepted by the operations manager.\n\nIn week 5 the director asks: “What about the paint line?” You point to the line and note it as a follow-up.',
          },
          ask: [
            'r2',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “But surely that was included? I assumed it was.”',
      recall: [
        {
          q: 'Which acceptance criterion for the deliverable “a new weekly plan” can you really check afterwards?',
          options: [
            '“The planners and shift leaders find the new weekly plan clear and workable”',
            '“The weekly plan was set up on Lean principles and discussed with the management team”',
            '“The weekly plan goes into use as soon as possible after the kick-off”',
            '“The weekly plan is fixed Friday 12:00, used three weeks in a row”',
          ],
          answer: '“The weekly plan is fixed Friday 12:00, used three weeks in a row”',
          why: 'An acceptance criterion must be checkable: a time and a number of weeks. “Clear and workable” is an opinion, the Lean principles are a way of working, and “as soon as possible” is no criterion.',
        },
        {
          kind: 'best',
          q: 'In week 5 the director asks: “And the paint line?” Your scope page says nothing about it. Which line on the page would have best prevented the question?',
          options: [
            'A sharper goal, naming the department and a number',
            'An exclusion: what the project won’t do',
            'An acceptance criterion with a date',
            'An assumption about the available time',
          ],
          answer: 'An exclusion: what the project won’t do',
          close: 'A sharper goal, naming the department and a number',
          why: 'An exclusion fixes the expectation in advance: the question already has an answer on paper. A sharper goal helps too and would win if the confusion were about the goal itself (what “lead time” measures), but it doesn’t say what you exclude; the director has to infer it.',
        },
        {
          q: 'You write the goal on the scope page: the lead time of the CNC department goes from an average of 15 to 8 working days. How many percent shorter is that?',
          number: 46.7,
          tolerance: 0.5,
          unit: '%',
          why: '(15 − 8) / 15 = 7 / 15 = 0.467, so about 46.7% shorter.',
          hint: 'Divide the difference in working days by the old lead time.',
        },
        {
          q: 'The planner says: “The MES data is reliable from January, I’m counting on that.” What do you do with it on the page?',
          options: [
            'Write it down as an assumption and put the important ones on the risk register',
            'Write it down as a constraint, because data quality can’t be changed by the project',
            'Write it down as an acceptance criterion, so the sponsor signs for it',
            'Include it as a deliverable and give it an owner in the WBS',
          ],
          answer: 'Write it down as an assumption and put the important ones on the risk register',
          why: 'It isn’t proven yet, so it is an assumption; if it’s wrong it is a risk that has already happened. A constraint is fixed (budget, end date); data quality isn’t.',
        },
        {
          q: 'Which of these are constraints: limits that are already fixed? Select all that apply.',
          kind: 'all',
          options: [
            'The budget the board has released',
            'The data is correct from January',
            'The summer shutdown of the factory',
            'The shift leaders have 4 hours a week',
            'The supplier delivers on time',
          ],
          answers: [
            'The budget the board has released',
            'The summer shutdown of the factory',
          ],
          why: 'Budget and shutdown are fixed, even if the project finds that awkward. That the data is right, the shift leaders have time and the supplier delivers on time is not yet proven: those are assumptions.',
        },
        {
          q: 'Match each line to the part of the scope page where it belongs.',
          kind: 'match',
          pairs: [
            [
              'We do not do the paint line',
              'Out of scope',
            ],
            [
              'The planner has one day a week',
              'Assumption',
            ],
            [
              'An average of at most 8 working days, four weeks in a row',
              'Acceptance criterion',
            ],
            [
              'The summer shutdown starts in week 29',
              'Constraint',
            ],
          ],
          why: 'What the project does not do is an exclusion, what is not yet proven an assumption, what you can check an acceptance criterion and what is fixed a constraint.',
        },
        {
          q: 'A director hears “we shorten the lead time” and thinks of the whole factory. You mean one department. What is the best way to find that difference before the project starts?',
          options: [
            'Send the director a progress email once the project is running',
            'Wait until the director asks questions about the scope',
            'Put the goal and the department on one page and have it read',
            'Write a detailed plan for the whole project',
          ],
          answer: 'Put the goal and the department on one page and have it read',
          why: 'On paper you see at once that you mean different things, before work and money are in it. A progress email comes too late, and nobody reads a long plan.',
        },
      ],
      situation: {
        scene: 'You’re at a metalworking company with 120 people. The operations manager calls your assignment “Lean in the CNC department”. In the first meeting the director also mentions the paint line, the warehouse and “the culture”.',
        ask: 'How do you make the scope clear without turning the director down?',
        model: '“Good that you look so broadly. To show real results in four months, I propose: CNC lead time from 15 to 8 working days. I’m deliberately putting the paint line and the warehouse out of scope, with a note that they can be a follow-up. I’ll put it on one page with the deliverables and how we’ll know it’s done, and I’d like to go through it with you on Friday.”',
        rubric: [
          'Values the broad view and still makes a choice',
          'Makes exclusions explicit and names a follow-up',
          'Puts it on one page with a moment to sign',
        ],
        pushback: {
          lines: [
            '“Out of scope sounds like you don’t think the paint line matters. That’s exactly where the misery is.”',
            '“Sign a page? We’re not the town council. Let’s just start.”',
          ],
          model: '“The paint line matters, and that’s exactly why I don’t want to do it by halves. Once we hit the CNC lead time, we know how it works and we’ll tackle the paint line faster. The page takes ten minutes to read, and it stops us arguing in three months about what was promised.”',
          rubric: [
            'Acknowledges the importance of what is out of scope',
            'Explains why a narrow scope gives results sooner',
            'Keeps the page small and practical rather than formal',
          ],
        },
      },
      sayIt: 'Explain to a shift leader in 60 seconds what goes on a one-page scope statement and why “out of scope” is the most important line.',
      terms: [
        {
          term: 'Scope',
          def: 'What the project delivers and what it does to get there; anything outside it doesn’t belong.',
        },
        {
          term: 'Scope statement',
          def: 'One page with the goal, deliverables, what is out of scope, assumptions and acceptance criteria.',
        },
        {
          term: 'Out of scope',
          def: 'What the project deliberately won’t do, written down explicitly.',
        },
        {
          term: 'Acceptance criterion',
          def: 'A checkable requirement a deliverable must meet to be accepted.',
        },
        {
          term: 'Assumption',
          def: 'Something taken as true without proof; a risk if it turns out wrong.',
        },
      ],
    },
    {
      id: 'pm.plan.products',
      gist: 'Plan from products: first the end product, then the tree of products, what good means for each, and finally their order.',
      title: 'Product-based planning (PRINCE2)',
      pre: [
        {
          q: 'You are a project manager at a grid operator that uses PRINCE2. Your team starts with a weekly schedule of tasks, but the steering group asks what the project delivers. Where does product-based planning start?',
          options: [
            'With the team’s tasks, grouped per week',
            'With the budget the steering group releases for the project',
            'With the end product and its acceptance by the customer',
            'With the team’s availability over the coming weeks',
          ],
          answer: 'With the end product and its acceptance by the customer',
          why: 'Product-based planning starts from the end product: what it is and when the customer accepts it. Tasks, budget and staffing come after.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'Products first, tasks later',
          teach: [
            'Say a steering group (the meeting that decides on the project) at a grid operator asks: “What does this project deliver?” Your team only has a weekly plan full of tasks. PRINCE2, a British project method that many governments and large organisations use, has a technique for this: product-based planning.',
            'You plan first from products, the things the project makes, such as an approved measuring method or a trained group. Only then do you plan the activities. It looks like a work breakdown structure (WBS), a tree of deliverables, but with four fixed steps and stricter demands on each product.',
          ],
          why: [
            'A weekly plan shows what people do, not what will exist. The steering group decides on the result, so it can only use a plan that starts at the result.',
            'A product has an end point someone can judge. Reasoning from product to activity prevents you from planning work that produces nothing.',
          ],
          simpler: [
            'Think of a garage: the customer asks what they will have after the appointment. The mechanic does not give the hours worked but the result: a car with new brakes. The customer wants to know what they get, not who turns which bolt when.',
            'Think of building a house: you draw the house first, the order of work only after. With only an order of work, nobody knows what stands there at the end.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'steps',
          title: 'End product and product tree',
          teach: [
            'Step 1: the project product description, what the end product is and when the client accepts it. Step 2: the product breakdown structure (PBS), a tree of all products, including intermediate products such as “approved measuring method”.',
            'Do not forget the management products: a steering group decision or a project plan also has to be produced, and also takes time. They are not for the client, but without that decision the project does not move on.',
          ],
          why: [
            'An end product with acceptance fixes when you are done. The tree splits that big whole into pieces you can make and check separately.',
            'Management products are not part of the client’s work, so they drop out if you only think of the end product. Yet someone has to make them, and that takes hours.',
          ],
          simpler: [
            'Think of a flat-pack wardrobe. Step 1 is the picture on the box and how you can tell it is right: straight and nothing wobbles. Step 2 is the parts list, including the in-between pieces such as the assembled frame.',
            'Think of a wedding: the couple only sees the party, but someone has to make the guest list and the running order. The visible and the invisible work both count.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'describe',
          title: 'Description and order',
          teach: [
            'Step 3: a product description per important product: purpose, composition, quality criteria, who makes it and who approves it. A large part is about quality: how do you know it is good?',
            'Step 4: a product flow diagram, arrows that show in which order products come into being. A product can only start when all the products it depends on are ready. The dependencies for the schedule follow from this, and often you discover products here that were missing from the tree.',
          ],
          why: [
            'Without a quality criterion nobody knows when a product is good enough, which leads to argument or rework afterwards. The criterion makes the judgement known beforehand.',
            'An arrow says: this product needs that other product. Draw all the arrows and you see which product can start when, and which product is still nowhere in the tree.',
          ],
          simpler: [
            'Think of an order at a carpenter’s. If you say what the cupboard should look like and how you can tell it is good, they can make it well and you can check it.',
            'Think of a flow chart for cooking a meal: the sauce must be ready before the pasta is on the plate. The arrow from sauce to pasta shows what has to come first.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'external',
          title: 'Products from outside',
          teach: [
            'An external product is something the project needs but does not make itself: the drawing from the machine builder, IT access, the advice of the works council (the elected group of employees that has a say in decisions). In the diagram it gets a different shape, usually an oval.',
            'Precisely those products from outside often decide the schedule, and nobody in the team controls them. Put an owner on each, and the date by which you need it at the latest.',
          ],
          why: [
            'What you do not make yourself is not in your work packages, so it is easily missing from the tree. Drawing it separately shows that you are waiting for someone else.',
            'Someone outside the team has their own priorities and does not see your deadline. Only with a name and a date do they know you count on them.',
          ],
          simpler: [
            'Think of a web shop: you pack everything yourself, but the parcel only reaches the customer when the courier comes by. The courier is not on your task list, yet your whole delivery depends on them.',
            'Think of a painter who can only start once the plasterer is done. The plasterer has other jobs too and does not know the painter is waiting. Only with a name and a date do they know you are counting on them.',
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator you make the product breakdown structure for the project “standardised job preparation for MV jobs” (jobs on the medium-voltage grid, the lines between the main grid and the neighbourhood). On the wall are: baseline of job preparation lead time, new standard way of working, trained job preparers, pilot evaluation. The standard way of working can only be tested with a valid template for switching plans from the operations control centre (the control room that runs the grid remotely), and the project does not make that template itself.',
            ask: 'What is missing from the tree, and what do you put as an external product in the product flow diagram?',
            reveal: 'The template is an external product: an oval in the diagram, with an owner at the operations control centre and a latest date before the pilot. The tree is missing management products, such as the steering group’s rollout decision and the project plan.\n\nAnd “trained job preparers” gets a product description with a quality criterion, for example: all eight job preparers have prepared two jobs with the new method, checked by the team leader.',
          },
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'tailor',
          title: 'How heavy do you make it?',
          teach: [
            'Experts differ on how heavy it should be. Full descriptions for every product feel like paperwork in a small improvement project; PRINCE2 itself asks you to fit the method to the job (tailoring). A common middle way: descriptions only for products someone else must approve.',
            'A sharp question for each product: “Who says this is good, and what do they look at?” If a product has no answer, you know the description is needed.',
          ],
          why: [
            'Paperwork costs time you do not spend on the work. It pays off only where a second person has to judge: there a description prevents argument about what is good.',
            'If nobody can say who approves it and on what, nobody knows when the product is finished either. You fill that gap with the description.',
          ],
          simpler: [
            'Think of a sketch on a beer mat for yourself and a full building drawing for the council. You only work out the full drawing because somebody else has to approve it.',
            'Think of an exam with no marking scheme: one teacher passes an answer and another fails the same answer. One question, “what do you look at?”, clears that up.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “A product description for a training? We just give the training, don’t we?”',
      recall: [
        {
          q: 'Put the four steps of product-based planning in the right order.',
          kind: 'order',
          items: [
            'Describe the end product and when the client accepts it',
            'Draw the tree of all products',
            'Write a product description for each important product',
            'Draw the product flow diagram with the order',
          ],
          why: 'First you know what the end product is, then which products belong to it, then what each must achieve. Only when you know all products can you put them in order.',
        },
        {
          q: 'The pilot depends on a template for switching plans that the control centre makes itself. How do you put it in the product flow diagram and the schedule?',
          options: [
            'As an external product, with an owner at the control room and a date',
            'As a work package of the team, with hours and an owner from the team',
            'As a management product of the steering group, with a decision date',
            'Not separately: it is already in the pilot’s product description',
          ],
          answer: 'As an external product, with an owner at the control room and a date',
          why: 'The project doesn’t make the template itself, so it is an external product: an ellipse with an owner outside the team and the latest date you need it. As a work package you would suggest you control it.',
        },
        {
          kind: 'best',
          q: 'You write the product description of “trained work planners”. Where is it best to put extra time?',
          options: [
            'The purpose of the product: why we train them',
            'The composition: which parts the training consists of',
            'Who gives the training and what it costs',
            'The quality criteria: what the team lead checks',
          ],
          answer: 'The quality criteria: what the team lead checks',
          close: 'The purpose of the product: why we train them',
          why: 'A large part of a product description is about quality: without a criterion nobody knows when it is done, and this is where you answer “who says this is good, and how can they tell?”. The purpose is useful too and wins when nobody knows why the product is needed; for trained work planners the purpose is clear, the checkable end point is not.',
        },
        {
          q: 'The pilot (6 weeks) needs two things: the standard way of working and an external template that arrives in week 9. The baseline takes 3 weeks from now and the standard way of working 4 weeks after that. After how many weeks from now is the pilot finished at the earliest?',
          number: 15,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'The standard way of working is ready after 3 + 4 = 7 weeks, the template after 9. The pilot starts at the later of the two, week 9, and takes 6 weeks: 15.',
          hint: 'The pilot can only start when both predecessors are done: take the later one.',
        },
        {
          q: 'A team writes down what the project makes. Which line is a product in product-based planning?',
          options: [
            'Train the job preparers',
            'Meet weekly with the steering group',
            'An approved measuring method',
            'Run the pilot with the job preparers',
          ],
          answer: 'An approved measuring method',
          why: 'A product is something that will exist and that someone can judge. Training, meeting and running the pilot are activities, work to arrive at a product.',
        },
        {
          q: 'Which of these belong in the product tree of the project? Select all that apply.',
          kind: 'all',
          options: [
            'An approved measuring method',
            'Running the pilot with the job preparers',
            'The steering group’s rollout decision',
            'Trained job preparers',
            'The project plan',
          ],
          answers: [
            'An approved measuring method',
            'The steering group’s rollout decision',
            'Trained job preparers',
            'The project plan',
          ],
          why: 'A measuring method and trained job preparers are products, the decision and the plan are management products: they also have to be made. Running the pilot is an activity, not a product.',
        },
        {
          q: 'Your team works on five products. For which product in a small improvement project do you write the full product description?',
          options: [
            'The new switching plan template, which the control room must approve',
            'The agenda of the weekly meeting with the team',
            'The team’s list of hours worked on the project',
            'A note with the outcome of the baseline measurement',
          ],
          answer: 'The new switching plan template, which the control room must approve',
          why: 'A description pays off where someone else must approve: what they look at must be fixed beforehand. The team approves the other three itself, so a short note is enough there.',
        },
      ],
      situation: {
        scene: 'At a grid operator the sponsor asks you for “a PRINCE2 plan” for the work preparation project. The work planners sigh: last time they got a 40-page binder nobody read.',
        ask: 'How do you use product-based planning without losing the team?',
        model: '“We’ll keep it light: one afternoon with sticky notes. First what the final product is and when the sponsor accepts it. Then all products in a tree, including the template we need from the control centre. Only products someone else must approve get a short description with quality criteria. The flow diagram goes on the wall and is our schedule straight away.”',
        rubric: [
          'Tailors the method to the size of the project',
          'Names external products with an owner',
          'Links product descriptions to who approves',
        ],
        pushback: {
          lines: [
            '“PRINCE2 says every product gets a description. When the auditor looks later, I don’t want anything missing.”',
            '“My people won’t understand those drawings with little ellipses. Just give them a task list.”',
          ],
          model: '“PRINCE2 itself asks us to tailor it, and I’ll record that choice in the project plan, so the auditor sees a deliberate decision. I won’t turn it into a drawing class for your people: the diagram is just the order in which things must be ready, and the ellipses are what we need from others. Their task list follows from it.”',
          rubric: [
            'Uses tailoring as a reasoned choice',
            'Translates the diagram into the team’s language',
            'Shows that the task list follows from the products',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds the four steps of product-based planning and what an external product is.',
      terms: [
        {
          term: 'PRINCE2',
          def: 'British project method (PRojects IN Controlled Environments), strong on stages, products and decision points.',
        },
        {
          term: 'Product breakdown structure',
          def: 'Tree of all products of a project, including intermediate and management products (PBS).',
        },
        {
          term: 'Product description',
          def: 'Per product: purpose, composition, quality criteria, maker and approver.',
        },
        {
          term: 'Product flow diagram',
          def: 'Diagram with arrows showing the order in which products come into being; it gives the dependencies.',
        },
        {
          term: 'External product',
          def: 'Something the project needs but doesn’t make itself, such as a drawing, access or a decision by others.',
        },
      ],
    },
    {
      id: 'pm.plan.control',
      gist: 'With an approved baseline and tolerances the project manager steers inside the margin; outside it they report an exception to the steering group.',
      title: 'Baseline, tolerances and rolling wave planning',
      pre: [
        {
          q: 'You are planning a nine-month improvement programme. The steering group wants an end date now, but the solution is still unclear. What is the best approach?',
          options: [
            'Work the whole programme out to task level, so the end date is fixed',
            'Name milestones and leave the work in between open',
            'Plan week by week what is needed, and give no end date',
            'The coming weeks in detail, the rest in blocks with a date',
          ],
          answer: 'The coming weeks in detail, the rest in blocks with a date',
          why: 'Rolling wave: detail where you know it, rough blocks with a date further out. Planning everything up front uses knowledge you don’t have yet; milestones alone or week-by-week planning gives the steering group no checkable plan.',
        },
      ],
      parts: [
        {
          id: 'baseline',
          title: 'The baseline',
          teach: [
            'At a dairy plant the sponsor signs the scope in week 2. In week 6 the production manager asks for an extra line. Whether that is “extra” you can only see if you know what was there in week 2.',
            'The scope baseline is the approved version of the scope statement, the work breakdown structure (WBS, a tree of deliverables and work packages) and the definitions, with a date and the sponsor’s signature. From then on you do not change things quietly: every change goes through a decision.',
          ],
          why: [
            'Without a fixed point in the past you cannot measure growth. Nobody knows what the agreement was, and everyone remembers a different version.',
            'A signature with a date turns a plan into an agreement. Whoever wants to change something later has to ask openly, so small changes do not slip through unnoticed.',
          ],
          simpler: [
            'Think of a photo of your room before you start renovating. With that photo you can say: this was not here before. Without it you argue about what was always there.',
            'Think of a rental contract both parties sign. If either wants to change something, they have to do it together. Nobody can quietly adjust it.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'tolerance',
          title: 'Tolerances and exceptions',
          teach: [
            'A tolerance is the agreed margin within which the project manager may adjust alone, per goal: for example two weeks on the end date, 10% on the budget, small scope changes with no effect on the goal. That way the steering group, the meeting that decides on the project, is not busy with crumbs.',
            'In PRINCE2, the project method that uses the word tolerance this way, the rule is: if you forecast that a tolerance will be exceeded, you report it at once as an exception to the steering group, not only when it has happened.',
          ],
          why: [
            'A steering group has little time. A margin gives you room for small matters and leaves its time for the decisions that really count.',
            'If you only report when it has already gone wrong, the steering group can no longer choose anything. A forecast comes earlier, so options remain, such as more time or less work.',
          ],
          simpler: [
            'Think of pocket money: a child may decide how to spend an amount. Above it, they ask their parents first. That way the parents are not busy with sweets.',
            'Think of a storm warning: you warn beforehand, not when the roof tiles are already flying. Whoever knows in time can still choose what to do.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'change',
          title: 'Working out a change',
          teach: [
            'Every change request, a written request to change the scope, comes with an impact analysis: what does it do to time, money, quality and risk? That lets the steering group decide with the consequences in view.',
            'For the schedule the sum is simple, with two terms: the critical path is the longest chain of dependent work, and the buffer is the reserve time you set aside. Extra work on the critical path moves the end date, minus whatever buffer is left. Extra work elsewhere only costs time if it is more than that task’s float: how much it may slip without moving the end.',
          ],
          why: [
            'A request seems small as long as you only look at the request. The impact analysis puts it next to the rest of the plan, so you see the price before anyone says yes.',
            'On the critical path every task hangs on the next, so each extra week shifts everything. A buffer absorbs it until it is gone. Elsewhere the float absorbs it, until that is used up too.',
          ],
          simpler: [
            'Think of an extra order in a restaurant. The waiter first asks: does it fit in the kitchen, what time is it, what does it mean for the other tables? Only then do they say yes.',
            'Think of a job interview you leave early for. A detour costs nothing as long as it is shorter than your margin; if it is longer, you are late. The margin is the buffer, the detour the extra work.',
          ],
          example: {
            kind: 'faded',
            text: 'At a dairy plant your project shortens changeover times with SMED (a method to make changeovers faster) on lines 3 and 4. The scope baseline was signed in week 2: end date week 16, project buffer still 2 weeks, tolerance on the end date 1 week. In week 6 the production manager asks to include line 5. The maintenance engineer estimates line 5 at 3 weeks of extra work for the same team, on the critical path.',
            ask: 'What is the impact on the end date if the steering group says yes without moving anything, and who decides?',
            reveal: '3 weeks of extra work against 2 weeks of buffer: the end date moves a week, to week 17, and the buffer is gone. That falls just within the tolerance of 1 week, but line 5 is a scope change, so the steering group decides, not you.\n\nYou put three options to them: line 5 added and week 17, with no buffer for the rest; line 5 as a follow-up after week 16; or swap line 4 for line 5 if that delivers more.',
          },
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'rolling',
          title: 'Planning in waves',
          teach: [
            'Rolling wave planning is the opposite of fixing everything up front: you only detail what is close. The coming six to eight weeks are work packages with an owner and an estimate; further away are rough blocks.',
            'Such a planning package has a goal, rough size and budget, but no tasks yet. At a fixed moment, such as a phase change, you work out the next wave. That is not a scope change: only the detail comes later.',
          ],
          why: [
            'The further away, the less you know. Detail about something half a year off is usually wrong and has to be redone. What is close you can estimate well.',
            'Goal, size and budget were already fixed; only the tasks were not. Filling them in later changes nothing about what the project delivers, so there is no change anyone has to approve.',
          ],
          simpler: [
            'Think of the weather forecast: for tomorrow it goes hour by hour, for next week it says only “changeable”. Planning works the same: close up in detail, far away in broad lines.',
            'Think of a holiday: you book the hotel, but you plan each day on the spot. The trip is already agreed, only the filling-in comes later. Nobody calls that a new trip.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'detail',
          title: 'How far ahead?',
          teach: [
            'Experts differ on how far ahead to detail. Whoever works out everything on day one plans with knowledge they do not have yet and has to redo a lot later. Whoever plans only the coming weeks cannot give the steering group an end date.',
            'Rolling wave combines a baseline in broad lines with detail per wave. A sharp question at every phase change: “What do we know now that we did not know at the start, and what does that mean for the rest?”',
          ],
          why: [
            'A plan is only as good as the knowledge behind it. On day one that is small, yet the steering group still wants a date. The middle way is a date in broad lines plus detail per wave.',
            'At every phase change you have new facts. The question forces you to use them to adjust the rest of the plan, instead of following the old plan.',
          ],
          simpler: [
            'Think of a route planner: it gives you an arrival time at departure and keeps adjusting it as you drive. A date in broad lines, sharper along the way.',
            'Think of a cooking contest where halfway you notice the oven is smaller than you thought. The good cook asks what that means for the rest of the menu.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “I want to know now what happens in month eight. Down to the week.”',
      recall: [
        {
          q: 'Your tolerance on the end date is one week and your project buffer is used up. You forecast that a supplier delay moves the end date three weeks. What do you do first according to PRINCE2?',
          options: [
            'You report it once the tolerance has actually been exceeded, so you don’t raise a false alarm',
            'You report the forecast breach now as an exception to the steering group',
            'You adjust the baseline and let the sponsor know afterwards',
            'You ask the team to catch up the three weeks with overtime',
          ],
          answer: 'You report the forecast breach now as an exception to the steering group',
          why: 'If you forecast that a tolerance will be exceeded, you report it straight away as an exception, not once it has happened. You can’t adjust the baseline yourself outside your margin; catching up with overtime is an option to put to the steering group, not a replacement for the report.',
        },
        {
          q: 'You must tell the steering group what a change request does. It costs 5 weeks of extra work on the critical path; the project buffer is 3 weeks. How many weeks does the end date move if the steering group says yes and you shift nothing else?',
          number: 2,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'Extra work on the critical path moves the end date, minus the buffer that is left: 5 − 3 = 2 weeks.',
          hint: 'Subtract the buffer from the extra work.',
        },
        {
          q: 'In week 8 you work out the planning package “roll-out to line 4” into work packages with an owner and an estimate. A manager says: “This is a scope change, so it goes to the steering group.” What is your answer?',
          options: [
            'Agreed: new tasks in the schedule are a change to the baseline',
            'No, planning packages sit outside the baseline and may change freely',
            'Agreed, because working out a package requires an impact analysis',
            'No: the content was already agreed, only the detail is added',
          ],
          answer: 'No: the content was already agreed, only the detail is added',
          why: 'The planning package already had a goal, size and budget; working out its tasks doesn’t change the scope. Planning packages are in the baseline, so “change freely” is wrong too.',
        },
        {
          q: 'A change adds two weeks of work to a task off the critical path, which has three weeks of total float. The same task also starts a week late because of a late supplier. What happens to the end date?',
          options: [
            'It moves 3 weeks: two weeks of work and a week of delay',
            'It moves 2 weeks: the late start disappears against the float',
            'It stays the same: the float covers both, and is then used up',
            'It moves 1 week: the float covers two of the three weeks',
          ],
          answer: 'It stays the same: the float covers both, and is then used up',
          why: 'The float is 3 weeks and 2 + 1 = 3 weeks go into it: the end date stays the same, but the task now has no float left and the next setback does move the end.',
        },
        {
          q: 'In week 6 a sponsor wants an extra part added. Your team says: “Wasn’t that already in?” What helps you most to settle this?',
          options: [
            'The signed scope baseline from week 2, which does not include the part',
            'The progress report of the past weeks, with the planned work',
            'The risk list, because it holds the changes that may come',
            'The conversation with the sponsor, because they know best what they meant',
          ],
          answer: 'The signed scope baseline from week 2, which does not include the part',
          why: 'The baseline is the approved version with a date. With it you see whether something is really extra. A report or a conversation mostly gives memories, and those differ.',
        },
        {
          q: 'Match each situation to what you do.',
          kind: 'match',
          pairs: [
            [
              'You forecast that the end date will move more than the tolerance',
              'You report it now as an exception to the steering group',
            ],
            [
              'A request changes the content of the project',
              'The steering group decides, based on an impact analysis',
            ],
            [
              'The end date moves half a week, within the tolerance',
              'You adjust yourself and keep the steering group informed',
            ],
            [
              'You work out the tasks of a planning package',
              'That is not a scope change: only the detail is added',
            ],
          ],
          why: 'Within the margin you adjust yourself; if you expect to go outside it, you report at once. If the content changes, the steering group decides. The detail of a package was already agreed.',
        },
        {
          q: 'A team member explains rolling wave planning to the steering group. Which statements fit it? Select all that apply.',
          kind: 'all',
          options: [
            'The coming weeks are work packages with an owner and an estimate',
            'The tasks up to the end are fixed on day one',
            'Far ahead there are rough blocks with goal, size and budget',
            'The steering group gets an end date at the end',
            'At a phase change you work out the next wave',
          ],
          answers: [
            'The coming weeks are work packages with an owner and an estimate',
            'Far ahead there are rough blocks with goal, size and budget',
            'At a phase change you work out the next wave',
          ],
          why: 'Rolling wave details only what is close and works out the rest as you get closer. Fixing everything up front is the opposite, and a rough end date still exists.',
        },
      ],
      situation: {
        scene: 'A food manufacturer starts a nine-month improvement programme across three plants. The finance director wants a schedule with every task through month nine at the first steering group. You only know enough about plant 1 to plan in detail.',
        ask: 'How do you propose rolling wave planning without it sounding like “we don’t know yet”?',
        model: '“Today you get an end date and a budget for the whole programme, at high level: per plant a block with a goal, size and budget. Plant 1 I’ll plan down to the week, because we know enough there. At the move to plant 2, in month three, I’ll detail that wave with what we learned in plant 1, and then you’ll see whether we stay within the tolerances.”',
        rubric: [
          'Still gives an end date and budget at high level',
          'Explains why only near work is detailed',
          'Names a fixed moment to detail and check the next wave',
        ],
        pushback: {
          lines: [
            '“So you actually have no idea about plants 2 and 3?”',
            '“If you only work it out later, all sorts of things will creep in and it gets more expensive.”',
          ],
          model: '“I have a good picture of size and budget, based on plant 1 and similar programmes. What I don’t know yet is exactly which tasks, and I’d be making those up now. Detailing doesn’t change the scope: every wave stays within the block you approve today, and anything outside it comes to you as a change request.”',
          rubric: [
            'Separates size and budget from task detail',
            'Explains that detailing is not a scope change',
            'Keeps changes with the sponsor',
          ],
        },
      },
      sayIt: 'Explain to a finance director in 60 seconds how rolling wave planning works and why you can still give an end date.',
      terms: [
        {
          term: 'Scope baseline',
          def: 'The approved, dated version of scope, WBS and definitions against which you measure changes.',
        },
        {
          term: 'Tolerance',
          def: 'The agreed margin per objective (time, money, scope) within which the project manager may steer on their own.',
        },
        {
          term: 'Impact analysis',
          def: 'Working out what a change does to time, money, quality and risk, before anyone decides.',
        },
        {
          term: 'Rolling wave planning',
          def: 'Planning near work in detail and further work roughly, with fixed moments to detail the next wave.',
        },
        {
          term: 'Planning package',
          def: 'A rough block further out in the schedule with a goal, size and budget, but no tasks yet.',
        },
      ],
    },
    {
      id: 'pm.plan.schedule',
      gist: 'Only the critical path, the longest chain of dependent tasks, sets the end date; float is how far a task may slip.',
      film: 'pm.plan.schedule',
      title: 'Critical path and the one-page plan',
      pre: [
        {
          q: 'A task off the critical path has three weeks of slack and runs one week late. What does that mean for the end date?',
          options: [
            'It moves one week, because the project is as late as its last task',
            'It moves three weeks, because the slack disappears once a task slips',
            'It moves one week, unless the next task catches it up',
            'It stays the same: the slip fits within that task’s slack',
          ],
          answer: 'It stays the same: the slip fits within that task’s slack',
          why: 'Slack is exactly the room to slip without moving the end. Only when the slip is bigger than the slack does the end date move.',
        },
      ],
      parts: [
        {
          id: 'depend',
          title: 'What waits for what',
          teach: [
            'At a grid operator (the company that runs the electricity grid) five tasks are on the board: the baseline, designing the readiness check, training the planners, arranging system access and the pilot. You cannot test the check before the planners agree with it. That is called a dependency: a dependency means some work can only start when other work is finished.',
            'Map them by asking each owner: “What do you need from someone else before you can start?” With clients most dependencies are about people and decisions, not tasks: a signature, the works council (the elected group of employees that has a say in decisions), a production stop. Put those on the board just the same.',
          ],
          why: [
            'A task that waits for another cannot go faster than that other one. So the order decides how fast the whole can go, not only how hard everyone works.',
            'Only the owner of a task knows what they need in order to start. If you ask them, the dependencies come up that are in no schedule or document.',
          ],
          simpler: [
            'Think of a cup of tea: you can only pour once the water boils. Each step waits for another, and such a waiting relation is a dependency.',
            'Think of a building site: the plumber asks the carpenter when the floor will be done. That one question reveals that they are waiting for a floor nobody had in their plan.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'path',
          title: 'The critical path on the board',
          film: true,
          example: {
            kind: 'worked',
            text: 'A planning project at a grid operator. The baseline (A) takes 3 weeks. Then two chains: designing the readiness check (B, 4 weeks) followed by training the planners (D, 2 weeks); and arranging system access for the pilot region (C, 6 weeks). The pilot (E, 6 weeks) needs both D and C.\n\nAdd up each chain, from start to finish. Chain A-B-D-E = 3 + 4 + 2 + 6 = 15 weeks. Chain A-C-E = 3 + 6 + 6 = 15 weeks. The longest chain decides the end date: here there are two, both 15 weeks.\n\nYou ask IT whether the access request can start in week 1 instead of after the baseline: then C runs next to A. The end date stays 15 weeks, but the access chain now has 3 weeks of float: how much it may slip without moving the end. A delay at IT no longer moves the end date.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'slack',
          title: 'Critical path and float',
          teach: [
            'The critical path is the longest chain of dependent work from start to finish. It decides the end date. The method dates from 1957, from DuPont and Remington Rand. Tasks off that path have float (slack): they may slip a little without moving the end. So you keep a sharp eye on the critical path and do not panic about the rest.',
            'If it has to go faster, only shortening the critical path helps. Shorten it too far and another chain becomes critical. A known pitfall: the schedule shows only tasks the team controls itself, and the slow steps outside the team are missing, such as IT access, a supplier or a permit. Those often turn out to be the critical path.',
          ],
          why: [
            'The longest chain decides the end date because all the other chains finish earlier and then have to wait. A shorter chain can therefore slip until it is as long as the longest, without anything changing.',
            'What you shorten off the critical path gains nothing: the longest chain stays the longest. Make that one shorter and a second chain catches up and decides the end.',
          ],
          simpler: [
            'Think of a group of hikers who arrive together. The time is set by the slowest hiker. The others can stop for a coffee without the group being later: that is their float.',
            'Think of setting up a trade fair with several exhibitors: the fair opens only when the slowest stand is ready. Hurry the stand that is already done and the fair does not open sooner. Help the slowest and it does, until another becomes the slowest.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'mile',
          title: 'Milestones and go/no-go',
          teach: [
            'A milestone is a moment, not an activity: “readiness check approved”, “pilot starts”. The most important kind is a go/no-go: the decision to continue or roll out (introduce everywhere), or to stop.',
            'Good milestones are decisions or visible results, about every three to six weeks. They give the steering group (the standing decision meeting with the sponsor) something to check and the team something to aim at.',
          ],
          why: [
            'A moment can be ticked off on one day, an activity cannot: it lasts. That is why you can only say “met” or “missed” of a milestone, and see progress or delay.',
            'A steering group meets now and then. A milestone every few weeks gives it a fixed moment to steer, while the team does not work blind for weeks.',
          ],
          simpler: [
            'Think of a runner: the “halfway” sign along the route is a milestone, you see it pass. “Running” itself is the activity, which is not over until you finish.',
            'Think of a driving school with an interim assessment by the instructor. The learner knows what they are working towards and the instructor sees whether it is going well. Such a moment gives both something to check.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gantt',
          title: 'The schedule on one page',
          teach: [
            'Put the schedule on one page as a Gantt chart, named after Henry Gantt, who drew such schedules in the 1910s: deliverables as rows, weeks as columns, bars for the work, milestones as diamonds, an owner per row. Lay it next to the client’s calendar: shutdowns, holidays, peak season, steering group dates. Hang it where the team works.',
            'A schedule people see every day gets corrected; a schedule in a folder gets forgotten. On software experts differ: big tools such as MS Project (Microsoft’s planning software) work out the paths for you, but a schedule on the wall gets more corrections from the floor. A sharp question at every review: “What has to happen this month to hit the end date?”',
          ],
          why: [
            'One page with time running left to right shows at a glance what happens when and what runs at the same time. Next to the client’s calendar you see at once when nobody is there.',
            'Whoever sees a schedule also sees what is wrong, for example that a shutdown was forgotten. The more eyes, the more corrections, and only a visible schedule gets those eyes.',
          ],
          simpler: [
            'Think of a weekly timetable on the fridge with the whole family. You see at a glance who is where and when, and where it clashes. A schedule on one page does the same for a project.',
            'Think of a notice at the bus stop: everyone passing can see the bus has changed and report it. A timetable in a drawer nobody sees.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “That date’s fine, as long as IT delivers on time. Has anyone actually asked IT?”',
      recall: [
        {
          q: 'A project has two chains in which each task starts only when the previous one in the chain is done. Chain 1: A (3 weeks), B (4), D (2). Chain 2: A (3), C (6), D (2). How many weeks is the critical path?',
          number: 11,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'Chain 1 takes 3 + 4 + 2 = 9 weeks, chain 2 takes 3 + 6 + 2 = 11 weeks. The longest chain is the critical path: 11.',
          hint: 'Add up the duration per chain; the critical path is the longest.',
        },
        {
          q: 'You list the milestones of your schedule. Which line is a good milestone?',
          options: [
            '“Weekly meeting with the planners”',
            '“Pilot in the northern region is running”',
            '“Go/no-go on the roll-out decided”',
            '“Analysis phase of the project”',
          ],
          answer: '“Go/no-go on the roll-out decided”',
          why: 'A milestone is a moment with a decision or a visible result. A meeting, a running pilot and a phase last a while; you can’t tick them off on one day.',
        },
        {
          q: 'You must finish the project two weeks earlier. The schedule shows two chains: one critical and one with three weeks of slack. Where do you look for gains first?',
          options: [
            'In the critical chain, because it sets the end date',
            'In the chain with slack, because gains cost least there',
            'In the cheapest tasks, whatever the chain',
            'In the chain with the longest task, as it has the most give',
          ],
          answer: 'In the critical chain, because it sets the end date',
          why: 'Only the critical chain sets the end date: gaining time in the chain with slack doesn’t change the end. The cheapest task only helps if it lies on the critical path, and shortening a long task off the critical path gains nothing either.',
        },
        {
          q: 'You want to find a project’s dependencies at a client. Which question to each owner works best?',
          options: [
            '“How many days does your task take in the plan of the project?”',
            '“What do you need from someone else before you can start?”',
            '“Which tasks do you still have open right now?”',
            '“Who on the team can take over your tasks?”',
          ],
          answer: '“What do you need from someone else before you can start?”',
          why: 'A dependency is what you need from someone else to be able to start. The other questions are about duration, progress and staffing; they help with other parts of the schedule.',
        },
        {
          q: 'You make a Gantt chart for the client. What goes on it? Select all that apply.',
          kind: 'all',
          options: [
            'Deliverables as rows, with an owner per row',
            'Milestones as diamonds',
            'The weeks as columns',
            'The budget per task in euros and the chance that it goes wrong',
            'Bars for the work',
          ],
          answers: [
            'Deliverables as rows, with an owner per row',
            'Milestones as diamonds',
            'The weeks as columns',
            'Bars for the work',
          ],
          why: 'A Gantt chart shows time running left to right: rows with an owner, weeks, bars and diamonds for milestones. Budget and likelihood belong on other lists, otherwise the page fills up.',
        },
        {
          q: 'Match each situation to what happens to the end date.',
          kind: 'match',
          pairs: [
            [
              'A task on the critical path slips a week',
              'The end date moves a week',
            ],
            [
              'A task with three weeks of float slips a week',
              'The end date stays the same',
            ],
            [
              'Two chains are equally long',
              'Both are critical',
            ],
            [
              'You shorten the critical chain too far',
              'Another chain becomes critical',
            ],
          ],
          why: 'Only the longest chain decides the end, and slipping within the float changes nothing. Shorten the longest chain below the number two and number two takes over.',
        },
      ],
      situation: {
        scene: 'You’re at a plastic parts manufacturer. Your plan says the new shift handover (how one shift passes the state of the line to the next) goes live in week 20. In a coffee chat, a team leader mentions the plant shuts down in weeks 19 and 20, and that half the operators go on holiday right after.',
        ask: 'What do you do with this?',
        model: 'Thank him, and check the plan against the client calendar right away: shutdowns, holidays, peak season. Going live in week 20 can’t work: the plant is shut down, and right after that half the operators are away. So I’d propose either week 17 or after the holidays, and bring that to the sponsor with the reason. And I’d hang the one-page plan where the team can see it, so this kind of thing gets caught sooner.',
        rubric: [
          'Checks the plan against the client’s calendar',
          'Proposes a concrete alternative date with the reason to the sponsor',
          'Makes the plan visible so others can correct it',
        ],
        pushback: {
          lines: [
            '“Week 20 is in the plan the board approved. Moving it now makes us look like we didn’t think it through.”',
            '“Can’t you just go live during the shutdown? It’s quiet then, perfect for something new.”',
          ],
          model: '“I understand, a moved date feels bad. But going live in a shutdown means nobody uses it for weeks, and half the operators then learn it after their holiday. Better to say it now: week 23, with everyone there. I’ll write the board a two-line reason today.”',
          rubric: [
            'Acknowledges the cost of moving the date',
            'Holds to a date that actually works on the floor',
            'Proposes a concrete new date and how to tell the board',
          ],
        },
      },
      sayIt: 'Explain to a client team in 60 seconds what the critical path is and why it matters for the end date.',
      terms: [
        {
          term: 'Dependency',
          def: 'A link where one piece of work can only start when another is finished or decided.',
        },
        {
          term: 'Critical path',
          def: 'The longest chain of dependent work; it sets the end date.',
        },
        {
          term: 'Slack',
          def: 'How much a task can slip without moving the end date.',
        },
        {
          term: 'Milestone',
          def: 'A moment with a decision or visible result, not an activity.',
        },
        {
          term: 'Go/no-go',
          def: 'A milestone where someone decides to continue or roll out, or to stop.',
        },
        {
          term: 'Gantt chart',
          def: 'A plan with work as bars against a time line, milestones as diamonds, one row per deliverable.',
        },
      ],
    },
    {
      id: 'pm.plan.method',
      gist: 'Choose the method by uncertainty: known work fits a sequential plan, an unknown solution fits short rounds with fast feedback.',
      title: 'Choosing a way of working',
      pre: [
        {
          q: 'You are improving how a factory plans its maintenance. Nobody knows yet what the new process should look like, and the plant manager wants certainty about the end date. Which approach fits best?',
          options: [
            'Waterfall: design everything first, then implement',
            'Short rounds with the team, with fixed milestones on top',
            'Pure agile in sprints, with no end date up front',
            'First a pilot on one line, then draw up the schedule afterwards',
          ],
          answer: 'Short rounds with the team, with fixed milestones on top',
          why: 'The solution is unknown, so short rounds; the plant manager wants certainty, so milestones and an end date: hybrid. Waterfall designs with knowledge you don’t have yet; pure agile gives the plant manager no date, and a pilot before the schedule puts the date off.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Work that is fixed up front',
          teach: [
            'A grid operator replaces an MV station (medium-voltage station): the small building in the neighbourhood that converts the higher-voltage grid to the voltage for homes. The design is fixed and changing after the build is expensive. You tackle such a job with waterfall: phases in order, analyse, design, build, introduce, with a fixed scope, what the project covers.',
            'You plan once in detail and steer on deviations. Every phase is signed off before the next begins. That suits work that is predictable and hard to change later, like moving a production line.',
          ],
          why: [
            'If the outcome is fixed beforehand, a plan up front costs little and saves a lot. Changing afterwards is expensive because work already built has to be redone.',
            'Every phase builds on the previous one. A mistake in the design that only shows up during the build costs a lot. That is why someone signs off each phase before the next begins.',
          ],
          simpler: [
            'Think of pouring a concrete floor: the formwork must be right before the concrete goes in. Once it has set, a mistake is almost impossible to fix.',
            'Think of a play: first the script, then rehearsals, then the dress rehearsal, then the premiere. Each step is approved before the next, because once the sets are built you can no longer change the script.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'rounds',
          title: 'Working in short rounds',
          teach: [
            'A team builds a new dashboard (a screen with key figures) for shift leaders, but nobody knows exactly which figures they want to see. Then you work agile: in short rounds that each end with something working that users react to. The scope moves along with what you learn. It fits work where the solution is unclear and the users’ reaction matters.',
            'Scrum is the best-known agile method. The rounds are called sprints: a fixed period of at most a month, often two weeks. Each sprint starts with a short planning and ends with a review, in which users see the result, and a look back at how the team worked, the retrospective. In a factory the core is enough: short rounds, something real at the end, and feedback from the floor.',
          ],
          why: [
            'You only know what users want when they see something. Short rounds let them react early, so a wrong direction costs weeks instead of months.',
            'Every sprint closes with a look back, so the team learns from its own way of working while the project is still running. That yields more than an evaluation afterwards.',
          ],
          simpler: [
            'Think of a garden designer who plants one border first and lets the client look before doing the rest. The client reacts to something real, and what follows adapts to that.',
            'Think of football training in short drills: after each drill the coach looks at what went well and adjusts the next. The team improves during the season, not only afterwards.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'hybrid',
          title: 'A fixed frame, rounds inside',
          teach: [
            'Most improvement projects are hybrid: fixed milestones, budget and end date for the steering group, and short rounds inside. The steering group, the standing meeting with the sponsor, sees “pilot live in week 10”; the team works towards it in rounds of two weeks.',
          ],
          why: [
            'A board must be able to plan and watch the budget, so it wants fixed points. The team cannot know everything up front, so it needs room to learn. Milestones and rounds give each what it needs.',
          ],
          simpler: [
            'Think of an orchestra: the concert date and programme are fixed for the hall, but in rehearsals the conductor keeps trying something different. The hall sees the agreement, the orchestra the practising.',
          ],
          example: {
            kind: 'worked',
            text: 'At a grid operator you lead a project to introduce a readiness check (a check that permits, materials and crew are arranged) before jobs enter the weekly schedule. Nobody knows exactly which checks matter.\n\nSchedule for the steering group: baseline ready week 4, pilot live week 8, go/no-go for rollout (the decision to continue or stop) week 16. Inside that: rounds of two weeks.\n\nRound 1: a paper checklist with five checks, used by two planners. Review: “check 4 takes too much time and never drops anything”, so it goes. Round 2: the switching plan check added, which the operations control centre (the control room that runs the grid remotely) asked for.\n\nBy week 8 the checklist has been tested on 60 real jobs, and the planners helped shape it, so they defend it.',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'pilot',
          title: 'A pilot as a trial',
          teach: [
            'A pilot is a small, bounded trial in one place, with an end date and a way back. At the grid operator that is, for example, one region that works with the new checklist for six weeks.',
            'Experts doubt whether pilots prove much: a pilot with extra attention often scores better than the rollout will. So use the same people and conditions in the pilot as later, or say that the result is probably too rosy.',
          ],
          why: [
            'A small, bounded start keeps the damage of a mistake small, and a way back makes stopping possible. That way you learn before you set up everything for it.',
            'A pilot team often gets extra support and is motivated. So it performs better than the ordinary organisation will later, and the result looks better than it will be in the rollout.',
          ],
          simpler: [
            'Think of a test drive in a car: short, on a chosen route, and you can turn back. You do not rent it for a year, you first get a feel.',
            'Think of a trial lesson at a gym where the trainer makes extra effort. You love it, but the ordinary class is less personal.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'choose',
          title: 'Choosing and selling',
          teach: [
            'Unsure whether a project should run in phases or in rounds? Ask: “How sure are we of what the solution looks like?” If it is certain, you plan up front. If it is uncertain, you learn in rounds.',
            'The people side: do not sell jargon. A plant manager who hears “scrum” may think of software and chaos. Say: “We work in rounds of two weeks, and every round you see something working on the floor.” If the board wants a complete plan, give them the milestone plan; the rounds are how the team gets there.',
          ],
          why: [
            'The less you know about the solution, the less a plan up front is worth, because you will have to redo it later anyway. Certainty about the solution is therefore the yardstick.',
            'A word such as scrum calls up the field it comes from. A description of what you will see fits the listener’s own work and makes the method understandable by itself.',
          ],
          simpler: [
            'Think of a jigsaw puzzle: with the picture on the box you work to a plan. With no box you try pieces and keep checking what fits.',
            'Think of explaining a recipe to someone who does not cook: do not say “julienne”, say “cut into thin strips”. Then they get it at once.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “Agile? We’re not a software company. We just need a plan with dates.”',
      recall: [
        {
          q: 'A grid operator replaces an MS station (a medium-voltage substation) to a fixed design. Changing it after the build is expensive. Which way of working fits best?',
          options: [
            'Two-week rounds, with a design that keeps adjusting to feedback',
            'A pilot in one neighbourhood and only then fixing the design',
            'Phases in order: design, build, implement, each signed off',
            'Hybrid: short rounds in the build, with an open design',
          ],
          answer: 'Phases in order: design, build, implement, each signed off',
          why: 'The work is predictable and hard to change: waterfall, with each phase signed off before the next begins. Rounds and an open design fit an unclear solution, not a fixed design.',
        },
        {
          q: 'A team works in two-week rounds on a new dashboard for shift leaders. What must each round deliver?',
          options: [
            'A short progress report for the steering group',
            'Something working that users react to',
            'A revised milestone plan',
            'A signed-off phase with fixed requirements',
          ],
          answer: 'Something working that users react to',
          why: 'A round ends with something working that users react to; that provides the feedback you steer on. Reports and signed-off phases belong to another way of working.',
        },
        {
          q: 'The management of a factory wants a full plan with dates for a four-month improvement project. You want to work in rounds because the solution is still open. What is the best response?',
          options: [
            'You explain why agile is better and refuse a full plan',
            'You plan the whole project at task level up front and work in rounds anyway',
            'You give an end date with no steps in between',
            'You give a milestone plan, with rounds inside to get there',
          ],
          answer: 'You give a milestone plan, with rounds inside to get there',
          why: 'Management gets what it needs: milestones and an end date. The team works in rounds inside that frame. Refusing creates a conflict; a task-level plan up front is false certainty.',
        },
        {
          kind: 'best',
          q: 'You doubt whether a project is better run in phases or in rounds. Which question is the best help with that choice?',
          options: [
            '“How sure are we about what the solution looks like?”',
            '“How many people will end up working on the project?”',
            '“How long does the project take in total?”',
            '“What does the sponsor expect from the approach?”',
          ],
          answer: '“How sure are we about what the solution looks like?”',
          close: '“What does the sponsor expect from the approach?”',
          why: 'Certainty about the solution decides whether planning up front works or whether you must learn in rounds. The sponsor’s expectation decides how you report (milestones), but not whether phases or rounds work; that question wins once the choice is made and what remains is how to present the approach.',
        },
        {
          q: 'A colleague describes what a pilot is. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'It is a small trial in one place',
            'It is the first rollout, with no way back',
            'It has an end date',
            'It has a way back if it does not work',
          ],
          answers: [
            'It is a small trial in one place',
            'It has an end date',
            'It has a way back if it does not work',
          ],
          why: 'A pilot is small and bounded and has an end date and a way back. A rollout with no way back is no longer a trial.',
        },
        {
          q: 'Match each situation to the method that fits best.',
          kind: 'match',
          pairs: [
            [
              'Replacing an MV station to a fixed design',
              'Waterfall',
            ],
            [
              'A dashboard for shift leaders whose figures are still unknown',
              'Agile in short rounds',
            ],
            [
              'A fixed end date for the steering group and an open solution',
              'Hybrid',
            ],
            [
              'Try first on one line, with a way back',
              'Pilot',
            ],
          ],
          why: 'Fixed, predictable things fit waterfall, an open solution fits rounds. Hybrid combines a fixed date with rounds, a pilot is a small trial with a way out.',
        },
      ],
      situation: {
        scene: 'You’re at a manufacturer of steel doors. The operations director says: “I want a complete design of the new production planning before we change anything. No experiments on my floor.”',
        ask: 'How do you respond?',
        model: '“Understood, you don’t want chaos on the floor. I’ll give you a plan with clear milestones and a go/no-go before anything goes live everywhere. To make sure the design works, I’d like to test it first with one team for two weeks, in a controlled way. Then you decide on the rollout based on what we saw.”',
        rubric: [
          'Acknowledges the director’s concern about the floor',
          'Offers milestones and a go/no-go for control',
          'Proposes a small, controlled test instead of jargon',
        ],
        pushback: {
          lines: [
            '“I’ve seen ‘pilots’ before. They turn my floor into a lab and nobody cleans up afterwards.”',
            '“If the design is good, why would you need to test it? Just do the work properly up front.”',
          ],
          model: '“Fair, a pilot that leaves a mess is worse than none. I’ll design it properly. The point is to check two assumptions before we roll it out everywhere: one cell (one small group of machines and people), four weeks, with an end date and a way back. At the end, you decide whether it goes wider.”',
          rubric: [
            'Acknowledges his bad experience and his need for control',
            'Holds to testing the key assumptions before a full rollout',
            'Proposes a bounded test with an end date and his decision',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds when you would plan a project in one go and when in short rounds.',
      terms: [
        {
          term: 'Waterfall',
          def: 'Phases in a fixed order with a fixed scope, for predictable work.',
        },
        {
          term: 'Agile',
          def: 'Working in short rounds that each end in something users react to, adjusting scope as you learn.',
        },
        {
          term: 'Scrum',
          def: 'The best-known agile method, with fixed sprints, a review with users and a team look-back.',
        },
        {
          term: 'Sprint',
          def: 'A short round of one to four weeks ending in something users can react to.',
        },
        {
          term: 'Hybrid',
          def: 'Fixed milestones for the steering group, short rounds for the team.',
        },
        {
          term: 'Pilot',
          def: 'A small, bounded trial in one area, with an end date and a way back.',
        },
      ],
    },
    {
      id: 'pm.plan.network',
      gist: 'Calculate the network forwards and backwards: total float is latest start minus earliest start, and zero float puts an activity on the critical path.',
      title: 'Calculating the network: earliest, latest and float',
      pre: [
        {
          q: 'In a network, activity D has two predecessors: B can finish after 5 weeks at the earliest and C after 7 weeks. D takes 2 weeks. When can D finish at the earliest?',
          options: [
            'After 9 weeks',
            'After 7 weeks',
            'After 12 weeks',
            'After 14 weeks',
          ],
          answer: 'After 9 weeks',
          why: 'D only starts when both predecessors are done, so at the largest early finish: 7. Add D’s duration: 7 + 2 = 9.',
        },
      ],
      parts: [
        {
          id: 'diagram',
          title: 'Drawing the network',
          teach: [
            'A metalworking company puts three machines together in a cell, a small group of machines through which an order flows in one stream. You draw such a job as a network diagram: each activity a box, with arrows for the dependencies.',
            'The most common relation is finish-to-start: B starts when A is finished. There are also start-to-start (B starts when A starts) and finish-to-finish (B can only finish when A has finished), and sometimes a waiting time in between (a lag), such as three days for concrete to cure. With such a network you calculate the critical path instead of guessing it.',
          ],
          why: [
            'Arrows fix the order that otherwise sits in people’s heads. That way you cannot forget a task that waits for another, and you can work out the effect of a delay.',
            'Not all work hangs on other work the same way: sometimes it may start together, sometimes you wait for nature, as with concrete. With the right relation the network works out the real order.',
          ],
          simpler: [
            'Think of a step plan for a three-course dinner, with arrows to what must be ready before the next. You see at a glance what waits for what.',
            'Think of paint on a wall: you must wait for the coat to dry, even though the brushes are ready. Such a waiting time between two jobs you write down explicitly.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'forward',
          title: 'Forward pass: how early?',
          teach: [
            'The forward pass goes from left to right. The earliest start of the first activity is 0; the earliest finish is the earliest start plus the duration. If an activity has more predecessors, it takes the largest earliest finish among them, because it can only start when the last one is done.',
            'The earliest finish of the last activity is the shortest possible project duration. Counting in whole weeks from 0 keeps it simple: “finish 7” means after 7 weeks of work.',
          ],
          why: [
            'An activity with several predecessors waits for the slowest. That is why the largest finish counts, not the average: the fastest predecessor does not help while the other is still busy.',
            'You add up the durations along each route. The longest route is the shortest possible time for the whole project, because nothing can go faster than its dependencies allow.',
          ],
          simpler: [
            'Think of a cake that only reaches the table when both the base and the cream are ready. If the base is quick but the cream needs a long time, the cake is there only when the cream is done.',
            'Think of a grower with tomatoes: sowing, germinating, growing, ripening. Each step waits for the one before, so the shortest time to the first tomato is the sum of the steps, however many people you add.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'backward',
          title: 'Backward pass and total float',
          teach: [
            'The backward pass goes from right to left. The latest finish of the last activity is the project duration; the latest start is the latest finish minus the duration. If an activity has more successors, you take the smallest latest start.',
            'Total float is the latest start minus the earliest start: how much an activity may slip without moving the end date. Activities with zero total float form the critical path.',
          ],
          why: [
            'Working back you ask: when must this be finished at the latest, so the successors can still start in time? The strictest successor sets the limit, so the smallest latest start counts.',
            'The difference between the first and the last moment is the room you have. If it is zero, no day of delay can be added without the end moving: that is exactly what critical means.',
          ],
          simpler: [
            'Think of a flight that leaves at a fixed time. You work back: when must I be at the station, when leave home? The last time at which you can still leave is the latest start.',
            'Think of the deadline for a tax return: you can start today or on the last day that still just works. The difference is your float. Start on the last day and there is nothing left.',
          ],
          example: {
            kind: 'faded',
            text: 'A metalworking company puts three machines together in a cell. Activities: A cell design, 2 weeks; B move machines, 3 weeks, after A; C train operators, 2 weeks, after A; D trial production, 1 week, after B and C.\n\nForward pass: A from 0 to 2, B from 2 to 5, C from 2 to 4; D starts at 5 and ends at 6.',
            ask: 'What does the backward pass give, what is the total float of C, and what is the critical path?',
            reveal: 'Back from 6: D latest start 5. B latest finish 5, latest start 2. C latest finish 5, latest start 3. A latest finish 2, latest start 0.\n\nTotal float of C = 3 − 2 = 1 week; the free float is also 1, because D only starts at 5. The critical path is A-B-D, 6 weeks. So the trainer may slip a week, the movers may not.',
          },
          ask: [
            'r0',
            'r1',
            'r5',
          ],
        },
        {
          id: 'free',
          title: 'Free and shared float',
          teach: [
            'Free float is stricter: how much an activity may slip without delaying the start of the next activity. Total float is often shared by a whole chain; if the first task uses it up, the rest has none left.',
            'That is why you do not tell an owner “you have three weeks of float” when those three weeks are also the next task’s.',
          ],
          why: [
            'Total float measures the room until the end date, free float the room until the neighbour. Tasks in a chain have the same room until the end, and whoever uses it leaves less.',
            'Whoever hears they have float plans less carefully. A colleague further along the chain needs the same weeks, and then the chain suddenly has no room left.',
          ],
          simpler: [
            'Think of two colleagues who share one pot of reserve money. If the first takes from it, the second has less. Tasks in a chain share one pot of float in the same way.',
            'Think of a parking space for two cars: if the first parks wide, the second does not fit. Whoever uses float takes room away from the next.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'check',
          title: 'Checking the software',
          teach: [
            'In practice software such as MS Project (Microsoft’s planning software) calculates this for you. Your job is to check that the logic is right: tasks with no predecessor or successor (dangling tasks), fixed dates that override the logic, and forgotten steps outside the team.',
            'Experts differ on how much detail makes sense: hundreds of tasks give false precision. A sharp question to the planner: “Which three tasks off the critical path have the least float?”',
          ],
          why: [
            'Software only calculates with what you enter. A task with no arrow or with a fixed date gives a nice-looking path that is wrong, and the program does not warn about it.',
            'The more tasks, the more places where something can be missing and the less anyone sees the whole. Tasks that are nearly critical slide into the path with a small delay.',
          ],
          simpler: [
            'Think of a calculator: it calculates perfectly, but key in a wrong number and you neatly get a wrong answer. The sum is right, the input is not.',
            'Think of a stack of plates on a tray: not only the top one is about to fall, the plates just below it are almost at the edge too.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “According to MS Project we still have two weeks of float. On which task, actually?”',
      recall: [
        {
          q: 'In a network, A (4 weeks) comes before B (5 weeks) and C (2 weeks). D (3 weeks) only starts when B and C are done. How many weeks of total float does C have?',
          number: 3,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'A-B-D takes 4 + 5 + 3 = 12 weeks, A-C-D 4 + 2 + 3 = 9 weeks. So C may slip 12 − 9 = 3 weeks without moving the end.',
          hint: 'Compare the length of the chain via C with the critical path.',
        },
        {
          q: 'You calculate the network and see that activity F has zero total float. The planner still wants to start F a week later because the team lead is on holiday. What does that mean for the project?',
          options: [
            'The end date stays the same: zero float means F is independent',
            'The end date holds unless F also takes longer than planned',
            'The end date moves a week, unless you gain a week elsewhere',
            'It stays with F; F’s successors are not affected',
          ],
          answer: 'The end date moves a week, unless you gain a week elsewhere',
          why: 'Zero total float means F is on the critical path: starting a week later moves the end a week, unless you win that week back elsewhere. Starting late is enough: with zero float any later start moves the end, even if F itself takes no longer.',
        },
        {
          q: 'Two tasks in a row in the same chain share 3 weeks of total float. The first task runs two weeks late. The owner of the second task thinks they still have three weeks of float. What do you say?',
          options: [
            'They are right: float belongs to the task itself, not to the chain',
            'They have no float left: the first task has made the chain critical',
            'The end date moves two weeks, because the second task now starts late',
            'They have only one week left: they share the float with the first task',
          ],
          answer: 'They have only one week left: they share the float with the first task',
          why: 'Total float is shared along the chain: the first task used 2 of the 3 weeks, so 1 is left for the second. The end hasn’t moved yet; the chain becomes critical once the three weeks are used up.',
        },
        {
          q: 'A planner shows a network from MS Project with a critical path of 14 weeks. You suspect the path is wrong. What do you check first?',
          options: [
            'Whether the tasks are roughly equal in length, so the path is reasonable',
            'Whether it contains tasks without predecessor or successor, and fixed dates',
            'Whether the durations were set with three-point estimates',
            'Whether the tasks with the least float have an owner',
          ],
          answer: 'Whether it contains tasks without predecessor or successor, and fixed dates',
          why: 'The software calculates the path; your job is to check the logic. Tasks without predecessor or successor and fixed dates that override the logic give a critical path that looks nice but is wrong. Three-point estimates and owners improve the schedule, but they leave an error in the logic in place.',
        },
        {
          q: 'Match each relation between two activities to what it means.',
          kind: 'match',
          pairs: [
            [
              'Finish-to-start',
              'B starts when A is finished',
            ],
            [
              'Start-to-start',
              'B starts when A starts',
            ],
            [
              'Finish-to-finish',
              'B can only finish when A has finished',
            ],
            [
              'Waiting time (lag)',
              'Time has to pass between A and B first, such as concrete curing',
            ],
          ],
          why: 'Finish-to-start is the ordinary order. With start-to-start two tasks run together, with finish-to-finish the second cannot finish earlier. A lag is time in which nobody works, as when curing.',
        },
        {
          q: 'In a network activity C has a total float of 3 weeks. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'C may slip 3 weeks without the end date moving',
            'C is on the critical path',
            'The latest start of C is 3 weeks after its earliest start',
            'Activities with total float 0 are on the critical path, C is not',
            'The earliest start of C equals its latest start',
          ],
          answers: [
            'C may slip 3 weeks without the end date moving',
            'The latest start of C is 3 weeks after its earliest start',
            'Activities with total float 0 are on the critical path, C is not',
          ],
          why: 'Total float is latest start minus earliest start, so 3 weeks of room before the end moves. Only float 0 means critical; C has room, so it is not on the path and does not start at a single moment.',
        },
        {
          q: 'Activity E has two predecessors: F is finished after 6 weeks at the earliest and G after 8 weeks. E takes 3 weeks. When is E finished at the earliest?',
          options: [
            'After 9 weeks',
            'After 11 weeks',
            'After 14 weeks',
            'After 17 weeks',
          ],
          answer: 'After 11 weeks',
          why: 'E only starts when the last predecessor is done, after 8 weeks, and then takes 3 weeks: 11. After 9 weeks counts the shortest predecessor, after 14 weeks adds both predecessors.',
        },
      ],
      situation: {
        scene: 'Metalworking company, cell project. The planner shows in MS Project that the project “still has four weeks of float” and wants to report that to the director. You see that the operator training has no successor and that the delivery of a new saw sits on a fixed date.',
        ask: 'What do you say to the planner?',
        model: '“Good that the network is there. Two things before we report it: the training is hanging loose, it has to come before the trial production, and the saw’s fixed date overrides the logic. Once we link those properly, that float may well disappear. Let’s go through it together in twenty minutes, then we report a number we stand behind.”',
        rubric: [
          'Values the planner’s work',
          'Names the loose task and the fixed date concretely',
          'Proposes checking together before it goes to the director',
        ],
        pushback: {
          lines: [
            '“The software works it out, doesn’t it? That’s why we have MS Project.”',
            '“The director wants an answer today. I can’t spend another day puzzling.”',
          ],
          model: '“The software calculates correctly, but only with the arrows we put in. To the software a loose task has all the float in the world. Twenty minutes is enough; then you can still report today, and it will still be right next week.”',
          rubric: [
            'Explains that software only calculates the logic it is given',
            'Keeps the check short and concrete',
            'Respects the planner’s deadline',
          ],
        },
      },
      sayIt: 'Explain to a colleague in 60 seconds how the forward and backward pass work and what total float tells you.',
      terms: [
        {
          term: 'Network diagram',
          def: 'Schedule with activities as boxes and arrows for the dependencies, used to calculate the critical path.',
        },
        {
          term: 'Forward pass',
          def: 'Calculating from start to end: early start and early finish of each activity.',
        },
        {
          term: 'Backward pass',
          def: 'Calculating from end to start: late finish and late start of each activity.',
        },
        {
          term: 'Total float',
          def: 'Late start minus early start: how much an activity may slip without moving the end date.',
        },
        {
          term: 'Free float',
          def: 'How much an activity may slip without delaying the start of the next activity.',
        },
      ],
    },
    {
      id: 'pm.plan.compress',
      gist: 'Speed up only on the critical path: crashing costs money, fast-tracking costs risk; pick the cheapest per week gained and follow the milestone trend.',
      title: 'Speeding up and tracking the schedule',
      pre: [
        {
          q: 'You gain two weeks by letting the operator training overlap with the last changes to the machine. What do you mainly pay for that?',
          options: [
            'Extra money for overtime and extra technicians',
            'The risk of rework if the machine still changes',
            'A longer critical path, because two tasks now run together',
            'Nothing: the order changes, the content doesn’t',
          ],
          answer: 'The risk of rework if the machine still changes',
          why: 'Overlapping is called fast-tracking and mainly costs risk: if the machine still changes, part of the training must be redone. Extra money belongs to crashing.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Two ways to speed up',
          teach: [
            'The preparation for moving a packing line takes 20 weeks, but the summer shutdown already starts in 17. You have to win three weeks. You then have two classic levers, both only useful on the critical path. Crashing: putting extra people, overtime or money into making an activity shorter. Fast-tracking: doing activities that were planned one after the other partly at the same time.',
            'Crashing costs mostly money. Fast-tracking mainly costs risk, because you start something before its input is final. For example training the operators while the last changes to the machine are still going on, or ordering a part before the drawing is fixed. So always ask: “What has to be redone if the input still changes, and what does that cost?”',
          ],
          why: [
            'Gaining on the critical path can happen in two ways: working faster or starting earlier. Working faster costs people and money; starting earlier costs certainty, because you build on something that can still change.',
            'If the input changes after you began, the work built on it is wasted and has to be redone. The more likely a change, the greater the chance that the gain disappears.',
          ],
          simpler: [
            'Think of a roof that has to be closed before winter. Hiring extra roofers costs money. Or you start laying tiles while the rafters are still being adjusted: that risks doing the work twice.',
            'Think of painting before the plaster is dry: it can be done, but if the plaster cracks you redo everything. Starting earlier only works if the surface no longer changes.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'cheapest',
          title: 'Picking the cheapest week',
          teach: [
            'With crashing you pick the activity that costs least per week gained, and you watch for the moment another chain becomes critical. After that you have to gain on two chains at once, so every week gets more expensive.',
            'Brooks’s law (Fred Brooks, The Mythical Man-Month, 1975) warns: adding people to a software project that is behind makes it later, through onboarding and coordination. Brooks wrote it about software, but many see the same effect in other knowledge work.',
          ],
          why: [
            'Gains on the critical path make other chains relatively longer. Once a second chain becomes as long, shortening one chain no longer helps: both have to get shorter.',
            'A new colleague first has to learn how the work runs and asks attention from the people who are already busy. That costs time before they deliver anything, and more people means more coordination.',
          ],
          simpler: [
            'Think of two cleaners handing over a house together: the handover is when the slower one is done. Help the slower one and at some point the other becomes the slower, and you must help both.',
            'Think of a building crew that is behind. Bring in an extra carpenter who does not know the project and the first days actually cost time: they must learn where everything is and get in the others’ way.',
          ],
          example: {
            kind: 'faded',
            text: 'A food factory moves a packing line during the summer shutdown. All the preparation (drawings, ordering, pre-assembly) must be ready when the shutdown starts, in 17 weeks, but the critical path of that preparation is 20 weeks. A parallel chain, the electrics, has 2 weeks of float.\n\nOptions: expand the installation crew, 2 weeks gained for € 12,000; an extra trainer, 1 week gained for € 3,000; order the conveyor before the last drawing revision, 2 weeks gained at no extra cost, but if there is a change the conveyor has to be modified.',
            ask: 'Which combination wins 3 weeks, and what do you watch for?',
            reveal: 'First the cheapest week: the trainer, 1 week for € 3,000. Then 2 more weeks: the installation crew (€ 12,000) or ordering ahead (no money, but risk).\n\nWatch the electrics: that chain takes 20 − 2 = 18 weeks. If the critical path becomes 17 weeks, the electrics at 18 weeks become the new critical path, so they must also lose a week. Ask the engineer how likely a drawing change is before you order ahead.',
          },
          ask: [
            'r1',
            'r2',
            'r6',
          ],
        },
        {
          id: 'baseline',
          title: 'Watching the schedule',
          teach: [
            'The schedule baseline is the approved schedule against which you measure deviations. You do not shift it with every setback; you show the difference and only change it after a decision, such as an approved change.',
            'A milestone trend analysis makes the course visible: for each reporting date you plot the expected date of each milestone. A line that keeps rising is an early alarm, even if nobody reports “red”.',
          ],
          why: [
            'Without a fixed reference point you can plan delay away: if you shift the schedule along each time, everything seems on schedule. The baseline shows how much it really moved.',
            'A deviation of a week seems small, but four times in a row points to a cause that does not go away. The trend shows such a pattern, a single report does not.',
          ],
          simpler: [
            'Think of a league where every postponed match simply gets a new date in the fixture list. After a while everything still looks on schedule. Keep the original fixture list and you see how much has slipped.',
            'Think of a scale where the number is a bit higher every week. A single week is noise; a line that keeps rising tells you something structural is going on.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'scope',
          title: 'The third lever',
          teach: [
            'Experts differ on speeding up. Some say: better to shift the date honestly than to exhaust a team. Others: a fixed date, such as a production shutdown or the season, justifies a lot.',
            'People forget the third lever: reducing the scope. A sharp question to the sponsor: “What matters more: the date, the full scope or the budget? We can hold two.”',
          ],
          why: [
            'An exhausted team makes more mistakes and leaves more often, so a gain on the schedule is paid back later. A date that cannot move, such as a shutdown, has a fixed price if you miss it.',
            'Time, scope and budget are tied together: fix two and the third has to move. Whoever thinks only of time and money forgets that less work is also a way out.',
          ],
          simpler: [
            'Think of a print shop that must deliver an election leaflet before a fixed election date. A missed day is worthless there, so night work is defensible. With no fixed date it is smarter to move the date than to exhaust the team.',
            'Think of a suitcase of fixed size: you take what fits. Want more and you take a bigger case (budget), pack for longer (time) or leave something at home (scope).',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “Just put two more people on it and we’ll be done in no time.”',
      recall: [
        {
          q: 'The critical path of your preparation is 20 weeks, the summer shutdown starts in 17. Which of these measures is fast-tracking rather than crashing?',
          options: [
            'Ordering the conveyor before the last drawing revision',
            'Adding an extra trainer for the operators of the new line',
            'Enlarging the installation crew by two extra technicians',
            'Scheduling overtime for the technicians on the critical path',
          ],
          answer: 'Ordering the conveyor before the last drawing revision',
          why: 'Fast-tracking is doing activities partly at the same time: ordering while the drawing may still change. A trainer, extra technicians and overtime are crashing: they mainly cost money.',
        },
        {
          q: 'The critical path must be 1 week shorter. Options: X (on the critical path) 2 weeks shorter for €10,000; Y (on the critical path) 1 week shorter for €4,000; Z (the electrics, not critical) 1 week shorter for €3,000. How many euros does the cheapest choice cost that really moves the end by a week?',
          number: 4000,
          tolerance: 1,
          unit: '€',
          why: 'Z is cheaper but isn’t on the critical path: it gains nothing for the end date. Y gains exactly 1 week for €4,000; X costs more and gives more than needed.',
          hint: 'Only activities on the critical path gain time for the end date.',
        },
        {
          q: 'A software project is two months behind. The manager wants to add four developers to hit the date. What does Brooks’s law predict?',
          options: [
            'A smaller effect than expected, because the new people work in parallel',
            'The same pace, because the training time cancels their extra hours',
            'Possibly a later delivery, because of training and coordination',
            'A faster delivery, if they work on the critical path',
          ],
          answer: 'Possibly a later delivery, because of training and coordination',
          why: 'Brooks: adding people to a late software project makes it later, because of training and coordination. Working in parallel or sitting on the critical path doesn’t remove that effect.',
        },
        {
          q: 'In the milestone trend analysis the expected date of “pilot live” rises by a week four reports in a row, while the team reports “green” every week. What does that mean?',
          options: [
            'Normal: the date moves along with small, expected deviations in the work done',
            'The baseline adjusts itself, so the trend on the chart stays flat',
            'No problem as long as the baseline end date stays achievable',
            'An early alarm: the milestone slips structurally, even with nobody reporting red',
          ],
          answer: 'An early alarm: the milestone slips structurally, even with nobody reporting red',
          why: 'A line that keeps rising is an early alarm, even if nobody reports “red”. You don’t move the baseline at every setback; you show the difference and discuss the cause. Waiting until the end date is at risk wastes the very time the alarm gives you.',
        },
        {
          q: 'A sponsor wants a fixed date and the full scope and the original budget, while the schedule is three weeks too long. What is the best response?',
          options: [
            'You ask which of the three matters least, because holding all three is not possible',
            'You promise all three and have the team work overtime until it is done',
            'You move the baseline three weeks and report that later',
            'You ask for extra people and promise that it will then work',
          ],
          answer: 'You ask which of the three matters least, because holding all three is not possible',
          why: 'Time, scope and budget are tied together: you can hold two, the third has to move. Overtime and extra people buy time for money or risk, but do not settle the choice.',
        },
        {
          q: 'You want to gain a week with crashing. What do you watch for? Select all that apply.',
          kind: 'all',
          options: [
            'That the activity is on the critical path',
            'That you take the cheapest week, even off the critical path',
            'That you pick the activity that costs least per week gained',
            'That extra people on a late knowledge-work project make it faster at once',
            'Whether a parallel chain becomes critical through the gain',
          ],
          answers: [
            'That the activity is on the critical path',
            'That you pick the activity that costs least per week gained',
            'Whether a parallel chain becomes critical through the gain',
          ],
          why: 'Only gains on the critical path move the end, and there you pick the cheapest week; watch for a second chain becoming critical. Cheap gains off the path yield nothing, and adding people can slow things down.',
        },
        {
          q: 'Match each measure to the lever it belongs to.',
          kind: 'match',
          pairs: [
            [
              'Putting two extra fitters on the critical path',
              'Crashing',
            ],
            [
              'Ordering the conveyor before the drawing is final',
              'Fast-tracking',
            ],
            [
              'Moving part of the scope to a follow-up',
              'Reducing scope',
            ],
            [
              'Plotting the expected date of a milestone at each report',
              'Trend analysis',
            ],
          ],
          why: 'Extra people or money on the critical path is crashing. Overlapping before the input is fixed is fast-tracking. Reducing scope is the third lever, and the trend measures whether you are on course.',
        },
      ],
      situation: {
        scene: 'Food plant, line move in the summer shutdown. The critical path is running three weeks late. The plant manager says in the steering group: “Put two extra fitters on it and just start building, the drawings will come.”',
        ask: 'How do you respond?',
        model: '“I understand the pressure, the shutdown won’t move. Two extra fitters only help on the critical path, and only after a few days of training; that may gain two weeks, for about €12,000. Building without final drawings can save time, but it means rework if anything still changes. My proposal: the cheapest week first, freeze the drawings this week, and otherwise move one part of the build to after the shutdown.”',
        rubric: [
          'Acknowledges the fixed date',
          'Names the cost and risk of crashing and fast-tracking',
          'Offers a combination and a fallback with less scope',
        ],
        pushback: {
          lines: [
            '“All I hear is objections. I want a solution, not a list of risks.”',
            '“Those drawings have been ‘nearly ready’ three times. Waiting is not an option.”',
          ],
          model: '“The solution is there: with the extra trainer and the installation crew we gain three weeks on the critical path, for €15,000, plus one week on the electrics, because otherwise that chain becomes the critical one. If the drawings aren’t frozen by Friday, we build the simplest part now and the rest after the shutdown. Then you choose now between two concrete routes.”',
          rubric: [
            'Comes with a concrete proposal with numbers',
            'Sets a hard condition with a date',
            'Lets the sponsor choose between two routes',
          ],
        },
      },
      sayIt: 'Explain to a plant manager in 60 seconds the difference between crashing and fast-tracking, with the price of each.',
      terms: [
        {
          term: 'Crashing',
          def: 'Making an activity shorter with extra people, overtime or money; mainly costs money.',
        },
        {
          term: 'Fast-tracking',
          def: 'Doing activities that were planned in sequence partly at the same time; mainly costs the risk of rework.',
        },
        {
          term: 'Brooks’s law',
          def: 'Adding people to a late software project makes it later, because of training and coordination (Brooks, 1975).',
        },
        {
          term: 'Schedule baseline',
          def: 'The approved schedule against which you measure deviations; changed only after a decision.',
        },
        {
          term: 'Milestone trend analysis',
          def: 'Chart with the expected date of each milestone at each reporting date; a rising line is an early alarm.',
        },
      ],
    },
    {
      id: 'pm.plan.estimate',
      gist: 'Give a range, not a point: the PERT mean is (O + 4M + P) / 6, and hours of effort are not yet duration.',
      title: 'Estimating honestly',
      pre: [
        {
          q: 'A team member says a task takes 5 days. They describe how it goes if everything works out. According to research on the planning fallacy (the habit of underestimating time), what is most likely?',
          options: [
            'It takes about 5 days, because they know the work',
            'It is finished sooner, because experienced people estimate cautiously',
            'It takes noticeably longer than 5 days',
            'It depends mostly on their experience with estimating',
          ],
          answer: 'It takes noticeably longer than 5 days',
          why: 'People picture the work going smoothly and forget waiting for others and their normal job; so it usually takes noticeably longer than estimated.',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'A range, not a point',
          teach: [
            'A maintenance engineer says: “That data analysis takes three days.” One figure sounds certain, but it is not. Give a range, not a point: “six to ten weeks” is more honest than “eight weeks”, and shows where the uncertainty is.',
            'A three-point estimate asks for three figures: optimistic (O, everything goes well), most likely (M, an ordinary course of events) and pessimistic (P, things go against you). The PERT average (Program Evaluation and Review Technique), from 1958, is (O + 4M + P) / 6. For O = 4, M = 6, P = 14 days that gives 7 days, more than the “most likely” 6, because far more can go wrong than right.',
          ],
          why: [
            'A point hides how wide the uncertainty is. Two people who both say “eight weeks” may think very differently: one sure, the other hoping. A range makes that difference visible.',
            'The pessimistic case lies further from the ordinary than the optimistic one: a task cannot cost less than nothing, but it can take much longer. That distant P pulls the average up.',
          ],
          simpler: [
            'Think of a pizza courier who says: “soon”. That says nothing. “Quick if it goes well, later if the bridge is open” shows where the uncertainty is and what to expect.',
            'Think of the road to work: on a good day you are there fast, usually a little later, on a day with an accident much later. That late case pulls your average up; the fast day can never be much faster.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'fallacy',
          title: 'Why we estimate too low',
          teach: [
            'In a 1994 study by Buehler, Griffin and Ross, students thought they would finish their thesis in about 34 days; on average it took 56. Kahneman and Tversky gave that tendency a name in 1979: the planning fallacy, underestimating time by assuming the best case.',
            'People picture the work running smoothly and forget waiting for others and their ordinary job. A remedy: ask how long comparable jobs really took, not how long this one should take.',
          ],
          why: [
            'When estimating you picture the work as a smooth story. Waiting, breakdowns and other tasks are not part of that story, so they are missing from your estimate.',
            'How comparable jobs really went already contains all the setbacks: they happened. Your own plan does not contain them yet, because you cannot foresee them.',
          ],
          simpler: [
            'Think of how long you expect a visit to a friend to take: you count only the drive, not finding the house number and the coffee. In the same way an estimate forgets what happens around the work.',
            'Think of a hairdresser who books every client at the quickest cut and keeps running late. Look at how long clients really sat last week, with washing and chatting, and the planning is more honest.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'effort',
          title: 'Hours are not weeks',
          teach: [
            'Effort is the hours of work; duration is the calendar time until it’s done. With clients that is where the big gap is: a shift leader is “in the project” but may have only 20% of their week free.',
            'Ask: “How many hours a week can you really spend on this?” Then convert: 16 hours of effort at 4 hours a week is a duration of four weeks. Add holidays and peak season to the duration, not to the effort.',
          ],
          why: [
            'An hour of work only becomes an hour of calendar time if someone is free for it all day. If they have only part of their week, you spread the same work over more weeks.',
            'A holiday adds no hours of work, but it does take weeks out of the calendar. That is why it belongs to the duration: the hours of the work itself do not change.',
          ],
          simpler: [
            'Think of a book you could read in an afternoon. Read just a few minutes each evening and it takes weeks. The book has not got thicker; your time is smaller.',
            'Think of a course: the lessons themselves take the same time, but the school holidays lengthen the time to the diploma. Holidays add no lesson material, they take weeks out of the calendar.',
          ],
          example: {
            kind: 'worked',
            text: 'You plan a data analysis of breakdowns at a packaging company. The maintenance engineer says: “Three days.” You ask for the best and worst case.\n\nBest: 2 days, if the export works. Worst: 10 days, because the maintenance system was migrated (all data moved to a new system) and the old data may be messy.\n\nThree-point: (2 + 4 × 3 + 10) / 6 = 4 days of work. Next to their normal work they can spend one day a week on it, so the duration is about 4 weeks, not 3 days. You put “data analysis: 2 to 10 weeks, probably about 4” in the plan and tell the sponsor, the manager who pays for the project, that after the first export you will know which side it lands on.',
          },
          ask: [
            'r1',
            'r5',
            'c1',
          ],
        },
        {
          id: 'buffer',
          title: 'One visible buffer',
          teach: [
            'A buffer is reserve time for what goes wrong. Do not quietly add something extra to every task; that room gets used up anyway. Parkinson’s law (1955): work expands until the available time is full. Goldratt (1997), a business thinker, called starting only just before the deadline the “student syndrome”.',
            'Put one visible buffer at the end of the project or before a hard milestone (a fixed date that matters), and watch how fast it runs down. A buffer that is half gone after a quarter of the project is an early signal.',
          ],
          why: [
            'Whoever has more time than needed uses it: they start later or work more calmly. A hidden margin in every task therefore disappears into the work, even if it could have been done earlier.',
            'A buffer everyone can see can be measured against progress. If it runs down faster than the work advances, you know early that the project is behind, while there is still time to steer.',
          ],
          simpler: [
            'Think of a student with a deadline a few weeks away: they start in the last week, because the room seems to be there. The time you give extra in advance gets used up.',
            'Think of a rain barrel at a campsite where everyone can see how much is left. If it empties faster than the season advances, you know early, while you can still adjust.',
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
        {
          id: 'people',
          title: 'How to ask for an estimate',
          teach: [
            'The people side. If an engineer at the client says “two weeks”, do not argue. Ask: “What’s the best case? And what could make it take longer?” Then they give the range themselves.',
            'If you have to estimate something you do not know, say so and give a range plus what narrows it: “Four to eight weeks. After the data check in week 2 I can be sharper.” Experts differ on ranges for a board; most give the range plus the date they will sign for.',
          ],
          why: [
            'Someone who is contradicted often starts defending their number. Someone asked for their best and worst case thinks about what goes wrong and so arrives at a more honest number by themselves.',
            'A range with a date on which it narrows is honest about what you do not know and shows how you will find out. That way a board can plan without you promising false certainty.',
          ],
          simpler: [
            'Think of a mechanic who says: “that’s done in no time”. If you do not say it cannot be, but ask: “and if a part is missing?”, they name the long variant themselves.',
            'Think of a doctor who says: “recovery will probably take some weeks; after the scan I can be more precise”. You know what you can plan and when you will know more.',
          ],
          ask: [
            'r3',
            'r7',
          ],
        },
      ],
      said: 'What you hear in projects: “That’s two days of work, tops. I’ll do it next week.”',
      recall: [
        {
          q: 'You estimate a breakdown analysis with three points: optimistic 4 days, most likely 6, pessimistic 14. What is the PERT average, (O + 4M + P) / 6, in days?',
          number: 7,
          tolerance: 0.1,
          unit: 'days',
          why: '(4 + 4 × 6 + 14) / 6 = 42 / 6 = 7 days: more than the “most likely” 6, because more can go wrong than right.',
          hint: 'Add O, four times M and P, and divide by 6.',
        },
        {
          q: 'A shift lead has 24 hours of work (effort) to do and 4 hours a week free for the project. How many calendar weeks does that take, without holidays?',
          number: 6,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'Duration = effort divided by hours per week: 24 / 4 = 6 weeks. Holidays and peak season come on top.',
          hint: 'Divide the hours of work by the hours they really have per week.',
        },
        {
          q: 'A team member wants to add 20% extra time to every task “to be safe”. You prefer one visible buffer at the end. What is your strongest argument?',
          options: [
            'Reserve inside a task usually gets used up, even if it could finish sooner',
            'That way you can promise the sponsor a shorter end date without taking risk',
            'That way nobody needs to estimate a range for their own task any more',
            'A buffer at the end doesn’t count towards the duration',
          ],
          answer: 'Reserve inside a task usually gets used up, even if it could finish sooner',
          why: 'Hidden reserve disappears into the work (Parkinson’s law, student syndrome). One visible buffer you can track and spend where it is needed. That buffer does count towards the duration; it is visible instead of hidden.',
        },
        {
          q: 'The sponsor asks on day one how long the data analysis takes. You don’t yet know how good the data is. What is the best answer?',
          options: [
            '“Four weeks.” A number gives them something to hold on to and you adjust later',
            '“I’ll know after the analysis, so I can’t say anything now”',
            '“Four to eight weeks; after the data check in week 2 I’ll know more”',
            '“About six weeks, like the previous project”',
          ],
          answer: '“Four to eight weeks; after the data check in week 2 I’ll know more”',
          why: 'A range plus the moment you narrow it is honest and usable. One number creates false certainty, “I don’t know” gives the sponsor nothing, and the previous project isn’t an estimate of this work.',
        },
        {
          q: 'Students thought they would finish their thesis in 34 days; on average it took 56. What explains it best?',
          options: [
            'Students are worse at planning than experienced project managers',
            'They assumed the best case and forgot the waiting and their ordinary work',
            'The thesis turned out harder than thought, so no estimate could have been right',
            'Their supervisor gave them too little time and attention',
          ],
          answer: 'They assumed the best case and forgot the waiting and their ordinary work',
          why: 'This is the planning fallacy: you picture the work running smoothly and forget waiting and other tasks. It applies to experienced people too; it is about how you estimate, not who does.',
        },
        {
          q: 'Match each situation to what you do with it.',
          kind: 'match',
          pairs: [
            [
              '16 hours of work, 4 hours a week available',
              'A duration of four weeks',
            ],
            [
              'A holiday in the period of the work',
              'You add it to the duration, not to the effort',
            ],
            [
              'A shift leader is in the project but has 20% of their week free',
              'You calculate with their real hours per week',
            ],
            [
              'An engineer says “two weeks”',
              'You ask for the best case and what could lengthen it',
            ],
          ],
          why: 'You divide effort by the hours per week to get the duration; holidays fall under the duration. And with “two weeks” you ask on for the range.',
        },
        {
          q: 'A team member discusses buffers with you. Which statements are right? Select all that apply.',
          kind: 'all',
          options: [
            'Reserve that sits in the tasks is usually used up',
            'A buffer does not count towards the duration',
            'One visible buffer at the end can be followed',
            'A buffer that is half gone after a quarter of the project is an early signal',
            'A task is best given 20% extra time for safety',
          ],
          answers: [
            'Reserve that sits in the tasks is usually used up',
            'One visible buffer at the end can be followed',
            'A buffer that is half gone after a quarter of the project is an early signal',
          ],
          why: 'Hidden reserve disappears into the work, a visible buffer can be followed, and a buffer that runs down too fast warns early. A buffer does count towards the duration.',
        },
        {
          q: 'The sponsor asks how long a task takes. Put what you do in the right order.',
          kind: 'order',
          items: [
            'Ask the owner for the best and worst case',
            'Work out the average from the three points',
            'Ask how many hours a week they can really spend and convert to calendar weeks',
            'Give a range, plus when you will narrow it',
          ],
          why: 'First the three points, then the average in hours, then the conversion to calendar weeks, and only then do you give the range to the sponsor.',
        },
      ],
      practice: [
        {
          q: 'You estimate a task with three points: optimistic 3 days, most likely 4, pessimistic 11. What is the PERT average in days?',
          options: [
            '4 days',
            '5 days',
            '6 days',
            '7 days',
          ],
          answer: '5 days',
          why: '(3 + 4 × 4 + 11) / 6 = 30 / 6 = 5 days. More than the most likely 4, because the pessimistic case lies further away.',
        },
        {
          q: 'An analyst has 30 hours of work to do and has 10 hours a week for the project. How many weeks of duration, without holidays?',
          options: [
            '2 weeks',
            '3 weeks',
            '4 weeks',
            '6 weeks',
          ],
          answer: '3 weeks',
          why: 'Duration is effort divided by the hours per week: 30 / 10 = 3 weeks. Holidays come on top.',
        },
      ],
      situation: {
        scene: 'You’re in a steering group (the regular meeting where the sponsor checks progress and decides) at a metal parts manufacturer. The sponsor asks: “So when is the new planning process live?” You haven’t talked to IT yet about the system changes.',
        ask: 'What do you say?',
        model: '“My best estimate now is between June and September. The big unknown is the system change; I’m meeting IT next Tuesday, and after that I can narrow it to a month. I’ll send you the update on Wednesday.” Then actually do it.',
        rubric: [
          'Gives a range instead of a single date',
          'Names the biggest unknown honestly',
          'Says when and how the range will be narrowed',
        ],
        pushback: {
          lines: [
            '“I don’t need it exact. Just give me a date I can put in the board update.”',
            '“Every consultant says ‘it depends’. If you can’t give me a date, what do I have you for?”',
          ],
          model: '“Fair, you need something for the board. Without IT it’s somewhere between June and September; the system change is the big unknown. I’ll talk to IT this week and give you a firm range by next Wednesday. Then the date you report is one we can keep.”',
          rubric: [
            'Acknowledges his need for a date',
            'Gives an honest range and names the unknown',
            'Commits to a dated step that narrows the range',
          ],
        },
      },
      sayIt: 'Explain to a client engineer in 60 seconds why you ask for a best case and a worst case instead of one number.',
      terms: [
        {
          term: 'Range',
          def: 'An estimate as a lower and upper value, such as “six to ten weeks”, instead of one number.',
        },
        {
          term: 'Three-point estimate',
          def: 'Optimistic, most likely and pessimistic, often combined as (O + 4M + P) / 6.',
        },
        {
          term: 'Planning fallacy',
          def: 'The tendency to underestimate time by picturing the best case.',
        },
        {
          term: 'Effort',
          def: 'The hours of work a task needs, regardless of when they happen.',
        },
        {
          term: 'Duration',
          def: 'Calendar time from start to finish, which depends on how many hours a week people have.',
        },
        {
          term: 'Buffer',
          def: 'One visible block of spare time for what goes wrong, watched instead of hidden in every task.',
        },
      ],
    },
    {
      id: 'pm.plan.techniques',
      gist: 'Estimate by analogy for a quick first number, parametrically as norm times quantity, and bottom-up per package; lay them side by side.',
      title: 'Estimating methods: compare, norms and add up',
      pre: [
        {
          q: 'At the start of a project you have no breakdown yet, but you do have figures from the same kind of project at a sister plant. Which estimating method fits best now?',
          options: [
            'Bottom-up estimating per work package',
            'Parametric estimating with a norm figure per work package',
            'Analogous estimating with the sister plant’s project',
            'Wait until the breakdown is finished and then estimate bottom-up',
          ],
          answer: 'Analogous estimating with the sister plant’s project',
          why: 'Analogous estimating is quick and useful at the start, provided the earlier project really is similar and you know how long it actually took. Bottom-up only works once the breakdown exists, and a norm figure per work package needs that breakdown too.',
        },
      ],
      parts: [
        {
          id: 'fast',
          title: 'Comparing and norm figures',
          teach: [
            'There are three common ways to estimate, from quick and rough to slow and accurate. The first is analogous estimating: you compare with an earlier, similar project. “The last 5S rollout in a hall of this size took eight weeks.” 5S is a method for tidying and organising workplaces. It only works if the earlier project really resembles this one, and if someone knows how long it really took, not how long it was planned to take.',
            'Parametric estimating: a norm figure times a quantity. “A value stream workshop costs about 3 days of preparation per product family; we have 4 families, so about 12 days.” That is only as good as the norm figure. Ask where it comes from, and whether the work grows in proportion: ten times as many workplaces is not always ten times the work, because the first is more expensive and the last goes faster.',
          ],
          why: [
            'An earlier project shows what really happened, setbacks included, without having to break the work down first. That makes it quick, but only as good as the comparison.',
            'A norm figure sums up a lot of earlier experience in one figure. But the norm holds for the situation in which it was set; if the work grows differently, the estimate goes wrong with it.',
          ],
          simpler: [
            'Think of a caterer quoting a price for a reception: “like last year’s, with about as many guests”. That is quick, and right only if that event really was similar and they know what it really cost, not what was budgeted.',
            'Think of a paint tin: the label says how many square metres a litre covers. For a big wall you scale it up. That holds until the wall is rough or must go dark; then more goes on.',
          ],
          example: {
            kind: 'worked',
            text: 'You estimate the effort for a 5S rollout across 15 workplace clusters at a plastics processor.\n\nParametric: the team leader uses a norm of 2 days of coaching per cluster, so 15 × 2 = 30 days.\n\nAnalogous: at the sister plant the same rollout across 10 clusters really took 25 days, so 2.5 days per cluster; for 15 clusters that is 37.5 days.\n\nThe difference is 7.5 days. You ask where it was at the sister plant: “The audits after the rollout were not in the norm.” You put 30 to 38 days in the plan and add a work package “audits after rollout”.',
          },
          ask: [
            'r0',
            'r3',
          ],
        },
        {
          id: 'bottomup',
          title: 'Bottom-up: adding it all up',
          teach: [
            'Bottom-up estimating: have each work package from the breakdown (the tree from deliverables to small pieces of work) estimated by whoever does it, and add up. It is the most accurate, but takes time and can only be done once the breakdown exists.',
            'Pitfall: everyone quietly puts reserve into their own package, and added up the project becomes too heavy. Or everyone estimates the best case and forgets the waiting between packages, and then it becomes too light. So ask for a range per package.',
          ],
          why: [
            'Whoever does the work knows best how long each step takes. Estimating all steps separately means you miss no part, but it does cost the time of many people.',
            'Estimating each package separately misses what happens between the packages, such as waiting for someone else. Everyone covering themselves with reserve makes the sum too big at the same time.',
          ],
          simpler: [
            'Think of a renovation where the builder prices each little job separately and adds them up. That is accurate, but it takes a lot of calculation and only works once the drawing is done.',
            'Think of a school trip where every parent works out for themselves how much to drink is needed. One takes a generous stock, another thinks of the average and forgets the heat. Add it all up and the total is wrong.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'outside',
          title: 'The outside view',
          teach: [
            'Kahneman and Lovallo (1993) described the difference between the inside and the outside view. The inside view reasons from the plan and its steps. The outside view asks: how did it go on comparable projects?',
            'Bent Flyvbjerg worked that out into a method, described in a 2006 article: pick a reference class, a group of comparable finished projects, look at how much they overran, and place your own estimate in that distribution. That is also how you test an expert’s estimate.',
          ],
          why: [
            'From inside the plan you only see the steps you know, and in your head they always go well. Comparable projects also contain the setbacks nobody thought of.',
            'One earlier project can be an exception. A group gives a spread: you see what is common and what is extreme, and can place your own estimate in it honestly.',
          ],
          simpler: [
            'Think of a new hire who tells themselves: “I will be up to speed quickly”. Ask colleagues who started earlier and it turns out to take much longer. They have already met the setbacks.',
            'Think of a credit assessor who does not only judge the applicant’s story but also how it went for earlier applicants who resembled them. That places the story in what really happened.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'mix',
          title: 'Two methods side by side',
          teach: [
            'Experts differ on which method wins. Bottom-up feels thorough, but often misses the waiting between packages. Analogous feels rough, but already contains the real course of events.',
            'A common approach: two methods side by side, and discussing the difference. A sharp question to a team that estimates bottom-up: “If we put the last three comparable projects next to it, do we come close?”',
          ],
          why: [
            'Each method has its own blind spot: one misses what happens between packages, the other the particulars of this project. A difference between the two points to that blind spot.',
            'A conversation about the difference forces the team to name the assumption one sum rests on, and that often produces the missing work package.',
          ],
          simpler: [
            'Think of two thermometers in the same room showing different numbers. You do not blindly average; you look for why they differ: is one in the sun?',
            'Think of two people who do the same sum and get different answers. Only when they lay their steps side by side does it turn out one forgot an amount.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “We did that last year too, it was done in six weeks.” Was it, really?',
      recall: [
        {
          q: 'You estimate parametrically the preparation of value stream workshops (a session to map the flow of a product family). Norm: 3 days of preparation per product family. There are 6 product families. How many days do you estimate?',
          number: 18,
          tolerance: 0.1,
          unit: 'days',
          why: 'Parametric is a norm figure times a quantity: 3 × 6 = 18 days.',
          hint: 'Multiply the norm figure by the number of families.',
        },
        {
          q: 'Your team estimates a roll-out bottom-up at 120 days. An earlier, comparable roll-out took 170 days. What is the most likely cause of the difference?',
          options: [
            'The team members don’t yet know their own work well enough to estimate it properly',
            'Bottom-up estimating turns out too optimistic on larger projects',
            'The earlier project had used a different norm figure per work package',
            'The sum misses the waiting between packages and everyone estimated the best case',
          ],
          answer: 'The sum misses the waiting between packages and everyone estimated the best case',
          why: 'Bottom-up often misses the waiting between packages, and everyone estimates the best case. That’s why you put a second method next to it, such as analogous, and discuss the difference.',
        },
        {
          q: 'An expert estimates a changeover project at 10 weeks. You find eight comparable, finished ones: they overran by 40% on average. What do you do according to the outside view?',
          options: [
            'Place their estimate in the spread of those projects and plan with an overrun',
            'Have them work out their own plan step by step again and explain it',
            'Ask an external consultant to make an independent estimate of their own',
            'Ask them for a three-point estimate and take the PERT average',
          ],
          answer: 'Place their estimate in the spread of those projects and plan with an overrun',
          why: 'The outside view looks at how comparable projects actually went: you place the estimate in the reference class. Working their plan out step by step again is exactly the inside view, and a three-point estimate from them is still their own plan.',
        },
        {
          q: 'An earlier rollout across 8 clusters really took 20 days (15 had been planned). How many days do you estimate analogously for 12 comparable clusters, if the work grows in proportion?',
          options: [
            '22.5 days',
            '30 days',
            '18 days',
            '40 days',
          ],
          answer: '30 days',
          why: 'Analogous means using what it really cost: 20 / 8 = 2.5 days per cluster, so 12 × 2.5 = 30 days. The planned figure (15) is not the yardstick.',
        },
        {
          q: 'Which mistakes are often in a bottom-up estimate? Select all that apply.',
          kind: 'all',
          options: [
            'Everyone quietly puts reserve into their own package',
            'The estimate is too rough because it is done quickly',
            'The waiting between packages is forgotten',
            'Packages without an owner are not estimated',
            'Everyone estimates the best case',
          ],
          answers: [
            'Everyone quietly puts reserve into their own package',
            'The waiting between packages is forgotten',
            'Everyone estimates the best case',
          ],
          why: 'Bottom-up is slow and accurate, not rough. It goes wrong through hidden reserve per package, through the best case and through forgetting the waiting between packages.',
        },
        {
          q: 'Put the steps of the reference class method in the right order.',
          kind: 'order',
          items: [
            'Pick a group of comparable finished projects',
            'Look at how much those projects overran',
            'Place your own estimate in that distribution',
            'Plan with the overrun that fits',
          ],
          why: 'First you decide which projects to compare with, then how much they overran, then you place your own estimate in it and only then do you plan with the overrun.',
        },
        {
          q: 'Your team estimates 60 days bottom-up for a rollout. The last three comparable rollouts took 85, 90 and 95 days. What is the best next step?',
          options: [
            'Keep the bottom-up estimate, because the team knows this project best',
            'Discuss the difference and look for what work or waiting is missing from the sum',
            'Average the bottom-up estimate with the three earlier rollouts',
            'Raise the estimate to 90 days and stop searching',
          ],
          answer: 'Discuss the difference and look for what work or waiting is missing from the sum',
          why: 'The difference points to a blind spot in the sum: often a forgotten package or the waiting between packages. Simply adding or averaging does not look for the cause.',
        },
      ],
      situation: {
        scene: 'Plastics processor. The team estimates the 5S roll-out across 15 clusters bottom-up at 22 days. At the sister plant the same roll-out actually took 25 days for 10 clusters: scaled to 15 clusters, about 37 days. The operations manager wants to give the board a number tomorrow.',
        ask: 'What do you do with those two numbers?',
        model: '“Your 22 days is a good basis. Scaled to our 15 clusters, the same thing took about 37 days at the sister plant. Before we promise anything: where is the difference? I suspect the audits after the roll-out and waiting for maintenance. Let’s add those steps and then give a range, say 25 to 37 days, with the reason attached.”',
        rubric: [
          'Uses the outside view next to the team’s own estimate',
          'Looks for the cause of the difference instead of averaging',
          'Gives a range with an explanation',
        ],
        pushback: {
          lines: [
            '“That sister plant is a mess. You can’t compare us with them.”',
            '“If we say 37 days, it will never get approved.”',
          ],
          model: '“Could be, and then I want to know what took time there that won’t happen here. Name it, and I’ll put it next to the range as the reason. A number that gets approved and then breaks costs us more than an honest number now. And we’ll show what the roll-out delivers, so the conversation is about value, not just days.”',
          rubric: [
            'Takes the objection seriously and asks for the concrete difference',
            'Points out the cost of a number that is too pretty',
            'Moves the conversation to the benefit',
          ],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds the three estimating methods and when you use which.',
      terms: [
        {
          term: 'Analogous estimating',
          def: 'Estimating by comparing with an earlier, similar project and how long it actually took.',
        },
        {
          term: 'Parametric estimating',
          def: 'Estimating with a norm figure times a quantity, such as days per product family.',
        },
        {
          term: 'Bottom-up estimating',
          def: 'Having each work package estimated by whoever does it and adding the estimates up.',
        },
        {
          term: 'Outside view',
          def: 'Looking at how comparable projects actually went, instead of reasoning only from your own plan.',
        },
        {
          term: 'Reference class',
          def: 'A group of comparable finished projects whose real outcomes you use as a yardstick.',
        },
      ],
    },
    {
      id: 'pm.plan.spread',
      gist: 'Spread is (P − O) / 6 per activity; over a chain you add variances, so you can state a date with confidence (P80).',
      title: 'Adding up uncertainty: spread and confidence',
      pre: [
        {
          q: 'An activity has an optimistic estimate (O) of 3, a most likely (M) of 5 and a pessimistic (P) of 15 days. What is the standard deviation according to PERT, (P − O) / 6?',
          options: [
            '1.7 days',
            '4 days',
            '6 days',
            '2 days',
          ],
          answer: '2 days',
          why: '(15 − 3) / 6 = 2 days. The most likely value doesn’t take part, and dividing by 3 or 2 is not the PERT convention.',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Spread per activity',
          teach: [
            'A three-point estimate (optimistic O, most likely M, pessimistic P) also gives a measure of the uncertainty. In PERT, a planning method from 1958, the standard deviation (the usual spread around the average) of one activity is (P − O) / 6. For O = 4, M = 6 and P = 16 days that is (16 − 4) / 6 = 2 days.\n\nThat division by 6 is a convention from the PERT method of 1958, based on an assumed distribution, not a measurement.',
          ],
          why: [
            'The further apart the pessimistic and optimistic figures lie, the less certain the estimate. Dividing the difference by six turns that distance into one figure you can keep calculating with.',
          ],
          simpler: [
            'Think of two shooters: one almost always hits the bullseye, the other scatters over the whole target. Both can average the same centre, but the spread says how wide the shots lie. The standard deviation is one number for that width.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'variance',
          title: 'Along a chain: variances',
          teach: [
            'Along a chain you don’t add the spreads, you add the variances. The variance is the standard deviation squared. Three activities on the critical path, each with a standard deviation of 2 days: variances 4 + 4 + 4 = 12, and the square root of that is about 3.5 days.\n\nThat is less than 2 + 2 + 2 = 6, because not everything goes wrong at once. It only holds if the activities are independent.',
          ],
          why: [
            'When one activity overruns, another often turns out better. Setbacks and windfalls therefore partly cancel each other, and the total spread grows more slowly than the sum of the parts.',
          ],
          simpler: [
            'Think of throwing three dice. All three showing a six rarely happens; usually high and low throws cancel each other out. So the total swing is smaller than three times that of one die.',
          ],
          ask: [
            'r1',
            'r2',
          ],
        },
        {
          id: 'confidence',
          title: 'A date with a confidence',
          teach: [
            'With an average and a spread you can state a confidence level. If you assume the project duration is roughly normally distributed, you have about a 50% chance at the average, and about 84% at the average plus one standard deviation.\n\nMany organisations plan at P80: the date you meet in about 80% of cases. A P50 date you miss as often as you meet it.',
          ],
          why: [
            'A date without a probability does not say how much room is in it. By choosing the probability level you plan at, you decide consciously how much risk of overrun you take.',
          ],
          simpler: [
            'Think of a ferry you have to catch. Plan on the average travel time and you miss it about half the time. Plan with more room and you almost always make it. How much room you take decides how much chance you take.',
          ],
          example: {
            kind: 'faded',
            text: 'A plastics processor introduces a new planning method. The critical path has three activities, in weeks (O, M, P): baseline 2, 5, 14; design and test 4, 7, 10; roll-out 1, 4, 13. Assume they are independent. The director asks: “When will it be done, and how sure are you?”',
            ask: 'What are the expected total and the standard deviation of the path, and which duration do you give with about 84% confidence?',
            reveal: 'Expected: (2 + 20 + 14) / 6 = 6, (4 + 28 + 10) / 6 = 7, (1 + 16 + 13) / 6 = 5; together 18 weeks. Standard deviations: 12 / 6 = 2, 6 / 6 = 1, 12 / 6 = 2. Variances 4 + 1 + 4 = 9, square root 3 weeks.\n\nWith about 84% confidence: 18 + 3 = 21 weeks; P80 is around 20.5. You say: “Expected 18 weeks; I’m prepared to commit to 21, as long as the baseline and roll-out don’t overrun for the same reason.”',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'weak',
          title: 'The weak spot and simulation',
          teach: [
            'The weak spot: activities are often not independent. If the supplier is late, they are often late everywhere; if the data is poor, it hits every analysis. Then the real spread is larger than the formula says.\n\nA Monte Carlo simulation has the computer run the schedule thousands of times with random durations within each range. You see how often you meet a date, including where parallel chains merge. If it draws every duration separately, it misses the same link.',
          ],
          why: [
            'The rule that variances add up assumes separate activities. If they hang on the same cause, they overrun together and nothing cancels out.',
          ],
          simpler: [
            'Think of cars all driving to the same festival. If the only access road jams, they all sit in the queue. Their travel times do not cancel out, they overrun together.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'enough',
          title: 'How much calculation is enough?',
          teach: [
            'Experts disagree on how much calculation makes sense. For a four-month improvement project a full simulation is often overkill; a three-point estimate on the critical path with a P80 is enough. On large projects clients sometimes require a simulation.\n\nA date without a confidence says little. A sharp question when someone names a date: “What percentage chance do you give that date?”',
          ],
          why: [
            'Calculation costs time and suggests accuracy. It only pays off when it improves the decision, and on a smaller project a simulation rarely changes the outcome.',
          ],
          simpler: [
            'Think of a garden path: for a plank over a ditch you judge by eye; for a bridge you have an engineer calculate. How much you calculate depends on what is at stake.',
          ],
          ask: [
            'r7',
          ],
        },
      ],
      said: 'What you hear in projects: “Eighteen weeks. How sure? Well, just, eighteen weeks.”',
      recall: [
        {
          q: 'An activity has O = 6, M = 9 and P = 24 days. What is the standard deviation according to PERT, (P − O) / 6?',
          options: [
            '3 days',
            '18 days',
            '4.5 days',
            '6 days',
          ],
          answer: '3 days',
          why: '(24 − 6) / 6 = 18 / 6 = 3 days. The most likely figure M plays no part in this formula.',
        },
        {
          q: 'Two independent activities on the critical path have a standard deviation of 3 and 4 weeks. What is the standard deviation of the path together, in weeks?',
          number: 5,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'You add variances: 3² + 4² = 9 + 16 = 25, the square root is 5 weeks. Adding the spreads (7) would be too much.',
          hint: 'Square, add and take the square root.',
        },
        {
          q: 'A colleague adds the standard deviations of three critical activities (2 + 2 + 2 = 6 days) and calls that the spread of the path. What is wrong with that sum?',
          options: [
            'For independent activities you add variances; that gives about 3.5 days',
            'Nothing: you simply add the spreads of a chain, just like the durations',
            'They should multiply the spreads by one another instead of adding them up together',
            'They should first take the square root of the standard deviations one by one and then add',
          ],
          answer: 'For independent activities you add variances; that gives about 3.5 days',
          why: 'Not everything goes wrong at once: you add variances (4 + 4 + 4 = 12) and the square root is about 3.5. This holds only if the activities are independent.',
        },
        {
          q: 'A schedule gives a P80 date of 21 weeks for the project. Which explanation is right?',
          options: [
            '80% of the team finds the date achievable for this project',
            'On that date about 80% of the work of the project has been done',
            'In about 80% of cases the project is finished by then at the latest',
            'In about 80% of cases the project is still not finished after that date',
          ],
          answer: 'In about 80% of cases the project is finished by then at the latest',
          why: 'P80 is the date you meet in about 80% of cases. A P50 date you miss as often as you meet it.',
        },
        {
          q: 'Why do you divide the difference between P and O by 6 to get the standard deviation?',
          options: [
            'It is a PERT convention, based on an assumed distribution, not a measurement',
            'Six is the average number of activities on a critical path',
            'That way you get the difference between P and M',
            'The total of three estimates is six times the standard deviation',
          ],
          answer: 'It is a PERT convention, based on an assumed distribution, not a measurement',
          why: 'The six comes from an assumption about the shape of the distribution. So the result is a guideline, not a measured value.',
        },
        {
          q: 'Match each term to the right explanation.',
          kind: 'match',
          pairs: [
            [
              'P50',
              'You meet the date as often as you miss it',
            ],
            [
              'P80',
              'You meet the date in about four of five cases',
            ],
            [
              'Standard deviation',
              'Usual spread around the average',
            ],
            [
              'Variance',
              'The standard deviation squared',
            ],
          ],
          why: 'P50 and P80 are chances of meeting a date; standard deviation and variance are measures of spread, the second being the square of the first.',
        },
        {
          q: 'Three activities on a path depend on the same supplier. What is true? Select all that apply.',
          kind: 'all',
          options: [
            'The activities cancel out one another’s setbacks on their own',
            'The real spread is larger than the sum of variances says',
            'A setback at the supplier hits the activities at the same time',
            'A Monte Carlo simulation with separate durations fixes this',
            'Adding variances gives too rosy a picture',
          ],
          answers: [
            'The real spread is larger than the sum of variances says',
            'A setback at the supplier hits the activities at the same time',
            'Adding variances gives too rosy a picture',
          ],
          why: 'A shared cause makes activities overrun together, so nothing cancels. Adding variances then underestimates the overrun, and separate durations in a simulation do not repair that.',
        },
        {
          q: 'A colleague gives only a date for a four-month improvement project, with no probability. What do you do best?',
          options: [
            'Ask what chance they give that date and have them state a P80',
            'Demand that a full simulation comes first',
            'Accept the date, because a probability is superfluous on small projects',
            'Extend the date by two weeks without explanation',
          ],
          answer: 'Ask what chance they give that date and have them state a P80',
          why: 'A date without a probability says little; on a small project a three-point estimate with a P80 suffices and a simulation is overkill.',
        },
      ],
      situation: {
        scene: 'Plastics processor, steering group. You have calculated the critical path: expected 18 weeks, standard deviation 3 weeks. The director wants “one date, no statistics” and picks 16 weeks himself, because the customer likes to hear that.',
        ask: 'What do you say?',
        model: '“I’ll give you one date: 21 weeks, that one I’m prepared to commit to. Eighteen is what we expect, and you meet that about half the time. Sixteen weeks we only make if almost everything goes our way, about one time in four. If sixteen really is a must, let’s look at what can come out of the scope or what we can do in parallel.”',
        rubric: [
          'Gives one clear commitment with the chance in plain words',
          'Makes clear what 16 weeks means',
          'Offers scope or speeding up as a route to an earlier date',
        ],
        pushback: {
          lines: [
            '“Twenty-one weeks? I can’t go to the customer with that.”',
            '“You consultants always calculate with margins. My people just need to work harder.”',
          ],
          model: '“Then we tell the customer 18 weeks as the expectation and 21 as the latest, with an update after the baseline. Working harder helps on the critical path, but the biggest uncertainty is in the data and the roll-out, not in the effort. Those two I want to make smaller first.”',
          rubric: [
            'Offers a way to inform the customer honestly',
            'Separates effort from uncertainty',
            'Names where the spread is and how it shrinks',
          ],
        },
      },
      sayIt: 'Explain to a director in 60 seconds why you give a date with a chance and what P80 means.',
      terms: [
        {
          term: 'Standard deviation',
          def: 'The usual spread around the average; in PERT per activity (P − O) / 6.',
        },
        {
          term: 'Variance',
          def: 'The standard deviation squared; variances of independent activities may be added.',
        },
        {
          term: 'Confidence level',
          def: 'The chance of meeting a date or budget, for example 80%.',
        },
        {
          term: 'P80',
          def: 'The date or amount you meet in about 80% of cases.',
        },
        {
          term: 'Monte Carlo simulation',
          def: 'Running the schedule thousands of times with random durations within each range, to see how often you meet a date.',
        },
      ],
    },
    {
      id: 'pm.plan.chain',
      gist: 'Take the reserve out of each task and put one shared buffer behind the critical chain; track how fast it is used up.',
      title: 'Critical chain and managing buffers',
      pre: [
        {
          q: 'Four tasks in a chain each have two weeks of hidden reserve, but in practice they are not finished earlier than planned. What is the most likely explanation according to Goldratt?',
          options: [
            'People use up the room, for example by starting late',
            'The reserves are too small to absorb the slippage in the tasks',
            'The tasks are independent of one another, so reserves don’t add up',
            'The tasks slipped together because of one shared cause',
          ],
          answer: 'People use up the room, for example by starting late',
          why: 'Hidden reserve gets used up: Parkinson’s law and student syndrome. That’s why you take the reserve out of the tasks and put it at the end as one buffer. A shared cause explains slipping together, not that no task finishes early.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'The critical chain',
          teach: [
            'Eliyahu Goldratt described in Critical Chain (1997) a different way of working with buffers. The critical chain is the longest chain of dependent work, taking into account the dependencies and also people or machines that can do only one thing at a time.\n\nThe difference with the critical path: if two tasks need the same specialist, they belong in the same chain, even if they are unrelated in content.',
          ],
          why: [
            'One specialist cannot work in two places at once. If two tasks are drawn in parallel but need the same person, the second slides back and the work takes longer than the path says.',
          ],
          simpler: [
            'Think of two housemates who both want to do their laundry today, but there is one washing machine. Their loads have nothing to do with each other, yet one must wait for the other.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'buffer',
          title: 'One shared project buffer',
          teach: [
            'Goldratt’s idea: remove the hidden reserve from every task. Estimate each task at a duration you meet about half the time, and put the removed reserve together at the end as a project buffer. A common rule of thumb is half of the time removed; others calculate it statistically.',
            'Pooled reserve can be smaller than separate reserves together, for the same reason as with variances: not everything overruns at once. A setback in one task is absorbed by the shared buffer, while a windfall elsewhere does not drain it.',
          ],
          why: [
            'Reserve in every task gets used up: whoever knows there is slack starts later or works slower. If you remove it and pool it, nothing is lost on tasks that were finished early anyway.',
            'A shared buffer is only used where a task really overruns. So a smaller total reserve still covers the same uncertainty.',
          ],
          simpler: [
            'Think of a bag of crisps divided into little bowls, one per day of the week. Each bowl gets eaten on its own day, even without appetite. Put it all in one dish and you take only what you need.',
            'Think of insurance: many people put money into one pot together. Not everyone has a claim, so the pot can be much smaller than everything they would each save separately.',
          ],
          ask: [
            'r0',
            'r6',
          ],
        },
        {
          id: 'feeding',
          title: 'Feeding buffer and relay',
          teach: [
            'Where a side chain joins the critical chain, you place a feeding buffer. It absorbs delays in the side chain, so the critical chain doesn’t have to wait.',
            'Tasks aren’t judged on their own dates; people hand the work on as soon as it’s done, like a relay baton. That counters two old habits: Parkinson’s law (work fills the time that is available) and student syndrome (starting only just before the deadline).',
          ],
          why: [
            'A side chain that is late makes the critical chain stand still. The feeding buffer protects the chain at the point where delay does the most damage.',
            'If a task is only judged on its own date, there is no reason to finish earlier. Handing on at once lets time gained reach the next task.',
          ],
          simpler: [
            'Think of a lock with a side canal. If the water from the side canal arrives late, the ship has to wait. A small basin where they meet absorbs that, so the ship can keep sailing.',
            'Think of a relay race. If the first runner runs faster, the team only gains time if they hand over the baton at once. If they wait for the agreed time, the gain is gone.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'fever',
          title: 'Steering with the fever chart',
          teach: [
            'You steer with a fever chart: on one axis the percentage of the critical chain that is done, on the other the percentage of the project buffer used. Green, amber and red tell you to do nothing, make a plan or act.',
            'A buffer that runs out faster than the work progresses is the signal. Many organisations also keep a management reserve apart for the unforeseen, outside the project manager’s control.',
          ],
          why: [
            'Buffer use alone says nothing: only next to progress do you see whether it goes faster than the work advances. That way you see a problem while you can still do something about it.',
            'The management reserve is meant for risks from outside the project. It therefore sits with the sponsor, so the project buffer is not quietly topped up.',
          ],
          simpler: [
            'Think of your fuel gauge and the distance driven. If the tank is already far down while you have only driven a short way, you know to adjust, long before it is empty.',
            'Think of a fire station with its own spare hose. For a big fire the commander asks the region for extra engines; the region keeps them under its control, so they are not quietly used up on small jobs.',
          ],
          example: {
            kind: 'faded',
            text: 'At a grid operator you plan a chain of four tasks that all need the same specialist, the senior work planner. The original estimates, each with its own reserve: 10, 8, 6 and 12 weeks. At a duration you meet about half the time: 6, 5, 4 and 7 weeks. You use the rule of thumb of half of the time removed.',
            ask: 'How long are the chain and the project buffer, and what do you say if 5 weeks of buffer are used when the chain is half done?',
            reveal: 'Originally 36 weeks. The chain is 6 + 5 + 4 + 7 = 22 weeks; 14 weeks removed, buffer 7 weeks, together 29 weeks: 7 weeks shorter than 36.\n\nWith the chain half done, 5 of the 7 weeks of buffer are used, over 70%, against 50% progress. On a typical fever chart that is red: you look for a fix now, such as a second work planner for the last task, instead of waiting until the buffer is gone.',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'critics',
          title: 'What critics say',
          teach: [
            'Experts disagree about critical chain. Supporters report shorter lead times; critics say tight estimates put people under pressure and that the rules of thumb for buffer size have little evidence behind them.\n\nEven without the full method you can use its heart: one visible buffer and a chart of use against progress. A sharp question in every steering group: “How much buffer is used, and how much of the work is done?”',
          ],
          why: [
            'An estimate you only meet half the time can feel like failing. And a buffer size from a rule of thumb has not been tested, so you can use the idea without blindly following the figures.',
          ],
          simpler: [
            'Think of a diet. The core idea, eat less than you burn, works for many people. But the exact calorie figures from a book are not right for everyone. Use the idea, check the numbers.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “We’ve built in a bit of margin everywhere, so it’ll be fine.”',
      recall: [
        {
          q: 'With everyone’s own reserve the chain was estimated at 32 weeks. Estimated at a duration you meet about half the time, the tasks together are 20 weeks. The project buffer is half of the time removed. How many weeks are the chain and the project buffer together?',
          number: 26,
          tolerance: 0.1,
          unit: 'weeks',
          why: 'Removed: 32 − 20 = 12 weeks; buffer: half of that is 6 weeks. Chain plus buffer: 20 + 6 = 26 weeks, 6 shorter than 32.',
          hint: 'First work out how much time you take out of the tasks; the buffer is half of that.',
        },
        {
          q: 'A side chain joins your critical chain after task 3: a 5-week delivery from the supplier. Where do you place buffer, so the critical chain doesn’t have to wait?',
          options: [
            'At the end of the whole project, with the project buffer',
            'At the end of the side chain, where it joins the critical chain',
            'In the supplier order itself, as extra margin on the five weeks of lead time',
            'In task 4, as extra duration for the task that waits for the delivery',
          ],
          answer: 'At the end of the side chain, where it joins the critical chain',
          why: 'A feeding buffer sits where the side chain joins the critical chain and absorbs delays in the delivery. Extra margin in the order is exactly the hidden reserve you want to avoid, and so is extra duration in task 4, even inside the critical chain.',
        },
        {
          q: 'On the fever chart 30% of the critical chain is done and 60% of the project buffer is used. The team lead says: “Buffers get used up, that’s what they are for.” What is your reaction?',
          options: [
            'They are right: buffer use is normal during execution',
            'The buffer was estimated too large and can be reduced',
            'You top up the buffer from the management reserve and carry on',
            'The buffer is used faster than the work progresses: act now',
          ],
          answer: 'The buffer is used faster than the work progresses: act now',
          why: 'A buffer that runs out faster than the work progresses is the signal. Using buffer is normal, but 60% used at 30% done means you must act now, not when the buffer is empty. The sponsor holds the management reserve, not you, and topping up doesn’t fix the cause.',
        },
        {
          q: 'Two tasks are unrelated in content, but both need the only senior work planner. In the critical path they run in parallel. How does the critical chain treat them?',
          options: [
            'As parallel tasks, the way the critical path shows them',
            'As external tasks, with a feeding buffer where they join the chain',
            'In the same chain, because one specialist can’t do both at once',
            'As two chains, with a project buffer of its own per chain',
          ],
          answer: 'In the same chain, because one specialist can’t do both at once',
          why: 'The critical chain takes shared people and machines into account: tasks that need the same specialist belong in the same chain, even if they are unrelated in content.',
        },
        {
          q: 'A colleague says: “The critical chain is just the critical path under another name.” What is the best counter?',
          options: [
            'The chain also takes shared people and machines into account, and works with one shared buffer',
            'The chain contains the tasks that depend on one another in content',
            'The chain drops the buffers and calculates with the pessimistic estimate',
            'The chain is shorter because it counts the quick tasks',
          ],
          answer: 'The chain also takes shared people and machines into account, and works with one shared buffer',
          why: 'The path looks at dependencies between tasks; the chain adds the limit that a specialist or machine can do only one thing at a time, and pools the reserve.',
        },
        {
          q: 'Which statements about the critical chain are right according to Goldratt? Select all that apply.',
          kind: 'all',
          options: [
            'Tasks without their own reserve are estimated at a duration you meet about half the time',
            'Tasks now get a tight end date on which they are judged',
            'A side chain gets a feeding buffer where it joins the chain',
            'People hand work on directly when it is done',
            'The project buffer is divided over the tasks so that the tasks keep some slack',
          ],
          answers: [
            'Tasks without their own reserve are estimated at a duration you meet about half the time',
            'A side chain gets a feeding buffer where it joins the chain',
            'People hand work on directly when it is done',
          ],
          why: 'Tasks are estimated tightly, the side chain gets a feeding buffer and work is handed on at once. Judging on a task’s own date and dividing the buffer over tasks are exactly what the method removes.',
        },
        {
          q: 'Put the steps for setting up a critical chain with buffers in the right order.',
          kind: 'order',
          items: [
            'Estimate each task at a duration you meet half the time',
            'Add up the reserve that was removed',
            'Put a project buffer at the end of the chain',
            'Place feeding buffers where side chains come in',
          ],
          why: 'First you take the reserve out of the tasks, then you pool it into a project buffer at the end, and after that you protect the places where side chains come in.',
        },
      ],
      situation: {
        scene: 'Grid operator, work preparation project. Every team lead has put their own margin into their tasks, and still every milestone slips. You propose taking the margins out and making one project buffer. The team leads fear they will be judged on tight estimates.',
        ask: 'How do you propose it?',
        model: '“Your margins are justified; I don’t want to take them away but pool them. We estimate tasks at a duration you meet half the time, and we put the reserve together at the end, visible to everyone. Nobody is judged on a task date: when your work is done, you hand it on. In the steering group we show how much buffer is used against how much work is done.”',
        rubric: [
          'Acknowledges that the margins are justified',
          'Promises nobody is judged on a tight task estimate',
          'Makes the buffer and its use visible',
        ],
        pushback: {
          lines: [
            '“If I give up my margin, I get the blame when it goes wrong.”',
            '“The board will see that buffer and cut it at the first round of savings.”',
          ],
          model: '“That’s why we agree up front that being late on one task is not a mistake; it only becomes a conversation when the buffer goes faster than the work. And the buffer sits in the plan with its reason: without it the end date is at best a fifty-fifty bet, and I’ll explain that to the board before anyone starts cutting.”',
          rubric: [
            'Makes an agreement that protects the team leads',
            'Explains the buffer as part of the commitment',
            'Uses buffer use as the trigger for the conversation',
          ],
        },
      },
      sayIt: 'Explain to a team lead in 60 seconds why one shared buffer works better than margin in every task.',
      terms: [
        {
          term: 'Critical chain',
          def: 'The longest chain of dependent work, taking shared people or machines into account (Goldratt, 1997).',
        },
        {
          term: 'Project buffer',
          def: 'Pooled reserve at the end of the critical chain, instead of margin in every task.',
        },
        {
          term: 'Feeding buffer',
          def: 'Reserve where a side chain joins the critical chain, so the critical chain doesn’t have to wait.',
        },
        {
          term: 'Fever chart',
          def: 'Chart of buffer use against progress of the critical chain, with green, amber and red.',
        },
        {
          term: 'Management reserve',
          def: 'Reserve for the unforeseen, managed outside the project manager, often by the sponsor.',
        },
      ],
    },
    {
      id: 'pm.plan.risk',
      gist: 'A usable risk register names a concrete event, an owner and an action with a date, and is reviewed briefly and often.',
      title: 'A risk register that gets used',
      pre: [
        {
          q: 'You are starting a project and want to find risks early. A colleague proposes a pre-mortem. What do you do in such a session?',
          options: [
            'You look back with the team at what went wrong in the previous project',
            'You calculate the budget needed for risks',
            'You imagine the project has failed and write down why',
            'You let the team vote on which risks are the biggest',
          ],
          answer: 'You imagine the project has failed and write down why',
          why: 'In a pre-mortem you assume the project has already failed and write down why; that makes it safe to name things people would not otherwise say. Looking back at a previous project is an evaluation.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'What a risk register holds',
          teach: [
            'A bakery starts a project to reduce downtime, and a lot can go wrong: the data, the people, the money. A risk is something that might happen and would hurt the project. A risk register is the list of them, each with a likelihood (how probable), an impact (how bad), a risk owner and an action with a date.',
            'The risk owner is one person who watches it and acts, not a department. “Data may be poor” is not useful. “The maintenance data before 2023 may be unusable after the move to the new system; owner: Pieter; action: test export in week 1” is.',
          ],
          why: [
            'A list that only says what could go wrong leads to nothing. Only with likelihood, impact, owner and action do you know what matters most and who does something with it tomorrow.',
            'What belongs to a department belongs to nobody: everyone assumes someone else does it. A name and a date make the risk checkable.',
          ],
          simpler: [
            'Think of a sign “careful, slippery floor” without anyone whose job it is to deal with it. The sign only helps when it also says who dries the floor and when.',
            'Think of a housemate who says: “somebody should do the dishes”. Nothing happens. Say: “Pieter, tonight after dinner”, and everyone knows who and when.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'score',
          title: 'Scores and mitigations',
          teach: [
            'Many teams score likelihood and impact from 1 to 5 and multiply, so a risk scores 1 to 25. Treat the score as a way to sort, not as truth: a 12 is not really worse than a 10.\n\nThe action is the mitigation: what you do now to make the risk less likely or less harmful. “Monitor” is not a mitigation. “Test the export in week 1” is.',
          ],
          why: [
            'Likelihood and impact are mostly guesses, so a small difference in score says little. The score helps you order the list; what makes the risk smaller is a concrete action.',
          ],
          simpler: [
            'Think of the judges at figure skating: two skaters with almost the same score say little about who was better. The score sorts roughly; you decide on what you saw.',
          ],
          ask: [
            'r4',
            'r6',
          ],
        },
        {
          id: 'alive',
          title: 'Keeping the list alive',
          teach: [
            'Most registers die after the kick-off, the opening meeting. Keep yours alive: only the top five are discussed in each steering group (the managers who oversee the project), each with its owner saying what happened since.\n\nRisks that came true become issues: problems that are happening now and need handling, not watching. Add new risks as you hear them, often in the coffee machine conversation.',
          ],
          why: [
            'A list without a fixed moment to look at it quietly goes out of date. Discussing only five risks and their owners each time costs little time and keeps the list current.',
          ],
          simpler: [
            'Think of a plant on your desk. Water it a little every week and it lives. Put it in the cupboard after the first day and it is dead before long.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'premortem',
          title: 'The pre-mortem',
          teach: [
            'The pre-mortem, described by Gary Klein in 2007: “Imagine it’s six months from now and this project has failed. Write down, alone, why.” Then collect one reason per person per round.',
            'Because the failure is imagined as fact, people name things they would not say otherwise: the sponsor might leave, the night shift won’t accept it, the IT change isn’t budgeted. Klein cites Mitchell, Russo and Pennington (1989): by Klein’s account, this “prospective hindsight” (looking back from an imagined future) increases the ability to identify the right reasons by 30%.',
          ],
          why: [
            'Anyone asked what might go wrong often gives careful answers, and what is sensitive stays unsaid. A failure stated as fact makes it normal to say what you already thought.',
            'Looking back gives the mind a concrete outcome to explain, and that produces more and sharper reasons than looking ahead at something vague.',
          ],
          simpler: [
            'Think of a friend who asks: “What could go wrong with my new shop?” You say carefully “not much”. If they say: “The shop went bankrupt after a year, why?”, you immediately name the rent, the competitor and the location.',
            'Think of a detective who already knows the crime and reasons backwards. That is easier than predicting what might happen.',
          ],
          example: {
            kind: 'worked',
            text: 'At the kick-off of a downtime project at a bakery, you run a 20-minute pre-mortem with six people. Reasons that come up: “maintenance never had time because of the summer peak” (three people), “operators stopped logging stops after two weeks”, “the new manager cancelled it”. You turn the top ones into register lines.\n\nSummer peak: likelihood high, impact high, owner the maintenance manager, action: plan the analysis before June and reserve 4 hours a week per technician. Logging: owner the shift lead, action: one-tap logging on the line terminal (the screen at the line) by week 3. Each steering group starts with the top five of the register.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'people',
          title: 'Sensitive risks',
          teach: [
            'The people side: some risks are sensitive, like “the plant manager doesn’t really believe in this”. Don’t write that in a register the plant manager reads. Word it as a theme (“sponsorship and visible support”) and discuss the real thing one-on-one with whoever can act on it.',
            'When you don’t know how likely something is, say so and plan a cheap test to find out. A sharp question for each top risk: “What would we see first if this starts to happen?”',
          ],
          why: [
            'If a sensitive point stands literally in a list the person concerned reads, you lose their support. As a theme the risk stays visible without attacking anyone.',
            'A test gives a real answer for little money, while guessing yields a falsely certain figure. The question about the first sign makes a risk detectable before it is big.',
          ],
          simpler: [
            'Think of a colleague who finds your presentation poor. If you put that in the group email, you get a quarrel. You would rather walk over and quietly ask in private what bothers them.',
            'Think of a mountaineer who does not know whether the weather will turn. They send a cheap scout ahead first and watch for the first clouds on the way, not only the storm.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear in projects: “The risk register? Somewhere in the project folder, I think.”',
      recall: [
        {
          q: 'Which line in a risk register is useful?',
          options: [
            '“Data quality may be a problem; owner: the team; action: keep monitoring the data”',
            '“Maintenance data from before 2023 may be unusable; owner: Pieter; test export in week 1”',
            '“There may be resistance on the shop floor; owner: the department; action: communicate about it well”',
            '“IT risks: medium, impact 3, likelihood 4, score 12; owner to follow”',
          ],
          answer: '“Maintenance data from before 2023 may be unusable; owner: Pieter; test export in week 1”',
          why: 'A useful line names a concrete event, an owner with a name and an action with a date. “The team” or “the department” is not an owner, “monitor” and “communicate” are not mitigations, and a score without an event says nothing.',
        },
        {
          q: 'Nobody has looked at your risk register since the kick-off. What is the best way to keep it alive?',
          options: [
            'Rescore the whole list once a quarter and send it round to the steering group',
            'Make it as complete as possible at the start and update it when issues arise',
            'Email the list to the whole team after a steering group',
            'Discuss the top five in the steering group, with the owners speaking',
          ],
          answer: 'Discuss the top five in the steering group, with the owners speaking',
          why: 'A register stays alive when it has a fixed moment: the top five in the steering group, with the owner telling what has happened since. A quarterly round or an email is too far away, and a complete list at the start goes stale.',
        },
        {
          q: 'A risk on your list: the plant manager doesn’t really believe in the project. The plant manager reads the register. What do you do?',
          options: [
            'You write it literally in the register, because a register must be honest',
            'You leave it out of the register and watch it yourself',
            'You list it as a theme and discuss the real point one-on-one',
            'You tell the sponsor, so they convince the plant manager themselves',
          ],
          answer: 'You list it as a theme and discuss the real point one-on-one',
          why: 'Word it as a theme (“sponsorship and visible support”) and discuss the real point one-on-one with whoever can act. Writing it literally costs you their support; leaving it out makes the risk invisible. Having the sponsor persuade them can be part of that conversation, but then the risk is recorded nowhere.',
        },
        {
          q: 'In a pre-mortem you say: “Imagine it’s six months from now and this project has failed. Write down why.” Why does that yield more than asking what could go wrong?',
          options: [
            'Once failure is a fact, people name what they would otherwise keep quiet',
            'Looking back is quicker, so the whole list is done in twenty minutes',
            'The reasons land on the register with likelihood and impact at once',
            'People then mostly name the risks that came true in the previous project',
          ],
          answer: 'Once failure is a fact, people name what they would otherwise keep quiet',
          why: 'Because the failure is imagined as fact, people name things they would not say otherwise, such as a sponsor who might leave; by Klein’s account they name 30% more of the right reasons. Speed is a side issue, likelihood and impact are scored afterwards, and a pre-mortem looks ahead at this project, not back at the previous one.',
        },
        {
          q: 'The risk: the machine data from before 2023 may be unusable. Which actions are good mitigations? Select all that apply.',
          kind: 'all',
          options: [
            'Keep monitoring the data during the project',
            'Do a test export in week 1 and have the result checked',
            'Put the risk in the register and talk about it in the steering group',
            'Arrange a second source, such as the shift leads’ logbooks',
            'A fallback plan with manual logging for the first two weeks',
          ],
          answers: [
            'Do a test export in week 1 and have the result checked',
            'Arrange a second source, such as the shift leads’ logbooks',
            'A fallback plan with manual logging for the first two weeks',
          ],
          why: 'A mitigation does something now to make the risk smaller: testing, a second source, a fallback. “Monitoring” and “communicating” change nothing about the likelihood or the damage.',
        },
        {
          q: 'Match each term to the right explanation.',
          kind: 'match',
          pairs: [
            [
              'Risk owner',
              'One person who watches the risk and acts',
            ],
            [
              'Mitigation',
              'What you do now to make the risk smaller',
            ],
            [
              'Issue',
              'A risk that has come true and is happening now',
            ],
            [
              'Pre-mortem',
              'You imagine the project has failed and write down why',
            ],
          ],
          why: 'The owner is a person, the mitigation an action now, an issue is a risk that came true and the pre-mortem is a session of looking back from an imagined failure.',
        },
        {
          q: 'Risk A scores 12 (likelihood 3, impact 4), risk B scores 10 (likelihood 2, impact 5). How do you handle that difference?',
          options: [
            'You treat the score as a way to sort and discuss both, because 12 is not really worse than 10',
            'Risk B drops off, because the score is lower and so the risk is smaller',
            'You convert the scores to a percentage before you discuss them',
            'You give risk A an owner and leave risk B without an owner',
          ],
          answer: 'You treat the score as a way to sort and discuss both, because 12 is not really worse than 10',
          why: 'Likelihood and impact are estimates, so a difference of two points is noise. Both should get an owner and an action.',
        },
      ],
      situation: {
        scene: 'You’re at the kick-off of a project at a grid operator to speed up work preparation (getting permits, materials and crews ready before a job). The atmosphere is polite. Nobody raises any concerns, but you heard from a planner last week that “this has been tried twice before”.',
        ask: 'How do you surface the real risks?',
        model: 'I’d run a short pre-mortem: “Imagine it’s a year from now and this project failed, just like the earlier two. Write down alone why.” Then collect one reason per person per round. I’d also ask openly: “What happened with the earlier attempts?” and turn the top reasons into risks with an owner and an action.',
        rubric: [
          'Uses a pre-mortem or similar to make it safe to name risks',
          'Asks about the earlier attempts openly',
          'Turns reasons into risks with an owner and an action',
        ],
        pushback: {
          lines: [
            '“Why bring up the old attempts? It just makes people negative before we’ve even started.”',
            '“Those projects failed because of the people back then. This team is different.”',
          ],
          model: '“I don’t want to dwell on it either. But if something stopped it twice, it can stop us too. Give me fifteen minutes in the next session: what went wrong then, and what’s different now? Whatever comes out goes on the risk list with an owner.”',
          rubric: [
            'Acknowledges the worry about negativity',
            'Keeps learning from the earlier attempts on the table',
            'Proposes a short, concrete session with owners for the risks',
          ],
        },
      },
      sayIt: 'Explain to a client team lead in 60 seconds how a pre-mortem works and why it helps.',
      terms: [
        {
          term: 'Risk register',
          def: 'List of risks with likelihood, impact, owner and a dated action.',
        },
        {
          term: 'Risk owner',
          def: 'The one person who watches a risk and makes sure the action happens.',
        },
        {
          term: 'Mitigation',
          def: 'An action taken now to make a risk less likely or less harmful.',
        },
        {
          term: 'Pre-mortem',
          def: 'Imagining the project has failed and writing down why, to find risks early.',
        },
        {
          term: 'Issue',
          def: 'A risk that has happened and now needs handling.',
        },
      ],
    },
    {
      id: 'pm.plan.raci',
      gist: 'A RACI sets for each deliverable who does it, who owns it (exactly one), who gives input and who is told.',
      title: 'Roles and the sponsor',
      pre: [
        {
          q: 'You start an improvement project at a client. Which agreement stays vague most often in such projects?',
          options: [
            'What the sponsor will concretely do',
            'Who does the work on the client side',
            'Which shift lead keeps the schedule',
            'How often the steering group meets',
          ],
          answer: 'What the sponsor will concretely do',
          why: 'The sponsor is often named but seldom spelled out: what they do, how fast they decide and how you reach them. That’s why you write that role down with them.',
        },
      ],
      parts: [
        {
          id: 'letters',
          title: 'The four letters of RACI',
          teach: [
            'At a cable manufacturer you improve the weekly production planning. Who does what, and who decides? RACI is a table of roles per deliverable, with four letters.\n\nResponsible: who does the work. Accountable: who owns the result and says “this is done”, exactly one person. Consulted: who gives input before, in a two-way talk. Informed: who hears after, one way.',
            'Two names under A means nobody is accountable. A table with ten names that are all C means decisions will be slow.',
          ],
          why: [
            'With work that touches several people, each assumes someone else decides whether it is done. Fixed letters per deliverable show who does it, who decides, who thinks along and who is told.',
            'With two owners each can leave the decision to the other. And whoever hears ten people before each decision waits for a round of opinions.',
          ],
          simpler: [
            'Think of a street barbecue. One neighbour grills the meat (does the work), the chair of the residents’ association says “it is sorted” (owner), a few neighbours help think about the menu and the rest get a message.',
            'Think of two captains on one ship: they steer in different directions and nobody feels responsible. And a crew that votes at every turn never reaches the other side.',
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'owner',
          title: 'One owner, from the client',
          teach: [
            'One owner per deliverable, from the client side where possible. You can be responsible for the analysis; the planning manager should be accountable for the new planning process, because they have to run it after you leave.',
            'If the client won’t own any deliverable, you have a project they are watching, not doing. That’s a red flag (a warning sign) worth raising in week one.',
          ],
          why: [
            'Whoever owns the result keeps it running. If the consultant is the owner, the caring stops when they leave and nothing remains.',
            'A client who wants to own nothing leaves the work to you and will not take it over. Saying so in week one leaves time to change it.',
          ],
          simpler: [
            'Think of a babysitter who introduces a new bedtime routine. If the parents do not carry it on themselves, it is gone as soon as the sitter leaves. The routine has to belong to the parents.',
            'Think of a learner who watches every cycling lesson but never gets on the bike. You see it in the very first lesson, and then you can still do something about it.',
          ],
          ask: [
            'r0',
            'r1',
          ],
        },
        {
          id: 'sponsor',
          title: 'Making the sponsor explicit',
          teach: [
            'Make the sponsor’s role explicit: the senior client person who backs the project, decides and removes obstacles. Write it down with them: attends the steering group every four weeks, decides on scope changes within a week, removes obstacles you escalate, and explains to the organisation why this matters.\n\nAsk: “What can I count on you for, and how do I reach you when something is stuck?”',
          ],
          why: [
            'A sponsor who is only “formally” a sponsor is absent when you need them. Concrete tasks with a deadline, promised by themselves, make their role checkable.',
          ],
          simpler: [
            'Think of a neighbour who says “just ask if you need help”. That is kind, but they do not come. Agree “Saturday morning, you hold the ladder”, and they are there.',
          ],
          example: {
            kind: 'worked',
            text: 'Project to improve the weekly production planning at a cable manufacturer. You draft a RACI for four deliverables.\n\nFor “new weekly planning meeting”: R the planner, A the operations manager, C the shift leads and sales, I the plant manager. For “capacity model” (a sheet showing how many hours each machine can make per week): R you, A the planner.\n\nThen you sit for 30 minutes with the sponsor, the plant manager, and agree four things on paper: they chair the steering group every four weeks, decide on scope within a week, open the conversation with sales when you get stuck there, and tell the shift leads at the monthly meeting why this project matters.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'conflict',
          title: 'Bringing conflicts out',
          teach: [
            'The RACI conversation brings out conflicts. Two managers both think they decide about the shift pattern.\n\nDon’t solve it yourself: “I see two names here. Who decides if you disagree?” If they can’t agree, it goes to the sponsor. Better to find this out in week 2 than in week 12.',
          ],
          why: [
            'A disagreement about who decides comes up anyway, only later and costlier, when work is built on it. Choosing yourself takes over the client’s decision and causes resentment.',
          ],
          simpler: [
            'Think of two parents who both think they decide when the child goes to bed. Better that it shows at the kitchen table than in the middle of a quarrel on a Friday evening.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Pitfalls and variants',
          teach: [
            'Typical failures: a RACI made by the consultant alone and never discussed; too many Cs, so every choice waits for a round of opinions; the table filed and forgotten.',
            'Experts argue about variants. Some add S for Support (RASCI); others prefer DACI, with a D for the one Driver and an A for the Approver. The letters matter less than the conversation. A sharp question: “If this goes wrong, whose phone rings?”',
          ],
          why: [
            'A table nobody discussed belongs to nobody and is not used. Only through the conversation do people accept the role written down for them.',
            'Each variant solves a problem of its own, but the aim stays that everyone knows who decides and who gets called when it goes wrong.',
          ],
          simpler: [
            'Think of a fire drill that exists only on paper. If nobody has walked the escape route, nobody knows the way when it really counts. The conversation about it is the drill.',
            'Think of a list of emergency numbers on the fridge. Whether it has one column more or less, what matters is that you know who to call.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “The sponsor? Formally that’s the plant manager, but I haven’t seen him since the kick-off.”',
      recall: [
        {
          q: 'In your RACI the deliverable “capacity model” has two names under A: the planner and the shift lead. What is the problem, and what do you do?',
          options: [
            'No problem: two owners give a back-up',
            'Nobody is really accountable; ask who decides and pick one A',
            'Too many As: move the shift lead to C yourself and keep the planner as A',
            'The As should become R: ownership belongs to whoever does the work',
          ],
          answer: 'Nobody is really accountable; ask who decides and pick one A',
          why: 'Two names under A means nobody is accountable: in a disagreement nobody decides. One A per deliverable, from the client side where possible, and the sponsor if they disagree. Picking the A yourself looks quick, but then you decide what the client must decide.',
        },
        {
          q: 'In your RACI you, the consultant, are accountable for the new planning process. What is the risk of that?',
          options: [
            'The result gets more expensive, because the client pays your hours for longer',
            'The result comes slower, because you decide on the scope',
            'Once you leave, nobody runs and guards the process',
            'The steering group can no longer approve your deliverable',
          ],
          answer: 'Once you leave, nobody runs and guards the process',
          why: 'A client person must be accountable because they have to run it after you leave. Otherwise you have a project the client watches instead of does. Paying for longer may play a part, but the real risk is that the process stops once you leave.',
        },
        {
          q: 'While drawing up the RACI, two managers both turn out to think they decide the shift pattern. What do you do?',
          options: [
            'Decide yourself, as a neutral party with the overview of the project',
            'Note the most senior manager as A and the other as C',
            'Leave both as A and let it sort itself out in practice',
            'Ask who decides if they disagree, and otherwise go to the sponsor',
          ],
          answer: 'Ask who decides if they disagree, and otherwise go to the sponsor',
          why: 'Don’t solve it yourself: ask who decides if they disagree, and let it go to the sponsor if they can’t agree. Better to find out in week 2 than in week 12.',
        },
        {
          kind: 'best',
          q: 'You want to make the sponsor’s role explicit. What is the best way?',
          options: [
            'Write down with them what they do, such as deciding on scope within a week',
            'Invite them to the meetings, so they stay informed about progress',
            'Copy a sponsor’s tasks from the method into the plan and have them read it',
            'Have the team write down what the sponsor should do and then put that to them',
          ],
          answer: 'Write down with them what they do, such as deciding on scope within a week',
          close: 'Have the team write down what the sponsor should do and then put that to them',
          why: 'Concrete tasks with a deadline, written down together with them: then the role is checkable and they have said yes to it themselves. Having the team write down its expectations is good too and wins when you can’t meet them for weeks, but without their own commitment it stays a wish. Having them read a role from the method is generic and asks them to commit to nothing.',
        },
        {
          q: 'Which statements about a RACI are right? Select all that apply.',
          kind: 'all',
          options: [
            'Whoever is under R also decides on the result',
            'A deliverable has one person under A',
            'Whoever is under C gives input beforehand in a conversation',
            'The sponsor does the work on the deliverables, under R',
            'Whoever is under I hears about it afterwards',
          ],
          answers: [
            'A deliverable has one person under A',
            'Whoever is under C gives input beforehand in a conversation',
            'Whoever is under I hears about it afterwards',
          ],
          why: 'A is exactly one owner, C thinks along beforehand and I hears about it afterwards. R does the work, but the decision on the result lies with A.',
        },
        {
          q: 'Match each letter to what that person does.',
          kind: 'match',
          pairs: [
            [
              'R',
              'Does the work',
            ],
            [
              'A',
              'Owns the result and says “this is done”',
            ],
            [
              'C',
              'Gives input beforehand, in conversation',
            ],
            [
              'I',
              'Hears about it afterwards',
            ],
          ],
          why: 'R stands for Responsible, A for Accountable, C for Consulted and I for Informed.',
        },
        {
          q: 'In your RACI, nine people are under C for one deliverable. What is the likely consequence?',
          options: [
            'Every choice waits for a round of opinions, so decisions become slow',
            'Nobody owns the result, because Cs count as As',
            'The sponsor now has to make the result themselves',
            'The result is finished sooner, because more people think along',
          ],
          answer: 'Every choice waits for a round of opinions, so decisions become slow',
          why: 'Cs give input beforehand in a conversation. With nine Cs you must hear nine people before you can decide.',
        },
      ],
      situation: {
        scene: 'You’re starting a project at a grid operator. The sponsor, a regional director, says at the kick-off: “I fully support this. Just let me know if you need anything.” Then he leaves.',
        ask: 'What do you do in the next week?',
        model: 'Book 30 minutes with him. “Thanks for your support. To make it concrete: can I count on you to chair the steering group every four weeks, decide on scope changes within a week, and help when we get stuck with another department? And how do I reach you quickly when something is blocked?” Then send a short summary of what we agreed.',
        rubric: [
          'Follows up quickly instead of accepting general support',
          'Proposes concrete sponsor tasks',
          'Confirms the agreement in writing',
        ],
        pushback: {
          lines: [
            '“I told you, I support it. I don’t need to be in every meeting. That’s what I hired you for.”',
            '“A monthly steering group? My diary is full until March. Just send me an update now and then.”',
          ],
          model: '“I appreciate the trust, and you don’t need to be in every meeting. I need you for three decisions this quarter, and the teams need to see you behind it. Thirty minutes every four weeks is enough. Shall I ask your assistant for the first slot now?”',
          rubric: [
            'Acknowledges his trust and his full diary',
            'Makes concrete what the sponsor role needs',
            'Proposes a small, fixed slot and books it',
          ],
        },
      },
      sayIt: 'Explain to a new project member in 60 seconds what RACI means and why only one person can be accountable.',
      terms: [
        {
          term: 'RACI',
          def: 'Responsible, Accountable, Consulted, Informed: roles per deliverable.',
        },
        {
          term: 'Responsible',
          def: 'The person or people who do the work on a deliverable.',
        },
        {
          term: 'Accountable',
          def: 'The one person who owns the result and says it is done.',
        },
        {
          term: 'Consulted',
          def: 'People asked for input before a decision, in a two-way conversation.',
        },
        {
          term: 'Informed',
          def: 'People told about the result afterwards, one way.',
        },
        {
          term: 'Sponsor',
          def: 'The senior client person who backs the project, decides and removes obstacles.',
        },
      ],
    },
    {
      id: 'pm.plan.capacity',
      gist: 'Plan with the hours people really have free, not their contract; solve overload by leveling, even if the end date moves later.',
      title: 'Planning people and capacity',
      pre: [
        {
          q: 'A shift lead is on your project “for 100%”, but also runs their normal shift. How many project hours a week do you plan with?',
          options: [
            '40 hours, because that is what was agreed',
            'What they really have free: often 4 to 8 hours',
            '20 hours, half of their week, as a fair compromise',
            'As many as the project needs that week',
          ],
          answer: 'What they really have free: often 4 to 8 hours',
          why: 'Availability is rarely 40 hours: after meetings, breakdowns and normal work often 4 to 8 hours are left. Ask them and plan with that number.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'An unworkable plan',
          teach: [
            'A schedule whose dependencies are right can still be impossible, because the same people are in too many places at once. At clients that is the rule rather than the exception: the maintenance engineer, the planner and the shift leader work on your project next to their normal jobs.\n\nSo next to the timeline you also look at the load per person or role, week by week.',
          ],
          why: [
            'The order of tasks says nothing about who carries them out. If one person has two tasks in the same week, they cannot do both and something slips.',
          ],
          simpler: [
            'Think of a cleaning crew with one worker who has to work in two buildings at once. Each building has its own schedule that works, but the worker can only be in one place.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'histogram',
          title: 'The resource histogram',
          teach: [
            'A resource histogram is a bar chart with the planned hours of a person or role per week, with a line for what they have available. Bars above the line are overallocation: more work planned than there are hours.',
            'Availability is rarely 40 hours a week. After meetings, breakdowns and normal work a shift leader often has only 4 to 8 hours left for the project. Ask, and plan with that number.',
          ],
          why: [
            'A bar above the line shows at a glance in which week someone has too much. Without that picture you only notice once the work is delayed.',
            'The contract says how many hours someone works, not how many they have free for your project. If you plan on the full week, you plan hours that do not exist.',
          ],
          simpler: [
            'Think of a bucket under a tap with a line for “full”. If the water rises above the line, the bucket overflows. The histogram is that line for someone’s week.',
            'Think of an “unlimited” internet subscription that slows down in practice. What is on paper is not what you really get; ask what is actually left.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'leveling',
          title: 'Leveling and smoothing',
          teach: [
            'Resource leveling moves tasks until nobody is overloaded, even if the end date gets later. The critical path, the longest chain of dependent work that sets the end date, can change: a task that has to wait for the same engineer suddenly becomes critical.',
            'Resource smoothing is gentler: you only move within the float (how far a task may move without the end date moving), so peaks flatten without changing the end date. If that doesn’t work, you have to choose: finish later, more people, or less work.',
          ],
          why: [
            'Whoever is overloaded cannot do two things at once. Moving until there is room solves that, but the work that comes after the moved task moves along.',
            'Float is time a task may slip without delaying anything. Stay within it and the end date does not change; without float each shift costs time, people or content.',
          ],
          simpler: [
            'Think of a busy diary. You move an appointment to a quieter day: that works if there is no deadline. If everything must be finished by Friday, only choosing remains: later, help or less.',
            'Think of spreading a chore over several evenings instead of one. The first evening is less busy, but the chore is still done on time as long as you have room.',
          ],
          example: {
            kind: 'faded',
            text: 'At a metalworking company the maintenance engineer has 8 hours a week for your project. Planned: a SMED video analysis (filming a changeover and taking it apart step by step), 16 hours, spread over weeks 3 and 4; and a breakdown analysis of 12 hours in week 4, with 2 weeks of total float. The histogram shows week 3: 8 hours, week 4: 20 hours.',
            ask: 'How do you solve the overallocation without moving the end date?',
            reveal: 'Week 4 is 20 − 8 = 12 hours over. The breakdown analysis has 2 weeks of float, so with resource smoothing you move it to weeks 5 and 6, 6 hours a week. Then week 4 is 8 hours, weeks 5 and 6 are 6 hours each: nobody above 8, same end date.\n\nYou confirm it with their manager, because in those weeks they really have to be free.',
          },
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'scarce',
          title: 'Scarce specialists',
          teach: [
            'Watch scarce specialists. One PLC programmer (who programs the machine controls) or one data analyst across three projects often sets the lead time of all three. Switching also costs time: Gerald Weinberg (1992) estimated, as a rule of thumb, that someone on two projects loses about 20% to switching.',
            'Plan such people in blocks, and agree with their manager when they are yours.',
          ],
          why: [
            'What everyone needs but nobody else can do becomes the queue for all projects. And switching between projects costs time in which nothing gets finished.',
            'A continuous block lets someone keep working without switching, and only the line manager can really say what is left undone in those weeks.',
          ],
          simpler: [
            'Think of a supply teacher who is at a different school every day. Each time they travel and read in, time is lost, and all the schools wait for them. Better a whole week at one school.',
            'Think of a librarian who gladly helps at another branch for a week. It is the director who decides whether their own desk can stay closed that week.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'enough',
          title: 'How precise must it be?',
          teach: [
            'Experts disagree on how precise this needs to be. Hours per person per week feels precise, but is often false certainty; a rough check per role per month also catches the big clashes.',
            'You make the real agreement with the line manager, not only with the employee, who says yes too easily. A sharp question: “What does that person leave undone in the weeks they work on the project?”',
          ],
          why: [
            'Estimates of hours per week are themselves uncertain, so the figure looks more accurate than it is. A rough check only looks for the big clashes and takes much less effort.',
            'An employee wants to help and says yes. What they leave undone for it is decided by their manager, so only there can you agree that the time is really free.',
          ],
          simpler: [
            'Think of buying a rug: measuring to the centimetre is overkill; a rough size shows whether it fits the room. That catches the big mistakes.',
            'Think of a choir member who promises to join a performance. Whether they really can depends on their employer, so ask there whether they get time off.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “Kees will just do it. Kees just does everything.”',
      recall: [
        {
          q: 'A planner works 40 hours a week: 30 go to their normal planning work and 4 to meetings. In week 7, 15 hours of project tasks are under their name. How many hours are they overloaded in week 7?',
          number: 9,
          tolerance: 0.1,
          unit: 'hours',
          why: 'Available for the project: 40 − 30 − 4 = 6 hours. Planned is 15 hours, so 15 − 6 = 9 hours too many.',
          hint: 'First subtract what they already spend on normal work and meetings.',
        },
        {
          q: 'The histogram shows the engineer has twelve hours too many in week 4. The end date may not move, and the overloaded task has 2 weeks of float. Which approach do you choose?',
          options: [
            'Resource leveling: move the task until nobody is overloaded, even if the end moves',
            'Add an extra engineer and split the task between them',
            'Resource smoothing: move the task within its float to weeks 5 and 6',
            'Agree overtime in week 4 with the engineer directly',
          ],
          answer: 'Resource smoothing: move the task within its float to weeks 5 and 6',
          why: 'Smoothing moves within the float, so the peaks flatten without changing the end date. Leveling may move the end, which is ruled out here; extra people cost money and learning time. Agreeing overtime with the engineer directly bypasses their line manager and doesn’t fix the peak in the plan.',
        },
        {
          q: 'An engineer of 40 hours a week works on two projects. With Weinberg’s rule of thumb of about 20% lost to switching: how many hours a week are left for real work?',
          options: [
            '32 hours',
            '20 hours',
            '8 hours',
            '16 hours',
          ],
          answer: '32 hours',
          why: '20% of 40 hours goes to switching: 40 − 8 = 32 hours. You then still have to split that over two projects.',
        },
        {
          q: 'You need a scarce PLC programmer for six weeks and they say yes straight away. With whom do you make the real agreement about their time?',
          options: [
            'With the specialist directly, because they know best what they can handle',
            'With the sponsor, because the sponsor holds the budget for the project',
            'With HR, because they handle their hours and contract',
            'With their line manager, who decides what is left undone',
          ],
          answer: 'With their line manager, who decides what is left undone',
          why: 'The employee says yes too easily; the line manager decides what is left undone in those weeks. Without their agreement the arrangement is worth nothing.',
        },
        {
          q: 'Which statements about resource leveling and smoothing are right? Select all that apply.',
          kind: 'all',
          options: [
            'Smoothing moves tasks within their float',
            'Leveling leaves the critical path as it is',
            'Leveling can make the end date later',
            'A task that waits for the same engineer can become critical',
            'Smoothing usually solves an overload when there is no float',
          ],
          answers: [
            'Smoothing moves tasks within their float',
            'Leveling can make the end date later',
            'A task that waits for the same engineer can become critical',
          ],
          why: 'Smoothing stays within the float; leveling moves until nobody is overloaded and so can change the end date and the critical path. Without float, smoothing solves nothing.',
        },
        {
          q: 'Match each term to the right explanation.',
          kind: 'match',
          pairs: [
            [
              'Resource histogram',
              'Bar chart with the planned hours of a person or role per week',
            ],
            [
              'Overallocation',
              'More work planned than there are hours available',
            ],
            [
              'Availability',
              'The hours someone can really spend on the project',
            ],
            [
              'Resource leveling',
              'Moving tasks until nobody is overloaded, even if the end comes later',
            ],
          ],
          why: 'The histogram shows the load, overallocation is the shortage of hours, availability is what is really left, and leveling is the solution by moving tasks.',
        },
        {
          q: 'Your schedule is right on dependencies, but the execution still gets stuck. What is the most likely cause?',
          options: [
            'The same people are in too many places at once in the same weeks',
            'The tasks are estimated too short, so the buffer is gone',
            'The critical path is not drawn in the schedule',
            'The sponsor has not confirmed the end date',
          ],
          answer: 'The same people are in too many places at once in the same weeks',
          why: 'Dependencies say nothing about who does the work. If one person has too many tasks in the same week, it cannot all be done, however good the order.',
        },
      ],
      situation: {
        scene: 'Metalworking company. The only PLC programmer, Ahmed, is on your cell project, a machine rebuild and the breakdown service. Your schedule assumes he works 24 hours on the cell in each of weeks 5 and 6. His manager, the technical manager, says: “Ahmed will sort it out.”',
        ask: 'What do you do?',
        model: '“I don’t want to put Ahmed in a bind. According to my histogram he is on more than 50 hours across three projects in weeks 5 and 6. Can we choose together which weeks he is on the cell, and what moves in the rebuild? If that’s not possible, I’ll plan the cell programming after the rebuild and our trial production moves two weeks; I’ll report that to the sponsor.”',
        rubric: [
          'Shows the overallocation with a number',
          'Makes the agreement with the line manager, not with Ahmed alone',
          'Names the consequence for the schedule if it can’t be done',
        ],
        pushback: {
          lines: [
            '“Ahmed has always found the time. You’re making it more complicated than it is.”',
            '“If I free him up in blocks for you, the breakdown service grinds to a halt.”',
          ],
          model: '“He has always found the time, and you can see that in his overtime and in the projects that slip. I’m not asking for whole weeks: two fixed days a week, and breakdowns come first. Then we both know where we stand, and Ahmed doesn’t have to choose whom to let down.”',
          rubric: [
            'Names the hidden cost of “he’ll sort it out”',
            'Proposes a practical middle way',
            'Protects the specialist from conflicting demands',
          ],
        },
      },
      sayIt: 'Explain to a technical manager in 60 seconds what a resource histogram shows and why you plan with available hours.',
      terms: [
        {
          term: 'Resource histogram',
          def: 'Bar chart with the planned hours of a person or role per week, with a line for availability.',
        },
        {
          term: 'Overallocation',
          def: 'More work planned for someone than they have available in that period.',
        },
        {
          term: 'Availability',
          def: 'The hours someone can really spend on the project after meetings, breakdowns and normal work.',
        },
        {
          term: 'Resource leveling',
          def: 'Moving tasks until nobody is overloaded, even if the end date gets later.',
        },
        {
          term: 'Resource smoothing',
          def: 'Moving tasks only within their float to flatten peaks, without changing the end date.',
        },
      ],
    },
    {
      id: 'pm.plan.riskvalue',
      gist: 'Put risks in money: expected value is probability times impact, and the reserve for known risks is kept apart from the one for the unforeseen.',
      title: 'Risks in money and reserves',
      pre: [
        {
          q: 'You express a risk in money: a 25% chance of €40,000 damage. Which expected value goes with this risk?',
          options: [
            '€4,000',
            '€15,000',
            '€10,000',
            '€25,000',
          ],
          answer: '€10,000',
          why: 'Expected value is probability times impact: 0.25 × 40,000 = €10,000. You don’t really lose that amount; it is a measure to compare risks and to size a reserve.',
        },
      ],
      parts: [
        {
          id: 'emv',
          title: 'Expected value in money',
          teach: [
            'A score from 1 to 5 does not say how much money to set aside. So you express the impact in money or time. The expected monetary value (EMV) is probability times impact: a 20% chance of €50,000 damage is an expected monetary value of €10,000.\n\nYou don’t really lose that amount: the risk happens or it doesn’t. It is a measure to compare risks and to size a reserve.',
          ],
          why: [
            'A small chance of a large amount can weigh as much as a large chance of a small amount. By putting both in money, you can lay them side by side.',
          ],
          simpler: [
            'Think of a ticket with a small chance of a big prize. You never get exactly the average value, but in the long run that is what the ticket is worth. That is how you compare a small chance of a lot with a big chance of a little.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'respons',
          title: 'Five responses to threats',
          teach: [
            'For each risk you choose a risk response. For threats, PMI’s PMBOK Guide (6th edition, 2017) names five: avoid (change the plan so the risk disappears), transfer (for example through a contract or insurance), mitigate, accept and escalate.',
            'To escalate means the risk is outside your authority and goes to the sponsor or the programme, because only they can do something about it.',
          ],
          why: [
            'Each response works at a different point: removing the chance, putting the damage with someone else, making the chance or damage smaller, or bearing it. Which fits depends on what you can influence.',
            'What is outside your authority you cannot solve. Only someone with power can do something about it, so the risk has to land there.',
          ],
          simpler: [
            'Think of the chance your bike gets stolen. You can stop leaving it outside (avoid), take insurance (transfer), buy a better lock (mitigate), or carry the risk (accept).',
            'Think of a leaking shared gutter. You cannot repair it; only the owners’ association can. You report it there: that is escalating.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'positive',
          title: 'Positive risks',
          teach: [
            'An opportunity is an uncertainty that could help the project: the supplier may deliver early, a second line could piggyback. PMBOK gives it its own responses: escalate, exploit, share, enhance and accept.',
            'If you only discuss threats, you miss half. In the risk session also ask: “What could unexpectedly go our way, and how do we make that more likely?”',
          ],
          why: [
            'A windfall is only used if someone sees it and does something with it. Without attention it passes by unnoticed.',
            'The question about what might go our way forces the team to examine that side too, which is quickly forgotten when asking “what might go wrong”.',
          ],
          simpler: [
            'Think of a shopkeeper who only watches for stock shortages and does not notice a hot summer coming for which they could order more ice cream. Whoever only watches for danger misses the chance.',
            'Think of a captain who watches not only for sandbanks but also for a favourable wind. Whoever looks for a good wind on purpose sails faster than whoever lets it pass.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'reserve',
          title: 'The contingency reserve',
          teach: [
            'The contingency reserve is time or money for known risks you accept. A common way to size it: add up the expected monetary values of the accepted risks.',
            'The contingency reserve belongs to the project. Besides it there is the management reserve: a separate amount for unknown risks that the sponsor manages. Keep them apart, or nobody knows any more what the margin was for.',
          ],
          why: [
            'For a risk you know, you can estimate probability and impact and so set an amount. For what you do not know, that is impossible, so that reserve belongs elsewhere.',
            'If everything runs through one pot, the margin is quietly used up for anything. Separate pots show which kind of setback cost the money.',
          ],
          simpler: [
            'Think of a household budget: one pot for known costs like an annual car check, and a separate pot for what nobody can predict. By giving each its own purpose you know where the money went.',
            'Think of a hospital ward with a small petty-cash fund for small costs, while the board keeps a separate emergency fund for a major failure. Keeping them apart shows which kind of setback cost the money.',
          ],
          example: {
            kind: 'faded',
            text: 'At a dairy plant you accept three risks in your SMED project. The supplier of quick-release clamps (clamps for swapping a format part quickly) delivers late: 30% chance, €20,000 extra cost. The night shift drops out and you must retrain: 10% chance, €40,000. A breakdown during the trial week: 50% chance, €8,000.',
            ask: 'How large is the contingency reserve based on the expected monetary values, and which risk would you rather mitigate or transfer than accept?',
            reveal: '0.3 × 20,000 = €6,000; 0.1 × 40,000 = €4,000; 0.5 × 8,000 = €4,000; together a €14,000 contingency reserve.\n\nThe night shift has the lowest probability but the highest impact, and is cheap to mitigate: involve two night-shift operators in the design. The supplier you can transfer or mitigate: a penalty clause, or a second supplier on standby.',
          },
          ask: [
            'r2',
            'r3',
            'r5',
          ],
        },
        {
          id: 'enough',
          title: 'How far do you calculate?',
          teach: [
            'Experts disagree on how far to calculate. Probabilities and impacts are often guesses, and a precise EMV suggests false certainty. On large projects cost and schedule are run together in a simulation.',
            'A workable middle way: express only the top five in money and keep the rest qualitative. A sharp question for the sponsor: “How much risk in euros are you willing to carry before you want to hear about it?”',
          ],
          why: [
            'A figure with two decimals suggests more certainty than a guess can give. So it only pays to calculate where the money really matters.',
            'A limit in euros from the sponsor gives you a rule: above that amount you report it, below it you decide yourself.',
          ],
          simpler: [
            'Think of a garden centre planning its stock: it counts the expensive trees exactly and rounds the seeds. Precision pays only where the money really matters.',
            'Think of a smoke alarm: it only goes off above a set smoke level. With no threshold it beeps at every slice of toast; with one you know a beep matters.',
          ],
          ask: [
            'r7',
          ],
        },
      ],
      said: 'What you hear in projects: “We’ve mapped the risks, everything is amber.” What does amber cost?',
      recall: [
        {
          q: 'The supplier has a 40% chance of being late; that would cost €15,000 extra. How many euros is the expected monetary value of this risk?',
          number: 6000,
          tolerance: 1,
          unit: '€',
          why: 'Probability times impact: 0.4 × 15,000 = €6,000.',
          hint: 'Multiply the probability by the amount if it happens.',
        },
        {
          q: 'You manage the risk register of a roll-out project at a grid operator. Which of these four risks do you escalate to the sponsor?',
          options: [
            'Access that only comes after a board decision of the client, which you can’t influence',
            'A supplier who may be a week late, covered by a second supplier kept in reserve',
            'A team member who is often ill, which you discuss with their manager and solve together',
            'The risk with the highest score on the list, whoever can act on it',
          ],
          answer: 'Access that only comes after a board decision of the client, which you can’t influence',
          why: 'You escalate a risk outside your authority, where only the sponsor or the programme can act. You can manage the other risks yourself; a high score alone is no reason to escalate.',
        },
        {
          q: 'You accept three risks: 30% chance of €20,000 extra cost, 10% chance of €25,000 and 50% chance of €5,000. How large do you make the contingency reserve based on the expected values?',
          options: [
            '€11,000',
            '€50,000',
            '€5,500',
            '€25,000',
          ],
          answer: '€11,000',
          why: '0.3 × 20,000 = 6,000; 0.1 × 25,000 = 2,500; 0.5 × 5,000 = 2,500; together €11,000. Adding the amounts without their probability (50,000) overstates the reserve.',
        },
        {
          q: 'The sponsor asks: “Can I use the project’s contingency reserve for unexpected costs we don’t know about yet?” What do you say?',
          options: [
            'Yes: the contingency reserve is one pot for the whole project, whether the risk is known or not',
            'Yes, provided you record the use of the reserve afterwards',
            'No: the contingency reserve is for unknown risks, the management reserve for known ones',
            'No: it covers known risks; the unforeseen is the sponsor’s management reserve',
          ],
          answer: 'No: it covers known risks; the unforeseen is the sponsor’s management reserve',
          why: 'The contingency reserve is for known, accepted risks and belongs to the project; the unforeseen falls under the management reserve, which the sponsor holds. Keep them apart, or nobody knows what the margin was for.',
        },
        {
          q: 'Match each response to the situation it fits.',
          kind: 'match',
          pairs: [
            [
              'Avoid',
              'You change the plan so the risk disappears',
            ],
            [
              'Transfer',
              'A penalty clause in the contract with the supplier',
            ],
            [
              'Mitigate',
              'Two night-shift operators think along in the design',
            ],
            [
              'Escalate',
              'Access depends on a board decision of the client',
            ],
          ],
          why: 'Avoiding removes the risk from the plan, transferring puts it with someone else through a contract, mitigating makes it smaller and escalating is for what only the sponsor or the programme can solve.',
        },
        {
          q: 'Which statements about the contingency reserve are right? Select all that apply.',
          kind: 'all',
          options: [
            'The contingency reserve is for known risks you accept',
            'The management reserve is managed by the project manager',
            'You size the reserve by adding up expected values',
            'The contingency reserve is part of the project',
            'The reserve for unknown and for known risks go into one pot',
          ],
          answers: [
            'The contingency reserve is for known risks you accept',
            'You size the reserve by adding up expected values',
            'The contingency reserve is part of the project',
          ],
          why: 'The contingency reserve is for known, accepted risks, follows from the sum of the expected values and belongs to the project. The sponsor manages the management reserve, and you keep the two apart.',
        },
        {
          q: 'In the risk session someone mentions that the supplier may deliver a week early. What is the best reaction?',
          options: [
            'Write it down as a positive risk and ask how to make that chance bigger',
            'Leave it for now, because the supplier has not confirmed a date',
            'Note it as a threat to the night-shift schedule',
            'Discuss it once the supplier really delivers early',
          ],
          answer: 'Write it down as a positive risk and ask how to make that chance bigger',
          why: 'A positive risk is an uncertainty that could help the project. You give it a response, such as exploit or enhance, instead of leaving it to chance.',
        },
        {
          q: 'For a large project the sponsor asks for a precise EMV on every risk. What is a workable middle way?',
          options: [
            'Express only the top five in money and keep the rest qualitative',
            'Calculate all risks to the euro, otherwise the list is not usable',
            'Express no risk in money, because the probabilities are guesses',
            'Remove any risk with a score under 10 from the list',
          ],
          answer: 'Express only the top five in money and keep the rest qualitative',
          why: 'Probabilities and impacts are often guesses, so a precise EMV suggests false certainty. Calculating where the money really matters keeps the work limited and the picture honest.',
        },
      ],
      situation: {
        scene: 'Dairy plant, steering group. Your risk register is full of amber boxes. The finance director asks: “What does this mean in money? Should I set something aside?” The plant manager wants no reserve: “It’ll just get used up.”',
        ask: 'What do you say?',
        model: '“I’ve put the three risks we accept in money: together an expected monetary value of about €14,000. One we can mitigate cheaply by involving the night shift early; then about €10,000 is left. I propose setting that aside as a contingency reserve, with a trigger per risk: the signal on which we may use it. Whatever isn’t needed goes back. The team doesn’t touch it on its own.”',
        rubric: [
          'Translates risks into an amount',
          'Mitigates first where that is cheap',
          'Makes the reserve controllable with triggers and a return rule',
        ],
        pushback: {
          lines: [
            '“You just make those percentages up, don’t you? Then I can shout a number too.”',
            '“A reserve is just hidden budget. We don’t do that here.”',
          ],
          model: '“The percentages are estimates by the people who know the work, and I’ll show how they were reached. Even if they are only half right, you see which risk is worth the most money. And the reserve is precisely not hidden: it sits apart, with per risk when it may be used, and you see every month what is left.”',
          rubric: [
            'Admits probabilities are estimates and explains where they come from',
            'Shows the ranking helps even with uncertain numbers',
            'Makes the reserve open instead of hidden',
          ],
        },
      },
      sayIt: 'Explain to a finance director in 60 seconds how you size a contingency reserve with the expected monetary value.',
      terms: [
        {
          term: 'Expected monetary value',
          def: 'Probability times impact of a risk, in money or time (EMV); a measure for comparing risks.',
        },
        {
          term: 'Risk response',
          def: 'The chosen approach to a risk; for threats: avoid, transfer, mitigate, accept or escalate.',
        },
        {
          term: 'Escalate',
          def: 'To hand a risk to the sponsor or the programme because it is outside your authority.',
        },
        {
          term: 'Opportunity',
          def: 'An uncertainty that could help the project, with its own responses: escalate, exploit, share, enhance, accept.',
        },
        {
          term: 'Contingency reserve',
          def: 'Time or money for known, accepted risks, often the sum of their expected monetary values.',
        },
      ],
    },
  ],
};
