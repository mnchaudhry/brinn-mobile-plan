import { endOfMonth, endOfWeek, startOfMonth, startOfWeek, parseISO } from 'date-fns';
import { addDaysToKey, daysBetween, toDateKey } from '../dates';
import { type MonthDay, type StripRange } from './days.types';

const listDays = (from: string, to: string) => Array.from({ length: daysBetween(from, to) + 1 }, (_, index) => addDaysToKey(from, index));

export const getStripDays = ({ today, firstDay, daysAhead }: StripRange) => listDays(firstDay < today ? firstDay : today, addDaysToKey(today, daysAhead));

export const getMonthGrid = (day: string): MonthDay[] => {
  const date = parseISO(day);
  const month = day.slice(0, 7);
  return listDays(toDateKey(startOfWeek(startOfMonth(date))), toDateKey(endOfWeek(endOfMonth(date)))).map((key) => ({ date: key, isInMonth: key.startsWith(month) }));
};

export const getWeekDays = (today: string) => {
  const monday = toDateKey(startOfWeek(parseISO(today), { weekStartsOn: 1 }));
  return listDays(monday, addDaysToKey(monday, 6));
};

export const getSundayWeek = (today: string) => {
  const sunday = toDateKey(startOfWeek(parseISO(today)));
  return listDays(sunday, addDaysToKey(sunday, 6));
};
