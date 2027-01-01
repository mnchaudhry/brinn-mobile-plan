import { formatLongDay } from '@brinn/domain/rules/dates';
import { useUnlock } from '@/hooks/use-unlock';
import { useStyles } from '@/theme/use-styles';
import { createLockedDayStyles } from './locked-day.styles';

export const useLockedDay = ({ date, onUnlock }: { date: string; onUnlock: () => void }) => {
  const { styles } = useStyles(createLockedDayStyles);
  const { hasPasscodeChoice, buttonText, message, unlock } = useUnlock({ reason: 'Open your locked page', onUnlock });

  return { styles, day: formatLongDay(date), hasPasscodeChoice, buttonText, message, unlock };
};
