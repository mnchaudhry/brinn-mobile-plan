import { clearReminder, setReminder, updateTask } from '@brinn/domain/actions/tasks';
import { type Reminder, type Task } from '@brinn/domain/entities/entities.types';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useToday } from '@/hooks/use-today';
import { isReminderReady, tidyReminder } from '../task.utils';
import { useTaskDraft } from '../use-task-draft';

export const useTaskSheet = ({ task, onClose }: { task: Task; onClose: () => void }) => {
  const deps = useActionDeps();
  const { today } = useToday();
  const draft = useTaskDraft({ due: task.due, reminder: task.reminder, today });

  const keep = async (reminder: Reminder | null) => {
    await updateTask({ id: task.id, due: draft.due, dueTime: draft.due === null ? null : task.dueTime }, deps);
    await (reminder ? setReminder({ taskId: task.id, reminder }, deps) : clearReminder({ taskId: task.id }, deps));
    onClose();
  };

  return {
    draft,
    canSave: isReminderReady(draft.reminder),
    save: () => void keep(tidyReminder(draft.reminder)),
    removeReminder: () => void keep(null),
  };
};
