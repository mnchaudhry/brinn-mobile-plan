import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createIconButtonStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    button: { alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill },
    bordered: { borderWidth: 1, borderColor: colors.line },
  });
