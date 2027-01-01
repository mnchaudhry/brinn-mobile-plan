import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { DayTile } from '@/components/day-tile';
import { Icon } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { useCalendarDay } from './use-calendar-day';

interface Props {
  date: string;
  isInMonth: boolean;
  hasMonthName: boolean;
}

export const CalendarDay = ({ date, isInMonth, hasMonthName }: Props) => {
  const { styles, entry, day, month, label, isToday, cellStyle, color, open } = useCalendarDay({ date, isInMonth, hasMonthName });

  return (
    <PressableScale label={label} onPress={open} hitSlop={1}>
      {entry ? (
        <DayTile entry={entry} day={day} height={42} />
      ) : (
        <View style={cellStyle}>
          <AppText maxFontSizeMultiplier={1} color={color} style={styles.day}>
            {day}
          </AppText>
          {isToday ? <Icon name="plusBadge" size={13} strokeWidth={2.4} /> : null}
          {month ? (
            <AppText maxFontSizeMultiplier={1} color={color} style={styles.month}>
              {month}
            </AppText>
          ) : null}
        </View>
      )}
    </PressableScale>
  );
};
