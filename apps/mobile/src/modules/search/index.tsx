import { Screen } from '@/components/screen';
import { SearchBrowse } from './search-browse';
import { SearchEmpty } from './search-empty';
import { SearchField } from './search-field';
import { SearchResults } from './search-results';
import { SEARCH_STYLES } from './search.constants';
import { useSearchScreen } from './use-search-screen';

export const SearchScreen = () => {
  const { query, setQuery, word, results, keep } = useSearchScreen();

  return (
    <Screen hasBottomInset contentContainerStyle={SEARCH_STYLES.content} header={<SearchField query={query} onChange={setQuery} onSubmit={keep} />}>
      {word ? null : <SearchBrowse onPick={setQuery} />}
      {results.length > 0 ? <SearchResults key={word} results={results} onOpen={keep} /> : null}
      {word && results.length === 0 ? <SearchEmpty word={word} onPick={setQuery} /> : null}
    </Screen>
  );
};
