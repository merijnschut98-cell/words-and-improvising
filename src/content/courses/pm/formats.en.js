// pm.formats (English): formats and meetings: which meeting when, designing and leading a workshop, ideas and decisions in a group, and formats on the floor.
export default {
  lessons: [
    {
      id: 'pm.formats.catalogue',
      gist: 'Every meeting has a purpose, participants, a duration and an output; if you cannot name the output, drop the meeting.',
      title: 'A project’s meetings',
      pre: [
        {
          q: 'A sponsor wants a one-hour meeting every week with all twelve team members, to keep them involved. Which question do you ask yourself first?',
          options: [
            'Which day clashes least with the team’s diaries',
            'Whether twelve people fit in the same room for an hour',
            'What the meeting produces that a message cannot',
            'Who records the decisions and keeps track of the agreements',
          ],
          answer: 'What the meeting produces that a message cannot',
          why: 'A meeting exists because of what it produces. Days, rooms and minutes are practical, but without an output a message is cheaper.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Meeting or workshop',
          teach: [
            'A project has several meeting formats. Each format has a purpose, participants, a duration and an output. A meeting is meant to share or to decide; a workshop is meant to make something together, such as a list, a map or a plan.\n\nYou see the difference at the end: after a meeting there are decisions and agreements, after a workshop there is something the group made.',
          ],
          why: [
            'Talking and deciding moves information between people, so the result lives in their heads and in agreements. Making something together builds an object, so the result is there when it ends.',
          ],
          simpler: [
            'Think of a family at the table. Talking about who does the shopping is a meeting. Packing a moving box together until there is a full box you can point to is a workshop.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'regular',
          title: 'The regular meetings',
          teach: [
            'Kick-off: the project starts, 60 to 90 minutes, with goal, roles and first steps as output. The stand-up is the daily check: 15 minutes daily at the board, where the work is visible, so everyone sees who works on what and where someone is stuck.',
            'The weekly takes 30 to 60 minutes and covers the team’s progress and problems. The steering group meets every few weeks. The sponsor sits there, the manager who pays for the project, and the sponsor takes decisions the team cannot take itself, such as about extra money or a different scope.',
          ],
          why: [
            'the more often the work changes, the more often you need to coordinate. Work shifts every day, so that check is short and daily. A start happens once, so it may take longer.',
            'The team solves small problems itself, but some decisions are not the team’s: money, scope, people. They must go to whoever owns them, at fixed moments, so they do not sit waiting.',
          ],
          simpler: [
            'Think of a football team. Before the season you agree who plays where and how you work together: that is the start. During every match you shout short tips to each other along the line: that is the daily check.',
            'Think of a crew laying out a garden. The foreman talks through what is done and what is going wrong with the crew every week. If the crew wants to change the whole design, the client decides that, at a fixed moment.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'planned',
          title: 'Showing and looking back',
          teach: [
            'A review or demo shows the working result to the people who will use it, as soon as there is something to show. A retrospective looks not at the result but at the way of working: what went well, and what do we do differently next time?',
            'A sponsor check-in is a short, fixed conversation between you and the sponsor: 20 to 30 minutes, every two to four weeks. You cover what goes well, where it is stuck and what you need. That way the sponsor hears setbacks from you, not from someone else.',
          ],
          why: [
            'Users only notice whether something fits their work when they see or try it. Looking back at the way of working only helps when the team itself says what was going on.',
            'A sponsor who is updated regularly knows the project and can help fast. If they are surprised only after months, the setback is big and the options are gone.',
          ],
          simpler: [
            'Think of a cook who lets guests taste a new dish before putting it on the menu. After the evening the kitchen team talks about how it went, not about the dish.',
            'Think of a parent who talks to their child’s mentor a few times a year. They hear early that things are slipping and can still adjust, instead of only at the report card.',
          ],
          pictures: [
            {
              id: 'pm.formats.catalogue.meetings',
              alt: 'Table of five meetings with their duration and what they produce: kick-off, stand-up, weekly, steering group and sponsor check-in.',
            },
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'workshop',
          title: 'The workshop',
          teach: [
            'The workshop is the format that is underrated most. It takes two to three hours, has one goal and delivers one visible result. If you can point to the result, you see at once whether the session worked.',
          ],
          why: [
            'A group’s attention is limited. With more goals, none gets finished. One goal with a visible result gives the group something to work towards and you something to check against afterwards.',
          ],
          simpler: [
            'Think of friends doing a jigsaw together. They have one picture in mind and after an afternoon it is there. If they start other puzzles on top, no picture is finished at the end.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'output',
          title: 'Every meeting an output',
          teach: [
            'Every meeting has a meeting output you can point to: a decision, a list, a map or an agreement. If you cannot name the output, the meeting is a candidate to drop or to replace with a message.',
          ],
          why: [
            'A meeting costs the time of everyone present at once. If it produces nothing a message would not also give, you pay that time for nothing.',
          ],
          simpler: [
            'Think of a subscription you pay for every month but never use. As long as nobody checks what it gives, it keeps running. Cancel it and you keep the money without missing anything.',
          ],
          example: {
            kind: 'worked',
            text: 'A six-month project (24 weeks) at a manufacturer: improving work preparation on an assembly line. The meeting calendar by month.\n\nMonth 1: kick-off in week 1 (60 minutes, output: goal, roles, first steps), a workshop on the current situation in week 3 (3 hours, output: a map), from week 1 a 30-minute weekly every week and a sponsor check-in every two weeks.\nMonths 2 and 3: first steering group in week 8, demo of the pilot in week 10.\nMonths 4 and 5: steering group in week 16, second demo in week 18, a workshop on the handover to operations in week 19.\nMonth 6: retrospective in week 23, final steering group in week 24.\nEvery line has an output; the weekly and the sponsor check-in run throughout.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “Shall we just schedule a meeting?”',
      recall: [
        {
          q: 'A colleague calls an afternoon with the planners “a workshop”. How can you tell it really is one?',
          options: [
            'The sponsor takes the decisions about the planning in the room',
            'The group makes something together that is visible afterwards',
            'The afternoon lasts longer than two hours and has more than ten people',
            'The team shares the week’s progress with the team leader',
          ],
          answer: 'The group makes something together that is visible afterwards',
          why: 'A workshop produces something the group made itself, such as a list or a map. Taking decisions and sharing progress is what a meeting does; the length says nothing.',
        },
        {
          q: 'The team has a working prototype of the new planning tool. Which meeting format do you use to show it to the planners who will work with it?',
          options: [
            'A kick-off with the whole team',
            'A sponsor check-in with the client',
            'A steering group with the management',
            'A demo or review with the users',
          ],
          answer: 'A demo or review with the users',
          why: 'A demo or review shows the working result to those who will use it. The sponsor check-in and steering group are for decisions, and the planners are not in them.',
        },
        {
          q: 'The sponsor asks how much of his time the steering group costs. The project lasts 20 weeks and has a 90-minute steering group every four weeks. How many hours of steering group is that in total?',
          number: 7.5,
          tolerance: 0.2,
          unit: 'hours',
          hint: 'First work out how many steering groups fit in the project, then convert the duration to hours.',
          why: '20 / 4 = 5 steering groups. 5 × 1.5 hours = 7.5 hours.',
        },
        {
          q: 'After four weeks you still cannot point to a decision, list or agreement that the weekly meeting produced. What do you do?',
          options: [
            'Cancel the meeting or replace it by a written update',
            'Shorten the meeting from an hour to half an hour and keep holding it',
            'Invite more people so the meeting feels more important',
            'Leave the meeting because it is already in the team’s diaries',
          ],
          answer: 'Cancel the meeting or replace it by a written update',
          why: 'A meeting without a visible output is a candidate to cancel or replace by a message. Shortening keeps the cost without adding anything.',
        },
        {
          q: 'Match each meeting with what it is for.',
          kind: 'match',
          pairs: [
            [
              'Kick-off',
              'The project starts, with goal, roles and first steps',
            ],
            [
              'Stand-up',
              'A short daily check at the board',
            ],
            [
              'Steering group',
              'The sponsor takes decisions the team cannot take',
            ],
            [
              'Retrospective',
              'Looking at the way of working',
            ],
          ],
          why: 'Each format has one job: the kick-off starts, the stand-up coordinates daily, the steering group decides and the retrospective looks at the way of working.',
        },
        {
          q: 'Which traits belong to a workshop? Select all that apply.',
          kind: 'all',
          options: [
            'It is mostly about reporting progress to the sponsor',
            'It has one goal',
            'It produces a result you can photograph',
            'It ends with decisions the sponsor takes for the group',
            'It takes about two to three hours',
          ],
          answers: [
            'It has one goal',
            'It produces a result you can photograph',
            'It takes about two to three hours',
          ],
          why: 'One goal, a visible result and two to three hours are the traits. Reporting progress and decisions by the sponsor belong to a meeting.',
        },
      ],
      practice: [
        {
          q: 'Your team of eight wants to check every morning for five minutes who works on what and where someone is stuck. Which format fits best?',
          options: [
            'A one-hour weekly meeting',
            'A stand-up at the board',
            'A steering group with the sponsor',
            'A kick-off with the whole team',
          ],
          answer: 'A stand-up at the board',
          why: 'A short daily check is the stand-up’s job. The weekly and the steering group are too rare and too heavy for this.',
        },
      ],
      situation: {
        scene: 'You start a project at a grid operator. The sponsor says: “Schedule a weekly meeting with the whole team of twelve, otherwise they will not feel involved.”',
        ask: 'What do you propose?',
        model: '“Involvement matters to me too. I propose a 30-minute weekly with the core team, a steering group every four weeks for you, and a short monthly session with everybody in which we show the results. That way everybody hears what is happening and the meeting stays short.”',
        rubric: [
          'Acknowledges the importance of involvement',
          'Proposes different formats with a purpose of their own',
          'Keeps the time cost for the team limited',
        ],
        pushback: {
          lines: [
            '“If I do not see everyone every week, I do not know how things are going.”',
            '“A monthly session is too little, then people hear it too late.”',
          ],
          model: '“I understand you want to see it. You get a short written update every week and a half-hour sponsor check-in every two weeks. If the session turns out to be too little after two months, we hold it more often. We check after the first steering group.”',
          rubric: [
            'Takes the concern about visibility seriously',
            'Offers an alternative with less meeting time',
            'Proposes a moment to adjust',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which meetings a project needs and what each produces.',
      terms: [
        {
          term: 'Meeting format',
          def: 'A kind of meeting with its own purpose, participants, duration and output.',
        },
        {
          term: 'Kick-off',
          def: 'The meeting where the project officially starts: goal, scope, roles and first steps.',
        },
        {
          term: 'Sponsor check-in',
          def: 'A short, fixed conversation with the sponsor, for example twenty minutes every two weeks: what goes well, where it is stuck, what is needed.',
        },
        {
          term: 'Workshop',
          def: 'A session in which a group makes one visible output together, such as a list, a map or a plan.',
        },
        {
          term: 'Meeting output',
          def: 'What exists after the meeting that did not before: a decision, a list, a map or an agreement.',
        },
      ],
    },
    {
      id: 'pm.formats.kickoff',
      gist: 'A kick-off of about 60 minutes in five blocks, with a pre-read beforehand, fixes the goal, roles, rhythm, working agreements and first actions.',
      title: 'Preparing and running a kick-off',
      pre: [
        {
          q: 'You are organising a kick-off for ten people. The agenda is 90 minutes because that is usual. What is the better design question?',
          options: [
            'How do we fit the presentations into ninety minutes without cutting',
            'What must everyone know and have agreed with each other at the end',
            'Which room is free for ninety minutes and big enough for ten people',
            'How do we keep the participants awake during a ninety-minute agenda',
          ],
          answer: 'What must everyone know and have agreed with each other at the end',
          why: 'The length follows from what must be agreed at the end, not the other way round. Presentations, room and energy are execution of an agenda that has not been designed yet.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Two kinds of kick-off',
          teach: [
            'There are two kinds of kick-off. The stakeholder kick-off is for the sponsor and the main stakeholders: people the project affects or can influence. The team kick-off is for the people who do the work. On larger projects you hold the first, then the second.',
          ],
          why: [
            'Stakeholders decide whether the project goes ahead and give support. The team still has to work out how it will work together. Those are two questions with different people and a different agenda.',
          ],
          simpler: [
            'Think of a wedding. First the families talk about what is being celebrated and who pays for what. Then the friends who organise the party meet to agree who does what.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'agenda',
          title: 'The agenda and who speaks',
          teach: [
            'A 60-minute agenda in five blocks. Why, by the sponsor: 10 minutes. Goal and scope, by you: 15. Roles: 10. How do we work together: 10. First steps: 15.\n\nEach block answers one question: why are we doing this, what do we deliver and not deliver (the scope), who does what, how do we treat each other and what happens tomorrow?',
            'The invitation goes to whoever has to agree or take part, not to everyone who would like it. Who speaks is fixed in advance: the sponsor opens, you lead, the others respond briefly.',
          ],
          why: [
            'In an hour the group goes from not knowing to knowing. Each block builds on the one before: why, what, who, how, what now. If one is missing, a gap remains.',
            'Each extra participant costs an hour of their time and slows the conversation. If it is fixed in advance who speaks, nobody has to guess who has the floor.',
          ],
          simpler: [
            'Think of a recipe you follow for the first time: what you are making, which ingredients you need, who chops what and in which order. Skip a step and the dish will not come out right.',
            'Think of an orchestra. The conductor knows who plays when, and only those who play an instrument sit on the stage. A listener who also wants to join in only makes it messier.',
          ],
          pictures: [
            {
              id: 'pm.formats.kickoff.agenda',
              alt: 'Table of the 60-minute kick-off in five blocks, with the minutes per block: why, goal and scope, roles, how do we work together and first steps.',
            },
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'preread',
          title: 'The pre-read',
          teach: [
            'Send a one-page pre-read two days ahead: the goal in one sentence, the scope, who is invited and why, and the agenda. Whoever reads it does not need to hear in the room what is already there. That lets you shorten blocks: the pre-read replaces the explanation, the kick-off is for agreements.',
          ],
          why: [
            'Reading is faster than listening, and everyone reads at their own pace without the group waiting. The time in the room is then free for what only works together: agreeing.',
          ],
          simpler: [
            'Think of a restaurant that puts the menu on its website beforehand. Guests walk in knowing what they want, so the evening is about the food and the conversation instead of explaining dishes.',
          ],
          ask: [
            'r0',
            'r2',
            'c0',
          ],
        },
        {
          id: 'result',
          title: 'What is settled at the end',
          teach: [
            'At the end five things are fixed. A goal sentence everyone agrees with. The roles. The meeting rhythm. The working agreements: a few agreements on how to work together, such as replying within a day and putting decisions in one list. The first three actions, each with an owner and a date.',
            'Send this report to everyone within 24 hours, in the same words as in the room. It is the first proof that the kick-off produced something, and it stops everyone remembering it differently.',
          ],
          why: [
            'A kick-off has worked if people know what to do the next day. Each of these five removes a reason to keep waiting: what, who, when, how and what now.',
            'People forget quickly and each remember their own version. A report the same day fixes what was really agreed, before the versions drift apart.',
          ],
          simpler: [
            'Think of a moving day. You can only start when everyone knows which room the boxes go to, who carries what and when the van is back. If such an agreement is missing, someone stands around looking.',
            'Think of friends planning a trip who each remember something different about who books what. A message the same evening with the agreements prevents arguments about what was said.',
          ],
          example: {
            kind: 'worked',
            text: 'A kick-off for a project that improves work preparation at a grid operator. Ten people, originally planned for 90 minutes: 10 × 1.5 = 15 hours.\n\nYou redesign it. The pre-read (goal, scope, who and why) goes out two days ahead; the explanation block drops out. A 60-minute agenda: why (sponsor) 10, goal and scope 10, roles 10, working agreements 10, first steps 15, wrap-up 5. Ten people × 1 hour = 10 hours: 5 hours saved.\n\nEnd: a goal sentence, five roles, a weekly on Tuesdays, two working agreements, three actions with name and date. Sent the same day.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “The kick-off was fine, but afterwards nobody knew what had been agreed.”',
      recall: [
        {
          q: 'Two days before the kick-off you send one page with the goal, the scope, who is coming and why, and the agenda. What is the main purpose?',
          options: [
            'Participants can object to the goal and the scope beforehand',
            'The sponsor no longer needs to say anything about the why in the room',
            'The room spends its time on agreements instead of explanation',
            'The kick-off report is no longer needed afterwards',
          ],
          answer: 'The room spends its time on agreements instead of explanation',
          why: 'The pre-read takes over the explanation, so the kick-off has time for agreements. The sponsor still opens, and the report with agreements still goes out within 24 hours.',
        },
        {
          q: 'The end of your 60-minute kick-off is in sight. Which five things must now be settled?',
          options: [
            'A goal sentence, the roles, the meeting rhythm, working agreements and the first three actions',
            'The project plan, the schedule, the budget, the risk list and the first report',
            'The scope, the milestones, the steering group members, the budget split and the communication plan',
            'The goal, the costs, the quality requirements, the schedule and a final report for the sponsor',
          ],
          answer: 'A goal sentence, the roles, the meeting rhythm, working agreements and the first three actions',
          why: 'These five turn a gathering into a start: everyone knows the goal, role, rhythm, rules and what happens tomorrow. Planning and budgeting are work for after the kick-off.',
        },
        {
          q: 'Thanks to a pre-read the kick-off for 12 people can go from 75 to 45 minutes. How many hours do you save in total, across all participants together?',
          number: 6,
          tolerance: 0.2,
          unit: 'hours',
          hint: 'First work out how many minutes are saved per person, then multiply by the number of people.',
          why: '75 − 45 = 30 minutes, so 0.5 hours per person. 12 × 0.5 = 6 hours.',
        },
        {
          q: 'You have held a stakeholder kick-off for the sponsor and the main stakeholders. When do you also hold a team kick-off afterwards?',
          options: [
            'When the scope was not yet approved by the stakeholders at the first kick-off',
            'When the stakeholders had not received a pre-read before the first kick-off',
            'When the sponsor could not say at the first kick-off why the project exists',
            'When the people who do the work still have to agree roles and working agreements',
          ],
          answer: 'When the people who do the work still have to agree roles and working agreements',
          why: 'The stakeholders settle the why and give support; the team still has to agree how it works. A missing pre-read or a scope that still needs approval is settled with the stakeholders, not by a team kick-off.',
        },
        {
          q: 'Match each kick-off block with the question it answers.',
          kind: 'match',
          pairs: [
            [
              'Why, by the sponsor',
              'Why are we doing this?',
            ],
            [
              'Goal and scope, by you',
              'What do we deliver and not deliver?',
            ],
            [
              'Roles',
              'Who does what?',
            ],
            [
              'First steps',
              'What happens tomorrow?',
            ],
          ],
          why: 'Each block has one question: the sponsor gives the why, you the goal and scope, the roles say who does what and the first steps what happens tomorrow.',
        },
        {
          q: 'You are closing your kick-off. Which things do you fix and send round within 24 hours? Select all that apply.',
          kind: 'all',
          options: [
            'The goal sentence',
            'The full budget of the project',
            'The working agreements',
            'The first three actions with owner and date',
            'The meeting rhythm',
          ],
          answers: [
            'The goal sentence',
            'The working agreements',
            'The first three actions with owner and date',
            'The meeting rhythm',
          ],
          why: 'The goal sentence, the roles, the rhythm, the working agreements and the first actions are fixed. A full budget does not belong in a one-hour kick-off.',
        },
      ],
      practice: [
        {
          q: 'You want everyone in the kick-off only to agree things, not to hear what is already on paper. What do you do?',
          options: [
            'Make the kick-off longer so the explanation fits',
            'Have the sponsor repeat the explanation at the end',
            'Write out the goal in the room itself',
            'Send a one-page pre-read two days ahead',
          ],
          answer: 'Send a one-page pre-read two days ahead',
          why: 'A pre-read takes over the explanation, so the room has time for agreements. Lengthening or repeating costs more room time.',
        },
      ],
      situation: {
        scene: 'You prepare a kick-off at a manufacturer. The sponsor wants all five department heads to present for a quarter of an hour each. That makes the kick-off 75 minutes long before you have said anything.',
        ask: 'What do you say to the sponsor?',
        model: '“I understand you want every department to be heard. What if each head writes one page that we send round beforehand, and in the kick-off we only discuss where they touch? Then we keep 60 minutes for goal, roles and agreements and everyone has had their say.”',
        rubric: [
          'Acknowledges the wish for every department to be heard',
          'Proposes a pre-read instead of presentations',
          'Keeps time free for agreements',
        ],
        pushback: {
          lines: [
            '“Nobody reads a page. They have to hear it.”',
            '“If I may not say it myself, my department will feel ignored.”',
          ],
          model: '“That works too: each head gets two minutes to name the main point of the page. That is ten minutes instead of 75. Whoever wants to read it has it; whoever wants to hear it hears it. You open and say why this matters for everyone.”',
          rubric: [
            'Takes the feeling of being ignored seriously',
            'Offers a short speaking slot as an alternative',
            'Gives the sponsor a visible role',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you structure a one-hour kick-off and what is fixed at the end.',
      terms: [
        {
          term: 'Working agreements',
          def: 'A few agreements on how the team works together, such as reply time and where decisions are kept.',
        },
        {
          term: 'Pre-read',
          def: 'A short text participants read before the meeting, so the time in the room goes to agreements.',
        },
        {
          term: 'Team kick-off',
          def: 'The kick-off for the people who do the work: roles, working agreements and first steps.',
        },
        {
          term: 'Stakeholder kick-off',
          def: 'The kick-off for the sponsor and key stakeholders: why the project exists and what they expect from it.',
        },
      ],
    },
    {
      id: 'pm.formats.system',
      gist: 'Build a meeting system that decides, aligns and learns, with a cadence that follows the pace of the work.',
      title: 'The meeting system of one project',
      pre: [
        {
          kind: 'best',
          q: 'A project has nine fixed meetings and nobody gets round to working any more. What is the best first step?',
          options: [
            'Make the meetings fifteen minutes shorter, so time frees up in the week',
            'Bundle the meetings on two fixed days, so the rest of the week stays free',
            'Let the team vote on which meeting is least useful and cancel that one',
            'Check per meeting whether it produces a decision, coordination or a lesson',
          ],
          answer: 'Check per meeting whether it produces a decision, coordination or a lesson',
          close: 'Bundle the meetings on two fixed days, so the rest of the week stays free',
          why: 'Only when you know what each meeting produces can you see what is double or missing. Bundling is a good second step, but you would still bundle meetings whose output you do not know.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'Three jobs, no doubles',
          teach: [
            'A project has a meeting system: the set of meetings that together must do three things. Decide (steering group, sponsor check-in), coordinate (stand-up, weekly) and learn (demo, retrospective). Each job must be covered by at least one meeting and preferably not by three.',
            'List what each meeting produces. What is double, you merge. What is missing, you add. That way the system gets smaller or fuller, without a job left uncovered.',
          ],
          why: [
            'A job without a meeting is left undone: nobody decides, coordinates or learns. A job with too many meetings costs time with nothing added. Coverage and thrift both pull on the system.',
            'Only when you put each meeting’s output next to the job do you see where two do the same job and where a job has no one. You do not find that by looking at the agenda.',
          ],
          simpler: [
            'Think of a household. Shopping, cooking and washing up all have to happen. If three people all cook at once, the kitchen is full and the dishes stay.',
            'Think of clearing out a cupboard. You take everything out and sort it into groups: what is double, what is broken, what you are missing. Only then do you know what belongs in it.',
          ],
          pictures: [
            {
              id: 'pm.formats.system.tasks',
              alt: 'Tree overview of the meeting system with three jobs: decide (steering group, sponsor check-in), coordinate (stand-up, weekly) and learn (demo, retrospective).',
            },
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'cadence',
          title: 'The rhythm of each meeting',
          teach: [
            'The cadence is the rhythm of a meeting. As a rule of thumb it follows how fast the work changes: daily or weekly for coordination, monthly for decisions, at milestones for learning. A milestone is a checkpoint with a date, such as “pilot ready”.',
          ],
          why: [
            'Coordination goes stale quickly, because the work shifts every day. Decisions only come when there is something to decide. Learning needs a finished piece of work to look back on.',
          ],
          simpler: [
            'Think of a garden. You mow the lawn often, trim the hedge a few times a year and review the whole design only after a season. Each part grows at its own pace and so gets its own rhythm.',
          ],
          ask: [
            'r7',
          ],
        },
        {
          id: 'replace',
          title: 'Sometimes a message is enough',
          teach: [
            'Not every meeting has to stay a meeting. A one-page written update replaces a status round. An asynchronous update lets people respond within an agreed period, say 48 hours, in their own time. It works for information and simple choices, not for a conflict.',
          ],
          why: [
            'Information does not need to reach everyone at the same time. A message can be read by each person at their own moment. A conflict lives on tone and reaction, which text that takes days does not carry.',
          ],
          simpler: [
            'Think of a notice board in the corridor where you pin an announcement. Everyone reads it when they pass, without the work stopping. You do not settle a quarrel with a note on a board.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'hybrid',
          title: 'Hybrid, room or screen',
          teach: [
            'One rule for a hybrid meeting: if one person is remote, everyone joins on their own screen, even when they sit together in a room. Then nobody is second-class, and the room microphone makes no difference.',
            'For a meeting with a conversation or conflict, choose the room; for coordination a screen is enough. In the room you see tone and reactions at once, and you need that when it chafes.',
          ],
          why: [
            'In a room people talk to each other, and someone remote hears half and reacts late. On their own screens everyone hears and sees the same and gets the floor equally easily.',
            'In a conflict what matters is what people feel, and you see that in face and posture. A screen shows part of it, the room all of it. Catching up on tasks does not need that.',
          ],
          simpler: [
            'Think of a phone call where one person is on the line and the rest sit together at a table and hear each other talk. The remote person misses the looks and the muttered remarks. If everyone calls in, nobody has the advantage.',
            'Think of a tricky conversation with a friend: you would rather have it at a table than by text. A plan for the weekend you can easily arrange with a message.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'exceptions',
          title: 'When it does not fit',
          teach: [
            'Three exceptions. The sponsor who keeps cancelling: make it a fixed quarter of an hour plus a written update, and record decisions in a list. A client culture of long meetings: agree an end time and an agenda in advance. Shift work: a short stand-up at the handover between shifts and a written update, instead of a meeting the night shift can never attend.',
          ],
          why: [
            'A good system adapts to who cannot attend, not the other way round. A sponsor with little time gets a shorter slot, a crew that works at night gets something on paper. The goal, decisions and coordination, stays the same.',
          ],
          simpler: [
            'Think of a bus that does not stop for everyone. For those who live far away there is a timetable on a card at the stop. The destination stays the same, only the way to get there differs.',
          ],
          example: {
            kind: 'faded',
            text: 'A project at a manufacturer has nine fixed meetings:\n1. daily stand-up, 15 minutes\n2. weekly team meeting, 60 minutes\n3. weekly planning meeting, 60 minutes\n4. weekly status meeting with the manager, 45 minutes\n5. weekly client call, 30 minutes\n6. monthly steering group, 90 minutes\n7. monthly sponsor check-in, 45 minutes\n8. demo every other week, 60 minutes\n9. retrospective every other week, 60 minutes\nA month counts four weeks and twenty working days. Together that is about 24 hours of meetings a month.',
            ask: 'Which do you merge, which do you replace by a written update, and which do you keep? Check that deciding, coordinating and learning stay covered.',
            reveal: 'The team meeting and the planning meeting become one weekly of 60 minutes. The status meeting with the manager becomes a written update from the same board. The client call and the demo alternate instead of both running. The retrospective becomes monthly. The stand-up, the sponsor check-in and the steering group stay.\n\nDeciding: steering group and sponsor check-in. Coordinating: stand-up and weekly plus the update. Learning: demo and retrospective. Everything is still covered. The total drops from about 24 to about 15 hours a month.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'What you hear in projects: “I sit in meetings all day and do not get to my work.”',
      recall: [
        {
          q: 'You check a project’s meeting system: steering group, sponsor check-ins, stand-up and weekly, but no demo or retrospective. Which task is not covered?',
          options: [
            'Deciding: nowhere does the sponsor choose between options',
            'Learning: nothing looks back at the result or the way of working',
            'Coordinating: nobody aligns the daily work with one another',
            'Reporting: no progress goes to the sponsor',
          ],
          answer: 'Learning: nothing looks back at the result or the way of working',
          why: 'Deciding runs through the steering group and sponsor check-in, coordinating through the stand-up and weekly. Learning (demo, retrospective) is missing. Reporting is not one of the three tasks.',
        },
        {
          q: 'In a hybrid weekly, five people sit together in the room and one colleague joins remotely. What is the rule from this lesson?',
          options: [
            'The person on the remote link speaks first when an agenda point is opened',
            'The room uses one camera and one microphone, so the colleague follows the conversation',
            'The people in the room also join on a screen of their own',
            'The remote colleague gets the decisions afterwards and can then respond',
          ],
          answer: 'The people in the room also join on a screen of their own',
          why: 'If one person is remote, everyone joins on a screen of their own. Then nobody is second-rate; a room microphone does not remove that difference.',
        },
        {
          q: 'You merge the 60-minute team meeting and the 45-minute planning meeting into one weekly meeting of 60 minutes. How many hours does that save in four weeks?',
          number: 3,
          tolerance: 0.1,
          unit: 'hours',
          hint: 'First add the minutes per week before and after merging, then convert the difference to hours.',
          why: 'Per week 105 − 60 = 45 minutes. In four weeks 4 × 45 = 180 minutes = 3 hours.',
        },
        {
          kind: 'best',
          q: 'Two team leaders disagree about who pays for the handover between shifts and the conversation gets heated. Which format is best to resolve this?',
          options: [
            'A meeting in the room, where you see tone and reactions directly',
            'An asynchronous round by message with 48 hours to respond',
            'A written update to both with your own judgement in it',
            'A hybrid meeting where everyone sits at home on a screen of their own',
          ],
          answer: 'A meeting in the room, where you see tone and reactions directly',
          close: 'A hybrid meeting where everyone sits at home on a screen of their own',
          why: 'For a conflict you prefer the room: you see tone and reaction. A screen is enough for coordination, and asynchronous works for information and simple choices, not for a conflict.',
        },
        {
          q: 'Match each meeting with the job it covers in the system.',
          kind: 'match',
          pairs: [
            [
              'Steering group',
              'Deciding',
            ],
            [
              'Stand-up',
              'Coordinating',
            ],
            [
              'Demo',
              'Learning',
            ],
            [
              'Sponsor check-in',
              'Deciding and updating the sponsor',
            ],
          ],
          why: 'The steering group and sponsor check-in cover deciding, the stand-up and weekly cover coordinating and the demo and retrospective cover learning.',
        },
        {
          q: 'For which messages does an asynchronous update with a 48-hour reply time fit? Select all that apply.',
          kind: 'all',
          options: [
            'Sharing information that is not urgent',
            'A sharp conflict between two team leaders',
            'A conversation where tone and reaction matter',
            'A simple choice between two options',
          ],
          answers: [
            'Sharing information that is not urgent',
            'A simple choice between two options',
          ],
          why: 'Information and simple choices can be read and answered in your own time. A conflict needs tone and immediate reaction, which text loses.',
        },
        {
          q: 'The sponsor of your project keeps cancelling the steering group. According to the lesson, what is the best approach?',
          options: [
            'A fixed quarter of an hour plus a written update, and record decisions in a list',
            'Abolish the steering group, since they do not come anyway',
            'Postpone the steering group until they have time again',
            'Let a deputy decide without the sponsor',
          ],
          answer: 'A fixed quarter of an hour plus a written update, and record decisions in a list',
          why: 'A shorter fixed slot with an update fits their diary and keeps decisions pinned. Abolishing or postponing leaves decisions waiting, and a deputy lacks the mandate.',
        },
        {
          q: 'A project team switches between tasks every day but only coordinates monthly. What is the problem according to the rule of thumb for cadence?',
          options: [
            'Decisions belong daily, so the steering group should meet more often',
            'Learning belongs monthly, so the demo is missing',
            'Coordination cannot happen more often than monthly without wasting time',
            'Coordination goes stale fast and fits a daily or weekly rhythm',
          ],
          answer: 'Coordination goes stale fast and fits a daily or weekly rhythm',
          why: 'The work shifts every day, so a monthly coordination always lags behind. Decisions and learning have their own, slower rhythm.',
        },
      ],
      practice: [
        {
          q: 'A night crew can never attend the day crew’s weekly. What fits best?',
          options: [
            'A short stand-up at the handover and a written update',
            'Move the weekly to the night for everyone',
            'Leave the night crew out of the system',
            'Report the decisions to the night crew after the fact',
          ],
          answer: 'A short stand-up at the handover and a written update',
          why: 'The system adapts to who cannot attend: a short check at the handover and something on paper. The rest excludes the night crew or burdens the day crew.',
        },
      ],
      situation: {
        scene: 'The sponsor of your project cancels the steering group for the third time in a month. Two decisions are waiting that the team cannot take itself.',
        ask: 'What do you propose?',
        model: '“I know your diary is full. What if the steering group becomes 30 minutes, with the decision paper two days ahead, and a decision you do not want to take in the room can be settled in writing? Then the list of decisions is always with you and the project keeps moving.”',
        rubric: [
          'Acknowledges the sponsor’s full diary',
          'Proposes a lighter form with a written alternative',
          'Ties it to the decisions that are waiting',
        ],
        pushback: {
          lines: [
            '“I trust you, decisions can simply go ahead without me.”',
            '“Just send me an email, I will see.”',
          ],
          model: '“Thank you for the trust. These two decisions are about budget and about an agreement with the client; I cannot decide them myself and I do not want you to wish later you had decided otherwise. An email with the two options and my recommendation costs you five minutes. Could you answer by Friday?”',
          rubric: [
            'Thanks them for the trust and stays calm',
            'Explains why these decisions are not the team’s',
            'Asks for a concrete answer with a date',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you prune the meetings of one project without losing decisions, coordination and learning.',
      terms: [
        {
          term: 'Cadence',
          def: 'The rhythm in which a meeting recurs, fitting how fast the work changes.',
        },
        {
          term: 'Written update',
          def: 'A short text at a fixed moment that replaces a meeting when nobody needs to talk.',
        },
        {
          term: 'Asynchronous update',
          def: 'Consultation in which people respond in their own time within an agreed period.',
        },
        {
          term: 'Hybrid meeting',
          def: 'A meeting in which some sit together in a room and others join remotely.',
        },
      ],
    },
    {
      id: 'pm.formats.governance',
      gist: 'The invitation list is a power decision, you prepare decisions beforehand, and every meeting you add costs scarce time; hand over the chair.',
      title: 'The meeting as governance',
      pre: [
        {
          kind: 'best',
          q: 'A decision on a new line layout is on Thursday’s steering group, and two members have a big stake in it. What is the best way to show them the proposal?',
          options: [
            'In the steering group itself, so the discussion starts fresh and open',
            'Through the sponsor, who explains the proposal to both members on your behalf',
            'A few days earlier, one-to-one, and say openly that you are doing this',
            'In the steering group paper that goes to the members two days beforehand',
          ],
          answer: 'A few days earlier, one-to-one, and say openly that you are doing this',
          close: 'In the steering group paper that goes to the members two days beforehand',
          why: 'You would rather hear objections beforehand and calmly. The paper to all members is good and enough when nobody has a big stake, but it gives no conversation; the sponsor as go-between takes you out of the talk with people who have a stake.',
        },
      ],
      parts: [
        {
          id: 'invite',
          title: 'The invite list is power',
          teach: [
            'Whoever is in the room shapes the decision. An invite list is a power decision: whoever is there counts, whoever is not there can block it later. Ask for every meeting: who has to be there, who is there now, and who should have been there?\n\nSuch a meeting is then governance: the agreement on who decides what and how it gets settled.',
          ],
          why: [
            'Someone who was not heard in a decision does not feel bound by it. They can reopen it later, even if it was formally right. Whoever was there lived through it and so stands behind it.',
          ],
          simpler: [
            'Think of a neighbourhood that meets about a new playground without the residents who live next to it. They file an objection later, even if the plan was properly approved.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'prewire',
          title: 'Preparing decisions in advance',
          teach: [
            'You prepare decisions in advance, they do not fall in the room. That is called pre-wiring: before the meeting you visit the key people, show them your proposal and hear their objections. That way your proposal is already adjusted when it arrives and nobody is surprised.',
            'Pre-wiring takes time and can look like backroom politics. Do it openly: say that you speak to key people separately and why. Surprises in the room cost trust. A decision that surprises the room is often reopened later.',
          ],
          why: [
            'Objections land less hard when someone can voice them in private. Someone who has to defend themselves publicly in the room holds on to their first position.',
            'People who suspect something hidden go looking for the reason and trust the result less. If you say it yourself, there is nothing to discover.',
          ],
          simpler: [
            'Think of a chef who talks through the menu with the owner before it goes on the card. That way the owner does not hear it for the first time in front of the guests.',
            'Think of a neighbour who says: I have already spoken with the rest of the street about the tree. That sounds fair. If you only hear it from someone else, it feels as if it happened behind your back.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'load',
          title: 'Meeting load',
          teach: [
            'Meeting load is the time meetings take from the people who can least afford to lose it. Every meeting you add costs hours of scarce time from busy client people. So for every new meeting ask what it replaces.',
          ],
          why: [
            'Time cannot be stretched. What you add comes off the work, and for people with full diaries that is usually the quiet thinking work. It goes unnoticed until the project falls behind.',
          ],
          simpler: [
            'Think of a full suitcase. What has to go in only fits if something comes out. Whoever keeps adding can no longer close the lid.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'audit',
          title: 'The meeting audit',
          teach: [
            'Questions for a meeting audit: how many hours a week does this team spend in meetings, what does each produce, who is in without a role, and what happens if it stops for four weeks? Add: who is the owner?',
          ],
          why: [
            'The last question tests the meeting against reality. If nothing happens when it stops, it was not needed. If something does happen, you know exactly what the meeting really does.',
          ],
          simpler: [
            'Think of a hallway lamp you leave off for a week. If nobody notices, it did not need to be on. If someone trips on a stair, you know why it was there.',
          ],
          example: {
            kind: 'faded',
            text: 'The management team of a manufacturer (eight people) each spend 22 hours a week in meetings, in a working week of 40 hours. You see: a daily production meeting, a weekly department meeting, a weekly status meeting about an improvement programme, and two meetings nobody knows who started. The director says: “It is busy, but we need it.”',
            ask: 'Write the questions for a meeting audit and make a first proposal. Who chairs, and what do you measure?',
            reveal: 'Questions per meeting: what is the output of the last four weeks (which decisions), who is in without a role, who is the owner, what happens if it stops for four weeks, and what is double? First proposal for a four-week trial: stop the two meetings without an owner or output, replace the status meeting by a written update, and one afternoon a week without meetings.\n\nThe director picks a chair and an owner for the trial; you coach. You measure meeting hours per week and the number of decisions. If the decisions do not fall, the meeting evidently was not needed.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'chair',
          title: 'Handing over the chair',
          teach: [
            'Chairing keeps the rhythm, but the meeting dies when you leave. After two or three times hand the chair to an owner at the client, with you as coach. The decision list stays with the client: that is the sign that the rhythm outlives your departure.',
            'Keep the chair yourself in a conflict or when the owner is a party. A party cannot be a neutral chair. So take it back temporarily and hand it back afterwards.',
          ],
          why: [
            'A rhythm that hangs on one person falls away when that person disappears. By handing it over, the client has a stake and the rhythm lives in the organisation.',
            'A chair who has a stake in the outcome steers without noticing, and the other person sees it. Then nobody believes the process any more.',
          ],
          simpler: [
            'Think of a cycling lesson. You hold the saddle until the child pedals. Then you let go and only walk beside them.',
            'Think of a referee who also plays for one of the teams. Even if they blow fairly, the opponent no longer believes them.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “This meeting has existed for years. Nobody remembers why, but you cannot get out.”',
      recall: [
        {
          q: 'The sponsor wants to keep the invitation list of the rhythm meeting small and leaves out two department heads. What is the risk of that choice, according to this lesson?',
          options: [
            'The meeting becomes too short and so produces fewer decisions',
            'The two heads can block the decision later, because they were not there',
            'The two heads lose their role once the list is formally set',
            'A small list weakens the decision, because fewer votes stand behind it',
          ],
          answer: 'The two heads can block the decision later, because they were not there',
          why: 'An invitation list is an exercise of power: whoever is not there can block it later. It is not about counting votes or the length of the meeting.',
        },
        {
          q: 'Before the steering group you talk separately with three key people about your proposal. How do you prevent this from looking like backroom politics?',
          options: [
            'You limit the talks to the sponsor, so nobody gets a head start',
            'After the steering group you share a report of the pre-wiring with the members',
            'You drop the pre-wiring and bring the proposal to the room unprepared',
            'You say openly that you speak to key people separately and why',
          ],
          answer: 'You say openly that you speak to key people separately and why',
          why: 'Being open about pre-wiring removes the backroom look. A report afterwards comes too late, and starting only in the room brings the surprise that reopens the decision later.',
        },
        {
          q: 'A client’s management team spends 18 hours a week in meetings, in a working week of 40 hours. For your meeting audit you work out what percentage of the working week that is.',
          number: 45,
          tolerance: 1,
          unit: '%',
          hint: 'Divide the hours in meetings by the hours of the working week.',
          why: '18 / 40 = 0.45, so 45%.',
        },
        {
          kind: 'best',
          q: 'You coach the owner of the weekly at the client, who took over the chair after three times. Now the meeting stalls on a conflict between him and a colleague. What is the best response?',
          options: [
            'You let the owner chair and coach him afterwards, so the rhythm stays with the client',
            'You stop the meeting and plan a separate talk; this week’s rhythm lapses',
            'You take the chair back yourself for this item, because the owner is a party',
            'You let the sponsor chair, because a conflict needs authority from above',
          ],
          answer: 'You take the chair back yourself for this item, because the owner is a party',
          close: 'You let the owner chair and coach him afterwards, so the rhythm stays with the client',
          why: 'A party cannot chair neutrally, so in a conflict where the owner is a party you hold it for a moment. Letting the owner chair and coaching him afterwards would win once he is not a party, but here he is in the middle of the conflict; bringing in the sponsor makes the conflict bigger.',
        },
        {
          q: 'Match each situation with what you do about it.',
          kind: 'match',
          pairs: [
            [
              'An important decision is on next week’s steering group',
              'You talk openly with the key people beforehand',
            ],
            [
              'A meeting seems to lead nowhere',
              'You ask the five meeting-audit questions',
            ],
            [
              'The weekly has run well twice without you',
              'You hand the chair to an owner',
            ],
            [
              'The owner is in the middle of the conflict',
              'You take the chair back temporarily',
            ],
          ],
          why: 'Pre-wiring belongs to an upcoming decision, the audit to an unclear output, handover to a stable rhythm and taking it back to a chair who is a party.',
        },
        {
          q: 'Which questions belong to a meeting audit of a client’s management team? Select all that apply.',
          kind: 'all',
          options: [
            'Which room is big enough for the meeting?',
            'Who sits in without a role?',
            'What happens if the meeting stops for four weeks?',
            'Who spoke the longest in the last meeting?',
            'How many hours a week does the team spend in meetings?',
          ],
          answers: [
            'Who sits in without a role?',
            'What happens if the meeting stops for four weeks?',
            'How many hours a week does the team spend in meetings?',
          ],
          why: 'The audit looks at hours, output, roles, owner and what happens without the meeting. The room and speaking time say nothing about usefulness.',
        },
      ],
      practice: [
        {
          q: 'The sponsor wants to add an extra weekly meeting with the client’s team. What do you ask first?',
          options: [
            'Which day clashes least with the diaries for this meeting',
            'Who will chair the meeting and take the minutes',
            'Which existing meeting this replaces',
            'Whether the room is big enough for this meeting',
          ],
          answer: 'Which existing meeting this replaces',
          why: 'Every extra meeting costs scarce time, so the first question is what comes off. Day, minutes and room are practicalities.',
        },
      ],
      situation: {
        scene: 'You lead a project at a manufacturer. The management team is so full of meetings that decisions stay on the table. The director says: “Will you add a weekly project meeting? At least then I know what is going on.”',
        ask: 'What do you say?',
        model: '“I can do that, but then I first ask which meeting it replaces, because the diaries are full. My proposal is to replace the status meeting on the improvement programme by a written update and to put a quarter of an hour of project meeting in its place.”',
        rubric: [
          'Asks which meeting is replaced',
          'Proposes a concrete replacement',
          'Makes the client’s meeting load discussable',
        ],
        pushback: {
          lines: [
            '“My people are used to it. I am not going to cancel meetings.”',
            '“I simply want an extra moment to talk to you.”',
          ],
          model: '“Fine, then we keep the existing status meeting. May I have the first ten minutes for the project? Then you get to talk to me every week without one more meeting. In two months we check whether it is enough.”',
          rubric: [
            'Respects the existing habit',
            'Offers a solution without an extra meeting',
            'Plans a moment to check',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why a meeting is power and how you examine a client’s meeting load.',
      terms: [
        {
          term: 'Chairing',
          def: 'The role of whoever leads a meeting, guards the rhythm and sees to it that it produces decisions.',
        },
        {
          term: 'Pre-wiring',
          def: 'Taking key people through a proposal one-on-one before the meeting.',
        },
        {
          term: 'Meeting load',
          def: 'The time meetings take from the people who can least spare it.',
        },
        {
          term: 'Meeting audit',
          def: 'A short series of questions with which you check what a team’s meetings cost and produce.',
        },
      ],
    },
    {
      id: 'pm.formats.workshop',
      gist: 'A workshop has one goal, delivers a visible outcome and brings in the right people; you design it with goal, outcome, participants and agenda.',
      title: 'What a workshop is',
      pre: [
        {
          q: 'A manager wants “a session” with twelve people to improve the planning. Which question do you need first?',
          options: [
            'How long the session may last and whether it is in a room or online',
            'Which format fits best: brainstorm, brown paper or a voting round',
            'What must exist at the end and who can make it',
            'Which of the twelve will chair the session',
          ],
          answer: 'What must exist at the end and who can make it',
          why: 'A session starts from the output and the people who can make it. Length, format and chair follow from that; whoever starts with the format chooses without knowing what for.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Three traits of a workshop',
          teach: [
            'A workshop differs from a meeting on three points. It has one purpose, it delivers a visible output you can photograph, and it brings in the people who hold the knowledge. If nothing visible is there afterwards, it was a meeting.\n\nOutputs are for example a list of problems, a map of a process, a plan or a chosen order.',
          ],
          why: [
            'One purpose keeps attention on one question. A visible output forces the group to finish something. And whoever holds the knowledge can make something that is right; without them, something comes out that practice later passes by.',
          ],
          simpler: [
            'Think of a neighbourhood job: you want to build a bench, you ask the neighbours who can carpenter, and after the afternoon there is a bench you can touch. Everybody can see something happened.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'design',
          title: 'Four questions for the design',
          teach: [
            'You design a session with four questions. Purpose: why now, and what changes through the session? Output: what is there at the end? Participants: who has the knowledge or has to accept it later? Agenda: blocks with minutes.\n\nAnswer them in that order. Whoever starts with the agenda picks formats without knowing what for.',
          ],
          why: [
            'The questions build on each other. The purpose decides the output, the output decides who is needed, and only then do you know how much time is needed for what. Reverse the order and you fill time without a reason.',
          ],
          simpler: [
            'Think of planning a trip. You know where you want to go, then who is coming, and only then do you book the transport. Book the train before anything else and you may travel to the wrong place.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'arc',
          title: 'The arc of every session',
          teach: [
            'Every session has the same arc. Open: purpose, rules and a short check-in. Diverge: collect widely without judging. Converge: order, choose and work out. Close: who does what by when, and a closing round.',
          ],
          why: [
            'A group cannot think widely and choose at the same time: judging slows new ideas. So wide collecting comes first and choosing after, with opening and closing around it to frame it.',
          ],
          simpler: [
            'Think of cooking for guests. First you put all the ingredients on the counter without choosing. Then you decide what goes in the dish. At the end you lay the table and tell everyone who does what.',
          ],
          pictures: [
            {
              id: 'pm.formats.workshop.arc',
              alt: 'The arc of every session in four steps: open, diverge, converge and close, each with what happens then.',
            },
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'roles',
          title: 'Three roles in the room',
          teach: [
            'Three roles. The facilitator leads the process and does not steer the content. The outcome owner is whoever will use the result and decide about it; they are present at the opening and the close. The scribe writes visibly and photographs the result.',
            'One person can combine the roles of facilitator and scribe in a small group. Facilitator and owner are never the same person.',
          ],
          why: [
            'Whoever leads the process and whoever uses the result want different things: one wants progress, the other a usable answer. Separating the roles keeps the process fair and the result usable.',
            'Leading and writing down can be done by one person if the group is small. But whoever leads and decides can bend the process towards their own answer, so those two roles stay apart.',
          ],
          simpler: [
            'Think of a band rehearsal. The drummer keeps everyone in time but does not choose which song it will be. The band leader decides that, and somebody records the rehearsal so the ideas are not lost.',
            'Think of a small café where one employee makes coffee and also takes payment. That works fine. But the owner who also lets guests vote on the menu naturally gets their own way.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'agenda',
          title: 'The agenda with minutes',
          teach: [
            'You make the agenda last: blocks with minutes that together add up to the length of the session. Add them up and do not forget the break. Leave room for closing, because that is where you agree owners and dates.',
          ],
          why: [
            'Closing is the block that goes first when diverging runs over. Without time for owners and dates the output disappears, so you plan the closing in beforehand.',
          ],
          simpler: [
            'Think of planning a day out with the last train home. You work backwards: first the journey back, then what is left for the outing. That way you avoid missing the train.',
          ],
          example: {
            kind: 'worked',
            text: 'A two-hour workshop at a grid operator about a new weekly routine for work preparation.\n\nPurpose: agree a routine for planning the week. Output: one page with the steps and an owner per step. Participants: six, four planners, the team lead and someone from the field. Outcome owner: the team lead.\n\nAgenda: 10 minutes opening (purpose, rules, check-in); 35 minutes diverge (what does a good planning week need, silent writing); 5 minutes break; 40 minutes converge (cluster, choose and order steps); 15 minutes close (an owner per step, agree the first week); 15 minutes closing round. Together 120 minutes.',
          },
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear in projects: “We will hold a session. What exactly, we will see then.”',
      recall: [
        {
          q: 'Which four questions do you use to design a session, in order?',
          options: [
            'Agenda, participants, purpose and output',
            'Participants, agenda, output and purpose',
            'Purpose, output, participants and agenda',
            'Date, room, participants and agenda',
          ],
          answer: 'Purpose, output, participants and agenda',
          why: 'Purpose and output first: they decide who must be there and what belongs on the agenda. The same four in another order make you choose formats without knowing what for.',
        },
        {
          q: 'In a workshop on the planners’ weekly routine the team leader is the one who will use the output and decide about it. What role does he have in the session?',
          options: [
            'Facilitator: he leads the session and watches the time',
            'Scribe: he writes things down and photographs the result',
            'Participant who joins in but leaves the decision to the group',
            'Outcome owner, present at the opening and the close',
          ],
          answer: 'Outcome owner, present at the opening and the close',
          why: 'The owner uses the output and decides about it, and is therefore at the opening and the close. Facilitator and owner are never the same person, and the scribe only writes.',
        },
        {
          q: 'You are designing a 90-minute session: 10 minutes opening, 25 minutes diverge and 35 minutes converge. How many minutes are left for closing?',
          number: 20,
          tolerance: 1,
          unit: 'minutes',
          hint: 'Add the three blocks and subtract the total from the length of the session.',
          why: '10 + 25 + 35 = 70 minutes. 90 − 70 = 20 minutes.',
        },
        {
          q: 'In a workshop each of the six participants writes ideas silently on sticky notes for five minutes, without anyone judging them. Which part of the session are you in?',
          options: [
            'Converge: ordering the ideas and choosing one',
            'Diverge: collecting widely without judging',
            'Opening: purpose, rules and a short check-in',
            'Closing: who does what by when',
          ],
          answer: 'Diverge: collecting widely without judging',
          why: 'Collecting widely without judging is diverging; it widens the supply. Only afterwards come ordering and choosing (converging), and closing with owners and dates.',
        },
        {
          q: 'Match each part of the arc with what happens then.',
          kind: 'match',
          pairs: [
            [
              'Open',
              'Purpose, rules and a short check-in',
            ],
            [
              'Diverge',
              'Collect widely without judging',
            ],
            [
              'Converge',
              'Order, choose and work out',
            ],
            [
              'Close',
              'Who does what by when',
            ],
          ],
          why: 'The arc runs from opening through wide collecting and choosing to agreements. Each part has its own job.',
        },
        {
          q: 'Which three traits belong to a workshop? Select all that apply.',
          kind: 'all',
          options: [
            'It is about sharing the week’s progress',
            'It delivers a visible output you can photograph',
            'It brings in the people who hold the knowledge',
            'It ends with an agenda for the next meeting',
            'It has one purpose',
          ],
          answers: [
            'It delivers a visible output you can photograph',
            'It brings in the people who hold the knowledge',
            'It has one purpose',
          ],
          why: 'A visible output, the people with the knowledge and one purpose are the three traits. Sharing progress is a meeting, and the length says nothing.',
        },
      ],
      practice: [
        {
          q: 'A colleague starts designing a session with the agenda: which format in which block. What do you say?',
          options: [
            'Start with the room; the rest will fit in somehow',
            'Start with the participants; they set the purpose themselves',
            'Start with the purpose and the output; the agenda follows from them',
            'Start with the agenda, that is the most practical',
          ],
          answer: 'Start with the purpose and the output; the agenda follows from them',
          why: 'Purpose and output decide who is needed and what belongs on the agenda. Starting with the agenda picks formats without knowing what for.',
        },
      ],
      situation: {
        scene: 'You work at a manufacturer. The department manager says: “Schedule a two-hour session with the whole department, twenty people, to talk about the planning.” You have no purpose, no output and no owner.',
        ask: 'What do you say?',
        model: '“Gladly. To make it a good session, I first want to know what should be there afterwards, so we invite the right people. If it is a chosen routine, six to eight people fit better than twenty. Can we talk for a quarter of an hour to write down purpose and output?”',
        rubric: [
          'Says yes and keeps the pace up',
          'Asks about purpose and output before the participant list',
          'Proposes a short, concrete next step',
        ],
        pushback: {
          lines: [
            '“Everyone has to be there, otherwise part of them will feel excluded.”',
            '“I do not want you to decide it for me afterwards.”',
          ],
          model: '“I understand. We can send the output to the whole department beforehand and report back afterwards, so nobody is excluded. You remain the owner of the output and decide about it; I only lead the process. Shall we note it that way?”',
          rubric: [
            'Acknowledges the concern about exclusion',
            'Explains the split between owner and facilitator',
            'Proposes to put it in writing',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what a workshop is, which four design questions you ask and which roles there are.',
      terms: [
        {
          term: 'Facilitator',
          def: 'The person who runs a session and guards the process, without steering the content.',
        },
        {
          term: 'Outcome owner',
          def: 'The person who will use the session’s output and decides about it.',
        },
        {
          term: 'Scribe',
          def: 'The person who writes visibly during the session and photographs the result.',
        },
        {
          term: 'Diverge',
          def: 'Collecting ideas or points widely, without judging them yet.',
        },
        {
          term: 'Converge',
          def: 'Ordering, choosing and working out what was collected while diverging.',
        },
      ],
    },
    {
      id: 'pm.formats.brownpaper',
      gist: 'On a brown paper a group of six to twelve draws the process left to right, with a swim lane per role.',
      title: 'Running a brown paper session',
      pre: [
        {
          q: 'You want to map a process with a group. Who do you invite?',
          options: [
            'The managers of the departments involved, they know the process best',
            'Everyone who has anything to do with the process, also from other departments',
            'One person per role who does the work in the process',
            'The planners, because they carry out most of the steps',
          ],
          answer: 'One person per role who does the work in the process',
          why: 'One per role covers the whole process, including the handovers, without the group becoming too big. Managers or just the planners miss roles; inviting everyone makes the group too big for one wall.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'A brown paper',
          teach: [
            'A brown paper is a long sheet of paper, three to five metres, on the wall. The group draws the process from left to right with sticky notes. First the current situation (as-is), only later the desired situation (to-be). It is a common way of working; there is no single standard.',
          ],
          why: [
            'Nobody knows the whole process, only their own part. Only when all the parts are on the wall do you see the whole. And you design the desired situation after, otherwise you improve a process you do not yet know.',
          ],
          simpler: [
            'Think of a city map on the wall with stickers. Only when everyone has put their own neighbourhood on it do you see how the streets connect. After that you can think about a faster route.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'bounds',
          title: 'Fixing the start and the end',
          teach: [
            'A process runs on into another process in real life. So you fix beforehand where it begins and ends. Fix the start and end of the process beforehand, for example with the boundaries from Drawing boundaries with SIPOC in Intake. SIPOC is a table that shows what goes into and out of the process.',
          ],
          why: [
            'Without fixed boundaries each participant follows their own boundary. One sticks steps from the process before, another from the process after, and the map becomes endless.',
          ],
          simpler: [
            'Think of drawing a forest on paper without agreeing where the forest ends. One draws the meadow as well, another the village. Only with a boundary does everyone know what belongs on it.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'prep',
          title: 'The preparation',
          teach: [
            'Invite one person per role, six to twelve people together, including the one who receives the work and the one who hands it over. Provide three to five metres of paper, sticky notes in agreed colours, markers and tape, and an empty wall. Reserve three hours.',
            'Explain: we draw how it really goes, not how the procedure says it should.',
          ],
          why: [
            'Each role knows only its own step. Only when all roles are there does the map match reality; if a role is missing, a blank gap remains. Above twelve people not everyone can reach the wall any more.',
            'People describe the procedure by habit, because it sounds good. If you say beforehand that you want to see reality, they get room to show what really happens.',
          ],
          simpler: [
            'Think of a group laying a long party table together: somebody from the kitchen, somebody from the hall, somebody from the bar. If one of them is missing, the glasses or the cutlery are missing.',
            'Think of a photographer who says: do not smile, just do what you normally do. Then you see how someone really looks instead of how they are supposed to stand.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'draw',
          title: 'Drawing the process',
          teach: [
            'Walk the process from left to right. One colour for steps, another for problems and questions. Give each role its own swim lane: a row per department or role, one under the other. Let the group talk and stick the steps themselves; you guard the process and the order.',
            'Mark every handover and every waiting time, because that is where the loss often sits. A handover is the moment work passes from one role to another. A waiting time is the time the work lies still until somebody picks it up.',
          ],
          why: [
            'With a lane per role you see at once where the work crosses the border between two people. Colours separate what happens from what goes wrong, so problems do not disappear between the steps.',
            'At a handover the receiver does not know everything the sender knows, and the work lies still until someone picks it up. That is where errors and waiting arise, while the step itself takes little time.',
          ],
          simpler: [
            'Think of a swimming pool with lanes: everyone swims in their own lane, so you see at a glance who is where. Put down a buoy in another colour and you notice at once where it is messy.',
            'Think of a relay race: the baton changes hands, and at the change time is lost or the baton drops. The runners themselves run fine. Whoever wants to be faster looks at the change.',
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'validate',
          title: 'Checking and recording',
          teach: [
            'Validate with the group by walking the whole map once more from left to right: is it right, is something missing? Photograph the map.',
            'Redraw the map clean the next day and send it round; the desired situation follows in a second session. If you need figures on lead time and stock, a value stream analysis comes next: a map with measured numbers per step.',
          ],
          why: [
            'Whoever sees their own step often notices that someone else describes a step differently. A second walk-through shows those differences while everyone is still there.',
            'The map on the wall is messy and stays in the room. A clean, shared version turns the session into a source people outside the room can read too, and you design the desired situation with a fresh eye.',
          ],
          simpler: [
            'Think of a writer who lets the editors read a proof before the book goes to the printer. Everyone reads it from front to back, and suddenly an error or a gap stands out.',
            'Think of a notepad full of notes after a discussion. Only when you type them up and send them round can the colleague who was not there carry on with them too.',
          ],
          example: {
            kind: 'worked',
            text: 'A brown paper session at a grid operator about the work preparation for fault repair. Ten people: four planners, two technicians, a work preparer, a buyer, the team lead and someone from customer service. Four metres of paper, yellow notes for steps, pink for problems.\n\nA 180-minute agenda: 15 opening, 15 boundaries and rules, 70 sticking steps, 10 break, 30 problems and questions, 25 validating, 15 closing.\n\nResult: 23 steps, 7 handovers and 4 places where the work waits for a signature. You redraw it clean the next day, send it round and plan the session on the desired situation.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'What you hear in projects: “It never goes like that in practice. This is how it is in the procedure.”',
      recall: [
        {
          q: 'On your session’s brown paper there are 24 steps in swim lanes. Where do you mark extra, because the loss is often there?',
          options: [
            'At the first and the last step of the process',
            'At handovers between swim lanes and at waiting times',
            'At the steps that take longest to carry out',
            'At the steps with the most problems on pink notes',
          ],
          answer: 'At handovers between swim lanes and at waiting times',
          why: 'At handovers and waiting times the work sits or information gets lost. The longest step is often work that is needed; you already note the pink problem notes separately.',
        },
        {
          q: 'Your three-hour brown paper session is ending and the as-is hangs on the wall. What do you do last, still in the session itself?',
          options: [
            'Walk through the map from left to right together once more and photograph it',
            'Draw the to-be straight away, while everyone is still there',
            'Redraw the map clean and show it to the sponsor straight away',
            'Hand the rolled-up map to the team leader as owner of the process',
          ],
          answer: 'Walk through the map from left to right together once more and photograph it',
          why: 'Validating with the group prevents the map from being contested by one person later. You redraw it the next day, and the to-be follows in a second session.',
        },
        {
          q: 'A map has 24 steps, 6 of which are a handover. What percentage of the steps is a handover?',
          number: 25,
          tolerance: 1,
          unit: '%',
          hint: 'Divide the number of handovers by the total number of steps.',
          why: '6 / 24 = 0.25, so 25%.',
        },
        {
          q: 'You are planning a brown paper session for work preparation. The process has seven roles. About how many people do you invite?',
          options: [
            'Three or four, the team leaders of the departments',
            'Fifteen to twenty, so the fringe departments also join in',
            'Two, the planner and the team leader, for a quick first map',
            'Six to twelve, with one person per role',
          ],
          answer: 'Six to twelve, with one person per role',
          why: 'Six to twelve fits around one wall and covers the roles in the process. With three or four you miss roles; with fifteen or more the group falls apart.',
        },
        {
          q: 'Match each brown-paper term with what it means.',
          kind: 'match',
          pairs: [
            [
              'Swim lane',
              'A row on the map per department or role',
            ],
            [
              'Handover',
              'The moment work passes from one role to another',
            ],
            [
              'Waiting time',
              'The time the work lies still until somebody picks it up',
            ],
            [
              'As-is',
              'How the process really runs now',
            ],
          ],
          why: 'The swim lane separates the roles, a handover is the border between two roles, a waiting time is standstill and the as-is is reality.',
        },
        {
          q: 'Which statements about a brown-paper session are right? Select all that apply.',
          kind: 'all',
          options: [
            'You draw how it goes now first, the desired situation follows later',
            'You start with the ideal situation, so the group is motivated',
            'There is no fixed standard for this way of working',
            'The group draws the process from left to right',
            'The facilitator sticks the steps to keep the pace high',
          ],
          answers: [
            'You draw how it goes now first, the desired situation follows later',
            'There is no fixed standard for this way of working',
            'The group draws the process from left to right',
          ],
          why: 'The current situation first, no fixed standard and left to right are right. The group sticks the steps itself; you guard the process.',
        },
        {
          q: 'During a brown-paper session everyone draws a different starting step, and the map runs on into the process before. What should you have done beforehand?',
          options: [
            'Fixed the start and the end of the process',
            'Ordered more sticky notes in different colours',
            'Asked a second facilitator to watch the pace',
            'Had the desired situation drawn first',
          ],
          answer: 'Fixed the start and the end of the process',
          why: 'Without fixed boundaries everyone follows their own boundary. You fix the start and the end beforehand, for example with SIPOC.',
        },
      ],
      practice: [
        {
          q: 'A participant wants to stick the ideal situation on the wall straight away, because the current one is not good anyway. What do you say?',
          options: [
            'Go ahead, then the group can start on it right away',
            'We draw both at the same time on two walls to save time',
            'First we draw how it really goes; the desired situation follows in a second session',
            'We skip the current situation, it is known well enough',
          ],
          answer: 'First we draw how it really goes; the desired situation follows in a second session',
          why: 'Only when the current situation hangs on the wall do you see what there is to improve. Both at once or skipping builds on a process nobody knows completely.',
        },
      ],
      situation: {
        scene: 'You lead a brown paper session at a manufacturer. After an hour the team lead says: “That is not how it really goes. That part of the planning is done differently.” A planner replies that it does go like that.',
        ask: 'What do you do at that moment?',
        model: '“It looks as if you see it differently. May I put both versions on the map, one in yellow and the other in a second colour, with who does it that way? Then we look afterwards at how often each occurs and where the difference lies.”',
        rubric: [
          'Makes the difference visible without choosing',
          'Puts both versions on the map',
          'Proposes to check how often each occurs',
        ],
        pushback: {
          lines: [
            '“This takes time. We just need one version.”',
            '“If it is not right, that is your mistake, not mine.”',
          ],
          model: '“I take that seriously. We will not work out both versions now; putting them up takes two minutes. This is not about blame but about seeing what really happens. If we pick one version when there are two, the improvement will later miss half of the work.”',
          rubric: [
            'Takes the time pressure seriously',
            'Takes the blame question away',
            'Explains the risk of picking one version',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you prepare and lead a brown paper session.',
      terms: [
        {
          term: 'Brown paper',
          def: 'A long sheet of paper on the wall on which a group draws a process with sticky notes from left to right.',
        },
        {
          term: 'As-is',
          def: 'How the process really runs now, including where it differs from the procedure.',
        },
        {
          term: 'To-be',
          def: 'How the process should run after the improvement; follows the as-is.',
        },
        {
          term: 'Handover',
          def: 'The moment work passes from one department or person to another.',
        },
        {
          term: 'Swim lane',
          def: 'A row on the map for one department or role, so you see who does what.',
        },
        {
          term: 'Waiting time',
          def: 'The time work sits waiting for someone to pick it up, for example for a signature.',
        },
      ],
    },
    {
      id: 'pm.formats.design',
      gist: 'You design a session by weighing group size, duration and room or online, and you solve the two-role problem by letting someone else facilitate.',
      title: 'Design choices for a session',
      pre: [
        {
          q: 'A process is carried out by 18 people at three sites, two hours’ travel apart. The sponsor wants one brown paper session in one room. What is the biggest problem?',
          options: [
            'The three to five metres of paper is too short for three sites',
            'One wall holds six to twelve people and the group must travel for it',
            'The sponsor can do the opening at one site, not at the others',
            'There is too little time to redraw the map clean the same day',
          ],
          answer: 'One wall holds six to twelve people and the group must travel for it',
          why: 'One wall holds six to twelve people; a bigger group falls into subgroups or silence, and travel time adds to it. Paper length and redrawing are no bottleneck.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Group size, duration and pre-work',
          teach: [
            'A session is a series of trade-offs. Group size: six to twelve works around one wall; more people means subgroups or two sessions. Duration: keep one block to about three hours; two short sessions beat one of six hours. You count the cost in person-hours: participants times hours.',
            'Pre-work: a short task beforehand, for example each person’s own steps on notes, saves time in the room but not everyone does it.',
          ],
          why: [
            'Around a wall everyone can reach the paper and hear each other. In a larger group some stop joining in. After about three hours concentration drains, and work left then no longer gets good.',
            'What everyone can do alone does not need the room. But pre-work that not everyone does gives an unequal start, so do not count on it blindly in your plan.',
          ],
          simpler: [
            'Think of a board game: at an ordinary table everyone joins in, with a far too big group some stay quiet. And after a whole day of playing everyone is tired, two shorter evenings work better.',
            'Think of a class that reads a text at home before the lesson. In the lesson the teacher can start the discussion straight away. But if part of the class has not read it, something still has to be explained.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'remote',
          title: 'Room, online or hybrid',
          teach: [
            'A remote session runs on an online whiteboard with a timer and voting, for example Miro or Mural (no recommendation), in blocks of at most 90 minutes. You need someone to operate the tool. In a hybrid session everyone sits on their own screen.',
            'The sponsor in the room shows importance and speeds up decisions; outside it people speak more freely. Let the sponsor open and come back for the close.',
          ],
          why: [
            'Behind a screen attention fades faster than in a room, and operating a tool itself takes attention. Short blocks and a separate operator keep the session moving.',
            'A sponsor who is present shows it matters and can decide at once. But people stay quiet about what the boss does not want to hear, so their presence dampens honesty.',
          ],
          simpler: [
            'Think of an online lesson that lasts a whole day: after a while everyone looks away. A short lesson with a helper who shares the screen and watches the chat keeps the group with you.',
            'Think of a school trip where the head teacher says a few words and then leaves. The children know it matters, and then talk more freely without them listening in.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'tworole',
          title: 'Facilitator and expert at once',
          teach: [
            'The two-role problem: you are facilitator and a content expert, and then steer without noticing it. Solve it by letting someone else facilitate, or by saying aloud when you step out of the role to add content. Do not use it to push your own answer through.',
          ],
          why: [
            'Whoever knows a lot has an opinion and lets it slip through in questions and order. The group then follows an expert sooner than their own idea. Saying it aloud makes visible when you speak as an expert.',
          ],
          simpler: [
            'Think of a guide who also wants to choose where the walk goes. They steer the group to their favourite path without anyone seeing. If they say: now I am walking along as an ordinary hiker, everyone knows where they stand.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'format',
          title: 'The right session format',
          teach: [
            'You choose the session format for the situation. Brown paper does not fit too many people, a process of five steps, a group that can only meet online, or sensitive data about people. Use an online board, a conversation or anonymous figures instead.',
            'Do two people describe a different process? Do not choose who is right. Put both versions on the map in two colours, ask how often each occurs and go and look on the floor if needed.',
          ],
          why: [
            'A brown paper works thanks to the wall, the sticky notes and a group of the right size. If one of those conditions is missing, the tool does not work and you pick another.',
            'Whoever chooses makes the loser invisible and the map poorer. Showing both versions and counting how often each occurs lets reality decide, not the highest or loudest voice.',
          ],
          simpler: [
            'Think of a handyman who does not use a hammer for every job. For a small screw they take the screwdriver. If the tool does not fit the work, something breaks.',
            'Think of two neighbours who each name a different route to the station. You do not choose who is right: you see how many people take each route, and walk along yourself if needed.',
          ],
          example: {
            kind: 'faded',
            text: 'A process for planning maintenance is carried out by 18 people at three sites, six per site. The sponsor wants “a session in which we capture and improve the process”. Travel time between sites is two hours. One of the sites works in shifts. You are also an expert on the system in which the maintenance is recorded.',
            ask: 'Choose group size, format, number of sessions and roles. What do you do with yourself as an expert?',
            reveal: 'Not one big session. Three local brown paper sessions of six people at each site, at a time that suits the shifts, three hours each. Then one online session of 90 minutes with two or three representatives per site to lay the three maps side by side on an online board and discuss the differences.\n\nRoles: someone from each site as scribe; you facilitate the online session and let the team leads run the local sessions after a short instruction, so you do not steer your own answer. The sponsor opens the online session and returns for the close.',
          },
          ask: [
            'r3',
            'r4',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “Then we just hold one big session with everyone.”',
      recall: [
        {
          q: 'You facilitate a session on the maintenance process and know its system better than anyone in the room. What risk do you run?',
          options: [
            'That the participants see you as neutral and therefore say too little',
            'That the sponsor and you have an aim of your own for the session',
            'That you steer the group to your own answer without noticing',
            'That two participants want the floor at once and the rest stay silent',
          ],
          answer: 'That you steer the group to your own answer without noticing',
          why: 'Anyone who is facilitator and expert unintentionally adds their own answers instead of leading the process: the two-role problem. Let someone else facilitate or say aloud when you step out of the role.',
        },
        {
          q: 'Ten colleagues work in three countries and can only meet online. What is the best way to map their work process?',
          options: [
            'On a digital board with swim lanes, in blocks of at most 90 minutes',
            'Brown paper at one site, with the others through a camera in the room',
            'With a questionnaire per department, after which you draw the process map yourself',
            'With ten separate interviews, after which you draw up one process map',
          ],
          answer: 'On a digital board with swim lanes, in blocks of at most 90 minutes',
          why: 'Brown paper needs a wall and a group in one space; online you use a digital board. A camera in the room makes the others second-rate, and questionnaires or interviews do not let the group see it itself.',
        },
        {
          q: 'The sponsor wants a 3-hour session with 14 participants. How many person-hours does that session cost?',
          number: 42,
          tolerance: 1,
          unit: 'hours',
          hint: 'Multiply the number of participants by the length of the session in hours.',
          why: '14 × 3 = 42 person-hours.',
        },
        {
          q: 'In the brown paper session a planner and a work preparer describe the same step differently and neither gives way. What do you do?',
          options: [
            'You let the highest in rank choose, then it is clear at once',
            'You let the group vote and follow the majority',
            'You stop the session until the two agree between themselves',
            'You put both versions on the map and ask how often each occurs',
          ],
          answer: 'You put both versions on the map and ask how often each occurs',
          why: 'Making both versions visible shows where the difference lies, without anyone losing face. If you pick a winner yourself, you decide on content you do not know.',
        },
        {
          q: 'You are considering a brown paper for a group. When does that format not fit? Select all that apply.',
          kind: 'all',
          options: [
            'The sponsor wants to open the session',
            'Far more people are coming than fit around a wall',
            'The process has just five steps',
            'The process has seven roles',
            'The group works remotely and meets online',
          ],
          answers: [
            'Far more people are coming than fit around a wall',
            'The process has just five steps',
            'The group works remotely and meets online',
          ],
          why: 'Too many people, a very short process and a group that works online do not fit a brown paper. A sponsor who opens or seven roles are no objection.',
        },
        {
          q: 'Match each situation with the choice you make as designer.',
          kind: 'match',
          pairs: [
            [
              'A group of fourteen people',
              'Subgroups or two sessions',
            ],
            [
              'A session that would last six hours',
              'Two short sessions',
            ],
            [
              'Participants in three countries',
              'An online session on a digital board',
            ],
            [
              'You are also the expert',
              'Let someone else facilitate',
            ],
          ],
          why: 'Each situation has a trade-off: split groups that are too big, divide sessions that are too long, take scattered participants online and let someone else facilitate when you are the expert.',
        },
      ],
      practice: [
        {
          q: 'You are planning a four-hour online session for ten people on a digital board. What is best to do?',
          options: [
            'Run it in one block with a short break',
            'Do the session yourself and operate the tool too',
            'Cut it down to two blocks without a break',
            'Split it into blocks of at most 90 minutes and ask someone to operate the tool',
          ],
          answer: 'Split it into blocks of at most 90 minutes and ask someone to operate the tool',
          why: 'Online you work in blocks of at most 90 minutes, with someone operating the tool. One long block or doing everything yourself lets attention drop.',
        },
      ],
      situation: {
        scene: 'You are asked to have a process mapped, with the sponsor wanting to sit in the room. You know employees will then speak less freely, because their department is often blamed for delays.',
        ask: 'What do you propose to the sponsor?',
        model: '“Your presence shows this matters. May I propose that you open the session with what you want to achieve and then leave? You come back for the close, when the group shows what it found. Then people speak freely and you hear the result right away.”',
        rubric: [
          'Acknowledges the value of the sponsor’s presence',
          'Proposes a role at opening and close',
          'Protects the group’s openness',
        ],
        pushback: {
          lines: [
            '“I want to know what they really say. I am not leaving.”',
            '“If they have something to hide, I want to know.”',
          ],
          model: '“I understand. I will show you what they say as an ordered map, without names; that is more than you hear when you are there, because then they hold back. If you still want to stay, I would ask you only to listen and not to respond. Which of the two do you want?”',
          rubric: [
            'Takes the need for insight seriously',
            'Offers two concrete options',
            'Explains the effect on openness',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose group size, format and roles of a session for a situation.',
      terms: [
        {
          term: 'Two-role problem',
          def: 'Being facilitator and content expert at once, so you steer the group unintentionally.',
        },
        {
          term: 'Pre-work',
          def: 'A short task participants do before the session, so time is left in the room.',
        },
        {
          term: 'Remote session',
          def: 'A session at a distance, usually on a digital board with a timer and voting function.',
        },
        {
          term: 'Session format',
          def: 'The form of a session you choose for the situation, such as brown paper, digital board or conversation.',
        },
      ],
    },
    {
      id: 'pm.formats.facilitation',
      gist: 'Facilitating starts with contracting the outcome with the sponsor; you stay neutral on the answer and make sure the outcome has an owner.',
      title: 'Facilitation as a craft',
      pre: [
        {
          q: 'A sponsor asks: “Can you lead a session in which everyone agrees with my plan?” What do you do first?',
          options: [
            'You say yes and design the session so that the group works towards the plan',
            'You say no straight away: a plan that is fixed does not deserve a session',
            'You say yes and prepare a strong presentation that sells the plan',
            'You ask what is really open and what the session produces',
          ],
          answer: 'You ask what is really open and what the session produces',
          why: 'Without knowing what is open you cannot tell whether there is anything to facilitate. If everything is fixed, you call it a presentation; saying no is possible, but only after that question.',
        },
      ],
      parts: [
        {
          id: 'contract',
          title: 'First a contract',
          teach: [
            'Facilitating begins before the session, with a contract. Agree with the sponsor what the session is about; that is called contracting the outcome: what is fixed, what is open, what happens to the output and who decides. Put it on one page. If everything is fixed, it is not a workshop but a presentation, and you call it that.',
          ],
          why: [
            'A group that thinks it takes part in deciding while everything is already fixed feels cheated and drops out. Agreeing beforehand what is open gives the sponsor and the group the same expectation.',
          ],
          simpler: [
            'Think of a group of friends for whom you book the holiday. If the destination is already fixed, say so. If they may still choose between hotels, ask that, and write down who finally decides.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'neutral',
          title: 'Staying neutral',
          teach: [
            'Neutrality means you lead the process and do not steer the answer. You can break it with a leading question, a sticky note of your own, or the order in which you let people speak. If you have a stake, say so or hand the session over.',
          ],
          why: [
            'A group reads every signal from the leader. A question with a preference in it or the order of speakers gives the answer away, and then the group follows you instead of its own idea.',
          ],
          simpler: [
            'Think of a quizmaster who looks at the right answer a moment too long during a question. The contestants notice and choose that answer. The game is no longer fair, without anyone saying so.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'iaf',
          title: 'A frame for your craft',
          teach: [
            'The IAF competencies of the International Association of Facilitators name six areas: creating collaborative client relationships, planning appropriate group processes, creating and sustaining a participatory environment, guiding the group to appropriate and useful outcomes, building and maintaining professional knowledge, and modelling a positive professional attitude. Use them as a checklist for your own practice.',
          ],
          why: [
            'A craft needs a shared description to measure your work against. The six areas make visible what a good facilitator does, even if nobody is watching.',
          ],
          simpler: [
            'Think of a driving instructor with a list of what you must be able to do: merge, park, brake. You check yourself against such a list, even when the examiner is not sitting next to you.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'safety',
          title: 'Safety for an honest map',
          teach: [
            'An honest description of a process makes teams vulnerable: handovers, waiting times and detours quickly point at people. Weigh who pays for the honesty. Create psychological safety: the feeling that you may take a risk without being punished. You do that with rules: it is about the process, not about people, no names go in the output, and it is agreed beforehand who sees the paper afterwards.',
          ],
          why: [
            'Whoever fears that a mistake will stick to their name would rather leave it out. Rules that keep people off the map remove that fear, and then the real process comes onto the table.',
          ],
          simpler: [
            'Think of a class where nobody dares to say what goes wrong because the names will go in the report. If you say beforehand that it is about the class and not about who, suddenly a lot comes out.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'owner',
          title: 'Who owns the output',
          teach: [
            'Who owns the output afterwards? An output without an owner dies. Name the owner beforehand and agree when they come back with an answer.',
            'When do you bring in an outside facilitator? When you are part of the problem yourself, when you know the content too well to stay neutral, or when the hierarchy or the tension (a reorganisation, a conflict) is too high. An outsider is then safer for everybody.',
          ],
          why: [
            'An output is only finished when somebody does something with it. Without an owner nobody is responsible, and every idea fades in the rush of work.',
            'Whoever is part of the problem or knows the content too well cannot stay neutral, however well meant. An outsider has no stake and is trusted more easily.',
          ],
          simpler: [
            'Think of a plant you leave with your neighbours over the holiday. Without a clear agreement on who waters it, it stands dry in the sun after a week.',
            'Think of a quarrel between neighbours in which you have a stake yourself. However honest you are, they do not trust you. An outsider without a stake can judge the quarrel.',
          ],
          example: {
            kind: 'faded',
            text: 'A sponsor at a manufacturer asks you to lead a workshop that “confirms the new organisation chart”. Management has already fixed the chart. Twenty-five employees are invited. The sponsor says: “It is mainly meant to give the feeling that they were part of it.”',
            ask: 'What do you agree before you say yes?',
            reveal: 'Ask what is still open. The chart is fixed; so you call it that. What can be open is the introduction: the transition, the split of tasks in the teams, what people need. Proposal: a session on “how do we introduce the new structure”, with an output and an owner, instead of a workshop that confirms.\n\nRecord what happens to the output, who decides and when the sponsor reports back. If the sponsor insists that only confirmation is wanted, you offer an information meeting and refuse the name workshop. That way you avoid consultation theatre: asking people for opinions while the outcome is already fixed.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
      ],
      said: 'What you hear in projects: “Just run a session, support will follow by itself.”',
      recall: [
        {
          q: 'You are given a session for 25 employees and the sponsor wants “mostly that they feel involved”. What do you agree with the sponsor before you say yes?',
          options: [
            'What is fixed and what is open, what happens to the output, who decides',
            'The build-up of the day, the format per block and who leads the session',
            'Who comes, how long the session takes and who sends the invitation',
            'Which output the sponsor wants and how you lead the group there',
          ],
          answer: 'What is fixed and what is open, what happens to the output, who decides',
          why: 'The contract says where the group has influence and where it has not. The agenda and the invitation come after; and agreeing a wanted output beforehand turns the session into a performance.',
        },
        {
          q: 'You are the facilitator and prefer one of the three options on the board. What do you do?',
          options: [
            'You keep your preference to yourself and ask follow-up questions mainly on the options that appeal to you',
            'You stick your preference on a note with the rest, so it is as visible as the rest',
            'You say you have a preference, or hand the session over to someone else',
            'You let the group vote and name your preference first, so it is open',
          ],
          answer: 'You say you have a preference, or hand the session over to someone else',
          why: 'You break neutrality with a note of your own, a leading question or the order of speakers. If you have a stake, say so aloud or hand the session over.',
        },
        {
          kind: 'best',
          q: 'In a reorganisation two teams must trust each other’s decisions in one session, and you wrote the design of the new structure yourself. What is the best choice?',
          options: [
            'Facilitate yourself and name the roles aloud beforehand',
            'Ask an external facilitator, because you are part of the problem',
            'Let the sponsor facilitate, because his authority keeps the tension low',
            'Let a fellow project manager facilitate who also knows the project',
          ],
          answer: 'Ask an external facilitator, because you are part of the problem',
          close: 'Facilitate yourself and name the roles aloud beforehand',
          why: 'If you are part of the problem and the tension is high, an outsider is safer for everyone. Facilitating yourself with roles named aloud can work at lower tension, but not here.',
        },
        {
          q: 'You want to hold your own practice as a facilitator against a professional framework, even when nobody observes your session. What do you use for that, according to this lesson?',
          options: [
            'The contract with the sponsor, which sets down what the session must produce',
            'Edmondson’s research on psychological safety in teams',
            'The roles of a workshop: facilitator, outcome owner and scribe',
            'The six competency areas of the IAF, as a checklist for your own practice',
          ],
          answer: 'The six competency areas of the IAF, as a checklist for your own practice',
          why: 'The IAF is the professional association of facilitators and its six competency areas are meant as a checklist for your own practice. The contract governs the session itself, Edmondson is about teams and the roles about who does what in one session; none of the three tests your own craft.',
        },
        {
          q: 'Match each situation with what you do as a facilitator.',
          kind: 'match',
          pairs: [
            [
              'Everything is already fixed',
              'You call it a presentation',
            ],
            [
              'You have a preference for an option yourself',
              'You say so aloud or hand the session over',
            ],
            [
              'You are part of the problem',
              'You bring in an outside facilitator',
            ],
            [
              'The map quickly points at people',
              'You agree rules for safety',
            ],
          ],
          why: 'Each situation has its own answer: fixed outcomes are a presentation, a stake is declared, being part of the problem needs an outsider and vulnerability needs rules.',
        },
        {
          q: 'You agree the contract for a session with the sponsor. What do you fix? Select all that apply.',
          kind: 'all',
          options: [
            'What is fixed and what is open',
            'Which sticky notes the group uses',
            'What happens to the output',
            'Who decides',
            'How many people the sponsor invites to the session',
          ],
          answers: [
            'What is fixed and what is open',
            'What happens to the output',
            'Who decides',
          ],
          why: 'The contract fixes what is fixed and what is open, what happens to the output and who decides. Sticky notes and numbers invited are execution.',
        },
        {
          q: 'You are going to describe a process with a team where mistakes quickly stick to names. What do you agree beforehand?',
          options: [
            'Participants name their own mistakes aloud in the group',
            'The manager decides afterwards who did which step wrong',
            'The paper stays on the wall for anyone who walks past',
            'It is about the process, no names go in the output and it is clear beforehand who sees the paper',
          ],
          answer: 'It is about the process, no names go in the output and it is clear beforehand who sees the paper',
          why: 'You build psychological safety with rules: process instead of people, no names in the output and agreements beforehand on who sees the paper. The other options make it less safe.',
        },
      ],
      practice: [
        {
          q: 'In the middle of a session you say: “I think option B is the strongest, what do you think?” What goes wrong here?',
          options: [
            'You ask too few people for their opinion on option B',
            'You steer the answer, because the group follows the leader instead of its own idea',
            'You give the group too little time to think about option B',
            'You make the session longer than the agenda allows',
          ],
          answer: 'You steer the answer, because the group follows the leader instead of its own idea',
          why: 'A question with your preference in it gives the answer away. Staying neutral means leading the process without steering the answer.',
        },
      ],
      situation: {
        scene: 'A director at a grid operator asks you to lead a session on “ideas for the new way of working”. You suspect the new way of working has already been chosen and the session is mainly meant to create support.',
        ask: 'What do you say to the director?',
        model: '“Gladly. To do it well, I want to know which part is still open, so we ask people for ideas only on that part. What has already been decided, and what happens to what they say? If the choice is fixed, we call it an explanation with room for questions, and let the session be about the introduction.”',
        rubric: [
          'Asks what is open and what is fixed',
          'Asks what happens to the output',
          'Offers an honest name and content for the session',
        ],
        pushback: {
          lines: [
            '“Forget the name. I just want them to take part.”',
            '“This is going to be too much hassle. I want it simple.”',
          ],
          model: '“Taking part only works if they notice it counts. If we ask for ideas about something already fixed, they notice and drop out, also for next time. A clear name and one open question costs a quarter of an hour of preparation and prevents you from losing trust.”',
          rubric: [
            'Acknowledges the goal of involving people',
            'Explains the effect on trust',
            'Keeps the extra effort small',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what you agree with a sponsor before accepting a session and when you bring in an outside facilitator.',
      terms: [
        {
          term: 'Contracting the outcome',
          def: 'Agreeing with the sponsor beforehand what is fixed, what is open, what happens to the output and who decides.',
        },
        {
          term: 'Neutrality',
          def: 'Leading the process without steering the answer; you declare a stake or hand over.',
        },
        {
          term: 'IAF competencies',
          def: 'The six competency areas of the International Association of Facilitators, usable as a checklist.',
        },
        {
          term: 'Psychological safety',
          def: 'The shared belief that people can admit mistakes and disagree without being punished for it (Edmondson).',
        },
      ],
    },
    {
      id: 'pm.formats.diverge',
      gist: 'Keep gathering and choosing apart: write silently first to avoid production blocking, then choose, or let the owner decide when the answer is known.',
      title: 'First many ideas, then choose',
      pre: [
        {
          q: 'A team of eight is looking for ideas to shorten the waiting time at a customer desk. What often works better than having everyone name an idea in turn?',
          options: [
            'Let one experienced colleague write down what he thinks works',
            'First a few minutes of writing alone, then sharing',
            'Let the group discuss the best solution for an hour',
            'Judge an idea as soon as it is named, so weak ideas drop out fast',
          ],
          answer: 'First a few minutes of writing alone, then sharing',
          why: 'Writing alone first holds on to ideas that would otherwise vanish while you wait for your turn. Judging at once cuts ideas off before they are worked out.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Collect first, then choose',
          teach: [
            'Creative group work has two beats, which you keep separate: first diverge (collect widely), then converge (choose). Whoever judges while collecting cuts off ideas before they are worked out. Osborn (Applied Imagination, 1953) gave two principles: deferring judgment and aiming for many ideas. You sometimes see a list of four rules; it is worded differently, so stick to these two.',
          ],
          why: [
            'A half-worked idea rarely survives a judgment: its owner then keeps it to themselves. The more ideas there are, the bigger the chance that a strong one is among them.',
          ],
          simpler: [
            'Think of a gardener who sows before weeding. Whoever judges and throws away each seed while still sowing is left with almost nothing that can grow. So sow generously, and only then choose which plants stay.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'blocking',
          title: 'Why an open round fails',
          teach: [
            'An open brainstorm has a problem: only one person speaks at a time. The others wait for their turn, hold on to their idea, forget it or let it go. That is called production blocking. Diehl and Stroebe (1987) found in their experiments that this explained most of why groups produce fewer ideas than as many people working apart. Fear of being judged and free riding played a smaller part. Still say “often” and not “always”: it depends on the group and the task.',
          ],
          why: [
            'Talking only works one at a time. An idea that has to wait is forgotten by the time it is its turn, or no longer seems worth saying.',
          ],
          simpler: [
            'Think of a shop with a single till. Customers are ready with their baskets, but only one can pay at a time. The rest stand waiting, even though they were ready long ago.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'silent',
          title: 'Silent writing and clustering',
          teach: [
            'Silent writing (also brainwriting) solves that. Everyone writes ideas alone on sticky notes for five minutes. Then you share them, group similar ideas and name the groups: affinity grouping. Quiet people count and a high position steers less.',
          ],
          why: [
            'Because everyone writes at the same time, nobody has to wait for a turn. The ideas are on paper before anyone speaks, so a high position can no longer steer them.',
          ],
          simpler: [
            'Think of a group outing where everyone writes their own wish on a slip before the group starts choosing. The slip is already there, even from someone who speaks softly. After that you put similar wishes together.',
          ],
          example: {
            kind: 'worked',
            text: 'A team of eight at a grid operator looks for ideas to shorten the waiting time at the customer counter. The figures are example figures.\n\nFirst an open round of 20 minutes: everyone names an idea in turn, the manager sits in. Result: 11 ideas, mostly from three people. Two ideas are shot down at once.\n\nThen silent writing: 5 minutes, each alone. Result: 32 notes, from all eight people. You cluster them in six groups. What is different: more ideas in less time, also from the quiet people, and no judgment while collecting.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'when',
          title: 'When a group, when not',
          teach: [
            'A group method helps if you need many angles or knowledge, or if people must carry the result. Let one person simply decide if the answer is already known, the decision is that person’s, or the question is simple or urgent. If you ask a group for ideas when the decision has been taken already, that is fake: people notice.',
          ],
          why: [
            'A group costs the time of many people at once. That pays off when the group adds something: knowledge, or support that one person’s decision does not give.',
          ],
          simpler: [
            'Think of someone asking which cake the guests want, while the baker has already baked the cake. The guests feel it at once. A question is only honest if the answer is still open.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'What you hear in projects: “Let’s brainstorm, just shout something out.”',
      recall: [
        {
          q: 'An open round yields fewer ideas than eight people working apart. What explains most of that according to Diehl and Stroebe?',
          options: [
            'Fear of judgement: people hold ideas back for fear of criticism',
            'Free riding: some leave the thinking to others',
            'Too many ideas at once: the group can no longer process them',
            'Production blocking: whoever waits for a turn loses the idea',
          ],
          answer: 'Production blocking: whoever waits for a turn loses the idea',
          why: 'In an open round one person talks at a time; whoever waits forgets or drops the idea. Fear of judgement and free riding played a smaller role.',
        },
        {
          q: 'Osborn gave two principles for collecting ideas that this lesson keeps. Which two are they?',
          options: [
            'Defer judgment and aim for many ideas',
            'Judge ideas at once and drop the weakest immediately',
            'First vote on the best ideas and then work them out',
            'Discuss one idea at a time and let the group respond before the next',
          ],
          answer: 'Defer judgment and aim for many ideas',
          why: 'Deferring judgment and aiming for many ideas keep the collecting phase open. Judging at once closes it. The four rules you sometimes see are worded differently, so stick to these two.',
        },
        {
          q: 'An open round yields 12 ideas in 20 minutes, silent writing yields 30 in 5 minutes. How many ideas per minute does silent writing yield?',
          number: 6,
          tolerance: 0.1,
          unit: 'ideas per minute',
          hint: 'Divide the number of written ideas by the length of the silent writing in minutes.',
          why: '30 ideas / 5 minutes = 6 ideas per minute.',
        },
        {
          q: 'The department manager asks whether they should hold a session to choose the day of the weekly. It is their decision and the answer is obvious. What do you say?',
          options: [
            'Yes, to increase the team’s involvement',
            'Yes, because without a group session nobody supports the decision',
            'No: the answer is obvious and the decision is theirs',
            'No, because a group produces worse decisions than one experienced person',
          ],
          answer: 'No: the answer is obvious and the decision is theirs',
          why: 'A group method costs time; if the answer is known and the decision belongs to one person, that person simply decides. The lesson does not say that groups decide worse.',
        },
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            [
              'Production blocking',
              'Whoever waits for a turn loses their idea',
            ],
            [
              'Silent writing',
              'Everyone writes ideas on sticky notes at the same time, without talking',
            ],
            [
              'Affinity grouping',
              'Grouping similar ideas and naming the group',
            ],
            [
              'Deferring judgment',
              'Judging ideas only when collecting is done',
            ],
          ],
          why: 'Each term describes a step in collecting: what slows it down, what solves it and how you order the result.',
        },
        {
          q: 'When is a group method worth the time? Select all that apply.',
          kind: 'all',
          options: [
            'The owner already knows the answer',
            'You need many angles or a lot of knowledge',
            'People have to carry the result themselves afterwards',
            'The question is simple or urgent',
            'The decision is not yet taken and the outcome is open',
          ],
          answers: [
            'You need many angles or a lot of knowledge',
            'People have to carry the result themselves afterwards',
            'The decision is not yet taken and the outcome is open',
          ],
          why: 'A group pays off with much knowledge, support and an open outcome. If the answer is known, or the question simple or urgent, one person decides.',
        },
      ],
      practice: [
        {
          q: 'While ideas are being collected, a manager says to each proposal: “That will never work here.” What do you do as facilitator?',
          options: [
            'Let the criticism stand, since an idea that cannot survive it is weak anyway',
            'Ask the manager to keep the judgment until choosing, and keep collecting',
            'End the collecting and start choosing right away',
            'Discuss the idea with the manager before the next one comes up',
          ],
          answer: 'Ask the manager to keep the judgment until choosing, and keep collecting',
          why: 'Judging while collecting cuts off ideas before they are worked out. The judgment belongs to choosing, so you keep collecting first.',
        },
      ],
      situation: {
        scene: 'You lead a short idea session at a manufacturer. After two minutes the department manager starts commenting: “We tried that, it does not work.” The others go quiet.',
        ask: 'What do you do?',
        model: '“Thank you for your experience; I will need it in a moment. For now I ask everyone to write ideas silently for five minutes, without judging them. Afterwards we choose together and look at what has been tried. That way we do not lose ideas that might work with a small change.”',
        rubric: [
          'Acknowledges the manager’s experience',
          'Applies the two beats of diverge and converge',
          'Offers a concrete way of working with a time',
        ],
        pushback: {
          lines: [
            '“We have no time for sticky notes here. Just say what you want to know.”',
            '“You are wasting my time with all this fuss.”',
          ],
          model: '“I understand you have little time. Five minutes of silent writing costs less than an open round, and you get more ideas. Afterwards you hear everything in a quarter of an hour, ordered by theme. You only have to choose in a moment.”',
          rubric: [
            'Acknowledges the time pressure',
            'Shows that the method saves time',
            'Gives the manager a clear task',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds why you let people write ideas silently first and only then choose.',
      terms: [
        {
          term: 'Brainstorm',
          def: 'A group round to collect many ideas, without judging them at once.',
        },
        {
          term: 'Silent writing',
          def: 'Writing ideas down alone first and only then sharing them, also called brainwriting.',
        },
        {
          term: 'Affinity grouping',
          def: 'Putting similar ideas together and naming the groups.',
        },
        {
          term: 'Deferring judgment',
          def: 'Not judging ideas while you are still collecting them, so they can grow.',
        },
        {
          term: 'Production blocking',
          def: 'The loss of ideas because people wait for their turn in an open round.',
        },
      ],
    },
    {
      id: 'pm.formats.session',
      gist: 'An ideas session on a digital board runs from silent writing in private mode to voting; the top three enter the plan within a day.',
      title: 'An idea session on a whiteboard',
      pre: [
        {
          q: 'Tomorrow you lead a half-hour idea session on an online whiteboard with eight people. What do you prepare beforehand?',
          options: [
            'A ten-minute presentation on what the department has already tried',
            'A list of your own ideas, in case the group gets stuck',
            'One question, a frame with boxes and the check that everyone can edit',
            'An agenda of an hour, because an online session usually overruns',
          ],
          answer: 'One question, a frame with boxes and the check that everyone can edit',
          why: 'A prepared frame with one question keeps the pace and lets the group start at once; the day before, you test that everyone can edit. Your own ideas and a long introduction steer the group.',
        },
      ],
      parts: [
        {
          id: 'board',
          title: 'Setting up the online board',
          teach: [
            'An online whiteboard is a shared board on which everyone sticks notes at the same time. Many tools, such as Miro and Mural (no recommendation), have a timer that shows the time per step, a private mode that hides notes from the others and a voting function that counts the dots; the names differ per tool.',
            'Preparation: one question in the form “how can we...?”, a frame with an area per step and short instructions, and testing the day before that everyone can edit and not only view.',
          ],
          why: [
            'All notes are on one board, so nobody has to wait or talk over each other. The timer keeps the time the same for everyone, and private mode decides when others see your notes.',
            'An area per step and short instructions give everyone the same route across the board. Whoever cannot edit finds out only when the timer is running, and then loses their writing time.',
          ],
          simpler: [
            'Think of a big wall newspaper in a classroom where everyone sticks something on at the same time. An alarm clock above the door shows everyone how long is left, and a screen hides a piece until the alarm sounds.',
            'Think of flying kites with a group of children. You check beforehand that the strings are tied to the kites and not tangled. Then the children can run at once, and nobody has to wait while you undo knots.',
          ],
          ask: [
            'r4',
            'c0',
          ],
        },
        {
          id: 'steps',
          title: 'The session step by step',
          teach: [
            'A session of 30 minutes, step by step. Welcome and rules, 3 minutes. Silent writing, 5 minutes, with private mode on: nobody sees each other’s notes until the timer runs out, so a first idea does not steer the rest. Reading, 5. Clustering, 7. A voting round with three dots per person, 3. The top three get an owner and a date, 5. Closing, 2.',
          ],
          why: [
            'Each step is short and has one job, so the group keeps moving. Writing comes before reading and voting, so the ideas exist before anyone can steer them.',
          ],
          simpler: [
            'Think of a bakery that works in a fixed order: kneading, letting the dough rise, baking, packing. Each step has its own time, and only when one is done does the next begin.',
          ],
          example: {
            kind: 'worked',
            text: 'A 30-minute idea session at a manufacturer: “how can we shorten the changeover time of line 3?” Eight people, an online board.\n\nMinute 0 to 3: welcome, question, rules. 3 to 8: silent writing with private mode, 46 notes. 8 to 13: each person reads out their own notes. 13 to 20: clustering in 9 groups. 20 to 23: voting round, 8 × 3 = 24 dots. 23 to 28: the top three get an owner and a date. 28 to 30: closing round.\n\nAfter the session the top three go in the plan as actions.',
          },
          pictures: [
            {
              id: 'pm.formats.session.steps',
              alt: 'Table of a 30-minute idea session in seven steps, from welcome and rules to closing, with the minutes per step.',
            },
          ],
          ask: [
            'r0',
            'r1',
            'r5',
          ],
        },
        {
          id: 'after',
          title: 'In the plan within a day',
          teach: [
            'Afterwards you put the output in the plan within a day: the top three as actions with owner and date, the rest as a list for later. Keep an image of the board. An idea without an owner or date is forgotten after a week.',
          ],
          why: [
            'An idea stays alive as long as someone is responsible for it. An owner and a date put it in a diary while the session is still fresh.',
          ],
          simpler: [
            'Think of a shopping list on the fridge. If it does not say who fetches it and when, it just stays there. Put a name and a day on it and it lands in someone’s week.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'room',
          title: 'Without a tool: 1-2-4-All',
          teach: [
            'If you have no tool, 1-2-4-All from Liberating Structures works in a room: first alone, then in pairs, in foursomes and with the whole group, in about 15 minutes.',
          ],
          why: [
            'First each person thinks alone, then two people exchange, then four, then the whole group. So every idea grows along in ever larger groups before one voice can steer the rest.',
          ],
          simpler: [
            'Think of a snowball you roll through the snow: it starts small and gets bigger with each turn. That is how an idea grows, from one person to the whole group.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “After the session we had a nice board, but nobody did anything with it.”',
      recall: [
        {
          q: 'During the five minutes of silent writing the private mode is on. What does that prevent?',
          options: [
            'That a participant accidentally deletes the notes of someone else on the board',
            'That a first visible idea steers the ideas of the others',
            'That the facilitator judges the notes before the group reads them',
            'That the sponsor sees who contributed the most ideas',
          ],
          answer: 'That a first visible idea steers the ideas of the others',
          why: 'Without private mode a first visible idea gets copied or steers the others. The mode is not about who sees what by rank, but about the order of thinking.',
        },
        {
          q: 'In your session ten participants each get 3 dots for the voting round. How many dots do you hand out in total?',
          number: 30,
          tolerance: 1,
          unit: 'dots',
          hint: 'Multiply the number of people by the number of dots per person.',
          why: '10 × 3 = 30 dots.',
        },
        {
          q: 'The session ended at half past two and the top three are on the board. What happens to those three afterwards?',
          options: [
            'They stay on the board as a list and the team picks in the next session who takes them up',
            'They get an owner in the session, but the plan is updated after the next steering group',
            'They are first worked out in a second session and then go into the plan',
            'They go into the plan within a day, with an owner and a date',
          ],
          answer: 'They go into the plan within a day, with an owner and a date',
          why: 'Within a day the top three go into the plan as actions with an owner and a date; the rest becomes a list for later. An idea without an owner or a date is forgotten after a week.',
        },
        {
          q: 'You have no tool and must collect ideas from twelve people in a room in about a quarter of an hour, without one voice steering the rest. Which format fits?',
          options: [
            '1-2-4-All: first alone, then in pairs, foursomes and with the whole group',
            'An open round in which each names an idea in turn and you write it down',
            'A silent writing round of twenty minutes, after which you read out the ideas',
            'A show of hands after a short introduction',
          ],
          answer: '1-2-4-All: first alone, then in pairs, foursomes and with the whole group',
          why: '1-2-4-All lets people think alone and in small groups before the whole group talks, in about a quarter of an hour. The open round brings back production blocking; a vote does not collect ideas.',
        },
        {
          q: 'Match each part of the online board with what it does.',
          kind: 'match',
          pairs: [
            [
              'Timer',
              'Shows everyone how long a step takes',
            ],
            [
              'Private mode',
              'Keeps notes invisible to the others',
            ],
            [
              'Voting function',
              'Counts the dots of the participants',
            ],
            [
              'Frame with areas',
              'Gives each step its own place on the board',
            ],
          ],
          why: 'Each part handles something different: the time, who sees what, the counting and the place of each step.',
        },
        {
          q: 'Put the steps of the session in the right order, after the welcome.',
          kind: 'order',
          items: [
            'Silent writing',
            'Reading',
            'Clustering',
            'Voting round',
            'The top three get an owner and a date',
          ],
          why: 'First come the ideas, then ordering, then choosing and last the agreements.',
        },
      ],
      practice: [
        {
          q: 'The day before the session it turns out that a participant can see the board but cannot stick anything on it. What do you do?',
          options: [
            'Let them watch in the session and mail their ideas afterwards',
            'Remove them from the invitation, since the board is for editors',
            'Wait until the session starts, since the timer gives them the time anyway',
            'Have their rights adjusted and test again with them',
          ],
          answer: 'Have their rights adjusted and test again with them',
          why: 'Whoever cannot edit finds out only when the timer is running and then loses their writing time. Testing beforehand prevents that.',
        },
      ],
      situation: {
        scene: 'You lead an online idea session. After the voting round two ideas are at the top that were thought of by a senior manager. One of the participants says in the chat: “Of course, they chose those already.”',
        ask: 'What do you do?',
        model: '“Thank you for that remark. These are the results of the voting round, anonymous. I will now show how many dots each idea got and which ideas came from the silent writing. If anyone feels something is underrated, I will put it back on the board before we choose owners.”',
        rubric: [
          'Takes the remark seriously without getting defensive',
          'Makes the voting result transparent',
          'Offers room to correct before the choice',
        ],
        pushback: {
          lines: [
            '“The voting is not anonymous after all; you can see who votes where.”',
            '“I will stop voting if it is already fixed anyway.”',
          ],
          model: '“Good that you say this. I will switch the votes to an anonymous view and redo the round if you want. Nothing is fixed; the top three get owners today, but the sponsor only decides after this session what to do with the output.”',
          rubric: [
            'Acknowledges the concern about anonymity',
            'Offers a solution in the tool',
            'Is honest about what is fixed and what is not',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up a 30-minute idea session on an online board.',
      terms: [
        {
          term: 'Online whiteboard',
          def: 'A shared online board on which several people stick and group notes at the same time.',
        },
        {
          term: 'Private mode',
          def: 'A setting in which your own notes stay hidden from others until the facilitator reveals them.',
        },
        {
          term: 'Timer',
          def: 'A visible clock on the board that limits each block, so the session keeps its pace.',
        },
        {
          term: 'Voting round',
          def: 'A round in which everyone gets a fixed number of dots to choose the best ideas.',
        },
        {
          term: '1-2-4-All',
          def: 'A format from Liberating Structures: alone, in pairs, in foursomes and with the whole group, in about 15 minutes.',
        },
      ],
    },
    {
      id: 'pm.formats.decide',
      gist: 'Choose the decision format by who owns the decision, and by weight and pace; do not ask for ideas when the choice is already made.',
      title: 'Who decides, and how',
      pre: [
        {
          q: 'A group of nine has ranked ten ideas with dots. Who decides which idea is carried out?',
          options: [
            'The group, because the most dots show what the group wants',
            'The facilitator, because he led the session and counted the dots',
            'The decision owner, by the decision rule agreed beforehand',
            'The idea with the most dots, otherwise voting would not have been needed',
          ],
          answer: 'The decision owner, by the decision rule agreed beforehand',
          why: 'The right to decide lies with an owner; the group advises or decides only if the owner said so beforehand. Dots show a preference, not a decision, and the facilitator does not decide on content.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Four decision rules',
          teach: [
            'Choose the decision format by who owns the decision. Four forms. Advice process: the owner asks advice from those it affects and those who know, and then decides alone; the owner must listen, not follow. Consent: the decision goes ahead if nobody has a reasoned objection; the term comes from sociocracy. Majority: more than half choose. Consensus: everyone can live with it.',
          ],
          why: [
            'Each form puts the decision somewhere else: with the owner, with the group without objection, with more than half or with everyone. The wider the support you demand, the more time it costs.',
          ],
          simpler: [
            'Think of a group ordering a pizza. One person listens to everyone’s taste and chooses. Or the pizza is ordered if nobody has a real objection. Or the most votes win. Or they keep talking until everybody is happy.',
          ],
          pictures: [
            {
              id: 'pm.formats.decide.forms',
              alt: 'Table of four decision rules: advice process, consent, majority and consensus, with how the decision is made in each.',
            },
          ],
          ask: [
            'r0',
            'r1',
            'c0',
          ],
        },
        {
          id: 'weight',
          title: 'Choosing by weight and pace',
          teach: [
            'Choose by weight and pace. Small and reversible: the owner decides after a quick question. Larger, but still reversible: consent or a majority. Hard to reverse and affecting many people: consent from those affected, or an advice process with real input. Consensus is slowest; reserve it for decisions where support is truly needed. You state a decision rule before the conversation, not after.',
          ],
          why: [
            'A decision costs more the harder it is to reverse and the more people it affects, so you demand more input. The rule beforehand stops the group from arguing about the rule itself afterwards.',
          ],
          simpler: [
            'Think of choosing a sandwich and buying a house. You pick a sandwich yourself in a few seconds, since a wrong choice costs little. You pick a house only after talking with those who will live in it.',
          ],
          example: {
            kind: 'faded',
            text: 'Four decisions in one project at a manufacturer:\n1. On which day does the team hold the weekly?\n2. Which colours does the planning board get?\n3. Which work instruction does the team use for packing orders, which can be adjusted every month?\n4. Does a department move to shift work?',
            ask: 'Choose a decision format for each decision and say who must be in the room.',
            reveal: '1. The team lead decides after a quick poll in the chat; small and reversible. 2. A majority by dots from the team, two minutes; it affects their daily work and is easy to revise. 3. Consent from the team: the team lead puts a proposal forward and asks who has a reasoned objection. It affects everyone’s daily work, but the instruction is easy to adjust. 4. This decision is not the group’s: management decides, after input from the employees, and the works council has a formal role on working hours; check what applies by law.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'crowd',
          title: 'Dominant voices and decision notes',
          teach: [
            'A dominant voice and hierarchy in the room call for an approach. Let people write silently first and vote simultaneously, so nobody follows the others. Let the highest in rank speak last. Invite quiet people by name. Anonymous votes help if people depend on each other’s judgment.',
            'Take a decision outside the room in a decision note: a short text with what was decided, by whom and why.',
          ],
          why: [
            'Whoever speaks last can no longer steer what the others say. And voting at the same moment removes the looking at others: what you choose, you choose yourself.',
            'A written decision stays fixed, even when people remember the conversation differently. So nobody can say later that it was discussed otherwise.',
          ],
          simpler: [
            'Think of a quiz in which everyone holds up their answer card at the same time. Nobody can look at the loudest or most important person in the room any more.',
            'Think of a ship’s logbook. The captain writes in a few lines what was decided and why. Later anyone can read back what was chosen.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'fixed',
          title: 'When the decision is already fixed',
          teach: [
            'Do not hold a session if the decision has already been taken. Asking for ideas when the choice is fixed is fake: people notice. Say what is fixed and what is open, and make it an explanation or a question about the introduction. If you ask for advice, also say that it is advice and who decides. That way you keep trust.',
          ],
          why: [
            'People compare the outcome with what they saw coming. If they see that their input changed nothing, they no longer believe the next question.',
          ],
          simpler: [
            'Think of a child who may choose between broccoli and sprouts while the dish is already on the table. The child notices the choice is fake. Better say what is fixed and ask only about what is still open.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'What you hear in projects: “We will just vote on it, then it is fair.”',
      recall: [
        {
          q: 'A team of seven chooses between two rosters. One colleague says: “I would not choose it, but I have no objection that hinders the work.” Does that count as agreement under consent?',
          options: [
            'No: under consent everyone must name the proposal as their first choice',
            'Yes: consent asks for no reasoned objection, not enthusiasm',
            'No: under consent two thirds of those present must support the proposal',
            'Yes, but then the owner decides alone, because consent is an advice process',
          ],
          answer: 'Yes: consent asks for no reasoned objection, not enthusiasm',
          why: 'Consent asks that nobody has a reasoned objection, which is less than consensus (everyone can live with it) and different from a majority or an advice process.',
        },
        {
          q: 'A group of 9 team members chooses by majority between two layouts of the planning board. How many votes do you need at least for a majority?',
          number: 5,
          tolerance: 0.1,
          unit: 'votes',
          hint: 'A majority is more than half; work out the half and go to the next whole number above it.',
          why: 'More than half of 9 is more than 4.5. So at least 5.',
        },
        {
          q: 'The board has already decided to move the department, but wants the employees to think along on the introduction. What do you say at the start of the session?',
          options: [
            'That it is still open for discussion, so people dare to think freely',
            'Nothing about the decision, so the session can be about ideas',
            'That their ideas go into the minutes, so nothing gets lost',
            'What is fixed, what is open and who decides on the introduction',
          ],
          answer: 'What is fixed, what is open and who decides on the introduction',
          why: 'That way the group knows where its input counts, and that keeps the trust. Calling everything open or staying silent about the decision produces consultation theatre; minutes alone give no influence.',
        },
        {
          kind: 'best',
          q: 'As director you decide on the supplier of a machine that lasts ten years. Maintenance, purchasing, finance and operators are all affected. Which decision rule is best here?',
          options: [
            'An advice process: you ask the four departments for advice and decide yourself',
            'A majority among the four departments, so it is settled quickly',
            'Your own decision after a quick question in the chat, as for the weekly',
            'Consent: the decision goes ahead as long as no department has a reasoned objection',
          ],
          answer: 'An advice process: you ask the four departments for advice and decide yourself',
          close: 'Consent: the decision goes ahead as long as no department has a reasoned objection',
          why: 'Hard to reverse and with many people involved, it needs real input, and you are the owner: an advice process in which you listen and then decide yourself. Consent also fits and wins when every department can block the introduction, so that support is truly needed; a majority or a quick question is too light.',
        },
        {
          q: 'Match each situation with the decision rule that fits.',
          kind: 'match',
          pairs: [
            [
              'Small and reversible',
              'The owner decides after a quick question',
            ],
            [
              'Larger, but still reversible',
              'Consent or a majority',
            ],
            [
              'Hard to reverse and many people affected',
              'Consent from those affected, or an advice process',
            ],
            [
              'Support is truly needed',
              'Consensus',
            ],
          ],
          why: 'The heavier and harder to reverse the decision, the more input the rule asks for.',
        },
        {
          q: 'Which measures help when a dominant voice steers the room? Select all that apply.',
          kind: 'all',
          options: [
            'Let people write silently first',
            'Let the dominant voice open the conversation',
            'Let the highest in rank speak last',
            'Invite quiet people by name',
            'Ask for a show of hands, so people can see who chooses what',
          ],
          answers: [
            'Let people write silently first',
            'Let the highest in rank speak last',
            'Invite quiet people by name',
          ],
          why: 'Silent writing, the highest in rank last and inviting quiet people remove the steering. A show of hands lets people follow others.',
        },
      ],
      practice: [
        {
          q: 'A department head asks the team for advice on a new layout and says: “I hear you, and then I decide.” What kind of decision rule is that?',
          options: [
            'An advice process: they must follow the advice of the majority',
            'An advice process: they must listen, but do not have to follow the advice',
            'Consent: the decision goes ahead if nobody has an objection',
            'Consensus: the decision goes ahead if everyone agrees',
          ],
          answer: 'An advice process: they must listen, but do not have to follow the advice',
          why: 'In an advice process the owner asks for advice and decides alone. Listening is required, following is not.',
        },
      ],
      situation: {
        scene: 'You work with a team at a grid operator on a choice between two systems. After an hour of discussion a senior engineer pushes for a vote. Two team members are not yet convinced.',
        ask: 'What do you propose?',
        model: '“Before we vote, I want to know who may take this decision and how. If it is the team lead’s decision, we do an advice round and he decides. If it is the group’s, I ask the two who still doubt what their objection is and whether it is reasoned. Then we know whether consent works.”',
        rubric: [
          'First asks who decides',
          'Offers two decision forms',
          'Takes the doubters’ objection seriously',
        ],
        pushback: {
          lines: [
            '“This takes too long. Voting is fair, a majority decides.”',
            '“If we do not choose quickly, it costs us the schedule.”',
          ],
          model: '“A majority works fine, but then with a decision rule we agree beforehand. That takes two minutes. If the two doubters will have to carry the execution, an enforced choice costs more time later than two minutes of listening to their objection now.”',
          rubric: [
            'Acknowledges the time pressure',
            'Keeps the majority open as an option',
            'Links the objection to execution',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you choose the decision format by who owns the decision and how heavy it is.',
      terms: [
        {
          term: 'Consent',
          def: 'A decision goes ahead if nobody has a reasoned objection; the term comes from sociocracy.',
        },
        {
          term: 'Consensus',
          def: 'A decision everyone can live with, including those for whom it is not the first choice.',
        },
        {
          term: 'Advice process',
          def: 'The owner asks advice from those affected and those who know, and then decides alone.',
        },
        {
          term: 'Majority',
          def: 'More than half of the votes choose; fast, but the minority may not feel heard.',
        },
        {
          term: 'Decision rule',
          def: 'The rule by which a group decides, agreed beforehand: owner, consent, majority or consensus.',
        },
      ],
    },
    {
      id: 'pm.formats.legitimacy',
      gist: 'Avoid consultation theatre with a mandate in the invitation and feedback afterwards; always ask who decides, and whether that person said so in this room.',
      title: 'Legitimacy and consultation theatre',
      pre: [
        {
          q: 'Management has already chosen a new organisation, but wants to “let the team think along”. What is the biggest risk?',
          options: [
            'That management has to reopen the choice and loses time',
            'That people notice the outcome was fixed and contribute less',
            'That the session takes more time than management set aside',
            'That the works council counts the sessions as formal consultation',
          ],
          answer: 'That people notice the outcome was fixed and contribute less',
          why: 'People quickly see whether their input does anything; if not, the next invitation goes unanswered. That trust is the capital a fake session uses up, also for the next project manager.',
        },
      ],
      parts: [
        {
          id: 'theatre',
          title: 'What consultation theatre is',
          teach: [
            'Consultation theatre is asking for opinions while the outcome is fixed. People notice: the outcome matches the plan from before the session and their input is nowhere to be seen. The price is high. They contribute less and no longer believe the next invitation. Trust is capital; every sham session takes a piece of it away, also for the next project lead.',
          ],
          why: [
            'People put the outcome next to their own input. If nothing of it comes back, they conclude that taking part is pointless, and they take that with them to the next time.',
          ],
          simpler: [
            'Think of a judge who has already written down the verdict while the witnesses are still speaking. The witnesses notice that their story changes nothing, and do not come next time.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'mandate',
          title: 'The mandate in the invitation',
          teach: [
            'Prevent it with a session mandate: what the group may decide, advise on or only hear. Put it in the invitation: “advice to X”, “decision by the group” or “information”.',
          ],
          why: [
            'The mandate says beforehand where the group’s input will end up. Whoever knows that can judge for themselves how much effort is worth it, and does not feel cheated later.',
          ],
          simpler: [
            'Think of a wristband at a festival that says what you may do: enter the hall, go backstage or even run the show. That way everyone knows beforehand what they may do.',
          ],
          pictures: [
            {
              id: 'pm.formats.legitimacy.mandate',
              alt: 'Table of three mandates for a session: information, advice to X and decision by the group, with what the group may then do.',
            },
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'prewire',
          title: 'Pre-wiring the decision owner',
          teach: [
            'Pre-wire the decision owner: agree with that person beforehand what happens to the output, and have them attend the opening. Pre-wiring is briefing an important person beforehand, so nobody is surprised in the room. What a senior weighs: the owner has to say it in the room, not you on their behalf.',
          ],
          why: [
            'If the owner says it in the room, the group hears it from the one person who can promise it. A message from you is someone else’s promise, and it weighs less.',
          ],
          simpler: [
            'Think of a host who calls an important guest beforehand to ask what they expect of the evening, and to open the evening themselves with a few words. That way everyone knows who speaks for whom.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'loop',
          title: 'Feedback after the session',
          teach: [
            'Make sure of closing the loop: the output reaches the owner within an agreed time and the owner comes back with an answer within, say, two weeks. What was adopted, what not and why? Not adopting is allowed, if explained. Without closing the loop the session has cost a lot of time and produced no trust.',
          ],
          why: [
            'An explanation shows that the input was read and weighed, even when the answer is no. Without it the input seems to have vanished and people fill in the reason themselves.',
          ],
          simpler: [
            'Think of an order at a web shop. Only when you get a message that the parcel is on its way do you know your order was read. If it stays silent, you trust the shop less next time.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'question',
          title: 'The question for every session',
          teach: [
            'The credible question for every session: “Who decides, and have they said so in this room?” Ask it yourself, and have those you advise ask it.',
            'A formal role for employee representation, such as a works council, is something different from a session; check what applies by law for your situation and do not count sessions as a replacement.',
          ],
          why: [
            'If you do not know who decides, you do not know what the session can produce either. Whoever said it in the room has really committed to it.',
            'A formal role rests on the law and has its own rights and procedures. A session does not give those rights, so it cannot replace them.',
          ],
          simpler: [
            'Think of a mover who asks: who decides where the sofa goes, and have they said so here? Without that answer you drag the sofa back and forth.',
            'Think of a complaint letter to the council and an official objection procedure. A letter can be valuable, but it does not replace the procedure, which has its own rights.',
          ],
          example: {
            kind: 'faded',
            text: 'A works council hears that a reorganisation at a manufacturer was “co-created with employees” in four sessions. The council finds that management had already chosen the new structure before the first session. Employees who took part feel used. You led the sessions.',
            ask: 'What should the project lead have done? And what do you do now?',
            reveal: 'Beforehand you would have asked what was still open. If the structure was fixed, you would not have called the sessions co-creation but information and introduction, and put only open parts, such as the transition and the split of tasks in the teams, to the group. You would have put the mandate in the invitation, had management say at the opening what happens to the output and reported back within two weeks.\n\nNow: acknowledge it, explain factually what was fixed and what was open, correct the word co-creation and ask what is still open. Tell the works council and the employees who took part first, before they hear it from others.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “They ask for our opinion, but it has been decided anyway.”',
      recall: [
        {
          q: 'The outcome of a session with 30 employees turns out to be management’s plan from before the session, and their input is nowhere to be seen. What happened here?',
          options: [
            'Pre-wiring: the decision owner was briefed on the proposal beforehand',
            'A mandate: the group could advise and the owner decided',
            'Consultation theatre: opinions asked while the outcome was fixed',
            'Closing the loop: the owner came back with an answer within two weeks',
          ],
          answer: 'Consultation theatre: opinions asked while the outcome was fixed',
          why: 'Consultation theatre is asking for opinions while the outcome is fixed: the pre-session plan comes out and the input is not visible. With an honest mandate and closing the loop the advice would have been visible.',
        },
        {
          q: 'You invite 20 employees to a session on a new roster, of which management will use the outcome as advice. What do you put about the mandate in the invitation?',
          options: [
            'That the outcome is advice to management, who then decide on it',
            'That the group takes the decision together, so people feel heard',
            'That the invitation goes to the whole department and the session has an agenda',
            'That the outcome is information, so management promises nothing',
          ],
          answer: 'That the outcome is advice to management, who then decide on it',
          why: 'The mandate says beforehand what the group may decide, advise on or only hear, here: advice to X. Calling it a group decision while management decides is exactly what makes consultation theatre; information only says too little, because management will use the outcome as advice.',
        },
        {
          q: 'Two weeks after the session the director has adopted 12 of the 30 ideas. What is best for the director to do, according to this lesson, to keep the trust?',
          options: [
            'Circulate the list of adopted ideas; the rest is not relevant',
            'Hold a new session to discuss the rejected ideas again',
            'Thank the participants for their time and say the session was valuable',
            'Tell the participants what was adopted, what was not and why',
          ],
          answer: 'Tell the participants what was adopted, what was not and why',
          why: 'Closing the loop shows the input counted, even if not everything was adopted; not adopting is allowed, provided it is explained. The list or a thank-you alone leaves the rejected ideas without an answer.',
        },
        {
          q: 'A colleague asks you to lead a “think-along session” on a new layout of the warehouse. Which question do you ask first, before you write the invitation?',
          options: [
            'How many people are coming and does the session fit in the team’s diaries?',
            'Who decides on this, and has that person said so in this room?',
            'Which mandate fits, advice or a decision by the group?',
            'Which ideas have already been thought of, so we can build on them?',
          ],
          answer: 'Who decides on this, and has that person said so in this room?',
          why: 'This question tests whether the session really influences a decision; you can only choose the decision rule once you know who decides. Attendance and earlier ideas are execution.',
        },
        {
          q: 'Match each mandate with what the group may then do.',
          kind: 'match',
          pairs: [
            [
              'Information',
              'The group hears what has been decided',
            ],
            [
              'Advice to X',
              'The group advises, X decides',
            ],
            [
              'Decision by the group',
              'The group decides itself',
            ],
          ],
          why: 'The mandate runs from hearing through advising to deciding. It says who decides.',
        },
        {
          q: 'Beforehand, which steps do you take with the decision owner? Select all that apply.',
          kind: 'all',
          options: [
            'Agree what happens to the output',
            'Have them agree to the outcome in advance',
            'Ask them to attend the opening',
            'Have them state the mandate themselves in the room',
            'Tell the room on their behalf what they will decide',
          ],
          answers: [
            'Agree what happens to the output',
            'Ask them to attend the opening',
            'Have them state the mandate themselves in the room',
          ],
          why: 'Agreements beforehand and saying it in the room make the mandate real. Having the outcome approved in advance is exactly consultation theatre.',
        },
      ],
      practice: [
        {
          q: 'The owner has decided to adopt none of the ideas and does not want to report that, to avoid trouble. What do you advise?',
          options: [
            'Stay silent about the output until someone asks, then there is no unrest',
            'Thank the participants and say the session was valuable',
            'Report it anyway, with an explanation; not adopting is allowed if you explain it',
            'Hold a new session to ask the same question again',
          ],
          answer: 'Report it anyway, with an explanation; not adopting is allowed if you explain it',
          why: 'Not adopting is allowed, if explained. Without an explanation the input stays unanswered and people fill in the reason themselves.',
        },
      ],
      situation: {
        scene: 'A director at a grid operator asks you to lead a session on “the new workplace layout”. You hear from the facility manager that the layout has already been ordered. The director says: “I mainly want it to get support.”',
        ask: 'What do you say to the director?',
        model: '“I understand you want support, and we do not create that best with a session whose outcome is already fixed; people notice. What is still open, such as the layout per department or the transition? We ask their advice on that. The rest we explain. Would you say at the opening yourself what happens to their input?”',
        rubric: [
          'Acknowledges the goal of support',
          'Separates what is fixed from what is open',
          'Asks the owner to say it themselves',
        ],
        pushback: {
          lines: [
            '“If I say it is fixed, they will drop out.”',
            '“Just run a session, then they will feel heard.”',
          ],
          model: '“Saying honestly what is fixed costs you some short-term enthusiasm, but whoever discovers later that it was fake drops out for good. If I put the open parts to them and show within two weeks what you did with it, they feel truly heard. May I set it up that way?”',
          rubric: [
            'Takes the fear of dropping out seriously',
            'Contrasts short-term with long-term trust',
            'Proposes a concrete set-up',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what consultation theatre costs and how you give a session an honest mandate.',
      terms: [
        {
          term: 'Consultation theatre',
          def: 'Asking for opinions while the outcome is already fixed, so people notice their input does not count.',
        },
        {
          term: 'Closing the loop',
          def: 'The owner comes back within an agreed time with what was adopted and what was not, and why.',
        },
        {
          term: 'Session mandate',
          def: 'What the group may decide, advise on or only hear, put in the invitation beforehand.',
        },
        {
          term: 'Decision owner',
          def: 'The person who takes the decision the session provides input for.',
        },
      ],
    },
    {
      id: 'pm.formats.floor',
      gist: 'Outside the meeting room you see what happens: gemba walk and interviews in Define and Measure, demo in Improve, kaizen event for one area.',
      title: 'Four formats outside the meeting room',
      pre: [
        {
          q: 'You start an improvement project on a production department you do not know. What helps most to see what really happens?',
          options: [
            'Walk the floor, watch the work closely and ask questions there',
            'Go through last year’s reports with the department manager',
            'Hold a meeting with the employees and let them tell what goes wrong',
            'Let the department manager present his bottlenecks in the meeting room',
          ],
          answer: 'Walk the floor, watch the work closely and ask questions there',
          why: 'Reports and meetings show what people say; the floor shows what happens. A meeting with the employees gives insight, but second-hand.',
        },
      ],
      parts: [
        {
          id: 'walk',
          title: 'The floor and the gemba walk',
          teach: [
            'Reports and meetings show what people say; the shop floor shows what happens. A project lead has four formats outside the meeting room: the gemba walk, the interview round, the demo and the kaizen event. Each has a purpose, participants, a duration and an output, and each fits a different moment in the route.',
            'The gemba walk is a leader’s fixed round of the floor. As project lead you join one: looking and asking where the work happens. The Lean Enterprise Institute describes it as direct observation and inquiry to understand the current situation before you act. Duration: 30 to 60 minutes. Output: notes and a list of questions.',
          ],
          why: [
            'What people say comes from their memory and habits, and those have gaps. On the floor you see the work itself, with all the detours nobody mentions any more.',
            'You see the work as it is, before anyone tidies it up for you. A question on the spot gets an answer you can point at.',
          ],
          simpler: [
            'Think of directions to a house and then walking down the street yourself. The directions say turn right, but on the street you see the road is dug up. Only walking shows that.',
            'Think of a curator who judges a museum by walking through the rooms and asking visitors questions, before a room is rebuilt. Looking comes before changing.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'talk',
          title: 'Conversations and the demo',
          teach: [
            'The interview round: conversations with people at different levels. Eight to ten conversations of 45 minutes; output: themes and quotes.',
            'The demo: showing the working result to its users, where they use it; 30 to 60 minutes; output: a list of reactions.',
          ],
          why: [
            'In a separate conversation someone says things they would swallow in a group. By speaking to different levels you see where one person’s picture differs from another’s.',
            'On the spot you see at once whether something works in real conditions: the space, the pace and the hands that use it. People then react to the real thing instead of a picture.',
          ],
          simpler: [
            'Think of a journalist who talks to separate people for an article: a baker, a teacher, a police officer. Each tells the same stretch of street differently, and together you get the whole story.',
            'Think of a new wheelchair ramp that you test on the pavement where people really ride, not in a showroom. In the showroom everything fits; on the pavement the slope turns out too steep.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'event',
          title: 'The kaizen event and the outputs',
          teach: [
            'The kaizen event: a team improves one area for a few days, often three to five; output: a changed area and a follow-up list. The team tries things on the spot and changes the area directly. What is not finished at the end goes on the follow-up list as an action.',
          ],
          why: [
            'A team that improves one area for a few days tries things and adjusts directly without waiting for meetings. What is not finished then stands on the follow-up list.',
          ],
          simpler: [
            'Think of a renovation day at a community centre: for a few days everyone works on one room. At the end the room looks different, and a short list hangs there with what still has to be done.',
          ],
          pictures: [
            {
              id: 'pm.formats.floor.four',
              alt: 'Table of the four formats outside the meeting room, gemba walk, interview round, demo and kaizen event, with what each produces.',
            },
          ],
          ask: [
            'r2',
            'r4',
            'r5',
          ],
        },
        {
          id: 'when',
          title: 'Which format when',
          teach: [
            'When does which format fit? Gemba walk and interview round at the start, in Define and Measure: learning what exists. The demo in Improve: showing what has been built. The kaizen event when an area is understood and a team can change it. They complement each other: first look, then ask, then build and show, then improve with a team.',
          ],
          why: [
            'You can only show something once it is built, and improve something once you understand the area. So you learn first, then build, then improve with a team.',
          ],
          simpler: [
            'Think of writing a travel guide: you walk through the city and talk to people, then write a chapter, then let readers read it, and only after that improve it together with the editors.',
          ],
          example: {
            kind: 'worked',
            text: 'The first ten weeks of an improvement project at a manufacturer, with the four formats in order.\n\nWeek 1: gemba walk of 45 minutes on two shifts with the shift leader; output: a list of nine questions. Weeks 2 and 3: interview round, nine conversations of 45 minutes. Week 4: playback of the themes to the team. Weeks 6 and 8: demo of the new planning board at the line, for the operators and the shift leader; output: twelve reactions, five changes. Weeks 9 and 10: a four-day kaizen event on the packing department; output: a new layout and a follow-up list of eleven actions.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'What you hear in projects: “Come and see for yourself, then you will understand.”',
      recall: [
        {
          q: 'In your first week you walk the floor for 45 minutes with the shift leader, look at the process on the spot, talk to people and take notes without changing anything. Which format is this?',
          options: [
            'A demo: showing the working result to users',
            'A gemba walk: looking and asking where the work happens',
            'An interview round: one-to-one talks with people from several levels',
            'A kaizen event: a team improves one area for a few days',
          ],
          answer: 'A gemba walk: looking and asking where the work happens',
          why: 'Looking and asking where the work happens, before you do anything, is the gemba walk. An interview round consists of conversations, and a demo or kaizen event already changes something.',
        },
        {
          q: 'You start on a department you do not know and you do not yet know what the people think. When do you schedule the interview round?',
          options: [
            'After the demo, to collect the users’ reactions',
            'At the end, to test whether the result has landed',
            'Just before the kaizen event, to choose the area',
            'At the start, to learn what is going on',
          ],
          answer: 'At the start, to learn what is going on',
          why: 'An interview round belongs at the start: you learn what is going on before you build or improve anything. You collect reactions to a result with a demo.',
        },
        {
          q: 'A four-day kaizen event is over. What may the sponsor expect to exist now?',
          options: [
            'A report with recommendations, which management still has to assess',
            'A new work procedure for the whole company, effective immediately',
            'A changed area and a follow-up list of actions',
            'An improvement plan for the next quarter, which the team still carries out',
          ],
          answer: 'A changed area and a follow-up list of actions',
          why: 'An event changes an area and leaves actions for after the event. A report or plan is the result of a meeting, not of an event.',
        },
        {
          q: 'The new planning board is ready in a pilot cell. Where do you first show it to the operators?',
          options: [
            'At the place where the users use the result',
            'In the meeting room at the office, with a projector and slides',
            'In the canteen at lunch, with a presentation of the planning board',
            'With the sponsor in the department, before the operators see it',
          ],
          answer: 'At the place where the users use the result',
          why: 'On the spot you see at once whether it works for the people who use it. At the office or in the canteen people react to a picture, not to the board.',
        },
        {
          q: 'Match each format outside the meeting room with how it runs.',
          kind: 'match',
          pairs: [
            [
              'Gemba walk',
              'You look and ask on the spot, before you change anything',
            ],
            [
              'Interview round',
              'You talk to people from different levels separately',
            ],
            [
              'Demo',
              'Users try out the working result',
            ],
            [
              'Kaizen event',
              'A team changes one area for a few days',
            ],
          ],
          why: 'Each format runs its own way: looking, talking, trying out or changing with a team.',
        },
        {
          q: 'Which things belong to a kaizen event? Select all that apply.',
          kind: 'all',
          options: [
            'A team improves one area for a few days',
            'It consists of separate conversations with people at different levels',
            'It produces a changed area',
            'It produces a follow-up list',
            'It shows a working result to users',
          ],
          answers: [
            'A team improves one area for a few days',
            'It produces a changed area',
            'It produces a follow-up list',
          ],
          why: 'An event is a team improving one area for a few days, with a changed area and a follow-up list as output. Separate conversations are an interview round, showing a result is a demo.',
        },
      ],
      practice: [
        {
          q: 'A colleague says: “The figures in the report are clear, a gemba walk adds nothing.” What do you answer?',
          options: [
            'You are right, a report is more accurate than looking',
            'Figures show what is reported; on the floor you see what really happens',
            'A gemba walk is for leaders; a project lead does not join',
            'Figures and a gemba walk show the same, so it makes no difference',
          ],
          answer: 'Figures show what is reported; on the floor you see what really happens',
          why: 'Reports show what people report, the floor shows what happens. As project lead you join a gemba walk before you do anything.',
        },
      ],
      situation: {
        scene: 'You start a project at a manufacturer. The manager says: “I will arrange a room for a kick-off and a workshop. You have no business on the floor, they are working hard there.”',
        ask: 'What do you say?',
        model: '“Those two meetings are good. May I also walk along for an hour with the shift leader, without asking or changing anything? Then I know what really happens and I make the workshop better. I will come outside peak times and tell the operators that I am learning, not judging.”',
        rubric: [
          'Acknowledges the planned meetings',
          'Asks for a small, concrete time on the floor',
          'Limits the disturbance to the operators',
        ],
        pushback: {
          lines: [
            '“If you walk around, they think they are being assessed.”',
            '“We have just tightened the safety rules; you cannot just walk onto the line.”',
          ],
          model: '“That is a good point. I will come with the shift leader, who can explain why I am there. I follow the safety rules, get the right protective equipment and stay on the walkways. Can we agree a time together and inform the operators beforehand?”',
          rubric: [
            'Acknowledges the concern about assessment',
            'Takes the safety rules seriously',
            'Proposes an arrangement and advance information',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds which four formats outside the meeting room a project lead can organise and when each fits.',
      terms: [
        {
          term: 'Gemba walk',
          def: 'A leader’s fixed round of the floor to see the process and ask questions.',
        },
        {
          term: 'Interview round',
          def: 'One-to-one conversations with people at different levels to learn early what is going on.',
        },
        {
          term: 'Demo',
          def: 'Showing the working result to the people who will work with it, at the place where they use it.',
        },
        {
          term: 'Kaizen event',
          def: 'A team working full-time for a few days, often three to five, on one area; also called a kaizen blitz.',
        },
      ],
    },
    {
      id: 'pm.formats.interviews',
      gist: 'Hold eight to ten interviews across all levels with five open questions, write in the other person’s words and group the points into themes.',
      title: 'Running an interview round',
      pre: [
        {
          q: 'You are going to interview nine people from a planning department about their work. How do you choose?',
          options: [
            'The nine with the most years of experience, because they know the work best',
            'The manager’s list, without adding anything',
            'A spread across levels and roles, with two names you add yourself',
            'People who volunteer, because they talk most freely',
          ],
          answer: 'A spread across levels and roles, with two names you add yourself',
          why: 'A spread across levels and roles prevents you from hearing one side of the story; you add two names of your own to the sponsor’s list.',
        },
      ],
      parts: [
        {
          id: 'who',
          title: 'Whom you interview',
          teach: [
            'An interview round at the start of a project produces themes you find nowhere in documents. Choose eight to ten people across levels and roles, a sample across levels: operators, planners, a team lead, a manager, someone from the process before or after. Ask the sponsor for a list and add two yourself. A common practice in consulting assignments; there is no fixed standard. An interview round belongs in Define and Measure.',
          ],
          why: [
            'A list from the sponsor mostly shows whom the sponsor knows. By adding names and other levels yourself, you also hear what the sponsor does not get to see.',
          ],
          simpler: [
            'Think of tasting a pan of soup: you stir it well and take a spoonful from the middle, not just from the edge. That way you taste what is really in it.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'guide',
          title: 'The interview guide',
          teach: [
            'Make an interview guide with five open questions. For example: What does a normal week look like? What do you run into? What goes well and should stay? What would you change first? Whom else should I talk to? Duration: 45 minutes. Listen, ask follow-up questions and do not propose solutions yourself.',
          ],
          why: [
            'An open question lets the other person decide what is said. A solution of your own steers the conversation to your idea, while you want to hear what they see.',
          ],
          simpler: [
            'Think of a job interview in which the interviewer has five questions ready, but then curiously keeps asking about what the candidate says. The questions give structure, the follow-up questions deliver the story.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'notes',
          title: 'Writing down and anonymity',
          teach: [
            'Write in the other person’s words, not in your own interpretation. Agree beforehand how anonymous it is: you report themes and quotes without names, and only you read the notes. Plan 30 minutes after each conversation to finish the notes.',
            'Be honest if you cannot promise something, for example that in the case of a crime or a safety risk you must report something.',
          ],
          why: [
            'An interpretation is your conclusion, and you can no longer trace it back to what was really said. The words themselves stay checkable, and finishing straight away stops the details from fading.',
            'A promise you break later costs more trust than a limit you name beforehand. Whoever knows beforehand where confidentiality ends can choose what to tell.',
          ],
          simpler: [
            'Think of a secretary taking dictation: they write down the words, not what they think of them. Only when everything is on paper can someone check that it is right.',
            'Think of a GP who promises confidentiality, but says beforehand that in acute danger they must call for help anyway. That way the patient knows beforehand where the trust ends.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'theme',
          title: 'Theming',
          teach: [
            'Then theming: put each point on a note, group them into about five themes, count how many people named each theme and pick one quote per theme.',
          ],
          why: [
            'Grouping turns separate points into a pattern. The number of people shows what comes up often, and a quote gives the theme a voice the group recognises.',
          ],
          simpler: [
            'Think of sorting laundry: start with everything on the floor, then piles by type, then counting how much is in each pile, and from each pile you pick one telling item to show.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'playback',
          title: 'The playback session',
          teach: [
            'Present this in one playback session of an hour to the whole group: themes, counts, quotes. Ask: what do you recognise, what do you miss? No solutions yet.',
          ],
          why: [
            'Recognising first keeps the group with what was said, and shows whether you understood it. A solution on top would have the group choosing before everyone shares the same picture.',
          ],
          simpler: [
            'Think of a neighbourhood evening where the neighbourhood team shows what it has gathered and then asks: do you recognise this, do you miss anything? Only after that are solutions discussed.',
          ],
          example: {
            kind: 'worked',
            text: 'An interview round at the planning department of a grid operator: nine interviews.\n\nSample: two planners, two work preparers, a technician, a buyer, a team lead, a manager, a colleague from customer service. A guide with five questions, 45 minutes per conversation. Time: 9 × 45 + 9 × 30 minutes of notes = 675 minutes, about 11 hours.\n\nTheming yields five themes. The biggest: “we hear too late about changes in the order”, named by 7 of 9. The playback session takes an hour; the group recognises four of the five themes and adds one.',
          },
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “We have never told this to anyone before.”',
      recall: [
        {
          q: 'In an interview a planner says: “The changes reach us when the work has already been scheduled.” You note: “Poor communication from the client.” What is wrong here?',
          options: [
            'You note your own interpretation instead of the planner’s words',
            'Your note is too short: the full sentence should have been there word for word',
            'Your note is too negative: an interview should put positive points first',
            'You note something the planner may not want to be read',
          ],
          answer: 'You note your own interpretation instead of the planner’s words',
          why: 'Write in the other person’s words: an interpretation colours the picture later and you can no longer check it against the source.',
        },
        {
          q: 'After nine interviews there are 54 sticky notes. What do you do to turn them into themes?',
          options: [
            'You sort them by how often a word occurs and report the top ten words',
            'You pick the points you find most important and work out solutions for them',
            'You type out the conversations word for word and keep them in a folder for later',
            'You group them into about five themes, count how many people named each and pick a quote',
          ],
          answer: 'You group them into about five themes, count how many people named each and pick a quote',
          why: 'Theming is grouping, counting and picking one quote per theme: this turns separate conversations into an ordering with counts. Choosing yourself or counting words leaves out the counts or misses the themes.',
        },
        {
          q: 'You hold 8 interviews of 45 minutes and spend 30 minutes on notes after each. How many hours is that in total?',
          number: 10,
          tolerance: 0.2,
          unit: 'hours',
          hint: 'Add the duration of the conversation and the notes, multiply by the number of conversations and convert to hours.',
          why: '45 + 30 = 75 minutes per interview. 8 × 75 = 600 minutes = 10 hours.',
        },
        {
          q: 'In the one-hour playback session a manager proposes to solve the three main themes right away. What do you do?',
          options: [
            'You go along with the proposal, because the group is together and the momentum is there',
            'You note the idea and first ask what the group recognises and misses',
            'You ask the manager to send the proposal to the sponsor in writing',
            'You first let the group vote on the themes it finds most important',
          ],
          answer: 'You note the idea and first ask what the group recognises and misses',
          why: 'First recognise, then solve: in the playback session you show themes, counts and quotes and ask what the group recognises or misses, without solutions. Voting is already choosing.',
        },
        {
          q: 'Whom do you choose for an interview round? Select all that apply.',
          kind: 'all',
          options: [
            'Operators on the floor',
            'A team lead and a manager',
            'A list from the sponsor with no names you add yourself',
            'Someone from the process before or after',
            'Twenty people from the same level, because that is faster',
          ],
          answers: [
            'Operators on the floor',
            'A team lead and a manager',
            'Someone from the process before or after',
          ],
          why: 'You choose across levels and roles, including someone from the process before or after, and you add names to the sponsor’s list yourself.',
        },
        {
          q: 'Which question fits best in an interview guide of open questions?',
          options: [
            'What do you run into in your work?',
            'Do you think the planning should be better?',
            'Would a different layout of the week help you?',
            'Are you satisfied with the planning?',
          ],
          answer: 'What do you run into in your work?',
          why: 'An open question lets the other person tell. The other three steer towards yes or no, or towards your own solution.',
        },
        {
          q: 'Match what you present in the playback session with what it shows.',
          kind: 'match',
          pairs: [
            [
              'Themes',
              'What the conversations were about',
            ],
            [
              'Counts',
              'How many people named it',
            ],
            [
              'Quotes',
              'What people said in their own words',
            ],
          ],
          why: 'Themes, counts and quotes together show what it was about, how often and how people put it themselves.',
        },
      ],
      practice: [
        {
          q: 'Halfway through the conversation a planner says the planning should simply be replaced. What do you do as interviewer?',
          options: [
            'You agree with the planner and note that the planning must be replaced',
            'You ask what the planner runs into now and what they notice of it',
            'You explain why the planning cannot simply be replaced',
            'You move on to the next question from the guide',
          ],
          answer: 'You ask what the planner runs into now and what they notice of it',
          why: 'You listen and ask follow-up questions, without discussing solutions yourself. It is about what the planner sees, not about the solution.',
        },
      ],
      situation: {
        scene: 'You do an interview round at a manufacturer. An operator says halfway: “I will tell you, but please do not tell my team lead.” You know the team lead has the list of the people interviewed.',
        ask: 'What do you do?',
        model: '“Thank you for saying so. I only report themes and quotes without names, and I leave nothing with your team lead that can be traced back to you. If a quote would be too recognisable, I leave it out or ask your permission first. Is that how you want it?”',
        rubric: [
          'Acknowledges the concern about confidentiality',
          'Explains how you report anonymously',
          'Offers control over too recognisable quotes',
        ],
        pushback: {
          lines: [
            '“But you will show who said what if the manager asks, won’t you?”',
            '“Anonymity is fake, because everyone knows each other’s words.”',
          ],
          model: '“No, I agreed that with the manager beforehand: only themes and quotes without names. If a quote is too recognisable I leave it out or ask permission. If the manager insists, I say I cannot give it, and I will tell you.”',
          rubric: [
            'Makes the agreement with the manager clear',
            'Acknowledges quotes can be recognisable',
            'Promises to be transparent about pressure',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you set up and play back an interview round of nine conversations.',
      terms: [
        {
          term: 'Interview guide',
          def: 'A short list of open questions you use in each conversation, so the conversations are comparable.',
        },
        {
          term: 'Sample across levels',
          def: 'A choice of people from different levels and roles, so you do not hear one side of the story.',
        },
        {
          term: 'Theming',
          def: 'Grouping points from conversations into themes and counting how many people named each theme.',
        },
        {
          term: 'Playback session',
          def: 'One session in which you give the themes, counts and quotes back to the group, without solutions.',
        },
      ],
    },
    {
      id: 'pm.formats.demo',
      gist: 'Show a demo on the floor where it is used, ask for feedback rather than approval, and choose the work format by the question.',
      title: 'A demo on the floor and choosing the right format',
      pre: [
        {
          q: 'The new planning board has hung in a pilot cell for a week, where two shifts work. What is the best way to show it to the operators?',
          options: [
            'A presentation in the canteen, where both shifts can come at lunch',
            'At the board itself, during the shift change, with the operators at the board',
            'An email describing the board, so the operators can read it themselves',
            'A demonstration by the project manager to the day shift, with the night shift hearing about it later',
          ],
          answer: 'At the board itself, during the shift change, with the operators at the board',
          why: 'On the spot and with their hands on the board you notice what works and what does not, and at the shift change you reach both shifts. A presentation, an email or one shift leaves the use out of view.',
        },
      ],
      parts: [
        {
          id: 'review',
          title: 'A review outside software',
          teach: [
            'A review outside software shows the working result where it is used, for example a pilot cell, a new board or a new form. Invite the users and the decider, 30 to 45 minutes, and let a user really try it. Output: a list of reactions. The Scrum Guide (2020) says the Sprint Review is a working session and never a gate to releasing value; that starting point applies here too.',
          ],
          why: [
            'A user who really tries it runs into things no picture shows. If the review is a working session it produces adjustments; if it is a gate it produces only a yes or no.',
          ],
          simpler: [
            'Think of buying shoes: in the photo they look good, but only when you walk in them do you notice they pinch. A photo does not say that.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'feedback',
          title: 'Feedback versus approval',
          teach: [
            'The difference is feedback versus approval. Ask for feedback, not for approval. “What would stop you from using this?” yields more than “Is this good?”. Approval is a decision that falls elsewhere, with the sponsor or at a gate. The demo asks what can be better. Within a week write down what you change and what not, and why, and send it back to the participants.',
          ],
          why: [
            'To “Is this good?” you can nod yes without saying anything. “What would stop you?” asks for a concrete obstacle, and you can remove that.',
          ],
          simpler: [
            'Think of a cook who asks: “Is it tasty?” Everyone says yes. If the cook asks: “What would you do differently?”, they hear that it needs more salt.',
          ],
          ask: [
            'r0',
            'r4',
            'c0',
          ],
        },
        {
          id: 'choose',
          title: 'Choosing the format by the question',
          teach: [
            'Choose the format by the question and the phase. What actually happens here? Gemba walk. What do people find and miss? Interview round. Does this work for you? Demo. Can a team now improve this area? Kaizen event. In the early phase you learn (gemba walk, interviews), in the middle you show (demo), once an area is understood you improve with a team.',
          ],
          why: [
            'Each question has its own source of answers: your eyes, the people themselves, a trial version or a team that changes the area. A format that belongs to another question answers the wrong question.',
          ],
          simpler: [
            'Think of a library where you go to a different section for each question: the map room for a route, the archive for a date, the cookbooks for a recipe. The section follows the question.',
          ],
          example: {
            kind: 'faded',
            text: 'Three moments in one project at a manufacturer.\n\nA. Week 2: you do not know what the planners, shift leaders and operators think of and miss in the current meeting.\nB. Week 7: a new form for fault reports is used in a pilot cell on line 3 by one shift.\nC. Week 12: the packing department is full of waiting time and the team wants to improve it themselves.',
            ask: 'Choose the format for each moment and design the demo for B: where, who, how long and what do you let the user do?',
            reveal: 'A: an interview round: conversations with people at different levels; the question is what people think and miss. B: a demo at the form in the pilot cell, for the operators, the shift leader and the production manager, 30 minutes. You let an operator really fill in the form and write down the reactions. You tell the works council beforehand if it touches the measurement of people. C: a kaizen event, provided there is an owner for the improvements; without an owner, make that agreement first.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'floor',
          title: 'Exceptions on the floor',
          teach: [
            'Exceptions on the floor. Shift work: do the demo with each shift or at the shift change; once is not enough and the night shift counts. Safety rules: agree with the supervisor what is allowed and what not, such as protective equipment and forbidden zones.',
            'A works council that must be informed: tell it beforehand if something changes the work or the measurement of people. Remote sites: let a local leader run the demo or do it by video with someone on the spot.',
          ],
          why: [
            'Each shift uses the result, so each shift must be able to react to it. The supervisor knows the dangers of the place and can say what is safe.',
            'Whoever is not told beforehand that their work or measurement changes feels ambushed. And someone on the spot can point at the thing and let it be used, which a video alone cannot do.',
          ],
          simpler: [
            'Think of a fire drill at a school: you hold it for the morning group and the afternoon group, and you check with the caretaker which stairs are safe.',
            'Think of a letter to tenants: you tell them beforehand that the lift is out for a day and what that means for them. If the owner lives abroad, you let a neighbour hand over the key.',
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
      ],
      said: 'What you hear in projects: “Nice that you show it. But now we are not allowed to change it?”',
      recall: [
        {
          q: 'You close the demo at the planning board with “Is this good?” The operators nod, but a week later nobody uses the board. Which question would have produced more?',
          options: [
            'How satisfied are you with the board, on a scale of one to ten?',
            'Can we introduce this board for good for both shifts?',
            'What would still keep you from really using this board?',
            'Which of you has used the board most often?',
          ],
          answer: 'What would still keep you from really using this board?',
          why: 'Feedback asks what can be better; “Is this good?” and “can we introduce it?” ask for approval, and that decision falls elsewhere. A score does not say what holds people back.',
        },
        {
          kind: 'best',
          q: 'Nobody agrees on what really happens on line 3 to make the scrap rise; everyone has an opinion. Which format is the best first choice?',
          options: [
            'A gemba walk at line 3, on both shifts',
            'An interview round among the operators and shift leaders',
            'A four-day kaizen event on line 3',
            'A demo of a possible solution at the line',
          ],
          answer: 'A gemba walk at line 3, on both shifts',
          close: 'An interview round among the operators and shift leaders',
          why: 'The question is what happens, not what people think: look on the floor first, on both shifts. An interview round wins when the question is what people think or miss; here it can follow. An event or demo is too early while the area is not understood.',
        },
        {
          q: 'The new board is used by a day, evening and night shift. You have planned one 30-minute demo in the morning. What do you do?',
          options: [
            'You let the day shift attend the demo and ask them to inform the rest',
            'You send the evening and night shifts a recording of the demo asking for reactions',
            'You ask the shift leaders to do the demo on your behalf and pass on the reactions',
            'You repeat the demo with each shift, for example at the shift change',
          ],
          answer: 'You repeat the demo with each shift, for example at the shift change',
          why: 'Each shift uses the result, so each shift must be able to react; once is not enough and the night shift counts. Passing it on or a recording gives no reaction from the user themselves.',
        },
        {
          q: 'A manager wants the demo at the board approved by the sponsor, “like the review in the Scrum Guide”. Which principle of the Scrum Guide does this lesson take over?',
          options: [
            'That a review is a gate in which the sponsor releases the result',
            'That a review is a working session and not a gate to release value',
            'That a review applies to software and not on the floor',
            'That a review must take place in a fixed room with the stakeholders present',
          ],
          answer: 'That a review is a working session and not a gate to release value',
          why: 'The Scrum Guide (2020) calls the review a working session and not a gate to release value; we take that principle over here, as a principle and not as a rule.',
        },
        {
          q: 'Match each question with what this lesson says it asks of the participants.',
          kind: 'match',
          pairs: [
            [
              'What would stop you from using this?',
              'Feedback: what can be better?',
            ],
            [
              'Is this good?',
              'Approval: a yes or a no',
            ],
            [
              'Can we introduce this?',
              'Approval: a decision that falls elsewhere',
            ],
          ],
          why: 'Feedback asks what can be better. Approval asks for a yes or no, and that decision falls with the sponsor or at a gate.',
        },
        {
          q: 'Match each question from the lesson with the format that fits that question.',
          kind: 'match',
          pairs: [
            [
              'What actually happens here?',
              'Gemba walk',
            ],
            [
              'What do people find and miss?',
              'Interview round',
            ],
            [
              'Does this work for you?',
              'Demo',
            ],
            [
              'Can a team now improve this area?',
              'Kaizen event',
            ],
          ],
          why: 'The format follows the question: looking, asking, showing or improving with a team.',
        },
        {
          q: 'Beforehand, which steps do you take for a demo on the floor? Select all that apply.',
          kind: 'all',
          options: [
            'Agree with the supervisor which protective equipment is required',
            'Hold the demo once, since the night shift will read the outcome',
            'Tell the works council if the demo changes the measurement of people',
            'Let a local leader help at a remote site',
            'Skip the safety talk, because a demo is a short visit',
          ],
          answers: [
            'Agree with the supervisor which protective equipment is required',
            'Tell the works council if the demo changes the measurement of people',
            'Let a local leader help at a remote site',
          ],
          why: 'Safety, the works council and a local leader are part of the preparation. One demo leaves a shift out, and even a short visit needs safety agreements.',
        },
      ],
      practice: [
        {
          q: 'A sponsor wants the demo to end with a signature of approval from the users. What do you say?',
          options: [
            'Fine, a signature shows that the result has been accepted',
            'That is possible if the users sign the reactions too',
            'The demo asks for feedback; approval is a decision that falls elsewhere',
            'A signature is not needed because a demo produces no result',
          ],
          answer: 'The demo asks for feedback; approval is a decision that falls elsewhere',
          why: 'A demo produces a list of reactions. Approval is a decision that falls with the sponsor or at a gate, not in the demo.',
        },
      ],
      situation: {
        scene: 'You organise a demo of a new board in a pilot cell. The production manager comes to watch and says to the operators: “This is how it is going to be, you just have to use it.” The operators say nothing more.',
        ask: 'What do you do?',
        model: '“Thank you for being here. I would like to hear what the operators think before we roll it out. May I ask them what would stop them from using it? What they say we use to adjust it, and in a week I will show what we have changed.”',
        rubric: [
          'Thanks the manager for being present',
          'Turns the question into what would stop use',
          'Promises to show what has changed within a week',
        ],
        pushback: {
          lines: [
            '“I do not want them to think they can choose. It has been decided.”',
            '“If I allow comments here, I will get resistance later.”',
          ],
          model: '“I understand. Then I will say clearly that the board stays but that the layout can still change. That is more honest than asking whether it is good. Reactions now prevent resistance later, because we adjust things before the roll-out, not after.”',
          rubric: [
            'Acknowledges the decision has been taken',
            'Separates what is fixed from what is open',
            'Links reactions to less resistance later',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds how you design a demo on the floor and how you choose between the four formats.',
      terms: [
        {
          term: 'Review',
          def: 'A session in which you show the working result to the users and the decider, to hear what can be better.',
        },
        {
          term: 'Working result',
          def: 'Something users can really try, not a plan or a presentation.',
        },
        {
          term: 'Feedback versus approval',
          def: 'Feedback asks what can be better; approval is a decision that falls elsewhere.',
        },
        {
          term: 'Pilot cell',
          def: 'One bounded part of the floor where a new way of working is tried first.',
        },
      ],
    },
    {
      id: 'pm.formats.kaizenevent',
      gist: 'A kaizen event succeeds when the area owner frees people, the sponsor protects the week and a follow-up list secures the actions.',
      title: 'Commissioning a kaizen event',
      pre: [
        {
          q: 'A production manager says: “Let’s do a kaizen week on line 2 next month.” The delivery for that week is already covered by stock. What do you ask first?',
          options: [
            'Which improvement the team must achieve and how large the saving should be',
            'Who facilitates the event and whether that person is already booked',
            'Which space the team gets and how the event is set up',
            'Who frees up the people and who takes over the actions afterwards',
          ],
          answer: 'Who frees up the people and who takes over the actions afterwards',
          why: 'An event stands or falls with freeing people up and taking over: without an owner afterwards the improvements stay on the shelf. Target, facilitator and room are the execution of that.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'What an event costs',
          teach: [
            'A kaizen event is a short, focused improvement week by a team for one area. Here the subject is commissioning an event: the decision to commission one. Costs: six to ten people, three to five days, lost production, overtime and replacement. Count in person-hours: 8 people × 4 days × 8 hours = 256 hours, still without lost production. In DMAIC a kaizen event squeezes Analyse and Improve into one week, for one area.',
          ],
          why: [
            'Each person counts for each day, so the hours grow with people and days. Lost production and overtime come on top, so the bill is bigger than the hours alone.',
          ],
          simpler: [
            'Think of volunteers putting up a party tent: more people and more days mean more hours. What they could have done elsewhere is left undone and counts too.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'sponsor',
          title: 'The role of owner and sponsor',
          teach: [
            'Who frees up the people? The owner of the area, usually the production manager. The sponsor opens the event, protects the week (no phone calls to the team) and attends the close-out report-out to hear what the team found and proposed. The sponsor decides as much as possible on the spot. Without that role the close-out becomes an explanation with no consequences.',
          ],
          why: [
            'Only the owner of the area can free up people and time. And a proposal that gets a decision at once gets carried out; a proposal sent to a later meeting cools down.',
          ],
          simpler: [
            'Think of a building project: the landowner makes the site available, the client gives the start signal and keeps the building week calm, and the site manager decides on the spot what changes.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'follow',
          title: 'The follow-up list',
          teach: [
            'The follow-up list makes or breaks the event: every action with an owner and a date, a quarter of an hour together every week for the first 30 days. One person owns the list afterwards. No owner, and the improvements stay on the shelf and the department learns that events are a lot of effort without results.',
          ],
          why: [
            'After the event everyone falls back into normal work. An action with an owner and a date is then on someone’s list, and the short weekly meeting keeps it visible.',
          ],
          simpler: [
            'Think of a new gym: after the first enthusiastic week the resolution fades. With a fixed training partner and a weekly schedule you keep going, because someone counts on you.',
          ],
          example: {
            kind: 'faded',
            text: 'The production manager of a manufacturer wants “a kaizen week next month” on a line where seven people work. The line leader is willing to take part, but has hardly any time for the improvements afterwards and the manager says: “The team will arrange that itself.” The line is running at full capacity and the shift leader fears for the delivery.',
            ask: 'What do you agree about the follow-up before the event takes place? What does it cost and who pays for it?',
            reveal: 'First an owner with mandate and time, for example the line leader with two hours a week for 30 days, and one problem in one number (the changeover time). The follow-up list goes to one person, with an owner and a date per action. Costs: 7 people × 4 days × 8 hours = 224 person-hours, plus production that is lost in those days; agree who pays for that and which delivery they bring forward first.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'no',
          title: 'When not to hold an event',
          teach: [
            'When no event? When there is no owner afterwards, when the problem needs measurements over months (rare failures, variation) or when the area is about to reorganise. Choose daily kaizen or a smaller event instead.',
          ],
          why: [
            'An event lasts a few days, so it only sees what happens in those days. Without an owner, with a problem that needs months of measurements, or in an area that is changing, the result disappears or does not fit.',
          ],
          simpler: [
            'Think of making a weather report after one rainy afternoon. An afternoon does not show the climate. An event of a few days also sees only a small piece of a problem that runs for months.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'inspection',
          title: 'The directors’ gemba walk',
          teach: [
            'The gemba walk of directors is also a trap: it easily becomes an inspection tour where people tidy up and fall silent. Agree the walk is for learning, walk with the line leader, ask questions instead of judging, give no orders on the spot except for safety and tell people afterwards what you learned.',
          ],
          why: [
            'People watch what a visit from management can mean for them. If the walk looks like a check, they show only the tidy parts and say nothing. Questions instead of judgments show that learning is the goal.',
          ],
          simpler: [
            'Think of a school inspector who walks into the classroom unannounced. The teacher makes an extra effort and shows only the good lesson. A parent who asks with interest how the lesson goes hears much more.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'What you hear in projects: “The event was great, but nothing happened afterwards.”',
      recall: [
        {
          q: 'The sponsor asks what a kaizen event costs in people’s time: 8 participants, 3 days, 8 hours a day. How many person-hours is that, still without lost production?',
          number: 192,
          tolerance: 1,
          unit: 'hours',
          hint: 'Multiply the number of people by the number of days and the hours per day.',
          why: '8 × 3 × 8 = 192 person-hours.',
        },
        {
          q: 'The sponsor of a four-day kaizen event asks what the sponsor has to do personally. What do you say?',
          options: [
            'Open the event, protect the week and decide as much as possible at the close-out',
            'Lead the event personally, so the sponsor’s authority gives the whole team more speed',
            'Stay out of it and read the report afterwards, to leave the team free to work',
            'Ask for a daily progress report, so management stays informed of the week',
          ],
          answer: 'Open the event, protect the week and decide as much as possible at the close-out',
          why: 'The sponsor gives the mandate: opens, protects the week and decides at the close-out report-out. Without that role the close-out becomes an explanation without consequences; leading it personally or checking daily breaks the team’s room.',
        },
        {
          q: 'A manager wants an event in a department that reorganises in two months, and nobody wants to take on the follow-up. What do you do?',
          options: [
            'Let the event go ahead and arrange the follow-up on the last day',
            'Postpone the event a quarter and then hold it with the same set-up',
            'Say no and offer daily kaizen or a smaller event',
            'Hold the event with an external facilitator who keeps track of the follow-up',
          ],
          answer: 'Say no and offer daily kaizen or a smaller event',
          why: 'Without an owner afterwards or in an area that is about to change, the follow-up list stays on the shelf. Then you say no to the event and choose daily kaizen or a smaller event; a facilitator is not an owner.',
        },
        {
          q: 'Two directors walk a gemba walk through the factory on Monday. The shift leader says the floor suddenly looked spotless and nobody said anything. What should the walk have agreed?',
          options: [
            'That the directors give instructions on the spot, so the walk produces something',
            'That the walk is for learning, with questions instead of judgements',
            'That the floor is tidied beforehand, so the visit does not distract',
            'That the walk is limited to the line leaders so as not to disturb the rest',
          ],
          answer: 'That the walk is for learning, with questions instead of judgements',
          why: 'A directors’ gemba walk quickly becomes an inspection tour in which people tidy up and fall silent. Agree: the walk is for learning, walk with the line leader, ask questions instead of judging and give no instructions on the spot except for safety.',
        },
        {
          q: 'Match each role in a kaizen event with what that person does around the event.',
          kind: 'match',
          pairs: [
            [
              'Owner of the area',
              'Frees up the people',
            ],
            [
              'Sponsor at the opening',
              'Opens the event and protects the week',
            ],
            [
              'Sponsor at the close-out',
              'Hears the proposals and decides as much as possible on the spot',
            ],
          ],
          why: 'The owner frees up, the sponsor opens and protects, and the sponsor decides at the close-out. That gives the team room and mandate.',
        },
        {
          q: 'Which things belong to a good follow-up list after a kaizen event? Select all that apply.',
          kind: 'all',
          options: [
            'An owner and a date are fixed per action',
            'One person owns the list afterwards',
            'The sponsor works out the actions personally in the week after the event',
            'For the first 30 days the team meets briefly once a week',
            'The list is kept for the evaluation at the end of the year',
          ],
          answers: [
            'An owner and a date are fixed per action',
            'One person owns the list afterwards',
            'For the first 30 days the team meets briefly once a week',
          ],
          why: 'An owner and a date per action, one owner of the list and a fixed weekly moment keep the list alive. A yearly evaluation comes too late.',
        },
      ],
      practice: [
        {
          q: 'A department wants to hold an event for a failure that occurs twice a year. What do you say about that?',
          options: [
            'Fine, an event of one week also solves rare failures',
            'Do it, but plan it in the week in which the failure usually occurs',
            'Do it, but skip the follow-up list to save time',
            'An event fits badly: this problem needs measurements over months',
          ],
          answer: 'An event fits badly: this problem needs measurements over months',
          why: 'An event only sees what happens in a few days. A rare failure needs measurements over months, so you choose another approach.',
        },
      ],
      situation: {
        scene: 'A director at a grid operator wants “a kaizen week” at a planning department. He shows you the date for next month and says he will come and look on the first day himself. The team lead has not yet been consulted.',
        ask: 'What do you say?',
        model: '“Thank you for the initiative. Before we fix the date, I want to talk to the team lead: who takes over the improvements, who frees up the team and where does the work go then? If you come on the first day, it is best that you open and say what you want to learn, and come back on the last day to hear what the team found.”',
        rubric: [
          'Thanks them for the initiative',
          'Asks about the owner and freeing up people',
          'Gives the director a useful role',
        ],
        pushback: {
          lines: [
            '“I have no time to arrange all that. You arrange it.”',
            '“It is about the results. They will work out the rest themselves.”',
          ],
          model: '“I will arrange the preparation, but two things only you can do: free up the team lead and decide who does the follow-up. That costs you a quarter of an hour. If that is missing, you get a week of enthusiasm and then nothing. Shall we plan that quarter of an hour this week?”',
          rubric: [
            'Takes the preparation on',
            'Makes clear what only the director can do',
            'Proposes a short moment this week',
          ],
        },
      },
      sayIt: 'Explain in 60 seconds what a kaizen event costs, what you agree beforehand and when you say no.',
      terms: [
        {
          term: 'Commissioning an event',
          def: 'The decision to have a kaizen event take place: costs, who frees people up and who follows up.',
        },
        {
          term: 'Close-out report-out',
          def: 'The presentation at the end of the event in which the team shows what it found and proposes, and the sponsor decides.',
        },
        {
          term: 'Follow-up list',
          def: 'The actions left open after the event, each with an owner and a date, kept by one person.',
        },
        {
          term: 'Inspection tour',
          def: 'A round of the floor in which people feel judged, tidy up and fall silent, instead of telling.',
        },
      ],
    },
  ],
};
