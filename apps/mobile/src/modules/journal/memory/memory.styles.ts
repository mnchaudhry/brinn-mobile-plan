import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createMemoryStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    memory: { paddingVertical: 16 },
    divided: { borderBottomWidth: 1, borderBottomColor: colors.line },
    top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    words: { flex: 1, minWidth: 0 },
    day: { lineHeight: 17 },
    photo: { marginTop: 12 },
    body: { marginTop: 10, fontSize: 16, lineHeight: 24 },
  });
