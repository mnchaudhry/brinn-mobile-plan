import { StyleSheet } from 'react-native';
import { RADIUS } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';

export const BROWSE_TILE_STYLES = StyleSheet.create({
  tile: { flex: 1, minHeight: 76, justifyContent: 'space-between', gap: 6, paddingVertical: 12, paddingHorizontal: 14, borderRadius: RADIUS.field },
  words: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', columnGap: 8 },
  title: { fontFamily: FONTS.bodyBold, lineHeight: 20 },
});
