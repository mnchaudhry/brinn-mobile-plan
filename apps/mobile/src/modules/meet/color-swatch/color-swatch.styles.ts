import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createColorSwatchStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    button: { height: SIZE.touch, flexShrink: 1, flexBasis: SIZE.touch, alignItems: 'center', justifyContent: 'center' },
    ring: { width: 36, height: 36, padding: 3, borderRadius: RADIUS.pill, borderWidth: 2, borderColor: 'transparent' },
    selected: { borderColor: colors.ink },
    fill: { flex: 1, overflow: 'hidden', borderRadius: RADIUS.pill },
  });
