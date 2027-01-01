import { type SearchKind, type SearchResult } from '@brinn/domain/rules/search/search.types';

export type SearchFilter = 'all' | SearchKind;

export interface SearchGroup {
  kind: SearchKind;
  title: string;
  results: readonly SearchResult[];
}
