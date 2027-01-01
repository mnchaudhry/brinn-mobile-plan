import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg';
import { AppText } from '@/components/app-text';
import { useColorSlider } from './use-color-slider';

interface Props {
  label: string;
  value: number;
  max: number;
  stops: readonly string[];
  thumb: string;
  onChange: (value: number) => void;
}

export const ColorSlider = ({ label, value, max, stops, thumb, onChange }: Props) => {
  const { styles, gesture, gradientId, thumbStyle, measureTrack, nudge } = useColorSlider({ value, max, onChange });

  return (
    <View style={styles.box}>
      <AppText variant="small" color="muted">
        {label}
      </AppText>
      <GestureDetector gesture={gesture}>
        <View
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={label}
          accessibilityValue={{ min: 0, max, now: Math.round(value) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={nudge}
          onLayout={measureTrack}
          style={styles.touch}
        >
          <View style={styles.track}>
            <Svg width="100%" height="100%">
              <Defs>
                <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                  {stops.map((color, index) => (
                    <Stop key={`${index}-${color}`} offset={index / (stops.length - 1)} stopColor={color} />
                  ))}
                </LinearGradient>
              </Defs>
              <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
            </Svg>
          </View>
          <View style={[styles.rim, thumbStyle]}>
            <View style={[styles.thumb, { backgroundColor: thumb }]} />
          </View>
        </View>
      </GestureDetector>
    </View>
  );
};
