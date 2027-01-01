import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createTimelineRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: 16 },
    tall: { minHeight: 59 },
    time: { width: 50, lineHeight: 22 },
    rail: { width: 12, alignItems: 'center' },
    dot: { width: 12, height: 12, marginTop: 6, borderRadius: RADIUS.pill },
    filled: { backgroundColor: colors.accentStroke },
    hollow: { borderWidth: 2, borderColor: colors.lineStrong },
    line: { flex: 1, width: 2, marginTop: 5, marginBottom: -1, backgroundColor: colors.line },
    words: { flex: 1, paddingBottom: 16 },
    title: { fontSize: 16, lineHeight: 21 },
  });
