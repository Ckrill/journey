# Habit tracker design

Design notes for habits, events, completed weeks and the weekly view. The data lives in Supabase (`supabase/schema.sql`).

## Data model

- The `habits` table holds `name`, `weeklyTarget` (1 to 7 days per week), `plannedDays`, `goalDescription`, `goalMonths`, `active` and `createdAt`. The database uses snake_case and `src/helpers/mappers.ts` converts to camelCase.
- The `events` table has one row per habit per day (`habitId`, `date`). A `unique (habit_id, date)` constraint means toggling a day off deletes exactly one event.
- Events store plain calendar dates (`YYYY-MM-DD`, no time or offset), so a date never shifts when read in another time zone.
- Archiving a habit sets `active: false`. It disappears from the week view, but its events stay intact.
- Row-level security isolates each user's data. Nothing is shared between users.

## Completed weeks

Habits have a weekly target, so the unit is weeks. A week is completed when its event count is at least `weeklyTarget`. A habit's count is the number of completed weeks anywhere in its history. The weeks don't need to be consecutive, and a missed week costs nothing. The app calls this count "weeks travelled".

1. Group a habit's events by ISO week.
2. Count the weeks that hit the habit's current `weeklyTarget`.

The current week counts as soon as its target is met.

Example: "Exercise" with `weeklyTarget: 3`.

- This week: 2/3, not counted yet.
- Last week: 4/3, completed.
- Two weeks ago: 3/3, completed.
- Three weeks ago: 1/3, not counted.
- Four weeks ago: 5/3, completed. The count is 3.

Each habit has its own count. The count uses the habit's current `weeklyTarget`, so changing the target changes past weeks retroactively.

### Storage

The count is never stored. It is a pure function of a habit's events and its `weeklyTarget`. A stored copy would be a second source of truth that can drift, so it re-derives whenever events or the target change. See `src/helpers/completedWeeks.ts`.

## Weekly view

- The home route (`/`) shows the active habits, each with a row of day cells for the selected week.
- Tapping a cell toggles that day's event. The cell is disabled while the request is in flight, so a double tap can't race a create against a delete.
- Habits are listed newest first (`createdAt` descending), here and on the Journey page. The habits query orders them in the database, and the create and update mutations keep that order in the cache.
- Hitting a habit's weekly target for the week triggers the `Feedback` celebration. See [Feedback arcs](#feedback-arcs). The story and intentions behind the messages are in [feedback-arcs.md](./feedback-arcs.md).
- The + Add habit button opens the habit form modal empty. Tapping a habit opens the same modal pre-filled to edit or archive it. The modal is the only habit editor.

## Feedback arcs

The celebration text follows a story, in a GLaDOS-like voice. Each habit follows one arc, so its messages can refer back to earlier ones.

- The arc is stored on the habit (`habits.feedback_arc`) and picked at random, preferring arcs the user's other active habits don't use. There is no picker in the UI. Arc ids are stored, so don't rename them. An unknown id counts as no arc.
- Arcs are released one at a time, and none is released yet (see the last point), so none of this runs. For a released arc, a new habit gets a random released arc when it is created. An older habit without one gets it at its next celebration. The arc is saved before it is used, so a habit never switches arcs. If saving fails, that celebration shows a message from the default feedback and tries again next time.
- Each arc is a JSON file in `src/data/feedback/arcs/`, registered in `index.ts`. It is a list of chapters sorted by `startWeek`, with the first at week 0. A chapter runs until the next one starts, and arcs don't share turning points. The chapter is chosen by the habit's completed-weeks count.
- A chapter has `messages` (plain strings or `{ heading, subtitle }`), an optional default `subtitle` (`{weeks}` is replaced by the count) and an optional `filler`, the name of a pool in `generic.json`.
- A message with a `chance` from 0 to 1 is replaced by a random line from the chapter's `filler` when the roll fails. Without `chance` it is always shown. A chapter with no messages only uses its filler. Without a `filler`, `chance` has no effect.
- To show a message at an exact week, give it a chapter that is only that week wide. Messages inside a chapter appear in random order.
- `generic.json` holds arc-neutral lines in the pools `opening`, `warm`, `hype`, `hostile`, `defeated` and `grudging`. They are only the arcs' `filler`, and nothing in them may refer to a specific arc.
- `default.json` is the default feedback: an arc-format file with its own friendly lines and no `filler`. It is used for a habit with no valid arc, it is not registered as an arc, and `src/data/feedback/index.ts` exports it as `defaultArc`.
- JSON imports can't be type-checked for pool names or chapter order, so `index.ts` validates the data in development and throws if it is wrong.
- Planned: a habit will only follow an arc when the user turns on the "Experimental feedback modules" switch in the habit form. The name is a warning that the messages can seem rogue, not a sign that the feature is unfinished. It isn't built yet, and no arc is released: an arc is only picked or shown once its import and entry are uncommented in `src/data/feedback/index.ts`, so every habit gets the default feedback and no arc is assigned or saved. A habit that already has a stored arc keeps the value, but it isn't used while the arc is unreleased. See "Open items" in [feedback-arcs.md](./feedback-arcs.md).

## Week navigation

- Weeks follow ISO 8601 and run Monday to Sunday regardless of device locale. Completed-week grouping uses the same boundaries.
- The device's local clock decides what "today" and the current week are.
- The selected week is the `week` search param on `/` (for example `/?week=2026-06-08`). No param means the current week.
- A switcher offers previous, next and a shortcut back to the current week, and swiping the pager also changes weeks.
- Next is disabled on the current week, so you can't navigate into the future.
- Past weeks are editable, so you can back-fill or correct a day. The cell writes or deletes the event for that exact date.
- The completed-weeks count always covers all weeks, regardless of which week is being viewed.
- There is no history view. Week navigation replaces a timeline.

### Data fetching

- The app fetches all of the user's events once, in pages of 1000, and caches them with TanStack Query. The week grid and the completed-weeks counts both derive from that array on the client, so changing weeks makes no requests.
- The query fetches only active habits (`active = true`), so archived habits never reach the client.
