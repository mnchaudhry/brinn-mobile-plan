import { View } from 'react-native';
import { useStyles } from '@/theme/use-styles';
import { type StripDayKind } from '../week-strip.types';
import { createDayDotStyles } from './day-dot.styles';

interface Props {
  kind: StripDayKind;
}

export const DayDot = ({ kind }: Props) => {
  const { styles } = useStyles(createDayDotStyles);

  return kind === 'free' ? null : <View style={[styles.dot, kind === 'maybe' ? styles.hollow : styles.filled]} />;
};
