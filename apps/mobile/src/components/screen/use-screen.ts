import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { useStyles } from '@/theme/use-styles';
import { createScreenStyles } from './screen.styles';

export const useScreen = ({ hasBottomInset }: { hasBottomInset: boolean }) => {
  const insets = useSafeAreaInsets();
  const { styles, colors } = useStyles(createScreenStyles);
  const paddings = { top: insets.top, bottom: PAGE_PADDING + (hasBottomInset ? insets.bottom : 0) };

  return { styles, colors, paddings };
};
