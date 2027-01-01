import { type AccessibilityState } from 'react-native';
import Animated from 'react-native-reanimated';
import { PressableScale } from '../pressable-scale';
import { useSwitch } from './use-switch';

interface Props {
  label: string;
  isOn: boolean;
  onToggle: () => void;
  state?: AccessibilityState;
}

export const Switch = ({ label, isOn, onToggle, state }: Props) => {
  const { styles, knobStyle } = useSwitch({ isOn });

  return (
    <PressableScale role="switch" label={label} accessibilityState={{ checked: isOn, ...state }} onPress={onToggle} hitSlop={8} style={[styles.track, isOn && styles.on]}>
      <Animated.View style={[styles.knob, knobStyle]} />
    </PressableScale>
  );
};
