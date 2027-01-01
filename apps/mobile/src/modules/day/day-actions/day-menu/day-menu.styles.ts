import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayMenuStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    fill: { ...StyleSheet.absoluteFillObject },
    menu: { position: 'absolute', right: PAGE_PADDING, minWidth: 190, overflow: 'hidden', borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
    item: { minHeight: 46, paddingHorizontal: 16, justifyContent: 'center' },
    divided: { borderTopWidth: 1, borderTopColor: colors.line },
  });
