import { formatLongDay } from '@brinn/domain/rules/dates';
import { getFirstDay } from '@brinn/domain/rules/entries/index';
import { useEntries } from '@/hooks/use-entries';
import { usePickPhoto } from '@/hooks/use-pick-photo';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';
import { useAddSheetStore } from '@/stores/add-sheet-store';
import { useStyles } from '@/theme/use-styles';
import { createEmptyDayStyles } from '../day.styles';

export const usePastDay = ({ date }: { date: string }) => {
  const { styles } = useStyles(createEmptyDayStyles);
  const { today } = useToday();
  const { settings } = useSettings();
  const { pickPhoto } = usePickPhoto();
  const { openSheet, attach } = useAddSheetStore();
  const firstDay = getFirstDay(useEntries(), settings.onboardedAt, today);
  const isToday = date === today;
  const pastTitle = date < firstDay ? 'This was before we met' : 'Nothing written that day';

  const addPhoto = async () => {
    const photo = await pickPhoto();
    if (!photo) return;
    attach({ ...photo, kind: 'photo', meta: null });
    openSheet({ date });
  };

  return {
    styles,
    day: formatLongDay(date),
    title: isToday ? 'Nothing written yet today' : pastTitle,
    note: isToday ? 'Anything you want to keep?' : 'If something comes back to you, add it here.',
    talk: () => openSheet({ date, isListening: true }),
    write: () => openSheet({ date }),
    addPhoto: () => void addPhoto(),
  };
};
