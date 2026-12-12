// speak.voice (EN): How you say it: your voice as an instrument. Topics Pace and the pause and Pitch and melody, 4 levels as micro lessons.
// Written as T(nl, en) pairs and spelled out here; the Speaking modules pilot (docs/superpowers/specs/2026-12-10-speaking-modules-design.md).
export default {
  lessons: [
    {
      id: 'speak.voice.pace',
      gist: 'Pace is how much you say per second, and a pause gives the listener time to follow you.',
      title: 'What pace is',
      pre: [
        {
          q: 'You give your team a short update and want it to stick. What do you think helps the listener most?',
          options: [
            'Going quiet for a moment at the key point',
            'Talking faster to keep it short',
            'Repeating the whole story at the same pace',
            'Talking softer so they listen harder',
          ],
          answer: 'Going quiet for a moment at the key point',
          why: 'A short silence gives the key point room and the listener time to take it in. Talking faster does the opposite.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Pace in words and syllables',
          teach: [
            'Pace is how much you say per unit of time. You can count words per minute, but Dutch words are often long, so syllables per second are fairer. Count the pauses in and it is the speaking rate. Leave the pauses out and you measure the articulation rate: how fast you talk while you are talking.\n\nThere is no norm you have to meet. You compare yourself with yourself: first your own baseline, then every new take.',
          ],
          ask: ['r0'],
        },
        {
          id: 'nerves',
          title: 'Why nerves speed you up',
          teach: [
            'Under stress your body goes on alert. You breathe higher and shorter and you talk faster, often without noticing. You want it over with.\n\nFor the listener that is tiring. He cannot keep up and easily reads a hurried pace as doubt. That you do not hear it yourself is normal: that is why we record and look back.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pause',
          title: 'What a pause does',
          teach: [
            'A pause is a silence of a quarter of a second or longer. It does three things. The listener gets time to take in what you just said. What comes before and after the pause stands out. And you can breathe and think.\n\nTo a speaker a pause of a second feels long, to the listener it is usually shorter. You do not have to fill it: just being quiet for a moment is enough.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'measure',
          title: 'Measure your pace',
          teach: [
            'Now you read a fixed text aloud at your own pace: “The North Wind and the Sun”. It is the standard text phoneticians use, so recordings of different people and different days can be compared.\n\nAfterwards the app shows your pauses, the length of your phrases and your syllables per second. This is not a test. It is your baseline, the starting point every later take is set against.',
          ],
          voice: {
            kind: 'read',
            text: 'The North Wind and the Sun were disputing which was the stronger, when a traveller came along wrapped in a warm cloak. They agreed that the one who first succeeded in making the traveller take his cloak off should be considered stronger than the other. Then the North Wind blew as hard as he could, but the more he blew the more closely did the traveller fold his cloak around him; and at last the North Wind gave up the attempt. Then the Sun shone out warmly, and immediately the traveller took off his cloak. And so the North Wind was obliged to confess that the Sun was the stronger of the two.',
            seconds: 75,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'heardBack'],
            compare: 'none',
            baseline: true,
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Sanne reads the text aloud and sees her picture. The pause strip has four blocks, mostly at the ends of sentences, and her longest stretch without a pause lasts nine seconds. She listens back and hears that she hardly has breath halfway through a sentence. She writes down: “My long stretch is my breath, not my pace.” A week later she reads the same text again. The question is not whether her number is good, but whether the longest stretch has become shorter.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “I thought I was talking calmly, until I heard myself played back.”',
      recall: [
        {
          q: 'Match each term with what it means.',
          kind: 'match',
          pairs: [
            ['Speaking rate', 'Syllables per second, pauses counted in'],
            ['Articulation rate', 'Syllables per second without the pauses'],
            [
              'Pause',
              'A silence of a quarter of a second or longer',
            ],
            ['Baseline', 'Your own first take, to compare with'],
          ],
          why: 'The speaking rate counts the pauses, the articulation rate does not. The baseline is your own starting point, not a norm from outside.',
        },
        {
          q: 'What do nerves usually do to your pace, and do you notice it yourself?',
          options: [
            'You talk faster and often do not notice',
            'You talk slower and notice at once',
            'Your pace stays the same, your tone changes',
            'You talk more evenly than usual',
          ],
          answer: 'You talk faster and often do not notice',
          why: 'Stress speeds up breath and speech, and you hear your own pace poorly. A recording makes it visible.',
        },
        {
          q: 'What does a short pause do for the listener? Pick every correct answer.',
          kind: 'all',
          options: [
            'He gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'He immediately thinks you lost the thread',
            'He can keep up with you better',
          ],
          answers: [
            'He gets time to take in what you said',
            'What comes before or after the pause stands out more',
            'He can keep up with you better',
          ],
          why: 'A pause gives the listener time and lets the important part stand out. A short silence usually reads as calm, not as losing the thread.',
        },
        {
          q: 'Put the steps of your pace measurement in the right order.',
          kind: 'order',
          items: [
            'Read the fixed text aloud at your own pace',
            'Look at your pauses and syllables per second',
            'Listen to your recording',
            'Keep it as your baseline for later',
          ],
          why: 'Record first, then look, then listen, and only then keep it as the point later takes are compared with.',
        },
        {
          q: 'You see your picture and your number is higher than a colleague’s. What is the best next step?',
          kind: 'best',
          options: [
            'Listening back and looking at what changes for you',
            'Talking as slowly as your colleague',
            'Leaving the recording and doing nothing',
            'Stopping recording until your pace is lower',
          ],
          answer: 'Listening back and looking at what changes for you',
          close: 'Talking as slowly as your colleague',
          why: 'Phones, rooms and voices differ: someone else’s number is not a target. You compare with your own earlier take.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'A pause gives the listener time to ___.',
          accept: ['process'],
          choices: ['process', 'leave', 'forget', 'speed up'],
          why: 'The listener still has to process your sentence while you have moved on.',
        },
      ],
      situation: {
        scene: 'You have just become team captain and you give your first team update. Afterwards a colleague kindly says he could not quite keep up with you.',
        ask: 'What do you say, and what will you do differently with your pace next time?',
        model: 'Thanks for telling me. I notice I speed up when I am nervous. Next time I will stop for a moment after each point, and after the third point I will ask whether it is easy to follow.',
        rubric: [
          'You thank him without defending yourself',
          'You name a cause without drama',
          'You name one concrete change, such as a pause after each point',
        ],
      },
      sayIt: 'In half a minute, say what pace is and why a pause helps the listener, as if you were explaining it to a colleague.',
      terms: [
        {
          term: 'speaking rate',
          def: 'How many syllables you say per second, pauses counted in.',
        },
        {
          term: 'articulation rate',
          def: 'How many syllables you say per second while you are talking, without the pauses.',
        },
        {
          term: 'baseline',
          def: 'Your own first recording of a fixed text, which you compare later takes with.',
        },
      ],
    },
    {
      id: 'speak.voice.pause',
      gist: 'Replace your filler with a silence, and put that silence before and after the point the listener must remember.',
      title: 'A pause instead of um',
      pre: [
        {
          q: 'You often say “um” when you think. What does a listener hear when you simply stay quiet at that spot?',
          options: ['Someone who sounds calm and sure in the silence', 'Someone who lost the thread in the silence', 'Someone who is bored by the silence', 'Someone who has nothing to say in the silence'],
          answer: 'Someone who sounds calm and sure in the silence',
          why: 'A short silence usually reads as calm and control. A filler sounds like searching.',
        },
      ],
      parts: [
        {
          id: 'swap',
          title: 'The pause replaces the filler',
          teach: [
            'A filler is a sound that occupies the silence: “um”, “uh”, “so”, “you know”. You use it to keep your turn while you think.\n\nYou also keep your turn with your mouth closed. Finish your phrase, close your mouth, breathe in calmly through your nose and then start the next stretch. At first it feels long. To the listener it sounds calm and sure.',
          ],
          ask: ['r0'],
        },
        {
          id: 'keypoint',
          title: 'Pauses around your key point',
          teach: [
            'Your key point is the sentence the listener must remember afterwards: the date, the decision, the request. Put a pause before it and a pause after it.\n\nThe silence before it signals that something important is coming. The silence after gives it time to land. That is how you show what counts without talking louder. In the text that follows, each silence is a bar: hold it for a count.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Reading with pause bars',
          teach: [
            'Read the text aloud. At each bar you hold for a count, with your mouth closed. Between the bars, talk at a calm pace.\n\nThe point is not to get everything right. Afterwards you look at your picture: is there a pause where a bar stood? Then you are practising exactly that.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning. | Three points today. | One: the line was down for two hours yesterday. | The cause has been found, | and it can be fixed. | Two: the new operator starts on Monday. | Three, and this is the most important one: | we are missing a part for the next batch. | I need your help with that.',
            seconds: 60,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'free',
          title: 'Half a minute with pauses',
          teach: [
            'Now without a text. In half a minute, tell us what you are working on this week, and let a silence fall before the one thing you want them to remember. Say it calmly enough that you can breathe between phrases.\n\nIs there an “um” in it? That is not a mistake. Listen back for where it was and try to replace it with silence in the next take.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['pauseAtKey', 'fewFillers'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Before and after',
          example: {
            kind: 'worked',
            text: 'Daan records his weekly update and sees two pauses, both at the end of a sentence. He listens back and hears “um” right before his most important point: that the delivery is on Friday. In the second take he finishes his sentence, closes his mouth, counts one and then says “The delivery is on Friday”. His picture now has a pause directly before that point and one directly after it. There are no more of them than before, but they sit where it counts. When he listens back, he hears the difference in the key point itself.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “As soon as you go quiet for a moment, I know it is about to matter.”',
      recall: [
        {
          q: 'Put the steps in the right order to replace an “um” with a pause.',
          kind: 'order',
          items: ['Finish your phrase', 'Close your mouth', 'Breathe in calmly through your nose', 'Start the next phrase'],
          why: 'Finish first, then the silence itself, with a breath, and only then carry on. That is how you keep your turn without a sound.',
        },
        {
          q: 'You want your team to remember that the delivery is on Friday. What is the best way to say it?',
          kind: 'best',
          options: [
            'Going quiet, then saying “the delivery is on Friday” and going quiet again',
            'Saying the sentence louder and carrying on straight away',
            'Dropping it between two other sentences',
            'Saying “um, the delivery is um Friday”, to sound careful',
          ],
          answer: 'Going quiet, then saying “the delivery is on Friday” and going quiet again',
          close: 'Saying the sentence louder and carrying on straight away',
          why: 'A silence before and after sets the key point apart. Talking louder helps a little, but without room afterwards it does not stick.',
        },
        {
          q: 'Match what you see or hear with what it means in the practice text.',
          kind: 'match',
          pairs: [
            ['A bar in the text', 'Hold here for a count'],
            ['An “um”', 'A filler you replace with silence'],
            ['The key point', 'The sentence they must remember'],
            ['A breath silence', 'Quiet to breathe in calmly'],
          ],
          why: 'The bar is your sign to be quiet. You replace the filler, you frame the key point, and you use the breath silence to stay calm.',
        },
        {
          q: 'What is a good replacement for “um” at the spot where you think?',
          options: [
            'Mouth closed and breathing calmly through your nose',
            'Another filler word, such as “so”',
            'Talking faster until you know it',
            'Saying the previous sentence once more',
          ],
          answer: 'Mouth closed and breathing calmly through your nose',
          why: 'A silence keeps your turn without a sound. Another filler word is still a filler.',
        },
        {
          q: 'Daan’s second take has no more pauses than the first, but sounds better. What is the best explanation here?',
          kind: 'best',
          options: ['The pauses now sit at his key point', 'He now talks much slower than before', 'His microphone was closer to his mouth', 'His second take was shorter than the first'],
          answer: 'The pauses now sit at his key point',
          close: 'He now talks much slower than before',
          why: 'What matters is where the pauses sit, not how many there are. They now sit before and after what he wants them to remember.',
        },
      ],
      practice: [
        {
          q: 'Where does a pause fit well? Pick every correct answer.',
          kind: 'all',
          options: ['Right before your key point', 'In the middle of a word', 'Between single words of a sentence', 'Directly after your key point'],
          answers: ['Right before your key point', 'Directly after your key point'],
          why: 'A pause sets the key point apart, and you place it at the ends of phrases. In the middle of a word or between single words it breaks the sentence.',
        },
      ],
      situation: {
        scene: 'You give the weekly update to your team. The most important point: a part only arrives on Friday, so the start of the new batch slips a day.',
        ask: 'Say the key point so that it sticks, with a pause before and after.',
        model: 'Now the most important thing. | The part only arrives on Friday. | So the start of the batch slips a day. | Whoever will be affected tomorrow, let me know now.',
        rubric: [
          'You put a silence right before the key point',
          'You put a silence right after the key point',
          'You do not fill that silence with “um” or “so”',
        ],
      },
      sayIt: 'In half a minute, say what you will do this week, with a clear silence before the point you want them to remember.',
      terms: [
        {
          term: 'filler',
          def: 'A sound or little word such as “um” that occupies the silence while you think.',
        },
        {
          term: 'key point',
          def: 'The sentence the listener must remember afterwards.',
        },
      ],
    },
    {
      id: 'speak.voice.chunk',
      gist: 'Speak in thought groups, slower on what counts and brisker through the context, and wait after a question.',
      title: 'Varying your pace',
      pre: [
        {
          q: 'Your update has context, a decision you need and a question for the team. Which part do you say the slowest?',
          options: ['The decision you need', 'The context', 'The question for the team', 'The same pace throughout'],
          answer: 'The decision you need',
          why: 'The decision is what they must know afterwards. You say what counts slower, the context can go brisker.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Thought groups',
          teach: [
            'A thought group is a stretch of three to seven words that carries one thought, with a small silence or a breath after it. Listeners follow groups, not single words.\n\nSo split a long sentence on its thoughts: “Yesterday we stopped the line, | because the sensor drifted, | and that cost two hours.” It is the same words, but after each group the listener can catch up.',
          ],
          ask: ['r0'],
        },
        {
          id: 'vary',
          title: 'Slow for what counts, brisk context',
          teach: [
            'Vary your pace on purpose. Context and familiar things can go briskly: what happened, who was there. The number, the decision and the request you say more slowly, with a short silence before it.\n\nSlower is not dragging. You give the vowels a little more time and let the silence do the work. If you say everything slowly, everything sounds equally important, and then nothing stands out.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wait',
          title: 'Waiting after a question',
          teach: [
            'When you are asked a question, count two in your head before you answer. That is wait time: you give yourself room to choose what you say. It sounds considered, not slow.\n\nWhen you ask the team a question, wait a good two to three seconds before you rescue yourself with an example or reword the question. People have to think. In Dutch that silence quickly feels awkward, so you will feel the urge to fill it. Hold on.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'standup',
          title: 'A stand-up, one slow key sentence',
          teach: [
            'Read the update aloud. Between the bars you talk briskly, in short groups. The bold sentence you say more slowly, with a silence before and after.\n\nThen look at your picture. Is the bold sentence slower than the rest? What matters is the difference within your own take, not a number you have to reach.',
          ],
          voice: {
            kind: 'read',
            text: 'Yesterday the line was running again. | The sensor has been replaced and tested. | Today we start the new batch. | **But note: | we check the first sixty pieces by hand.** | After that we switch back to the normal check. | You can ask questions afterwards.',
            seconds: 60,
            measure: ['pace', 'pauses', 'phrases'],
            check: ['slowKey', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Worked example, half filled in',
          example: {
            kind: 'faded',
            text: 'You have two minutes in the management meeting. You open with the context, last week’s breakdown, at a brisk pace. Then you get to what you need: an extra four-hour shift for two weeks. In your recording you notice that you go as fast on that request as on the context.',
            ask: 'What do you change about your pace, and what do you do right after your request?',
            reveal: 'You put the request in a group of its own, slower and with a silence before it: “I am asking for an extra shift | of four hours | for two weeks.” Then you wait two to three seconds and say nothing. That silence lets the management team weigh the request. If you start explaining or softening straight away, you make your own request smaller. The context stays brisk.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “It was not the long sentence that made it hard, but that I had no breath points.”',
      recall: [
        {
          q: 'You say: “Yesterday we stopped the line because the sensor drifted and that cost two hours.” Where do you put a small silence? Pick every correct spot.',
          kind: 'all',
          options: ['Between “the” and “line”', 'After “yesterday we stopped the line”', 'After “because the sensor drifted”', 'In the middle of the word “sensor”'],
          answers: ['After “yesterday we stopped the line”', 'After “because the sensor drifted”'],
          why: 'A thought group ends where a thought is complete. Between an article and its word, or in the middle of a word, you break the thought.',
        },
        {
          q: 'You give an update with a decision you need. How do you best spread your pace over the update?',
          kind: 'best',
          options: [
            'Brisker through the context and slower, with silence, on the decision',
            'Calm and even throughout, so nothing goes too fast',
            'Brisk on the decision, so it does not drag',
            'Slower through the context, so they can follow',
          ],
          answer: 'Brisker through the context and slower, with silence, on the decision',
          close: 'Calm and even throughout, so nothing goes too fast',
          why: 'A difference in pace shows what counts. Even and calm throughout beats hurried, but then the decision does not stand out.',
        },
        {
          q: 'A colleague asks in the meeting how long the changeover will take. What do you do first, before you answer?',
          options: [
            'Stay quiet for a count of two and then answer',
            'Start straight away, to sound sure',
            'Repeat the question without adding anything',
            'First say that it is a good question',
          ],
          answer: 'Stay quiet for a count of two and then answer',
          why: 'With wait time you choose what you say, and it sounds considered. A stock phrase like “good question” buys time, but only fills the silence.',
        },
        {
          q: 'Match the part of your update with the pace that suits it.',
          kind: 'match',
          pairs: [
            ['Yesterday’s context', 'Brisk, in short groups'],
            ['The decision you need', 'Slower, with silence before it'],
            [
              'A question for the team',
              'Followed by waiting two to three seconds',
            ],
            ['A number or a date', 'Calm and clear, with a pause after it'],
          ],
          why: 'Context without risk can go briskly. What they must remember or answer gets time.',
        },
        {
          q: 'In the example the request went as fast as the context. What is the best adjustment?',
          kind: 'best',
          options: [
            'Say the request slower, with silence before and after it',
            'Say everything slower, including the context',
            'Repeat the request to stress it',
            'Leave out the context, so the request gets shorter',
          ],
          answer: 'Say the request slower, with silence before and after it',
          close: 'Say everything slower, including the context',
          why: 'The difference in pace makes the request stand out. Everything slower dampens that difference, and repeating costs time without the silence working.',
        },
      ],
      practice: [
        {
          q: 'You ask the team: “Who sees a risk?” and nobody reacts straight away. What do you do best?',
          options: [
            'Stay quiet for three seconds and look around calmly',
            'Reword the question straight away',
            'Name a risk yourself to get things started',
            'Move on to the next point',
          ],
          answer: 'Stay quiet for three seconds and look around calmly',
          why: 'People need time to think. If you fill the silence straight away, you never get their answer.',
        },
      ],
      situation: {
        scene: 'You are in the management meeting and must request an extra shift for two weeks. You have four minutes. A colleague is looking at his phone.',
        ask: 'Say your request, with your pace and your silences used on purpose.',
        model: 'Last week the line was down for three days. | That is fixed, and we will catch up on the backlog. | So I am asking for one thing. | An extra shift of four hours, | for two weeks. | I need that decision today.',
        rubric: [
          'The context goes briskly, in short groups',
          'The request comes slower and with silence before it',
          'After the request you wait without explaining',
        ],
      },
      sayIt: 'In a minute, say a short update in which one sentence clearly comes slower and with silence, and after which you wait a moment.',
      terms: [
        {
          term: 'thought group',
          def: 'A stretch of three to seven words that carries one thought, with a small silence after it.',
        },
        {
          term: 'wait time',
          def: 'The silence of two to three seconds in which you or the other person thinks before answering.',
        },
      ],
    },
    {
      id: 'speak.voice.silence',
      gist: 'Silence is a choice: after a hard question or a proposal it gives weight, and you tune it to who is listening.',
      title: 'Silence as an instrument',
      pre: [
        {
          q: 'A director unexpectedly asks you about the cause of a breakdown in a meeting. How fast do you answer?',
          options: [
            'After a short moment to think, even if it feels long',
            'Within a second, or you seem unsure',
            'After about half a minute',
            'As fast as possible, to keep the mood good',
          ],
          answer: 'After a short moment to think, even if it feels long',
          why: 'Two counts of silence feel long to you but sound considered to others. An answer that comes too fast is more often imprecise.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Silence after question or proposal',
          teach: [
            'A hard question puts you under pressure to answer at once. If you stay quiet for two counts, you sound considered and you set the pace of the conversation. After a proposal of yours something similar holds: say it and stop. If you fill the silence straight away by repeating or softening, you make your own proposal smaller.\n\nDo weigh it. Under time pressure, in a crisis, or with people who read silence as disapproval, you keep it short or you name it: “I am thinking for a moment.”',
          ],
          ask: ['r0'],
        },
        {
          id: 'online',
          title: 'Pace for non-native listeners and online',
          teach: [
            'Someone listening in a second language needs more time for each group. Talk a little slower, in shorter thought groups, and let your pauses last a little longer. Use few proverbs or jokes that lean on language.\n\nIn a video call there is delay and you see few reactions. Wait a little longer after a question, so you do not talk over each other, and ask now and then: “Is this easy to follow?” That is not weakness, but craft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Your pace profile',
          teach: [
            'Your pace profile is what your takes show over the weeks: your syllables per second, the number of pauses per minute and the length of your phrases. It differs by day, by nerves and by room.\n\nThat is why you only compare with yourself, preferably with the same text. Do not look at one number but at what keeps recurring, and choose one habit to keep: for example two counts of silence before a hard answer.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Answer with two counts of silence',
          teach: [
            'Suppose someone asks sharply: “Why is the delivery a day late?” You count two in your head, with your mouth closed. Then you answer in short groups, with the cause before the apology.\n\nRecord your answer, without a text, and look at the pause at the beginning. Is there silence before your first word? If so, you have done what this exercise asks.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['twoCounts', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'announce',
          title: 'Example: the captain announces a change',
          example: {
            kind: 'faded',
            text: 'You announce to your team that the break times shift from Monday. You are nervous and start straight away with the reason, in one breath. After your last sentence someone says sharply: “And who decides that?”',
            ask: 'How do you use silence and pace, in the announcement and with that question?',
            reveal: 'You open with one key sentence and let silence follow: “From Monday the break times shift.” Then the reason in brisk groups, and the new time slower. With the question you stay quiet for two counts and you do not defend yourself. You say: “I decide that together with planning, and I am happy to explain why.” If the silence gets too long for the room, you name it. For people who read silence as disapproval, you keep it shorter than for a colleague you know.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What experienced speakers say: “The silence after your proposal is the hardest part, and the part that does the most work.”',
      recall: [
        {
          q: 'A colleague asks sharply in the management meeting why your project is delayed. What is your best first response?',
          kind: 'best',
          options: [
            'Stay quiet for two counts and then answer calmly',
            'Answer at once, so you sound sure',
            'First say what is going well',
            'Bounce the question back to the one asking',
          ],
          answer: 'Stay quiet for two counts and then answer calmly',
          close: 'Answer at once, so you sound sure',
          why: 'A short silence gives you room to choose and sounds considered. Answering at once seems sure, but raises the chance of a hurried answer.',
        },
        {
          q: 'You talk to an international team in a video call. What helps? Pick every correct answer.',
          kind: 'all',
          options: ['Talk a little slower, in short thought groups', 'Wait a little longer after a question', 'Talk faster, because the connection costs time', 'Ask whether it is easy to follow', 'Use sayings and jokes to keep it lively'],
          answers: ['Talk a little slower, in short thought groups', 'Wait a little longer after a question', 'Ask whether it is easy to follow'],
          why: 'Listeners in a second language and delay ask for more time per group. Talking faster and language jokes make it harder.',
        },
        {
          q: 'Put in the right order how you use your pace profile.',
          kind: 'order',
          items: [
            'Record a baseline with the fixed text',
            'Record the same text again after a few weeks',
            'Look at what changed for you',
            'Choose one habit to keep',
          ],
          why: 'You only compare with your own baseline, with the same text, and end with one habit rather than a pile of numbers.',
        },
        {
          q: 'Match the choice with what it usually does.',
          kind: 'match',
          pairs: [
            [
              'Two counts of silence before your answer',
              'You sound considered rather than hurried',
            ],
            ['Making a proposal and stopping', 'The other person gets room to react'],
            [
              'Naming a silence: “I am thinking for a moment”',
              'A long silence feels calm rather than awkward',
            ],
            [
              'A long silence under time pressure',
              'Can raise the pressure, so keep it short',
            ],
          ],
          why: 'Silence works when you choose it and tune it. Under time pressure it becomes a source of pressure itself.',
        },
        {
          q: 'In the example someone asks sharply who makes the decision. What is the captain’s best reaction?',
          kind: 'best',
          options: [
            'Stay quiet for two counts and then calmly say who decides and why',
            'Explain at once why planning left no other choice',
            'Say you do not know yet and will come back to the decision',
            'Quietly ignore the question and carry on with the schedule',
          ],
          answer: 'Stay quiet for two counts and then calmly say who decides and why',
          close: 'Explain at once why planning left no other choice',
          why: 'The silence shows that you take the question seriously and do not get defensive. A quick defence sounds like guilt, ignoring it costs trust.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'After a proposal of yours you let the ___ do the work.',
          accept: ['silence'],
          choices: ['silence', 'planning', 'appendix', 'deadline'],
          why: 'Whoever stops after his proposal gives the other room and the proposal weight.',
        },
      ],
      situation: {
        scene: 'In the management meeting you propose extending the night shift for one week. The director looks at you and says nothing. You feel the urge to soften your proposal.',
        ask: 'What do you do with that silence, and what do you say afterwards?',
        model: 'I wait. After three seconds I say: “I can see you are thinking about it. What do you need to decide?”',
        rubric: [
          'You do not fill the silence with a softening',
          'You keep it short enough not to get awkward',
          'Afterwards you open the conversation with a question',
        ],
      },
      sayIt: 'In a minute, say a proposal for your team, then stay quiet for two to three seconds and ask what they think.',
      terms: [
        {
          term: 'pace profile',
          def: 'What your takes show over the weeks about your pace, your pauses and your phrases.',
        },
        {
          term: 'craft',
          def: 'A choice you make on purpose and tune to the listener, rather than a habit.',
        },
      ],
    },
    {
      id: 'speak.voice.pitch',
      gist: 'Pitch is how high or low your voice sounds, and melody is how that pitch moves while you talk.',
      title: 'What pitch is',
      pre: [
        {
          q: 'Two colleagues read out the same update. One stays on one note, the other moves up and down. Whose update do you think sticks best?',
          options: ['The colleague whose voice moves', 'The colleague who stays on one note, because that sounds calm', 'The colleague with the highest voice', 'The colleague who speaks the softest'],
          answer: 'The colleague whose voice moves',
          why: 'Movement in your voice shows what matters. A voice on one note gives the listener nothing to hold on to.',
        },
      ],
      parts: [
        {
          id: 'melody',
          title: 'High, low and melody',
          teach: [
            'Pitch is how high or low your voice sounds. Melody is how that pitch moves up and down while you talk.\n\nYou always talk with a melody, even if you do not notice it. It tells the listener what is new, what matters and whether you have finished your sentence.',
          ],
          why: [
            'A higher pitch comes from vocal folds that vibrate faster. While you talk you keep tightening and relaxing them a little, and that is how the melody arises.',
          ],
          ask: ['r0'],
        },
        {
          id: 'comfort',
          title: 'Your comfortable pitch',
          teach: [
            'Your comfortable pitch is where your voice works without effort. You find it with a soft “mm-hm”, the way you nod in agreement. Hold the last “mm” for a few seconds, relaxed, on the note that comes by itself.\n\nThere is no right note. A low voice is not better than a high one. It is your own starting point, which you come back to later. Here the app only measures how long you hold it; you judge the note yourself, with your ears.',
          ],
          why: [
            'On your own note your vocal folds and throat do not have to tighten or stretch. That is why your voice sounds relaxed there and talking costs the least effort.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['pitch', 'phonation'],
            check: ['steadyTone', 'heardBack'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'flat',
          title: 'Flat or lively',
          teach: [
            'A flat voice stays almost on one note. It sounds calm, but the listener cannot hear what matters and drifts off sooner. A lively voice moves: higher on what is new or important, lower on what is finished.\n\nLively is not overdone. When you tell a friend something, your voice moves by itself. In front of a group we often do not dare, and we start reading aloud.',
          ],
          why: [
            'Your brain pays most attention to what changes. A voice on one note gives it nothing to notice, while a jump in pitch pulls attention to that word.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'siren',
          title: 'Siren on “oo”',
          teach: [
            'Say a soft “oo”, like a siren. Start on your lowest comfortable note, glide slowly up to your highest without squeezing, and glide back down. It is about a smooth line, not about how high you get.\n\nThe app shows how many semitones your voice moved: your range. That number is only for comparing with yourself later. If it hurts or you get hoarse, stop.',
          ],
          why: [
            'A gliding line passes through every note your voice can make. So you see where your range starts and ends, without words or stress distracting you.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['steadyTone', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Listen back',
          example: {
            kind: 'worked',
            text: 'Karim does the siren and sees that his voice moved about twelve semitones. He listens back and hears that the line wobbles at the top, because that is where he squeezes. Then he reads a sentence from his update and sees a much smaller number: three semitones. He writes down: “My voice can do much more than I use.” He does not want to speak higher or lower, but to move a bit more on the word that matters.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What speakers say: “I thought I was lively, until I saw how little my voice moved.”',
      recall: [
        {
          q: 'Match each term to what it means.',
          kind: 'match',
          pairs: [
            ['Pitch', 'How high or low your voice sounds'],
            ['Melody', 'How your pitch moves up and down while you talk'],
            ['What melody tells', 'What is new or important and whether your sentence is finished'],
          ],
          why: 'Pitch is the height at one moment, melody is the movement in it. That movement tells the listener what matters and whether you are done.',
        },
        {
          q: 'What is your comfortable pitch?',
          options: [
            'The note where your voice works without effort',
            'The highest note you can reach',
            'The note of the people around you',
            'The lowest note you can reach',
          ],
          answer: 'The note where your voice works without effort',
          why: 'What matters is what works relaxed for you, not high or low. That note is your starting point.',
        },
        {
          q: 'Your update sounds flat. What is the best first step?',
          kind: 'best',
          options: [
            'Let your voice move on the word that matters',
            'Speak louder throughout',
            'Speak faster, so it sounds livelier',
            'Raise your pitch for the whole update',
          ],
          answer: 'Let your voice move on the word that matters',
          close: 'Speak louder throughout',
          why: 'Movement on the key word gives the listener something to follow. Louder makes everything louder, not livelier.',
        },
        {
          q: 'What is true about the siren? Choose all that apply.',
          kind: 'all',
          options: [
            'You glide smoothly up and down',
            'You go as high as you can, even if it squeezes',
            'You use the number to compare with yourself',
            'You stop if it hurts or you get hoarse',
          ],
          answers: [
            'You glide smoothly up and down',
            'You use the number to compare with yourself',
            'You stop if it hurts or you get hoarse',
          ],
          why: 'A smooth line without squeezing is the exercise. Squeezing or pushing through pain harms your voice and teaches you nothing.',
        },
        {
          q: 'Put the steps of your pitch measurement in the right order.',
          kind: 'order',
          items: [
            'Say a soft siren on “oo”',
            'Look at how many semitones your voice moved',
            'Listen back to your take',
            'Note your number to compare with later',
          ],
          why: 'First record, then look, then listen, and only then keep it as a point to compare later takes with.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'A voice that hardly moves is called ___.',
          accept: ['flat'],
          choices: ['flat', 'lively', 'high', 'soft'],
          why: 'A flat voice stays on one note. Lively is the opposite.',
        },
      ],
      situation: {
        scene: 'After your presentation a colleague says kindly that the content was right, but that he lost his attention halfway.',
        ask: 'What do you say, and what will you do with your voice next time?',
        model: 'Thanks for being honest. I think I sounded too flat. Next time I will let my voice move on the two things they must remember, and keep the rest calm.',
        rubric: [
          'You thank him without defending yourself',
          'You name your voice as the cause without drama',
          'You name one concrete change, such as movement on the key word',
        ],
      },
      sayIt: 'In half a minute, say what pitch and melody are and why a voice that moves sticks better, as if you were explaining it to a colleague.',
      terms: [
        { term: 'pitch', def: 'How high or low your voice sounds.' },
        { term: 'melody', def: 'How your pitch moves up and down while you talk.' },
        { term: 'range', def: 'The difference between your lowest and your highest comfortable note, in semitones.' },
      ],
    },
    {
      id: 'speak.voice.stress',
      gist: 'Give the word that matters a clear stress, with pitch, length and volume, and use your range for it.',
      title: 'Stress on the word that matters',
      pre: [
        {
          q: 'You want your team to remember that the delivery comes on Friday, not Thursday. Which word do you stress most?',
          options: ['Friday', 'The', 'Delivery', 'Comes'],
          answer: 'Friday',
          why: 'The stress belongs on what is new or what they must remember. Here that is the day.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'One sentence, four meanings',
          teach: [
            'Take the sentence: “I am sending the report tomorrow.” Stress “I” and it sounds as if someone else is not doing it. Stress “sending”: not bringing it. “Report”: not the quote. “Tomorrow”: not today.\n\nThe same words, a different message. The listener hears the stress as the answer to a question he is asking himself: who, what, when.',
          ],
          why: [
            'Stress points to the word that is new or set against something else. So the listener also hears what you rule out: stress on another word brings out another contrast.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Stress with pitch, length and volume',
          teach: [
            'You can make a word stand out in three ways. You put it on a different note, usually higher or with a jump. You stretch it slightly. Or you say it a little louder.\n\nUse mostly the first two. Going louder alone can quickly sound like getting angry, and it costs your voice more effort. A slight rise on the vowel of the key word, a fraction longer: that is usually enough.',
          ],
          why: [
            'Listeners hear stress mainly through a jump in pitch and through length. Volume alone is a weak signal, and talking louder costs your voice more effort.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twice',
          title: 'First flat, then with melody',
          teach: [
            'Read the text twice. The first time flat, as if reading a list. The second time with stress on the words that matter: “Friday”, “plan”, “right away”.\n\nAfter the first take tap “Again” and record the second. The app compares the two: you see whether your voice moved more. Whether it sounded better, you hear yourself when you listen back.',
          ],
          why: [
            'While you talk you attend to your words and hear your own pitch poorly. Only two takes one after the other let you hear the difference.',
          ],
          voice: {
            kind: 'read',
            text: 'Good morning everyone. | The delivery does not come on Thursday, | but on Friday. | So plan your work around that. | You can ask questions right away.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'bold',
          title: 'Reading with bold key words',
          teach: [
            'Now the key words are in bold. Give only those words stress, and keep the rest calm. A bold word does not make the sentence louder: it gets a small jump in pitch, and a little more time.\n\nIf everything is bold, nothing stands out. In your own texts, also choose only one or two words per sentence.',
          ],
          why: [
            'A jump in pitch only stands out against a calm background. The fewer words you mark, the bigger the difference the listener hears.',
          ],
          voice: {
            kind: 'read',
            text: 'We have **two** problems. | The **first** is the sensor. | The **second** is the planning. | I need a decision on that **today**.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'wholePhrases'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'compare',
          title: 'Before and after',
          example: {
            kind: 'worked',
            text: 'Lotte reads out her weekly message and hears when she listens back that it sounds like a shopping list. Her range in the take is small: two semitones. She marks one word per sentence in the text and reads again, with a slight rise on those words. The second time the number is bigger, four semitones. What she notices most: the sentence “The delivery is Friday” now sounds like something to remember.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What colleagues say: “When you stretch a word a little, I know it matters.”',
      recall: [
        {
          q: 'You say: “I am sending the report tomorrow.” You want the listener to hear that it is not today. Which word do you stress?',
          options: ['Tomorrow', 'I', 'Sending', 'Report'],
          answer: 'Tomorrow',
          why: 'The stress belongs on the word that answers what the listener wants to know. Here that is the moment.',
        },
        {
          q: 'What is the best way to make a key word stand out?',
          kind: 'best',
          options: [
            'A slight rise in pitch and holding the word a little longer',
            'Saying the word much louder than the rest',
            'Saying the word twice',
            'Saying the word faster, so it sounds short and strong',
          ],
          answer: 'A slight rise in pitch and holding the word a little longer',
          close: 'Saying the word much louder than the rest',
          why: 'Pitch and length make a word stand out without making your voice tired or angry. Louder alone is the least useful.',
        },
        {
          q: 'What do you do in the exercise “first flat, then with melody”? Choose all that apply.',
          kind: 'all',
          options: [
            'The first time you read deliberately flat',
            'The second time you read louder',
            'The second time you stress the key words',
            'You look at whether your voice moved more the second time',
          ],
          answers: [
            'The first time you read deliberately flat',
            'The second time you stress the key words',
            'You look at whether your voice moved more the second time',
          ],
          why: 'The difference lies in movement on the key words. Speaking louder is not the point and leaves the melody untouched.',
        },
        {
          q: 'Why do you choose only one or two words per sentence for stress?',
          options: [
            'If everything gets stress, nothing stands out',
            'More words wear your voice out sooner',
            'The listener can remember just two words',
            'Stress belongs at the start of a sentence',
          ],
          answer: 'If everything gets stress, nothing stands out',
          why: 'Stress is a contrast. Without calm words around it there is nothing to stand out from.',
        },
        {
          q: 'Lotte reads again, now with stress, and her number goes up. What is the best conclusion?',
          kind: 'best',
          options: [
            'Her voice moved more; whether it sounds better, she hears when listening back',
            'A bigger number means a better take',
            'From now on she must reach four semitones',
            'The number says nothing, so she need not listen back',
          ],
          answer: 'Her voice moved more; whether it sounds better, she hears when listening back',
          close: 'A bigger number means a better take',
          why: 'The number shows movement, not quality. That judgement you make yourself, with your ears.',
        },
      ],
      practice: [
        {
          q: 'Fill in the missing word.',
          kind: 'gap',
          text: 'On the word that matters, let your voice ___ slightly.',
          accept: ['rise'],
          choices: ['rise', 'drop', 'vanish', 'hide'],
          why: 'A slight rise, with a little more time, makes the key word stand out.',
        },
      ],
      situation: {
        scene: 'In a meeting you pass on a schedule. The only thing that matters: the first series does not start on Monday, but on Wednesday.',
        ask: 'Say the sentence so it lands well, and say which word you give the stress.',
        model: 'The first series does not start on Monday, but on Wednesday. I give “Wednesday” the stress, with a slight rise, and keep the rest calm.',
        rubric: [
          'You pick one key word, not several',
          'You stress it with pitch and length, not only with volume',
          'You keep the rest of the sentence calm',
        ],
      },
      sayIt: 'In half a minute, say the sentence “I am sending the report tomorrow” in three ways, with the stress on a different word, and tell what each version means.',
      terms: [
        { term: 'stress', def: 'The word you make stand out with pitch, length or volume.' },
        { term: 'key word', def: 'The word in a sentence that the listener must remember.' },
      ],
    },
    {
      id: 'speak.voice.endings',
      gist: 'A falling end sounds like a decision, a rising end like a question or doubt.',
      title: 'Sentence endings',
      pre: [
        {
          q: 'You say “The delivery is Friday” and your voice goes up at the end. What does the listener often hear?',
          options: ['A question, or doubt', 'A decision', 'A finished statement', 'A request he can count on'],
          answer: 'A question, or doubt',
          why: 'A rising tone at the end is quickly read as a question. Even when you are making a statement.',
        },
      ],
      parts: [
        {
          id: 'fall',
          title: 'Falling sounds like a decision',
          teach: [
            'At the end of a statement, a decision or a request, you let your voice drop. The last word lands lower than the start. That sounds like: this is finished, I stand behind it.\n\nIt is about the last two or three syllables, not the whole sentence. A sentence that hangs high on its last words sounds as if more is coming.',
          ],
          why: [
            'Your pitch naturally drops as you breathe out. A falling end goes along with that movement, so the listener hears a voice come to rest: the sentence is finished.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rise',
          title: 'Rising sounds like a question',
          teach: [
            'A rising end belongs to a question, to a list where more is coming, and to doubt. If you use it on a decision or a request, the listener hears: are you sure?\n\nA small word like “I think” or “okay?” tacked on does the same. That can happen when you are nervous or want to please someone. A rise is not wrong: it belongs with a real question. What matters is that you choose it.',
          ],
          why: [
            'A rising tone is not finished: the voice does not come to rest. Listeners know it from questions and lists, where something follows, so they hear it that way in your decision too.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'Five decisions with a falling end',
          teach: [
            'Read the five sentences. After each bar you hold still for a count. On the last word of each sentence let your voice drop, as if you put in a full stop.\n\nAfterwards the app counts how many sentence ends were falling, rising or level. That works best with a pause between sentences, and it is an estimate, not a verdict. Listen back to hear whether each end sounds finished.',
          ],
          why: [
            'A habit of the muscles grows through repetition. Five short sentences in a row let your voice land again and again, without you having to think about the content.',
          ],
          voice: {
            kind: 'read',
            text: 'The line starts at six. | The sensor is replaced today. | We deliver on Friday. | I am taking this decision. | The report is ready tomorrow.',
            seconds: 45,
            measure: ['endings', 'pitch'],
            check: ['fallEnd', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'standup',
          title: 'Example: a date after stand-up',
          example: {
            kind: 'faded',
            text: 'You close the stand-up and want a meeting with Sanne about the new schedule. You say: “Sanne, could we go through the schedule tomorrow at ten?”, and your voice rises at the end. Sanne says: “Yes, maybe, I will have a look.”',
            ask: 'What changes in the sentence and in your ending, so that Sanne hears it as an appointment?',
            reveal: 'You turn it into a request: “Sanne, I want to go through the schedule tomorrow at ten. Does that work?” The first part is a statement and lands, so your voice drops. Only at “Does that work?” does your voice rise, because that is a real question. This way Sanne knows what you want, and there is still room to say no. You are not asking permission for the whole request.',
          },
          ask: ['r3'],
        },
        {
          id: 'request',
          title: 'The same request, now free',
          teach: [
            'Now without text. Make a request to a colleague that you really have to make this week, in two or three short sentences. End each sentence with a falling end and leave a small silence between the sentences.\n\nDo you hear a rise on a sentence that is a statement? Say that sentence once more, with a calm landing.',
          ],
          why: [
            'A falling end closes the sentence, so there is nothing left to negotiate. A rising end leaves it open, and the other person fills that opening in as: you decide.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['endings', 'pauses'],
            check: ['fallEnd', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'What colleagues say: “As soon as your voice drops at the end, I know you mean it.”',
      recall: [
        {
          q: 'You announce a decision to your team. Which ending of your sentence fits that best?',
          options: [
            'Falling: the last word lands lower',
            'Rising: that keeps it friendly',
            'Level: that sounds neutral',
            'It makes no difference to the listener',
          ],
          answer: 'Falling: the last word lands lower',
          why: 'A falling end sounds finished and sure. A rise turns your decision into a question.',
        },
        {
          q: 'When does a rising end fit well? Choose all that apply.',
          kind: 'all',
          options: [
            'With a real question',
            'With a decision you announce',
            'With a list where more is coming',
            'With a request you have no doubts about',
          ],
          answers: ['With a real question', 'With a list where more is coming'],
          why: 'A rise says: more is coming, or I want an answer. With a decision or request that does not fit.',
        },
        {
          q: 'You state a decision with a falling end. Which addition turns it back into a question?',
          options: [
            'A small word like “I think” or “okay?” tacked on',
            'A short silence after the sentence',
            'A calm landing on the last word',
            'A count of silence before the decision',
          ],
          answer: 'A small word like “I think” or “okay?” tacked on',
          why: 'A doubt word at the end takes away the effect of a falling end. Silence and a calm landing strengthen it.',
        },
        {
          q: 'The request “could we go through the schedule tomorrow?” rises at the end. What is the best way to make it stronger?',
          kind: 'best',
          options: [
            'A falling statement, then a short question',
            'Say the same question louder',
            'Ask the question twice',
            'Add “maybe”, to keep it friendly',
          ],
          answer: 'A falling statement, then a short question',
          close: 'Say the same question louder',
          why: 'The statement says what you want, the question leaves room. Saying it louder does not change the ending.',
        },
        {
          q: 'Put the steps of your exercise in the right order.',
          kind: 'order',
          items: [
            'Say the sentence',
            'Let your voice drop on the last word, as if you put in a full stop',
            'Hold still for a count',
            'Listen whether the end sounded finished',
          ],
          why: 'First the sentence, then the landing, then the silence it rests in, and only then listen back.',
        },
      ],
      practice: [
        {
          q: 'You hear a colleague say a sentence where the voice rises at the end. How does it sound?',
          options: [
            'Like a question or doubt',
            'Like a decision',
            'Like an order',
            'Like a joke',
          ],
          answer: 'Like a question or doubt',
          why: 'A rise tells the listener that more is coming or that you want an answer.',
        },
      ],
      situation: {
        scene: 'At the coffee machine you ask a colleague to take over your extra shift tomorrow. You hear yourself say: “Could you take over my shift tomorrow?”, with a rising tone.',
        ask: 'Say it again, so that it sounds like a request and not like asking permission.',
        model: 'I need your help tomorrow. Can you take over my shift? I am asking because I have to be off.',
        rubric: [
          'You open with a statement with a falling end',
          'You then ask a short real question',
          'You add no doubt words',
        ],
      },
      sayIt: 'In half a minute, say three decisions for your team, each with a falling end, and leave a small silence after each one.',
      terms: [
        { term: 'falling end', def: 'Your voice drops on the last words of a sentence.' },
        { term: 'rising end', def: 'Your voice goes up on the last words of a sentence.' },
      ],
    },
    {
      id: 'speak.voice.melody',
      gist: 'Use your melody on purpose: back to your own note when you are nervous, lower and slower for weight, more movement for energy.',
      title: 'Using melody on purpose',
      pre: [
        {
          q: 'You must address the leadership team and feel that your voice sounds higher than usual. What makes the most sense?',
          options: [
            'Breathe out calmly and start on your own note',
            'Hold your breath and start on a higher note',
            'Talk louder to make up for your pitch',
            'Talk faster, then nobody will hear your pitch',
          ],
          answer: 'Breathe out calmly and start on your own note',
          why: 'Tension lifts your voice. Going back to your own note takes the tension out before you start.',
        },
      ],
      parts: [
        {
          id: 'nerves',
          title: 'Nerves lift your voice',
          teach: [
            'Tension tightens your shoulders, neck and vocal folds, and you breathe higher. In many people your pitch rises as a result, and you sound thinner and tighter. You do not always notice it yourself.\n\nYou can go back to your own note with a short reset. Breathe out slowly, let your shoulders drop, take a soft “mm-hm” on your comfortable note from the Basic level, and start your first sentence on it. The first sentence sets the tone for the rest.',
          ],
          why: [
            'Tension tightens the muscles around your vocal folds. Tighter folds vibrate faster, and faster vibration is a higher pitch. A slow breath out and a soft “mm-hm” let that tension drop.',
          ],
          ask: ['r0'],
        },
        {
          id: 'weight',
          title: 'Lower and slower for weight',
          teach: [
            'There are two kinds of melody. For weight, such as a decision, bad news or an agreement, you go a little lower, slower and with less movement. For energy, such as a kick-off or a compliment, you move more and speak a little faster and higher.\n\nBoth are good. It goes wrong when the melody does not fit the message: bad news in a cheerful voice sounds false, a kick-off on one low note sounds like a funeral.',
          ],
          why: [
            'Lower and slower sounds the way people sound when they are calm or serious, faster and higher the way they sound when excited. A listener reads that tone as the feeling behind the message, so the two have to match.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dutch',
          title: 'Dutch and English melody',
          teach: [
            'Every language has its own melody. Dutch moves in sentences with a clear landing. British English on average uses a wider pitch range, and in many kinds of English a rise does not always mean a question.\n\nSo in English you can sound flatter than you mean to, and English colleagues may sometimes hear your direct, flat tone as distant. Listen to how colleagues in your team speak, and in English give your key words a little more movement.',
          ],
          why: [
            'You carry the pitch habits of your first language into another one without noticing. Research suggests that Dutch uses a narrower pitch range than British English on average.',
          ],
          ask: ['r2'],
        },
        {
          id: 'two',
          title: 'One message in two versions',
          teach: [
            'Read the message twice. The first time for weight: lower, slower, little movement, falling ends. The second time for energy: more movement, a touch faster, a lively tone.\n\nThe app compares the two takes: you see whether your voice moved more and went faster. Listen back and judge yourself which version fits which message.',
          ],
          why: [
            'When the words stay the same, any difference has to lie in pitch, pace and movement. So you hear what melody does to one and the same message.',
          ],
          voice: {
            kind: 'read',
            text: 'The night shift is extended by a week. | That is needed to catch up on the backlog. | From Monday there will be two extra people. | If you have questions, ask them now.',
            seconds: 50,
            measure: ['pitch', 'pace'],
            check: ['lowerSlower', 'moreMelody'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'profile',
          title: 'Your melody profile',
          example: {
            kind: 'faded',
            text: 'After four weeks of practice you look at your takes of the same text. Your range varies between three and six semitones, and your flattest take is the one from the day before a difficult meeting. You also see that your sentence ends mostly drop when you pause.',
            ask: 'Which one habit do you choose to keep, and how do you deal with the variation?',
            reveal: 'You choose one habit, for example: before a difficult meeting, first a soft “mm-hm” on your own note. You do not need to make the three-to-six equal. You look at what your takes keep showing, not at one day. A flat day before tension is recognisable, and so can be adjusted. You only compare with yourself, preferably with the same text.',
          },
          ask: ['r4'],
        },
      ],
      said: 'What experienced speakers say: “I now always start on my own note, and the rest follows.”',
      recall: [
        {
          q: 'What often happens to your voice under tension? What is the best response?',
          kind: 'best',
          options: [
            'It rises; breathe out and start on your own note',
            'It drops; go higher to make up for it',
            'It stays the same; you need to do nothing',
            'It gets louder; speak more softly',
          ],
          answer: 'It rises; breathe out and start on your own note',
          close: 'It stays the same; you need to do nothing',
          why: 'Tension lifts your pitch. Breathing out and starting on your own note is the reset.',
        },
        {
          q: 'Match the message to the melody that fits.',
          kind: 'match',
          pairs: [
            ['A decision or bad news', 'Lower, slower, little movement'],
            ['A kick-off or compliment', 'More movement and a lively tone'],
            ['A bad message in a cheerful voice', 'Sounds false'],
            ['A kick-off on one low note', 'Sounds like a funeral'],
          ],
          why: 'Weight asks for calm, energy asks for movement. If the melody does not fit the message, it sounds false or lifeless.',
        },
        {
          q: 'What can go wrong if you speak English with the melody of your Dutch? Choose all that apply.',
          kind: 'all',
          options: [
            'You can sound flatter than you mean',
            'Your key words stand out more by themselves',
            'Your direct tone can sound distant',
            'A rise can mean something different in English than in Dutch',
          ],
          answers: [
            'You can sound flatter than you mean',
            'Your direct tone can sound distant',
            'A rise can mean something different in English than in Dutch',
          ],
          why: 'Every language has its own melody. Whoever brings their own melody along sometimes sounds different to others than intended.',
        },
        {
          q: 'When reading the message twice, what is the best way to do the second version?',
          kind: 'best',
          options: [
            'More movement in your voice and a touch faster',
            'Louder than the first time',
            'Even slower and lower',
            'The same tone, with a smile',
          ],
          answer: 'More movement in your voice and a touch faster',
          close: 'Louder than the first time',
          why: 'Energy lives in movement and pace, not in loudness. Slower and lower is the version for weight.',
        },
        {
          q: 'Put in the right order how you build your melody profile.',
          kind: 'order',
          items: [
            'Always record the same text',
            'After a few weeks, look at what keeps coming back',
            'Choose one habit to keep',
            'Then record the same text again and compare',
          ],
          why: 'A profile is in what keeps coming back over weeks, not in one day. End with one habit instead of a pile of numbers.',
        },
      ],
      practice: [
        {
          q: 'Which melody fits the news that the night shift is one week longer?',
          options: [
            'Lower, slower, with a falling end',
            'High and cheerful',
            'As flat as possible',
            'With a rising end',
          ],
          answer: 'Lower, slower, with a falling end',
          why: 'Bad news asks for weight. Cheerful sounds false and a rise sounds like doubt.',
        },
      ],
      situation: {
        scene: 'As captain you open a kick-off for a new series. You are nervous and feel your voice starting high.',
        ask: 'What do you do with your voice in the first ten seconds?',
        model: 'I breathe out slowly, let my shoulders drop and say a soft “mm-hm” on my own note. Then I start with one calm, falling sentence. After that I let my voice move more, because this is a kick-off with energy.',
        rubric: [
          'You reset on your own note first',
          'You start with a calm sentence with a falling end',
          'You choose the melody that fits the message',
        ],
      },
      sayIt: 'In a minute, say the same announcement twice: first for weight, then for energy, and tell what difference you hear yourself.',
      terms: [
        { term: 'reset', def: 'A short exercise to go back to your own note before you start.' },
        { term: 'weight', def: 'A calm, lower melody with little movement, for a decision or bad news.' },
      ],
    },
  ],
};
