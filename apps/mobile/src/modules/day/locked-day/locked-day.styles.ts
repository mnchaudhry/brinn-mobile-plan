import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createLockedDayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    title: { marginTop: 4 },
    note: { marginTop: 8 },
    unlock: { minHeight: SIZE.chip, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16, paddingHorizontal: 16, borderRadius: RADIUS.pill, backgroundColor: colors.accent },
    passcode: { marginTop: 4, alignItems: 'center' },
    message: { textAlign: 'center' },
  });
