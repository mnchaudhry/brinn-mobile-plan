import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createCalendarDayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    cell: { width: 44, height: 42, paddingTop: 4, alignItems: 'center', borderRadius: RADIUS.medium },
    missed: { backgroundColor: colors.soft1 },
    today: { paddingTop: 2.5, borderWidth: 1.5, borderColor: colors.ink, backgroundColor: colors.surface },
    day: { fontFamily: FONTS.heading, fontSize: 15, lineHeight: 18 },
    month: { fontFamily: FONTS.heading, fontSize: 11, lineHeight: 13 },
  });
