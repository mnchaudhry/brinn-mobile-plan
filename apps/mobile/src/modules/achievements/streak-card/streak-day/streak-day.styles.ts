import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { type Theme } from '@/theme/theme.types';

export const createStreakDayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    day: { alignItems: 'center', gap: 5 },
    circle: { width: 22, height: 22, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.pill },
    done: { backgroundColor: colors.accentStroke },
    today: { borderWidth: 1.5, borderColor: colors.ink },
    open: { backgroundColor: colors.page },
  });
