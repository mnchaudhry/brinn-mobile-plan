import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAppearanceStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    mascotRow: { marginTop: 20, borderTopWidth: 1, borderTopColor: colors.line },
    mascot: { width: 38, height: 38, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden', borderRadius: RADIUS.pill, backgroundColor: colors.wash2 },
  });
