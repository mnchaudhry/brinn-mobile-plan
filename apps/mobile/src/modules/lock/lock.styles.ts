import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createLockStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    screen: { ...StyleSheet.absoluteFillObject, alignItems: 'center', paddingHorizontal: PAGE_PADDING, overflow: 'hidden', backgroundColor: colors.wash0 },
    note: { marginTop: 8 },
    unlock: { alignSelf: 'stretch', marginTop: 19 },
    passcode: { marginTop: 4 },
    message: { textAlign: 'center' },
    mascot: { marginTop: 'auto' },
  });
