import { StyleSheet } from 'react-native';

export const HUE_STOPS: readonly number[] = [0, 60, 120, 180, 240, 300, 360];

export const HUE_TRACK = { strength: 80, lightness: 55 };

export const COLOR_SLIDERS_STYLES = StyleSheet.create({
  row: { flexDirection: 'row', gap: 16 },
});
