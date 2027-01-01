import { useRouter } from 'expo-router';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { daysBetween, formatDayNumber, formatRelativeDay, formatWeekday } from '@brinn/domain/rules/dates';
import { getEntryPhoto, getEntryTitle, getEntryVoice } from '@brinn/domain/rules/entries/index';
import { uncapitalise } from '@brinn/domain/rules/times/index';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { createMemoryStyles } from './memory.styles';

export const useMemory = ({ entry }: { entry: Entry }) => {
  const { date, locked } = entry;
  const router = useRouter();
  const { styles } = useStyles(createMemoryStyles);
  const { today } = useToday();
  const near = daysBetween(date, today) < 2 ? `, ${uncapitalise(formatRelativeDay(date, today))}` : '';

  return {
    styles,
    number: formatDayNumber(date),
    day: `${formatWeekday(date)}${near}`,
    title: locked ? 'Locked page' : getEntryTitle(entry),
    body: locked ? '' : entry.body,
    photo: locked ? null : getEntryPhoto(entry),
    voice: locked ? null : getEntryVoice(entry),
    open: () => router.push(`/day/${date}`),
  };
};
