import { StyleSheet } from 'react-native';
import { PAGE_PADDING, RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createTodayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    header: { paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: colors.line },
    back: { minHeight: SIZE.touch, paddingHorizontal: 12, justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
    written: { marginBottom: 14, paddingVertical: 14, paddingHorizontal: 16, borderRadius: RADIUS.card, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
  });
