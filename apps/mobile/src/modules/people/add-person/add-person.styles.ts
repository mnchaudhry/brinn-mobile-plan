import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createAddPersonStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 62 },
    circle: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
    field: { flex: 1, minHeight: 44, fontFamily: FONTS.heading, fontSize: 15 },
    add: { paddingHorizontal: 16 },
  });
