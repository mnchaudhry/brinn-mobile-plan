import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const SEARCH_RESULTS_STYLES = StyleSheet.create({
  scroll: { flexGrow: 0, marginTop: 12, marginHorizontal: -PAGE_PADDING },
  filters: { gap: 6, paddingHorizontal: PAGE_PADDING },
});
