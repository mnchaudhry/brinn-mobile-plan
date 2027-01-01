import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createIconCircleStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    circle: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.soft1 },
  });
