import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createSettingsStyles = ({ colors }: Theme) => StyleSheet.create({ rows: { borderTopWidth: 1, borderTopColor: colors.line } });
