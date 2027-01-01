import { StyleSheet } from 'react-native';
import { type ThemeMode } from '@brinn/domain/entities/entities.types';

export const MODE_OPTIONS: readonly { value: ThemeMode; title: string }[] = [
  { value: 'light', title: 'Light' },
  { value: 'dark', title: 'Dark' },
  { value: 'auto', title: 'Same as phone' },
];

export const APPEARANCE_STYLES = StyleSheet.create({
  content: { paddingTop: 14 },
  tiles: { flexDirection: 'row', gap: 6, marginHorizontal: -5 },
});
