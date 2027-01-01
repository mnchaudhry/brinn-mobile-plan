import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createStepProgressStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { width: 124, flexDirection: 'row', alignSelf: 'center', gap: 5 },
    bar: { flex: 1, height: 5, overflow: 'hidden', borderRadius: RADIUS.bar, backgroundColor: colors.soft2 },
    fill: { flex: 1, borderRadius: RADIUS.bar, backgroundColor: colors.accentStroke },
  });
