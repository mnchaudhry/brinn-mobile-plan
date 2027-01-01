import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';

export const WAVE_HEIGHTS = {
  page: [8, 14, 22, 12, 26, 18, 30, 16, 24, 10, 20, 28, 14, 22, 12, 26, 18, 9, 16, 24, 12, 8],
  memory: [8, 14, 22, 12, 18, 9, 24, 16, 10, 20, 13, 7, 17, 22, 11, 15, 8, 19, 12, 6, 14, 9],
  draft: [8, 14, 22, 12, 26, 18, 10, 24, 16, 28, 12, 20, 8, 22, 14, 26, 10, 18, 12, 8],
};

export const WAVEFORM_STYLES = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', overflow: 'hidden' },
  packed: { justifyContent: 'flex-start', gap: 3 },
  bar: { width: 3, borderRadius: RADIUS.bar },
});
