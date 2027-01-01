import { useRouter } from 'expo-router';
import { completeTask, reopenTask } from '@brinn/domain/actions/tasks';
import { getEntryTitle, isWritten } from '@brinn/domain/rules/entries/index';
import { getDueNote, getNextPlan, getTasksForToday } from '@brinn/domain/rules/plans/index';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useTasks } from '@/hooks/use-tasks';
import { useToday } from '@/hooks/use-today';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createTodayStyles } from '../today.styles';

export const useTodayContent = () => {
  const router = useRouter();
  const deps = useActionDeps();
  const { styles } = useStyles(createTodayStyles);
  const { today, minutesNow } = useToday();
  const entry = useEntries().find((item) => item.date === today && isWritten(item));
  const plan = getNextPlan(usePlans(), today, minutesNow);
  const hasPeople = usePeople().length > 0;
  const openSheet = useAddSheetStore((state) => state.openSheet);
  const tasks = getTasksForToday(useTasks(), today).map((task) => ({ id: task.id, title: task.title, note: getDueNote(task, today), isDone: task.status === 'done' }));
  const title = entry ? getEntryTitle(entry) : null;
  const written = entry?.locked ? 'Locked page' : title;

  const toggle = (id: string, isDone: boolean) => void (isDone ? reopenTask({ id }, deps) : completeTask({ id }, deps));

  return {
    styles,
    written,
    plan,
    tasks,
    hasPeople,
    isEmpty: !entry && !plan && tasks.length === 0 && !hasPeople,
    openPage: () => router.push(`/day/${today}`),
    toggle,
    startWriting: () => openSheet(),
  };
};
