import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useStepProgress } from './use-step-progress';

interface Props {
  step: number;
  of: number;
}

export const StepProgress = ({ step, of }: Props) => {
  const { styles, growStyle } = useStepProgress();

  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={`Step ${step} of ${of}`} style={styles.row}>
      {Array.from({ length: of }, (_, index) => (
        <View key={index} style={styles.bar}>
          {index < step ? <Animated.View style={[styles.fill, index === step - 1 && growStyle]} /> : null}
        </View>
      ))}
    </View>
  );
};
