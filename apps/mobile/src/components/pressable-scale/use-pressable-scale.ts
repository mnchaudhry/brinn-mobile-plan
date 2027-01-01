import { type GestureResponderEvent, type PressableProps } from 'react-native';
import { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { smile } from '@/lib/gaze';
import { ANIMATED_PRESSABLE, PRESS_TIMING, PRESSED_SCALE } from './pressable-scale.constants';

export const usePressableScale = ({ onPress }: { onPress: PressableProps['onPress'] }) => {
  const scale = useSharedValue(1);
  const isStill = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const handlePressIn = () => {
    if (!isStill) scale.set(withTiming(PRESSED_SCALE, PRESS_TIMING));
  };

  const handlePressOut = () => scale.set(withTiming(1, PRESS_TIMING));

  const handlePress = (event: GestureResponderEvent) => {
    smile();
    onPress?.(event);
  };

  return { AnimatedPressable: ANIMATED_PRESSABLE, animatedStyle, handlePress, handlePressIn, handlePressOut };
};
