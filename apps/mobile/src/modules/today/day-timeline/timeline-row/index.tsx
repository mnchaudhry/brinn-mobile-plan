import { View } from 'react-native';
import { type AgendaItem } from '@brinn/domain/rules/plans/plans.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { useTimelineRow } from './use-timeline-row';

interface Props {
  item: AgendaItem;
  isLast: boolean;
}

export const TimelineRow = ({ item, isLast }: Props) => {
  const { styles, time, canOpen, open } = useTimelineRow({ item });

  return (
    <PressableScale label={[time, item.title, item.note].filter(Boolean).join('. ')} disabled={!canOpen} onPress={open} style={[styles.row, !isLast && styles.tall]}>
      <AppText variant="note" color="muted" style={styles.time}>
        {time}
      </AppText>
      <View style={styles.rail}>
        <View style={[styles.dot, item.isReminder ? styles.filled : styles.hollow]} />
        {isLast ? null : <View style={styles.line} />}
      </View>
      <View style={styles.words}>
        <AppText variant="label" style={styles.title}>
          {item.title}
        </AppText>
        <AppText variant="note" color="muted">
          {item.note}
        </AppText>
      </View>
    </PressableScale>
  );
};
