import { updateSettings } from '@brinn/domain/actions/settings';
import { ICONS } from '@/components/icon/icon.constants';
import { type IconName } from '@/components/icon/icon.types';
import { useActionDeps } from '@/hooks/use-action-deps';
import { useTheme } from '@/theme/use-theme';

const isIconName = (name: string): name is IconName => name in ICONS;

export const useGallery = () => {
  const deps = useActionDeps();
  const { isDark } = useTheme();

  const toggleMode = () => void updateSettings({ themeMode: isDark ? 'light' : 'dark' }, deps);

  return { iconNames: Object.keys(ICONS).filter(isIconName), toggleMode };
};
