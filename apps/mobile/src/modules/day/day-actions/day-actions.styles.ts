import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayActionsStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    add: { minHeight: SIZE.chip, paddingHorizontal: 16, justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
    cancel: { minHeight: SIZE.chip, paddingHorizontal: 10, justifyContent: 'center' },
    save: { minHeight: SIZE.chip, paddingHorizontal: 18 },
  });
