import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createTaskCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { marginTop: -4, paddingTop: 16, paddingHorizontal: 16, paddingBottom: 20, borderRadius: RADIUS.sheet, backgroundColor: colors.wash2 },
    title: { marginTop: 13 },
    due: { marginTop: 6 },
  });
