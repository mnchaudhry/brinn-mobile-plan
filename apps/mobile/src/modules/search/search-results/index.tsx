import { ScrollView } from 'react-native';
import { type SearchResult } from '@brinn/domain/rules/search/search.types';
import { FilterChip } from './filter-chip';
import { SEARCH_RESULTS_STYLES } from './search-results.constants';
import { ResultGroup } from './result-group';
import { useSearchResults } from './use-search-results';

interface Props {
  results: readonly SearchResult[];
  onOpen: () => void;
}

export const SearchResults = ({ results, onOpen }: Props) => {
  const { filter, setFilter, filters, groups } = useSearchResults({ results });

  return (
    <>
      <ScrollView horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} style={SEARCH_RESULTS_STYLES.scroll} contentContainerStyle={SEARCH_RESULTS_STYLES.filters}>
        {filters.map(({ value, title, count }) => (
          <FilterChip key={value} title={title} count={count} isSelected={value === filter} onPress={() => setFilter(value)} />
        ))}
      </ScrollView>
      {groups.map((group) => (
        <ResultGroup key={group.kind} group={group} onOpen={onOpen} />
      ))}
    </>
  );
};
