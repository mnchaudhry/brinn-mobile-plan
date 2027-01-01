import { useMemo } from 'react';
import { evaluateAchievements } from '@brinn/domain/rules/achievements/index';
import { useDataStore } from '@/stores/data-store';
import { useEntries } from './use-entries';
import { useGoals } from './use-goals';
import { usePeople } from './use-people';
import { useTasks } from './use-tasks';
import { useToday } from './use-today';

export const useAchievements = () => {
  const stored = useDataStore((state) => state.achievements);
  const entries = useEntries();
  const goals = useGoals();
  const people = usePeople();
  const tasks = useTasks();
  const { today } = useToday();

  return useMemo(() => evaluateAchievements({ achievements: stored, today, entries, goals, people, tasks }), [stored, today, entries, goals, people, tasks]);
};
