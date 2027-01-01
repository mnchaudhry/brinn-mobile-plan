import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createShapeTileStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    tile: { flex: 1, height: 84, alignItems: 'center', justifyContent: 'flex-end', overflow: 'hidden', borderRadius: RADIUS.field, borderWidth: 1, borderColor: colors.line },
    selected: { borderWidth: 2, borderColor: colors.ink },
  });
