import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createActiveTaskStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { marginTop: 12, padding: 16, borderRadius: RADIUS.card, backgroundColor: colors.wash2 },
    top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    title: { marginTop: 8, lineHeight: 27 },
    next: { marginTop: 6 },
  });
