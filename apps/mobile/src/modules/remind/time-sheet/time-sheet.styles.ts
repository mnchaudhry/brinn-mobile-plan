import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createTimeSheetStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
    nudge: { width: SIZE.headerButton, height: SIZE.headerButton, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
    time: { fontFamily: FONTS.serif, fontSize: 46, lineHeight: 49, letterSpacing: -0.92 },
    period: { fontFamily: FONTS.serif, fontSize: 24, letterSpacing: 0 },
    save: { marginTop: 16, minHeight: 46 },
  });
