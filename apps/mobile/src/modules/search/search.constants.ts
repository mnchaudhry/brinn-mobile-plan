import { StyleSheet } from 'react-native';
import { type SearchKind } from '@brinn/domain/rules/search/search.types';

export const KINDS: readonly { kind: SearchKind; title: string }[] = [
  { kind: 'person', title: 'People' },
  { kind: 'plan', title: 'Plans' },
  { kind: 'day', title: 'Journal' },
  { kind: 'saved', title: 'Saved' },
];

export const SEARCH_STYLES = StyleSheet.create({ content: { paddingTop: 0 } });
