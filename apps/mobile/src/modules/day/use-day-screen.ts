import { useLocalSearchParams } from 'expo-router';
import { useToday } from '@/hooks/use-today';
import { DATE_KEY } from './day.constants';

export const useDayScreen = () => {
  const { today } = useToday();
  const { date } = useLocalSearchParams<{ date: string }>();

  return { date: date && DATE_KEY.test(date) ? date : today };
};
