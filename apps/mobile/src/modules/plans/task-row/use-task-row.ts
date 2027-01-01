import { useRouter } from 'expo-router';
import { type Task } from '@brinn/domain/entities/entities.types';
import { formatAddedMonth } from '@brinn/domain/rules/plans/index';
import { usePeople } from '@/hooks/use-people';
import { usePersonColor } from '@/hooks/use-person-color';
import { useToday } from '@/hooks/use-today';
import { getNextLine } from '../plans.utils';

export const useTaskRow = ({ task }: { task: Task }) => {
  const router = useRouter();
  const { today } = useToday();
  const { getPersonColor } = usePersonColor();
  const known = usePeople().find(({ id }) => id === task.personIds[0]);
  const isSomeday = task.status === 'someday';

  const open = () => (isSomeday && known ? router.push(`/person/${known.id}`) : router.push(`/task/${task.id}`));

  return {
    note: isSomeday ? formatAddedMonth(task.createdAt, today) : getNextLine(task),
    person: known && !isSomeday && task.title.includes(known.name) ? known : null,
    color: known && getPersonColor(known.id),
    open,
  };
};
