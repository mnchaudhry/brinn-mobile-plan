import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayEditorStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    title: { minHeight: 48, marginTop: 8, paddingHorizontal: 14, borderRadius: RADIUS.medium, borderColor: colors.lineStrong, fontFamily: FONTS.serif, fontSize: 25 },
    photo: { marginTop: 13 },
    body: { marginTop: 12, paddingHorizontal: 14, paddingVertical: 12, borderRadius: RADIUS.medium, borderColor: colors.lineStrong, fontFamily: FONTS.serif, fontSize: 19, lineHeight: 26 },
  });
