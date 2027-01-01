import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createLockRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 67, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: colors.line },
    words: { flex: 1, minWidth: 0 },
  });
