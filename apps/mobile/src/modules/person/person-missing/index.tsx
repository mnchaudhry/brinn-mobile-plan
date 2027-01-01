import { BackHeader } from '@/components/back-header';
import { EmptyState } from '@/components/empty-state';
import { Screen } from '@/components/screen';
import { usePersonMissing } from './use-person-missing';

export const PersonMissing = () => {
  const { openPeople } = usePersonMissing();

  return (
    <Screen header={<BackHeader />}>
      <EmptyState text="I don’t know this person yet." action="See your people" onAction={openPeople} />
    </Screen>
  );
};
