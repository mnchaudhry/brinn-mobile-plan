import { StyleSheet } from 'react-native';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createStillRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10, borderBottomColor: colors.line },
    divided: { borderBottomWidth: 1 },
    box: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 17, backgroundColor: colors.soft1 },
    words: { flex: 1, minWidth: 0 },
    head: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 10 },
    name: { fontFamily: FONTS.bodySemi },
  });
