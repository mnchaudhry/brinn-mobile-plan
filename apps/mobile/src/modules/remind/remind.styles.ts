import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createRemindStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    bars: { paddingTop: 16, height: 60, justifyContent: 'center' },
    sections: { marginTop: 16 },
    section: { paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.line },
    heading: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
    title: { fontSize: 16, lineHeight: 21 },
    hint: { marginTop: 8, minHeight: 30, textAlign: 'center', textAlignVertical: 'center' },
    content: { paddingTop: PAGE_PADDING },
  });
