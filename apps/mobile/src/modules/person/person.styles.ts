import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createPersonStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    edit: { minHeight: SIZE.touch, paddingHorizontal: 16, justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
  });
