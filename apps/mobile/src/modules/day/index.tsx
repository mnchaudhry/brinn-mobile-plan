import { DayPage } from './day-page';
import { useDayScreen } from './use-day-screen';

export const DayScreen = () => {
  const { date } = useDayScreen();

  return <DayPage key={date} date={date} />;
};
