// External
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Utilities
import { feedbackStartDate } from '../helpers/completedWeeks';
import { toHabit } from '../helpers/mappers';
import { currentWeekStart } from '../helpers/week';

// Hooks
import { eventsKey } from './useEventsQuery';
import { habitsKey } from './useHabitsQuery';
import { useUserId } from './useUserId';

// Miscellaneous
import { supabase } from '../lib/supabase';

// Types
import type { Events, Habit, Habits, Weekday } from '../types/types';

export interface HabitFormData {
  arc: null | string;
  goalDescription: string;
  goalMonths: null | number;
  name: string;
  plannedDays: Weekday[];
  weeklyTarget: number;
}

const columns =
  'id, name, planned_days, weekly_target, goal_description, goal_months, arc, arc_started_on, active, created_at';

/** Creates, edits, and archives habits. */
export const useHabitMutations = () => {
  const queryClient = useQueryClient();
  const userId = useUserId();

  /* eslint-disable perfectionist/sort-objects */
  const create = useMutation<Habit, Error, HabitFormData>({
    retry: false,
    mutationFn: async ({
      arc,
      goalDescription,
      goalMonths,
      name,
      plannedDays,
      weeklyTarget,
    }) => {
      // user_id fills itself in from the signed-in user. A new habit has no
      // events, so its story starts this week.
      const { data, error } = await supabase
        .from('habits')
        .insert({
          arc: arc,
          arc_started_on: arc === null ? null : currentWeekStart(),
          goal_description: goalDescription,
          goal_months: goalMonths,
          name,
          planned_days: plannedDays,
          weekly_target: weeklyTarget,
        })
        .select(columns)
        .single();

      if (error) throw error;
      return toHabit(data);
    },
    onSuccess: (habit) => {
      queryClient.setQueryData<Habits>(habitsKey(userId), (old) => [
        habit,
        ...(old ?? []),
      ]);
    },
  });

  const update = useMutation<Habit, Error, Habit>({
    retry: false,
    mutationFn: async (habit) => {
      // A new arc starts its story this week, or next week if the habit has
      // already hit its target this week. Clearing the arc clears the date. An
      // unchanged arc keeps its date, so its story is never cut off.
      const previous = queryClient
        .getQueryData<Habits>(habitsKey(userId))
        ?.find((item) => item.id === habit.id);

      let { arcStartedOn } = habit;
      if (habit.arc === null) {
        arcStartedOn = null;
      } else if (habit.arc !== previous?.arc) {
        arcStartedOn = feedbackStartDate(
          habit,
          queryClient.getQueryData<Events>(eventsKey(userId)) ?? [],
        );
      }

      const { data, error } = await supabase
        .from('habits')
        .update({
          active: habit.active,
          arc: habit.arc,
          arc_started_on: arcStartedOn,
          goal_description: habit.goalDescription,
          goal_months: habit.goalMonths,
          name: habit.name,
          planned_days: habit.plannedDays,
          weekly_target: habit.weeklyTarget,
        })
        .eq('id', habit.id)
        .select(columns)
        .single();

      if (error) throw error;
      return toHabit(data);
    },
    // The habits query only holds active habits, so an archived (inactive)
    // habit is dropped from the cache; an active one is replaced in place.
    onSuccess: (habit) => {
      queryClient.setQueryData<Habits>(habitsKey(userId), (old) =>
        habit.active
          ? (old ?? []).map((item) => (item.id === habit.id ? habit : item))
          : (old ?? []).filter((item) => item.id !== habit.id),
      );
    },
  });

  const archive = (
    habit: Habit,
    options?: Parameters<typeof update.mutate>[1],
  ) => {
    update.mutate({ ...habit, active: false }, options);
  };
  /* eslint-enable perfectionist/sort-objects */

  return { archive, create, update };
};
