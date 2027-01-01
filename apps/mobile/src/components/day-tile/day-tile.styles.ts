import { StyleSheet } from 'react-native';
import { PHOTO_TILE } from '@brinn/tokens/colors.constants';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';
import { type Theme } from '@/theme/theme.types';

export const createDayTileStyles = ({ colors }: Theme) =>
  StyleSheet.create({
    tile: { width: 44, paddingTop: 4, alignItems: 'center', overflow: 'hidden', borderRadius: RADIUS.medium },
    locked: { paddingTop: 0, justifyContent: 'center', gap: 1, backgroundColor: colors.soft2 },
    lockedDay: { fontFamily: FONTS.heading, fontSize: 13, lineHeight: 15 },
    photo: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
    shade: { ...StyleSheet.absoluteFillObject, backgroundColor: PHOTO_TILE.shade, opacity: 0.42 },
    day: { fontFamily: FONTS.heading, fontSize: 15, lineHeight: 18 },
  });
