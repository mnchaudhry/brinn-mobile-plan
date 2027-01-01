import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createFilterChipStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    chip: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
    selected: { borderColor: colors.ink, backgroundColor: colors.soft1 },
    title: { fontSize: 13, lineHeight: 18 },
  });
