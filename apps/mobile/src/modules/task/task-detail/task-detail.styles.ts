import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createTaskDetailStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    edit: { minHeight: SIZE.touch, paddingHorizontal: 16, justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line },
    rows: { marginTop: 6 },
    actions: { flexDirection: 'row', gap: 8, marginTop: 12 },
    action: { flex: 1 },
    reopen: { marginTop: 12 },
  });
