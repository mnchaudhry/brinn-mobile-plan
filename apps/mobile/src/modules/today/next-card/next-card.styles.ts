import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createNextCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginTop: 16, padding: 16, borderRadius: RADIUS.card, backgroundColor: colors.wash2 },
    words: { flex: 1 },
    title: { marginTop: 6, fontFamily: FONTS.serif, fontSize: 25, lineHeight: 28 },
    note: { marginTop: 4 },
  });
