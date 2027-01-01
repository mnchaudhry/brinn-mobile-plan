import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createHighlightCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8, padding: 16, borderRadius: RADIUS.card },
    birthday: { backgroundColor: colors.pink },
    quiet: { paddingBottom: 28, backgroundColor: colors.teal },
    words: { flex: 1, minWidth: 0 },
    title: { lineHeight: 24 },
    note: { marginTop: 3, lineHeight: 20 },
  });
