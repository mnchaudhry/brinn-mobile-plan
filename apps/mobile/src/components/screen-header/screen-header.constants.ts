import { StyleSheet } from 'react-native';

export const SCREEN_HEADER_STYLES = StyleSheet.create({
  row: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 8 },
  words: { flex: 1, minWidth: 0 },
  day: { fontSize: 18 },
});

export const EMPTY_PROGRESS = { now: 0, of: 10 };
