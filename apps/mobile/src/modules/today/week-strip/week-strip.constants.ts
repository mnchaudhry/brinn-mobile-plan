import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const DAYS_AHEAD = 9;

export const SELECTABLE_DAYS = 6;

export const DAY_WIDTH = 44;

export const DAY_GAP = 6;

export const WEEK_STRIP_STYLES = StyleSheet.create({
  strip: { flexGrow: 0, marginTop: 8, marginHorizontal: -PAGE_PADDING },
  row: { gap: DAY_GAP, paddingHorizontal: PAGE_PADDING },
});
