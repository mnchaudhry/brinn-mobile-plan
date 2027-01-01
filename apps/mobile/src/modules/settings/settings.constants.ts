import { StyleSheet } from 'react-native';
import { type ThemeMode } from '@brinn/domain/entities/entities.types';

export const MODE_NAMES: Record<ThemeMode, string> = { light: 'Light', dark: 'Dark', auto: 'Same as phone' };

export const SETTINGS_STYLES = StyleSheet.create({ content: { paddingTop: 14 } });
