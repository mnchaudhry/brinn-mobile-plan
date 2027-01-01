import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsKeyboardOpen } from '@/hooks/use-is-keyboard-open';
import { useStyles } from '@/theme/use-styles';
import { createTabBarStyles } from './tab-bar.styles';

export const useTabBar = () => {
  const insets = useSafeAreaInsets();
  const { styles } = useStyles(createTabBarStyles);
  const isKeyboardOpen = useIsKeyboardOpen();

  return { styles, paddingBottom: Math.max(14, insets.bottom), isKeyboardOpen };
};
