import { formatMonth, formatShortWeekday } from '@brinn/domain/rules/dates';
import { getMonthGrid } from '@brinn/domain/rules/days/index';
import { useToday } from '@/hooks/use-today';

export const useMonthCalendar = () => {
  const { today } = useToday();
  const days = getMonthGrid(today).map(({ date, isInMonth }, index, all) => ({
    date,
    isInMonth,
    weekday: formatShortWeekday(date),
    hasMonthName: !isInMonth && (index === 0 || all[index - 1]?.isInMonth === true),
  }));
  const weeks = Array.from({ length: days.length / 7 }, (_, index) => ({ id: days[index * 7]?.date, days: days.slice(index * 7, index * 7 + 7) }));

  return { month: formatMonth(today), weeks };
};
