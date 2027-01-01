import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAccountRowStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingBottom: 16 },
    camera: {
      position: 'absolute',
      right: -3,
      bottom: -3,
      width: 26,
      height: 26,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: RADIUS.pill,
      borderWidth: 2,
      borderColor: colors.page,
      backgroundColor: colors.ink,
    },
    words: { flex: 1, minWidth: 0 },
    name: { lineHeight: 27 },
    edit: { minHeight: 38, justifyContent: 'center', paddingHorizontal: 14, borderRadius: RADIUS.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.surface },
  });
