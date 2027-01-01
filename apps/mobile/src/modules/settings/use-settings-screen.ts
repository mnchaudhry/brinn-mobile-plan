import { useState } from 'react';
import { useRouter } from 'expo-router';
import { formatMinutes } from '@brinn/domain/rules/times/index';
import { useNotificationsAllowed } from '@/hooks/use-notifications-allowed';
import { useSettings } from '@/hooks/use-settings';
import { useStyles } from '@/theme/use-styles';
import { MODE_NAMES } from './settings.constants';
import { createSettingsStyles } from './settings.styles';

export const useSettingsScreen = () => {
  const router = useRouter();
  const { styles } = useStyles(createSettingsStyles);
  const { settings } = useSettings();
  const { isAllowed } = useNotificationsAllowed();
  const { themeMode, morningAt, eveningAt } = settings;
  const [isEditing, setIsEditing] = useState(false);
  const [isDevOpen, setIsDevOpen] = useState(false);

  const formatReminders = () => {
    if (morningAt !== null && eveningAt !== null) return `${formatMinutes(morningAt)} and ${formatMinutes(eveningAt)}`;
    if (morningAt !== null) return 'Morning only';
    return eveningAt === null ? 'Off' : 'Evening only';
  };

  return {
    styles,
    values: { look: MODE_NAMES[themeMode], reminders: formatReminders(), notifications: isAllowed ? 'All on' : 'Off' },
    openAppearance: () => router.push('/settings/appearance'),
    openReminders: () => router.push('/settings/reminders'),
    openPrivacy: () => router.push('/settings/privacy'),
    editing: { isOpen: isEditing, open: () => setIsEditing(true), close: () => setIsEditing(false) },
    devMenu: { isOpen: isDevOpen, open: __DEV__ ? () => setIsDevOpen(true) : undefined, close: () => setIsDevOpen(false) },
  };
};
