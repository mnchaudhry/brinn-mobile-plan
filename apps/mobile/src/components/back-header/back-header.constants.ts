import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const BACK_HEADER_STYLES = StyleSheet.create({
  row: { minHeight: 60, paddingTop: 16, paddingHorizontal: PAGE_PADDING, flexDirection: 'row', alignItems: 'center', gap: 12, zIndex: 2 },
  title: { flex: 1 },
});
