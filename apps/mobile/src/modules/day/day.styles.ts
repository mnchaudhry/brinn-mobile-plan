import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createEmptyDayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { marginTop: 16, padding: 16, borderRadius: RADIUS.card, backgroundColor: colors.wash0 },
    title: { lineHeight: 26 },
    note: { marginTop: 3, lineHeight: 21 },
    actions: { flexDirection: 'row', gap: 8, marginTop: 14 },
    add: { alignSelf: 'flex-start', marginTop: 14, backgroundColor: colors.surface },
    plans: { marginTop: 12 },
    plan: { flexDirection: 'row', gap: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
    time: { minWidth: 42 },
    words: { flex: 1, minWidth: 0 },
  });
