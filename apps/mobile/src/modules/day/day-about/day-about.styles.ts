import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayAboutStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { marginTop: 18, paddingTop: 14, paddingHorizontal: 16, paddingBottom: 12, borderRadius: RADIUS.card, backgroundColor: colors.wash0 },
    title: { fontSize: 20, lineHeight: 24 },
    heading: { marginTop: 16 },
    moods: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
    mood: { minHeight: 36, paddingHorizontal: 15, justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.soft2 },
    people: { marginTop: 6 },
  });
