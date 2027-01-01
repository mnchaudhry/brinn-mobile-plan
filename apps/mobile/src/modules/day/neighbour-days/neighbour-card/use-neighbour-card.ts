import { useRouter } from 'expo-router';
import { type Entry } from '@brinn/domain/entities/entities.types';
import { formatShortDay } from '@brinn/domain/rules/dates';
import { getEntryTitle } from '@brinn/domain/rules/entries/index';
import { useStyles } from '@/theme/use-styles';
import { createNeighbourCardStyles } from './neighbour-card.styles';

export const useNeighbourCard = ({ entry, side }: { entry: Entry; side: 'previous' | 'next' }) => {
  const router = useRouter();
  const { styles } = useStyles(createNeighbourCardStyles);
  const day = formatShortDay(entry.date);

  return {
    styles,
    day,
    title: entry.locked ? 'Locked page' : getEntryTitle(entry),
    label: `${side === 'previous' ? 'Previous' : 'Next'} written day, ${day}`,
    open: () => router.push(`/day/${entry.date}`),
  };
};
