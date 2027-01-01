import { useState } from 'react';
import { searchEverything } from '@brinn/domain/rules/search/index';
import { useEntries } from '@/hooks/use-entries';
import { useGoals } from '@/hooks/use-goals';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';
import { useSearchStore } from '@/stores/search-store';

export const useSearchScreen = () => {
  const people = usePeople();
  const plans = usePlans();
  const tasks = useTasks();
  const goals = useGoals();
  const entries = useEntries();
  const { today } = useToday();
  const remember = useSearchStore((state) => state.remember);
  const [query, setQuery] = useState('');
  const word = query.trim();
  const results = searchEverything({ query, today, people, plans, tasks, goals, entries });

  const keep = () => {
    if (word && results.length > 0) remember(word);
  };

  return { query, setQuery, word, results, keep };
};
