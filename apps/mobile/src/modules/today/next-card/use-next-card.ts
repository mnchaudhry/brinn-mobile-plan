import { useRouter } from 'expo-router';
import { type Plan } from '@brinn/domain/entities/entities.types';
import { getPlanNote, getRelatedTask } from '@brinn/domain/rules/plans/index';
import { formatTime } from '@brinn/domain/rules/times/index';
import { usePeople } from '@/hooks/use-people';
import { useTasks } from '@/hooks/use-tasks';
import { useStyles } from '@/theme/use-styles';
import { createNextCardStyles } from './next-card.styles';

export const useNextCard = ({ plan }: { plan: Plan }) => {
  const router = useRouter();
  const { styles } = useStyles(createNextCardStyles);
  const person = usePeople().find(({ id }) => id === plan.personIds[0]);
  const task = getRelatedTask(plan, useTasks());

  const open = () => {
    if (task) router.push(`/task/${task.id}`);
    else if (person) router.push(`/person/${person.id}`);
  };

  return { styles, heading: `Next, at ${formatTime(plan.time ?? '00:00')}`, note: getPlanNote(plan), personName: person?.name, canOpen: Boolean(task ?? person), open };
};
