import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createPersonCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { paddingTop: 16, paddingHorizontal: 16, paddingBottom: 20, borderRadius: RADIUS.sheet },
    name: { marginTop: 13 },
    note: { marginTop: 6 },
    actions: { flexDirection: 'row', gap: 8, marginTop: 13 },
    action: { flex: 1, minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: RADIUS.pill, backgroundColor: colors.page },
  });
