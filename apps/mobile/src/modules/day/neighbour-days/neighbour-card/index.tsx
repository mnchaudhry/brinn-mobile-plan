import { type Entry } from '@brinn/domain/entities/entities.types';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { useNeighbourCard } from './use-neighbour-card';

interface Props {
  entry: Entry;
  side: 'previous' | 'next';
}

export const NeighbourCard = ({ entry, side }: Props) => {
  const { styles, day, title, label, open } = useNeighbourCard({ entry, side });
  const align = side === 'next' && styles.right;

  return (
    <PressableScale label={label} onPress={open} style={styles.card}>
      <AppText variant="small" color="muted" style={[styles.day, align]}>
        {day}
      </AppText>
      <AppText variant="cardTitle" style={[styles.title, align]}>
        {title}
      </AppText>
    </PressableScale>
  );
};
