import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const PLANS_STYLES = StyleSheet.create({
  header: { paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: 8 },
  content: { paddingTop: 0 },
  first: { marginTop: 8 },
  rows: { marginTop: 6 },
});
