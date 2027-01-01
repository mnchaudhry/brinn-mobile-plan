import { BackHeader } from '@/components/back-header';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { useTaskMissing } from './use-task-missing';

export const TaskMissing = () => {
  const { openPlans } = useTaskMissing();

  return (
    <Screen header={<BackHeader />}>
      <EmptyState text="This task isn’t here any more." action="See your plans" onAction={openPlans} />
    </Screen>
  );
};
