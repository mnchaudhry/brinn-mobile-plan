import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createButtonStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    button: { minHeight: SIZE.button, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: RADIUS.pill, borderWidth: 1 },
    small: { minHeight: 36, paddingHorizontal: 14 },
    primary: { backgroundColor: colors.accent, borderColor: colors.accent },
    secondary: { borderColor: colors.line },
    tonal: { backgroundColor: colors.surface, borderColor: colors.line },
    danger: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.danger },
    ghost: { borderColor: 'transparent' },
    disabled: { opacity: 0.45 },
    underlined: { textDecorationLine: 'underline' },
  });
