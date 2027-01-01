import { useId, useState } from 'react';
import { type AccessibilityActionEvent, type LayoutChangeEvent } from 'react-native';
import { Gesture } from 'react-native-gesture-handler';
import { useStyles } from '@/theme/use-styles';
import { createColorSliderStyles } from './color-slider.styles';
import { THUMB_SIZE } from './color-slider.constants';

export const useColorSlider = ({ value, max, onChange }: { value: number; max: number; onChange: (value: number) => void }) => {
  const { styles } = useStyles(createColorSliderStyles);
  const gradientId = `track${useId().replace(/\W/g, '')}`;
  const [width, setWidth] = useState(0);
  const room = Math.max(1, width - THUMB_SIZE);

  const clamp = (next: number) => Math.max(0, Math.min(max, next));

  const aim = (x: number) => onChange(clamp(((x - THUMB_SIZE / 2) / room) * max));

  const nudge = ({ nativeEvent }: AccessibilityActionEvent) => onChange(clamp(value + (nativeEvent.actionName === 'increment' ? max / 20 : -max / 20)));

  const measureTrack = ({ nativeEvent }: LayoutChangeEvent) => setWidth(nativeEvent.layout.width);

  const gesture = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetX([-4, 4])
    .failOffsetY([-12, 12])
    .onUpdate(({ x }) => aim(x));
  const tap = Gesture.Tap()
    .runOnJS(true)
    .onStart(({ x }) => aim(x));

  return { styles, gesture: Gesture.Race(gesture, tap), gradientId, thumbStyle: { left: (value / max) * room }, measureTrack, nudge };
};
