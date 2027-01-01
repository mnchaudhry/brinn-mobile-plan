import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAddFormStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: { marginTop: 12, paddingTop: 12, paddingLeft: 16, paddingRight: 10, paddingBottom: 10, borderRadius: RADIUS.field, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
    words: { maxHeight: 240 },
    saveRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginTop: 8 },
    pageNote: { flexShrink: 1 },
    save: { minHeight: SIZE.chip, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.accent },
    tiles: { flexDirection: 'row', gap: 8, marginTop: 10 },
  });
