import Animated, { type SharedValue } from 'react-native-reanimated';
import { useListeningBar } from './use-listening-bar';

interface Props {
  height: number;
  index: number;
  time: SharedValue<number>;
  loudness: SharedValue<number>;
}

export const ListeningBar = ({ height, index, time, loudness }: Props) => {
  const { styles, beatStyle } = useListeningBar({ index, time, loudness });

  return <Animated.View style={[styles.bar, { height }, beatStyle]} />;
};
