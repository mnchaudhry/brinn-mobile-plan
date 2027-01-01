import { Pressable } from 'react-native';
import Animated, { Easing } from 'react-native-reanimated';

export const ANIMATED_PRESSABLE = Animated.createAnimatedComponent(Pressable);

export const PRESSED_SCALE = 0.92;

export const PRESS_TIMING = { duration: 160, easing: Easing.bezier(0.2, 0.8, 0.2, 1) };
