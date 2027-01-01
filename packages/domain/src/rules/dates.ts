import { addDays, differenceInCalendarDays, differenceInMinutes, format, getDay, parseISO, startOfDay } from 'date-fns';

export const toDateKey = (date: Date) => format(date, 'yyyy-MM-dd');

export const isoToDateKey = (iso: string) => toDateKey(parseISO(iso));

export const addDaysToKey = (key: string, days: number) => toDateKey(addDays(parseISO(key), days));

export const daysBetween = (from: string, to: string) => differenceInCalendarDays(parseISO(to), parseISO(from));

export const isSunday = (key: string) => getDay(parseISO(key)) === 0;

export const formatLongDay = (key: string) => format(parseISO(key), 'EEEE d MMMM');

export const formatDayMonth = (key: string) => format(parseISO(key), 'd MMMM');

export const formatShortDayMonth = (key: string) => format(parseISO(key), 'd MMM');

export const formatWeekday = (key: string) => format(parseISO(key), 'EEEE');

export const formatShortWeekday = (key: string) => format(parseISO(key), 'EEE');

export const formatShortDay = (key: string) => format(parseISO(key), 'EEE d');

export const formatDayNumber = (key: string) => format(parseISO(key), 'd');

export const formatMonth = (key: string) => format(parseISO(key), 'MMMM');

export const formatShortMonth = (key: string) => format(parseISO(key), 'MMM');

export const formatRelativeDay = (key: string, today: string) => {
  const distance = daysBetween(today, key);
  if (distance === 0) return 'Today';
  if (distance === 1) return 'Tomorrow';
  if (distance === -1) return 'Yesterday';
  return Math.abs(distance) < 7 ? formatWeekday(key) : formatDayMonth(key);
};

export const isoToMinutes = (iso: string) => differenceInMinutes(parseISO(iso), startOfDay(parseISO(iso)));
