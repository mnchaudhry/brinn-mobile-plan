import { completeOnboarding } from '@brinn/domain/actions/settings';
import { useDataContext } from '@/hooks/use-data-context';
import { useSettings } from '@/hooks/use-settings';
import { useStartOverAt } from '@/hooks/use-start-over-at';

export const useDevMenu = ({ onClose }: { onClose: () => void }) => {
  const { startOverAt } = useStartOverAt();
  const { deps, reseed } = useDataContext();
  const { settings } = useSettings();

  const resetData = async () => {
    await reseed('sample');
    onClose();
  };

  const emptyData = async () => {
    await reseed('empty');
    onClose();
  };

  const replayOnboarding = async () => {
    onClose();
    await deps.repositories.settings.clear();
    startOverAt('/start');
  };

  const skipOnboarding = async () => {
    onClose();
    await completeOnboarding({ morningAt: settings.morningAt, eveningAt: settings.eveningAt }, deps);
    startOverAt('/today');
  };

  return {
    actions: [
      { title: 'Reset to sample data', run: () => void resetData() },
      { title: 'Empty data', run: () => void emptyData() },
      { title: 'Replay onboarding', run: () => void replayOnboarding() },
      { title: 'Skip onboarding', run: () => void skipOnboarding() },
    ],
  };
};
