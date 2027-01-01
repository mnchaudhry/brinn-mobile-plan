import { StyleSheet } from 'react-native';
import { RADIUS, SIZE } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createVoiceRecorderStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    stage: { flexDirection: 'row', alignItems: 'flex-end', gap: 26, marginTop: 14, paddingLeft: 6, borderBottomWidth: 1, borderBottomColor: colors.line },
    done: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14, borderRadius: RADIUS.pill, backgroundColor: colors.accent },
    type: { minHeight: SIZE.chip, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
    underlined: { textDecorationLine: 'underline' },
  });
