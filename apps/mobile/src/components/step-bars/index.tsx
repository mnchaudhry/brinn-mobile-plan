import { View } from 'react-native';
import { type Step } from '@brinn/domain/entities/entities.types';
import { useStyles } from '@/theme/use-styles';
import { createStepBarsStyles } from './step-bars.styles';

interface Props {
  steps: readonly Step[];
}

export const StepBars = ({ steps }: Props) => {
  const { styles } = useStyles(createStepBarsStyles);

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${steps.filter(({ done }) => done).length} of ${steps.length} steps done`} style={styles.row}>
      {steps.map(({ id, done }) => (
        <View key={id} style={[styles.bar, done && styles.done]} />
      ))}
    </View>
  );
};
