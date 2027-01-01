import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Path, Svg } from 'react-native-svg';
import { useTheme } from '@/theme/use-theme';
import { createDropEntrance, createLetterEntrance } from '../start.animations';
import { WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_SIZE, WORDMARK_UNIT, WORDMARK_VIEW_BOX } from './wordmark.constants';

export const Wordmark = () => {
  const { colors } = useTheme();

  return (
    <View style={WORDMARK_SIZE}>
      {WORDMARK_LETTERS.map((letter, index) => (
        <Animated.View key={letter} entering={createLetterEntrance({ delay: 900 + index * 80, duration: 500, distance: 24 * WORDMARK_UNIT })} style={StyleSheet.absoluteFill}>
          <Svg {...WORDMARK_SIZE} viewBox={WORDMARK_VIEW_BOX}>
            <Path d={letter} fill={colors.ink} />
          </Svg>
        </Animated.View>
      ))}
      <Animated.View entering={createDropEntrance({ unit: WORDMARK_UNIT })} style={StyleSheet.absoluteFill}>
        <Svg {...WORDMARK_SIZE} viewBox={WORDMARK_VIEW_BOX}>
          <Path d={WORDMARK_DOT} fill={colors.ink} />
        </Svg>
      </Animated.View>
    </View>
  );
};
