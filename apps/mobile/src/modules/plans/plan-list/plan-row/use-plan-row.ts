import { useRouter } from 'expo-router';
import { type Plan } from '@brinn/domain/entities/entities.types';
import { formatShortDayMonth, formatShortWeekday } from '@brinn/domain/rules/dates';
import { getPlanNote, getRelatedTask } from '@brinn/domain/rules/plans/index';
import { formatTime } from '@brinn/domain/rules/times/index';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';

export const usePlanRow = ({ plan, isThisWeek }: { plan: Plan; isThisWeek: boolean }) => {
  const { date, time, personIds } = plan;
  const router = useRouter();
  const { today } = useToday();
  const task = getRelatedTask(plan, useTasks());
  const personId = personIds[0];
  const clock = time ? formatTime(time) : '';

  const open = () => {
    if (task) router.push(`/task/${task.id}`);
    else if (personId) router.push(`/person/${personId}`);
    else router.push(`/day/${date}`);
  };

  return {
    day: date === today ? 'Today' : formatShortWeekday(date),
    detail: isThisWeek ? clock : formatShortDayMonth(date),
    note: getPlanNote(plan),
    open: task || personId || time ? open : undefined,
  };
};
