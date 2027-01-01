import { View } from 'react-native';
import { type Achievement } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { OutfitPicture } from '../outfit-picture';
import { StreakDay } from './streak-day';
import { useStreakCard } from './use-streak-card';

interface Props {
  roll: Achievement;
  onPress: () => void;
}

export const StreakCard = ({ roll, onPress }: Props) => {
  const { styles, count, days, note, label } = useStreakCard({ roll });

  return (
    <PressableScale label={label} onPress={onPress} style={styles.card}>
      <View style={styles.head}>
        <View style={styles.words}>
          <AppText variant="note">{count}</AppText>
          <AppText variant="quote" style={styles.title}>
            {roll.name}
          </AppText>
        </View>
        <View style={styles.scarf}>
          <OutfitPicture outfit={roll.key} size={40} />
        </View>
      </View>
      <View style={styles.days}>
        {days.map((day) => (
          <StreakDay key={day.date} day={day} />
        ))}
      </View>
      <AppText style={styles.note}>{note}</AppText>
    </PressableScale>
  );
};
