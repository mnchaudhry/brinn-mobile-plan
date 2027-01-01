import { View } from 'react-native';
import { type ColorName } from '@brinn/tokens/colors.types';
import { useTheme } from '@/theme/use-theme';
import { WAVEFORM_STYLES, WAVE_HEIGHTS } from './waveform.constants';

interface Props {
  size?: keyof typeof WAVE_HEIGHTS;
  color?: ColorName;
  progress?: number;
}

export const Waveform = ({ size = 'page', color = 'ink', progress = 1 }: Props) => {
  const { colors } = useTheme();
  const heights = WAVE_HEIGHTS[size];

  return (
    <View accessible={false} style={[WAVEFORM_STYLES.row, size === 'draft' && WAVEFORM_STYLES.packed]}>
      {heights.map((height, index) => (
        <View key={`${index}-${height}`} style={[WAVEFORM_STYLES.bar, { height, backgroundColor: colors[index / heights.length < progress ? color : 'lineStrong'] }]} />
      ))}
    </View>
  );
};
