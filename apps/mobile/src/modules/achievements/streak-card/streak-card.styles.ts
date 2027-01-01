import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createStreakCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { marginTop: 14, padding: 16, borderRadius: RADIUS.sheet, backgroundColor: colors.wash2 },
    head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    words: { flex: 1, minWidth: 0 },
    title: { fontSize: 23, lineHeight: 28 },
    scarf: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.field, backgroundColor: colors.page },
    days: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
    note: { marginTop: 12 },
  });
