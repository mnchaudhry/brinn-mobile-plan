import { StyleSheet } from 'react-native';
import { SIZE } from '@brinn/tokens/space.constants';
import { FONTS } from '@brinn/tokens/type.constants';

export const TAB_ITEM_STYLES = StyleSheet.create({
  item: { flex: 1, minHeight: SIZE.tabBar, alignItems: 'center', justifyContent: 'center', gap: 4 },
  label: { fontFamily: FONTS.bodySemi, fontSize: 11, lineHeight: 14 },
  activeLabel: { fontFamily: FONTS.bodyBold },
});
