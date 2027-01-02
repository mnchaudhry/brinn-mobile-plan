import { useState } from 'react';
import { useRouter } from 'expo-router';
import { completeOnboarding, updateSettings } from '@brinn/domain/actions/settings';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useSettings } from '@/hooks/use-settings';
import { useStartOverAt } from '@/hooks/use-start-over-at';
import { askForNotifications, scheduleDailyReminders } from '@/lib/notifications';
import { useStyles } from '@/theme/use-styles';
import { createRemindStyles } from './remind.styles';
import { type ReminderSlot } from './remind.types';

export const useRemind = ({ isInSettings }: { isInSettings: boolean }) => {
  const router = useRouter();
  const { startOverAt } = useStartOverAt();
  const deps = useActionDeps();
  const { settings, mascotName } = useSettings();
  const { styles } = useStyles(createRemindStyles);
  const [times, setTimes] = useState<Record<ReminderSlot, number | null>>({ morning: settings.morningAt, evening: settings.eveningAt });
  const [editing, setEditing] = useState<ReminderSlot | null>(null);

  const pick = (slot: ReminderSlot, at: number) => setTimes({ ...times, [slot]: isInSettings && times[slot] === at ? null : at });

  const setCustom = (slot: ReminderSlot, at: number) => {
    setTimes({ ...times, [slot]: at });
    setEditing(null);
  };

  const save = async () => {
    const chosen = { morningAt: times.morning, eveningAt: times.evening };
    if (chosen.morningAt !== null || chosen.eveningAt !== null) await askForNotifications();
    await scheduleDailyReminders({ name: mascotName, ...chosen });
    if (isInSettings) {
      await updateSettings(chosen, deps);
      router.dismissTo('/settings');
    } else {
      await completeOnboarding(chosen, deps);
      startOverAt('/today');
    }
  };

  return {
    styles,
    times,
    editing,
    hint: isInSettings ? 'Tap a chosen time again to stop it' : 'You can change or stop these any time',
    pick,
    edit: setEditing,
    closeSheet: () => setEditing(null),
    setCustom,
    save: () => void save(),
  };
};
