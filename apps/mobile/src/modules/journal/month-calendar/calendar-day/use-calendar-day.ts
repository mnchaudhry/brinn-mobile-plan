import { useRouter } from 'expo-router';
import { formatDayMonth, formatDayNumber, formatShortMonth } from '@brinn/domain/rules/dates';
import { getDayMark, getEntryPhoto, getFirstDay, isWritten } from '@brinn/domain/rules/entries/index';
import { type ColorName } from '@brinn/tokens/colors.types';
import { useEntries } from '@/hooks/use-entries';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createCalendarDayStyles } from './calendar-day.styles';

interface CalendarDayInput {
  date: string;
  isInMonth: boolean;
  hasMonthName: boolean;
}

export const useCalendarDay = ({ date, isInMonth, hasMonthName }: CalendarDayInput) => {
  const router = useRouter();
  const { styles } = useStyles(createCalendarDayStyles);
  const { today } = useToday();
  const { settings } = useSettings();
  const entries = useEntries();
  const entry = entries.find((item) => item.date === date && isWritten(item)) ?? null;
  const isToday = date === today;
  const isMissed = isInMonth && date < today && date >= getFirstDay(entries, settings.onboardedAt, today);
  const mark = entry && !entry.locked ? getDayMark(entry) : null;
  const openWords = mark ? `a ${mark} day` : 'written';
  const photoWords = entry && !entry.locked && getEntryPhoto(entry) ? ', with a photo' : '';
  const writtenWords = entry?.locked ? 'locked' : `${openWords}${photoWords}`;
  const pastWords = date < today ? 'nothing written' : 'still ahead';
  const emptyWords = isToday ? 'today. Nothing written yet' : pastWords;
  const quietColor: ColorName = isInMonth ? 'muted' : 'dim';
  const color: ColorName = isToday ? 'ink' : quietColor;

  return {
    styles,
    entry,
    day: formatDayNumber(date),
    month: hasMonthName ? formatShortMonth(date) : null,
    label: `${formatDayMonth(date)}, ${entry ? writtenWords : emptyWords}`,
    isToday,
    cellStyle: [styles.cell, isMissed && styles.missed, isToday && styles.today],
    color,
    open: () => router.push(`/day/${date}`),
  };
};
