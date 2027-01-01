import { StyleSheet } from 'react-native';
import { MASCOT_COLORS } from '@brinn/tokens/colors.constants';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';
import { DIAL } from './time-dial.constants';

export const createTimeDialStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    dial: { width: DIAL.width, height: DIAL.height, marginTop: 12, alignSelf: 'center' },
    baseline: { position: 'absolute', left: 26, right: 26, top: DIAL.centerY, borderTopWidth: 1, borderTopColor: colors.line },
    mascot: { position: 'absolute', left: 104, top: 71 },
    end: { position: 'absolute', top: 192, width: 42, textAlign: 'center' },
    start: { left: 0 },
    finish: { right: 0 },
    knob: { position: 'absolute', width: DIAL.knob, height: DIAL.knob, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 3, borderColor: colors.page },
    sun: { backgroundColor: MASCOT_COLORS[6] },
    moon: { backgroundColor: colors.ink },
  });
