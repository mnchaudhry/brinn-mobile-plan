import { type Reminder } from '@brinn/domain/entities/entities.types';
import { formatReminder } from '@brinn/domain/rules/plans/index';
import { minutesToTime, timeToMinutes } from '@brinn/domain/rules/times/index';
import { useStyles } from '@/theme/use-styles';
import { DEFAULT_TIME, TIME_STEP } from '../../task.constants';
import { createReminderDetailStyles } from './reminder-detail.styles';

const DAY_MINUTES = 1440;

export const useReminderDetail = ({ reminder, onChange }: { reminder: Reminder; onChange: (changes: Partial<Reminder>) => void }) => {
  const { styles } = useStyles(createReminderDetailStyles);

  const shift = (by: number) => onChange({ at: minutesToTime((timeToMinutes(reminder.at ?? DEFAULT_TIME) + by + DAY_MINUTES) % DAY_MINUTES) });

  return {
    styles,
    text: formatReminder(reminder),
    isTime: reminder.kind === 'time',
    fieldLabel: reminder.kind === 'place' ? 'Which place' : 'After what',
    setLabel: (label: string) => onChange({ label }),
    earlier: () => shift(-TIME_STEP),
    later: () => shift(TIME_STEP),
  };
};
