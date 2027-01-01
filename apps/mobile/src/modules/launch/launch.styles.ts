import { StyleSheet } from 'react-native';
import { TEXT } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createLaunchStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.page },
    name: { ...TEXT.hero, color: colors.ink },
  });
