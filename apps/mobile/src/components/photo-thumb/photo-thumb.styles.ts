import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createPhotoThumbStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: { width: 60, height: 60 },
    frame: { flex: 1, overflow: 'hidden', borderRadius: RADIUS.small, backgroundColor: colors.peach },
    photo: { width: '100%', height: '100%' },
    remove: { position: 'absolute', top: -6, right: -6, borderRadius: RADIUS.pill, borderWidth: 2, borderColor: colors.surface },
  });
