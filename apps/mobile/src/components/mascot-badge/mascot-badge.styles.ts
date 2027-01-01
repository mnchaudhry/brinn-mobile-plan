import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createMascotBadgeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    circle: { width: SIZE.tabMascot, height: SIZE.tabMascot, overflow: 'hidden', borderRadius: RADIUS.pill, backgroundColor: colors.wash2 },
    mascot: { position: 'absolute', left: 0, top: 8 },
  });
