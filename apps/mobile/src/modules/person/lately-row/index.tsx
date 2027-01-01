import { View } from 'react-native';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { formatLongDay, formatShortDayMonth, formatShortWeekday } from '@brinn/domain/rules/dates';
import { getEntryTitle, getMention } from '@brinn/domain/rules/entries/index';
import { AppText } from '@/components/app-text';
import { ListRow } from '@/components/list-row';
import { LATELY_ROW_STYLES } from './lately-row.constants';

interface Props {
  entry: Entry;
  name: string;
  onPress: () => void;
  isLast: boolean;
}

export const LatelyRow = ({ entry, name, onPress, isLast }: Props) => (
  <ListRow
    title={getEntryTitle(entry)}
    note={getMention(entry, name)}
    label={`${formatLongDay(entry.date)}. ${getEntryTitle(entry)}`}
    minHeight={60}
    isLast={isLast}
    onPress={onPress}
    leading={
      <View style={LATELY_ROW_STYLES.day}>
        <AppText variant="label">{formatShortWeekday(entry.date)}</AppText>
        <AppText variant="small" color="muted">
          {formatShortDayMonth(entry.date)}
        </AppText>
      </View>
    }
  />
);
