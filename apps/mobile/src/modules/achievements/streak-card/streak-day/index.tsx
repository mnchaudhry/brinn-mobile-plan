import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { useStyles } from '@/theme/use-styles';
import { type StreakDayData } from '../streak-card.types';
import { createStreakDayStyles } from './streak-day.styles';

interface Props {
  day: StreakDayData;
}

export const StreakDay = ({ day }: Props) => {
  const { styles } = useStyles(createStreakDayStyles);

  return (
    <View style={styles.day}>
      <AppText variant="tiny">{day.initial}</AppText>
      <View style={[styles.circle, styles[day.state]]}>{day.state === 'done' ? <Icon name="check" size={14} strokeWidth={3} color="onAccent" /> : null}</View>
    </View>
  );
};
