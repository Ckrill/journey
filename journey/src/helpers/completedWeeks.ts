// Utilities
import {
  countEventsPerWeek,
  currentWeekStart,
  shiftWeek,
  weekStartOf,
} from './week';

// Types
import type { Events, Habit } from '../types/types';

/**
 * Counts the weeks in which a habit hit its weeklyTarget, live from events.
 * The weeks don't need to be consecutive.
 * @param habit The habit to count for.
 * @param events The user's events.
 * @param since Only count events on or after this date. Pass a Monday, so no
 * week is cut in two.
 */
export const countCompletedWeeks = (
  habit: Habit,
  events: Events,
  since?: string,
): number => {
  const dates = events
    .filter(
      (event) =>
        event.habitId === habit.id &&
        (since === undefined || event.date >= since),
    )
    .map((event) => event.date);

  let count = 0;
  for (const eventCount of countEventsPerWeek(dates).values()) {
    if (eventCount >= habit.weeklyTarget) count++;
  }
  return count;
};

/**
 * The Monday a habit's feedback story starts on when it is switched on now.
 * That is this week, so completing this week is story week 1, unless the habit
 * has already hit its target this week. Then this week is over for the story,
 * and it starts next week.
 * @param habit The habit, with the weeklyTarget it is being saved with.
 * @param events The user's events.
 */
export const feedbackStartDate = (habit: Habit, events: Events): string => {
  const thisWeek = currentWeekStart();
  const done = events.filter(
    (event) =>
      event.habitId === habit.id && weekStartOf(event.date) === thisWeek,
  ).length;

  return done >= habit.weeklyTarget ? shiftWeek(thisWeek, 1) : thisWeek;
};
