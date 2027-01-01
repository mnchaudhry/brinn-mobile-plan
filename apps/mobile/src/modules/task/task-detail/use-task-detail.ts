import { useState } from 'react';
import { useRouter } from 'expo-router';
import { completeTask, dropTask, reopenTask, toggleStep } from '@brinn/domain/actions/tasks';
import { type Task } from '@brinn/domain/entities/entities.types';
import { formatAdded, formatReminder } from '@brinn/domain/rules/plans/index';
import { uncapitalise } from '@brinn/domain/rules/times/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useToday } from '@/hooks/use-today';
import { smile } from '@/lib/gaze';
import { useStyles } from '@/theme/use-styles';
import { createTaskDetailStyles } from './task-detail.styles';

export const useTaskDetail = ({ task }: { task: Task }) => {
  const { id, reminder, steps } = task;
  const router = useRouter();
  const deps = useActionDeps();
  const { today } = useToday();
  const { styles } = useStyles(createTaskDetailStyles);
  const [isEditing, setIsEditing] = useState(false);
  const reminderText = reminder ? formatReminder(reminder) : 'No reminder';

  const finish = async () => {
    await completeTask({ id }, deps);
    smile();
    router.navigate('/plans');
  };

  const drop = async () => {
    await dropTask({ id }, deps);
    router.navigate('/plans');
  };

  return {
    styles,
    steps,
    isDone: task.status === 'done',
    isEditing,
    reminderTitle: reminder?.kind === 'time' ? `Reminder ${uncapitalise(reminderText)}` : reminderText,
    reminderNote: reminder ? 'Tap to change it' : 'Tap to add one',
    added: formatAdded(task.createdAt, today),
    openEdit: () => setIsEditing(true),
    closeEdit: () => setIsEditing(false),
    toggle: (stepId: string) => void toggleStep({ taskId: id, stepId }, deps),
    finish: () => void finish(),
    drop: () => void drop(),
    reopen: () => void reopenTask({ id }, deps),
  };
};
