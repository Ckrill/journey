// External
import { useMutation, useQueryClient } from '@tanstack/react-query';

// Utilities
import { pickArc } from '../helpers/feedback';
import { toHabit } from '../helpers/mappers';

// Hooks
import { habitsKey } from './useHabitsQuery';
import { useUserId } from './useUserId';

// Data
import { feedbackArcIds } from '../data/feedback';

// Miscellaneous
import { supabase } from '../lib/supabase';

// Types
import type { Habit, Habits, Weekday } from '../types/types';

export interface HabitFormData {
  goalDescription: string;
  goalMonths: null | number;
  name: string;
  plannedDays: Weekday[];
  weeklyTarget: number;
}

const columns =
  'id, name, planned_days, weekly_target, goal_description, goal_months, feedback_arc, active, created_at';

/** Creates, edits, and archives habits. */
export const useHabitMutations = () => {
  const queryClient = useQueryClient();
  const userId = useUserId();

  /* eslint-disable perfectionist/sort-objects */
  const create = useMutation<Habit, Error, HabitFormData>({
    retry: false,
    mutationFn: async ({
      goalDescription,
      goalMonths,
      name,
      plannedDays,
      weeklyTarget,
    }) => {
      // user_id fills itself in from the signed-in user.
      const inUse = (
        queryClient.getQueryData<Habits>(habitsKey(userId)) ?? []
      ).map((habit) => habit.feedbackArc);

      const { data, error } = await supabase
        .from('habits')
        .insert({
          feedback_arc: pickArc(feedbackArcIds, inUse) ?? null,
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
      const { data, error } = await supabase
        .from('habits')
        .update({
          active: habit.active,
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

  // Gives an older habit its story the first time it celebrates. It is saved
  // before use so the habit never ends up following two different arcs.
  const assignArc = useMutation<Habit, Error, Habit>({
    retry: false,
    mutationFn: async (habit) => {
      const inUse = (
        queryClient.getQueryData<Habits>(habitsKey(userId)) ?? []
      ).map((item) => item.feedbackArc);
      const feedbackArc = pickArc(feedbackArcIds, inUse);
      if (!feedbackArc) throw new Error('There are no feedback arcs');

      const { data, error } = await supabase
        .from('habits')
        .update({ feedback_arc: feedbackArc })
        .eq('id', habit.id)
        .select(columns)
        .single();

      if (error) throw error;
      return toHabit(data);
    },
    onSuccess: (habit) => {
      queryClient.setQueryData<Habits>(habitsKey(userId), (old) =>
        (old ?? []).map((item) => (item.id === habit.id ? habit : item)),
      );
    },
  });
  /* eslint-enable perfectionist/sort-objects */

  return { archive, assignArc, create, update };
};
