import { useState } from 'react';
import { completeTask, createTask, reopenTask } from '@brinn/domain/actions/tasks';
import { getDueNote, getSmallThings } from '@brinn/domain/rules/plans/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';

export const useSmallThings = () => {
  const deps = useActionDeps();
  const { today } = useToday();
  const tasks = useTasks();
  const [addedIds, setAddedIds] = useState<readonly string[]>([]);
  const rows = getSmallThings(tasks, today).map((task) => ({
    id: task.id,
    title: task.title,
    note: addedIds.includes(task.id) ? 'Just added' : getDueNote(task, today),
    isDone: task.status === 'done',
  }));

  const add = async (title: string) => {
    const result = await createTask({ title }, deps);
    if (result.ok) setAddedIds((ids) => [...ids, result.value.id]);
  };

  return {
    rows,
    add: (title: string) => void add(title),
    toggle: (id: string, isDone: boolean) => void (isDone ? reopenTask({ id }, deps) : completeTask({ id }, deps)),
  };
};
