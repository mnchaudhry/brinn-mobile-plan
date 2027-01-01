import { sortByTouch } from '@brinn/domain/rules/people/index';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useToday } from '@/hooks/use-today';

export const usePeopleRow = () => {
  const people = usePeople();
  const entries = useEntries();
  const plans = usePlans();
  const { today } = useToday();
  const cards = sortByTouch(people, { entries, plans, today });

  return { cards };
};
