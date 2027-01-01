import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { TEXT } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createTextFieldStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    input: { ...TEXT.field, lineHeight: undefined, color: colors.ink, paddingVertical: 0, paddingHorizontal: 0 },
    boxed: { minHeight: SIZE.touch, paddingHorizontal: 16, borderRadius: RADIUS.field, borderWidth: 1, borderColor: colors.muted },
    area: { lineHeight: 24, textAlignVertical: 'top' },
  });
