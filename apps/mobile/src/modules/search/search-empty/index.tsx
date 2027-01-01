import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { WordChip } from '../word-chip';
import { useSearchEmpty } from './use-search-empty';

interface Props {
  word: string;
  onPick: (word: string) => void;
}

export const SearchEmpty = ({ word, onPick }: Props) => {
  const { styles, known, add } = useSearchEmpty({ word });

  return (
    <>
      <View style={styles.box}>
        <View style={styles.circle}>
          <Icon name="search" size={24} />
        </View>
        <AppText variant="quote" accessibilityLiveRegion="polite" style={styles.title}>
          Nothing about “{word}” yet
        </AppText>
        <AppText color="muted" style={styles.note}>
          Nothing saved about that yet.
        </AppText>
        <Button title="Add it" isSmall onPress={add} style={styles.add} />
      </View>
      {known.length > 0 ? (
        <View style={styles.known}>
          <AppText variant="label" isHeading>
            Things I do know about
          </AppText>
          <View style={styles.words}>
            {known.map((item) => (
              <WordChip key={item} word={item} onPress={() => onPick(item)} />
            ))}
          </View>
        </View>
      ) : null}
    </>
  );
};
