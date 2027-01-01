import { StyleSheet } from 'react-native';
import { PAGE_PADDING } from '@brinn/tokens/space.constants';

export const JOURNAL_STYLES = StyleSheet.create({
  header: { paddingTop: 16, paddingHorizontal: PAGE_PADDING, paddingBottom: 4 },
  content: { paddingTop: 0 },
  memories: { marginTop: 18 },
});
