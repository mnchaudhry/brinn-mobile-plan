import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createGoalCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { flexGrow: 1, flexBasis: '45%', minHeight: 118, padding: 14, borderRadius: RADIUS.card, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
    title: { lineHeight: 21 },
    count: { marginTop: 4, marginBottom: 'auto' },
  });
