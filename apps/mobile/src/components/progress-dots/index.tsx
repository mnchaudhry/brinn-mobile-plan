import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { createProgressDotsStyles } from './progress-dots.styles';

interface Props {
  now: number;
  of: number;
}

export const ProgressDots = ({ now, of }: Props) => {
  const { styles } = useStyles(createProgressDotsStyles);

  return (
    <View accessible={false} style={styles.row}>
      {Array.from({ length: of }, (_, index) => (
        <View key={index} style={[styles.dot, index < now && styles.done]} />
      ))}
    </View>
  );
};
