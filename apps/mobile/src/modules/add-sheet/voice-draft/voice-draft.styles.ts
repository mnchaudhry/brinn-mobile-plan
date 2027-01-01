import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createVoiceDraftStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    pill: { height: 46, flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8, marginLeft: -8, paddingHorizontal: 6, borderRadius: RADIUS.pill, backgroundColor: colors.soft1 },
  });
