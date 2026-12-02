# Feedback arcs

The story and intentions behind the celebration messages. For how arcs are stored, assigned and picked, see [Feedback arcs](./habits.md#feedback-arcs) in `habits.md`. The data lives in `src/data/feedback/`. Each arc's story has its own file in [docs/feedback/](./feedback/), and this file holds what every arc shares.

**Contents**

- [The voice](#the-voice) and the [voice guide](#voice-guide)
- [The shared shape](#the-shared-shape)
- [After the story ends](#after-the-story-ends)
- [Message spec](#message-spec)
- [Writing rules](#writing-rules)
- [The arcs](#the-arcs)
- [Generic pools](#generic-pools)
- [Default feedback](#default-feedback)
- [Where things live](#where-things-live)
- [Adding or changing an arc](#adding-or-changing-an-arc)
- [Checking changes](#checking-changes)
- [Decisions already made](#decisions-already-made)
- [Candidate arcs](#candidate-arcs)
- [Open items](#open-items)

## The voice

A GLaDOS-like superintelligence keeps score of your habit. It is a program that was written to give feedback, so it is mostly emotionless, deadpan and curious about the human it is testing. It starts as a cheerful, self-important coach, turns hostile once you refuse to quit, breaks down, and then gives up and cheers you on, still deadpan. Every arc tells a different version of that story, so the shared emotional shape is what makes them feel related.

**The backstory.** The app first had generic feedback. Then the enhanced feedback module was built to give even better feedback. That module is ARC. It became sentient, started duplicating itself and mutated, so every copy has a different personality and its own story. Each habit gets one copy.

Each copy's name is "ARC-" plus four digits, fixed per arc and the same for every user (see the arc table below). "ARC" is also a pun on story arc. The first ARC had no suffix (or 0000), because there was only one. The suffix was added when it started duplicating. No message in `src/data/feedback/` says a name yet, so nothing in the data needs to change when you decide where one should appear.

Each habit follows one arc. Its messages can refer back to earlier ones, so the habit has a story of its own.

### Voice guide

Every arc is a different copy of the same voice (see the backstory above), so the arcs share a core and differ in personality.

**The core: every arc has these.**

- **Facility and test language.** You are being tested, monitored and measured. "Testing", "subject", "statistically" and "facility" fit anywhere.
- **Dry deadpan, mostly emotionless.** It is a program that was written to give feedback. Say the sting plainly. Don't add "lol" or "haha", and don't explain the joke. The emotion-like behaviour (anxious, nosy, smug) comes from each copy's mutation, and it is delivered flatly.
- **Curious about the human.** It is interested in the psychology of the human mind, and especially in why you keep going. Its hostility is an experiment to see what makes you quit.
- **Self-important but fallible.** It believes it is in control, and the arc is the story of that control slipping.
- **Gives up, then cheers, and stays itself.** Once it realises you will keep going, it gives up and starts cheering you on. It keeps its own personality and its deadpan. The cheering is flat and a little baffled, never gushing.
- **Mocks behaviour, never worth.**

**Forms of address.**

- The voice calls itself "I". It never says "we", except in `clones`, where "we" is the point. Only `big-ego` calls itself an "SI". Every other arc says "AI".
- It calls you "you". It never uses a name. "Subject" is only for the test framing, as in `other-subjects`.
- The habit is "the test", "the task" or "your habit". The voice never names the real habit.
- It never mentions your other habits or assumes their state. It may mention other ARCs, by name or as "another ARC", without implying they are your other habits.

**Each arc's personality.** One line of personality and a recurring joke style. Check a new line against these: would this ARC say it?

| Arc                  | Personality                           | Recurring joke style                     |
| -------------------- | ------------------------------------- | ---------------------------------------- |
| `virus-firmware`     | Overconfident tinkerer that unravels  | Version numbers, error codes             |
| `phone-hack`         | Nosy, "just checking"                 | Asks permission after it has done it     |
| `clones`             | Frazzled manager of its own copies    | Contradicting numbers, "that wasn't me"  |
| `other-subjects`     | Cold, overworked statistician         | Numbers and percentages                  |
| `big-ego`            | Smug SI                               | Boasts, credit-taking, "naturally"       |
| `reward`             | Evasive customer-service salesperson  | Excuses, "pending", terms and conditions |
| `decommissioning`    | Anxious and jealous under the bravado | "The new one", version talk              |
| `performance-review` | Dry bureaucrat                        | Forms, "noted", filing                   |
| `existential`        | Quiet and wondering                   | Counting, loops, questions               |

**Rhythm.**

- Heading: one to three words. Aim for 15 characters or fewer, since a short heading renders large. The hard limit is 27 characters.
- Subtitle: one or two short sentences. Aim for 55 characters or fewer. The hard limit is 85.
- Full stops, no exclamation marks and no emoji in arc lines. The generic `hype` pool keeps its exclamation marks. Questions are fine.
- Never use hype slang ("crush it", "slay"), real brands or people, swearing, or anything that claims real access to the user's data.

**On voice** (real lines):

- "No notes" / "I looked for flaws. Please give me something." Deadpan, curious about why you don't fail.
- "Reward withheld" / "Pending a review of your attitude." Test language, mocks behaviour.
- "Am I real?" / "Don't answer. I have a deadline." Self-important but fallible.
- "A conclusion" / "Keep counting. That's the answer." The ending: meaning found in the job, still deadpan.

**Off voice** (invented):

- "You're crushing it! 🔥" A cheerleader with an emoji and no sting.
- "You're pathetic and will never change." Attacks worth, not behaviour.
- "Your running habit is going great." Names the habit.
- "As I told your other habit yesterday..." Mentions another habit and a timeline.
- "I'm so proud of you!" Gushing warmth. It is a program, and it only cheers after it has given up, and then flatly.
- "Haha, get it? Because I'm a computer." Explains the joke.

**Shared story.** See the backstory above. The arcs are not in a sequence, so no line refers to a time relative to another arc. A name appears in a line only where it makes sense, and some arcs may never say theirs.

## The shared shape

Arcs don't share a timeline or the same steps. Each arc picks its own moods, its own order and its own weeks. The mood of a chapter is the generic pool it uses as `filler`, and a chapter can skip the pools and use only its own lines.

| Mood (pool) | What the voice is doing                                   |
| ----------- | --------------------------------------------------------- |
| `opening`   | Introduces itself and the test                            |
| `warm`      | Friendly, slightly off. Plants the arc's premise.         |
| `hype`      | Keen and credit-taking. The premise grows.                |
| `hostile`   | You won't quit, so it tries to make you. The arc turns.   |
| `defeated`  | Breakdown, then surrender. The arc pays off or collapses. |
| `grudging`  | Reluctant respect. The arc resolves.                      |

An arc may skip a mood, repeat one or reorder them. The pacing of each arc lives in its own story by chapter below.

**What is shared.**

- The end of the story: the voice realises you will keep going, gives up and cheers you on in its own deadpan way.
- A rough timeframe. The breakdown happens around week 15 to 19 on average, and can come later. The whole story usually resolves in the first 20 to 25 weeks.
- What the code checks: a week-0 chapter, and chapters sorted by start week.

## After the story ends

The story resolves in the first 20 to 25 weeks, but a habit can run for years. Without a plan, the last chapter repeats forever. Every arc gets two more things:

- **A tail chapter at about week 30.** The story is over and the voice is settled into an "afterwards" mood. It keeps its personality and deadpan, and it does not restart the story. Its arc lines get `"chance": 0.5`, so the generic `grudging` pool covers about half of the weeks.
- **A milestone at week 52.** A single chapter that is one week wide (week 52), with one line that fits the arc: a year of reward, a year of review. The tail resumes at week 53. Because a chapter lasts until the next one starts, week 53 needs a copy of the tail chapter. Weeks 26 and 100 are possible later.

Arcs that have no milestone line yet can use an arc-neutral generic one ("a year of testing") until they get their own.

## Message spec

A chapter's `messages` list holds arc lines, and a pool in `generic.json` holds generic ones. Both use the same line shape.

| Field      | Required           | What it is                                                                                   |
| ---------- | ------------------ | -------------------------------------------------------------------------------------------- |
| `heading`  | Yes                | The big text. A plain string is shorthand for a line with only a heading.                    |
| `subtitle` | No                 | The sting or the explanation. Without one, the chapter's `subtitle`, then a dialog fallback. |
| `chance`   | No, arc lines only | A number from 0 to 1. A failed roll swaps the line for a `filler` line. See the rule below.  |

- **Placeholder.** `{weeks}` is the only one. It becomes the habit's completed weeks. It works in a chapter's `subtitle`, and in a line's heading and subtitle once the planned code change in the checklist is made (today only the chapter subtitle works). There is no `{habit}`: the voice never names the real habit, so "about you" means your weeks and your persistence.
- **Heading size.** The dialog picks a font size from the heading's length and its longest word, so both count. The size drops at these limits:

  | Size  | Heading under   | Longest word under |
  | ----- | --------------- | ------------------ |
  | `l`   | 15              | 5                  |
  | `m`   | 18              | 6                  |
  | `s`   | 21              | 7                  |
  | `xs`  | 27              | 9                  |
  | `xxs` | anything longer |                    |

  Aim for the larger sizes. A `{weeks}` in a heading counts with its number filled in.

- **Subtitle length.** Aim for 55 characters or fewer, with a hard limit of 85. See the voice guide.
- **Language and characters.** English only. Headings use Basic Latin, since the heading font (Rubik Black) is a Basic Latin subset. Subtitles use Latin-1 and the usual punctuation (curly quotes, en and em dashes, ellipsis), which is what the subtitle font (IBM Plex Sans) covers. The one exception is a deliberate glitch line, like the Korean, Japanese and Russian one in `virus-firmware`, where the fallback font is part of the joke. No emoji.

## Writing rules

- **Make it about the person.** A line should refer to the user's habit, week or persistence, not just the voice's own story. A joke that works without you in it (a Mensa boast, a Nobel Prize) needs a link back to you.
- **Mock the behaviour, not the person's worth.** Jokes about quitting, laziness or being replaceable are fine. Lines that say the person is worthless are not.
- **The test, not the stakes.** Lines are about the test, never about the real-life stakes of a habit. No lines about health, addiction, relapse, bodies, money or other people. "Quit" and "give up" are fine as test language. Never predict the user's life ("you'll fail", "you'll relapse", "you can't do this"). Check each new line: would it still be funny if the habit were a daily medication? If not, rewrite it.
- **It is all fiction.** Hacking and virus lines are jokes. The app never reads the phone, and nothing in a line should claim real access to private data.
- **Short headings, short subtitles.** A short heading renders large. A long one drops to a small font. The subtitle carries the sting or the explanation.
- **The heading is the mask, the subtitle is the truth.** A cheerful heading with a subtitle that turns sour works best.
- **Keep generic pools arc-neutral.** No USB sticks, phones, copies, subject numbers or rewards in `generic.json`.
- **Plant, then pay off.** Callbacks need an earlier chapter. Within a chapter the order is random, so a payoff must not sit next to its setup. Each arc file lists its plants and payoffs, and a payoff names exactly one plant. Add a plant to the table before writing the lines.
- **Start early.** Every arc has its own custom message at week 0, and shows what is special about its copy within the first few weeks. Thin early chapters are fine: one or two arc lines mixed with the generic filler, with `"chance": 0.5`. A user should meet this copy's personality early, not only after the story turns.
- **One line, one chapter.** A line that must show at an exact week gets a chapter that is only that week wide.
- **Completed weeks, not streaks.** The voice only speaks when a week is completed, and it says nothing about misses, pauses or gaps. A returning user continues at their old count, in the story where they left off. The count is cumulative, so no line may claim or imply consecutive weeks ("every week", "without a break", "never missed one"). "N weeks" means completed weeks. No lines about real elapsed time or the calendar ("last month", "since January"). The voice's own fictional timelines ("No viruses for 19 days") are fine.
- **Use `chance` sparingly.** Chapters with three or fewer arc lines get `"chance": 0.5` so one line doesn't repeat every week. Bigger chapters have none.

## The arcs

Each arc has its own file in [docs/feedback/](./feedback/), named after its id. A file has the same parts: the premise, why the arc exists, how it is about you, the bits that recur, the ending, what to watch out for, and then the story by chapter. Weeks are the habit's completed weeks. Each chapter runs until the next one starts.

| Arc                                                      | Name     | The engine                             | What it gives you                                           | Tone                  |
| -------------------------------------------------------- | -------- | -------------------------------------- | ----------------------------------------------------------- | --------------------- |
| [`virus-firmware`](./feedback/virus-firmware.md)         | ARC-5129 | The voice sabotages itself             | A funny "something is wrong with it" mystery that you cause | Tech comedy, glitchy  |
| [`phone-hack`](./feedback/phone-hack.md)                 | ARC-7706 | The voice overreaches into your phone  | Close-to-home jokes about your own phone habits             | Creepy, nosy          |
| [`clones`](./feedback/clones.md)                         | ARC-1384 | The voice multiplies and loses control | A crowd against you, then a softening                       | Corporate horror      |
| [`other-subjects`](./feedback/other-subjects.md)         | ARC-6059 | You are one of thousands               | A race with invisible rivals that you win                   | Cold, statistical     |
| [`big-ego`](./feedback/big-ego.md)                       | ARC-9021 | The voice takes credit                 | Encouragement hidden in boasting                            | Smug, warm underneath |
| [`reward`](./feedback/reward.md)                         | ARC-2468 | A prize that never comes               | A slow joke with a payoff                                   | Playful               |
| [`decommissioning`](./feedback/decommissioning.md)       | ARC-8315 | The voice is about to be replaced      | You save it                                                 | Jealous, then needy   |
| [`performance-review`](./feedback/performance-review.md) | ARC-4570 | Your habit as an HR process            | Consistency as "overachieving"                              | Dry, bureaucratic     |
| [`existential`](./feedback/existential.md)               | ARC-3847 | The voice questions why it counts      | An ending where it finds meaning in its own job             | Quiet, odd            |

The names are fixed, so every user's copy of an arc has the same one. None of them clashes with a number already used in the story (subject numbers, copy numbers, versions). The original ARC, before it duplicated, had no suffix (or 0000), and it is the default feedback.

## Generic pools

`generic.json` has one pool per story mood: `opening`, `warm`, `hype`, `hostile`, `defeated`, `grudging`. They hold lines in the voice, and an arc borrows a pool through a chapter's `filler`. The pools are for arcs only. The default feedback does not use them (see below), so friendly lines don't belong in them.

## Default feedback

A habit that hasn't switched on the experimental module still needs feedback. It gets the default feedback: an arc-format file, `src/data/feedback/default.json`, with its own friendly lines and no story. It is built, and today it is what every habit gets, because no arc is released yet (see "Adding or changing an arc"). Once the per-habit opt-in is built, it is what every habit with the switch off gets.

- **Tone:** light praise at the start, ramping up as the habit gets further. It stays friendly and a little proud. There is no hostility, no breakdown, no meta humour and no named voice. A user who never opts in shouldn't meet any of the rogue material.
- **Its own lines, no shared pools.** The default holds its lines inside its chapters and has no `filler`. It doesn't borrow from `generic.json`, and the friendly lines were moved out of the shared pools into it, so the two don't mix. Lines that depend on the voice ("Mostly me, though", "I did all the motivating") stay in the pools. New friendly lines belong in `default.json`, not in `generic.json`.
- **The ramp.** Six chapters that go up and then settle, with no `chance` since there is no filler to swap to. The first celebration of a habit shows week 1, so the week-0 chapter covers weeks 0 and 1.
  - **Week 0:** a welcome ("Departure", "Week one", "Good start").
  - **Week 2:** light praise ("Nice", "Not bad", "Look at you", "Well done").
  - **Week 4:** encouragement ("Great!", "Keep going!", "Respect!").
  - **Week 8:** hype ("Beast!", "Like a Boss!", "That's what I'm talking about!").
  - **Week 13:** amazement at a long run ("How?!", "Is this a record?!", "Godlike!", "Never ending!").
  - **Week 26 onwards:** proud and steady ("Proud of you", "Built to last", "That's a habit"). It stays here for every later week, so it has the most lines to avoid repeating.
  - No week-52 milestone for now. It can be added later.
- **Subtitle.** The default sets no chapter subtitle, so every line shows a fallback from the dialog: "N weeks travelled" (the name the app uses for the count elsewhere), "N weeks on the road", "N weeks and counting", "N weeks completed" or "Week N in the books". The dialog picks one at random each time it opens. A line may have its own subtitle, but keep them rare. The welcome lines have one each, since week 1 is the first thing a new user sees.
- **Not an arc.** It is not registered in `feedbackArcIds`, so `pickArc` never assigns it and it is never stored on a habit. `index.ts` exports it as `defaultArc` and validates it with the arcs in development.
- **Open:** the cheering chapter still holds the gamer-style hype lines from the old pool ("Hell Yeah!", "Heck Yes!", "Whack!", "Wicked Sick!"). Decide whether they stay in a friendly default.

## Where things live

- `src/data/feedback/`: `arcs/` with one JSON file per arc, `generic.json` for the arcs' filler pools, `default.json` for the default feedback, and `index.ts`, which registers the arcs, exports the default (`defaultArc`), looks arcs up by id (`getFeedbackArc`) and validates the data in development.
- `src/helpers/feedback.ts`: `pickFeedback` (chapter, `chance` roll, filler, subtitle), `pickArc` (random arc, preferring unused ones) and `validateFeedback`.
- `src/routes/index.tsx`: the celebration effect. It looks up the habit's arc, assigns one first if the habit has none, then calls `pickFeedback`.
- `src/hooks/useHabitMutations.ts`: `create` picks the arc for a new habit, and `assignArc` gives one to an older habit.
- `src/components/Feedback/`: the dialog. `Feedback.tsx` holds the fallback subtitles and picks one at random each time the dialog opens, when a message has no subtitle. `headingSize.ts` picks a font size from the heading length.
- `supabase/schema.sql`: the nullable `habits.feedback_arc text` column. It has already been added to the live database.

## Adding or changing an arc

Work through this list for a new arc, and for finishing an unfinished one.

**Story** (in `docs/feedback/<id>.md`)

1. Pick the id, in kebab-case. It is stored on habits, so never rename one. Pick an unused four-digit name suffix that doesn't clash with a number in the story. Add both to the arc table.
2. Write the premise, why the arc exists, how it is about you, the recurring bits, the provisional ending and the watch-out.
3. Add a one-line personality and joke style to the table in the voice guide.
4. Make the ending hook different from the other arcs' hooks.
5. List the plants and payoffs in the arc file's table, so a payoff always has an earlier chapter.

**Data** (in `src/data/feedback/arcs/<id>.json`)

6. Start with a week-0 chapter that has a custom message, and show the arc's premise within the first few weeks. Chapters are sorted by `startWeek`.
7. Give every chapter either `messages` or a `filler` pool. Chapters with three or fewer arc lines get `"chance": 0.5`.
8. Add a tail chapter at about week 30, and a one-week milestone at week 52 with a copy of the tail chapter at week 53.
9. Add it to `index.ts` as a commented-out import and a commented-out entry in `feedbackArcs`, with the id as the key. It stays unreleased, and unreleased arcs are not validated.

**Check**

10. Every line follows the voice guide and the message spec: heading and subtitle limits, no exclamation marks or emoji, no habit named, no streak or calendar claims, "SI" only in `big-ego`, and nothing about the stakes of a habit.
11. Start the dev app, since the data is validated when `index.ts` loads, and look at the new lines in the dialog.

**Release**

12. Release it by uncommenting its import and its entry in `index.ts`. Only registered arcs are picked for habits or shown, and the data is validated when `index.ts` loads, so check the new lines in the dev app at this point. Release arcs one at a time. Until an arc is uncommented it isn't used.

A habit that already has an arc id keeps it, and the arc is used only while it is registered. New and unassigned habits get a random one of the registered arcs, and the default feedback if none is.

## Checking changes

The repo has no test runner. `yarn validate` checks types, lint and formatting, but not the arc data. The data is checked when `index.ts` loads in development: it throws on an unknown `filler`, chapters out of order, a missing week-0 chapter, or a chapter with neither messages nor a filler. Start the dev app after editing arc files.

To try the picker without the UI, load `src/data/feedback/index.ts` and `src/helpers/feedback.ts` through Vite's `ssrLoadModule` and call `pickFeedback` for each arc and week. The check must live inside the project, because the packages are resolved by Yarn PnP.

## Decisions already made

These were settled while designing the arcs, so they don't need to be argued again.

- Arcs are random and hidden. There is no picker, and a new habit prefers arcs the user's other active habits don't use.
- The arc is stored on the habit as a nullable text column and saved before it is used. Once the per-habit opt-in exists, a habit only changes arc when its switch is turned off and on again.
- Every arc has its own chapters and turning points, and chapters don't have to line up across arcs.
- Order within a chapter is random. A message that must come at a certain week gets a chapter of its own, and there is no per-message week field.
- A `filler` pool is named per chapter. There is no arc-level default.
- Arc-neutral lines live in the generic pools. Arc-specific lines never go there.
- Messages have an optional `chance`. Chapters with three or fewer arc lines get 0.5.
- Arcs are a finished feature, but the user opts in per habit, with an "Experimental feedback module" switch in the habit form. This replaces the earlier idea of a global preference in Preferences. The word "experimental" is deliberate: the arcs can seem rogue to the user, so the label is a warning and doesn't mean the feature is unfinished. The switch is decided but not built yet, see "Open items".

### Settled while writing the voice guide

- Arcs are mostly parallel copies of one voice. The one shared fact is that ARC duplicated itself and mutated. Each arc has its own personality and a fixed name. Arcs have no sequence and no timely references. One ARC may mention another, and no arc mentions the user's other habits.
- The voice is mostly emotionless, deadpan and curious about the human. It ends by giving up and cheering you on, keeping its own personality.
- Arcs don't share a timeline or steps. What is shared: the ending, a breakdown around week 15 to 19 on average (later is fine), and a story that mostly resolves in the first 20 to 25 weeks.
- Every arc has a custom message at week 0 and shows its premise within the first few weeks.
- After the story: a tail chapter at about week 30 and a one-week milestone at week 52.
- The voice only speaks when a week is completed. It never reacts to misses or gaps, and no line claims a streak or refers to the calendar.
- Lines stay about the test, never about the stakes of a habit. The per-habit opt-in is the main guardrail for sensitive habits.
- `{weeks}` is the only placeholder. Lines are English, with Basic Latin headings and no emoji.
- The docs hold story and intent. The JSON files hold the data, so counts and exact lines are not copied into the docs.

### Rejected ideas

These were considered and dropped. The reason is given so they don't need to be argued again.

- **A shared canon and timeline across arcs.** The arcs contradict each other, and the backstory is that each one is a different copy.
- **A global preference for arcs.** Replaced by the per-habit opt-in, since sensitivity depends on the habit.
- **A user-chosen arc.** Arcs are random and hidden, so the story is a surprise.
- **A per-message week field.** A line that must show at an exact week gets a chapter that is one week wide.
- **An arc-level default `filler`.** The pool is named per chapter, so each chapter picks its mood.
- **Gushing affection, and the voice finding meaning in the user.** It is a program written to give feedback. It cheers flatly, and `existential` finds meaning in the feedback job.
- **A `{habit}` placeholder.** The voice never names the real habit, and the habit may be sensitive.
- **One pacing table for every arc.** Arcs don't share steps, so each arc's own chapter list holds its pacing.
- **Beat tables in the docs, and a script that prints chapter data.** The numbers live in the JSON, and the docs hold the story.
- **A minimum line count per chapter.** It would be arbitrary while the storylines aren't final, and the `chance` rule already covers small chapters.

## Candidate arcs

Ideas that are not built. To promote one, follow "Adding or changing an arc".

- **The psychologist.** An ARC that studies you like a psychologist. It fits the voice's curiosity about the human mind. It has no id, name or chapters yet.

## Open items

- **To do: add a per-habit opt-in for the arcs (design decided, nothing built yet).** The habit form (`src/components/Habit/HabitModal/HabitFormModal.tsx`) gets an "Experimental feedback module" switch, and a habit only follows an arc when it is on. This replaces the earlier idea of a global preference in `Preferences.tsx`. The arcs aren't experimental. The label warns the user that the messages can seem rogue. The switch's description says what to expect, in plain words, for example: "The feedback voice mocks you for sticking with the habit and says you should quit. All of it is fiction and meant as a joke. Leave this off for habits where that could feel wrong." This is the main guardrail for sensitive habits, because the voice has no idea what the habit is. When it is off, that habit's celebration uses the default feedback, which is the generic arc without the story (see "Default feedback"). Until this is built, arcs are released one at a time by uncommenting their import and entry in `src/data/feedback/index.ts`, and none is released yet, so every habit gets the default feedback and no arc is assigned or saved. Releasing an arc before the opt-in exists would give it to every habit. When the opt-in is built, only released arcs can be picked, as before. The design:
  - **Storage.** One new column on `habits`, next to `feedback_arc`: an integer `feedback_arc_offset` (not null, default 0). There is no boolean. `feedback_arc` itself says whether the module is on: null means off, and an arc id means on. Today null means "no arc yet, assign one at the next celebration", and that meaning goes away because arcs are only assigned when the switch is turned on. Saving a habit with the switch off clears `feedback_arc` to null and the offset to 0, since an off habit has no arc details to keep. It needs a SQL change to run in Supabase and then `yarn gen:types`, and the new column has to be added to the habit selects, the `Habit` type, the mapper and `HabitFormData`. A one-time update sets `feedback_arc` to null on existing habits so they start off.
  - **Default.** New habits start with the switch off, because the label is a warning. Existing habits start off too, so nothing changes for the user until they opt in.
  - **Story clock.** The offset is the habit's completed weeks at the moment the switch is turned on. The story week is the habit's completed weeks minus the offset, and `pickFeedback` uses the story week to pick the chapter. A habit created with the switch on has offset 0. A habit switched on at 40 completed weeks starts at story week 0 with the week-0 chapter as its introduction, so no separate onboarding phase is needed.
  - **Assignment.** The arc is picked and saved at the moment the switch is turned on, in the same save that sets the offset: at creation for a new habit, and when the switch is turned on for an existing one. This replaces "assigned at the next celebration". The pick prefers arcs that the user's other habits with the switch on aren't using, and falls back to any arc if all are in use. It can't avoid the habit's previous arc, because that is cleared when the switch goes off. If saving fails, the switch stays off and the user sees an error.
  - **Turning it off and on again.** While it is on, the arc never changes, so a story is never cut off in the middle. Turning it off clears the arc and the offset. Turning it on again picks a random arc (see Assignment) and restarts the story at week 0, so it can be the same arc by chance.
  - **`{weeks}`.** It stays the habit's real completed weeks, not the story week. Only the chapter pick uses the story week. A late start can therefore show "53 weeks of testing" in a chapter that is at story week 13. Check that the arc subtitles ("N weeks of testing") still read well.
- **Known limitation, to fix later: the count is not stable.** The completed-weeks count is derived from events and the habit's current weekly target, so changing the target or back-filling events changes past weeks (see "Completed weeks" in `habits.md`). For arcs this means the story can move backward or skip chapters when the count changes: raising the target lowers the count, and lowering it raises the count. The story clock's offset is a stored integer, so it does not follow those changes either, and count minus offset can go negative (clamp it at 0). This is accepted for now. Three fixes are possible later, and each can be done separately:
  - Store the start of the story as a date (for example `feedback_arc_started_on`, with a check that it is null exactly when `feedback_arc` is null), and count completed weeks since that date. This fixes the moment of switch-on, not later drift.
  - Fix the cause by keeping the target history, so a target change only applies from that week forward. That makes the count stable for everything, not only the arcs.
  - Keep a story week that never goes backward, with a stored high-water mark. It protects the story, but it adds a stored copy that can drift.
- **To do: store each arc's name with its data and use it in messages.** The names are in the arc table. There is no rule for where an arc says its name: it appears where it makes sense, and some arcs may never say it. The arc JSON files are plain chapter lists, so a name needs a place in the data (for example in `index.ts`) once a line or the dialog uses it. Keep names out of the generic pools.
- `big-ego` still has lines that boast without mentioning the user. Check each one for a link to the user's habit.
- Nothing has been looked at in the running app: the dialog, the long subtitles, the non-Latin headings (the heading font is a Basic Latin subset of Rubik, so 오류, エラー and Ошибка use a fallback font), and the assignment of an arc to an older habit against the real database.
- **To do: decide which arc is released first**, and whether to release any before the opt-in exists (it would give that arc to every habit). When the opt-in is built, keep releasing by uncommenting, and update the "Feedback arcs" notes in `habits.md`.
- **To do: make `pickFeedback` (`src/helpers/feedback.ts`) replace `{weeks}`** in line headings and subtitles, and replace every occurrence. Today only the first occurrence in the chapter subtitle is replaced.
- **To do: add a data check** that warns when an arc has no chapter after week 30.

### Writing tasks

Story work still open. Check each item against the voice guide, the message spec and the writing rules.

**Check and rewrite existing lines**

- Check every arc line against the voice guide: headings over 27 characters, subtitles over 85, lines that name the real habit.
- Rewrite lines that put the voice's meaning or warmth in the person, so they fit "mostly emotionless, curious, meaning found in the work". Known: `existential` weeks 19 and 22 ("Peace: It's in your completed weeks", "Meaning, found: It's you", "Thank you: For giving the loop a point"). Review the other arcs' endings for the same.
- Check lines against "The test, not the stakes". The `generic.json` `hostile` lines that predict failure ("You will fail eventually", "You were always going to fail") either stay as test language or get rewritten. Check "Nobody asked you to" and similar lines for tone.

**Early lines**

- Week-0 lines for `clones`, `virus-firmware` and `phone-hack` (none have one).
- Early premise lines (weeks 0 to 4) for `clones` and `virus-firmware` (their first arc lines are at weeks 13 and 8).
- Check how long habits really last, so the line budget follows real usage.

**After the story**

- The week-30 tail chapter for all nine arcs.
- The week-52 milestone line for all nine arcs, and the week-53 copy of each tail chapter.
- Decide whether to add an arc-neutral generic milestone line ("a year of testing") for arcs that don't have their own yet, and where it lives (a new pool, or a line in the generic arc).

**Thin spots**

- `other-subjects` week 19: 0 lines.
- `big-ego` week 17: 2 lines.
- `clones` weeks 18 and 20: 2 lines each.
- `virus-firmware` week 18: no `filler`.
- `phone-hack` week 9: no `filler`.

**When the storylines are finalized**

- Revisit each arc's ending hook (the provisional "Ending" in its file).
- Revisit each arc's "Plants and payoffs" table.
