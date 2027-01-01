import { getActiveTasks, groupPlans } from '@brinn/domain/rules/plans/index';
import { usePlans } from '@/hooks/use-plans';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';

export const usePlansScreen = () => {
  const tasks = useTasks();
  const plans = usePlans();
  const { today } = useToday();
  const [main, ...active] = getActiveTasks(tasks);

  return {
    main,
    active,
    waiting: tasks.filter(({ status }) => status === 'waiting'),
    someday: tasks.filter(({ status }) => status === 'someday'),
    groups: groupPlans(plans, today),
  };
};
