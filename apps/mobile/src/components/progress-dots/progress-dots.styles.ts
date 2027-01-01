import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createProgressDotsStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { height: 16, flexDirection: 'row', alignItems: 'center', gap: 8 },
    dot: { flexShrink: 1, width: 12, height: 12, borderRadius: RADIUS.pill, backgroundColor: colors.line },
    done: { backgroundColor: colors.accentStroke },
  });
