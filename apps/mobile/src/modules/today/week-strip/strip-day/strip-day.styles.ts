import { StyleSheet } from 'react-native';
import { PHOTO_TILE } from '@brinn/tokens/colors.constants';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';
import { DAY_WIDTH } from '../week-strip.constants';

export const createStripDayStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    tile: { width: DAY_WIDTH, height: 46, paddingTop: 2, alignItems: 'center', borderRadius: RADIUS.medium, borderWidth: 1.5, borderColor: colors.line, backgroundColor: colors.surface },
    past: { borderColor: 'transparent', backgroundColor: colors.soft1 },
    birthday: { backgroundColor: colors.pink },
    selected: { borderColor: colors.ink },
    weekday: { fontFamily: FONTS.bodyMedium, fontSize: 11, lineHeight: 13 },
    onPhoto: { color: PHOTO_TILE.ink },
    number: { fontFamily: FONTS.heading, fontSize: 15, lineHeight: 17 },
  });
