import { useRouter } from 'expo-router';
import { daysBetween, formatDayNumber, formatShortWeekday } from '@brinn/domain/rules/dates';
import { getEntryPhoto, isWritten } from '@brinn/domain/rules/entries/index';
import { type ColorName } from '@brinn/tokens/colors.types';
import { useEntries } from '@/hooks/use-entries';
import { usePeople } from '@/hooks/use-people';
import { usePlans } from '@/hooks/use-plans';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { SELECTABLE_DAYS } from '../week-strip.constants';
import { createStripDayStyles } from './strip-day.styles';
import { describeStripDay } from './strip-day.utils';

export const useStripDay = ({ date, isSelected, onSelect }: { date: string; isSelected: boolean; onSelect: (date: string) => void }) => {
  const router = useRouter();
  const { styles } = useStyles(createStripDayStyles);
  const { today } = useToday();
  const plans = usePlans();
  const people = usePeople();
  const entry = useEntries().find((item) => item.date === date && date !== today && isWritten(item)) ?? null;
  const { kind, label } = describeStripDay({ date, today, entry, plans, people });
  const ahead = daysBetween(today, date);
  const isSelectable = ahead >= 0 && ahead <= SELECTABLE_DAYS;
  const textColor: ColorName = ahead < 0 ? 'muted' : 'ink';

  const press = () => (isSelectable ? onSelect(date) : router.push(`/day/${date}`));

  return {
    styles,
    entry,
    kind,
    label,
    weekday: formatShortWeekday(date),
    number: formatDayNumber(date),
    weekdayStyle: [styles.weekday, entry && getEntryPhoto(entry) && styles.onPhoto],
    tileStyle: [styles.tile, ahead < 0 && styles.past, kind === 'birthday' && styles.birthday, isSelected && styles.selected],
    textColor,
    press,
  };
};
