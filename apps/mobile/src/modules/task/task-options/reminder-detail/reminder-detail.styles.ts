import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createReminderDetailStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: { flexDirection: 'row', alignItems: 'center', minHeight: 52, marginTop: 10, paddingLeft: 16, paddingRight: 8, borderRadius: RADIUS.card, backgroundColor: colors.wash0 },
    text: { flex: 1, fontFamily: FONTS.bodySemi },
    field: { flex: 1, minHeight: 52, fontFamily: FONTS.bodySemi },
  });
