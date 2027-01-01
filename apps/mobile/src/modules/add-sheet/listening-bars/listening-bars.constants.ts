import { StyleSheet } from 'react-native';

export const BAR_HEIGHTS: readonly number[] = [10, 16, 22, 10, 22, 18, 38, 22, 40, 12, 20, 24, 14, 22, 14, 28, 16];

export const BAR_BEAT_MS = 1100;

export const LISTENING_BARS_STYLES = StyleSheet.create({
  row: { flex: 1, height: 94, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
