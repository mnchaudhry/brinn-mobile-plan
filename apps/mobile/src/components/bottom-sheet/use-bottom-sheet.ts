import { type GestureResponderEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { lookAt } from '@/lib/gaze';
import { useStyles } from '@/theme/use-styles';
import { createBottomSheetStyles } from './bottom-sheet.styles';

export const useBottomSheet = () => {
  const insets = useSafeAreaInsets();
  const { styles } = useStyles(createBottomSheetStyles);
  const sheetStyle = [styles.content, { paddingBottom: PAGE_PADDING + insets.bottom }];

  const followTouch = ({ nativeEvent }: GestureResponderEvent) => lookAt(nativeEvent.pageX, nativeEvent.pageY);

  return { styles, sheetStyle, followTouch };
};
