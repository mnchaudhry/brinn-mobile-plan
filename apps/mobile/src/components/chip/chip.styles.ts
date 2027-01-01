import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createChipStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    chip: { minHeight: SIZE.chip, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
    wide: { flex: 1 },
    hugging: { paddingHorizontal: 15 },
    selected: { borderColor: colors.ink, backgroundColor: colors.wash1 },
    selectedText: { fontFamily: FONTS.bodyBold },
  });
