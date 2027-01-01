import { StyleSheet } from 'react-native';
import { type ButtonVariant } from '@/components/button/button.types';
import { type MascotMood } from '@/components/mascot/mascot.types';

export const MOODS: readonly MascotMood[] = ['idle', 'happy', 'think', 'listen', 'sleep', 'sleepy'];

export const BUTTONS: readonly ButtonVariant[] = ['primary', 'secondary', 'tonal', 'ghost', 'danger'];

export const GALLERY_STYLES = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  column: { gap: 12, paddingBottom: 24 },
});
