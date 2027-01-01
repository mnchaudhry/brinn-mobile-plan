import { View } from 'react-native';
import { AppText } from '@/components/app-text';
import { PressableScale } from '@/components/pressable-scale';
import { WordChip } from '../word-chip';
import { RECENT_WORDS_STYLES } from './recent-words.constants';
import { useRecentWords } from './use-recent-words';

interface Props {
  onPick: (word: string) => void;
}

export const RecentWords = ({ onPick }: Props) => {
  const { recent, forget } = useRecentWords();

  return recent.length > 0 ? (
    <View style={RECENT_WORDS_STYLES.box}>
      <View style={RECENT_WORDS_STYLES.head}>
        <AppText variant="label" isHeading>
          Recent
        </AppText>
        <PressableScale label="Clear recent searches" onPress={forget} hitSlop={8} style={RECENT_WORDS_STYLES.clear}>
          <AppText variant="small" color="muted">
            Clear
          </AppText>
        </PressableScale>
      </View>
      <View style={RECENT_WORDS_STYLES.words}>
        {recent.map((word) => (
          <WordChip key={word} word={word} onPress={() => onPick(word)} />
        ))}
      </View>
    </View>
  ) : null;
};
