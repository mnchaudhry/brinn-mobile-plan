import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createListRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 4, borderBottomColor: colors.line },
    divided: { borderBottomWidth: 1 },
    words: { flex: 1, minWidth: 0 },
  });
