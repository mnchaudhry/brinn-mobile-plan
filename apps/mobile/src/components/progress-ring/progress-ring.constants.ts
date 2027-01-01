import { StyleSheet } from 'react-native';

export const RING_LENGTH = 120.95;

export const PROGRESS_RING_STYLES = StyleSheet.create({
  ring: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center' },
  circle: { position: 'absolute', transform: [{ rotate: '-90deg' }] },
});
