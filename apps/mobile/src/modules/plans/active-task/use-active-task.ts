import { useRouter } from 'expo-router';
import { type Task } from '@brinn/domain/entities/entities.types';
import { getDueNote } from '@brinn/domain/rules/plans/index';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { getNextLine } from '../plans.utils';
import { createActiveTaskStyles } from './active-task.styles';

export const useActiveTask = ({ task }: { task: Task }) => {
  const { id, steps, title } = task;
  const router = useRouter();
  const { today } = useToday();
  const { styles } = useStyles(createActiveTaskStyles);
  const due = getDueNote(task, today);
  const next = getNextLine(task);
  const progress = `${steps.filter(({ done }) => done).length} of ${steps.length} steps done`;

  return { styles, due, next, label: [title, due, progress, next].filter(Boolean).join('. '), open: () => router.push(`/task/${id}`) };
};
