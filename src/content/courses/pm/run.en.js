// pm.run (English): run, 4 topics × 4 levels: steering and reporting, scope and change control, team and meetings, issues and escalation.
export default {
  lessons: [
    {
      id: 'pm.run.status',
      gist: 'Agree up front what the colours mean; red is not a failure but a request for a decision, and bad news is reported early.',
      title: 'Honest status',
      pre: [
        {
          q: 'By the agreed definitions a milestone is three weeks late, and the team expects to catch up with its own actions. Which status do you report?',
          options: ['Green, because the project’s end date has not been missed yet', 'Amber, because there is a risk but the team can recover on its own', 'Red, because a milestone that slips three weeks needs the steering group', 'Green, until the team is sure the actions will not work'],
          answer: 'Amber, because there is a risk but the team can recover on its own',
          why: 'Amber: there is a risk, but the team can recover with its own actions. Red is for what cannot be done without the steering group stepping in. Leaving it green hides the risk.',
        },
      ],
      parts: [
        {
          id: 'colours',
          title: 'What the colours mean',
          teach: [
            'Three people all report “green”. One means everything is running, another that they are not worried, the third that it is not bad yet. Most projects report a RAG status: red, amber or green. It only works if you agree at the start what each colour means.',
            'A workable agreement. Green: on track for the next milestone, a dated checkpoint such as “pilot starts”, without extra help. Amber: at risk, but the team can recover with its own actions. Red: will miss unless the steering group acts. The steering group is the meeting of managers who decide about the project.\n\nSo red is not a failure but a request for a decision.',
          ],
          why: [
            'A colour without an agreement is an opinion: everyone puts their own threshold in it. With a fixed definition, two reports from two people say the same thing.',
            'A status helps only if it tells the reader what to do. Defining each colour by who must act makes it an instruction: nobody, the team, the steering group. So red asks for help instead of judging the team.',
          ],
          simpler: [
            'Think of a traffic light nobody has explained. One driver stops at amber, another speeds up. Only with an agreed rule does the same colour mean the same to everyone.',
            'Think of a smoke alarm, a fire extinguisher and the fire brigade. A small fire you put out yourself, a big one you call the brigade for. Calling is no shame: the fire is simply bigger than you can handle.',
          ],
          pictures: [
            {
              id: 'pm.run.status.rag',
              alt: 'Table of the three RAG colours and what each means: green on track, amber at risk but recoverable by the team, red will miss unless the steering group acts.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'melon',
          title: 'Report bad news early',
          teach: [
            'The watermelon project: green outside, red inside. The reports stay green until two weeks before the deadline and then jump to red. People hope to catch up and fear the messenger will take the blame. That reluctance to pass on bad news is called the MUM effect, from “keep mum”: stay silent.',
            'The price of reporting late is that the options are gone. Report red with five months to go and the sponsor, the manager who pays for the project and decides about it, can still arrange extra people or time. Two weeks before the deadline that is no longer possible. Bad news early is cheap; bad news late is expensive.',
          ],
          why: [
            'Whoever reports bad news pays for it at once with discomfort, while the benefit of reporting early only comes later. So people put it off and hope it sorts itself out.',
            'A solution needs time, money and people, and those are mostly available at the start. Every week that passes an option falls away, because the deadline comes closer.',
          ],
          simpler: [
            'Think of a flat tyre you ignore for a week because you hope it passes and nobody wants to be the one to say it. From outside the car looks fine, while inside the tyre gets flatter.',
            'Think of cancelling a hotel booking. A month ahead you get your money back and can still rebook. On the day itself the room is gone, and every choice has gone with it.',
          ],
          ask: ['r1'],
        },
        {
          id: 'news',
          title: 'Bad news in four parts',
          teach: [
            'Bring bad news in four parts, in this order: what happened, what it means for the milestone, what you propose and what you need from the other person. Leave out who caused it: that turns it into a blame conversation.',
            'For example: “The system access is six weeks late. That moves the pilot from week 8 to week 12. I propose we start the pilot on paper in week 8. I need your OK and a call from you to the IT manager.” That last part is an escalation: taking a problem to someone who can decide or help, with a proposal attached.',
          ],
          why: [
            'The listener has to be able to choose quickly. First the fact and the consequence, then a proposal and a request: that way they need to work nothing out themselves and can say yes or no at once.',
            'A problem alone leaves the listener to invent the answer. A proposal with a concrete request gives them something to say yes or no to, and deciding takes less effort than designing.',
          ],
          simpler: [
            'Think of a message to your doctor: I have had a fever since yesterday, I fear it is my lungs, I would like an appointment. It says what is wrong, what it means and what you want. The doctor need not ask anything back.',
            'Think of a child who says: my bike is broken. The parent can do nothing. If the child says: the chain is off, can you help me put it back, the parent knows exactly what is being asked.',
          ],
          example: {
            kind: 'worked',
            text: 'Week 6 of a project at a grid operator. The pilot needs system access, which IT promised for week 5. It’s not there and IT now says week 11.\n\nYour team lead wants to report amber. You check the definitions: the team cannot fix IT itself, and the pilot slips four weeks unless someone acts. That’s red.\n\nYou first tell the team lead and the IT contact what you will report. In the steering group: “Red on the pilot. Access is six weeks late, which moves the pilot from week 8 to week 12. Proposal: start on paper in week 8 with two planners. I need your OK, and a call from you to the IT manager about the date.” The sponsor agrees and calls the same afternoon.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'people',
          title: 'When they want green kept',
          teach: [
            'Client team members may ask you to “keep it green for now”. Do not argue about it in the corridor. Say: “I get it, nobody likes red. But if we say it now, the sponsor can still help. In six weeks, they can’t.”\n\nAlways tell the owner of the work first, before the sponsor hears it.',
            'Report a forecast, not only progress: where will we land at the end, given what we know today? “70% of the tasks done” says little; “the savings will come out at 180,000 euro, not 300,000” says a lot.\n\nAsk the sharp question in every review: “What would have to happen for this to turn red?” If nobody can say, the green means nothing.',
          ],
          why: [
            'People ask for green out of fear of the reaction, not out of ill will. If you acknowledge that fear and show what reporting early gives them, the trade-off changes for them.',
            'A percentage of finished tasks says how much is done, not whether the goal will be reached. A forecast calculates through to the end, and only that shows the outcome drifting.',
          ],
          simpler: [
            'Think of a friend who begs you not to tell their partner about a parking fine. Say kindly that you understand, but that paying today is cheap and the fine only grows, and they see it is in their own interest. A blunt no makes them clam up.',
            'Think of a marathon runner who says they have already run fifteen kilometres. That is progress. The coach asks: what time will you finish if you hold this pace? That is the forecast, and it says whether you reach the finish.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “Let’s keep it amber for now. If we say red, the director will be all over us.”',
      recall: [
        {
          q: 'What does red mean in a status with agreed definitions?',
          options: ['The project has failed and has to be stopped', 'Someone has made a mistake and has to explain it', 'The team is behind, but will catch up with its own actions', 'We will miss the milestone unless the steering group acts'],
          answer: 'We will miss the milestone unless the steering group acts',
          why: 'Red is a request for a decision or help from the steering group. The team catching up by itself is amber; failure or blame are judgements the colour does not make.',
        },
        {
          q: 'A project was reported green for five months and jumps to red two weeks before the deadline. What makes this so expensive?',
          options: ['By then most of the options for correcting course are gone', 'The team loses motivation because the project looked fine for so long', 'The colours can no longer be compared with those of other projects', 'Reporting the bad news takes more time than earlier updates did'],
          answer: 'By then most of the options for correcting course are gone',
          why: 'Bad news late leaves only damage control; early it is cheap and options remain. Motivation or comparable colours do not set the price.',
        },
        {
          q: 'You have to tell the steering group bad news about a late delivery. In what order do you bring it?',
          options: ['What it means, what I need, what happened, what I propose', 'What happened, what it means, what I propose, what I need', 'What happened, who caused it, what I propose, what I need', 'An apology, what happened, what it means, what I propose'],
          answer: 'What happened, what it means, what I propose, what I need',
          why: 'The fact, what it means for the milestone, a proposal and a request: short and ending in a clear question. Who caused it does not belong; it turns the report into a blame conversation.',
        },
        {
          kind: 'best',
          q: 'A client team member asks you to keep a late milestone green for now. Which reaction is the best?',
          options: ['“I understand, we keep it green for two more weeks and then look again.”', '“That’s not possible: reporting is my job and the colour is not up to you.”', '“I get it, nobody likes red, but right now the sponsor can still help.”', '“I’ll tell the sponsor first and let you know afterwards what I said.”'],
          answer: '“I get it, nobody likes red, but right now the sponsor can still help.”',
          close: '“That’s not possible: reporting is my job and the colour is not up to you.”',
          why: 'You acknowledge the fear and give a reason that is also in their interest. The firm refusal is right in substance and wins only if they ask you to change the figures; waiting two weeks lets the options disappear.',
        },
      ],
      practice: [
        {
          q: 'Your project uses the agreed colours. Which of these situations are amber? Select all that apply.',
          kind: 'all',
          options: [
            'A milestone is two weeks behind and the team plans overtime to catch up',
            'Access to a system comes six weeks late and the directors have to force that with IT',
            'The tasks are on schedule for the next milestone',
            'A supplier reports a week of delay, which the team can absorb by bringing another order forward',
          ],
          answers: [
            'A milestone is two weeks behind and the team plans overtime to catch up',
            'A supplier reports a week of delay, which the team can absorb by bringing another order forward',
          ],
          why: 'Amber is a risk the team recovers with its own actions. A delay only the directors can solve is red, and on schedule is green.',
        },
        {
          q: 'You report bad news about the pilot. Match each part of your report to the sentence that belongs to it.',
          kind: 'match',
          pairs: [
            ['What happened', 'The system access is six weeks late'],
            ['What it means', 'The pilot slips from week 8 to week 12'],
            ['What I propose', 'We start the pilot on paper in week 8'],
            ['What I need', 'Your OK and a call to the IT manager'],
          ],
          why: 'First the fact, then the consequence for the milestone, then your proposal and finally what you ask of the other person.',
        },
      ],
      situation: {
        scene: 'You’re at a packaging plant. Your project has been reported green for eight weeks and runs for another five months. Today you calculate that the savings target, the cost reduction of 300,000 euro a year promised at the start, will come out at about 180,000. The steering group is next Tuesday.',
        ask: 'What do you do before and in the steering group?',
        model: 'First tell the project owner and the team what I found and what I’ll report, so nobody is surprised. In the steering group: “Red on the savings. We’re heading for about 180,000 instead of 300,000, because line 2 won’t be in scope before the summer. Two options: accept 180 this year, or add line 2 with one extra technician for three months. I recommend option two. I need your decision today.”',
        rubric: [
          'Tells the people involved before the steering group',
          'Reports what happened and what it means in numbers',
          'Brings options with a recommendation and a clear request',
        ],
        pushback: {
          lines: [
            '“Why go red now? It was green last week. The board will ask what went wrong, and I can’t explain that.”',
            '“Can’t we keep it green until we know more? 180 is a forecast, not a result.”',
          ],
          model: '“I see why that’s uncomfortable. But if we keep it green and it lands at 180, the question becomes why we didn’t say so. With five months left we can still act. I’ll bring two options to close the gap, so the board hears a plan, not just a problem.”',
          rubric: [
            'Acknowledges their discomfort with the board',
            'Holds to reporting the honest status now',
            'Proposes concrete options to bring with the bad news',
          ],
        },
      },
      sayIt: 'Explain to a new client team in 60 seconds what green, amber and red mean in your project and why red is not a failure.',
      terms: [
        { term: 'RAG status', def: 'Red, amber, green: agreed definitions of how a project is doing.' },
        { term: 'Milestone', def: 'A dated checkpoint in the plan, such as “pilot starts” or “handover done”.' },
        { term: 'Watermelon project', def: 'A project reported green on the outside while it is red inside.' },
        { term: 'Escalation', def: 'Bringing a problem to someone who can decide or help, with a proposal.' },
        { term: 'Forecast', def: 'Where the project will land at the end, given what you know today.' },
      ],
    },
    {
      id: 'pm.run.steerco',
      gist: 'You win a steering group before the meeting: send the paper in advance, brief the deciders in person and keep meeting time for decisions.',
      title: 'Preparing the steering group',
      pre: [
        {
          q: 'You are preparing Tuesday’s steering group, with an extra mechanic as the decision. What do you send the members, and when?',
          options: ['The slides on the morning itself, so the status is current', 'The underlying reports and the decision a week ahead, so nobody misses anything', 'Two working days ahead, one A4 with the status and a decision note', 'The slides at the start of the meeting, so everyone reads at the same time'],
          answer: 'Two working days ahead, one A4 with the status and a decision note',
          why: 'The steering pack is one page of status plus a decision note for each decision, two working days ahead. More cannot be read, later is not prepared.',
        },
      ],
      parts: [
        {
          id: 'gate',
          title: 'What a steering group is for',
          teach: [
            'At a grid operator the team wants an extra fitter for three months. The team may not decide that itself: it costs money and takes someone off other work. That is what the steering group is for: the meeting where the sponsor (the manager who pays for the project and decides about it) and a few senior managers take decisions the team cannot take.',
            'In DMAIC, the five steps of an improvement project (Define, Measure, Analyse, Improve, Control), the steering group is also the tollgate: at the end of each phase it decides whether the project goes on. This module is mostly about Improve, the phase where the improvement is put in place.\n\nA good steering group is largely won before the meeting.',
          ],
          why: [
            'A decision belongs to whoever controls the money and the priorities. The team cannot free up a fitter itself, so the decision goes to whoever can.',
            'At the end of a phase there is new knowledge, and the next one costs new money. A fixed decision point forces someone with authority to look then, instead of carrying on by autopilot.',
          ],
          simpler: [
            'Think of a family where the children choose their own sandwich filling, but a long holiday is decided by the parents. The steering group is that table for decisions too big for the team.',
            'Think of a building inspection. After the foundation the inspector looks before the walls go up. The tollgate is that inspection: only after approval does the next phase start.',
          ],
          ask: ['r4'],
        },
        {
          id: 'pack',
          title: 'The steering pack',
          teach: [
            'The steering pack is what the members get two working days ahead: one page of status, plus a decision note for each decision. Nothing more.\n\nA decision note is one page about one decision, with the question, the options and your advice.',
            'In Lean companies this status is often called an A3 status report: one big sheet (A3, two A4 pages side by side) that Toyota uses for problem solving, proposals and status. Left: goal, plan against reality, forecast. Right: problems, countermeasures and the decisions asked for.\n\nWhy so short? A meeting costs the time of everyone in it: an hour with five people is five person-hours. Whoever has not read the pack beforehand reads it in the room, at everybody’s expense.',
          ],
          why: [
            'Members have little time and plenty of other work. One page is read in a few minutes, and for each decision it holds exactly what they need to choose.',
            'A fixed sheet forces you to put the problem in one place: what is the goal, where are we, what now. What does not fit on the sheet is usually not needed for the decision either.',
          ],
          simpler: [
            'Think of the departure board at a station. It shows only the platform, the time and the delay, not the whole timetable book. A traveller decides in seconds. The steering pack is that board for a decision.',
            'Think of a sat-nav screen. One side shows where you are against the planned route, the other the jam ahead and the choices you have. At a glance you see the position and the decision. The A3 does that for a project.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'nemawashi',
          title: 'Nemawashi: talk first',
          teach: [
            'Nemawashi is Japanese for “loosening the roots” before you move a tree. In Lean it means: talk briefly to every steering group member beforehand about the proposal, hear their concerns and adjust the proposal where needed.',
            'It costs ten to twenty minutes per member. It means nobody in the room is surprised and objections are already on the table. Ask: “What would stop you from saying yes to this?”',
          ],
          why: [
            'A tree moved without preparation often dies; with loosened roots it survives the move. A proposal works the same way: whoever could voice their concern beforehand has no need to resist in the room.',
            'People resist most what surprises them in public. If you ask in private what holds them back, you adjust the proposal before anyone has to defend their face in the room.',
          ],
          simpler: [
            'Think of someone planning a street party who first asks the neighbours what bothers them: the music, the hours, the parking. The objections are solved before the permit is applied for, not shouted at the party. Nemawashi is that talk, but for a proposal.',
            'Think of a birthday party where you ask the guests beforehand if there is anything they cannot eat. You do not find out at the table. The question what holds someone back does the same for a proposal.',
          ],
          example: {
            kind: 'worked',
            text: 'You are a junior Lean consultant at a dairy plant, on a project to shorten changeover times. The steering group meets on Tuesday: the plant manager as sponsor, the production manager, the maintenance manager and the controller.\n\nThe Thursday before: you make an A3 status report. Left: changeover time from 95 to 70 minutes, goal 50. Right: one decision, an extra technician for three months.\n\nFriday: four talks of fifteen minutes. The controller wants to know the cost; you add the amount. The maintenance manager fears the technician will vanish afterwards; you add that it will be reviewed after three months.\n\nOn Tuesday the decision is at the top. It is taken in twelve minutes.',
          },
          ask: ['r0'],
        },
        {
          id: 'agenda',
          title: 'No surprises, decisions first',
          teach: [
            'Keep to the no-surprises rule: nobody hears bad news for the first time in the steering group, least of all the sponsor. Call them a day beforehand if a colour turns red.',
            'Put decisions at the top of the agenda, not below the status. People are still fresh then and the time is still there. Start with: “Today we need two decisions.”\n\nWhat goes wrong: a pack of thirty slides nobody reads, or preparation that goes so far the meeting only adds a stamp. Ask yourself: “Do I know what each member is going to say?”',
          ],
          why: [
            'Whoever hears bad news in the room has to react at once without time to think, and that feels like a trap. A personal call gives them time to take it in and decide what they want.',
            'Meetings tend to run over, so whatever comes last gets squeezed. People are also sharpest early. What stands at the top gets the best attention and the most time; the status was already in the pack.',
          ],
          simpler: [
            'Think of a doctor who does not announce a bad result in a busy waiting room, but first invites you for a quiet talk. You can think instead of being shocked in front of everyone.',
            'Think of a farmer who does the heaviest field work in the cool morning and keeps the light chores for the hot afternoon. Decisions are the heavy work of a steering group: they belong in the fresh start.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Why am I only hearing this now? I wanted to know this beforehand.”',
      recall: [
        {
          q: 'The controller in the steering group will ask what an extra mechanic costs. What do you do in the week before the meeting?',
          options: ['Talk to the controller on their own first, hear their question and put the amount in the proposal', 'Name the amount in the meeting, if the controller asks for it', 'Email the controller the full budget and expect no more questions in the room', 'Let the sponsor defend the proposal, so you do not have to explain anything'],
          answer: 'Talk to the controller on their own first, hear their question and put the amount in the proposal',
          why: 'Nemawashi: speak to a member briefly in advance and take their concern, here the cost, into the proposal. Answering only in the room turns the meeting into a surprise.',
        },
        {
          q: 'Your steering group lasts 60 minutes and has a status update and two decisions. How do you set the agenda?',
          options: ['The status first, so everyone is at the same level before the decisions', 'The decisions in the middle, between the status and any other business', 'The two decisions at the top, since the status was in the pack', 'The decisions at the end, once everyone has heard the context'],
          answer: 'The two decisions at the top, since the status was in the pack',
          why: 'People are still fresh and there is still time; the status was already in the pack. Status first looks tidy but uses up the time the decisions need.',
        },
        {
          kind: 'best',
          q: 'Your steering pack showing amber has already gone out, but today the milestone turns out to be red. The steering group is tomorrow. What is the best step today?',
          options: ['Explain the colour in the steering group itself, where everyone can think along at once', 'Phone the sponsor in person today, before they hear it in the room for the first time', 'Ask the team for a catch-up plan today, so it can stay amber', 'Put the red as the first agenda item, so it is decided on straight away'],
          answer: 'Phone the sponsor in person today, before they hear it in the room for the first time',
          close: 'Put the red as the first agenda item, so it is decided on straight away',
          why: 'The no-surprises rule: the sponsor hears bad news in advance and in person. Red as the first agenda item is good for the decision, but they would still hear it for the first time in the room; do that after the call.',
        },
        {
          q: 'Your steering group lasts 90 minutes with six people at the table, the sponsor among them. How many person-hours does one meeting cost, preparation not counted?',
          number: 9,
          tolerance: 0.1,
          unit: 'person-hours',
          hint: 'Turn the minutes into hours and multiply by the number of people.',
          why: '90 minutes = 1.5 hours; 1.5 × 6 = 9 person-hours. That is why a good pack in advance pays off.',
        },
        {
          q: 'An improvement project has finished the Analyse phase. Who decides whether it moves to Improve, and what is that moment called?',
          options: [
            'The team, at the status update in the weekly meeting',
            'The consultant, at the hand-over of the report',
            'The steering group, at the tollgate',
            'The team’s line manager, at the weekly meeting',
          ],
          answer: 'The steering group, at the tollgate',
          why: 'In DMAIC the steering group is also the tollgate: at the end of each phase it decides whether the project goes on. The team and the consultant provide input, but do not decide this.',
        },
      ],
      practice: [
        {
          q: 'You are making the A3 status report for the steering group. Which items belong in it? Select all that apply.',
          kind: 'all',
          options: [
            'The goal of the project',
            'The full minutes of the team meetings of the last months',
            'The plan against reality',
            'A list of the names of the steering group members',
            'The decisions asked for',
          ],
          answers: [
            'The goal of the project',
            'The plan against reality',
            'The decisions asked for',
          ],
          why: 'The sheet shows goal, position and decisions. Minutes and hour lists are detail the members do not need in order to choose.',
        },
        {
          q: 'A new colleague asks what the terms around the steering group mean. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Nemawashi', 'Talk briefly to every member beforehand and take their concerns on board'],
            ['Tollgate', 'The decision at the end of a phase on whether the project goes on'],
            ['Decision note', 'One page about one decision, with options and advice'],
            ['No-surprises rule', 'Nobody hears bad news for the first time in the room'],
          ],
          why: 'Each term takes the steering group one step towards no surprises: talking beforehand, a short note, a fixed decision point and bad news in advance.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a packaging company. The steering group is in a week. You want approval to extend the pilot from line 3 to lines 4 and 5. The logistics manager on the steering group was critical last time, because the pilot held up the forklifts for a week.',
        ask: 'How do you prepare this steering group?',
        model: 'I make one A3 status report with the results of line 3 and the decision I am asking for. Then I book fifteen minutes with each member in advance, starting with the logistics manager: what went wrong with the forklifts and what must be different on lines 4 and 5? I build their point into the proposal. In the steering group I put the decision at the top.',
        rubric: [
          'Sends one page with status and the decision needed in advance',
          'Talks to members beforehand, starting with the critic',
          'Builds objections into the proposal and puts the decision first',
        ],
        pushback: {
          lines: [
            '“Why are you discussing this with me now? Isn’t that what Tuesday’s steering group is for?”',
            '“I’m not going to say yes in advance. I want to hear what the others think first.”',
          ],
          model: '“I understand, and you don’t have to commit to anything now. I mainly want to know what went wrong for you on line 3, so the proposal for lines 4 and 5 already deals with it. Then on Tuesday we can talk about the choice, not about surprises.”',
          rubric: [
            'Acknowledges they don’t have to commit in advance',
            'Explains the talk is there to take their concern on board',
            'Keeps the goal: a decision in the steering group without surprises',
          ],
        },
      },
      sayIt: 'Explain to a new colleague in 60 seconds what nemawashi is and why you talk to steering group members in advance.',
      terms: [
        { term: 'Steering pack', def: 'What the steering group receives two working days ahead: one page of status and a decision note for each decision.' },
        { term: 'A3 status report', def: 'A project’s status on one A3 sheet: goal, plan against actual, forecast, problems, countermeasures and decisions needed.' },
        { term: 'Nemawashi', def: 'Japanese for “loosening the roots”: discussing a proposal with each decision maker in advance and taking their concerns on board.' },
        { term: 'No-surprises rule', def: 'Nobody hears bad news for the first time in a meeting; you bring it in advance, in person.' },
      ],
    },
    {
      id: 'pm.run.earned',
      gist: 'Measure progress in earned value, not in spend: SPI = EV / PV, CPI = EV / AC; below 1 means behind or over budget.',
      title: 'Progress in numbers: earned value',
      pre: [
        {
          q: 'It is week 6 of 12 and half the budget has been spent. The project owner says: “So we are exactly on schedule.” What do you actually know?',
          options: ['That the project is on schedule, because time and money have been used at the same rate', 'That the project is ahead, because half the money is still left', 'That the project will be too expensive, because spending is already so high at the halfway point', 'Nothing yet about progress: you do not know how much work is really done'],
          answer: 'Nothing yet about progress: you do not know how much work is really done',
          why: 'Spending says what it cost, not what it delivered. For that you need to know how much work is really done.',
        },
      ],
      parts: [
        {
          id: 'values',
          title: 'Three amounts, two numbers',
          teach: [
            'Week 6 of 12 and half the money is spent. Is it going well? You only know once you know how much work is really done. So earned value (EVM: earned value management) compares three amounts at the same moment, all in euros.\n\nThe planned value (PV): what should be done by now according to plan, expressed in budget. The earned value (EV): the budget of the work that is really done. The actual cost (AC): what has really been spent.',
            'Two ratios tell the story. The SPI (schedule performance index) is EV divided by PV: below 1 you are behind schedule. The CPI (cost performance index) is EV divided by AC: below 1 the work costs more than budgeted.\n\nExample: PV 100,000 euros, EV 70,000, AC 80,000. SPI = 0.7: you have done seventy percent of what was planned. CPI = 0.875: every euro delivers about 88 cents of work.',
          ],
          why: [
            'Spending only measures what it cost, not what it delivered. Only when you also know what is done can you set cost and pace against each other.',
            'A ratio of two amounts gives one number you can compare anywhere. Exactly 1 means: as planned. Below it you get less than you expected, in time or in money.',
          ],
          simpler: [
            'Think of knitting a scarf for a deadline. By now you should have knitted a certain length, a shorter piece is really finished, and you have used more wool than that piece needs. What was planned, what is really done and what it cost are three separate things.',
            'Think of a baker who is supposed to bake fifty loaves an hour. If the baker bakes forty, they are behind. If those loaves use more flour than expected, it is more expensive. Two ratios, two different questions.',
          ],
          pictures: [
            {
              id: 'pm.run.earned.indices',
              alt: 'Table of the two indices: SPI is EV divided by PV, CPI is EV divided by AC, and below 1 you are behind or it costs more.',
            },
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading the two together',
          teach: [
            'Read SPI and CPI together. SPI below 1 and CPI above 1: you are behind, but the work costs less than budgeted. SPI above 1 and CPI below 1: you are fast, but expensive. Both below 1: behind and too expensive.\n\nThat is what a RAG colour hides: whether you are behind, too expensive, or both.',
            'Watch the end of a project: then the SPI always goes to 1, even if you are months late, because in the end all the planned work is earned. So also look at the date.\n\nAnd do not look only at the CPI while the schedule slips away.',
          ],
          why: [
            'The SPI measures pace and the CPI measures cost per euro of work. They measure two different things, so they can each point a different way.',
            'At the end all the planned work is earned, so EV equals PV and the SPI is 1, however late it was finished. The index looks at how much work is done, not when.',
          ],
          simpler: [
            'Think of a cyclist’s computer. Speed says how fast you ride, heart rate says how hard it costs you. You can be fast and exhausted, or slow and relaxed. One display does not tell which of the two is off.',
            'Think of a student who always handed in late, but finally finished every assignment. In the end every assignment has a tick. That tick says nothing about the date it was handed in.',
          ],
          ask: ['r2', 'c1', 'c2'],
        },
        {
          id: 'count',
          title: 'When does work count as done?',
          teach: [
            'The hard part is EV: how much work is really done? “We’re at 80%” is a feeling. Use a hard rule per work package instead, a defined piece of work with its own budget.\n\nThe 0/100 rule: a package counts only when it is finished and accepted. The 50/50 rule: half at the start, the rest at delivery.',
            'What goes wrong: estimating EV by feel, so the SPI always hangs just below 1. With a hard rule there is nothing to estimate.\n\nA sharp question: “Which work package counts as done here, and who accepted it?”',
          ],
          why: [
            'A feeling about progress is usually too rosy, because the last stretch often costs more than it seems. A hard rule like “accepted” shows what is really done and not what looks nearly done.',
            'Whoever estimates the EV can, without noticing, make the outcome look better. With an agreed rule and a second person who accepts, there is nothing left to estimate, so the SPI is much harder to flatter.',
          ],
          simpler: [
            'Think of a parcel tracker. “Nearly at your door” counts for nothing: you only have the parcel when it is delivered and signed for. A work package counts as earned the same way, only when it is delivered and accepted.',
            'Think of an exam: half an answer is not a good answer. The teacher gives points only for what is finished. A work package counts only when it has been delivered and approved.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant on a project at a plastics processor: a budget of 120,000 euros, 12 weeks, planned as equal work packages of 10,000 euros a week. It is the end of week 6.\n\nAccording to plan six packages should be done. Really done and accepted: four and a half packages, so 45,000 euros of work. Spent so far: 54,000 euros. The project owner says: “We’re at half the time and half the money, so we’re fine.”',
            ask: 'What are the SPI and the CPI, and what do you tell the project owner?',
            reveal: 'PV = 60,000, EV = 45,000, AC = 54,000. SPI = 45 / 60 = 0.75: three quarters of the planned work is done. CPI = 45 / 54 ≈ 0.83: each euro buys about 83 cents of work. Spent: 54 / 120 = 45% of the budget; done: 45 / 120 = 37.5% of the work.\n\nTo the project owner: “We’ve spent 45% of the money but done only 37.5% of the work. If this continues, we’ll run short of both time and money. Let’s look at which packages are stuck and why.”',
          },
          ask: ['r3', 'c3'],
        },
        {
          id: 'light',
          title: 'Use it lightly in improvement work',
          teach: [
            'In improvement projects earned value is less common than in construction. The work is harder to cut up and part of the value sits in behaviour that changes. Use it lightly there: count delivered work packages, not hours.',
          ],
          why: [
            'Improvement work often consists of talking, measuring and changing behaviour, which does not cut into finished pieces with a price. Counting what is done gives the fairest picture.',
          ],
          simpler: [
            'Think of a cooking class. A finished dish you can count, but “learning to cook better” you cannot. So count what is done, dishes, and not the hours in the kitchen.',
          ],
          ask: ['r4', 'c4'],
        },
      ],
      said: 'What you hear in projects: “We’re at 90%.” For three weeks now.',
      recall: [
        {
          q: 'After six weeks a project has a planned value of 80,000 euros, an earned value of 60,000 and an actual cost of 75,000. What is the SPI?',
          number: 0.75,
          tolerance: 0.01,
          unit: '',
          hint: 'The SPI is about the schedule: compare the earned with the planned value and leave the cost out.',
          why: 'SPI = EV / PV = 60,000 / 80,000 = 0.75: you are behind schedule. The actual cost belongs to the CPI.',
        },
        {
          q: 'With the same figures (PV 80,000, EV 60,000, AC 75,000 euros) the sponsor asks how much budgeted work each euro spent has bought. What is the CPI?',
          number: 0.8,
          tolerance: 0.01,
          unit: '',
          hint: 'The CPI is about cost: compare the earned value with what has been spent.',
          why: 'CPI = EV / AC = 60,000 / 75,000 = 0.8: each euro buys 80 cents of budgeted work.',
        },
        {
          q: 'A project reports an SPI of 0.9 and a CPI of 1.1. Which conclusion fits those two figures together?',
          options: ['The project is behind and the costs are also higher than budgeted', 'The project is ahead, but the costs are higher than budgeted', 'The project is behind, but the work costs less than budgeted', 'The project is ahead and the costs are lower than budgeted'],
          answer: 'The project is behind, but the work costs less than budgeted',
          why: 'An SPI below 1 means behind schedule; a CPI above 1 means each euro spent buys more than a euro of budgeted work. The combination is behind but cheap.',
        },
        {
          q: 'The team says a work package is “80% done”, but it has not been delivered. How do you count it in the earned value if you use the 0/100 rule?',
          options: ['For 80% of its budget, because the team knows the work best', 'For nothing: it only counts once it is finished and accepted', 'For half, as with the 50/50 rule, until the package is delivered', 'For 80% of its budget, with a note that it is not accepted yet'],
          answer: 'For nothing: it only counts once it is finished and accepted',
          why: 'The 0/100 rule counts a package only when it is finished and accepted. Half belongs to the 50/50 rule; the team’s percentages are exactly the feeling the rule replaces.',
        },
        {
          q: 'In an improvement project at a factory the work is hard to cut into pieces and part of the value sits in behaviour that changes. How do you best use earned value?',
          options: [
            'Fully: book a team member’s hours as a work package of its own',
            'No: earned value is meant for construction and does not fit here',
            'By feel: the team estimates weekly how many percent is done',
            'Lightly: count delivered work packages and not hours',
          ],
          answer: 'Lightly: count delivered work packages and not hours',
          why: 'Delivered packages are hard to count, even when the work is hard to cut up. Hours say nothing about what is done, and estimating by feel gives too rosy a picture.',
        },
      ],
      practice: [
        {
          q: 'You explain the abbreviations of earned value to a colleague. Match each abbreviation to what it means.',
          kind: 'match',
          pairs: [
            ['PV', 'What should be done by now according to plan, in budget'],
            ['EV', 'The budget of the work that is really done'],
            ['AC', 'What has really been spent'],
            ['CPI', 'EV divided by AC'],
          ],
          why: 'PV, EV and AC are the three amounts; the CPI is the ratio between what the work delivered and what it cost.',
        },
        {
          q: 'A project reports an SPI of 1.1 and a CPI of 0.8. Which conclusion fits those two numbers together?',
          options: [
            'Fast but expensive: the work runs ahead, but delivers less per euro than budgeted',
            'Slow and expensive: the work runs behind and also costs more than budgeted',
            'Fast and frugal: the work runs ahead and costs less than budgeted',
            'Slow but frugal: the work runs behind, but costs less than budgeted',
          ],
          answer: 'Fast but expensive: the work runs ahead, but delivers less per euro than budgeted',
          why: 'SPI above 1 means ahead of schedule; CPI below 1 means the work costs more than budgeted. The combination is fast but expensive.',
        },
        {
          q: 'A project is nearly finished, but months late. The SPI stands at 1.0 and someone says all is well. Which statements are correct? Select all that apply.',
          kind: 'all',
          options: [
            'At the end of a project the SPI goes to 1, even with months of delay',
            'An SPI of 1 at the end proves the project was finished on time',
            'You look at the date as well as the SPI',
            'The SPI measures how much planned work is earned, not when that happened',
          ],
          answers: [
            'At the end of a project the SPI goes to 1, even with months of delay',
            'You look at the date as well as the SPI',
            'The SPI measures how much planned work is earned, not when that happened',
          ],
          why: 'At the end all planned work is earned, so the SPI is 1, however late it was finished. An SPI of 1 therefore proves nothing about time.',
        },
        {
          q: 'You want to calculate a project’s SPI honestly. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Agree a hard rule per work package, such as the 0/100 rule',
            'Let a package count only when it is finished and accepted',
            'Add up the budget of the finished packages: that is the EV',
            'Divide the EV by the PV: that is the SPI',
          ],
          why: 'First the rule, then what counts, then add up to the EV, and only then can you calculate the SPI.',
        },
        {
          q: 'A manager wants to log the team’s hours every week as a work package in an improvement project so earned value can be calculated. What do you say?',
          options: [
            'Keep it light: count delivered work packages, because hours say little about what is done',
            'Make it heavy: the more hours you book, the more precise the SPI becomes',
            'Skip it: earned value works once the team estimates the hours themselves',
            'Do it per team member: then the sponsor sees who is behind',
          ],
          answer: 'Keep it light: count delivered work packages, because hours say little about what is done',
          why: 'In improvement work what has been delivered counts. Booking hours makes it heavy without showing what is done.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a grid operator, on a project to improve work preparation. The project manager has reported green for four weeks. You calculate: SPI 0.7 and CPI 0.95.',
        ask: 'What do you tell the project manager, and what do you propose?',
        model: '“I put the delivered work packages next to the plan. On cost we are roughly fine, CPI 0.95. But on schedule we have done only 70% of what should be done by now. The colour doesn’t show that. Shall we look together at which packages are stuck, and base the status for the steering group on that?”',
        rubric: [
          'Explains SPI and CPI in plain words',
          'Separates the schedule problem from the cost picture',
          'Proposes finding the cause together and adjusting the status',
        ],
        pushback: {
          lines: [
            '“Those numbers are nice, but in practice a lot of work is half done. Your formula doesn’t count that.”',
            '“If I come with an SPI of 0.7, the board will panic.”',
          ],
          model: '“True, half-done work doesn’t count, and that’s exactly the point: half done delivers nothing to the client yet. Better that the board worries now, with four months to go, than later. We won’t bring just the number, but the three packages that are stuck and what we need.”',
          rubric: [
            'Acknowledges the rule is strict and explains why',
            'Holds on to honest reporting',
            'Links the number to causes and a request for help',
          ],
        },
      },
      sayIt: 'Explain to a project owner in 60 seconds what PV, EV and AC are, and why “half the money at half the time” says nothing.',
      terms: [
        { term: 'Planned value', def: 'PV: the budget of the work that should be done by now according to the plan.' },
        { term: 'Earned value', def: 'EV: the budget of the work that is really done.' },
        { term: 'Actual cost', def: 'AC: what has really been spent so far.' },
        { term: 'SPI', def: 'Schedule performance index: EV divided by PV; below 1 you are behind schedule.' },
        { term: 'CPI', def: 'Cost performance index: EV divided by AC; below 1 the work costs more than budgeted.' },
        { term: 'Work package', def: 'A piece of work with one owner and a clear result, small enough to count as done or not done.' },
      ],
    },
    {
      id: 'pm.run.exception',
      gist: 'Escalate on the forecast, not on the overrun: EAC is BAC / CPI if efficiency continues, and you bring options and a recommendation.',
      title: 'Management by exception',
      pre: [
        {
          q: 'The steering group gave the project manager a cost tolerance of plus 10%. You are now 4% over budget, but the forecast comes out at 12% over. When do you report this?',
          options: ['When the spending is really more than 10% above budget', 'Now, because the forecast of 12% falls outside the tolerance', 'In the next progress report, because 4% is within the agreement', 'At the end, when you know whether the forecast comes true'],
          answer: 'Now, because the forecast of 12% falls outside the tolerance',
          why: 'You escalate on the forecast, not only once the limit has really been crossed. Then there are still options.',
        },
      ],
      parts: [
        {
          id: 'bounds',
          title: 'Limits you are free within',
          teach: [
            'A steering group that judges every detail costs senior people a lot of time and leaves the project manager little room. That is why there is management by exception, a principle from PRINCE2, the British project method: limits are agreed and the project manager steers within them.\n\nAs long as the project stays within the limits, the steering group gets a short progress report (highlight report) and has nothing to do.',
            'Those limits are called tolerances: the permitted deviation from the plan. Example: “cost plus or minus 10%, time plus two weeks, scope: no must-have part may drop out”. With a budget of 50,000 euros the cost limit is then 55,000.\n\nTolerances are layered: the management above the project sets the project tolerance, the steering group gives the project manager a tolerance per stage, and they give each team a smaller one per work package. In DMAIC such a phase boundary coincides with the tollgate.',
          ],
          why: [
            'Senior people have little attention to spare. A limit lets the project manager absorb deviations whose consequences stay inside what the steering group already agreed to carry. Only a deviation beyond it needs their decision.',
            'A limit makes clear in advance when something is for the steering group and when not. That way the project manager need not guess every time whether to call.',
          ],
          simpler: [
            'Think of a child who may choose what to buy with pocket money but asks first for a big purchase. The parents need not see every sweet. The steering group works like that with the project manager.',
            'Think of a budget for a school trip: an amount with some margin above it. Stay within it and the teacher arranges it alone. Go over it and the head must agree. That margin is the tolerance.',
          ],
          pictures: [
            {
              id: 'pm.run.exception.cascade',
              alt: 'Flow of tolerances from the management above the project, via the steering group per phase, to the project manager per work package.',
            },
          ],
          ask: ['r2', 'c0', 'c1'],
        },
        {
          id: 'eac',
          title: 'The cost forecast',
          teach: [
            'If a tolerance is about to be exceeded, you write an exception report. Important: you report it when the forecast falls outside the limit, not when it has already happened. A project can still be under budget now and yet be heading for an overrun.',
            'The forecast of the costs is called the EAC (estimate at completion): what the whole project is expected to cost. A common formula is BAC divided by CPI. The BAC (budget at completion) is the total budget; the CPI is the ratio between earned value and actual cost (EV divided by AC).\n\nExample: BAC 90,000 euros and CPI 0.9. Then EAC = 90,000 / 0.9 = 100,000 euros.',
          ],
          why: [
            'If you wait until the limit is reached, the money is already spent and the steering group can only watch afterwards. A forecast gives time to steer.',
            'If every euro spent delivers only ninety cents of work, the whole job costs a tenth more than budgeted. Dividing by the CPI carries that ratio through to the end.',
          ],
          simpler: [
            'Think of a fuel stop: the gauge still stands at half, but you work out you will not get home on it. You refuel now, not when the engine stops.',
            'Think of a taxi meter. It already charges more per kilometre than the quote said. If that rate carries on, you can work out the final fare long before you arrive.',
          ],
          ask: ['r0', 'c2'],
        },
        {
          id: 'assumption',
          title: 'Which assumption do you use?',
          teach: [
            'That formula assumes the current cost efficiency carries on. If the overrun was a one-off, you use AC plus the remaining work at budget instead: EAC = AC + (BAC − EV). Choose, and say which assumption you use.',
            'Example: BAC 100,000 euros and CPI 0.8. Then EAC = 100,000 / 0.8 = 125,000 euros. With a tolerance of 10% the limit is 110,000: time for an exception report.',
          ],
          why: [
            'Today’s CPI only predicts the future well if the cause of the expensive start remains. If it was a one-off setback, it should not count again in the remaining work.',
            'A forecast is only as good as its assumption. If you state which assumption you use, the steering group can judge for itself whether it believes the outcome.',
          ],
          simpler: [
            'Think of a trip where you lost two hours in a traffic jam on day one. If you then drive normally, the delay was a one-off. If it stays busy, it carries on. Which of the two applies decides your arrival time.',
            'Think of a weather report that says: if the wind stays, it will rain tomorrow. By naming the condition you can decide for yourself whether to believe it. A forecast with its assumption works the same.',
          ],
          ask: ['r3', 'c3'],
        },
        {
          id: 'report',
          title: 'The exception report',
          teach: [
            'An exception report contains: what is happening, why, the consequences, the options and your advice. The steering group must be able to choose; an amount alone leaves nothing to choose.',
            'What goes wrong: tolerances that were never agreed, so every deviation goes to the steering group or none does. Or a project manager who “adjusts” a forecast until it just falls within the limit.\n\nNarrow limits give control but many escalations; wide limits give room but more surprises. A sharp question in the first steering group: “At what deviation do you want me to call?”',
          ],
          why: [
            'A steering group can only choose from options you put before it. An amount alone leaves it with a problem; options and advice turn it into a decision.',
            'A limit that was never agreed gives no footing: everyone then escalates too much or too little. Adjusting the forecast to stay within the limit removes the reason for the limit.',
          ],
          simpler: [
            'Think of a visit to the garage. If the mechanic only says it will be expensive, you are left empty-handed. If they say what is broken, what it costs, two ways to fix it and what they would choose, you can decide.',
            'Think of a spam filter nobody has tuned: either every message lands in front of you, or important mail disappears. Only when you decide beforehand what counts as junk does the filter help.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a food plant. The stage “pilot on line 2” has a budget (BAC) of 80,000 euros, a cost tolerance of plus 10% and a time tolerance of plus two weeks. In week 8 the CPI is 0.9. The schedule is on track. The project manager doesn’t want to report anything: “We’re still below 80,000 in spending.”',
            ask: 'What is the forecast (EAC), is it within tolerance, and what do you do?',
            reveal: 'EAC = 80,000 / 0.9 ≈ 88,900 euros. The limit is 80,000 × 1.1 = 88,000 euros. The forecast is just outside it.\n\nThat calls for an exception report, even though spending is still under budget. First check whether the overrun is structural or a one-off; if it was one expensive measurement, the forecast comes out lower. If it is structural, go to the steering group with options: extra budget, a smaller scope, or working cheaper. With a recommendation.',
          },
          ask: ['r1', 'c4', 'c5'],
        },
      ],
      said: 'What you hear in projects: “We haven’t gone over yet, so there’s nothing to report.”',
      recall: [
        {
          q: 'A stage has a budget (BAC) of 200 thousand euros. So far work worth 100 thousand is done (EV) and 125 thousand has been spent (AC). The efficiency stays the same. What forecast (EAC) do you report, in thousands of euros?',
          number: 250,
          tolerance: 1,
          unit: 'thousand euros',
          hint: 'First work out the CPI from the earned value and the actual cost, then divide the budget by it.',
          why: 'CPI = 100 / 125 = 0.8; EAC = BAC / CPI = 200 / 0.8 = 250 thousand euros.',
        },
        {
          q: 'Your forecast falls outside the cost tolerance and you write an exception report. The project manager wants to keep it short and name only the extra amount. What must not be missing?',
          options: ['An overview of the hours per week, so the steering group can explain the overrun', 'The new schedule with the full task list, so the steering group reviews the plan again', 'The measures the team has already taken, with the project manager’s apology', 'The cause, the consequences, the options and your recommendation, next to the amount'],
          answer: 'The cause, the consequences, the options and your recommendation, next to the amount',
          why: 'The steering group must be able to choose; for that it needs cause, consequences, options and a recommendation. The amount alone leaves nothing to choose, an hours or schedule overview is detail.',
        },
        {
          q: 'A stage has a budget of 120 thousand euros and a cost tolerance of plus 10%. The forecast comes out at 135 thousand. By how many thousand euros is the forecast above the tolerance limit, not above the budget?',
          number: 3,
          tolerance: 0.1,
          unit: 'thousand euros',
          hint: 'First work out the limit: the budget plus 10%. Subtract it from the forecast.',
          why: 'Limit = 120 × 1.1 = 132; 135 − 132 = 3 thousand euros above it (15 above the budget).',
        },
        {
          q: 'One expensive measurement made the stage 10 thousand euros dearer and that will not happen again. BAC is 200, EV 100 and AC 110, all in thousands of euros. Which forecast (EAC) fits best?',
          options: ['EAC is 200 thousand: the budget stays, because the stage is not finished yet', 'EAC is 220 thousand: the budget divided by the CPI, the overrun continues', 'EAC is 210 thousand: the actual cost plus the remaining work at budget', 'EAC is 100 thousand: the earned value, because that is the work that is done'],
          answer: 'EAC is 210 thousand: the actual cost plus the remaining work at budget',
          why: 'The overrun was a one-off, so the remaining work of 100 costs what was budgeted: 110 + (200 − 100) = 210. BAC / CPI = 200 / 0.91 ≈ 220 assumes it carries on.',
        },
      ],
      practice: [
        {
          q: 'You explain to a new colleague how tolerances run through a project. Match each role to what it does.',
          kind: 'match',
          pairs: [
            ['Management above the project', 'Sets the project tolerance'],
            ['Steering group', 'Gives the project manager a tolerance per stage'],
            ['Project manager', 'Gives each team a smaller tolerance per work package'],
            ['Progress report', 'Short update while the project stays within the limits'],
          ],
          why: 'Tolerances run from top to bottom getting smaller, and within the limits a short report is enough.',
        },
        {
          q: 'The steering group sets tolerances for a project. Which of these are examples of tolerances? Select all that apply.',
          kind: 'all',
          options: [
            'Costs may deviate 10% from the budget',
            'The steering group meets on the first Tuesday of the month',
            'The end date may slip two weeks',
            'No must-have part of the scope may drop out',
            'The project manager sends a progress report on Fridays',
          ],
          answers: [
            'Costs may deviate 10% from the budget',
            'The end date may slip two weeks',
            'No must-have part of the scope may drop out',
          ],
          why: 'A tolerance is a permitted deviation from the plan, such as in cost, time or scope. A meeting day and a reporting moment are not a deviation.',
        },
        {
          q: 'A project has a budget (BAC) of 60 thousand euros and a CPI of 0.75. The efficiency stays the same. Which forecast (EAC) goes with that?',
          options: ['45 thousand euros', '80 thousand euros', '60 thousand euros', '75 thousand euros'],
          answer: '80 thousand euros',
          why: 'EAC = BAC / CPI = 60 / 0.75 = 80 thousand euros. Multiplying gives 45 and makes the overrun disappear.',
        },
        {
          q: 'You wonder which assumption fits your forecast. Which situations fit “AC plus the remaining work at budget”? Select all that apply.',
          kind: 'all',
          options: [
            'The team structurally works more expensively than expected',
            'A one-off overrun, such as one expensive measurement',
            'Week after week the work proves more expensive, for no clear reason',
            'A supplier added a one-off surcharge to the work and now charges normally again',
          ],
          answers: [
            'A one-off overrun, such as one expensive measurement',
            'A supplier added a one-off surcharge to the work and now charges normally again',
          ],
          why: 'That assumption fits a one-off setback. With structurally more expensive work the overrun continues and BAC divided by CPI fits.',
        },
        {
          q: 'You notice the forecast falls outside the cost tolerance. Put your steps in a sensible order.',
          kind: 'order',
          items: [
            'Calculate the forecast (EAC) and say which assumption you use',
            'Compare the forecast with the limit of the tolerance',
            'Write the exception report with cause, consequences, options and advice',
            'Put the report to the steering group, after informing those involved',
          ],
          why: 'First the forecast and its assumption, then the test against the limit, then the report, and only then the steering group.',
        },
        {
          q: 'The forecast of a phase comes out just above the tolerance limit. The project manager wants to “adjust” the CPI a little so the forecast falls just below. What do you say?',
          options: [
            'That is fine, as long as you back the adjustment in the report with an extra sentence',
            'Report the forecast with cause, options and advice; an adjusted forecast removes the reason for the limit',
            'Wait until the spending really reaches the limit, then there is no discussion about the forecast',
            'Let the steering group pick the CPI it finds most plausible',
          ],
          answer: 'Report the forecast with cause, options and advice; an adjusted forecast removes the reason for the limit',
          why: 'The limit exists to escalate early. Adjusting until you fall just below hides exactly what the steering group needs to know.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at an automation supplier, on a project to commission a robot cell at a client. No tolerances were ever agreed. Every week the client’s director emails about small deviations, and the project manager spends much of their time explaining.',
        ask: 'What do you propose?',
        model: 'I would propose agreeing tolerances in the next steering group: for example cost plus or minus 10%, time plus two weeks, and no must-have function dropped. Within those limits the director gets a short report every two weeks. If a limit threatens to be exceeded, we report it straight away with an exception report, with options and a recommendation.',
        rubric: [
          'Proposes concrete tolerances on several aspects',
          'Explains what happens within the limits',
          'Promises reporting on the forecast, with options and a recommendation',
        ],
        pushback: {
          lines: [
            '“So you want me to hear less? That feels like you want to hide things.”',
            '“10% of half a million is fifty thousand euros. I’m not going to release that just like that.”',
          ],
          model: '“You won’t hear less, you’ll hear the important things sooner: as soon as a limit is at risk, not once it has been exceeded. And you set the level. If 10% is too much, we make it 5%. Then you know you’ll hear about any deviation above that straight away.”',
          rubric: [
            'Acknowledges their distrust',
            'Explains that reporting on the forecast is actually earlier',
            'Leaves the size of the tolerance with them',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what tolerances are and when you send an exception report.',
      terms: [
        { term: 'Management by exception', def: 'Within agreed limits the project manager steers; the steering group only steps in when a limit is at risk.' },
        { term: 'Tolerance', def: 'The allowed deviation from the plan, for example cost plus or minus 10% or time plus two weeks.' },
        { term: 'Exception report', def: 'A report to the steering group that a tolerance threatens to be exceeded, with cause, consequences, options and a recommendation.' },
        { term: 'EAC', def: 'Estimate at completion: the forecast of total cost at the end of the project.' },
        { term: 'BAC', def: 'Budget at completion: the total approved budget of the project or stage.' },
      ],
    },
    {
      id: 'pm.run.scope',
      gist: 'Scope creep is growth without a decision: you do not block it, you show what each request costs and the sponsor decides.',
      title: 'Scope creep',
      pre: [
        {
          q: 'A client says in week 5: “While you’re at it, could you also have a look at line 4?” What is this, according to the lesson?',
          options: ['Scope creep: a small request that lets the scope grow unnoticed', 'A change request, because the client asked for it', 'Gold plating, because the project delivers something extra', 'A legitimate scope change, because the client pays for the project'],
          answer: 'Scope creep: a small request that lets the scope grow unnoticed',
          why: 'A small request nobody formally agrees is scope creep. A change request is written with its impact and the sponsor decides; gold plating is what the team adds on its own.',
        },
      ],
      parts: [
        {
          id: 'creep',
          title: 'Scope that grows unnoticed',
          teach: [
            'Scope is what the project does and does not deliver. Scope creep is that scope growing unnoticed, without anyone formally agreeing to it. It comes as “since you’re at it, could you also look at line 4?” or “could you join the meeting about the new ERP?”, the company-wide system for orders, stock and planning. Each request is small and reasonable.',
            'Signs: new people at your meetings, a goal sentence that shifts, and you working in the evening while the plan says you are on track.',
          ],
          why: [
            'Each request on its own is small enough to say yes to, and nobody adds them up. So the work grows in small steps that nobody feels as a decision.',
            'Each of these signs is the trace of a request that was never weighed: new people come with new wishes, the goal sentence drifts as work is added, and evening work shows the plan no longer matches the real load.',
          ],
          simpler: [
            'Think of a plate that gets one more small spoonful from the host again and again. No spoonful is a problem, but after a few rounds the plate is full and nothing else fits. Nobody decided it should get full.',
            'Think of a daypack on a hike. If halfway you notice it gets heavier and your hips hurt, while you cannot point to anything you packed, someone has been slipping stones in along the way.',
          ],
          ask: ['r3'],
        },
        {
          id: 'goal',
          title: 'The goal sentence as a test',
          teach: [
            'The goal sentence is one line that says what the project must achieve, for example “jobs cancelled in the week before execution from 18% to under 8% before June”. Test every request against it: does it serve the goal sentence?',
            'Then make every request visible: what is asked, by whom, why, and what it does to time, cost, risk and the goal. Small things go on a list you go through weekly. Bigger ones become a change request: a written request with its impact, decided by the sponsor. The sponsor is the manager who pays for the project.',
          ],
          why: [
            'A project has one goal, and work that does not contribute to it costs hours without return. A sharp goal sentence gives you a test that does not depend on your feeling.',
            'A request that stays invisible is never weighed and grows quietly. On paper you can lay it next to the plan and the sponsor sees what it costs.',
          ],
          simpler: [
            'Think of a shopping list. If it says what you need for dinner, you see at once that a tub of ice cream does not belong. Without a list you buy everything you come across. The goal sentence is that list.',
            'Think of an airport check-in desk. A window seat the agent grants on the spot; for an extra heavy bag they call a supervisor, who knows the price. That way the cost is known and the queue does not jam.',
          ],
          ask: ['r1'],
        },
        {
          id: 'price',
          title: '“Yes, and this is the cost”',
          teach: [
            'Say “yes, and this is the cost”. “We can add line 4. That is about three weeks extra, or the shift handover drops out. Which do you prefer?”\n\nYou do not say no; you show the trade-off: what you give up to get something else. Most requests shrink or disappear once they have a price.',
            'Never decide on scope alone; it is not your project, it is theirs. As a junior it feels risky to contradict a senior client. You do not contradict them; you ask the sponsor to choose.\n\nSometimes the change is justified, because the original goal was wrong. Then change the scope officially, with a new goal sentence and plan. In most improvement projects the steering group does that.',
          ],
          why: [
            'A price forces the asker to think about whether it is worth it. A no provokes resistance, and a yes without a price makes you responsible for the gap in the plan.',
            'Scope is a trade-off between goal, time and money, and only the sponsor can make such a choice. The consultant sees the project; the sponsor bears the consequences.',
          ],
          simpler: [
            'Think of a builder who does not say no to an extra window, but names the price and the extra weeks. Many clients then drop the window. The builder refused nothing, only made the difference visible.',
            'Think of a cook asked to add a dish to the menu. They do not decide alone: the owner of the restaurant chooses, because the owner pays and bears the consequences if it goes wrong.',
          ],
          example: {
            kind: 'worked',
            text: 'Your project at a cable manufacturer is planned at 40 consultant days, the consultant time the client pays for, to improve the weekly planning.\n\nBy week 5 you have said yes to five small requests: a report for sales, a check on stock levels, a session with the new ERP team, and two extra analyses. Each was about 2 days. Together: 10 days, 25% extra, and the plan still shows green.\n\nYou write the list down with the impact, and bring it to the sponsor: “These five came in. Together they cost 10 days. Option A: we keep them and move the end date by two weeks. Option B: we drop the stock check and ERP session.” He chooses B and tells sales himself.',
          },
          ask: ['r2', 'r0', 'c1'],
        },
        {
          id: 'plating',
          title: 'Gold plating and the weekly question',
          teach: [
            'Watch your own side too. Gold plating is the team adding extras nobody asked for: a nicer dashboard, one more analysis. It feels like service, but it eats the same hours as scope creep.',
            'Experts differ on how strict to be. Some count every hour; others keep a small reserve for favours that earn goodwill, often some 10% of the budget: a rule of thumb, not a norm. In any case ask weekly: “Did everything we worked on this week serve the goal sentence?”',
          ],
          why: [
            'Extra work feels like service because the client sees it, but the hours come from the work that was asked for. So the plan slips without anyone having chosen.',
            'A small reserve for favours keeps the relationship good without hollowing out the project. A fixed weekly question keeps deviations small before they pile up.',
          ],
          simpler: [
            'Think of a hairdresser who throws in a free extra treatment. The client is happy, but those minutes come from the next client, who now has to wait. Nobody decided that, it simply slides.',
            'Think of a mobile data bundle. Going a little over now and then costs little, but if you never look at your usage the extra adds up every month. Checking weekly keeps it small.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What you hear in projects: “It’s just one small extra thing. You’re here anyway, right?”',
      recall: [
        {
          q: 'Your project is budgeted at 40 consultant days. You say yes to five small requests of two days each and the project is still green. By what percentage of the original 40 days has the scope grown?',
          number: 25,
          tolerance: 0.5,
          unit: '%',
          hint: 'First add up the extra days, then divide by the original 40 and convert to a percentage.',
          why: '5 × 2 = 10 days; 10 / 40 = 25%.',
        },
        {
          q: 'A department head at the client asks for a substantial extension of the project. Who takes the decision?',
          options: ['The consultant, because they know the schedule best', 'The department head who asks, because they know what their department needs', 'The sponsor, who weighs time, cost and goal against each other', 'The team, because the team has to do the extra work'],
          answer: 'The sponsor, who weighs time, cost and goal against each other',
          why: 'Scope has to be weighed against time, cost and goal, and that is up to the sponsor. Not you, and not whoever asks.',
        },
        {
          q: 'A client asks for line 4 as well. You answer: “Yes, and this is what it costs.” What do you achieve?',
          options: ['The trade-off becomes visible, so the right person can choose', 'You politely refuse the request, so the client carries the responsibility', 'You record that the extra work falls outside the agreement and keep the schedule', 'You name the price and then decide with the team whether it fits'],
          answer: 'The trade-off becomes visible, so the right person can choose',
          why: 'You do not block; you show what you give up to get something else, and the sponsor chooses. Deciding on scope yourself is not something you do alone.',
        },
        {
          q: 'Your project is green, but you are working on in the evenings. Which sign points most strongly to scope creep?',
          options: ['The sponsor asks critical questions about progress', 'The team discusses the risks weekly in the team meeting', 'A supplier delivers a week later than agreed', 'New people join your meetings and the goal sentence shifts'],
          answer: 'New people join your meetings and the goal sentence shifts',
          why: 'New stakeholders bring new wishes, and a shifting goal shows the project is changing. Critical questions or weekly risks belong to a healthy project, and a late delivery is an issue, not growth of the scope.',
        },
        {
          q: 'Your team builds an extra report into the dashboard because it looks good. Nobody asked for it. What is this?',
          options: [
            'Scope creep: the client adds work unnoticed',
            'A change request the sponsor has to approve',
            'A justified improvement: extra service raises satisfaction',
            'Gold plating: the team adds extras itself, and that eats the same hours',
          ],
          answer: 'Gold plating: the team adds extras itself, and that eats the same hours',
          why: 'Gold plating is work the team adds itself without anyone asking. It costs the same hours as scope creep, even though it feels like service.',
        },
      ],
      practice: [
        {
          q: 'You explain the terms around scope to a new colleague. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Scope creep', 'Scope that grows unnoticed without anyone agreeing to it'],
            ['Gold plating', 'Extras the team adds itself without anyone asking'],
            ['Change request', 'A written request with its impact, decided by the sponsor'],
            ['Goal sentence', 'One line that says what the project must achieve'],
          ],
          why: 'Scope creep and gold plating are two sides of unnoticed growth; the change request and the goal sentence are your tools against it.',
        },
        {
          q: 'A client asks whether line 4 can be included as well. Put your response in a sensible order.',
          kind: 'order',
          items: [
            'Test the request against the goal sentence',
            'Make visible what it costs in time, cost, risk and goal',
            'Say “yes, and this is the cost” and show the trade-off',
            'Let the sponsor choose',
          ],
          why: 'First the test against the goal, then the price, then the trade-off to the client, and finally the sponsor chooses.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company. In the corridor, a regional manager asks: “Since you’re looking at planning anyway, could you also sort out our materials reservations?” They mean booking cables and parts for planned jobs. “Shouldn’t be much work.”',
        ask: 'What do you say?',
        model: '“Interesting, and it probably affects planning too. I can’t judge yet how much work it is. Let me write down what you’d want from it and estimate the impact on the current plan. Then I’ll bring it to the sponsor, so they can decide whether we add it and what moves.”',
        rubric: [
          'Takes the request seriously instead of saying no',
          'Makes the impact visible before agreeing',
          'Routes the decision to the sponsor',
        ],
        pushback: {
          lines: [
            '“Come on, it’s a small thing. You’re already talking to the same people. Don’t make it bureaucratic.”',
            '“If I have to go through the sponsor for every little thing, this project isn’t helping me at all.”',
          ],
          model: '“It might well be small, and I’d like to help. I just don’t know yet what it does to the planning work. Give me two days to size it; then you and the sponsor decide together. If it’s really small, that’s a five-minute conversation.”',
          rubric: [
            'Acknowledges their request and the wish to avoid bureaucracy',
            'Holds to sizing it and a sponsor decision before saying yes',
            'Proposes a quick, concrete route to a decision',
          ],
        },
      },
      sayIt: 'Explain to a team member in 60 seconds how you handle “small” extra requests from the client.',
      terms: [
        { term: 'Scope', def: 'What the project will and won’t deliver.' },
        { term: 'Scope creep', def: 'The project slowly growing through small additions nobody formally agreed.' },
        { term: 'Goal sentence', def: 'One sentence stating what the project must achieve, used to test requests.' },
        { term: 'Change request', def: 'A written request for a scope change with its impact, decided by the sponsor.' },
        { term: 'Trade-off', def: 'What you give up to get something else: more scope costs time, money or another part of the plan.' },
        { term: 'Gold plating', def: 'The project team adding extras nobody asked for.' },
      ],
    },
    {
      id: 'pm.run.change',
      gist: 'Manage changes with a light process: log, analyse impact beyond money, decide, execute, communicate; small ones add up.',
      title: 'Controlling changes',
      pre: [
        {
          q: 'The project manager may approve changes up to two days alone; above five days in total the sponsor decides. In a month they approve four changes of two days each. What do you watch?',
          options: ['Nothing, because their authority of two days was not exceeded', 'The end date: the sponsor has to decide when that moves', 'The change log, whether the four changes were recorded', 'The total: eight days is above the sponsor’s limit'],
          answer: 'The total: eight days is above the sponsor’s limit',
          why: 'Small changes add up. What falls within the authority separately may together need a decision from the sponsor.',
        },
      ],
      parts: [
        {
          id: 'process',
          title: 'A fixed process for changes',
          teach: [
            'One request you remember, twenty you do not. So you set up a fixed process: change control, a fixed route for every request to change the plan. Five steps: capture, analyse the impact, decide, implement and communicate.\n\nEvery request gets a line in the change log: number, date, who asks, what and why, the impact, the decision and who decided. One tab next to the decision log is enough.',
            'The impact analysis looks beyond time and money. For each request ask: what does it do to the plan, the budget, the quality, the risks and the benefits, the return the project exists for?\n\nAlso ask: who else notices? An extra line in a pilot also affects the planner, maintenance and the supplier of the sensors. Estimate it with the people who do the work, not only behind your laptop.',
          ],
          why: [
            'Requests that arrive in the corridor and by mail get lost and are decided twice or never. One fixed place makes every request follow the same route and be findable.',
            'A change rarely affects only the part you see. Whoever looks only at money misses the consequences for plan, quality and people, which come back later as a new problem.',
          ],
          simpler: [
            'Think of a mail room. Without pigeonholes every letter ends up in a heap and nobody knows what has been answered. With a fixed slot per step everyone sees where a letter is and who has to open it.',
            'Think of building an extra room. It costs money, but it also affects the garden, the neighbours, the heating and your view. Whoever counts only the building cost gets more bills later.',
          ],
          pictures: [
            {
              id: 'pm.run.change.steps',
              alt: 'Flow of the five steps of change control: capture, analyse the impact, decide, implement and communicate.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'mandate',
          title: 'Who may decide what',
          teach: [
            'Not every change has to go to the steering group. Agree a mandate (delegated authority): who may decide alone up to what limit. For example: the project manager up to two days of work and no effect on the end date; the sponsor, the manager who pays for the project, up to 10% of the budget; above that the steering group.',
            'Add up approved changes. Several “small” approvals can together exceed the limit of whoever approved them. Three approved changes of 2, 3 and 4 days make 9 days together: well above the two days the project manager could decide alone.',
          ],
          why: [
            'Deciding costs senior people’s time. A limit per person keeps small decisions with those who know the work and saves the sponsor’s time for what really counts.',
            'Each change alone stays within the limit, but the consequences add up. Whoever looks only piece by piece sees too late that the total is bigger than anyone was allowed to decide.',
          ],
          simpler: [
            'Think of a hotel receptionist who may give a small discount on their own, while the manager decides on a bigger one and the owner on a very large one. That way not every small favour has to go upstairs.',
            'Think of card payments: a coffee is small every time, but at the end of the month the bill is sizeable. You only see it when you add up all the small amounts.',
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'triage',
          title: 'Sort fast and keep it light',
          teach: [
            'Triage is sorting requests quickly before you put much time into them: yes straight away (small, within mandate, fits the goal sentence), analyse (bigger or uncertain: look at the impact first) or no straight away (outside the goal). Do it weekly with the project manager, in a quarter of an hour.',
            'That keeps the process light. A change process that takes three weeks per request gets bypassed through the corridor.\n\nWhat goes wrong: a log with only the big requests, while the small ones come in through the back door. Or approved changes that never reach the plan. A sharp question: “What drops out if this comes in?”',
          ],
          why: [
            'Many requests are simple to decide and a heavy analysis would slow them needlessly. Sorting quickly sends the analysis time to the requests that deserve it.',
            'People choose the route of least effort. If the process is too slow they go around it, and then the log no longer matches what really happens.',
          ],
          simpler: [
            'Think of a first-aid post: a graze gets a plaster at once, a broken leg is examined first, and whoever does not belong is redirected. So nobody sits in the waiting room for long.',
            'Think of a lift that is too slow: people take the stairs. A procedure that takes too long is bypassed in the same way. So you keep it light and log the small requests too.',
          ],
          example: {
            kind: 'worked',
            text: 'You are a junior Lean consultant at a metalworking company, on a 5S project (a method for putting workplaces in order) with a budget of 60 consultant days. Delegated authority: the project manager up to 5 days per change, the sponsor up to 10 days in total, above that the steering group.\n\nIn month two three requests come in. You put them in the log and do triage with the project manager. An extra warehouse area: 5 days. Photo boards for each workplace: 3 days. An audit app: outside the goal, no.\n\nYou add up: 5 + 3 = 8 days, under the sponsor’s 10, but an earlier change of 4 days brings the total to 12. You take the package to the sponsor, with what moves as a result.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “But that was agreed ages ago? I told you in the canteen.”',
      recall: [
        {
          q: 'Your project has 60 consultant days. The change log shows three approved changes of 3, 4 and 5 days. By what percentage has the work grown compared with the original budget?',
          number: 20,
          tolerance: 0.5,
          unit: '%',
          hint: 'First add up the days of the three changes and divide that by the original budget.',
          why: '3 + 4 + 5 = 12 days; 12 / 60 = 20%.',
        },
        {
          q: 'A department asks for an extra line in the pilot. What do you include in the impact analysis?',
          options: ['The extra cost and hours of the team, backed by a quotation', 'The effects on schedule, budget, quality, risks and benefits', 'The name of the requester, their motive and the date of the request', 'The list of earlier changes and the decision taken on them'],
          answer: 'The effects on schedule, budget, quality, risks and benefits',
          why: 'A change affects more than money; the decider needs the whole picture. Requester, date and earlier changes belong in the log, not in the impact analysis.',
        },
        {
          q: 'The sponsor wants to approve every change personally. What is the advantage of delegated authority with limits per person?',
          options: ['Small changes are decided quickly and big ones reach the right person', 'The project stays within the agreed scope, because no more changes come in', 'The steering group also gets the small changes put to it for approval', 'The consultant gets more say over what belongs in the scope'],
          answer: 'Small changes are decided quickly and big ones reach the right person',
          why: 'The process stays light and what matters reaches whoever is responsible. Authority does not prevent changes and does not make the consultant the decider.',
        },
        {
          q: 'You want to spend fifteen minutes a week with the project manager on new change requests. What is the purpose?',
          options: ['Bundling the requests for the next steering group, so it reviews them together', 'Making a full impact analysis of the requests as they come in', 'Giving client requests priority over those of the team', 'Sorting the requests quickly into yes straight away, analyse first or no straight away'],
          answer: 'Sorting the requests quickly into yes straight away, analyse first or no straight away',
          why: 'Triage sorts quickly, so analysis time goes to the requests that deserve it. Bundling leaves requests waiting for weeks, and a full analysis of everything makes the process heavy.',
        },
      ],
      practice: [
        {
          q: 'A request comes in and you follow the change control process. Put the five steps in order.',
          kind: 'order',
          items: [
            'Capture the request in the change log',
            'Analyse the impact on plan, budget, quality, risk and benefits',
            'Let the person with the mandate decide',
            'Implement the approved change',
            'Tell those involved what was decided and what it means',
          ],
          why: 'First capture, then the impact, then the decision, then implement, and finally communicate.',
        },
        {
          q: 'You do the weekly triage of change requests. Match each outcome to when it fits.',
          kind: 'match',
          pairs: [
            ['Yes straight away', 'Small, within the mandate and fits the goal sentence'],
            ['Analyse', 'Bigger or uncertain: look at the impact first'],
            ['No straight away', 'The request falls outside the goal of the project'],
            ['Change log', 'One list with every request, its impact and the decision'],
          ],
          why: 'Triage sorts quickly into yes, analyse or no; the log keeps what became of each request.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a grid operator, on a project to improve work preparation. There is no change process. Requests come by email, in the corridor and in the stand-up, and nobody knows any more what has been promised. The schedule no longer matches reality.',
        ask: 'What do you propose to the project manager?',
        model: 'I propose a light change log: one tab with request, requester, impact, decision and who decided. Then delegated authority, for example the project manager up to two days, the sponsor up to 10% of the budget, and above that the steering group. Fifteen minutes of triage every Monday. First we put in everything already promised, and update the schedule.',
        rubric: [
          'Proposes a light change log',
          'Agrees delegated authority with limits',
          'Plans a fixed, short triage and cleans up existing promises',
        ],
        pushback: {
          lines: [
            '“Another list? We already have a risk register, an action list and a decision log.”',
            '“If I have to fill in a form for everything, people will just arrange it behind my back.”',
          ],
          model: '“Fair, it has to stay light. No form: one line per request, next to the decision log in the same file. Small things you decide yourself, straight away. Only what affects the end date or budget goes further. It is without a log that people arrange things behind your back, because then nobody knows what has already been promised.”',
          rubric: [
            'Acknowledges the worry about too many lists and bureaucracy',
            'Keeps the process as light as possible',
            'Explains why it gets worse without a log',
          ],
        },
      },
      sayIt: 'Explain to a client project manager in 60 seconds how a light change process works and who decides what.',
      terms: [
        { term: 'Change control', def: 'The fixed process for capturing, analysing, deciding, implementing and communicating changes.' },
        { term: 'Change log', def: 'The list of all change requests, their impact, the decision and who decided.' },
        { term: 'Impact analysis', def: 'Estimating what a change does to schedule, budget, quality, risks and benefits.' },
        { term: 'Delegated authority', def: 'Who may decide alone about changes, up to which limit.' },
        { term: 'Triage', def: 'Quickly sorting requests: yes straight away, analyse first, or no straight away.' },
      ],
    },
    {
      id: 'pm.run.replan',
      gist: 'Measure against the baseline plan and never change it quietly; the steering group decides a new plan, the sponsor the management reserve.',
      title: 'Replanning and reserves',
      pre: [
        {
          q: 'A project is three weeks behind on the critical path. Two tasks on that path are now planned in sequence. What usually costs the least money to win back time?',
          options: ['Running the two tasks partly at the same time, at more risk of rework', 'Putting extra people on both tasks, so they both finish sooner', 'Speeding up a task outside the critical path, so the total gets shorter', 'Replanning the project from scratch, with a new baseline plan'],
          answer: 'Running the two tasks partly at the same time, at more risk of rework',
          why: 'Overlapping (fast-tracking) costs mostly risk, not money. Extra people (crashing) cost money, and speeding up outside the critical path does not change the end date.',
        },
      ],
      parts: [
        {
          id: 'baseline',
          title: 'The baseline, and when to renew',
          teach: [
            'The baseline plan is the approved scope, schedule and budget together. You measure progress against it. Note: this is something different from the baseline measurement, the measured starting point of the process.\n\nYou do not change the baseline plan quietly. You measure against it, you report deviations, and only an approved change leads to a new baseline plan. Keep the old one, so you can show how the project changed.',
            'When do you make a new baseline plan? When the deviation is structural and the steering group chooses a new course, for example after an exception report: the report with which you ask the steering group for a decision when a limit is about to be exceeded. Not every month to keep the colours green; then you measure nothing any more.\n\nA sharp question: “Which plan are we measuring against now, and who approved it?”',
          ],
          why: [
            'A ruler that moves with what you measure never shows a deviation. Only when the plan stays fixed can you see how much the project deviates from it.',
            'A structural deviation stays, so the old plan no longer describes reality and a new course needs a new yardstick. For a temporary dip the plan should not change, because it recovers by itself.',
          ],
          simpler: [
            'Think of a scale whose zero you keep shifting so you land on your target weight. You never see yourself gaining. Hold the zero fixed and write down when you change it on purpose.',
            'Think of a route. If a bridge is closed for good, you choose a new route and use it from now on. If there is only short roadwork, you keep the old route and wait. It depends on how long it lasts.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'reserves',
          title: 'Two reserves',
          teach: [
            'A good budget has two reserves (PMI, PMBOK). The contingency reserve is for known risks that may not happen, such as a late supplier. It sits in the cost baseline, the budget the project manager steers on, and they manage it.',
            'The management reserve is for what nobody saw coming. It lies outside the cost baseline; using it needs a decision from the sponsor. Sources differ in the details; agree at the start which reserve sits where.\n\nWatch how fast the contingency reserve runs out. If 60% is used when half the work is done, the rest is probably too tight.',
          ],
          why: [
            'A known risk can be named and sized in advance, so the project manager can set money aside and release it as the risk occurs. That is why this reserve sits inside the budget they steer.',
            'The unforeseen is big and uncertain, so the decision about it belongs to someone with more money and overview than the project manager. How fast the contingency reserve is used shows early whether the budget is right.',
          ],
          simpler: [
            'Think of the kitchen drawer where a household keeps cash for small setbacks, a broken bulb or a forgotten birthday present. You know something will come, and you may dip into it without asking anyone.',
            'Think of a joint savings account that needs both partners to agree. For a leaking roof you decide together. And if the kitchen drawer is empty by spring, you know it was too small.',
          ],
          pictures: [
            {
              id: 'pm.run.replan.reserves',
              alt: 'Tree of the two reserves: contingency reserve for known risks inside the baseline, managed by the project manager; management reserve for the unforeseen, outside it, decided by the sponsor.',
            },
          ],
          ask: ['r2', 'r0'],
        },
        {
          id: 'levers',
          title: 'Winning time back',
          teach: [
            'If the schedule slips, you win time back on the critical path: the chain of tasks that determines the end date. What slows or speeds up outside that path does not change the end date.',
            'Crashing means putting extra people, overtime or money on critical-path tasks: it costs money, often from the reserve. Fast-tracking is doing tasks that were in sequence partly at the same time: it costs little money, but more risk that you have to redo work.\n\nAnd remember Brooks’s law (1975): extra people on a late project often make it later, because bringing them up to speed takes time.',
          ],
          why: [
            'The end date is the sum of the tasks that wait for each other. A task with slack may finish later without the end moving, so speeding it up gains nothing.',
            'Crashing buys time with money, fast-tracking with risk, because tasks that waited for each other now start without each other’s result. New people have to be brought up to speed first, which costs the time of those already working.',
          ],
          simpler: [
            'Think of a dinner where the soup takes longest. Chopping the salad faster does not help, as you can only eat when the soup is ready. To be faster, speed up the soup, not the salad.',
            'Think of a house move that runs late. Hiring extra movers costs money, and you first have to explain where everything goes. Packing the kitchen while the living room is still being moved is faster, but sometimes you must repack boxes.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a soft-drinks plant, on a project to improve a second filling line. Budget 200,000 euros, of which 25,000 is contingency reserve. The work is 50% done. 20,000 euros of contingency has been used on two late deliveries. On top of that the schedule is two weeks behind on the critical path: first install the new sensors (3 weeks), then train the operators (2 weeks). The project manager proposes hiring two extra technicians.',
            ask: 'How much of the contingency reserve is used, what does that tell you, and which option do you propose to win back time?',
            reveal: '20,000 / 25,000 = 80% used at 50% of the work: the reserve is running out faster than the work progresses. Report that now in the status.\n\nFor the time: look at fast-tracking first. Training can partly start on the sensors already installed, for less money and a small risk of a repeat session. Crashing with two technicians costs money from a reserve that is already tight, and bringing them up to speed takes time too. Put both options with cost and risk to the sponsor.',
          },
          ask: ['r1', 'c1'],
        },
      ],
      said: 'What you hear in projects: “We’ll just adjust the plan a bit, then we’re back on green.”',
      recall: [
        {
          q: 'Your 200-thousand-euro project has a 30-thousand contingency reserve and is half done. 18 thousand of the contingency reserve has been used. What percentage of the contingency reserve is gone, to compare with the 50% of work that is done?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the amount used by the whole contingency reserve and convert to a percentage.',
          why: '18 / 30 = 0.6 = 60%: more than the 50% of work done, an early signal that the reserve is getting too tight.',
        },
        {
          q: 'The critical path is two weeks behind and there is no money left, but two tasks now in sequence could partly overlap. Which lever fits?',
          options: ['Crashing with extra technicians on the critical path, at extra cost', 'Speeding up a task outside the critical path, at little cost', 'Fast-tracking: overlapping the tasks, at more risk of rework', 'Adjusting the baseline plan to the new end date, so the delay disappears'],
          answer: 'Fast-tracking: overlapping the tasks, at more risk of rework',
          why: 'Fast-tracking costs little money but more risk, and fits when there is no money. Crashing costs money; speeding up off the critical path does not help; quietly changing the baseline makes the delay vanish only on paper.',
        },
        {
          q: 'Two late deliveries have used up the contingency reserve. An unforeseen problem costs another 10 thousand. Who decides it comes out of the management reserve?',
          options: ['The sponsor, because the management reserve sits outside the project manager’s budget', 'The project manager, because they manage the contingency reserve and this falls under their budget', 'The steering group, but after a new baseline plan is approved', 'The supplier, through a claim for the late deliveries'],
          answer: 'The sponsor, because the management reserve sits outside the project manager’s budget',
          why: 'The management reserve is for what nobody saw coming and sits outside the cost baseline; using it needs a decision from the sponsor. The project manager manages only the contingency reserve.',
        },
        {
          q: 'After an exception report the project is structurally two weeks behind and the steering group chooses a new course. What do you do with the baseline plan?',
          options: ['Adjust the plan month by month, so the colours stay green', 'Get a new baseline plan approved and keep the old one', 'Leave the old baseline as it is and update the forecast', 'Replace the old baseline and discard it, the new one is the truth'],
          answer: 'Get a new baseline plan approved and keep the old one',
          why: 'A structural change of course calls for an approved new baseline plan, with the old one kept to show how the project changed. Adjusting monthly to stay green means you no longer measure anything.',
        },
      ],
      practice: [
        {
          q: 'A project is behind and the steering group considers a new baseline plan. Which situations justify it? Select all that apply.',
          kind: 'all',
          options: [
            'The deviation is structural and the steering group chooses a new course after an exception report',
            'The project manager wants the colours in the report to turn green again',
            'The project has taken a new course that the steering group has approved',
            'A supplier is a week late, but the team makes it up without a decision',
          ],
          answers: [
            'The deviation is structural and the steering group chooses a new course after an exception report',
            'The project has taken a new course that the steering group has approved',
          ],
          why: 'A new baseline plan belongs to a structural deviation with an approved new course. Wanting green or a small delay the team makes up does not justify it.',
        },
        {
          q: 'You explain how to speed up the critical path and what the reserves do. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Contingency reserve', 'For known risks, inside the cost baseline, managed by the project manager'],
            ['Management reserve', 'For the unforeseen, outside the cost baseline, decided by the sponsor'],
            ['Crashing', 'Extra people, overtime or money on critical-path tasks'],
            ['Fast-tracking', 'Doing tasks partly at the same time, with more risk of rework'],
          ],
          why: 'The two reserves differ in who decides about them; crashing costs money and fast-tracking costs risk.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a cable manufacturer. Over the last three months the project manager has adjusted the schedule four times. Each time the end date moved later and the status stayed green. The sponsor asks you: “How are we actually doing?”',
        ask: 'What do you answer, and what do you propose?',
        model: '“Honestly: against the original plan we are seven weeks behind. The schedule was adjusted four times without a decision, so green means little now. I propose we show the deviation against the first approved plan. Then you choose a new course in the steering group, and after that we measure against that new baseline plan.” Beforehand I tell the project manager what I am going to say.',
        rubric: [
          'Gives the deviation against the approved plan honestly',
          'Explains why quiet adjustments make the status meaningless',
          'Proposes a decision on a new baseline plan and tells the project manager first',
        ],
        pushback: {
          lines: [
            '“A schedule is a living document, isn’t it? Of course we adjust it when we know more.”',
            '“If you report seven weeks behind now, it will look like I did everything wrong.”',
          ],
          model: '“True, the schedule lives, and adjusting it is good. The sponsor just needs to see it happen and approve it. We present it as a choice: why it slipped and what the new date is. Then there’s a plan everyone chose, and that is stronger than four quiet adjustments.”',
          rubric: [
            'Acknowledges that plans may change',
            'Holds on to visible, approved replanning',
            'Offers a form that saves their face',
          ],
        },
      },
      sayIt: 'Explain to a project manager in 60 seconds what a baseline plan is and why you don’t adjust it quietly.',
      terms: [
        { term: 'Baseline plan', def: 'The approved scope, schedule and budget you measure progress against.' },
        { term: 'Contingency reserve', def: 'Money and time inside the cost baseline for known risks, managed by the project manager.' },
        { term: 'Management reserve', def: 'A reserve outside the cost baseline for what nobody saw coming; the sponsor decides on it.' },
        { term: 'Crashing', def: 'Putting extra people, overtime or money on the critical path to win time; costs money.' },
        { term: 'Fast-tracking', def: 'Doing tasks planned in sequence partly at the same time; costs little money but more risk.' },
        { term: 'Critical path', def: 'The chain of tasks that sets the end date: a delay there moves the end date.' },
      ],
    },
    {
      id: 'pm.run.rescope',
      gist: 'Decide whether to adjust or stop on future costs and benefits; what is already spent does not count.',
      title: 'Adjust course or stop',
      pre: [
        {
          q: '150 thousand euros has already gone into a project. Finishing costs another 90 thousand and the expected return has dropped to 60 thousand. What counts in the decision to carry on?',
          options: ['The 150 thousand already spent, because that is the investment', 'The 150 thousand already gone plus the 90 thousand still to come', 'The 90 thousand still to come, against the 60 thousand return', 'The time and effort the team has already put in'],
          answer: 'The 90 thousand still to come, against the 60 thousand return',
          why: 'What has been spent does not come back. Only future costs and returns change with your decision.',
        },
      ],
      parts: [
        {
          id: 'case',
          title: 'Is the project still worth it?',
          teach: [
            'Sometimes not only the plan no longer holds, but the goal too. The market changes, a new director chooses differently, or the expected saving turns out much smaller. Then the question is no longer “how do we finish it?” but “should we still finish it, and in what form?”\n\nPRINCE2 calls this continued business justification: the project must stay worth it at every moment, not only at the start.',
            'Test the decision against the business case: the justification of costs, returns and risks. Update it using only future costs and returns. If finishing costs another 20,000 euros and then returns 30,000, continuing is worth 10,000, whatever has already been spent.\n\nIn DMAIC the scope may change after Analyse if the cause turns out to lie elsewhere, at the tollgate and not unnoticed.',
          ],
          why: [
            'A decision to start rests on expected costs and returns. If those change, the trade-off changes, even if the plan still holds.',
            'A decision only changes what is still to come. What has already been spent is fixed whether you continue or stop, so it cannot make the difference between the two choices.',
          ],
          simpler: [
            'Think of a house you are renovating. If halfway it is clear the neighbour is building a block in front of your view, you wonder whether the expensive conservatory still makes sense. The building plan holds, but the reason is gone.',
            'Think of a long drive. On the way you do not ask how far you have already come, only whether the stretch still ahead is worth it, now it rains and a road is closed. The kilometres behind you cannot be driven back.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sunk',
          title: 'Sunk costs and escalation',
          teach: [
            'Two traps keep bad projects alive. Sunk costs are costs that have already been incurred and will not come back. Arkes and Blumer (1985) showed that people who have already paid or invested keep going longer, even when it no longer pays.',
            'Escalation of commitment is investing more and more in a chosen course because you chose it yourself (Staw, 1976). “We can’t stop now, we’re in so deep already.”',
          ],
          why: [
            'Stopping turns money already spent into a certain loss, which hurts more than a new outlay of the same size. Carrying on keeps the hope of earning it back alive.',
            'Whoever chose a course feels their own judgement at stake. Investing more then seems wiser than admitting the choice was wrong.',
          ],
          simpler: [
            'Think of an empty cinema showing a bad film. You stay because you paid. But whether you stay or leave, the money is gone: only the question whether you value the rest of the film belongs in the decision.',
            'Think of someone in a casino who stakes once more after each loss, to win it back. They bet more and more on the same spot, because stopping feels like admitting the first bet was wrong.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'kill',
          title: 'Kill criteria and other options',
          teach: [
            'Protect yourself with kill criteria: conditions agreed at the start under which the project stops or is reviewed. For example: “If after eight weeks the pilot removes less than 5% downtime, we review the approach.” Agreeing beforehand is easier than in the middle of the project.',
            'There are usually more options than going on or stopping. Shrink the scope to the part with the most value. Pause until a condition is met. Or steer towards another goal that does have value.\n\nStopping is not failing if you do it well: record what you learned, hand over what is usable, and thank the team visibly.',
          ],
          why: [
            'Beforehand nobody has put money or reputation into the course yet, so the judgement is sober. In the middle of the project every limit feels like an attack on whoever chose the course.',
            'A project is a bundle of parts, and not every part loses equal value. By choosing what still pays off you keep the part that still returns and let go of the part that no longer does.',
          ],
          simpler: [
            'Think of a mountain hike where you agree: at two o’clock we turn around, whatever happens. It is much easier to decide that at home at the table than struggling on a slope just below the summit.',
            'Think of a garden that has grown too big. You need not keep everything or tear it all out. You keep the patch you enjoy and let the rest quietly overgrow. That is how you shrink the garden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'ask',
          title: 'Daring to ask the question',
          teach: [
            'What goes wrong: nobody dares to say it, because the sponsor came up with the project. As an outsider you can ask the question, carefully and first in private.\n\nExperts differ on who should prepare the decision. Some bring in an independent reviewer, because the team itself is too involved. A sharp question: “If we had to choose today whether to start this project, with what we know now, would we do it?”',
          ],
          why: [
            'Someone who thought up the project has their face in it, and their team dares not contradict them. An outsider has less to lose and can ask the question without anyone having to lose face.',
          ],
          simpler: [
            'Think of a new colleague who asks without judgement: why do we actually do it this way? Everyone who has done it that way for years feels almost forced to defend it. A newcomer can ask the questions the rest dare not start.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a building-materials wholesaler, on a project to redesign the warehouse. 150,000 euros have been spent. Finishing costs another 80,000 euros. The expected saving was 120,000 euros a year, but because the largest customer is leaving it is now 60,000 euros a year. The business case counts two years. The sponsor says: “We’ve already spent 150,000, we’re just going to finish this.”',
            ask: 'Is continuing still worthwhile, and how do you raise it with the sponsor?',
            reveal: 'Only the future counts: 60,000 × 2 = 120,000 euros return against 80,000 euros cost, so continuing still yields 40,000 euros. The 150,000 doesn’t count.\n\nSo continuing is defensible, but for the right reason. Say in private: “I think finishing is right, but not because of what is already spent. With the new numbers it still yields 40,000. Shall we also check whether a smaller version yields more?”',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “We’re in so deep now, stopping isn’t an option any more.”',
      recall: [
        {
          q: 'Finishing costs another 90 thousand euros. The sponsor counts on a return of 70 thousand a year, over two years. 150 thousand has already been spent. What does carrying on still yield net, in thousands of euros?',
          number: 50,
          tolerance: 1,
          unit: 'thousand euros',
          hint: 'Count only what is still to come: the return over both years minus the cost of finishing.',
          why: '70 × 2 = 140; 140 − 90 = 50 thousand euros. The 150 already spent does not count.',
        },
        {
          q: 'The sponsor of a warehouse project says: “We have already spent 150 thousand, so we are finishing this.” Where does that reasoning go wrong?',
          options: ['The 150 thousand does count, because it is the investment that has to be earned back', 'The 150 thousand is gone whatever you decide, so it does not belong in the weighing', 'Stopping with such a large amount is failing, so carrying on is wiser', 'The project is too far along to build a good business case any more'],
          answer: 'The 150 thousand is gone whatever you decide, so it does not belong in the weighing',
          why: 'Sunk costs do not change with your decision. Only what is still to come counts; stopping is not failing if you do it well and learn from it.',
        },
        {
          q: 'You are helping a sponsor at the start of a twelve-month improvement project. They think kill criteria are unnecessary: “we’ll decide when the time comes.” Which argument is strongest?',
          options: ['Kill criteria replace the business case, so it does not need updating', 'PRINCE2 requires kill criteria for projects with a fixed budget', 'With kill criteria the steering group is sure the project stays within budget', 'Escalation of commitment plays a part mid-project; in advance it does not'],
          answer: 'Escalation of commitment plays a part mid-project; in advance it does not',
          why: 'Agreeing in advance is easier than in the middle of the project, where you invest more and more because you chose the course yourself. Kill criteria do not replace the business case and do not guarantee a budget.',
        },
        {
          q: 'A warehouse project has used half the budget and the expected saving has halved. Which question do you ask the sponsor in private?',
          options: ['“Would we start this project today, knowing what we know now?”', '“How much have we already spent, compared with the budget?”', '“Could we still save the project by expanding the team?”', '“Who thought of this project and who has to finish it?”'],
          answer: '“Would we start this project today, knowing what we know now?”',
          why: 'That question looks only at the future, without the weight of earlier choices. The spending or expanding the team keep the focus on the past or on carrying on.',
        },
      ],
      practice: [
        {
          q: 'A sponsor doubts whether a project should continue. Which of these amounts count in that decision? Select all that apply.',
          kind: 'all',
          options: [
            'What finishing will still cost',
            'What has been spent so far',
            'The expected return once the project is finished',
            'The hours the team has already put in',
          ],
          answers: [
            'What finishing will still cost',
            'The expected return once the project is finished',
          ],
          why: 'Only what is still to come changes through the decision. What has already been spent, in money or hours, is sunk and does not belong in it.',
        },
        {
          q: 'You discuss a stalled project with a colleague. Match each term to its description.',
          kind: 'match',
          pairs: [
            ['Sunk costs', 'Costs that have already been incurred and will not come back'],
            ['Escalation of commitment', 'Investing more and more because you chose the course yourself'],
            ['Kill criteria', 'Conditions agreed beforehand under which the project stops or is reviewed'],
            ['Continued justification', 'The project must stay worth it at every moment'],
          ],
          why: 'The first two are traps that keep bad projects alive; kill criteria and continued justification are your protection against them.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a grid operator. A project to introduce a new planning system has been running for a year. Head office has now decided that in eighteen months all regions will move to one different system. The sponsor, who started the project, wants to “just carry on”.',
        ask: 'What do you do?',
        model: 'First in private with the sponsor: “With head office’s decision the business case changes. Would we start this project today, knowing what we know now?” Then I update the business case with only future costs and returns. I lay out three options: continue, shrink to what stays usable in the new system, or stop and hand over the lessons. With a recommendation, and the decision with the steering group.',
        rubric: [
          'Asks the question first in private, carefully',
          'Updates the business case with only future costs and returns',
          'Lays out several options with a recommendation',
        ],
        pushback: {
          lines: [
            '“We’ve put a year and half a million into this. If we stop now, it was all for nothing.”',
            '“You’ve only been here three months. You don’t understand what this project means for the region.”',
          ],
          model: '“That year wasn’t for nothing: the process improvements and the data stay. But that money won’t come back, whatever we choose. The only question is what the next eighteen months deliver. I don’t know everything about the region, which is why I want to work out the options with you, not without you.”',
          rubric: [
            'Acknowledges what has already been achieved',
            'Explains that sunk costs don’t count',
            'Acknowledges their knowledge and invites them to work out the options together',
          ],
        },
      },
      sayIt: 'Explain to a sponsor in 60 seconds what sunk costs are and why they don’t count in the decision to continue.',
      terms: [
        { term: 'Continued business justification', def: 'PRINCE2: the project must stay worthwhile at every moment.' },
        { term: 'Sunk costs', def: 'Costs already incurred that will not come back, whatever you decide.' },
        { term: 'Escalation of commitment', def: 'Investing more and more in a chosen course because you chose it yourself (Staw, 1976).' },
        { term: 'Kill criteria', def: 'Conditions agreed at the start under which the project stops or is reviewed.' },
        { term: 'Business case', def: 'The reasoning behind a project: costs, returns and risks.' },
      ],
    },
    {
      id: 'pm.run.rhythm',
      gist: 'A project runs on three meetings: stand-up, weekly meeting and steering group; agendas ask for decisions, minutes hold only decisions and actions.',
      title: 'A meeting rhythm that works',
      pre: [
        {
          q: 'Which steering group agenda item, the meeting where the sponsor takes the big decisions, is most likely to produce a decision?',
          options: ['“Pilot in region North: how are progress and schedule going?”', '“Pilot: what results do we have so far and what do we make of them?”', '“Pilot: extend to region North from week 12, yes or no?”', '“What does the pilot mean for the next phase of the project?”'],
          answer: '“Pilot: extend to region North from week 12, yes or no?”',
          why: 'Only an item that asks for a yes or no produces a decision; an open question about progress, results or the next phase produces a conversation.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three meetings',
          teach: [
            'A project without a fixed rhythm lives on loose mails and corridor chats. A project runs on three meetings. A stand-up: 15 minutes standing at a whiteboard, two or three times a week, where each person says what they finished, what is next and what blocks them. It comes from agile methods such as Scrum: working in short rounds.',
            'A weekly team meeting, 45 to 60 minutes: progress, blockers, decisions needed. And a steering group every four to six weeks, 60 to 90 minutes: the sponsor, the senior manager who owns the goal and budget, plus a few department heads.',
          ],
          why: [
            'Short and frequent keeps blockers small: what jams today the rest hears within a few days instead of weeks. Standing, it stays short on its own.',
            'Each meeting has a different pace and a different question: the team runs on days, the steering group decides over weeks. That way every question reaches the meeting that can decide on it.',
          ],
          simpler: [
            'Think of a football team that gathers briefly before the match: who plays where, who is injured. No long explanation, only what is needed now. A stand-up is that short huddle.',
            'Think of a ship. The crew hands over at every watch, the officers meet weekly, and the captain reviews the route with the owner every few weeks. Each meeting asks its own question at its own pace.',
          ],
          pictures: [
            {
              id: 'pm.run.rhythm.three',
              alt: 'Table of the three project meetings: stand-up, weekly team meeting and steering group, each with duration and frequency.',
            },
          ],
          ask: ['r3'],
        },
        {
          id: 'agenda',
          title: 'Agendas that end in decisions',
          teach: [
            'Agendas that end in decisions. Label each item: to decide, to discuss or to inform.\n\nWrite decision items as a question: “Do we extend the pilot to region North from week 12?”',
            'Send the agenda two days before, with a decision note: one page with the question, the options, your recommendation and the deadline. Information items go in a written update, not in the meeting.',
          ],
          why: [
            'An open topic invites talking and a yes-or-no question invites choosing. Whoever knows what is asked comes prepared and the meeting ends with an answer.',
            'Everyone can read alone and faster than listening. The meeting time you save this way can go to what only works together: choosing.',
          ],
          simpler: [
            'Think of a group of friends asking: where shall we eat? The talk lasts an hour. Ask: Italian or Thai, vote now? Then it is done in a minute. A decision item as a question works like that.',
            'Think of a tax adviser who asks you to send your papers beforehand. The appointment can then be about the choices, not about reading receipts aloud. What you can read, you need not hear together.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'minutes',
          title: 'Minutes and actions',
          teach: [
            'The minutes are the written record of a meeting. Keep them to decisions and actions, nothing else: what was decided, who does what by when. Send them the same day.',
            'Start the next meeting with the actions. When actions keep slipping, that tells you more about the project than any status slide. Ask the sharp question: “Which of last week’s actions are done?”',
          ],
          why: [
            'A short record is read and acted on, a full record is not. With an owner and a date on every action, everyone knows who has to do it and when it will be checked.',
            'An action that is not followed up goes undone, because nobody notices. Starting with the actions shows that agreements matter.',
          ],
          simpler: [
            'Think of a note for the colleague who covers for you on holiday: only what they must do and by when. Nobody wants the whole story. A short note gets used, a long record stays in a drawer.',
            'Think of the agreement to fix the sink next week. If nobody asks the week after whether it is done, the leak stays. A short question at the start keeps the promise alive.',
          ],
          example: {
            kind: 'worked',
            text: 'A project to cut downtime (the hours a line stands still when it should run) at a beverage plant. Stand-up Monday and Thursday 08:30 at the board on the shop floor, 15 minutes, five people.\n\nWeekly meeting Tuesday 13:00, 45 minutes: 10 minutes actions, 15 minutes progress against the one-page plan, 15 minutes two decisions (which line next, whether to involve the supplier), 5 minutes next week. Steering group every five weeks, 60 minutes, three decision items, a decision note sent on Friday before.\n\nAfter the first steering group, the minutes fit on half a page: three decisions, four actions, sent at 16:00 the same day.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'people',
          title: 'Meeting fatigue and cancelling sponsors',
          teach: [
            'The people side: people at the client drown in meetings. Every meeting you add costs them hours. Keep yours short, start on time, stop early if you can, and cancel if there is nothing to decide.\n\nIf the sponsor keeps cancelling the steering group, that is a signal, not bad luck. Ask: “Is this still the right moment, or should we find another way for you to decide?”',
            'What goes wrong: the weekly meeting grows to twelve people who only listen, and the steering group becomes a slide show where nothing is decided.\n\nExperts differ on how often to meet. Agile teams, who work full time in short rounds, swear by a daily stand-up; client teams who take part part-time often manage with two a week. Test it: if a stand-up keeps running past 15 minutes, or nobody ever names a blocker, change the form.',
          ],
          why: [
            'Hours in meetings come out of the actual work, and whoever is already full feels an extra meeting as a burden. Whoever keeps cancelling shows that the rhythm does not fit their agenda.',
            'A meeting tends to grow until everyone is in it, including those with nothing to decide. Without a decision it becomes a round of reading out, which costs time with no return.',
          ],
          simpler: [
            'Think of a neighbourhood association that meets every week. Whoever already has two clubs often cancels and then drops out altogether. Looking at whether another form fits keeps them involved.',
            'Think of an office where everyone must listen in on every phone call, even those between two people. Most sit idle while the hours drain away. It works better when only those concerned join the call.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “Another meeting? I already spend half my week in meetings about meetings.”',
      recall: [
        {
          q: 'After the weekly meeting you write the minutes. What goes into them?',
          options: ['Who said what, so it can be traced later how the decision came about', 'The slides and the figures that were shown in the meeting', 'The decisions and the actions, with an owner and a date', 'The agenda of the next meeting with the preparation per person'],
          answer: 'The decisions and the actions, with an owner and a date',
          why: 'Short minutes with decisions and actions with owner and date get read and carried out. A full record of who said what is too long to read.',
        },
        {
          q: 'For the steering group you have three information items and one decision. Where do the information items belong?',
          options: ['As a warm-up to open the steering group, so everyone is up to date', 'In a written update, so the meeting time goes to the decision', 'In any other business at the end, if there is time left', 'In the team’s stand-up, where they will be heard fastest'],
          answer: 'In a written update, so the meeting time goes to the decision',
          why: 'Meeting time is for discussing and deciding; everyone can read on their own. Any other business or a stand-up gives the items no place where they achieve anything.',
        },
        {
          q: 'The sponsor cancels the steering group for the second time. What do you do?',
          options: ['Hold the steering group without them and send them the minutes afterwards', 'Plan a new date and trust that it will work out this time', 'Ask their line manager whether they should hand over the role of sponsor', 'Ask them whether they need another way to take decisions'],
          answer: 'Ask them whether they need another way to take decisions',
          why: 'Repeated cancelling is a signal; you raise it and keep the decisions moving. Meeting without them or going over their head destroys trust.',
        },
        {
          q: 'You are starting a project and want a stand-up at the board. What is such a meeting for?',
          options: ['Checking in fifteen minutes what is done, what is next and what is blocked', 'Discussing the plan for the coming months at length with the whole team', 'Informing the sponsor about the status and the decisions needed', 'Revising the team’s priorities and redistributing the tasks'],
          answer: 'Checking in fifteen minutes what is done, what is next and what is blocked',
          why: 'Short and often, so blockers surface within days instead of weeks. Planning and decisions belong in the weekly meeting and the steering group.',
        },
      ],
      practice: [
        {
          q: 'You explain to a new colleague how the project’s meetings differ. Match each meeting to what belongs there.',
          kind: 'match',
          pairs: [
            ['Stand-up', 'Short and standing: what is done, what is next and what blocks you'],
            ['Weekly team meeting', 'Progress, blockers and decisions needed'],
            ['Steering group', 'Decisions by the sponsor and senior managers, every four to six weeks'],
            ['Minutes', 'Record with only decisions and actions, sent the same day'],
          ],
          why: 'Each meeting has its own pace and question; the minutes record what was decided and who does what.',
        },
        {
          q: 'You prepare a decision item for the steering group. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Label the item as to decide, to discuss or to inform',
            'Write the decision item as a yes-or-no question',
            'Make the decision note with the question, the options, your advice and the deadline',
            'Send the agenda and the note two days before',
          ],
          why: 'First you decide what kind of item it is, then you phrase it as a question, then you work it out and send it in time.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the company that runs the regional power network. Your weekly project meeting has grown to 90 minutes with twelve people, half of whom only listen. Decisions keep being postponed to “next week”.',
        ask: 'What do you change?',
        model: 'I’d cut it back to the five people who do the work, 45 minutes, with every item labelled decide, discuss or inform. Information goes in a short written update for the others. Decision items get a one-page note two days before, and the minutes list only decisions and actions, sent the same day.',
        rubric: [
          'Shrinks the meeting to the people who act',
          'Labels items and moves information to a written update',
          'Prepares decisions in advance and records them the same day',
        ],
        pushback: {
          lines: [
            '“If you cut people from the meeting, they’ll feel left out. Everyone here wants to stay informed.”',
            '“We postpone decisions because we need more information. That’s just being careful.”',
          ],
          model: '“Staying informed matters, and they will be: a short written update every Friday. The meeting becomes 45 minutes, for the people who decide. If we need more information for a decision, we name what and by when, so next week it actually gets decided.”',
          rubric: [
            'Acknowledges the wish to stay informed and be careful',
            'Holds to a smaller meeting for decisions',
            'Proposes a concrete alternative and a deadline for information',
          ],
        },
      },
      sayIt: 'Explain to a client team lead in 60 seconds the meeting rhythm of your project and why each meeting exists.',
      terms: [
        { term: 'Stand-up', def: 'A 15-minute standing check at the board: done, next, blocked.' },
        { term: 'Steering group', def: 'The sponsor and senior managers who meet every few weeks to take the decisions the team can’t.' },
        { term: 'Sponsor', def: 'The senior manager who owns the project’s goal and budget and takes its big decisions.' },
        { term: 'Decision note', def: 'One page with the question, options, a recommendation and the deadline.' },
        { term: 'Minutes', def: 'The written record of a meeting: decisions and actions with owner and date.' },
      ],
    },
    {
      id: 'pm.run.team',
      gist: 'Leading without power works with what you have: clarity, help and recognition, and concrete promises people make themselves in public.',
      title: 'Leading without authority',
      pre: [
        {
          q: 'A maintenance engineer at the client misses a deadline in your project for the second time. What do you think of first?',
          options: ['Their motivation, because the first time was already a warning', 'Their capacity: their day job probably takes priority', 'Their skills, because they may not understand the task', 'A talk with their line manager, before you ask them anything'],
          answer: 'Their capacity: their day job probably takes priority',
          why: 'Client staff do projects next to their job; when it gets busy, the project loses. Start from capacity, not attitude.',
        },
      ],
      parts: [
        {
          id: 'power',
          title: 'Steering without being the boss',
          teach: [
            'Leading without authority means getting work done by people who don’t report to you. Your team reports to their line manager, the boss who sets their priorities and appraises them. You lead with what you have: clarity, help and credit.\n\nPeople work on a project when it solves their own pain, when progress is visible, and when their name is on the success. Ask early: “What would make this project worth it for you?”',
            'A commitment that holds is small, specific and in their own words. Not “can you look at the data?” but “what can you have by Thursday?”\n\nLet them say it aloud in the team meeting and write it on the board. Then check it at the next meeting. People tend to keep promises they made in public; the psychologist Robert Cialdini calls this commitment and consistency.',
          ],
          why: [
            'You cannot punish or reward anyone with pay, so only what the other person wants themselves works. Whoever sees what it gives them makes time for it of their own accord.',
            'Whoever says something aloud before colleagues does not want to look inconsistent. A promise that comes from them feels like their own word, and that is harder to break.',
          ],
          simpler: [
            'Think of a volunteer at the sports club: the chair cannot order them around. They come because they enjoy it, their work is seen and they feel at home. A project team without authority works the same way.',
            'Think of someone who tells friends they are going to quit smoking. Now they know, which makes sticking to it easier than a silent resolution. A commitment before the team works that way.',
          ],
          ask: ['r1'],
        },
        {
          id: 'capacity',
          title: 'When someone does not deliver',
          teach: [
            'When someone doesn’t deliver, assume capacity before attitude. Capacity is the hours someone really has free for your project, next to the day job. Ask in a one-on-one, a private talk between the two of you: “I noticed the analysis isn’t there. What’s in the way?”',
            'Often it’s the day job, a manager who doesn’t know, or an unclear task. Help remove it: a smaller piece, a clearer task, or a call to their manager for time.\n\nMake capacity explicit at the start: “four hours a week, Tuesday morning, agreed with your manager” beats “they’ll help where they can”. Someone at 20% on your project has one day a week, minus meetings.',
          ],
          why: [
            'Often the cause is the day job taking priority, not unwillingness. A question about the obstacle brings out the real reason, whereas a why-question calls up a defence.',
            'An agreement with hours and a moment can be checked, “where they can” cannot. Whoever fixes it at the start prevents the manager later saying they never knew about it.',
          ],
          simpler: [
            'Think of a neighbour who promised to help you move but does not show up. If you ask “why did you leave me hanging?”, they defend themselves. If you ask “what came up?”, you hear their car broke down.',
            'Think of a babysitter: “I will drop by sometimes” does not help you, “Tuesday from four to six” does. Then you can plan your week. Hours for a project team member work the same way.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'manager',
          title: 'Line manager, credit, pitfall',
          teach: [
            'If it keeps happening, talk to their manager, but tell the person first: “I’m going to ask your manager whether you can get the four hours a week we agreed. Is that OK with you?” Never go around someone.\n\nAnd give credit loudly: in the steering group, the meeting with the sponsor and other senior people, name who did the work. Visible praise from senior people is one of the few rewards you can hand out.',
            'A common failure: the consultant quietly does the client’s tasks to stay on schedule. The plan looks fine, but nobody at the client can run it later. Ask yourself weekly: “Whose hands did this week’s work?”',
          ],
          why: [
            'Whoever finds out you went behind their back to their boss no longer trusts you. Visible praise is what you can give, and when senior people name someone, it weighs heavily for that person.',
            'Doing the work yourself does not solve the capacity shortage but hides it. When you leave, the knowledge goes too, and the client is left without what they were meant to learn.',
          ],
          simpler: [
            'Think of a colleague who complains about you to the boss without telling you first. You feel betrayed. If the boss instead says at the drinks that you did it, you feel seen.',
            'Think of a parent who does a child’s homework: the assignment is in on time and the grade is good. At the exam it turns out the child learned nothing. The client is that child.',
          ],
          example: {
            kind: 'worked',
            text: 'At a food plant, the maintenance engineer Ahmed was to deliver a breakdown list by Thursday. It’s Monday, nothing.\n\nYou ask him for coffee: “The list isn’t there yet. What’s in the way?” He says two breakdowns last week ate his time and his manager asked him to prioritise them. You agree to cut the task: only the top 10 breakdowns of line 3, by Wednesday.\n\nThen you ask his manager for the four hours a week agreed at the start, after telling Ahmed you would. On Wednesday the list is there. In the steering group you say: “Ahmed’s list shows 60% of the downtime comes from three causes.”',
          },
          ask: ['r2', 'r3', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Sorry, I just haven’t had time. The day job comes first, you know.”',
      recall: [
        {
          q: 'A planner has not delivered the analysis. How do you open the conversation with them?',
          options: ['“I saw the analysis isn’t there yet. Why didn’t you do it?”', '“I saw the analysis isn’t there yet. What is in the way?”', '“I saw the analysis isn’t there yet. Do you still have time for this project?”', '“I saw the analysis isn’t there yet. Shall I discuss it with your line manager?”'],
          answer: '“I saw the analysis isn’t there yet. What is in the way?”',
          why: 'It looks for the obstacle instead of someone to blame, and usually finds it. Why-questions invite defence; involving the line manager can come only after you have told them.',
        },
        {
          q: 'You want a team member to keep a commitment. Which approach works best?',
          options: ['A small, specific task that they name themselves, out loud in the meeting', 'An email with the agreement, with their line manager in cc', 'A large task with a generous deadline, so they have plenty of time to deliver it', 'A phone agreement that you later include in the minutes'],
          answer: 'A small, specific task that they name themselves, out loud in the meeting',
          why: 'People keep specific promises they made themselves in public. An email from you or a big task with a distant deadline does not make the promise theirs.',
        },
        {
          q: 'A team member has not got round to the project for three weeks because their day job comes first. You want to ask their line manager for four hours a week. What do you do first?',
          options: ['Go straight to the line manager, the hours were agreed, remember', 'Send the line manager an email with the team member in cc', 'Wait for the next steering group and raise it there', 'Tell the team member that you are going to do this, and why'],
          answer: 'Tell the team member that you are going to do this, and why',
          why: 'Going around someone destroys trust; telling them first keeps it whole. The email with cc or the steering group come afterwards.',
        },
        {
          q: 'A planner has delivered the fault list. How do you make their contribution visible to the senior people?',
          options: ['In private, so nobody feels left out', 'Out loud, including in the steering group', 'In the final report, where it is recorded for good', 'With a personal thank-you once the project is over'],
          answer: 'Out loud, including in the steering group',
          why: 'Visible recognition from senior people is one of the few rewards you can give. In private or at the end of the project it loses that effect.',
        },
      ],
      practice: [
        {
          q: 'You practise with a colleague how to handle a team member who does not deliver. Match each situation to the best response.',
          kind: 'match',
          pairs: [
            ['A team member misses a deadline for the first time', 'Ask what is in the way, without blaming'],
            ['The team member’s day job keeps taking priority', 'Make the task smaller or ask the line manager for time'],
            ['You are going to ask the line manager for hours', 'Tell the team member first that you will do so'],
            ['The work is done', 'Name the person out loud before senior people'],
          ],
          why: 'At every step you stand beside the person: find the obstacle, be honest about the line manager and make the result visible.',
        },
        {
          q: 'Which things help a team member keep a commitment? Choose all that apply.',
          kind: 'all',
          options: [
            'Making the task bigger than they named themselves, to be sure',
            'Having them say the commitment aloud in the team meeting',
            'Writing the commitment on the board and checking it at the next meeting',
            'Making the task small and specific, with a clear moment',
            'Putting the agreement in an email to their line manager, without mentioning it in the meeting',
          ],
          answers: [
            'Having them say the commitment aloud in the team meeting',
            'Writing the commitment on the board and checking it at the next meeting',
            'Making the task small and specific, with a clear moment',
          ],
          why: 'Small, specific, in their own words and in public: that makes the promise theirs and it gets followed up.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company. A senior planner on your team is clearly capable, but stays silent in meetings and delivers late. A colleague tells you they weren’t asked whether they wanted to join the project.',
        ask: 'What do you do?',
        model: 'Talk to them one-on-one, without blaming. “I heard you were put on this project without being asked. How is it for you?” Then ask what would make it worth their time, and whether their workload allows it. Agree something small and specific they want to own, and if time is the problem, raise it with their manager after telling them.',
        rubric: [
          'Opens a one-on-one conversation without blame',
          'Asks what would make the project worth it for them',
          'Agrees a small, specific commitment and handles capacity openly',
        ],
        pushback: {
          lines: [
            '“Nobody asked me if I wanted this. I have a full job already. This project comes on top.”',
            '“And frankly, I’ve seen five of these projects come and go.”',
          ],
          model: '“That’s fair, someone should have asked you, and I’m sorry nobody did. Your experience is exactly why I need you. What would make it worth your time? If we can take something off your plate, I’ll ask your manager this week.”',
          rubric: [
            'Acknowledges that they were not asked and have a full job',
            'Makes clear why their part matters',
            'Proposes a concrete change that makes it workable for them',
          ],
        },
      },
      sayIt: 'Explain to a new consultant in 60 seconds how you get client staff to deliver when they don’t report to you.',
      terms: [
        { term: 'Leading without authority', def: 'Getting work done through clarity, help and credit, not hierarchy.' },
        { term: 'Line manager', def: 'The boss a team member actually reports to, who sets their priorities.' },
        { term: 'Commitment', def: 'A small, specific promise someone makes in their own words.' },
        { term: 'Capacity', def: 'The hours someone really has free for the project, next to the day job.' },
        { term: 'One-on-one', def: 'A private conversation between two people, away from the group.' },
      ],
    },
    {
      id: 'pm.run.conflict',
      gist: 'Negotiate interests, not positions: ask why someone wants something, because that is where room for a solution for both sits.',
      title: 'Conflict and the difficult conversation',
      pre: [
        {
          q: 'Production says: “No maintenance stops on weekdays.” Maintenance says: “We need four hours per line per week.” What is the best first step?',
          options: ['Split the difference and settle on two hours per line', 'Let the plant manager decide which of the two is right', 'Ask both sides separately what they need it for', 'Pick the side that can show the best data'],
          answer: 'Ask both sides separately what they need it for',
          why: 'Behind positions there are interests, and interests can often both be met. Splitting the difference solves nothing and choosing sides checkmates the other.',
        },
      ],
      parts: [
        {
          id: 'interests',
          title: 'Position or interest',
          teach: [
            'Positions versus interests, from the book Getting to Yes by Fisher and Ury (1981). A position is what someone says they want: “no stops during the week”. An interest is why: “we can’t miss the weekly delivery to our biggest customer”.\n\nPositions clash; interests often don’t. Maybe a four-hour stop on Monday morning, when the order has already left, works for both. Ask “what do you need it for?” and “what are you worried about?”',
          ],
          why: [
            'Two people cannot both get “yes” on the same position, but often can on their underlying worry. Whoever knows the why can think up a solution that serves it.',
          ],
          simpler: [
            'Two children both want the last orange. When the parent asks what for, one wants the juice and the other the peel for a cake. They both get what they need, whereas arguing over the whole orange solves nothing.',
          ],
          ask: ['r0'],
        },
        {
          id: 'team',
          title: 'Conflict inside the team',
          teach: [
            'In the team: listen to both sides separately first. Don’t pick a side, even if one of them is right.\n\nThen bring them together with the interests on the table: “You both want the line to run reliably. You differ on when to stop it.” Look for options that serve both, and decide on objective criteria, facts both sides accept beforehand, such as downtime hours or missed deliveries, not on who shouts loudest.',
            'Know each side’s BATNA (best alternative to a negotiated agreement), also a term from Getting to Yes: the best alternative if no agreement is reached. Without a shared stop, maintenance’s alternative is a breakdown; production’s is a missed delivery. Whoever sees that finds an agreement more attractive.\n\nWhat goes wrong: splitting the difference. Two hours instead of four pleases nobody and solves nothing. And some conflicts are about values or status, not interests; then escalate to someone who can decide.',
          ],
          why: [
            'Listening separately removes the audience, so people are more honest. A criterion both sides accept beforehand makes the outcome one of facts instead of power.',
            'Whoever sees what looms without an agreement values an agreement more. Splitting the difference ignores the interests: it produces a number that serves nobody.',
          ],
          simpler: [
            'Think of two neighbours quarrelling over a hedge. If you talk to each separately first, they say honestly what bothers them. If you then measure the boundary together on a land registry map, the map decides, not who talks loudest.',
            'Think of two people selling a house. If the buyer knows they would otherwise stay in a rented flat for months and the seller knows the house would otherwise stand empty, they look for a price sooner. The average of the bids rarely suits anyone.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'talk',
          title: 'The difficult conversation',
          teach: [
            'A difficult conversation is the one you would rather avoid. Hold it in four steps.\n\nWhat I saw, factually: “This month the data was twice not ready on Monday.” The effect: “The planning meeting then decides on gut feeling.” Ask their view, and listen: “How do you see it?”\n\nAgree the next step together. Prepare the first sentence; the rest follows.',
          ],
          why: [
            'A fact calls up less defence than a judgement, and the effect shows why it matters. By asking for their view next, you make it a conversation and not an accusation.',
          ],
          simpler: [
            'Think of a friend who is often late. “You are unreliable” shuts them down. “You arrived twenty minutes late yesterday and I stood in the cold; how do you see it?” opens a conversation. The fact, the effect and then their side.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'client',
          title: 'Conflict with the client',
          teach: [
            'With the client: if a manager blames your project, don’t defend yourself in the room. “I hear you’re not satisfied with how this is going. Can we take twenty minutes tomorrow to go through it?”\n\nThen use the same four steps. When you don’t know what to do, separate the people, talk to each alone, and ask a senior colleague before you act.',
          ],
          why: [
            'Defending in front of an audience turns the criticism into a matter of face, on which nobody gives way. A separate talk gives the manager room to share their worry without losing face.',
          ],
          simpler: [
            'Think of a waiter who hears in a full restaurant that the soup is cold. If they contradict it loudly, a row follows. If they say “I will fetch a hot one and come back to you”, it is solved within a minute.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a dairy plant. The production manager and the maintenance manager clash in your weekly meeting. Production: “No more stops on line 1, we’re behind.” Maintenance: “Then it will break down, and that’s worse.”\n\nYou stop the discussion and talk to each alone. Production’s interest: a big retail order ships every Thursday. Maintenance’s interest: three hours per week to replace worn seals before they fail.',
            ask: 'What shared interest do you name when you bring them together, and what option would you put on the table?',
            reveal: 'Shared interest: “You both want line 1 reliable for Thursday.” Production fears missing the shipment; maintenance fears a breakdown that would also miss it.\n\nOption: a three-hour stop on Friday morning, the day after the Thursday shipment. Decide on objective criteria: agree to try it for four weeks and then look at downtime hours and missed deliveries, not at who argued loudest.',
          },
          ask: ['r3'],
        },
      ],
      said: 'What you hear in projects: “If maintenance had done their job, we wouldn’t need this project at all.”',
      recall: [
        {
          q: 'Production and maintenance clash over a maintenance stop on line 1. You are looking for production’s interest. Which statement is an interest rather than a position?',
          options: ['“No maintenance stops on weekdays on line 1.”', '“We need a second line to take over the maintenance.”', '“Four hours per line per week, and I’m not negotiating that.”', '“The Thursday delivery to our biggest customer must not be missed.”'],
          answer: '“The Thursday delivery to our biggest customer must not be missed.”',
          why: 'It says why someone wants something, and that opens other solutions, such as a stop on Monday morning. The other three say what someone wants, not why.',
        },
        {
          q: 'You want to address the data analyst because the data was not ready twice this month for the planning meeting. How do you open the conversation?',
          options: ['With what you saw: “This month the data wasn’t ready on Monday twice.”', 'With a judgement: “You’ve not been reliable with your deadlines lately.”', 'With your concern: “I notice you’re less involved in the planning meeting.”', 'With a question: “How do you think it’s been going lately?”'],
          answer: 'With what you saw: “This month the data wasn’t ready on Monday twice.”',
          why: 'There is little to argue about with facts; judgements invite defence. Asking for their view is step three, after the facts and the impact.',
        },
        {
          q: 'Two team members clash in the weekly meeting about who gets priority on line 1; both have good arguments. What do you do first?',
          options: ['Continue the meeting and let both sides finish until they find a line', 'Pick the side with the strongest arguments, otherwise it stays talk', 'Stop the meeting and talk to them separately about what they need', 'Ask the sponsor to decide the priority for both team members'],
          answer: 'Stop the meeting and talk to them separately about what they need',
          why: 'First you listen to both sides separately and take no side, even if one of them is right. Then you bring the interests together.',
        },
        {
          kind: 'best',
          q: 'In the weekly meeting a client manager says, in front of their whole team, that your project delivers nothing. You have figures that contradict that. What is the best reaction?',
          options: ['Show the figures, so the team sees the project does deliver something', 'Acknowledge their unhappiness and propose twenty minutes tomorrow to go through it', 'Say nothing back and talk to the sponsor about their remark in the break', 'Ask which points they are unhappy about and go through them in the meeting straight away'],
          answer: 'Acknowledge their unhappiness and propose twenty minutes tomorrow to go through it',
          close: 'Ask which points they are unhappy about and go through them in the meeting straight away',
          why: 'You do not defend yourself in the room and you show you take it seriously. Going through it at once in the meeting is fine if the chair asks and everyone needs to hear it, but it stays in public.',
        },
      ],
      practice: [
        {
          q: 'You help two team members who clash over a maintenance stop. Match each term to what it means in this conflict.',
          kind: 'match',
          pairs: [
            ['Position', '“No more stops during the week.”'],
            ['Interest', '“We can’t miss the Thursday delivery.”'],
            ['Objective criterion', 'Downtime hours and missed deliveries, agreed beforehand'],
            ['BATNA', 'A breakdown for maintenance and a missed delivery for production'],
          ],
          why: 'The position says what, the interest says why; the criterion is a fact both accept, and the BATNA is what looms without an agreement.',
        },
        {
          q: 'You are going to hold the difficult conversation about the late data. Put the steps in the right order.',
          kind: 'order',
          items: [
            'Say what you saw, factually',
            'Say the effect of the behaviour',
            'Ask for their view and listen',
            'Agree the next step together',
          ],
          why: 'First the fact, then the effect, then their view. Only then do you agree the next step together.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company. A team leader from execution, the field crews who carry out the jobs, says in your project meeting: “Planning sends us jobs that can’t be done, and now they want us to fill in another checklist?” The planners on your team go quiet.',
        ask: 'What do you do in the meeting and after?',
        model: 'In the meeting: “I hear real frustration about jobs that can’t be done. That’s exactly what this check should fix, so I want to understand it.” After, talk to them alone: what happened, what do they need from planning? Then talk to the planners. Bring them together on the shared interest, fewer wasted trips, and adjust the checklist with their input.',
        rubric: [
          'Acknowledges the frustration in the meeting without defending',
          'Talks to each side separately to find interests',
          'Brings them together on a shared interest and involves them in the solution',
        ],
        pushback: {
          lines: [
            '“I’m just saying what everyone on the floor thinks. Somebody has to say it.”',
            '“Talking about it won’t help. The planners need to send better jobs, that’s all.”',
          ],
          model: '“Good that you say it out loud; better here than in the corridor. Undoable jobs are exactly what the check should stop. Bring me three from last week, and we’ll go through them with the planners on Thursday. If the check doesn’t catch them, we change the check.”',
          rubric: [
            'Acknowledges their frustration and that they said it openly',
            'Restates the purpose without taking sides',
            'Proposes a concrete joint look at real cases',
          ],
        },
      },
      sayIt: 'Explain to a client team lead in 60 seconds the difference between positions and interests, with an example from the shop floor.',
      terms: [
        { term: 'Position', def: 'What someone says they want.' },
        { term: 'Interest', def: 'Why they want it: the need or worry behind the position.' },
        { term: 'Objective criteria', def: 'Facts both sides accept beforehand to judge options, such as downtime hours.' },
        { term: 'Difficult conversation', def: 'A talk you’d rather avoid, held in four steps: facts, impact, their view, next step.' },
        { term: 'BATNA', def: 'Best alternative to a negotiated agreement: what you do if there is no deal.' },
      ],
    },
    {
      id: 'pm.run.workstreams',
      gist: 'Split big projects into workstreams, but steer the seams: the handover between workstreams deserves its own status.',
      title: 'Running several workstreams',
      pre: [
        {
          q: 'A project team grows from 4 to 8 people. By how much does the number of possible communication channels between two people grow?',
          options: ['It doubles, in line with the size of the team', 'It becomes almost three times as large as before', 'It becomes almost five times as large as before', 'It stays about the same, as the people work together'],
          answer: 'It becomes almost five times as large as before',
          why: 'With 4 people there are 6 pairs, with 8 people 28. The number of channels grows much faster than the team.',
        },
      ],
      parts: [
        {
          id: 'split',
          title: 'Workstreams and Brooks',
          teach: [
            'Larger projects split the work into workstreams: sub-teams with their own goal, such as “planning”, “data” and “training”. Each workstream has a workstream lead who runs their own rhythm and reports to the project manager.\n\nThat keeps teams small. But it moves the risk to the seams: what one workstream delivers, the other needs.',
            'Frederick Brooks showed in The Mythical Man-Month (1975) why large teams get slow. The number of communication channels between people is n × (n − 1) / 2. With 4 people that is 6, with 6 people 15, with 12 people already 66.\n\nBrooks’s law says: adding people to a late software project makes it later. Outside software it holds as a rule of thumb.',
          ],
          why: [
            'A small team has few pairs to coordinate, so it stays fast. But what the teams need from each other does not vanish: it moves to the places where their work meets, the seams.',
            'Each new team member has to coordinate with everyone, so the number of pairs grows faster than the number of people. That coordination takes time away from the work.',
          ],
          simpler: [
            'Think of a theatre production with a set crew, a lighting crew and the actors. Each works fast in its own corner. Trouble arises where the lighting crew has to wait until the set is finished: at the handover.',
            'Think of guests at a party who each want to greet every other guest. With a few guests that is quick. As the party grows, the greetings multiply much faster than the guests, and a large part of the evening goes on greeting.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'seams',
          title: 'Steering on the seams',
          teach: [
            'So steer on the dependencies: the places where one workstream waits for another. Put them on one board: who delivers what to whom, by which date. Discuss only those in the weekly leads meeting, not the details of each workstream.\n\nIn agile programmes, where several teams work together in short rounds, such a board is called a programme board.',
          ],
          why: [
            'A workstream lead does not always see their own seams, because those lie outside their team. A shared board makes visible who is waiting and who has to deliver.',
          ],
          simpler: [
            'Think of a relay race. How fast each runner is matters less than whether the baton is passed well. A coach therefore watches the exchange zones above all, not how hard everyone runs on their own.',
          ],
          ask: ['r2', 'c2', 'c3'],
        },
        {
          id: 'misses',
          title: 'When the whole is red',
          teach: [
            'What goes wrong: all workstream leads and their teams in one big weekly meeting. Or workstreams that are each green while the whole is red because the handover between them isn’t running.\n\nExperts differ on how many workstreams are workable; in practice three to five are often mentioned, but that is a rule of thumb. A sharp question in the leads meeting: “What is your workstream waiting on from another this week?”',
          ],
          why: [
            'A status per workstream measures only the inside. If one waits for another, nobody is at fault and so nobody reports red, while the programme stands still.',
          ],
          simpler: [
            'Think of a building site where the bricklayers, plumbers and painters each say they are on schedule. Yet the painter cannot start because the plumber is not done. Together they are late.',
          ],
          ask: ['r3', 'c5'],
        },
        {
          id: 'system',
          title: 'Designing the meeting system',
          teach: [
            'The meeting system then becomes something to design itself. A stand-up is a short meeting, standing; the steering group is the meeting with the sponsor. A stand-up per workstream; one leads meeting of 30 to 45 minutes with only the workstream leads; the steering group as usual. Everyone else gets a written update.\n\nCalculate the cost: number of people × hours per meeting × number of weeks. That quickly adds up to a sizeable work package.',
          ],
          why: [
            'Each meeting costs the hours of everyone present, so a big weekly meeting is an expensive item. By having only the leads meet, you keep the hours for the work itself.',
          ],
          simpler: [
            'Think of a newspaper where the whole staff sits in a long conference every week. Many hours go on it. If each section meets briefly and only the section editors come together, time is left for writing.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a grid operator, on a programme to improve work preparation. Three workstreams: planning (5 people), data (3 people) and training (3 people). Everyone now sits in one weekly meeting of 90 minutes: 11 people, plus you and the project manager. The data stream delivers the new job data the planners need for their pilot. That delivery has slipped twice already, but each workstream reports green.',
            ask: 'How do you redesign the meeting system, and how do you catch the late delivery?',
            reveal: 'Each workstream gets its own short stand-up. The weekly meeting becomes a 45-minute leads meeting with the three workstream leads, the project manager and you. The others get a written update on Friday.\n\nPut the dependencies on one board, with the data delivery for the planning pilot at the top: who delivers, what, when. That delivery gets its own status. If it slips again, the programme is amber, even if the workstreams report green.',
          },
          ask: ['r1', 'c1', 'c4'],
        },
      ],
      said: 'What you hear in projects: “My workstream is on schedule. If they’re waiting on us, that’s their problem.”',
      recall: [
        {
          q: 'A project team of 8 people works as one group and everybody can talk to everybody. How many possible communication channels (pairs) are there?',
          number: 28,
          tolerance: 0.5,
          unit: 'channels',
          hint: 'Use Brooks’ formula: the number of people times one less than that, divided by two.',
          why: '8 × 7 / 2 = 28 channels. Two workstreams of 4 have only 12 together.',
        },
        {
          q: 'In the programme ten people meet weekly for an hour and a half, for thirty weeks. How many person-hours does that meeting cost in total?',
          number: 450,
          tolerance: 1,
          unit: 'person-hours',
          hint: 'Multiply the number of people by the duration per meeting and by the number of weeks.',
          why: '10 × 1.5 = 15 person-hours a week; 15 × 30 = 450 person-hours.',
        },
        {
          q: 'Your programme has three workstreams and the leads’ meeting lasts 90 minutes with the details of each stream. What should the weekly meeting of the workstream leads mainly be about?',
          options: ['The progress of the workstreams, so the project manager misses nothing', 'The dependencies: who is waiting on whom this week', 'The actions from the last steering group and who carries them out', 'The capacity of the workstreams, so the work is shared fairly'],
          answer: 'The dependencies: who is waiting on whom this week',
          why: 'Within a workstream the lead steers; the risk sits at the seams, where one workstream waits for another. The details belong in the workstream’s own stand-up.',
        },
        {
          kind: 'best',
          q: 'All three workstreams report green, but the data delivery to the planners has already slipped twice. The leads do not yet know whether they can fix it themselves. Which status is best for the programme for now?',
          options: ['Green, because the three workstreams are on track themselves', 'Red, because slipping twice points to a structural problem', 'Green or amber, depending on what the workstream leads say', 'Amber: the handover between the workstreams is not working'],
          answer: 'Amber: the handover between the workstreams is not working',
          close: 'Red, because slipping twice points to a structural problem',
          why: 'The whole can be red while every part is green; the handover deserves its own status. Red wins as soon as it turns out the leads cannot fix it themselves and the steering group must act.',
        },
      ],
      practice: [
        {
          q: 'Two small teams of 4 people are merged into one team of 8. What happens to the number of communication channels?',
          kind: 'mc',
          options: [
            'It doubles from 6 per team to 12 for the whole',
            'It rises from 12 for the two teams together to 28',
            'It stays the same, because the people are the same',
            'It halves, because there is now one leader',
          ],
          answer: 'It rises from 12 for the two teams together to 28',
          why: 'Two teams of 4 have 12 channels together; one team of 8 has 28. The extra channels sit between the two groups.',
        },
        {
          q: 'You explain a programme’s meeting system. Match each meeting to who attends.',
          kind: 'match',
          pairs: [
            ['Stand-up of a workstream', 'The team of that workstream'],
            ['Leads meeting', 'The workstream leads and the project manager'],
            ['Steering group', 'The sponsor and the senior managers'],
            ['Written update', 'Everyone else involved, by email'],
          ],
          why: 'Each level gets its own meeting, so not everyone sits in everything.',
        },
        {
          q: 'Which things belong on the programme’s dependency board? Choose all that apply.',
          kind: 'all',
          options: [
            'The detailed plans of the workstreams, task by task',
            'Who delivers what to which other workstream',
            'The date by which that delivery is needed',
            'Which delivery has already slipped and who is waiting for it',
          ],
          answers: [
            'Who delivers what to which other workstream',
            'The date by which that delivery is needed',
            'Which delivery has already slipped and who is waiting for it',
          ],
          why: 'The board shows the seams: who delivers, when and who is waiting. The details belong with the workstream itself.',
        },
        {
          q: 'A lead says in the leads meeting: “We are on schedule.” Which question do you ask?',
          kind: 'mc',
          options: [
            'What is your workstream waiting on from another this week?',
            'Can you show the detailed plan of your workstream?',
            'How many hours did your team work this week?',
            'How many tasks does your team have open?',
          ],
          answer: 'What is your workstream waiting on from another this week?',
          why: 'The risk sits at the seams. This question brings the dependencies up, even if the workstream itself is green.',
        },
        {
          q: 'You redesign a programme’s meeting system. Put the steps in order.',
          kind: 'order',
          items: [
            'Put the dependencies on one board',
            'Give each workstream a short stand-up of its own',
            'Set up a leads meeting with only the workstream leads',
            'Send everyone else a written update',
          ],
          why: 'First you make the seams visible, then give each level its meeting, and whoever needs not attend reads the update.',
        },
        {
          q: 'Every workstream reports green, but the delivery from one to the other has slipped. What is the project manager’s best answer?',
          kind: 'mc',
          options: [
            'Give the handover a status of its own and weigh it in the whole',
            'Leave the workstreams on green, because the parts are on track',
            'Ask the workstream leads to lower their own status',
            'Remove the delivery from the programme board to limit the status',
          ],
          answer: 'Give the handover a status of its own and weigh it in the whole',
          why: 'The whole can be red while each part is green. The handover deserves a status of its own, so nobody can hide it.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a food plant. The improvement programme grows from one team to four workstreams: changeovers, maintenance, quality and planning. The project manager wants to keep everyone, sixteen people, in one weekly two-hour meeting, “so everyone knows everything”.',
        ask: 'What do you propose?',
        model: 'I would propose a short stand-up per workstream, and one 45-minute leads meeting with the four workstream leads, about the dependencies. Everyone gets a short written update on Friday. I show what the big meeting costs: sixteen people, two hours a week, is 32 person-hours a week. And I put the dependencies between the workstreams on one board.',
        rubric: [
          'Proposes a rhythm of its own for each workstream',
          'Turns the weekly meeting into a leads meeting on dependencies',
          'Shows the cost and keeps everyone informed with a written update',
        ],
        pushback: {
          lines: [
            '“If I don’t put them all together, soon nobody will know what the others are doing.”',
            '“Then I’ll get four little kingdoms working past each other.”',
          ],
          model: '“That worry is fair, which is exactly why there’s a board with the dependencies, and a leads meeting every week just about that. Anyone who wants to know what the others are doing reads Friday’s update. That way we watch the seams without sixteen people sitting for two hours.”',
          rubric: [
            'Acknowledges the worry about silos',
            'Shows how the dependencies are still watched',
            'Holds on to a smaller meeting with an alternative for information',
          ],
        },
      },
      sayIt: 'Explain to a project manager in 60 seconds why a bigger team isn’t automatically faster, using Brooks’s formula.',
      terms: [
        { term: 'Workstream', def: 'A sub-team within a project with its own goal and its own lead.' },
        { term: 'Workstream lead', def: 'The lead of one workstream, who reports to the project manager.' },
        { term: 'Communication channels', def: 'The number of possible pairs in a group, n × (n − 1) / 2.' },
        { term: 'Brooks’s law', def: 'Brooks (1975): adding people to a late project often makes it later, through onboarding and more communication.' },
        { term: 'Dependencies', def: 'The places where one workstream’s work waits for another’s.' },
      ],
    },
    {
      id: 'pm.run.issues',
      gist: 'An issue has already happened, a risk may still come; give each issue one owner, and if a decision is missing, escalate.',
      title: 'Tracking and solving issues',
      pre: [
        {
          q: 'The sensor supplier says the delivery will come two weeks late. Is that a risk or an issue?',
          options: ['A risk, because the schedule may still absorb it', 'An issue, because it is happening now and needs action', 'A change request, because the schedule has to change now', 'A risk, as long as the supplier can still reverse the delay'],
          answer: 'An issue, because it is happening now and needs action',
          why: 'A risk may happen; an issue has already happened or is happening now. This delay is a fact.',
        },
      ],
      parts: [
        {
          id: 'risk',
          title: 'Risk or issue',
          teach: [
            'An issue is a problem that is happening now and needs action: a late delivery, a key person off sick, a system that doesn’t work. A risk is something that may happen. You track risks in the risk register, the list of possible problems you draw up while planning.',
            'When a risk comes true, it moves from the risk register to the issue log. An issue that changes the scope also becomes a change request. Issues occur in every phase of DMAIC, the five steps of an improvement project (Define, Measure, Analyse, Improve, Control), most of all in Improve, when the solution is introduced.',
          ],
          why: [
            'With a risk you can still prevent or prepare, with an issue it is too late to prevent and you have to solve. That is why each has its own list and approach.',
            'A risk is a chance; once it has happened it is a concrete problem that needs an owner and an action. Most problems surface in Improve because that is when the solution is first put into use and meets reality.',
          ],
          simpler: [
            'Think of the weather forecast: “chance of rain tomorrow” is a risk, you take an umbrella. Once your group stands in pouring rain, it is an issue: you must find shelter now.',
            'Think of a list of things that could go wrong on holiday. If the car actually breaks down, you no longer keep it on the list of worries but on a list of what to arrange now. A risk then becomes an issue.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'log',
          title: 'The issue log and its owner',
          teach: [
            'The issue log is the list of all open problems. For each issue: number, date, short description, consequence, priority, owner, the next action and a date. It is reviewed every week in the team meeting, not only in the steering group, the meeting with the sponsor.\n\nPRINCE2, a widely used project method, also distinguishes kinds of issues: a request for change, a product that does not meet the agreement, and other problems or concerns.',
            'Every issue has one owner: the person who makes sure it gets solved, not necessarily the one doing the work. “The team” or “IT” is not an owner; a name is.\n\nGive each issue a priority. Look at the consequence (what happens if it stays?) and the urgency (how fast does it get worse?). An issue that hits the next milestone goes first.',
          ],
          why: [
            'A log with all the fields shows who does what and by when, so nothing stays vague. Reviewing weekly keeps it current before a problem gets big.',
            'What belongs to a group belongs to nobody: everyone expects someone else to call. One name makes clear who has to chase it, and whoever it is can be held to it.',
          ],
          simpler: [
            'Think of a chores list on the fridge: what, who, by when. Every Saturday you go through it together. That way the dripping tap does not wait for months because everyone thinks someone else does it.',
            'Think of a street where a lamppost is broken. If every neighbour thinks someone else will report it, nothing happens. If the neighbourhood association appoints one person, it is done within a day.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'old',
          title: 'Old issues go to the sponsor',
          teach: [
            'Track how old issues are. An issue that has been open for three weeks with no new action is no longer an issue, it is a decision nobody is taking. Then it belongs with the sponsor, the senior manager who owns the goal and budget.',
          ],
          why: [
            'If the team could not solve it in three weeks, something is missing that the team cannot give itself: a decision, money or a priority. Only the sponsor can supply that.',
          ],
          simpler: [
            'Think of a new hire waiting for a laptop. The helpdesk is asked once, twice, and after three weeks nothing has come. A third request will not help: the helpdesk cannot approve the purchase. You need whoever holds the budget and can decide.',
          ],
          example: {
            kind: 'worked',
            text: 'You are a junior Lean consultant at a soft-drinks plant, on a project to cut downtime on line 2. On Monday in the team meeting three problems come up.\n\nThe new counters on the filler give wrong numbers: consequence, the starting measurement is wrong. Owner: the head of maintenance, action: call the supplier, by Wednesday. The operator who logged the downtime is off sick for three weeks: owner the shift lead, action: train a stand-in, by Friday. The coffee machine in the canteen is broken: not a project issue.\n\nYou put the two in the issue log. The counters get high priority, because they hit the milestone “starting measurement done” in two weeks.',
          },
          ask: ['r3'],
        },
        {
          id: 'health',
          title: 'A healthy log, pitfalls',
          teach: [
            'A handy number: what share of the open issues is past its date? If a quarter is overdue, the log is not working.\n\nWhat goes wrong: a log with sixty lines where nobody knows which still matter. Or issues that live only in emails, so they disappear when someone goes on holiday.',
            'Keep it small: close issues out loud and visibly. A sharp question in every team meeting: “Which issue holds us back most this week, and who is the owner?”',
          ],
          why: [
            'The share past its date measures whether agreements are kept, without reading every line. A long log or loose emails hide that, so issues only stand out when it is too late.',
            'Closing visibly shows the log works and keeps it short. The question forces one priority with one name, instead of a list from which everyone picks something.',
          ],
          simpler: [
            'Think of a train timetable. If a quarter of the trains run late, you know the system is not working, without checking every train. The share past its date tells you the same about a log.',
            'Think of an email inbox you empty every day. The few messages left stand out and you see at once what needs an answer. Closing issues visibly keeps the log that clear.',
          ],
          ask: ['r2'],
        },
      ],
      said: 'What you hear in projects: “We’ve known about that problem for months. It’s being worked on.”',
      recall: [
        {
          q: 'What is the difference between a risk and an issue?',
          options: ['A risk is a big problem, an issue is a small problem', 'A risk may still happen, an issue is happening now and needs action', 'A risk is in the issue log, an issue in the risk register', 'A risk is about money and schedule, an issue about people and behaviour'],
          answer: 'A risk may still happen, an issue is happening now and needs action',
          why: 'The difference is in time: maybe later against now. A risk that comes true moves from the risk register to the issue log, so the third option swaps the two lists.',
        },
        {
          q: 'An issue about wrong readings from a filling machine needs an owner. Who becomes the owner?',
          options: ['The project team, because the whole team is affected', 'The IT department, because it manages the systems', 'The consultant, because they are the one who keeps the log', 'One named person, such as the technical manager'],
          answer: 'One named person, such as the technical manager',
          why: 'An issue has one owner with a name; if the whole team owns it, nobody does. Whoever keeps the log is not automatically the owner.',
        },
        {
          q: 'There are 20 open issues, 5 of which are past their date. What percentage of the open issues is past the date?',
          number: 25,
          tolerance: 0.5,
          unit: '%',
          hint: 'Divide the number of issues past their date by the total number of open issues.',
          why: '5 / 20 = 0.25 = 25%. When a quarter is past the date, the log is not working.',
        },
        {
          q: 'An issue about access to the new system has been open for three weeks with no new action. Where do you take it now?',
          options: ['To the sponsor, because a decision that nobody takes is missing', 'To the shift leader, who should follow the issue up better', 'To the team, with a new action for next week', 'To the risk register, because it evidently isn’t really happening yet'],
          answer: 'To the sponsor, because a decision that nobody takes is missing',
          why: 'An issue open for three weeks without action is a decision nobody takes; then it belongs with the sponsor. A new action for the team repeats what has not worked for three weeks.',
        },
      ],
      practice: [
        {
          q: 'You go through the project’s problems. Match each problem to what you do with it.',
          kind: 'match',
          pairs: [
            ['A supplier may deliver late', 'Put it on the risk register'],
            ['The supplier says the delivery will be two weeks late', 'Put it in the issue log, with an owner'],
            ['The issue asks for an extension of the scope', 'Also file a change request'],
            ['An issue has been open three weeks with no new action', 'Take it to the sponsor as an open decision'],
          ],
          why: 'A risk may still happen and stays on the risk register; an issue is happening now and goes in the log, with an owner.',
        },
        {
          q: 'A new issue comes in. Put the steps in a sensible order.',
          kind: 'order',
          items: [
            'Put the issue in the log with number and date',
            'Assign one owner with a name',
            'Set the priority on consequence and urgency',
            'Agree the next action and a date',
          ],
          why: 'First you record it, then you make it someone’s, then you decide how important it is and what the next step is.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a metalworking company. Your project’s issue log has 45 lines. Twenty have been open for more than a month, many list “team” as owner, and it is never opened in the team meeting.',
        ask: 'What do you do?',
        model: 'I would spend an hour with the project manager cleaning up the log: what is solved or no longer an issue, we close out loud. Every remaining issue gets one named owner, a next action and a date. Issues stuck for a month go to the sponsor as decisions. After that we review the top five every week in the team meeting.',
        rubric: [
          'Cleans up the log and closes what no longer matters',
          'Gives each issue one owner, an action and a date',
          'Takes old issues to the sponsor as decisions and makes the log part of the weekly rhythm',
        ],
        pushback: {
          lines: [
            '“If I put names next to issues, people will feel attacked. We do this as a team.”',
            '“Those old issues are just hard. The sponsor can’t do anything about them either.”',
          ],
          model: '“A name isn’t blame; that person just makes sure it gets picked up, with help from the team. And hard issues are exactly the ones for the sponsor: if the team can’t solve them in a month, something is missing that they can arrange, such as time or a decision. Shall we take the three oldest to the next steering group?”',
          rubric: [
            'Acknowledges the worry that names feel like blame',
            'Explains what ownership means',
            'Proposes a concrete step with the old issues',
          ],
        },
      },
      sayIt: 'Explain to a client team member in 60 seconds what an issue log is and why every issue has one owner.',
      terms: [
        { term: 'Issue', def: 'A problem that is happening now and needs action.' },
        { term: 'Risk', def: 'Something that may happen and would affect the project.' },
        { term: 'Issue log', def: 'The list of open problems with consequence, priority, owner, next action and date.' },
        { term: 'Owner', def: 'The one named person who makes sure an issue gets solved.' },
        { term: 'Priority', def: 'How pressing an issue is, based on consequence and urgency.' },
      ],
    },
    {
      id: 'pm.run.decisions',
      gist: 'Bring two or three options and a recommendation on one page, and add what it costs if no decision is made.',
      title: 'Getting decisions made',
      pre: [
        {
          q: 'A manager keeps postponing a decision “until we have more data”. Which question helps most?',
          options: ['“When will you decide, and can that still be this week?”', '“Shall I collect the data you still lack for this decision?”', '“What would you need to see to decide one way or the other?”', '“Is there someone else who can take this decision?”'],
          answer: '“What would you need to see to decide one way or the other?”',
          why: 'It turns vague doubt into a concrete condition, or shows that no data would change the decision.',
        },
      ],
      parts: [
        {
          id: 'note',
          title: 'Options and a recommendation',
          teach: [
            'Bring the steering group options with a recommendation, not a problem. The steering group is the meeting where the sponsor, the manager who pays for the project, and a few senior managers take the big decisions. A recommendation is the option you advise, with your reason. Give two or three real options, the decision criteria that matter (cost, time, risk, impact on people), and the pros and cons. Add what happens if no decision is taken.',
            'One page. On a good page a manager decides in ten minutes; a vague question costs three meetings.',
          ],
          why: [
            'A manager has little time and chooses faster from a short list than they work out a problem. What delay costs makes doing nothing a choice with a price too.',
            'Limited space forces you to choose what matters. A reader who sees everything on one page does not have to ask for more explanation.',
          ],
          simpler: [
            'Think of a travel adviser who asks “Where do you want to go?” versus “Lisbon or Rome, I recommend Lisbon, and the offer ends Friday.” With the second you choose in a minute, and you know that waiting is a choice too.',
            'Think of a one-page menu versus a book with a hundred dishes. With the page you order in a few minutes, with the book you spend an hour and still ask the waiter all sorts of things.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'log',
          title: 'The decision log',
          teach: [
            'Keep a decision log: date, decision, who decided, why, and which alternatives were rejected. It takes two minutes per decision.\n\nIf in month four someone says “who actually decided that?”, you open the list instead of having the discussion again. Put it where everyone sees it, for instance as a tab in the project file.',
          ],
          why: [
            'Without a written reason everyone later forgets why an option was rejected and it comes back. Whoever can point to it prevents closed discussions from starting again.',
          ],
          simpler: [
            'Think of a club whose minutes say the fee does not go up because of the clubhouse. A year later a member asks again: the answer is there, and nobody has to fight it out again.',
          ],
          ask: ['r1'],
        },
        {
          id: 'escalate',
          title: 'Escalating and the default option',
          teach: [
            'Agree an escalation path at the start: the levels a stuck decision goes through, team, project owner, sponsor (the senior manager who owns goal and budget), with a time limit at each. “If we can’t agree by Friday, it goes to the sponsor.” Escalate the decision, not the person.',
            'Tell the people involved that you are going to escalate before you do it. And set a default option, what happens if nobody decides: “If there is no decision by the 15th, we go ahead with option A.”',
          ],
          why: [
            'If the route is known beforehand, escalating feels like the agreement and not an attack. Moving the decision higher lets people keep face, a complaint about someone does not.',
            'A default option keeps the project moving, because silence is then an outcome too. Warning beforehand shows you surprise or bypass nobody.',
          ],
          simpler: [
            'Think of a game whose rules say: if we cannot agree, the referee decides. Nobody blames the referee. But if you call in the opposing coach, it is a fight.',
            'Think of a group chat that says: “If nobody replies by Friday, we book the pizzeria.” Nobody has to answer and the evening goes ahead. Whoever prefers something else must speak up before Friday.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'people',
          title: 'Doubting managers and doors',
          teach: [
            'The people side: managers postpone decisions because they fear being wrong, or because someone above them disagrees. Ask: “What would you need to see to decide?” If the answer is vague, ask: “Who else needs to be comfortable with this?”\n\nIf you don’t know which option is best, say so and recommend a small test.',
            'Not every decision deserves the same care. Jeff Bezos of Amazon (shareholder letter, 2015) split them into one-way doors, hard to reverse, and two-way doors, easy to undo. Take two-way doors fast, as low in the organisation as possible.\n\nWhat goes wrong: the decision taken twice, agreed in the steering group and then reopened in the corridor. Experts differ on consensus; many choose “disagree and commit”, an expression from Intel that Bezos made known: discuss openly, then everyone carries the decision.',
          ],
          why: [
            'Delay often comes from fear of being wrong or from an unseen opponent, not from a lack of data. The questions bring the real condition or person into the open, so you can respond to it.',
            'A reversible decision costs little if wrong, so waiting costs more than erring. A decision that reopens later wastes the time of everyone who had already nodded.',
          ],
          simpler: [
            'Think of someone who keeps saying “I’ll think about it” at a car purchase. Often they doubt not the car but what their partner will think. If you ask about that other person, the real objection comes up.',
            'Think of moving a sofa versus knocking down a wall. If the sofa stands wrong, you push it back tomorrow, so just try. A wall cannot be put back, so you take your time.',
          ],
          example: {
            kind: 'worked',
            text: 'At a plastics manufacturer the team can’t decide where to start: line 2 (most downtime, 14% of planned production hours) or line 5 (smaller losses, but a supervisor keen to start). You write one page.\n\nOption A, line 2: biggest saving, about 90,000 euro a year, but the shift lead there is sceptical. Option B, line 5: about 40,000, quick start, willing team. Option C: start line 5 for four weeks to prove the approach, then line 2.\n\nRecommendation: C, because a visible success on line 5 will help convince line 2. If no decision by Friday, the team starts with C. The operations manager picks C in the meeting, and you log it with the reason.',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'What you hear in projects: “Let’s take this offline and come back to it next week.”',
      recall: [
        {
          q: 'You are writing a decision note for the steering group about two options for an extra mechanic. What has to be in it?',
          options: ['The collected data with sources and analysis, so the steering group can calculate for itself', 'The problem, the causes and a list of open questions for the sponsor', 'Two or three options, the criteria, your recommendation and what happens without a decision', 'Your recommendation with its justification, so the steering group can nod quickly'],
          answer: 'Two or three options, the criteria, your recommendation and what happens without a decision',
          why: 'It makes deciding quick and shows what not deciding costs. Data alone or a recommendation alone leaves the steering group without options or without the consequences of delay.',
        },
        {
          q: 'In month four someone asks: “Who actually decided that?” Why do you keep a decision log?',
          options: ['To show in an audit that the project complied with the rules', 'To stop closed discussions from being reopened later', 'To record who gets the blame if a decision turns out badly', 'To make the minutes of the meeting unnecessary'],
          answer: 'To stop closed discussions from being reopened later',
          why: 'You can show what was decided, by whom and why, and which options were rejected. It is not a blame register and does not replace the minutes.',
        },
        {
          q: 'Two department heads cannot agree on the order of the lines and the decision is stuck. You are going to escalate. What do you do?',
          options: ['Go to one department head’s boss and ask them to straighten out their employee', 'Let both department heads go to their own line manager', 'Wait for the next steering group and put it under any other business', 'Tell them you take the decision to the sponsor, with options and advice'],
          answer: 'Tell them you take the decision to the sponsor, with options and advice',
          why: 'Escalate the decision, not the person: you put the open decision higher up, after informing those involved. Going to someone’s boss turns it into a complaint.',
        },
        {
          q: 'In a decision note you write: “If there is no decision on the 15th, we carry on with option A.” What is this for?',
          options: ['It shows what happens if nobody decides before the deadline', 'It replaces a decision by the sponsor, so they do not have to do anything', 'It keeps the note shorter, because the other options then drop out', 'It records who is responsible if option A turns out badly'],
          answer: 'It shows what happens if nobody decides before the deadline',
          why: 'A default keeps the project moving and makes delay visible. It does not replace the decision and does not point to anyone to blame.',
        },
        {
          q: 'Which decision do you best take fast and as low in the organisation as possible?',
          options: [
            'A two-way door: a decision you can easily undo',
            'A one-way door: a decision that is hard to reverse',
            'A decision the sponsor already has a strong opinion about',
            'A decision with large consequences for the project’s schedule',
          ],
          answer: 'A two-way door: a decision you can easily undo',
          why: 'With a reversible decision a mistake costs little, so speed wins. Decisions that are hard to reverse deserve more care.',
        },
      ],
      practice: [
        {
          q: 'You prepare a decision for the steering group. Which things belong in or with the note? Choose all that apply.',
          kind: 'all',
          options: [
            'The problem and its causes, without options',
            'Two or three real options with the decision criteria',
            'Your own recommendation with the reason',
            'What happens if no decision is taken',
          ],
          answers: [
            'Two or three real options with the decision criteria',
            'Your own recommendation with the reason',
            'What happens if no decision is taken',
          ],
          why: 'A good page gives options, criteria, a recommendation and the price of delay. The problem alone is not a decision.',
        },
        {
          q: 'You arrange how decisions run. Match each tool to what it does.',
          kind: 'match',
          pairs: [
            ['Decision log', 'Shows later who decided what and why'],
            ['Escalation path', 'Says which level gets a stuck decision and after what time limit'],
            ['Default option', 'Determines what happens if nobody decides'],
            ['Decision note', 'Puts options, criteria and recommendation on one page'],
          ],
          why: 'Each tool removes another piece of delay: unclarity, getting stuck, standstill and vague questions.',
        },
      ],
      situation: {
        scene: 'You’re at a grid operator, the regional power network company. For three weeks the heads of planning and execution (the field crews) have disagreed about who owns the new readiness check, the check that a job has people, parts and permits before it is planned. The project waits. Your sponsor is the operations director.',
        ask: 'How do you get this decided?',
        model: 'I’d write one page with the options: planning owns it, execution owns it, or planning owns it with execution signing off. With pros and cons and my recommendation. I’d tell both heads I’m bringing it to the sponsor if they can’t agree by Friday, and I’d set a default. Then I’d log the decision with the reason.',
        rubric: [
          'Prepares options with a recommendation on one page',
          'Sets a deadline and tells both heads before escalating',
          'Records the decision in a log',
        ],
        pushback: {
          lines: [
            '“This isn’t something to force. Give us another few weeks and we’ll work it out between us.”',
            '“If you take this to the director, it looks like we can’t manage our own departments.”',
          ],
          model: '“I’d prefer the two of you decide it, and you still can. But the project has waited three weeks. Let’s set a date: if you agree by Friday, done. If not, I put both options and their consequences to the director, as a choice, not a complaint.”',
          rubric: [
            'Acknowledges their wish to solve it themselves',
            'Holds to a deadline for the decision',
            'Proposes a clear fallback route that saves their face',
          ],
        },
      },
      sayIt: 'Explain to a client project owner in 60 seconds how you prepare a decision so the steering group can take it in ten minutes.',
      terms: [
        { term: 'Recommendation', def: 'The option you advise in a decision note, with your reason.' },
        { term: 'Decision criteria', def: 'What the options are judged on: cost, time, risk, impact on people.' },
        { term: 'Decision log', def: 'A list of decisions with date, who, why and rejected options.' },
        { term: 'Escalation path', def: 'Agreed levels and time limits for decisions the team can’t take.' },
        { term: 'Default', def: 'What happens if no decision is taken by the deadline.' },
      ],
    },
    {
      id: 'pm.run.tiers',
      gist: 'Tiered meetings link short meetings at fixed times, so what one level cannot solve goes quickly to the next, with feedback.',
      title: 'Escalating in tiers: tier meetings and obeya',
      pre: [
        {
          q: 'In a plant with tiered meetings a shift leader cannot solve a problem themselves. What happens according to the agreement?',
          options: ['They wait for the monthly meeting, where it is discussed with the rest', 'They look for a solution themselves and report it when it is done', 'They take it to the tier above within the agreed time', 'They email the director, who can solve it faster than the tiers in between'],
          answer: 'They take it to the tier above within the agreed time',
          why: 'Tiered meetings are built on fixed escalation: what one tier cannot solve goes quickly to the next.',
        },
      ],
      parts: [
        {
          id: 'rule',
          title: 'Tier meetings and the rule',
          teach: [
            'In Lean factories, daily management runs on tiered meetings: short, linked meetings at fixed times. Tier 1 at the team’s board at the start of the shift, tier 2 for the department, tier 3 for the plant management. Each meeting often lasts 10 to 20 minutes; sources differ.\n\nThe goal is not talking but escalating: problems go up in hours, not weeks.',
            'You can apply that in a project. Tier 1 is a workstream’s stand-up, tier 2 the project manager’s meeting with the workstream leads, tier 3 the sponsor or steering group. (A stand-up is a short meeting, standing; a workstream a sub-team with its own goal; the steering group the meeting with the sponsor.)\n\nThe heart is an escalation rule: how long an issue may stay on a level. For example: one working day on tier 1, two on tier 2, then to tier 3.',
          ],
          why: [
            'A fixed time means a problem is already a level higher the next round, even if nobody asks. That way it does not lie around until someone happens to mention it.',
            'A time limit per level makes the maximum wait predictable: the days add up. Without a limit each level can try a little longer, and that is how a problem sinks for weeks.',
          ],
          simpler: [
            'Think of a scout camp. Every morning the patrol leaders tell the troop leader what they could not solve in their patrol, and the troop leader takes what is too big to the camp leader. Each round it goes a step up, without anyone having to search.',
            'Think of a customer service that says: first line solves it within a day, second line within two, otherwise it goes to the manager. You then know your complaint reaches someone with power after three days at the latest.',
          ],
          pictures: [
            {
              id: 'pm.run.tiers.escalation',
              alt: 'Flow chart of the three escalation levels: a workstream’s stand-up, the project manager’s meeting with the workstream leads, and the sponsor or steering group.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'boards',
          title: 'Boards and the obeya',
          teach: [
            'Visual management makes that visible: boards where everyone sees at a glance how things are going, with red and green, open actions and their age.\n\nAn obeya (Japanese for “big room”) is a room where all the boards of a project or programme hang together. Toyota developed it for product development; the Prius chief engineer Takeshi Uchiyamada is named as its originator. Teams can also do it digitally.',
          ],
          why: [
            'A problem you see with your eyes needs no explaining. And when all the boards hang side by side, you also see how one workstream waits for another, without an extra meeting.',
          ],
          simpler: [
            'Think of a car dashboard: one glance and you see the speed, the fuel and a warning light. You need not ask anyone what is going on. An obeya is that dashboard for a whole programme, in one room.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a grid operator, on a programme with three workstreams. Problems now sit for weeks: a planner says in the stand-up that they have no access to the new system, and four weeks later it is still there. The sponsor only hears about it in the steering group. The project manager asks you for a proposal.',
            ask: 'How do you set it up, with which escalation rule, and what do you see on the boards?',
            reveal: 'Three tiers. Tier 1: the stand-up per workstream, at 08:30. Tier 2: at 09:00, fifteen minutes with the project manager and the workstream leads, only for what tier 1 couldn’t solve. Tier 3: twice a week, fifteen minutes with the sponsor.\n\nEscalation rule: one working day at tier 1, one at tier 2. The access problem would then have reached the sponsor’s tier after two working days, at the next of the two weekly slots, not after four weeks. On the boards: open issues with owner and age, red when they break the rule, and every answer from a higher tier.',
          },
          ask: ['r3'],
        },
        {
          id: 'feedback',
          title: 'Feedback and pitfalls',
          teach: [
            'What keeps tier meetings working: tier 2 handles only what tier 1 could not solve, otherwise it becomes a second tier 1. And a higher level always sends an answer back down, even if the answer is “no”. Without feedback people stop escalating.\n\nMeasure how long it takes from escalation to solution. That number says more about the system than the number of meetings.',
            'What goes wrong: boards nobody updates after three months, or a tier 3 that sees every escalation as a failure of tier 1. Then nobody escalates any more and problems go into hiding.\n\nExperts differ on how tight the rules should be. Some work with fixed hours, others with “as soon as you are stuck”. A sharp question to the team: “Which problem should already have been a level higher yesterday?”',
          ],
          why: [
            'If tier 2 also does the small items, the real problem drowns in the list. And whoever never gets an answer concludes that reporting is pointless.',
            'Whoever is looked at as if they failed when escalating keeps problems to themselves from then on. Management then notices them only when they are big, and that makes them more expensive.',
          ],
          simpler: [
            'Think of a staff suggestion box. If you never hear back, not even “we won’t do this”, you stop suggesting. An answer with a reason, even a no, keeps the ideas coming.',
            'Think of a child who breaks something and gets a scolding. Next time it hides the pieces. If the parent reacts calmly, the child comes right away next time to say something is broken.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “I didn’t want to make a fuss straight away, so I tried a bit longer myself.”',
      recall: [
        {
          q: 'The project works with the escalation rule: one working day at tier 1, two working days at tier 2. An issue arrives at tier 1 on Monday morning. After how many working days is it at tier 3 at the latest?',
          number: 3,
          tolerance: 0.1,
          unit: 'working days',
          hint: 'Add up the time an issue may stay at each lower tier before it goes to leadership.',
          why: '1 + 2 = 3 working days.',
        },
        {
          q: 'Tier 2 discusses the points that also came up in the stand-ups and the meeting overruns. What is the fix?',
          options: ['Limit tier 2 to what tier 1 could not solve', 'Drop tier 1 and discuss the points directly in tier 2', 'Extend tier 2 by half an hour, so the details also get covered', 'Hold tier 2 more often, so the points stay smaller'],
          answer: 'Limit tier 2 to what tier 1 could not solve',
          why: 'Otherwise tier 2 becomes a second tier 1 and only costs time. Only what the tier below could not solve goes up.',
        },
        {
          q: 'A planner raised a problem at tier 1 and tier 3 rejected it. Why must they still get that “no” back?',
          options: ['Because the rejection has to be in the issue log for the next audit', 'Because otherwise they raise the problem at tier 1 again', 'Because otherwise people stop escalating and problems stay put', 'Because otherwise tier 3 gets the feeling that tier 1 is not doing its job'],
          answer: 'Because otherwise people stop escalating and problems stay put',
          why: 'Without feedback escalating feels like throwing something into a black hole and people stop. A higher tier always sends an answer back, even if it is no.',
        },
        {
          q: 'A grid operator has the boards of three workstreams spread over three rooms and escalations take weeks. Which space solves that best?',
          options: ['An extra stand-up of fifteen minutes, per workstream', 'A shared archive in which the programme’s decisions are kept', 'A second steering group per workstream, with its own sponsor', 'An obeya: one room where all the programme’s boards hang together'],
          answer: 'An obeya: one room where all the programme’s boards hang together',
          why: 'An obeya, “big room”, shows everything in one place, so problems surface quickly. Extra meetings or archives do not make problems visible.',
        },
      ],
      practice: [
        {
          q: 'You explain a project’s tier meetings. Match each level to who or what belongs there.',
          kind: 'match',
          pairs: [
            ['Tier 1', 'A workstream’s stand-up, daily at the board'],
            ['Tier 2', 'The project manager with the workstream leads, only what tier 1 did not solve'],
            ['Tier 3', 'The sponsor or steering group, who always send an answer back'],
            ['Obeya', 'A room where all the programme’s boards hang together'],
          ],
          why: 'Each level picks up what the level below did not solve, and the obeya makes everything visible in one room.',
        },
        {
          q: 'You make an issue in the project visible on the boards. Put the steps in the right order.',
          kind: 'order',
          items: [
            'The team reports the issue in the workstream’s stand-up',
            'After the agreed time it goes to the project manager and the workstream leads',
            'Then it goes to the sponsor or steering group',
            'The higher level sends an answer back down',
          ],
          why: 'Each level has a fixed time; only when it is over does it go up. The answer always comes back, even if it is no.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a dairy plant. Tier meetings were introduced, but after two months hardly anyone escalates any more. A shift lead tells you: “If I take something up, I never hear about it again. And the department manager then asks why I didn’t solve it myself.”',
        ask: 'What do you propose to plant leadership?',
        model: 'I would propose that every escalation on the board gets an answer within an agreed time, even if it is no, and that the answer is passed back at tier 1. I would also ask the department manager to thank people for escalating instead of questioning them. And I would propose tracking the time from escalation to solution and discussing it every month.',
        rubric: [
          'Makes sure every escalation gets feedback',
          'Addresses the manager’s reaction that punishes escalation',
          'Proposes measuring how long escalations take',
        ],
        pushback: {
          lines: [
            '“I do want shift leads to think for themselves first. Otherwise everything lands on my desk.”',
            '“I don’t have time to respond to every note on the board.”',
          ],
          model: '“Thinking for themselves first is exactly right, and the escalation rule says how long they do that. What goes wrong now is that they stop reporting. An answer doesn’t have to be a solution: ‘no, and here’s why’ in one sentence is enough. Shall we try it for a month and then see how much really lands with you?”',
          rubric: [
            'Acknowledges that thinking for themselves is good',
            'Makes the answer small and doable',
            'Proposes a trial period with measurement',
          ],
        },
      },
      sayIt: 'Explain to a department manager in 60 seconds how tier meetings work and why feedback on escalations is essential.',
      terms: [
        { term: 'Daily management', def: 'The fixed system of short meetings, boards and escalation an organisation uses to steer every day.' },
        { term: 'Tiered meetings', def: 'Linked short meetings in tiers (team, department, leadership) through which problems move up quickly.' },
        { term: 'Escalation rule', def: 'The agreement on how long an issue may stay at one tier before it goes to the next.' },
        { term: 'Visual management', def: 'Boards on which everyone sees at a glance how things are going and what is open.' },
        { term: 'Obeya', def: 'Japanese for “big room”: a room where all the boards of a project or programme hang together.' },
      ],
    },
    {
      id: 'pm.run.multiparty',
      gist: 'Solve issues between companies with one joint issue log and at the level where the work happens, before going to the top.',
      title: 'Issues between companies',
      pre: [
        {
          q: 'An automation supplier delivers two weeks late. Your project manager wants to call the supplier’s director straight away. What is usually the better first step?',
          options: ['Call the supplier’s director: starting higher speeds up the decision', 'First talk to the supplier’s project manager, per the escalation matrix', 'Send a notice of default, so the deadline starts running formally at once', 'Wait until the delivery is there and then assess the damage'],
          answer: 'First talk to the supplier’s project manager, per the escalation matrix',
          why: 'Whoever goes straight to the top damages the relationship at the level where the work happens and has no step left afterwards.',
        },
      ],
      parts: [
        {
          id: 'joint',
          title: 'One joint issue log',
          teach: [
            'Many projects cross company borders: a factory with an automation supplier, a grid operator with a contractor. The client buys the work; the contractor delivers it. Issues between them are harder, because each has their own interest, boss and contract.\n\nThe basis: one joint issue log, the list of open problems, which both parties see and update, and which is reviewed in the joint project meeting.',
          ],
          why: [
            'Two logs give two versions of the same delivery, and then the conversation is about who is right. One shared log fixes the facts, so it can be about the solution.',
          ],
          simpler: [
            'Think of two people having a house renovated who each keep their own written agreement with the builder. They argue over what was promised. One shared document in which both sides write prevents that quarrel.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'matrix',
          title: 'The escalation matrix',
          teach: [
            'Agree an escalation matrix at the start: per level who talks to whom on both sides, and after how much time an issue goes up a level. For example: project manager with project manager, five working days; then account manager with sponsor; then director with director.\n\nThat way both sides escalate at the same time and to each other’s equal. A director who calls a project manager skews the relationship.',
          ],
          why: [
            'Talking with your equal keeps the conversation at one height, so nobody feels pressured. A fixed time limit makes going up an agreement instead of a threat.',
          ],
          simpler: [
            'Think of two shopkeepers in a dispute over a shared awning. The shop assistants talk first, then the branch managers, then the owners. If one owner phones the other shop’s assistant, that assistant feels ambushed.',
          ],
          pictures: [
            {
              id: 'pm.run.multiparty.matrix',
              alt: 'Flow chart of the escalation matrix between two companies: project manager with project manager within five working days, then account manager with sponsor, then director with director.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'penalty',
          title: 'The contract and the penalty',
          teach: [
            'Know the contract, or ask someone who does. Many contracts have a penalty clause: an agreed amount for late delivery, often a percentage per week with a maximum. In Dutch law that is called a contractual penalty (BW 6:91–6:94); a court can moderate an excessive penalty, and the details differ per contract.\n\nCalculate the penalty like this: weeks late × percentage per week, and check the maximum.',
          ],
          why: [
            'A fixed amount agreed beforehand spares you from proving the actual damage, and it pushes the supplier to deliver on time. Whoever knows how it is calculated can talk about it calmly instead of bluffing.',
          ],
          simpler: [
            'Think of a library fine of fifty cents per day, with a maximum of ten euros. You know beforehand what returning late costs. Whoever knows the maximum need not be alarmed and can calculate what it will be.',
          ],
          ask: ['r0'],
        },
        {
          id: 'default',
          title: 'Notice of default and solving together',
          teach: [
            'A notice of default (BW 6:82) is the formal letter in which you give the other party a last reasonable period. Often it is needed before the supplier is in default (legally late, so the penalty starts to run); with a fixed delivery date the default can start without it (BW 6:83). And for delay that the supplier is not to blame for, no penalty is due (BW 6:92).\n\nThat is legal work: involve purchasing or lawyers, and do not do this yourself by email.',
            'What goes wrong: each party keeps its own issue log with a different truth. Or a client who waves the contract at every problem, so the supplier does only the minimum.\n\nExperts differ on how fast to bring in the contract. Many advise: solve it together first, with the contract as a safety net. A sharp question to the supplier: “What do you need from us to hit this date?”',
          ],
          why: [
            'The law wants the other side to get a last fair chance first, unless the date was fixed. A faulty letter or period can mean the supplier is not in default and no penalty is due. So specialists do it.',
            'Whoever cites the contract at every problem turns a partner into an opponent, who does only what is required. Solving together keeps the goodwill, and the contract stays as a safety net.',
          ],
          simpler: [
            'Think of a tenant who is behind with the rent. The landlord first sends a last reminder with a period before taking measures. If the due date was fixed and nothing happened, it is already too late.',
            'Think of a client who quotes the contract at every small question to a freelance designer. The designer then does exactly what is written and nothing more. A client who asks kindly gets the extra care too.',
          ],
          example: {
            kind: 'faded',
            text: 'You are a junior Lean consultant at a food manufacturer. An automation supplier is building a new packaging cell; contract value 250,000 euros, penalty clause 0.5% per week late, at most 10%. The cell arrives six weeks late. The production manager wants to “claim the penalty straight away” and call the supplier’s director. The joint issue log shows that two of the six weeks come from the plant sending the floor drawings late.',
            ask: 'How large would the penalty be, and how do you handle this?',
            reveal: '6 × 0.5% = 3% of 250,000 = 7,500 euros, well below the cap of 25,000. But two weeks come from the plant itself. For delay the supplier can’t be blamed for, no penalty is due, so it may come out nearer 4 × 0.5% = 2%, or 5,000 euros.\n\nFollow the escalation matrix: first the project managers, with the joint issue log on the table. Ask what the supplier needs to avoid slipping further. Hand the contract side to purchasing. Only escalate to the directors if the project managers can’t settle it within the agreed time.',
          },
          ask: ['r2', 'c1'],
        },
      ],
      said: 'What you hear in projects: “It’s in the contract. Let them sort it out.”',
      recall: [
        {
          q: 'A contract of 400 thousand euros has a penalty of 0.5% per week late, capped at 10%. The cell is 6 weeks late. How much is the penalty under the clause, before you assess whose fault the delay is, in thousands of euros?',
          number: 12,
          tolerance: 0.1,
          unit: 'thousand euros',
          hint: 'First work out the total percentage over all weeks, check the cap, and take that share of the contract value.',
          why: '6 × 0.5% = 3%; 3% of 400 = 12 thousand euros, under the cap of 40.',
        },
        {
          q: 'The production manager wants to call the supplier’s director at every delay. You explain what the escalation matrix is for. Which explanation is best?',
          options: ['The top managers of both companies talk directly, so decisions come faster', 'It records which party is blamed in case of a penalty, per level', 'Both sides escalate together to their equals, after an agreed time per level', 'It determines how the penalty is calculated and when it starts'],
          answer: 'Both sides escalate together to their equals, after an agreed time per level',
          why: 'The matrix records who talks to whom at which level and when it goes up, so both sides escalate together and to their equals. A director calling a project manager throws the relationship off balance.',
        },
        {
          q: 'The cell arrives six weeks late; the joint issue log shows that two weeks come from drawings the plant delivered late. The production manager wants the full penalty. What do you advise?',
          options: ['Let purchasing or a lawyer split the blame by week; the plant’s two weeks carry no penalty', 'Demand the full penalty and, if there is an objection, use the joint issue log as evidence', 'Demand the penalty for four weeks and send the notice of default yourself by email', 'Waive the penalty, to avoid damaging the relationship with the supplier on the next project'],
          answer: 'Let purchasing or a lawyer split the blame by week; the plant’s two weeks carry no penalty',
          why: 'For delay the supplier cannot be blamed for, no penalty is due; and a notice of default is legal work for which you bring in purchasing or lawyers. The log helps to separate the weeks, not to demand the full penalty.',
        },
        {
          q: 'Plant and supplier each keep their own issue log and in the project meeting the dates for the same delivery differ. What does a joint log change?',
          options: ['The supplier also solves the issues that lie with the plant from now on', 'The plant sets the priority of the supplier’s issues from now on', 'The contract requires the log to be shared, so conflicts disappear', 'Both parties start from the same facts and talk about solutions'],
          answer: 'Both parties start from the same facts and talk about solutions',
          why: 'Two logs give two truths; one log makes the conversation about solutions. A joint log changes nothing about who solves an issue or about the contract.',
        },
      ],
      practice: [
        {
          q: 'You work with a supplier. Match each tool to what it does.',
          kind: 'match',
          pairs: [
            ['Joint issue log', 'Both parties work from the same facts'],
            ['Escalation matrix', 'Both sides go up at the same time to each other’s equal'],
            ['Penalty clause', 'Agreed amount for late delivery'],
            ['Notice of default', 'Formal letter with a last period'],
          ],
          why: 'The log and matrix keep the conversation fair and level; the penalty and notice of default are the legal safety net.',
        },
        {
          q: 'The supplier is late. Which steps are sensible? Choose all that apply.',
          kind: 'all',
          options: [
            'Call the supplier’s director straight away',
            'Have the project managers talk first, following the escalation matrix',
            'Have purchasing or a lawyer assess the contract part',
            'Ask what the supplier needs to hit the date',
          ],
          answers: [
            'Have the project managers talk first, following the escalation matrix',
            'Have purchasing or a lawyer assess the contract part',
            'Ask what the supplier needs to hit the date',
          ],
          why: 'Start at the level of the work, leave the contract to specialists and help the other side solve the problem. Calling a director comes later.',
        },
      ],
      situation: {
        scene: 'You are a junior Lean consultant at a plant that needs a new connection to the power grid. The grid operator, the installer and the plant each keep their own schedule. The installer says it is waiting for the grid operator, the grid operator says it is waiting for drawings from the installer. Commissioning has slipped three weeks already.',
        ask: 'What do you propose?',
        model: 'I would propose to all three parties one joint issue log and one schedule with the handovers between the parties, reviewed together every week. Plus an escalation matrix: who talks to whom at which level, and after how many working days an issue moves up a level. The first issue in that log: who delivers which drawing to whom, by when.',
        rubric: [
          'Proposes one joint issue log and schedule',
          'Agrees an escalation matrix for all parties',
          'Makes the mutual waiting concrete with an owner and a date',
        ],
        pushback: {
          lines: [
            '“We are not sharing our internal schedule with an installer. That’s our business.”',
            '“Under the contract the installer is responsible. Why should we spend time on this?”',
          ],
          model: '“You don’t have to share your whole schedule, only the handovers: what you need from the installer and when. The contract decides who pays if it goes wrong, but commissioning slips for everyone. One list of handovers costs an hour a week and stops us pointing at each other for another three weeks.”',
          rubric: [
            'Acknowledges the wish to keep their own schedule private',
            'Limits sharing to the handovers',
            'Explains why the contract alone doesn’t solve the problem',
          ],
        },
      },
      sayIt: 'Explain to a production manager in 60 seconds why you go through the escalation matrix before you bring in the contract.',
      terms: [
        { term: 'Contractor', def: 'The company that delivers the work to the client.' },
        { term: 'Joint issue log', def: 'One list of open problems that all parties can see and update.' },
        { term: 'Escalation matrix', def: 'For each level, who talks to whom on both sides, and after how long an issue moves up.' },
        { term: 'Penalty clause', def: 'An amount agreed in advance for late delivery, often a percentage per week with a cap.' },
        { term: 'Notice of default', def: 'The formal written notice giving the other party a final reasonable deadline.' },
      ],
    },
  ],
};
