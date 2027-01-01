import { StyleSheet } from 'react-native';
import { type Theme } from '@/theme/theme.types';

export const createTabBarStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, paddingHorizontal: 8, borderTopWidth: 1, borderTopColor: colors.line, backgroundColor: colors.surface },
  });
