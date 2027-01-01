import { useEffect } from 'react';
import { type GestureResponderEvent, useWindowDimensions } from 'react-native';
import { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { useIsLocked } from '@/hooks/use-is-locked';
import { lookAt } from '@/lib/gaze';
import { useStyles } from '@/theme/use-styles';
import { SHEET_ENTER_MS } from './bottom-sheet.constants';
import { createBottomSheetStyles } from './bottom-sheet.styles';

export const useBottomSheet = ({ isOpen }: { isOpen: boolean }) => {
  const isLocked = useIsLocked();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { styles } = useStyles(createBottomSheetStyles);
  const isStill = useReducedMotion();
  const offset = useSharedValue(0);
  const slideStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
  const contentStyle = [styles.content, { paddingBottom: PAGE_PADDING + insets.bottom }];

  const followTouch = ({ nativeEvent }: GestureResponderEvent) => lookAt(nativeEvent.pageX, nativeEvent.pageY);

  useEffect(() => {
    if (!isOpen || isStill) return;
    offset.set(height);
    offset.set(withTiming(0, { duration: SHEET_ENTER_MS, easing: Easing.out(Easing.cubic) }));
  }, [height, isOpen, isStill, offset]);

  return { isVisible: isOpen && !isLocked, styles, slideStyle, contentStyle, followTouch };
};
