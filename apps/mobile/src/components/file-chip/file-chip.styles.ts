import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createFileChipStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    chip: { maxWidth: 220, minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, borderRadius: RADIUS.small, backgroundColor: colors.soft1 },
    words: { flexShrink: 1 },
    name: { fontFamily: FONTS.bodyBold },
    remove: { position: 'absolute', top: -6, right: -6, borderRadius: RADIUS.pill, borderWidth: 2, borderColor: colors.surface },
  });
