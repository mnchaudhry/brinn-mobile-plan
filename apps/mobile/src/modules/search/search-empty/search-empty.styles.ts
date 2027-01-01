import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createSearchEmptyStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    box: { marginTop: 28, alignItems: 'center' },
    circle: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill, backgroundColor: colors.soft1 },
    title: { marginTop: 14, fontSize: 23, lineHeight: 28, textAlign: 'center' },
    note: { marginTop: 6 },
    add: { marginTop: 16, paddingHorizontal: 18 },
    known: { marginTop: 24 },
    words: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  });
