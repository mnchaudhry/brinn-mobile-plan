import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAvatarStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    circle: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.soft1 },
    large: { borderWidth: 0, backgroundColor: colors.wash2 },
    photo: { width: '100%', height: '100%' },
  });
