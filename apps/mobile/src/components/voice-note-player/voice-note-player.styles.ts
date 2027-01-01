import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createVoiceNotePlayerStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      padding: 7,
      paddingRight: 16,
      borderRadius: RADIUS.pill,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    compact: { padding: 5, paddingRight: 16 },
  });
