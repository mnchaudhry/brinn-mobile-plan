import { type Achievement } from '@brinn/domain/entities/entities.types';
import { formatLongDay, formatWeekday } from '@brinn/domain/rules/dates';
import { getSundayWeek } from '@brinn/domain/rules/days/index';
import { getStreak, isWritten } from '@brinn/domain/rules/entries/index';
import { capitalise, toNumberWord } from '@brinn/domain/rules/times/index';
import { useEntries } from '@/hooks/use-entries';
import { useSettings } from '@/hooks/use-settings';
import { useToday } from '@/hooks/use-today';
import { useStyles } from '@/theme/use-styles';
import { type StreakDayData } from './streak-card.types';
import { createStreakCardStyles } from './streak-card.styles';

export const useStreakCard = ({ roll }: { roll: Achievement }) => {
  const entries = useEntries();
  const { mascotName } = useSettings();
  const { today } = useToday();
  const { styles } = useStyles(createStreakCardStyles);
  const streak = getStreak(entries, today);
  const left = (roll.progress?.of ?? 7) - streak;
  const count = streak === 0 ? 'No days in a row yet' : `${streak} ${streak === 1 ? 'day' : 'days'} in a row`;
  const written = new Set(entries.filter(isWritten).map(({ date }) => date));

  const getState = (date: string): StreakDayData['state'] => {
    if (written.has(date)) return 'done';
    return date === today ? 'today' : 'open';
  };

  const days = getSundayWeek(today).map((date): StreakDayData => ({ date, initial: formatWeekday(date).charAt(0), state: getState(date) }));
  const note = roll.earnedAt || left <= 0 ? `${mascotName} has the scarf. A note, a photo or a mood keeps it going.` : `${capitalise(toNumberWord(left))} more and ${mascotName} gets a scarf. A note, a photo or a mood all count.`;
  const label = `${roll.name}. ${count}. ${days.filter(({ state }) => state === 'done').map(({ date }) => formatLongDay(date)).join(', ')}. ${note}`;

  return { styles, count, days, note, label };
};
