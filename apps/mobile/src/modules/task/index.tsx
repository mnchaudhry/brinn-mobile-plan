import { TaskDetail } from './task-detail';
import { TaskMissing } from './task-missing';
import { TaskNew } from './task-new';
import { useTaskScreen } from './use-task-screen';

export const TaskScreen = () => {
  const { isNew, task } = useTaskScreen();

  if (isNew) return <TaskNew />;
  return task ? <TaskDetail task={task} /> : <TaskMissing />;
};
