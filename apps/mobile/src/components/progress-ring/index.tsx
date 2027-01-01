import { View } from 'react-native';
import { Circle, Svg } from 'react-native-svg';
import { FONTS } from '@brinn/tokens/type.constants';
import { useTheme } from '@/theme/use-theme';
import { AppText } from '../app-text';
import { PROGRESS_RING_STYLES, RING_LENGTH } from './progress-ring.constants';

interface Props {
  now: number;
  of: number;
}

export const ProgressRing = ({ now, of }: Props) => {
  const { colors } = useTheme();

  return (
    <View style={PROGRESS_RING_STYLES.ring}>
      <Svg width={42} height={42} viewBox="0 0 42 42" style={PROGRESS_RING_STYLES.circle}>
        <Circle cx={21} cy={21} r={19.25} stroke={colors.line} strokeWidth={3.5} fill="none" />
        <Circle
          cx={21}
          cy={21}
          r={19.25}
          stroke={colors.accentStroke}
          strokeWidth={3.5}
          strokeLinecap={now > 0 ? 'round' : 'butt'}
          strokeDasharray={RING_LENGTH}
          strokeDashoffset={RING_LENGTH * (1 - now / of)}
          fill="none"
        />
      </Svg>
      <AppText maxFontSizeMultiplier={1} style={{ fontFamily: FONTS.heading, fontSize: 12, lineHeight: 15, letterSpacing: -0.24 }}>
        {`${now}/${of}`}
      </AppText>
    </View>
  );
};
