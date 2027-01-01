import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createNeighbourCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { flex: 1, minWidth: 0, padding: 14, borderRadius: RADIUS.field, borderWidth: 1, borderColor: colors.line },
    day: { lineHeight: 17 },
    title: { marginTop: 3, fontSize: 18, lineHeight: 21 },
    right: { textAlign: 'right' },
  });
