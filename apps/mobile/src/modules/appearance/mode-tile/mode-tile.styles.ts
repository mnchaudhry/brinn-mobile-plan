import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createModeTileStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    tile: { flex: 1, minWidth: 0 },
    ring: { padding: 3, borderRadius: 21, borderWidth: 2, borderColor: 'transparent' },
    selected: { borderColor: colors.ink },
    frame: { height: 140, overflow: 'hidden', borderRadius: 16, borderWidth: 1, borderColor: colors.line },
    half: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '50%', overflow: 'hidden' },
    title: { marginTop: 6, textAlign: 'center' },
  });
