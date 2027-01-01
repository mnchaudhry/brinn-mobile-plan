import { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { useStyles } from '@/theme/use-styles';
import { createListeningBarStyles } from './listening-bar.styles';

interface ListeningBarInput {
  index: number;
  time: SharedValue<number>;
  loudness: SharedValue<number>;
}

export const useListeningBar = ({ index, time, loudness }: ListeningBarInput) => {
  const { styles } = useStyles(createListeningBarStyles);
  const beatStyle = useAnimatedStyle(() => {
    const beat = (1 + Math.sin((time.get() + index * 0.13) * Math.PI * 2)) / 2;
    return { transform: [{ scaleY: (0.5 + 0.9 * beat) * (0.5 + loudness.get()) }] };
  });

  return { styles, beatStyle };
};
