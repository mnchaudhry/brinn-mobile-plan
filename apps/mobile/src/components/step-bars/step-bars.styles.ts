import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createStepBarsStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: 5 },
    bar: { width: 26, height: 6, borderRadius: RADIUS.bar, backgroundColor: colors.faint },
    done: { backgroundColor: colors.accentStroke },
  });
