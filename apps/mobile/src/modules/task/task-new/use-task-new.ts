import { useState } from 'react';
import { useRouter } from 'expo-router';
import { createTask } from '@brinn/domain/actions/tasks';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useToday } from '@/hooks/use-today';
import { smile } from '@/lib/gaze';
import { isReminderReady, tidyReminder } from '../task.utils';
import { useTaskDraft } from '../use-task-draft';

export const useTaskNew = () => {
  const router = useRouter();
  const deps = useActionDeps();
  const { today } = useToday();
  const draft = useTaskDraft({ due: today, reminder: null, today });
  const [title, setTitle] = useState('');

  const save = async () => {
    const result = await createTask({ title, due: draft.due, reminder: tidyReminder(draft.reminder) }, deps);
    if (!result.ok) return;
    smile();
    router.replace(`/task/${result.value.id}`);
  };

  return { draft, title, setTitle, canSave: title.trim().length > 0 && isReminderReady(draft.reminder), save: () => void save() };
};
