import { useState } from 'react';
import { updateSettings } from '@brinn/domain/actions/settings';
import { useAchievements } from '@/hooks/use-achievements';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useSettings } from '@/hooks/use-settings';
import { smile } from '@/lib/gaze';
import { ROLL_KEY } from './achievements.constants';

export const useAchievementsScreen = () => {
  const deps = useActionDeps();
  const achievements = useAchievements();
  const { settings, mascotName } = useSettings();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const earned = achievements.filter(({ earnedAt }) => earnedAt !== null);

  const wear = async (key: string) => {
    await updateSettings({ wearing: settings.wearing === key ? null : key }, deps);
    smile();
  };

  return {
    mascotName,
    roll: achievements.find(({ key }) => key === ROLL_KEY),
    earned,
    still: achievements.filter(({ key, earnedAt }) => earnedAt === null && key !== ROLL_KEY),
    count: `${earned.length} of ${achievements.length}`,
    opened: achievements.find(({ key }) => key === openKey),
    open: setOpenKey,
    close: () => setOpenKey(null),
    wear: (key: string) => void wear(key),
  };
};
