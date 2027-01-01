import { type Entry } from '@brinn/domain/entities/entities.types';
import { formatLongDay } from '@brinn/domain/rules/dates';
import { useStyles } from '@/theme/use-styles';
import { createDayEditorStyles } from './day-editor.styles';

export const useDayEditor = ({ entry }: { entry: Entry }) => {
  const { styles } = useStyles(createDayEditorStyles);

  return {
    styles,
    day: formatLongDay(entry.date),
    photos: entry.attachments.filter(({ kind }) => kind === 'photo'),
    voices: entry.attachments.filter(({ kind }) => kind === 'voice'),
  };
};
