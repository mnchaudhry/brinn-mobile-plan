import { formatDayMonth } from '@brinn/domain/rules/dates';
import { getFirstDay } from '@brinn/domain/rules/entries/index';
import { useEntries } from '@/hooks/use-entries';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';

export const useJournalEnd = () => {
  const entries = useEntries();
  const { today } = useToday();
  const { settings, mascotName } = useSettings();

  return { note: `${formatDayMonth(getFirstDay(entries, settings.onboardedAt, today))}, your first day with ${mascotName}` };
};
