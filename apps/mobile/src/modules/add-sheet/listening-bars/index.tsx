import { View } from 'react-native';
import { ListeningBar } from './listening-bar';
import { BAR_HEIGHTS, LISTENING_BARS_STYLES } from './listening-bars.constants';
import { useListeningBars } from './use-listening-bars';

interface Props {
  level: number;
}

export const ListeningBars = ({ level }: Props) => {
  const { time, loudness } = useListeningBars({ level });

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={LISTENING_BARS_STYLES.row}>
      {BAR_HEIGHTS.map((height, index) => (
        <ListeningBar key={`${index}-${height}`} height={height} index={index} time={time} loudness={loudness} />
      ))}
    </View>
  );
};
