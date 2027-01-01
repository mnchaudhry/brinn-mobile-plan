import { StyleSheet } from 'react-native';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createAchievementSheetStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    close: { alignItems: 'flex-end' },
    badge: { alignItems: 'center', marginTop: -16 },
    title: { marginTop: 16, textAlign: 'center' },
    how: { maxWidth: 290, marginTop: 4, alignSelf: 'center', textAlign: 'center' },
    facts: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.line },
    right: { textAlign: 'right' },
    value: { fontFamily: FONTS.bodySemi },
    wear: { marginTop: 16 },
  });
