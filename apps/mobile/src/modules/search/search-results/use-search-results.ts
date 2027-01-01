import { useState } from 'react';
import { countKinds } from '@brinn/domain/rules/search/index';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';
import { KINDS } from '../search.constants';
import { type SearchFilter, type SearchGroup } from '../search.types';

export const useSearchResults = ({ results }: { results: readonly SearchResult[] }) => {
  const counts = countKinds(results);
  const [filter, setFilter] = useState<SearchFilter>('all');
  const filters: { value: SearchFilter; title: string; count: number }[] = [{ value: 'all', title: 'All', count: results.length }, ...KINDS.map(({ kind, title }) => ({ value: kind, title, count: counts[kind] }))];
  const groups: SearchGroup[] = KINDS.filter(({ kind }) => filter === 'all' || filter === kind).map(({ kind, title }) => ({ kind, title, results: results.filter((result) => result.kind === kind) }));

  return { filter, setFilter, filters: filters.filter(({ count }) => count > 0), groups: groups.filter((group) => group.results.length > 0) };
};
