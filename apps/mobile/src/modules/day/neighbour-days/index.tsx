import { View } from 'react-native';
import { NeighbourCard } from './neighbour-card';
import { NEIGHBOUR_DAYS_STYLES } from './neighbour-days.constants';
import { useNeighbourDays } from './use-neighbour-days';

interface Props {
  date: string;
}

export const NeighbourDays = ({ date }: Props) => {
  const { previous, next } = useNeighbourDays({ date });

  return previous || next ? (
    <View style={NEIGHBOUR_DAYS_STYLES.row}>
      {previous ? <NeighbourCard entry={previous} side="previous" /> : null}
      {next ? <NeighbourCard entry={next} side="next" /> : null}
    </View>
  ) : null;
};
