import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUnlock } from '@/hooks/use-unlock';
import { useStyles } from '@/theme/use-styles';
import { createLockStyles } from './lock.styles';

export const useLock = ({ onUnlock }: { onUnlock: () => void }) => {
  const insets = useSafeAreaInsets();
  const { styles } = useStyles(createLockStyles);
  const { hasPasscodeChoice, buttonText, message, unlock } = useUnlock({ reason: 'Open Brinn', onUnlock });

  return { styles, insetStyle: { paddingTop: insets.top + 96 }, hasPasscodeChoice, buttonText, message, unlock };
};
