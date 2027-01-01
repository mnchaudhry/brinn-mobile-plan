import { StyleSheet } from 'react-native';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createStartStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, alignItems: 'center', overflow: 'hidden', backgroundColor: colors.wash0 },
    wordmark: { marginTop: 128 },
    tagline: { width: 290, marginTop: 16 },
    taglineText: { fontFamily: FONTS.serif, fontSize: 22, lineHeight: 26, textAlign: 'center' },
    mascot: { marginTop: 'auto' },
  });
