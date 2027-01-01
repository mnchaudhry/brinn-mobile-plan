import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { CalendarDay } from './calendar-day';
import { MONTH_CALENDAR_STYLES } from './month-calendar.constants';
import { useMonthCalendar } from './use-month-calendar';

export const MonthCalendar = () => {
  const { month, weeks } = useMonthCalendar();

  return (
    <View style={MONTH_CALENDAR_STYLES.box}>
      <AppText variant="section" isHeading>
        {month}
      </AppText>
      <View style={MONTH_CALENDAR_STYLES.weeks}>
        {weeks.map(({ id, days }, index) => (
          <View key={id} style={MONTH_CALENDAR_STYLES.week}>
            {days.map(({ date, weekday, isInMonth, hasMonthName }) => (
              <View key={date} style={MONTH_CALENDAR_STYLES.cell}>
                {index === 0 ? (
                  <AppText variant="tiny" color="muted" maxFontSizeMultiplier={1.2} style={MONTH_CALENDAR_STYLES.weekday}>
                    {weekday}
                  </AppText>
                ) : null}
                <CalendarDay date={date} isInMonth={isInMonth} hasMonthName={hasMonthName} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};
