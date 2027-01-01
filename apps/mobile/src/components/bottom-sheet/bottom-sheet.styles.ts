import { StyleSheet } from 'react-native';
import { PAGE_PADDING, RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createBottomSheetStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    fill: { flex: 1 },
    shade: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.overlay },
    sheet: { marginTop: 'auto', maxHeight: '92%', backgroundColor: colors.page, borderTopLeftRadius: RADIUS.sheet, borderTopRightRadius: RADIUS.sheet, overflow: 'hidden' },
    content: { paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: PAGE_PADDING },
  });
