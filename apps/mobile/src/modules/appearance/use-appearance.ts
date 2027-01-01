import { useRouter } from 'expo-router';
import { updateSettings } from '@brinn/domain/actions/settings';
import { type ThemeMode } from '@brinn/domain/entities/entities.types';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useSettings } from '@/hooks/use-settings';
import { useStyles } from '@/theme/use-styles';
import { createAppearanceStyles } from './appearance.styles';

export const useAppearance = () => {
  const router = useRouter();
  const deps = useActionDeps();
  const { styles } = useStyles(createAppearanceStyles);
  const { settings, mascotName } = useSettings();

  return { styles, mode: settings.themeMode, mascotName, setMode: (themeMode: ThemeMode) => void updateSettings({ themeMode }, deps), openMascot: () => router.push('/settings/mascot') };
};
