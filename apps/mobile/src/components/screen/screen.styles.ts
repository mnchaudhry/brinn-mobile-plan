import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createScreenStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.page },
    content: { flexGrow: 1, paddingTop: 16, paddingHorizontal: PAGE_PADDING },
    footer: { paddingTop: 12, paddingHorizontal: PAGE_PADDING },
  });
