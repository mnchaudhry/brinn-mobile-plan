import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayDotStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    dot: { width: 5, height: 5, marginTop: 2, borderRadius: RADIUS.pill },
    filled: { backgroundColor: colors.accentStroke },
    hollow: { borderWidth: 1.5, borderColor: colors.lineStrong },
  });
