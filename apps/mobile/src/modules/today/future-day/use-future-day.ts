import { useGoals } from '@/hooks/use-goals';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { getFutureDayView } from './future-day.utils';

export const useFutureDay = ({ date }: { date: string }) => {
  const { today } = useToday();
  const plans = usePlans();
  const people = usePeople();
  const goals = useGoals();
  const tasks = useTasks();
  const openSheet = useAddSheetStore((state) => state.openSheet);

  return { view: getFutureDayView({ date, today, plans, people, goals, tasks }), addPlan: () => openSheet({ date }) };
};
