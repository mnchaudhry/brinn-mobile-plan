import { StyleSheet } from 'react-native';
import { SWITCH_KNOB } from '@brinn/tokens/colors.constants';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createSwitchStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    track: { width: 56, height: 32, padding: 3, borderRadius: RADIUS.pill, backgroundColor: colors.disabled },
    on: { backgroundColor: colors.accentDeep },
    knob: { width: 26, height: 26, borderRadius: RADIUS.pill, backgroundColor: SWITCH_KNOB },
  });
