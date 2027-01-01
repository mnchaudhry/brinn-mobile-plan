import { StyleSheet } from 'react-native';
import { PAGE_PADDING, RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createSearchFieldStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    bar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.line },
    box: {
      flex: 1,
      minWidth: 0,
      minHeight: SIZE.touch,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingLeft: 17,
      paddingRight: 8,
      borderRadius: RADIUS.pill,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    field: { flex: 1, minHeight: 42 },
    cancel: { paddingVertical: 10 },
  });
