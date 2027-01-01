import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createAddBoxStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      minHeight: 52,
      marginTop: 6,
      paddingLeft: 12,
      paddingRight: 8,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    circle: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.lineStrong },
    field: { flex: 1, minHeight: 50, fontSize: 15 },
    add: { minHeight: 36, paddingHorizontal: 14, justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.accent },
    addText: { fontSize: 14 },
  });
