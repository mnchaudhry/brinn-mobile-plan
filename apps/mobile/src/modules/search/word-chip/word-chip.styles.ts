import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createWordChipStyles = ({ colors }: Theme) =>
  StyleSheet.create({ chip: { minHeight: 34, paddingHorizontal: 14, justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface } });
