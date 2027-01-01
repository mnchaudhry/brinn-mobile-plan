import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { Path, Svg } from 'react-native-svg';
import { AppText } from '@/components/app-text';
import { Icon } from '@/components/icon';
import { Mascot } from '@/components/mascot';
import { type ReminderSlot } from '../remind.types';
import { DIAL, DIAL_ARC, DIAL_LENGTH, DIAL_TICKS } from './time-dial.constants';
import { useTimeDial } from './use-time-dial';

interface Props {
  slot: ReminderSlot;
  at: number;
  onChange: (at: number) => void;
}

export const TimeDial = ({ slot, at, onChange }: Props) => {
  const { styles, colors, data, gesture, fraction, knobStyle, fullTime, nudge } = useTimeDial({ slot, at, onChange });

  return (
    <GestureDetector gesture={gesture}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={data.sheetTitle}
        accessibilityValue={{ text: fullTime }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={nudge}
        style={styles.dial}
      >
        <Svg width={DIAL.width} height={DIAL.height}>
          <Path d={DIAL_ARC} stroke={colors.soft2} strokeWidth={12} strokeLinecap="round" fill="none" />
          <Path d={DIAL_ARC} stroke={colors.accentStroke} strokeWidth={12} strokeLinecap="round" fill="none" strokeDasharray={`${DIAL_LENGTH * fraction} ${DIAL_LENGTH * 2}`} />
          {DIAL_TICKS.map(({ d, opacity }) => (
            <Path key={d} d={d} stroke={colors.muted} strokeWidth={2} strokeLinecap="round" opacity={opacity} />
          ))}
        </Svg>
        <View style={styles.baseline} />
        <View style={styles.mascot}>
          <Mascot size={134} />
        </View>
        <AppText variant="small" color="muted" style={[styles.end, styles.start]}>
          {data.from}
        </AppText>
        <AppText variant="small" color="muted" style={[styles.end, styles.finish]}>
          {data.till}
        </AppText>
        <View style={[styles.knob, slot === 'morning' ? styles.sun : styles.moon, knobStyle]}>
          <Icon name={data.icon} size={slot === 'morning' ? 26 : 24} strokeWidth={2} color={slot === 'morning' ? undefined : 'onInk'} />
        </View>
      </View>
    </GestureDetector>
  );
};
