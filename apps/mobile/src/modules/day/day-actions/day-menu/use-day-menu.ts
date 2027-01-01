import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIsLocked } from '@/hooks/use-is-locked';
import { useStyles } from '@/theme/use-styles';
import { createDayMenuStyles } from './day-menu.styles';

const HEADER_HEIGHT = 66;

export const useDayMenu = () => {
  const { styles } = useStyles(createDayMenuStyles);
  const isLocked = useIsLocked();
  const insets = useSafeAreaInsets();

  return { isVisible: !isLocked, styles, menuStyle: [styles.menu, { top: insets.top + HEADER_HEIGHT }] };
};
