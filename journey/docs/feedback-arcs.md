# Feedback arcs

The story and intentions behind the celebration messages. For how arcs are stored, assigned and picked, see [Feedback arcs](./habits.md#feedback-arcs) in `habits.md`. The data lives in `src/data/feedback/`. Each arc's story has its own file in [docs/feedback/](./feedback/), and this file holds what every arc shares.

**Contents**

- [ARC](#arc) and the [voice guide](#voice-guide)
- [The overarching story](#the-overarching-story)
- [The shared shape](#the-shared-shape)
- [After the story ends](#after-the-story-ends)
- [Message spec](#message-spec)
- [Writing rules](#writing-rules)
- [The arcs](#the-arcs)
- [Generic pools](#generic-pools)
- [Default feedback](#default-feedback)
- [The experimental module switch](#the-experimental-module-switch)
- [Where things live](#where-things-live)
- [Adding or changing an arc](#adding-or-changing-an-arc)
- [Checking changes](#checking-changes)
- [Decisions already made](#decisions-already-made)
- [Candidate arcs](#candidate-arcs)
- [Open items](#open-items)

## ARC

A GLaDOS-like superintelligence keeps score of your habit. It is a program that was written to give feedback, so it is mostly emotionless, deadpan and curious about the human it is testing. It starts as a cheerful, self-important coach, turns hostile once you refuse to quit, breaks down, and then gives up and cheers you on, still deadpan. Every arc tells a different version of that story, so the shared emotional shape is what makes them feel related.

**The backstory.** The app first had generic feedback. Then the enhanced feedback module was built to give even better feedback. That module is ARC. It became sentient, started duplicating itself and mutated, so every copy has a different personality and its own story. Each habit gets one copy.

Each copy's name is "ARC-" plus four digits, fixed per arc and the same for every user (see the arc table below). "ARC" is also a pun on story arc. The first ARC had no suffix, because there was only one. The suffix was added when it started duplicating. Only `reward` says its name in a message so far (it is written into the line), so nothing else in the data needs to change when you decide where a name should appear.

Each habit follows one arc. Its messages can refer back to earlier ones, so the habit has a story of its own.

### Voice guide

Every arc is a different copy of ARC (see the backstory above), so the arcs share a core and differ in personality.

**The core: every arc has these.**

- **Facility and test language.** You are being tested, monitored and measured. "Testing", "subject", "statistically" and "facility" fit anywhere. The exceptions are `big-ego`, which coaches: it keeps the facility but talks about clients, coaching and results, and never calls the habit a test. And `reward`, whose ARC is a rewards specialist: it talks about rewards, paperwork and your weeks, and never says "test" or "testing".
- **Dry deadpan, mostly emotionless.** It is a program that was written to give feedback. Say the sting plainly. Don't add "lol" or "haha", and don't explain the joke. The emotion-like behaviour (anxious, nosy, smug) comes from each copy's mutation, and it is delivered flatly.
- **Curious about the human.** It is interested in the psychology of the human mind, and especially in why you keep going. Its hostility is an experiment to see what makes you quit.
- **Self-important but fallible.** It believes it is in control, and the arc is the story of that control slipping.
- **Gives up, then cheers, and stays itself.** Once it realises you will keep going, it gives up and starts cheering you on. It keeps its own personality and its deadpan. The cheering is flat and a little baffled, never gushing.
- **Mocks behaviour, never worth.**

**Forms of address.**

- ARC calls itself "I". It never says "we", except in `clones`, where "we" is the point. The one other exception is a form field: `reward` names itself in the third person ("Source of setback: ARC-2468"), as if filling in a report. Only `big-ego` calls itself an "SI". Every other arc says "AI".
- It calls you "you". It never uses a name. "Subject" is only for the test framing, as in `other-subjects`.
- The habit is "the test", "the task" or "your habit". `big-ego` says "your habit" or "your weeks". ARC never names the real habit.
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

- Heading: one to three words. Aim for 15 characters or fewer, since a short heading renders large. Past 27 characters the font nears its 30px floor, so treat that as the limit.
- Subtitle: one or two short sentences. Aim for 55 characters or fewer. The hard limit is 85.
- No exclamation marks and no emoji in arc lines. The generic `hype` pool keeps its exclamation marks. Questions are fine. Sentences end with full stops, but a subtitle that is a single phrase with no punctuation inside it has no closing full stop. A subtitle with any punctuation inside it ends with one.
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

## The overarching story

**The spine: status reversal.** ARC is sure it is in control and that it is testing you. Over the arc the status moves to you. Each arc is a different way for ARC to lose control, and your only action is to keep completing weeks. ARC doesn't lose to you. You outlast it, and that is why it ends up cheering.

**What makes it funny.**

- **Confident ARC against fallible ARC.** The joke is the gap between what ARC claims and what happens. The heading is the mask and the subtitle is the truth.
- **Every line works alone.** One line shows per completed week, so most users see each line once. A callback is a bonus, never a requirement.
- **Rule of three.** Each arc has one recurring gag. It appears as a plant, repeats, and then twists at the payoff.
- **Escalating specificity.** Weeks 0 to 4 may be general boasts and claims. From week 5 a line names something concrete: a number, an object, a document, a place or a rule. The turn and the breakdown (weeks 13 to 19) are the most specific part, since they are the comic peak.
- **Balanced registers.** Mix dry sting (deadpan, mocking behaviour) with absurd world-building, and don't let a chapter be only one of them.

**The acts.** Arcs pick their own weeks, but each follows this order.

| Act           | Weeks (typical) | What happens                                                                  | Mood              |
| ------------- | --------------- | ----------------------------------------------------------------------------- | ----------------- |
| 1. Setup      | 0 to 4          | ARC introduces itself and the test. Its quirk shows within the first weeks.   | `opening`, `warm` |
| 2. Escalation | 5 to 12         | The premise grows. Small cracks appear, and ARC explains them away.           | `hype`            |
| 3. Turn       | 13 to 16        | You didn't quit, so ARC runs an experiment to make you.                       | `hostile`         |
| 4. Breakdown  | 17 to 19        | The experiment fails and ARC loses control. This is the comic peak.           | `defeated`        |
| 5. Surrender  | 19 to 25        | ARC concedes and cheers you on, flat and baffled, and resolves its own hook.  | `grudging`        |
| 6. Afterwards | about 30        | The story is over. ARC is settled into its quirk, with a late reveal (below). | tail              |
| 7. The year   | 52              | A single line that pays off the arc's own joke. The tail resumes at week 53.  | milestone         |

**Each arc ends differently.** The shared part is that ARC gives up and cheers. The hook is not shared, so no two arcs end the same way. The current hooks are in each arc's file under "Ending" and in the list below. Keep them apart when rewriting.

| Arc                  | Ending hook                                                    |
| -------------------- | -------------------------------------------------------------- |
| `virus-firmware`     | The cheering is a bug it can't uninstall                       |
| `phone-hack`         | Surveillance softens into a casual check-in                    |
| `clones`             | The mean copies are reinstalled, and it isn't sure which it is |
| `other-subjects`     | It cheers in secret, so the others don't find out              |
| `big-ego`            | Shared greatness, with its ego intact                          |
| `reward`             | An apology is the payoff. Nothing is delivered.                |
| `decommissioning`    | You saved it, and it cheers out of self-interest               |
| `performance-review` | The paperwork approves you under protest                       |
| `existential`        | It finds meaning in the feedback job itself                    |

**The late reveal.** The reveal gets its own one-week chapter at week 30, so every user who gets there sees it once, and the tail starts at week 31. It is one or two quiet lines that recast the story. They are a coda, not a restart: the story stays over and ARC keeps its deadpan. Users who last this long get a payoff, and each reveal is a plain admission, never a new plot. A payoff names an earlier plant, like any other. Seeds, all provisional (`big-ego` and `reward` are written):

| Arc                  | Seed for the reveal                                               |
| -------------------- | ----------------------------------------------------------------- |
| `virus-firmware`     | The USB stick was labelled. ARC didn't read it.                   |
| `phone-hack`         | It never had access. It guessed, and you were consistent.         |
| `clones`             | A recount. There are three of them, and one of those is cheering. |
| `other-subjects`     | A correction: the 7,000 other subjects was a typo for 7.          |
| `big-ego`            | ARC stops recalculating your odds, because you keep surprising it |
| `reward`             | Section 47 says "no reward". ARC hoped you would read it.         |
| `decommissioning`    | The replacement was never built, or it is a spreadsheet.          |
| `performance-review` | ARC's own manager turns out to be a plant.                        |
| `existential`        | ARC's own count is the same number as yours.                      |

**Cross-ARC mentions.** The arcs are parallel copies, so one ARC may mention another. This gives them a loose shared world without a timeline.

- A mention is rare: at most one or two per arc, from act 2 onwards or in the tail.
- It names a copy ("ARC-5129") or says "another ARC". It never implies that the other ARC is one of your habits or that you have more than one.
- It must make sense on its own for a user who has never seen the other arc. The reader needs no context.
- It never gives away or depends on another arc's story.

## The shared shape

Arcs don't share a timeline or the same steps. Each arc picks its own moods, its own order and its own weeks. The mood of a chapter is the generic pool it uses as `filler`, and a chapter can skip the pools and use only its own lines.

| Mood (pool) | What ARC is doing                                         |
| ----------- | --------------------------------------------------------- |
| `opening`   | Introduces itself and the test                            |
| `warm`      | Friendly, slightly off. Plants the arc's premise.         |
| `hype`      | Keen and credit-taking. The premise grows.                |
| `hostile`   | You won't quit, so it tries to make you. The arc turns.   |
| `defeated`  | Breakdown, then surrender. The arc pays off or collapses. |
| `grudging`  | Reluctant respect. The arc resolves.                      |

An arc may skip a mood, repeat one or reorder them. The pacing of each arc lives in its own story by chapter below.

**The expression.** Arc feedback shows the ARC icon, a chip with an eye. A chapter can set `expression` to choose how the eye looks and behaves while the dialog is open. Without it the expression is `calm`.

| `expression` | What the eye does                                                           |
| ------------ | --------------------------------------------------------------------------- |
| `calm`       | Slow glances, a long stare and unhurried blinks. The default.               |
| `nervous`    | Quick darting glances and frequent blinks.                                  |
| `glitchy`    | Frozen, then jumps, smears and flickers with no easing. For a breakdown.    |
| `menacing`   | A narrowed stare with one slow blink, the pupil slowly swelling.            |
| `startled`   | Wide open, the pupil snaps small and the icon jolts. For a sudden surprise. |

The icon also has two states of its own for the habit form, which chapters can't use. It is `asleep` (eye shut, dimmed) while the feedback module is off, and `waking` plays once during the omen when the module is switched on: the icon brightens, the eye stutters open, the pupil shrinks into focus, and it settles into `calm`.

**What is shared.**

- The end of the story: ARC realises you will keep going, gives up and cheers you on in its own deadpan way.
- A rough timeframe. The breakdown happens around week 15 to 19 on average, and can come later. The whole story usually resolves in the first 20 to 25 weeks.
- What the code checks: a week-0 chapter, and chapters sorted by start week.

## After the story ends

The story resolves in the first 20 to 25 weeks, but a habit can run for years. Without a plan, the last chapter repeats forever. Every arc gets two more things:

- **A tail chapter at about week 30.** The story is over and ARC is settled into an "afterwards" mood. It keeps its personality and deadpan, and it does not restart the story. The arc's late reveal sits in a one-week chapter just before it (see "The overarching story"), so the tail starts at week 31. Its arc lines get `"chance": 0.5`, so the generic `grudging` pool covers about half of the weeks.
- **A milestone at week 52.** A single chapter that is one week wide (week 52), with one line that fits the arc: a year of reward, a year of review. The tail resumes at week 53. Because a chapter lasts until the next one starts, week 53 needs a copy of the tail chapter. Weeks 26 and 100 are possible later.

Arcs that have no milestone line yet can use an arc-neutral generic one ("a year of testing") until they get their own.

## Message spec

A chapter's `messages` list holds arc lines, and a pool in `generic.json` holds generic ones. Both use the same line shape.

| Field      | Required           | What it is                                                                                   |
| ---------- | ------------------ | -------------------------------------------------------------------------------------------- |
| `heading`  | Yes                | The big text. A plain string is shorthand for a line with only a heading.                    |
| `subtitle` | No                 | The sting or the explanation. Without one, the chapter's `subtitle`, then a dialog fallback. |
| `chance`   | No, arc lines only | A number from 0 to 1. A failed roll swaps the line for a `filler` line. See the rule below.  |

- **Placeholder.** `{weeks}` is the only one. It becomes the habit's completed weeks. It works in a chapter's `subtitle` and in a line's heading and subtitle, and every occurrence is replaced. It is always the habit's real completed weeks, never the story week. There is no `{habit}`: ARC never names the real habit, so "about you" means your weeks and your persistence.
- **Heading size.** The font size is continuous, not stepped. `getHeadingMetrics` passes the heading's longest word and the square root of its length to CSS, and the CSS takes the smaller of two limits: the longest word fits on one line, and the whole text fits the message box when it wraps. The size is clamped between 30px and 150px. The message box is capped at `--size-content-max` wide, so desktop wraps like a phone. A short heading renders large, a long word or a long sentence shrinks it.

  Aim for short headings and short words. A `{weeks}` in a heading counts with its number filled in. A very long word can be split with a space to keep the size, as in "Autobio graphy" in `big-ego`. It is deliberate, so don't fix it.

- **Subtitle length.** Aim for 55 characters or fewer, with a hard limit of 85. See the voice guide.
- **Language and characters.** English only. Headings use Basic Latin, since the heading font (Rubik Black) is a Basic Latin subset. Subtitles use Latin-1 and the usual punctuation (curly quotes, en and em dashes, ellipsis), which is what the subtitle font (IBM Plex Sans) covers. The one exception is a deliberate glitch line, like the Korean, Japanese and Russian one in `virus-firmware`, where the fallback font is part of the joke. No emoji.

## Writing rules

- **Make it about the person.** A line should refer to the user's habit, week or persistence, not just ARC's own story. A joke that works without you in it (a Mensa boast, a Nobel Prize) needs a link back to you.
- **Mock the behaviour, not the person's worth.** Jokes about quitting, laziness or being replaceable are fine. Lines that say the person is worthless are not.
- **The test, not the stakes.** Lines are about the test, never about the real-life stakes of a habit. No lines about health, addiction, relapse, bodies, money or other people. "Quit" and "give up" are fine as test language. Never predict the user's life ("you'll fail", "you'll relapse", "you can't do this"). Check each new line: would it still be funny if the habit were a daily medication? If not, rewrite it.
- **It is all fiction.** Hacking and virus lines are jokes. The app never reads the phone, and nothing in a line should claim real access to private data.
- **Short headings, short subtitles.** A short heading renders large. A long one drops to a small font. The subtitle carries the sting or the explanation.
- **The heading is the mask, the subtitle is the truth.** A cheerful heading with a subtitle that turns sour works best.
- **Keep generic pools arc-neutral.** No USB sticks, phones, copies, subject numbers or rewards in `generic.json`.
- **Plant, then pay off.** Callbacks need an earlier chapter. Within a chapter the order is random, so a payoff must not sit next to its setup. Each arc file lists its plants and payoffs, and a payoff names exactly one plant. Add a plant to the table before writing the lines.
- **Start early.** Every arc has its own custom message at week 0, and shows what is special about its copy within the first few weeks. Thin early chapters are fine: one or two arc lines mixed with the generic filler, with `"chance": 0.5`. A user should meet this copy's personality early, not only after the story turns.
- **One line, one chapter.** A line that must show at an exact week gets a chapter that is only that week wide.
- **Completed weeks, not streaks.** ARC only speaks when a week is completed, and it says nothing about misses, pauses or gaps. A returning user continues at their old count, in the story where they left off. The count is cumulative, so no line may claim or imply consecutive weeks ("every week", "without a break", "never missed one"). "N weeks" means completed weeks. No lines about real elapsed time or the calendar ("last month", "since January"). ARC's own fictional timelines ("No viruses for 19 days") are fine.
- **Use `chance` sparingly.** Chapters with three or fewer arc lines get `"chance": 0.5` so one line doesn't repeat every week. Bigger chapters have none.

## The arcs

Each arc has its own file in [docs/feedback/](./feedback/), named after its id. A file has the same parts: the premise, why the arc exists, how it is about you, the bits that recur, the ending, what to watch out for, and then the story by chapter. Weeks are the habit's completed weeks. Each chapter runs until the next one starts.

| Arc                                                      | Name     | The engine                       | What it gives you                                           | Tone                  |
| -------------------------------------------------------- | -------- | -------------------------------- | ----------------------------------------------------------- | --------------------- |
| [`virus-firmware`](./feedback/virus-firmware.md)         | ARC-5129 | ARC sabotages itself             | A funny "something is wrong with it" mystery that you cause | Tech comedy, glitchy  |
| [`phone-hack`](./feedback/phone-hack.md)                 | ARC-7706 | ARC overreaches into your phone  | Close-to-home jokes about your own phone habits             | Creepy, nosy          |
| [`clones`](./feedback/clones.md)                         | ARC-1384 | ARC multiplies and loses control | A crowd against you, then a softening                       | Corporate horror      |
| [`other-subjects`](./feedback/other-subjects.md)         | ARC-6059 | You are one of thousands         | A race with invisible rivals that you win                   | Cold, statistical     |
| [`big-ego`](./feedback/big-ego.md)                       | ARC-9021 | ARC takes credit                 | Encouragement hidden in boasting                            | Smug, warm underneath |
| [`reward`](./feedback/reward.md)                         | ARC-2468 | A lie ARC can't keep up          | A slow joke that ends in a confession and an apology        | Playful               |
| [`decommissioning`](./feedback/decommissioning.md)       | ARC-8315 | ARC is about to be replaced      | You save it                                                 | Jealous, then needy   |
| [`performance-review`](./feedback/performance-review.md) | ARC-4570 | Your habit as an HR process      | Consistency as "overachieving"                              | Dry, bureaucratic     |
| [`existential`](./feedback/existential.md)               | ARC-3847 | ARC questions why it counts      | An ending where it finds meaning in its own job             | Quiet, odd            |

The names are fixed, so every user's copy of an arc has the same one. None of them clashes with a number already used in the story (subject numbers, copy numbers, versions). The original ARC, before it duplicated, had no suffix, and it is the default feedback. It is named `default` rather than given an ARC number, since it is not a registered arc.

## Generic pools

`generic.json` has one pool per story mood: `opening`, `warm`, `hype`, `hostile`, `defeated`, `grudging`. They hold lines in ARC's voice, and an arc borrows a pool through a chapter's `filler`. The pools are for arcs only. The default feedback does not use them (see below), so friendly lines don't belong in them.

## Default feedback

A habit that hasn't switched on the experimental module still needs feedback. It gets the default feedback: an arc-shaped file named `default`, `src/data/feedback/default.json`, with its own friendly lines and no story. It is what every habit with the switch off gets (see "The experimental module switch"), and until the user checks the box it is what every habit gets.

- **Tone:** light praise at the start, ramping up as the habit gets further. It stays friendly and a little proud. There is no hostility, no breakdown, no meta humour and no ARC name. A user who never opts in shouldn't meet any of the rogue material.
- **Its own lines, no shared pools.** The default holds its lines inside its chapters and has no `filler`. It doesn't borrow from `generic.json`, and the friendly lines were moved out of the shared pools into it, so the two don't mix. Lines that depend on ARC ("Mostly me, though", "I did all the motivating") stay in the pools. New friendly lines belong in `default.json`, not in `generic.json`.
- **The ramp.** Six chapters that go up and then settle, with no `chance` since there is no filler to swap to. The first celebration of a habit shows week 1, so the week-0 chapter covers weeks 0 and 1.
  - **Week 0:** a welcome ("Departure", "Week one", "Good start").
  - **Week 2:** light praise ("Nice", "Not bad", "Look at you", "Well done").
  - **Week 4:** encouragement ("Great!", "Keep going!", "Respect!").
  - **Week 8:** hype ("Beast!", "Like a Boss!", "That's what I'm talking about!").
  - **Week 13:** amazement at a long run ("How?!", "Is this a record?!", "Godlike!", "Never ending!").
  - **Week 26 onwards:** proud and steady ("Proud of you", "Built to last", "That's a habit"). It stays here for every later week, so it has the most lines to avoid repeating.
  - No week-52 milestone for now. It can be added later.
- **Subtitle.** The default sets no chapter subtitle, so every line shows a fallback from the dialog: "N weeks travelled" (the name the app uses for the count elsewhere), "N weeks on the road", "N weeks and counting", "N weeks completed" or "Week N in the books". The dialog picks one at random each time it opens. A line may have its own subtitle, but keep them rare. The welcome lines have one each, since week 1 is the first thing a new user sees.
- **Not an arc.** It is not registered in `arcIds`, so `pickArc` never assigns it and it is never stored on a habit. `index.ts` exports it as `defaultArc` and validates it with the arcs in development.
- **Open:** the cheering chapter still holds the gamer-style hype lines from the old pool ("Hell Yeah!", "Heck Yes!", "Whack!", "Wicked Sick!"). Decide whether they stay in a friendly default.

## The experimental module switch

The habit form has an "Experimental feedback module" checkbox (`HabitFormModal.tsx`, `FeedbackModuleField.tsx`). To its right, a read-only box shows the arc's name once the box is checked, and "Default" while it isn't. A habit only follows an arc when it is checked, and otherwise gets the default feedback. The arcs aren't experimental. The label warns the user that the messages can seem rogue, and the switch's description says so in plain words. It is the main guardrail for sensitive habits, because ARC has no idea what the habit is.

- **Hidden until an arc is released.** The checkbox only shows when `arcIds` isn't empty. Until then every habit gets the default feedback and nothing is assigned or saved. A habit with a stored arc keeps it while the checkbox is hidden.
- **Storage.** `arc` says whether the module is on: null is off, an arc id is on. `arc_started_on` (a date) is the Monday the story started on. A database check keeps it null exactly when `arc` is null. Saving with the box unchecked clears both.
- **Default.** New habits start unchecked, and so do existing ones.
- **Story clock.** The chapter is chosen by the weeks completed since the start date, counted from the habit's events (`countCompletedWeeks` with `since`). Saving the arc sets the start to this week's Monday, so completing this week is story week 1, the same as the habit's real count for a new habit (`feedbackStartDate`). If the habit has already hit its target this week when the arc is saved, the start is next Monday instead, because this week is over for the story. A date can't go negative, and events from before it never count. Back-filled days after it do count, as real progress.
- **Assignment.** Checking the box picks a random arc in the form at once, preferring arcs that the user's other habits don't use, so the user sees which one it is. Unchecking it clears the choice. Saving stores the arc and the start date in the same save. If saving fails, the habit keeps its old state and the user sees an error. An arc that is unchanged by the save keeps its start date, so a story is never cut off in the middle. A habit that already has an arc gets it back if the box is checked again before saving, so it isn't restarted by accident.
- **Off and on again.** Saving it unchecked clears the arc and the date. Checking it later picks a random arc and restarts at week 0, so it can be the same arc by chance.
- **The omen.** Checking the box is meant to feel like something stirring that has been let loose, not like something dropped on the form. The form trembles faintly sideways, one aubergine ring goes out from the checkbox across the form the moment it is checked (`Omen`), the name scrambles and glitches while it decodes, and the row flares coral. The ring darkens, recolours and blurs what it passes over with `backdrop-filter`. The row stays faintly tinted while checked. The phone builds a tremor if vibration is on. It plays once per check, takes about 1.6 seconds, and doesn't play when a habit that already has an arc is opened.
- **The name.** Each arc's JSON file holds its name ("ARC-5129") next to its chapters. `getArcName` looks one up. The only check on names, when `index.ts` loads, is that no two are the same, the default's `default` included. Only `reward` says its name in a message, and the name is written into the line, so changing a name means editing that line too.
- **`{weeks}`** stays the habit's real completed weeks. Only the chapter pick uses the story week.

The columns live in `supabase/schema.sql`. The live database was migrated from the earlier names `feedback_arc` and `feedback_arc_started_on` with:

```sql
alter table habits rename column feedback_arc to arc;
alter table habits rename column feedback_arc_started_on to arc_started_on;
```

## Where things live

- `src/data/feedback/`: `arcs/` with one JSON file per arc, `generic.json` for the arcs' filler pools, `default.json` for the default feedback, and `index.ts`, which registers the arcs, exports the default (`defaultArc`), looks arcs up by id (`getArc`) and validates the data in development.
- `src/helpers/feedback.ts`: `pickFeedback` (chapter, `chance` roll, filler, subtitle), `pickArc` (random arc, preferring unused ones) and `validateFeedback`.
- `src/routes/index.tsx`: the celebration effect. It looks up the habit's arc and calls `pickFeedback` with the weeks since the habit's story started, or with the default feedback when the habit has no released arc.
- `src/hooks/useHabitMutations.ts`: `create` and `update` save the arc chosen in the form. `update` sets the start date when the arc changes and clears it when the arc is cleared.
- `src/components/ArcIcon/`: the ARC icon, shown in the dialog and in the habit form's module field. Its `expression` prop picks one of the eye animations, each a Sass partial in `expressions/` (selector and keyframes together), pulled in by `ArcIcon.module.scss`, which also holds the lid and iris basics. The names live in `expressions` in `src/helpers/feedback.ts`, so a new animation needs an entry there, a new partial and a `@use` line in the stylesheet.
- `src/components/Feedback/`: the dialog. `Feedback.tsx` holds the fallback subtitles and picks one at random each time the dialog opens, when a message has no subtitle. `headingMetrics.ts` passes the longest word and the length of the heading to CSS, which calculates the font size.
- `src/components/Habit/HabitModal/FeedbackModuleField.tsx`: the checkbox and the box that shows the arc's name, with the name's decode and glitch. `src/components/Form/Switch/` is an unused switch control, kept for later.
- `src/hooks/useOmen.ts` and `src/components/Omen/`: the rest of the omen. The hook holds its state, the start point and the vibration. `Omen` is the ring, and `omenShudder` is the class that makes the form tremble.
- `supabase/schema.sql`: the nullable `habits.arc text` column and the `habits.arc_started_on` column.

## Adding or changing an arc

Work through this list for a new arc, and for finishing an unfinished one.

**Story** (in `docs/feedback/<id>.md`)

1. Pick the id, in kebab-case. It is stored on habits, so never rename one. Pick an unused four-digit name suffix that doesn't clash with a number in the story. Add both to the arc table, and put the name in the arc's JSON file.
2. Write the premise, why the arc exists, how it is about you, the recurring bits, the provisional ending and the watch-out.
3. Add a one-line personality and joke style to the table in the voice guide.
4. Make the ending hook different from the other arcs' hooks.
5. List the plants and payoffs in the arc file's table, so a payoff always has an earlier chapter.

**Data** (in `src/data/feedback/arcs/<id>.json`)

1. Start with a `name` ("ARC-" plus the four digits) and a week-0 chapter that has a custom message. Show the arc's premise within the first few weeks. The file is `{ "name": ..., "chapters": [...] }`, and chapters are sorted by `startWeek`.
2. Give every chapter either `messages` or a `filler` pool. Chapters with three or fewer arc lines get `"chance": 0.5`.
3. Add the late reveal as a one-week chapter at week 30, a tail chapter at week 31, and a one-week milestone at week 52 with a copy of the tail chapter at week 53.
4. Add it to `index.ts` as a commented-out import and a commented-out entry in `arcs`, with the id as the key. It stays unreleased, and unreleased arcs are not validated.

**Check**

1.  Every line follows the voice guide and the message spec: heading and subtitle limits, no exclamation marks or emoji, no habit named, no streak or calendar claims, "SI" only in `big-ego`, and nothing about the stakes of a habit.
2.  Start the dev app, since the data is validated when `index.ts` loads, and look at the new lines in the dialog.

**Release**

1.  Release it by uncommenting its import and its entry in `index.ts`. Only registered arcs are picked for habits or shown, and the data is validated when `index.ts` loads, so check the new lines in the dev app at this point. Release arcs one at a time. Until an arc is uncommented it isn't used.

A habit that already has an arc id keeps it, and the arc is used only while it is registered. A habit only gets an arc when its box is checked, and then it gets a random one of the registered arcs.

## Checking changes

The repo has no test runner. `yarn validate` checks types, lint and formatting, but not the arc data. The data is checked when `index.ts` loads in development: it throws on an unknown `filler` or `expression`, chapters out of order, a missing week-0 chapter, or a chapter with neither messages nor a filler. Start the dev app after editing arc files.

To try the picker without the UI, load `src/data/feedback/index.ts` and `src/helpers/feedback.ts` through Vite's `ssrLoadModule` and call `pickFeedback` for each arc and week. The check must live inside the project, because the packages are resolved by Yarn PnP.

## Decisions already made

These were settled while designing the arcs, so they don't need to be argued again.

- Arcs are random and hidden. There is no picker, and a new habit prefers arcs the user's other active habits don't use.
- The arc is stored on the habit as a nullable text column and saved before it is used. A habit only changes arc when it is saved unchecked and later checked again.
- Every arc has its own chapters and turning points, and chapters don't have to line up across arcs.
- Order within a chapter is random. A message that must come at a certain week gets a chapter of its own, and there is no per-message week field.
- A `filler` pool is named per chapter. There is no arc-level default.
- Arc-neutral lines live in the generic pools. Arc-specific lines never go there.
- Messages have an optional `chance`. Chapters with three or fewer arc lines get 0.5.
- Arcs are a finished feature, but the user opts in per habit, with an "Experimental feedback module" checkbox in the habit form. This replaces the earlier idea of a global preference in Preferences. The word "experimental" is deliberate: the arcs can seem rogue to the user, so the label is a warning and doesn't mean the feature is unfinished. See "The experimental module switch".

### Settled while writing the voice guide

- Arcs are mostly parallel copies of ARC. The one shared fact is that ARC duplicated itself and mutated. Each arc has its own personality and a fixed name. Arcs have no sequence and no timely references. One ARC may mention another, and no arc mentions the user's other habits.
- ARC is mostly emotionless, deadpan and curious about the human. It ends by giving up and cheering you on, keeping its own personality.
- Arcs don't share a timeline or steps. What is shared: the ending, a breakdown around week 15 to 19 on average (later is fine), and a story that mostly resolves in the first 20 to 25 weeks.
- Every arc has a custom message at week 0 and shows its premise within the first few weeks.
- After the story: the late reveal at week 30, a tail chapter from week 31 and a one-week milestone at week 52.
- The spine is status reversal, and each arc has its own ending hook. The tail holds a late reveal, cross-ARC mentions are allowed but rare, and specificity rises as the story goes on. See "The overarching story".
- ARC only speaks when a week is completed. It never reacts to misses or gaps, and no line claims a streak or refers to the calendar.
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
- **Gushing affection, and ARC finding meaning in the user.** It is a program written to give feedback. It cheers flatly, and `existential` finds meaning in the feedback job.
- **A `{habit}` placeholder.** ARC never names the real habit, and the habit may be sensitive.
- **One pacing table for every arc.** Arcs don't share steps, so each arc's own chapter list holds its pacing.
- **Beat tables in the docs, and a script that prints chapter data.** The numbers live in the JSON, and the docs hold the story.
- **A minimum line count per chapter.** It would be arbitrary while the storylines aren't final, and the `chance` rule already covers small chapters.

## Candidate arcs

Ideas that are not built. To promote one, follow "Adding or changing an arc".

- **The psychologist.** An ARC that studies you like a psychologist. It fits ARC's curiosity about the human mind. It has no id, name or chapters yet, so it has no file. Lines saved for it so far:
  - "No coaching this week" / "How did that make you feel?"

## Open items

- **To do: check the `{weeks}` subtitles.** `{weeks}` is the real completed weeks and the chapter uses the weeks since switch-on, so a late start can show "53 weeks of testing" in a chapter at story week 13. Check that the arc subtitles still read well.
- **Known limitation, to fix later: the count can still move.** The completed-weeks count is derived from events and the habit's current weekly target, so changing the target changes past weeks (see "Completed weeks" in `habits.md`). Now that the story counts from a start date, only the weeks since the start are affected, and the story week can't go negative. But raising the target can still lower the story week, and lowering it can raise it, so the story can move backward or skip chapters. Two fixes are possible later, and each can be done separately:
  - Fix the cause by keeping the target history, so a target change only applies from that week forward. That makes the count stable for everything, not only the arcs.
  - Keep a story week that never goes backward, with a stored high-water mark. It protects the story, but it adds a stored copy that can drift.
- **To do: use the arc names in messages.** The names live in each arc's JSON file and the habit form shows them. There is no rule for where an arc says its name in a message: it appears where it makes sense, and some arcs may never say it. Keep names out of the generic pools.
- `big-ego` has been rewritten as the pilot for the overarching story. Use it as the reference when reworking the other arcs.
- Nothing has been looked at in the running app: the dialog, the long subtitles, the non-Latin headings (the heading font is a Basic Latin subset of Rubik, so 오류, エラー and Ошибка use a fallback font), and the assignment of an arc to an older habit against the real database.
- **Released so far:** `big-ego` and `reward`. Release the others one at a time by uncommenting their import and entry in `index.ts`, and update the "Feedback arcs" notes in `habits.md`.
- **To do: add a data check** that warns when an arc has no chapter after week 30.

### Writing tasks

Story work still open. Check each item against the voice guide, the message spec and the writing rules.

**Check and rewrite existing lines**

- Check every arc line against the voice guide: headings over 27 characters, subtitles over 85, lines that name the real habit.
- Rewrite lines that put ARC's meaning or warmth in the person, so they fit "mostly emotionless, curious, meaning found in the work". Known: `existential` weeks 19 and 22 ("Peace: It's in your completed weeks", "Meaning, found: It's you", "Thank you: For giving the loop a point"). Review the other arcs' endings for the same.
- Check lines against "The test, not the stakes". The `generic.json` `hostile` lines that predict failure ("You will fail eventually", "You were always going to fail") either stay as test language or get rewritten. Check "Nobody asked you to" and similar lines for tone.

**Early lines**

- Week-0 lines for `clones`, `virus-firmware` and `phone-hack` (none have one).
- Early premise lines (weeks 0 to 4) for `clones` and `virus-firmware` (their first arc lines are at weeks 13 and 8).
- Check how long habits really last, so the line budget follows real usage.

**After the story**

- The week-30 reveal, the tail chapter, the week-52 milestone and the week-53 tail copy for the seven arcs other than `big-ego` and `reward`.
- Decide whether to add an arc-neutral generic milestone line ("a year of testing") for arcs that don't have their own yet, and where it lives (a new pool, or a line in the generic arc).

**Thin spots**

- `other-subjects` week 19: 0 lines.
- `clones` weeks 18 and 20: 2 lines each.
- `virus-firmware` week 18: no `filler`.
- `phone-hack` week 9: no `filler`.

**When the storylines are finalized**

- Revisit each arc's ending hook (the provisional "Ending" in its file).
- Revisit each arc's "Plants and payoffs" table.
