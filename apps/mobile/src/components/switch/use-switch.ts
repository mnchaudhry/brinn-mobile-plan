import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useStyles } from '@/theme/use-styles';
import { createSwitchStyles } from './switch.styles';

export const useSwitch = ({ isOn }: { isOn: boolean }) => {
  const { styles } = useStyles(createSwitchStyles);
  const offset = useSharedValue(isOn ? 24 : 0);
  const knobStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));

  useEffect(() => {
    offset.set(withTiming(isOn ? 24 : 0, { duration: 160 }));
  }, [isOn, offset]);

  return { styles, knobStyle };
};
