import { View } from 'react-native';
import { PressableScale } from '@/components/pressable-scale';
import { AppText } from '@/components/app-text';
import { Screen } from '@/components/screen';
import { ScreenHeader } from '@/components/screen-header';
import { FutureDay } from './future-day';
import { TodayContent } from './today-content';
import { useTodayScreen } from './use-today-screen';
import { WeekStrip } from './week-strip';

export const TodayScreen = () => {
  const { styles, today, selected, title, date, select, showToday } = useTodayScreen();

  return (
    <Screen
      scrollKey={selected}
      header={
        <View style={styles.header}>
          <ScreenHeader
            title={title}
            date={date}
            action={
              selected === today ? null : (
                <PressableScale label="Back to today" onPress={showToday} style={styles.back}>
                  <AppText variant="buttonSmall">Today</AppText>
                </PressableScale>
              )
            }
          />
          <WeekStrip selected={selected} onSelect={select} />
        </View>
      }
    >
      {selected === today ? <TodayContent /> : <FutureDay date={selected} />}
    </Screen>
  );
};
