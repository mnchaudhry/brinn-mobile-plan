import { type AccessibilityActionEvent } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import { formatMinutesWithPeriod } from '@brinn/domain/rules/times/index';
import { useStyles } from '@/theme/use-styles';
import { REMINDER_SLOTS } from '../remind.constants';
import { type ReminderSlot } from '../remind.types';
import { DIAL } from './time-dial.constants';
import { createTimeDialStyles } from './time-dial.styles';

interface TimeDialInput {
  slot: ReminderSlot;
  at: number;
  onChange: (at: number) => void;
}

export const useTimeDial = ({ slot, at, onChange }: TimeDialInput) => {
  const { styles, colors } = useStyles(createTimeDialStyles);
  const data = REMINDER_SLOTS[slot];
  const fraction = (at - data.base) / 720;
  const angle = Math.PI * (1 - fraction);
  const knobStyle = { left: DIAL.centerX + DIAL.radius * Math.cos(angle) - DIAL.knob / 2, top: DIAL.centerY - DIAL.radius * Math.sin(angle) - DIAL.knob / 2 };

  const put = (next: number) => onChange(Math.max(data.base, Math.min(data.base + 720, next)));

  const aim = (pointX: number, pointY: number) => {
    const x = pointX - DIAL.centerX;
    const y = DIAL.centerY - pointY;
    const edge = x < 0 ? Math.PI : 0;
    const turn = y < 0 ? edge : Math.atan2(y, x);
    put(data.base + Math.round((1 - turn / Math.PI) * 144) * 5);
  };

  const nudge = ({ nativeEvent }: AccessibilityActionEvent) => put(at + (nativeEvent.actionName === 'increment' ? 5 : -5));

  const gesture = Gesture.Pan()
    .runOnJS(true)
    .minDistance(0)
    .onBegin(({ x, y }) => aim(x, y))
    .onUpdate(({ x, y }) => aim(x, y));

  return { styles, colors, data, gesture, fraction, knobStyle, fullTime: formatMinutesWithPeriod(at), nudge };
};
