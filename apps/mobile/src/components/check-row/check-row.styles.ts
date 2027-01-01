import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createCheckRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 4, borderBottomColor: colors.line },
    divided: { borderBottomWidth: 1 },
    circle: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 2, borderColor: colors.lineStrong },
    done: { backgroundColor: colors.accentStroke, borderColor: colors.accent },
    words: { flex: 1, minWidth: 0 },
    struck: { textDecorationLine: 'line-through' },
  });
