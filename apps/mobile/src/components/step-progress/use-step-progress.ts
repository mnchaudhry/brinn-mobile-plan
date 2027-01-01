import { useEffect } from 'react';
import { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useStyles } from '@/theme/use-styles';
import { createStepProgressStyles } from './step-progress.styles';

export const useStepProgress = () => {
  const { styles } = useStyles(createStepProgressStyles);
  const isStill = useReducedMotion();
  const scale = useSharedValue(isStill ? 1 : 0);
  const growStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: scale.get() }], transformOrigin: '0% 50%' }));

  useEffect(() => {
    scale.set(withDelay(150, withTiming(1, { duration: 700, easing: Easing.bezier(0.16, 1, 0.3, 1) })));
  }, [scale]);

  return { styles, growStyle };
};
