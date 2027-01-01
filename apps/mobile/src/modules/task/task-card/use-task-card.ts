import { type Task } from '@brinn/domain/entities/entities.types';
import { formatDue } from '@brinn/domain/rules/plans/index';
import { usePeople } from '@/hooks/use-people';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createTaskCardStyles } from './task-card.styles';

export const useTaskCard = ({ task }: { task: Task }) => {
  const { styles } = useStyles(createTaskCardStyles);
  const { today } = useToday();
  const person = usePeople().find(({ id }) => id === task.personIds[0]);

  return { styles, due: formatDue(task, today), personName: person?.name };
};
