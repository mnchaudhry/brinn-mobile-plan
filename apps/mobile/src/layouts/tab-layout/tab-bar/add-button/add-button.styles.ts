import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAddButtonStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    button: { width: 76, alignItems: 'center' },
    badge: { position: 'absolute', right: -4, top: -3, width: 24, height: 24, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 2, borderColor: colors.surface, backgroundColor: colors.ink },
  });
