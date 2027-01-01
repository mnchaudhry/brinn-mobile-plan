import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createPersonCardStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    card: { width: 148, minHeight: 160, padding: 14, borderRadius: 22 },
    words: { flexGrow: 1 },
    top: { flexDirection: 'row', alignItems: 'center', gap: 9 },
    names: { flex: 1, minWidth: 0 },
    name: { fontFamily: FONTS.heading, fontSize: 15, lineHeight: 18 },
    line: { marginTop: 10, marginBottom: 8 },
    action: { alignSelf: 'flex-start', minHeight: 34, paddingHorizontal: 14, justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.page },
    actionText: { fontSize: 13 },
  });
