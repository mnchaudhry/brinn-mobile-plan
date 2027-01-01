import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createListeningBarStyles = ({ colors }: Theme) => StyleSheet.create({ bar: { width: 4, borderRadius: RADIUS.bar, backgroundColor: colors.accent } });
