import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { RecentWords } from '../recent-words';
import { BrowseTile } from './browse-tile';
import { PersonCircle } from './person-circle';
import { SEARCH_BROWSE_STYLES } from './search-browse.constants';
import { useSearchBrowse } from './use-search-browse';

interface Props {
  onPick: (word: string) => void;
}

export const SearchBrowse = ({ onPick }: Props) => {
  const { people, pairs } = useSearchBrowse();

  return (
    <>
      <RecentWords onPick={onPick} />
      {people.length > 0 ? (
        <View style={SEARCH_BROWSE_STYLES.section}>
          <AppText variant="label" isHeading>
            People
          </AppText>
          <View style={SEARCH_BROWSE_STYLES.people}>
            {people.map((person) => (
              <PersonCircle key={person.id} person={person} />
            ))}
          </View>
        </View>
      ) : null}
      <View style={SEARCH_BROWSE_STYLES.section}>
        <AppText variant="label" isHeading>
          Look through
        </AppText>
        <View style={SEARCH_BROWSE_STYLES.tiles}>
          {pairs.map((pair) => (
            <View key={pair[0]?.title} style={SEARCH_BROWSE_STYLES.pair}>
              {pair.map((tile) => (
                <BrowseTile key={tile.title} tile={tile} />
              ))}
            </View>
          ))}
        </View>
      </View>
    </>
  );
};
