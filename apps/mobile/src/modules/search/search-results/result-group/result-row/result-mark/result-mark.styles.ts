import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createResultMarkStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    circle: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.soft1 },
    day: { borderRadius: RADIUS.small, backgroundColor: colors.wash2 },
    photo: { width: 40, height: 40, overflow: 'hidden', borderRadius: RADIUS.small },
  });
